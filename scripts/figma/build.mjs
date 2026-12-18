#!/usr/bin/env node
// Figma sync generator: turns the token JSON and one component contract into Plugin API scripts
// that build the component in Figma. Code is the source of truth; nothing here reads Figma.
//
//   node scripts/figma/build.mjs <Component> [--only]   e.g. Button, IconButton, "Split Button"
//   node scripts/figma/build.mjs --text-styles          every text style, used by a component or not, and
//                                                       a "Text styles" page that uses each (03-text-styles-page.js)
//   node scripts/figma/build.mjs --icons                every icon of icons.json, used by a component or not
//                                                       (the zeroheight Icons page shows them all)
//
// Writes scripts/figma/out/<Component>/ (git-ignored; --text-styles: out/text-styles/, 01 and 02 only),
// to run in order with the use_figma tool:
//   01-variables-<n>.js        the variables the components need, with their alias chains (upsert)
//   02-styles-icons.js         the text styles and icon components they need (upsert)
//   03-component-<n>-<Name>.js one per component set, nested components first (updated in place)
//   04-audit.js                read-only check: unbound paints, primitive bindings, variant counts
// A part listed in a contract's "components" is an instance of that component's set, so those
// sets are built first. --only builds just the named component (its nested sets must exist).
// See .claude/skills/ds-sync-figma/SKILL.md for the workflow and the rules.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const arg = process.argv[2];
if (!arg) { console.error('Usage: node scripts/figma/build.mjs <Component> | --text-styles'); process.exit(1); }
// --text-styles: every text style in the token JSON with its Typography variables, so the library
// (and zeroheight's Typography page, which shows the library's text styles) has the whole scale.
const ALL_TEXT_STYLES = arg === '--text-styles';
// --icons: every icon of icons.json as a library component, for the zeroheight Icons page.
const ALL_ICONS = arg === '--icons';
const FOUNDATION = ALL_TEXT_STYLES || ALL_ICONS;

const tokens = JSON.parse(fs.readFileSync(path.join(repo, 'packages/tokens/src/total-recall.tokens.json'), 'utf8'));
const meta = tokens.$extensions['com.figma'];
const COLL = Object.fromEntries(meta.collections.map((c) => [c.key, c]));
const SEMANTIC = new Set(['colors', 'sizes', 'opacity', 'typography']);
const TIER = (key) => (key === 'primitives' ? 0 : SEMANTIC.has(key) ? 1 : 2);

// ---- the contracts ------------------------------------------------------------------------------
const srcDir = path.join(repo, 'packages/react/src');
const contracts = new Map();
for (const dir of fs.readdirSync(srcDir)) {
  const d = path.join(srcDir, dir);
  if (!fs.statSync(d).isDirectory()) continue;
  for (const f of fs.readdirSync(d).filter((f) => f.endsWith('.contract.json'))) {
    const c = JSON.parse(fs.readFileSync(path.join(d, f), 'utf8'));
    contracts.set(c.name, c);
  }
}
const target = FOUNDATION ? { name: ALL_ICONS ? 'icons' : 'text-styles' } : [...contracts.values()].find((c) => c.name === arg || c.figma?.componentSet === arg);
if (!target) { console.error(`No contract named "${arg}"`); process.exit(1); }
const refOf = (r) => (typeof r === 'string' ? { component: r } : r);
const nestedRefs = (c) => Object.entries(c.components ?? {}).map(([part, r]) => [part, refOf(r)]).filter(([, r]) => !r.overlay);

// Nested components first, each once.
const order = [];
if (!FOUNDATION) (function visit(c, trail) {
  if (trail.includes(c.name)) throw new Error(`Nested components loop: ${[...trail, c.name].join(' → ')}`);
  for (const [, r] of nestedRefs(c)) visit(contracts.get(r.component), [...trail, c.name]);
  if (!order.includes(c)) order.push(c);
})(target, []);
const build = process.argv.includes('--only') ? [target] : order;

