// Builds a component's zeroheight page (editor XML) from code.
//
//   node scripts/zeroheight/build-page.mjs Button      ->  scripts/zeroheight/out/Button.xml
//
// Sources, all in packages/react/src/<component>/:
//   <Name>.docs.json      plain-language text (Overview tab), for designers, product owners, stakeholders
//   <Name>.contract.json  props, states, tokens, rules, accessibility (every tab)
//   <Name>.stories.tsx    the stories embedded from Storybook
// plus the zeroheight token file (packages/tokens/zeroheight/total-recall.zeroheight.light.tokens.json)
// to check that every token the page shows exists there, and config.json for the zeroheight ids.
//
// The page has four tabs: Overview (non-technical), Code, Tokens and Accessibility. The
// ds-sync-zeroheight skill writes the XML to zeroheight. No dependencies.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '../..');
const config = JSON.parse(fs.readFileSync(path.join(here, 'config.json'), 'utf8'));
const ZH_TOKENS = JSON.parse(fs.readFileSync(path.join(repo, 'packages/tokens/zeroheight/total-recall.zeroheight.light.tokens.json'), 'utf8'));

// ---- find the component -----------------------------------------------------------------------
const name = process.argv[2];
if (!name) {
  console.error('Usage: node scripts/zeroheight/build-page.mjs <ComponentName>');
  process.exit(1);
}
const findContract = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { const hit = findContract(p); if (hit) return hit; }
    else if (e.name === `${name}.contract.json`) return p;
  }
  return null;
};
const contractPath = findContract(path.join(repo, 'packages/react/src'));
if (!contractPath) fail(`no ${name}.contract.json under packages/react/src`);
const dir = path.dirname(contractPath);
const c = JSON.parse(fs.readFileSync(contractPath, 'utf8'));
const docsPath = path.join(dir, `${name}.docs.json`);
if (!fs.existsSync(docsPath)) fail(`${name} has no ${name}.docs.json: write its plain-language text first (packages/contracts/docs.schema.json)`);
const docs = JSON.parse(fs.readFileSync(docsPath, 'utf8'));
const storiesSrc = fs.readFileSync(path.join(dir, `${name}.stories.tsx`), 'utf8');

function fail(msg) {
  console.error(`build-page: ${msg}`);
  process.exit(1);
}

// ---- helpers ----------------------------------------------------------------------------------
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// `x` -> <code>x</code>
const md = (s) => String(s).split('`').map((part, i) => (i % 2 ? `<code>${esc(part)}</code>` : esc(part))).join('');
const p = (inner) => `<p>${inner}</p>`;
const h = (level, text) => `<heading level="${level}">${esc(text)}</heading>`;
const ul = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const table = (rows) =>
  `<table show-header="true" full-width="true">${rows.map((r) => `<tr>${r.map((cell) => `<td>${cell.startsWith('<') && !cell.startsWith('<code>') && !cell.startsWith('<strong>') ? cell : p(cell)}</td>`).join('')}</tr>`).join('')}</table>`;

