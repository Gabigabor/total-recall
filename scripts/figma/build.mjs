#!/usr/bin/env node
// Figma sync generator: turns the token JSON and one component contract into Plugin API scripts
// that build the component in Figma. Code is the source of truth; nothing here reads Figma.
//
//   node scripts/figma/build.mjs <Component>     e.g. Button, IconButton, "Icon Button"
//
// Writes scripts/figma/out/<Component>/ (git-ignored), to run in order with the use_figma tool:
//   01-variables-<n>.js   the variables the component needs, with their alias chains (upsert)
//   02-styles-icons.js    the text styles and icon components it needs (upsert)
//   03-component.js       the component set, every value bound, on its own page (rebuilt)
//   04-audit.js           read-only check: unbound paints, primitive bindings, variant count
// See .claude/skills/ds-sync-figma/SKILL.md for the workflow and the rules.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const arg = process.argv[2];
if (!arg) { console.error('Usage: node scripts/figma/build.mjs <Component>'); process.exit(1); }

const tokens = JSON.parse(fs.readFileSync(path.join(repo, 'packages/tokens/src/ingrid.tokens.json'), 'utf8'));
const meta = tokens.$extensions['com.figma'];
const COLL = Object.fromEntries(meta.collections.map((c) => [c.key, c]));
const SEMANTIC = new Set(['colors', 'sizes', 'opacity', 'typography']);
const TIER = (key) => (key === 'primitives' ? 0 : SEMANTIC.has(key) ? 1 : 2);

// ---- the contract -----------------------------------------------------------------------------
const srcDir = path.join(repo, 'packages/react/src');
let contract = null;
for (const dir of fs.readdirSync(srcDir)) {
  const d = path.join(srcDir, dir);
  if (!fs.statSync(d).isDirectory()) continue;
  for (const f of fs.readdirSync(d).filter((f) => f.endsWith('.contract.json'))) {
    const c = JSON.parse(fs.readFileSync(path.join(d, f), 'utf8'));
    if (c.name === arg || c.figma?.componentSet === arg) contract = c;
  }
}
if (!contract) { console.error(`No contract named "${arg}"`); process.exit(1); }
const category = contract.category;
if (!COLL[category]) { console.error(`Unknown category collection "${category}"`); process.exit(1); }

const unsupported = Object.keys(contract.components ?? {});
if (unsupported.length) {
  console.error(`Parts that are other components (${unsupported.join(', ')}) are not generated yet; build ${contract.name} by hand or extend 03-component.`);
  process.exit(1);
}

// ---- every combination, and the tokens it binds -----------------------------------------------
const propNames = Object.keys(contract.props);
const combos = [];
(function walk(i, acc) {
  if (i === propNames.length) { for (const state of contract.states) combos.push({ ...acc, state }); return; }
  for (const v of contract.props[propNames[i]].values) walk(i + 1, { ...acc, [propNames[i]]: v });
})(0, {});
const matches = (when, combo) => !when || Object.entries(when).every(([k, vals]) => vals.includes(combo[k]));
const fill = (tpl, combo) =>
  tpl.replace(/\{(\w+)\}/g, (_, k) => (k === 'state' ? contract.stateTokenNames?.[combo.state] ?? combo.state : combo[k]));
// Token path in a contract → [collection key, ...path]
const tokenPath = (t) => {
  const [head, ...rest] = t.split('/');
  return SEMANTIC.has(head) ? [head, ...rest] : [category, ...t.split('/')];
};

const usedTokens = new Set(['colors/surface/inverse', 'colors/surface/default'].map((t) => tokenPath(t).join('.')));
const usedTextStyles = new Set();
for (const combo of combos)
  for (const b of contract.tokens)
    if (matches(b.when, combo)) {
      const t = fill(b.token, combo);
      if (b.property === 'textStyle') usedTextStyles.add(t);
      else usedTokens.add(tokenPath(t).join('.'));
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
const iconNames = new Set([
  ...Object.values(contract.iconSlots ?? {}).map((s) => s.default),
  ...Object.values(contract.icons ?? {}).flat(),
]);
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
const outDir = path.join(repo, 'scripts/figma/out', contract.name);
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });
const tpl = (f) => fs.readFileSync(path.join(repo, 'scripts/figma/plugin', f), 'utf8');
const emit = (file, template, data) => {
  const code = tpl(template).replace('__DATA__', () => JSON.stringify(data));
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
const component = {
  name: contract.name,
  description: contract.description,
  componentSet: contract.figma?.componentSet ?? contract.name,
  stateProperty: contract.figma?.stateProperty ?? 'State',
  lock: contract.figma?.lockLightMode ?? null,
  category: COLL[category].name,
  props: Object.fromEntries(propNames.map((p) => [p, { values: contract.props[p].values, figma: contract.props[p].figma }])),
  states: contract.states,
  stateTokenNames: contract.stateTokenNames ?? {},
  anatomy: contract.anatomy,
  iconSlots: contract.iconSlots ?? {},
  icons: contract.icons ?? {},
  tokens: contract.tokens,
  numbers,
  label: contract.figma?.componentSet ?? contract.name,
};
files.push(emit('03-component.js', 'component.js', component));
files.push(emit('04-audit.js', 'audit.js', { componentSet: component.componentSet }));

console.log(`${contract.name}: ${combos.length} variants, ${vars.length} variables, ${styles.length} text styles, ${icons.length} icons.`);
for (const f of files) console.log(`  ${path.relative(repo, path.join(outDir, f))}`);