// The Figma variant properties one value of a contract prop gives: the prop's own name and value, or
// the props a key stands for (a checkbox's checked: isSelected, isIndeterminate). Same names as in code.
const figmaValues = (prop, def) => {
  const names = [...new Set(Object.values(def.args ?? {}).flatMap((a) => Object.keys(a)))];
  return Object.fromEntries(def.values.map((v) => [v, def.args ? Object.fromEntries(names.map((n) => [n, String(def.args[v]?.[n] ?? false)])) : { [prop]: v }]));
};
const setName = (c) => c.figma?.componentSet ?? c.name;
const matches = (when, combo) => !when || Object.entries(when).every(([k, vals]) => vals.includes(combo[k]));
const combosOf = (c) => {
  const out = [];
  const names = Object.keys(c.props);
  (function walk(i, acc) {
    if (i === names.length) { for (const state of c.states) out.push({ ...acc, state }); return; }
    for (const v of c.props[names[i]].values) walk(i + 1, { ...acc, [names[i]]: v });
  })(0, {});
  return out;
};
const fillFor = (c) => (tpl, combo) =>
  tpl.replace(/\{(\w+)\}/g, (_, k) => (k === 'state' ? c.stateTokenNames?.[combo.state] ?? combo.state : combo[k]));
// Token path in a contract → [collection key, ...path]
// The category collection first, as the contract check does: a Containers token can be named opacity/scrim.
const tokenPathFor = (c) => (t) => {
  const segs = t.split('/');
  const inCategory = [c.category, ...segs];
  const has = (p) => { let n = tokens; for (const k of p) { if (!n || typeof n !== 'object' || !(k in n)) return false; n = n[k]; } return true; };
  return SEMANTIC.has(segs[0]) && !has(inCategory) ? segs : inCategory;
};
// figma.codeOnly: parts and bindings that exist only in code, around the component (a modal's scrim, its margin).
const codeOnlyOf = (c) => new Set(c.figma?.codeOnly ?? []);
const drawnTokens = (c) => { const off = codeOnlyOf(c); return c.tokens.filter((b) => !off.has(b.part) && !off.has(`${b.part}.${b.property}`)); };

const usedTokens = new Set(FOUNDATION ? ['colors.surface.default', 'colors.surface.on-surface.default'] : ['colors.surface.inverse', 'colors.surface.default']);
const usedTextStyles = new Set(ALL_TEXT_STYLES ? meta.textStyles.map((s) => s.name) : []);
let variantCount = 0;
for (const c of build) {
  if (!COLL[c.category]) { console.error(`Unknown category collection "${c.category}" in ${c.name}`); process.exit(1); }
  const fill = fillFor(c), tokenPath = tokenPathFor(c);
  const combos = combosOf(c);
  variantCount += combos.length;
  for (const combo of combos)
    for (const b of drawnTokens(c))
      if (matches(b.when, combo)) {
        const t = fill(b.token, combo);
        if (b.property === 'textStyle') usedTextStyles.add(t);
        else usedTokens.add(tokenPath(t).join('.'));
      }
}
const textStyles = meta.textStyles.filter((s) => usedTextStyles.has(s.name));
for (const s of textStyles)
  for (const k of ['fontFamily', 'fontSize', 'lineHeight', 'fontWeight', 'letterSpacing']) usedTokens.add(s[k].slice(1, -1));