const storyTitle = c.storybook.title;
const storyBase = storyTitle.toLowerCase().replace(/\//g, '-').replace(/\s+/g, '-');
const storyIds = [...storiesSrc.matchAll(/export const (\w+)/g)].map((m) => ({ id: kebab(m[1]), name: m[1].replace(/([a-z0-9])([A-Z])/g, '$1 $2') }));
const story = (id) => storyIds.find((s) => s.id === id) ?? fail(`${name}.stories.tsx has no story "${id}"`);
const storybook = (id, { height, code = true, controls = true } = {}) => {
  const s = story(id);
  const attrs = [
    `storybook-id="${config.storybookId}"`, `story-id="${storyBase}--${s.id}"`, `story-name="${esc(s.name)}"`,
    `story-title="${esc(storyTitle)}"`, 'story-type="story"', 'has-docs-as-stories="true"',
  ];
  if (height) attrs.push(`preview-height="${height}"`);
  if (!code) attrs.push('is-code-enabled="false"');
  if (!controls) attrs.push('storybook-controls-presentation="no-controls"');
  return `<storybook ${attrs.join(' ')}/>`;
};

// ---- tokens: expand the contract's bindings over its props and states --------------------------
const SHARED_ROOTS = ['colors', 'sizes', 'opacity', 'typography'];
const states = c.states ?? ['default'];
const interactive = states.filter((s) => !['default', 'disabled'].includes(s));
let combos = [{}];
for (const [prop, def] of Object.entries(c.props ?? {})) combos = combos.flatMap((x) => def.values.map((v) => ({ ...x, [prop]: v })));
combos = combos.flatMap((x) => states.map((s) => ({ ...x, state: s })));
const applies = (b, combo) => Object.entries(b.when ?? {}).every(([k, allowed]) => allowed.includes(combo[k]));
const fill = (t, combo) => t.replace(/\{(\w+)\}/g, (_, k) => (k === 'state' ? (c.stateTokenNames?.[combo.state] ?? combo.state) : combo[k]));
const dotted = (t) => (SHARED_ROOTS.includes(t.split('/')[0]) ? t : `${c.category}/${t}`).replace(/\//g, '.');
const exists = (dottedPath) => {
  let node = ZH_TOKENS;
  for (const k of dottedPath.split('.')) { node = node?.[k]; if (node === undefined) return false; }
  return '$value' in node;
};
const tokenBindings = (c.tokens ?? []).filter((b) => b.property !== 'textStyle');
const pathsOf = (bindings) => {
  const out = [];
  for (const b of bindings) for (const combo of combos) if (applies(b, combo)) out.push(dotted(fill(b.token, combo)));
  return [...new Set(out)];
};
const missing = pathsOf(tokenBindings).filter((t) => !exists(t));
if (missing.length) fail(`these tokens aren't in the zeroheight token file (run pnpm tokens): ${missing.join(', ')}`);

const tokenTable = (paths) =>
  `<tokens-management-v2 show-resolved-alias-values="true"><column name="Light"/>${paths.map((t) => `<token path="${esc(t)}" token-set-id="${config.tokenSetId}"/>`).join('')}</tokens-management-v2>`;

const isShared = (b) => SHARED_ROOTS.includes(b.token.split('/')[0]);
const stateOf = (b) => b.when?.state;
const groups = {
  size: tokenBindings.filter((b) => !isShared(b) && b.token.startsWith('size/')),
  colour: tokenBindings.filter((b) => !isShared(b) && !b.token.startsWith('size/')),
  interaction: tokenBindings.filter((b) => isShared(b) && b.part !== 'focus-ring' && stateOf(b)?.every((s) => interactive.includes(s))),
  disabled: tokenBindings.filter((b) => isShared(b) && stateOf(b)?.length === 1 && stateOf(b)[0] === 'disabled'),
  focus: tokenBindings.filter((b) => isShared(b) && b.part === 'focus-ring'),
};
groups.otherShared = tokenBindings.filter((b) => isShared(b) && ![...groups.interaction, ...groups.disabled, ...groups.focus].includes(b));

// Size rows in prop-value order (small, medium, large), then the size-independent ones.
const sizeProp = Object.keys(c.props ?? {}).find((k) => groups.size.some((b) => b.token.includes(`{${k}}`)));
const sizePaths = sizeProp
  ? c.props[sizeProp].values.flatMap((v) => pathsOf(groups.size.filter((b) => b.token.includes(`{${sizeProp}}`))).filter((t) => t.split('.').includes(v)))
  : [];
const sizeRest = pathsOf(groups.size.filter((b) => !sizeProp || !b.token.includes(`{${sizeProp}}`)));

// Colour: one tab per value of the prop most colour tokens are keyed by (e.g. variant).
const colourProp = Object.keys(c.props ?? {})
  .map((k) => [k, groups.colour.filter((b) => b.token.includes(`{${k}}`)).length])
  .filter(([, n]) => n > 0)
  .sort((a, b) => b[1] - a[1])[0]?.[0];

const conditions = (b) =>
  Object.entries(b.when ?? {}).filter(([k]) => k !== 'state').map(([k, v]) => `${cap(k)}: ${v.join(', ')}`).join('; ') || 'Always';

// ---- Overview (non-technical) -----------------------------------------------------------------
const STATUS = {
  beta: 'Beta. Ready to use, but its options can still change.',
  stable: 'Stable. Ready to use.',
  deprecated: 'Deprecated. Don’t use it in new work.',
  draft: 'Draft. Not ready to use yet.',
};
const exampleId = docs.stories?.example ?? storyIds.find((s) => s.id !== 'playground')?.id;
const allId = docs.stories?.all ?? 'all-variants';

const overview = [];
overview.push(`<callout background="2">${p(`<strong>Status:</strong> ${esc(STATUS[c.status] ?? c.status)}`)}</callout>`);
overview.push(h(2, 'Example'), storybook(exampleId, { height: 120, code: false, controls: false }));
overview.push(h(2, 'What it does'), ul(docs.does.map(md)));
overview.push(h(2, 'Properties'), p('The same names are used in Figma, in Storybook and in code.'));
const propRows = [['Property', 'What it changes', 'Options']];
for (const [prop, def] of Object.entries(c.props ?? {})) {
  const d = docs.props[prop];
  propRows.push([
    `<strong>${esc(def.figma ?? cap(prop))}</strong>`,
    `${md(d.summary)} ${esc(cap(def.default))} is the default.`,
    ul(def.values.map((v) => `<strong>${esc(cap(v))}</strong>: ${md(d.values[v])}`)),
  ]);
}
for (const [part, slot] of Object.entries(c.iconSlots ?? {})) {
  propRows.push([`<strong>${esc(slot.figma ?? cap(part))}</strong>`, md(docs.iconSlots[part]), 'On or off, any icon from the Icons page']);
}
if (states.includes('disabled')) propRows.push(['<strong>Disabled</strong>', md(docs.states.disabled), 'Yes, No']);
overview.push(table(propRows));
if (interactive.length && docs.states?.interaction) overview.push(p(md(docs.states.interaction)));
if (storyIds.some((s) => s.id === allId)) overview.push(h(2, 'All options'), storybook(allId, { height: 520, code: false, controls: false }));
if (c.rules) {
  const rules = [...(c.rules.do ?? []).map((r) => ['do', r]), ...(c.rules.dont ?? []).map((r) => ['dont', r])];
  overview.push(h(2, 'Do’s and don’ts'), `<rules>${rules.map(([type, r]) => `<rule type="${type}">${md(r.text)}</rule>`).join('')}</rules>`);
}

// ---- Code -------------------------------------------------------------------------------------
const code = [];
code.push(`<callout>${p(`Generated from <code>${esc(name)}.contract.json</code>, <code>${esc(name)}.docs.json</code> and the Storybook stories. Change the code, not this page.`)}</callout>`);
if (storyIds.some((s) => s.id === 'playground')) {
  code.push(h(2, 'Playground'), p('Change the controls to try every property. Select <strong>Show code</strong> to copy the snippet.'), storybook('playground', { height: 320 }));
}
code.push(h(2, 'Import'), p(`<code>import { ${esc(name)} } from '@total-recall/react';</code>`));
const propTable = [['Prop', 'Values', 'Default', 'Description']];
for (const [prop, def] of Object.entries(c.props ?? {})) {
  propTable.push([`<code>${esc(prop)}</code>`, def.values.map((v) => `<code>${esc(v)}</code>`).join(', '), `<code>${esc(def.default)}</code>`, md(def.description ?? '')]);
}
for (const slot of Object.values(c.iconSlots ?? {})) {
  propTable.push([`<code>${esc(slot.prop)}</code>`, 'Icon name from the Icons page', 'none', md(slot.description ?? '')]);
}
if (states.includes('disabled')) propTable.push(['<code>isDisabled</code>', '<code>true</code>, <code>false</code>', '<code>false</code>', 'Uses the shared disabled colours and ignores presses.']);
code.push(h(2, 'Props'), table(propTable));
if (interactive.length) {
  const names = interactive.map(cap);
  const joined = names.length === 1 ? names[0] : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
  code.push(p(`${joined} aren’t props: React Aria tracks them. Every other React Aria prop passes through.`));
}
const examples = storyIds.filter((s) => s.id !== 'playground' && s.id !== allId);
if (examples.length) code.push(h(2, 'Examples'), ...examples.map((s) => storybook(s.id, { height: 120 })));

// ---- Tokens -----------------------------------------------------------------------------------
const tokens = [];
tokens.push(p(`${esc(name)} uses only the <strong>${esc(cap(c.category))}</strong> tokens and the shared tokens. The tables show the Light theme values.`));
if (sizePaths.length || sizeRest.length) tokens.push(h(2, 'Size'), tokenTable([...new Set([...sizePaths, ...sizeRest])]));
const textStyles = (c.tokens ?? []).filter((b) => b.property === 'textStyle');
if (textStyles.length) {
  tokens.push(p(`Text style: ${textStyles.map((b) => `${esc(Object.values(b.when ?? {}).flat().map(cap).join(', ') || 'All')} <code>${esc(b.token)}</code>`).join(', ')}.`));
}
if (groups.colour.length) {
  tokens.push(h(2, 'Colour'));
  if (colourProp) {
    const tabs = c.props[colourProp].values.map((v) => {
      const paths = pathsOf(groups.colour).filter((t) => t.split('.').includes(v));
      return `<tab name="${esc(cap(v))}">${tokenTable(paths)}</tab>`;
    });
    tokens.push(`<tabs>${tabs.join('')}</tabs>`);
  } else tokens.push(tokenTable(pathsOf(groups.colour)));
}
if (groups.interaction.length) {
  tokens.push(h(2, 'Interaction states'));
  tokens.push(table([['When', 'Part', 'Token'], ...groups.interaction.map((b) => [esc(conditions(b)), `<code>${esc(b.part)}</code>`, `<code>${esc(b.token.replace('{state}', '*'))}</code>`])]));
  tokens.push(tokenTable(pathsOf(groups.interaction)));
}
if (groups.disabled.length) tokens.push(h(2, 'Disabled'), tokenTable(pathsOf(groups.disabled)));
if (groups.focus.length) tokens.push(h(2, 'Focus ring'), tokenTable(pathsOf(groups.focus)));
if (groups.otherShared.length) tokens.push(h(2, 'Shared'), tokenTable(pathsOf(groups.otherShared)));

// ---- Accessibility ----------------------------------------------------------------------------
const a11y = c.a11y ?? {};
const accItems = [];
if (a11y.role) accItems.push(`Role: <code>${esc(a11y.role)}</code>. Built on React Aria, so it works with a keyboard, touch and screen readers.`);
for (const r of a11y.requires ?? []) accItems.push(`Needs ${md(r.charAt(0).toLowerCase() + r.slice(1))}.`);
if (a11y.keyboard?.length) accItems.push(`Keyboard: ${a11y.keyboard.map((k) => `<code>${esc(k)}</code>`).join(', ')}.`);
for (const n of a11y.notes ?? []) accItems.push(md(n));
if (groups.focus.length) accItems.push('The focus ring appears only for keyboard focus.');
if (Object.keys(c.iconSlots ?? {}).length) accItems.push('Icons are decorative and hidden from assistive technology.');
const acc = [h(2, 'Accessibility'), ul(accItems)];

// ---- page -------------------------------------------------------------------------------------
const tab = (label, order, blocks) => `<doc-tab name="${label}" order="${order}">${blocks.join('')}</doc-tab>`;
const xml = `<zh-doc><zh-intro>${p(md(docs.summary))}</zh-intro>${tab('Overview', 1, overview)}${tab('Code', 2, code)}${tab('Tokens', 3, tokens)}${tab('Accessibility', 4, acc)}</zh-doc>\n`;

const outDir = path.join(here, 'out');
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, `${name}.xml`);
fs.writeFileSync(outPath, xml);
console.log(`Wrote ${path.relative(process.cwd(), outPath)} (${xml.length} chars)`);