// ---- variables: the used tokens and their alias chains ----------------------------------------
const get = (p) => p.reduce((n, k) => {
  if (!n || !(k in n)) throw new Error(`Token not found: ${p.join('.')}`);
  return n[k];
}, tokens);
const REF = /^\{([^}]+)\}$/;
const refsOf = (v) => (typeof v === 'string' ? (REF.test(v) ? [v.match(REF)[1]] : []) : v && typeof v === 'object' ? Object.values(v).flatMap(refsOf) : []);
const seen = new Map();
const stack = [...usedTokens];
while (stack.length) {
  const key = stack.pop();
  if (seen.has(key)) continue;
  const t = get(key.split('.'));
  seen.set(key, t);
  for (const m of Object.values(t.$extensions['com.figma'].modes)) stack.push(...refsOf(m));
}
const resolve = (v) => (typeof v === 'string' && REF.test(v) ? resolve(get(v.match(REF)[1].split('.')).$value) : v);
const varName = (key) => { const [c, ...rest] = key.split('.'); return [COLL[c].name, rest.join('/')]; };
const modeValue = (v) => {
  if (v && typeof v === 'object') return { color: varName(v.color.match(REF)[1]), opacity: varName(v.opacity.match(REF)[1]) };
  if (typeof v === 'string' && REF.test(v)) return { alias: varName(v.match(REF)[1]) };
  return v;
};
const vars = [...seen.entries()]
  .map(([key, t]) => {
    const f = t.$extensions['com.figma'];
    const [c, n] = varName(key);
    const m = Object.fromEntries(Object.entries(f.modes).map(([k, v]) => [k, modeValue(v)]));
    // Fixed: the Light colours in both themes, for combinations locked to Light (figma.lockLightMode).
    if ('Light' in m) m.Fixed = m.Light;
    return { tier: TIER(key.split('.')[0]), c, n, type: t.$type, s: f.scopes, w: f.codeSyntax.WEB, d: t.$description ?? '', m };
  })
  .sort((a, b) => a.tier - b.tier || a.c.localeCompare(b.c) || a.n.localeCompare(b.n));
const MODES = Object.fromEntries(meta.collections.map((c) => [c.name, c.key === 'colors' ? [...c.modes, 'Fixed'] : c.modes]));

// Resolved px / numbers, for values Figma can't bind (focus-ring position and radius).
const numbers = {};
for (const [key, t] of seen) if (t.$type === 'number') numbers[varName(key).join('/')] = resolve(t.$value);

// ---- icons ---------------------------------------------------------------------------------------
const iconsDoc = JSON.parse(fs.readFileSync(path.join(repo, 'packages/icons/icons.json'), 'utf8'));
const setDir = fs.readdirSync(path.join(repo, 'packages/icons/sets'))[0];
const iconNames = new Set(ALL_ICONS ? Object.keys(iconsDoc.icons) : build.flatMap((c) => [
  ...Object.values(c.iconSlots ?? {}).map((s) => s.default),
  ...Object.values(c.icons ?? {}).flat(),
  // icons a parent sets on a nested component's icon slot
  ...nestedRefs(c).flatMap(([, r]) => {
    const slots = new Set(Object.values(contracts.get(r.component).iconSlots ?? {}).map((s) => s.prop));
    return Object.entries(r.props ?? {}).filter(([k, v]) => slots.has(k) && typeof v === 'string' && !v.includes('{')).map(([, v]) => v);
  }),
]));
const icons = [...iconNames].map((name) => {
  const def = iconsDoc.icons[name];
  if (!def) throw new Error(`Icon "${name}" is not in icons.json`);
  const svg = fs.readFileSync(path.join(repo, 'packages/icons/sets', setDir, 'svg', `${def.source}.svg`), 'utf8')
    .replace(/fill="currentColor"/g, '').replace(/<path /g, '<path fill="#000" ');
  return { name, source: def.source, description: def.description, svg };
});

// ---- text styles ---------------------------------------------------------------------------------
const WEIGHT = { 100: 'Thin', 200: 'ExtraLight', 300: 'Light', 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold', 800: 'ExtraBold', 900: 'Black' };
const styles = textStyles.map((s) => ({
  name: s.name,
  description: s.description,
  family: resolve(s.fontFamily),
  style: WEIGHT[resolve(s.fontWeight)],
  bind: Object.fromEntries(['fontFamily', 'fontSize', 'lineHeight', 'fontWeight', 'letterSpacing'].map((k) => [k, varName(s[k].slice(1, -1))[1]])),
}));

// ---- write the scripts ---------------------------------------------------------------------------
const outDir = path.join(repo, 'scripts/figma/out', target.name);
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });
const tpl = (f) => fs.readFileSync(path.join(repo, 'scripts/figma/plugin', f), 'utf8');
// The scripts are sent whole to use_figma, and every character counts: no comment lines, indentation or blank lines.
const compact = (code) => code.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('//')).join('\n');
const emit = (file, template, data) => {
  const code = compact(tpl(template)).replace('__DATA__', () => JSON.stringify(data));
  if (code.length > 49000) throw new Error(`${file} is ${code.length} characters; use_figma takes at most 50000`);
  fs.writeFileSync(path.join(outDir, file), code);
  return file;
};

const files = [];
const LIMIT = 40000;
let chunk = [];
const flush = () => { if (chunk.length) files.push(emit(`01-variables-${files.length + 1}.js`, 'variables.js', { modes: MODES, vars: chunk })); chunk = []; };
for (const v of vars) {
  if (JSON.stringify([...chunk, v]).length > LIMIT) flush();
  chunk.push(v);
}
flush();
files.push(emit('02-styles-icons.js', 'styles-icons.js', { styles, icons }));

// What a parent needs to know about a nested component's set to pick and set up the instance.
const nestedInfo = (c) => ({
  componentSet: setName(c),
  stateProperty: c.figma?.stateProperty ?? 'State',
  props: Object.entries(c.props).map(([name, p]) => ({ name, figma: figmaValues(name, p), default: p.default })),
  states: c.states,
  iconSlots: Object.values(c.iconSlots ?? {}).map((s) => s.prop),
  // Its own text is its last part (a helper text), so it can take the width that is left and wrap.
  wraps: c.layout?.container?.children?.at(-1) === 'text',
});
build.forEach((c, i) => {
  const data = {
    name: c.name,
    description: c.description,
    componentSet: setName(c),
    stateProperty: c.figma?.stateProperty ?? 'State',
    lock: c.figma?.lockLightMode ?? null,
    category: COLL[c.category].name,
    props: Object.fromEntries(Object.entries(c.props).map(([p, d]) => [p, { values: d.values, figma: figmaValues(p, d) }])),
    states: c.states,
    stateTokenNames: c.stateTokenNames ?? {},
    anatomy: c.anatomy.filter((p) => !codeOnlyOf(c).has(p)),
    iconSlots: c.iconSlots ?? {},
    icons: c.icons ?? {},
    tokens: drawnTokens(c),
    // Only the numbers a component reads: semantic and category variables (num() never reads a primitive).
    numbers: Object.fromEntries(Object.entries(numbers).filter(([k]) => !k.startsWith('Primitives/'))),
    label: setName(c),
    layout: c.layout ?? {},
    text: c.figma?.text ?? {},
    textProps: c.figma?.textProps ?? {},
    parts: c.parts ?? {},
    native: c.figma?.native ?? {},
    iconFor: c.figma?.icons ?? {},
    overlays: Object.entries(c.components ?? {}).filter(([, r]) => refOf(r).overlay).map(([part]) => part),
    nested: Object.fromEntries(nestedRefs(c).map(([part, r]) => [part, { ...nestedInfo(contracts.get(r.component)), set: r.props ?? {}, corners: r.corners ?? null, count: r.count ?? 1, each: r.each ?? null, when: r.when ?? null, toggle: r.toggle ?? null, hide: (r.hide ?? []).map((p) => contracts.get(r.component).components[p].toggle) }])),
  };
  files.push(emit(`03-component-${i + 1}-${c.name}.js`, 'component.js', data));
});
// --text-styles: a "Text styles" page with every style applied (zeroheight lists only styles in use).
const SAMPLE = { Display: 'Remember everything', Headline: 'Account settings', Title: 'Billing details', Body: 'Your plan renews on 1 March.', Label: 'Save changes' };
if (ALL_TEXT_STYLES)
  files.push(emit('03-text-styles-page.js', 'text-styles-page.js', {
    width: 848,
    background: 'surface/default',
    ink: 'surface/on-surface/default',
    styles: meta.textStyles.map((s) => ({ name: s.name, sample: SAMPLE[s.name.split('/')[0]] ?? 'The quick brown fox' })),
  }));
if (build.length) files.push(emit('04-audit.js', 'audit.js', { componentSets: build.map(setName), native: Object.fromEntries(build.map((c) => [setName(c), Object.keys(c.figma?.native ?? {})])) }));

console.log(`${target.name}: ${build.map((c) => c.name).join(' → ') || 'no components'}; ${variantCount} variants, ${vars.length} variables, ${styles.length} text styles, ${icons.length} icons.`);
for (const f of files) console.log(`  ${path.relative(repo, path.join(outDir, f))}`);
