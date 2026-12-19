// Builds a component's zeroheight page (editor XML) from code. See docs/component-docs.md.
//
//   node scripts/zeroheight/build-page.mjs Button      ->  scripts/zeroheight/out/Button.xml
//   [--preview] [--designs=<file>] [--xml=<file>]       (build-md.mjs passes the last two)
//
// Sources, in packages/react/src/<component>/:
//   <Name>.docs.md        every plain-language word (Usage and Content tabs)
//   <Name>.contract.json  props, states, tokens, rules, accessibility
//   <Name>.stories.tsx    the stories embedded from Storybook
// plus the zeroheight token file (every token the page shows must exist there), config.json
// (zeroheight ids) and, when present, out/<Name>.designs.json: the zeroheight design ids of the
// Total Recall Docs frames (frame name -> { version_id, item_id }), for the images. Without it the
// page is built without images and the missing frames are listed.
//
// Tabs: Usage (non-technical), Content, Code, Accessibility. No dependencies.
// The Tokens tab is built but hidden from viewers (TOKENS_TAB): zeroheight's token tables draw a
// translucent colour (#00000040) as a solid swatch, and its import refuses rgba(). Set TOKENS_TAB
// to true when zeroheight shows alpha.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { parseDocs, items, bullets, paragraphs, blocks } from '../../packages/contracts/scripts/docs-md.mjs';
import { STATUS } from './status.mjs';
import { tableRows } from './table-widths.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '../..');
const config = JSON.parse(fs.readFileSync(path.join(here, 'config.json'), 'utf8'));
const ZH_TOKENS = JSON.parse(fs.readFileSync(path.join(repo, 'packages/tokens/zeroheight/total-recall.zeroheight.light.tokens.json'), 'utf8'));

function fail(msg) {
  console.error(`build-page: ${msg}`);
  process.exit(1);
}

// ---- find the component -----------------------------------------------------------------------
const name = process.argv[2];
if (!name) fail('Usage: node scripts/zeroheight/build-page.mjs <ComponentName> [--preview]');
// Pages are published only from main (docs/component-docs.md, principle 2). --preview builds from any
// branch, for a look; never publish its output.
const preview = process.argv.includes('--preview');
const git = (...args) => execFileSync('git', args, { cwd: path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), encoding: 'utf8' }).trim();
const branch = git('branch', '--show-current');
if (!preview && branch !== 'main') fail(`on branch "${branch}": pages are published from main only. Check out main (git pull), or pass --preview for a look`);
if (!preview && git('status', '--porcelain', '--untracked-files=no')) fail('main has uncommitted changes: publish only what is committed');
const commit = git('rev-parse', '--short', 'HEAD');
const contractFiles = [];
const walkDir = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walkDir(p);
    else if (e.name.endsWith('.contract.json')) contractFiles.push(p);
  }
};
walkDir(path.join(repo, 'packages/react/src'));
const contractPath = contractFiles.find((f) => path.basename(f) === `${name}.contract.json`) ?? fail(`no ${name}.contract.json under packages/react/src`);
const dir = path.dirname(contractPath);
const c = JSON.parse(fs.readFileSync(contractPath, 'utf8'));
const docsPath = path.join(dir, `${name}.docs.md`);
if (!fs.existsSync(docsPath)) fail(`${name} has no ${name}.docs.md: write its plain-language text first (docs/component-docs.md)`);
const doc = parseDocs(fs.readFileSync(docsPath, 'utf8'));
const sec = (s) => doc.sections[s];
const storiesSrc = fs.readFileSync(path.join(dir, `${name}.stories.tsx`), 'utf8');
// --designs=<file> and --xml=<file>: another designs file and output path (build-md.mjs uses them).
const opt = (key) => process.argv.find((a) => a.startsWith(`--${key}=`))?.slice(key.length + 3);
const designsPath = opt('designs') ? path.resolve(opt('designs')) : path.join(here, 'out', `${name}.designs.json`);
const designs = fs.existsSync(designsPath) ? JSON.parse(fs.readFileSync(designsPath, 'utf8')) : {};
const displayName = (contractName) => {
  const f = contractFiles.find((p) => path.basename(p) === `${contractName}.contract.json`);
  const title = f && JSON.parse(fs.readFileSync(f, 'utf8')).storybook?.title;
  return title ? title.split('/').at(-1) : contractName;
};

// ---- helpers ----------------------------------------------------------------------------------
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Inline Markdown: `code`, **bold**, [text](url).
const md = (s) =>
  String(s)
    .split('`')
    .map((part, i) => {
      if (i % 2) return `<code>${esc(part)}</code>`;
      return esc(part)
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2">$1</a>');
    })
    .join('');
const p = (inner) => `<p>${inner}</p>`;
const h = (level, text) => `<heading level="${level}">${esc(text)}</heading>`;
const ul = (list) => `<ul>${list.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const cell = (content) => (/^<(ul|ol|p|table)\b/.test(content) ? content : p(content));
const table = (rows) => `<table show-header="true" full-width="true">${tableRows(rows.map((r) => r.map(cell)))}</table>`;
const freeForm = (lines) => blocks(lines).map((b) => (b.type === 'p' ? p(md(b.text)) : ul(b.items.map(md)))).join('');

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

// Images: Total Recall Docs frames, by the names scripts/figma-docs/build.mjs gives them.
const missingDesigns = [];
const design = (frame) => {
  const d = designs[`${name} / ${frame}`];
  if (!d?.version_id) { missingDesigns.push(`${name} / ${frame}`); return ''; }
  return `<design-uploads preview-percent="11"><design version-id="${d.version_id}"/></design-uploads>`;
};
const ruleItem = (frame) => designs[`${name} / ${frame}`]?.item_id;

// Names and values are the code's own, as in Figma and Storybook. A key that stands for several props
// (a checkbox's checked) shows those: isSelected, isIndeterminate.
const propsOf = (def, prop) => (def.args ? [...new Set(Object.values(def.args).flatMap((a) => Object.keys(a)))] : [prop]);
const fp = (prop) => propsOf(c.props[prop], prop).join(', ');
const valueLabel = (prop, v) => {
  const names = propsOf(c.props[prop], prop);
  if (names.length === 1) return v;
  const on = Object.entries(c.props[prop].args[v]).filter(([, x]) => x === true);
  return (on.length ? on : [[names[0], false]]).map(([n, x]) => `${n}: ${x}`).join(', ');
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
const exists = (dottedPath) => {
  let node = ZH_TOKENS;
  for (const k of dottedPath.split('.')) { node = node?.[k]; if (node === undefined) return false; }
  return '$value' in node;
};
// The category collection first, as the contract check does: a Containers token can be named opacity/scrim.
const inCategory = (t) => exists(`${c.category}/${t}`.replace(/\//g, '.'));
const dotted = (t) => (SHARED_ROOTS.includes(t.split('/')[0]) && !inCategory(t) ? t : `${c.category}/${t}`).replace(/\//g, '.');
const tokenBindings = (c.tokens ?? []).filter((b) => b.property !== 'textStyle');
const pathsOf = (bindings) => {
  const out = [];
  for (const b of bindings) for (const combo of combos) if (applies(b, combo)) out.push(dotted(fill(b.token, combo)));
  return [...new Set(out)];
};
const missingTokens = pathsOf(tokenBindings).filter((t) => !exists(t));
if (missingTokens.length) fail(`these tokens aren't in the zeroheight token file (run pnpm tokens): ${missingTokens.join(', ')}`);
const tokenTable = (paths) =>
  `<tokens-management-v2 show-resolved-alias-values="true"><column name="Light"/>${paths.map((t) => `<token path="${esc(t)}" token-set-id="${config.tokenSetId}"/>`).join('')}</tokens-management-v2>`;
const isShared = (b) => SHARED_ROOTS.includes(b.token.split('/')[0]) && !inCategory(fill(b.token, combos[0]));
const stateOf = (b) => b.when?.state;
const groups = {
  size: tokenBindings.filter((b) => !isShared(b) && b.token.startsWith('size/')),
  colour: tokenBindings.filter((b) => !isShared(b) && !b.token.startsWith('size/')),
  interaction: tokenBindings.filter((b) => isShared(b) && b.part !== 'focus-ring' && stateOf(b)?.every((s) => interactive.includes(s))),
  disabled: tokenBindings.filter((b) => isShared(b) && stateOf(b)?.length === 1 && stateOf(b)[0] === 'disabled'),
  focus: tokenBindings.filter((b) => isShared(b) && b.part === 'focus-ring'),
};
groups.otherShared = tokenBindings.filter((b) => isShared(b) && ![...groups.interaction, ...groups.disabled, ...groups.focus].includes(b));
const sizeProp = Object.keys(c.props ?? {}).find((k) => groups.size.some((b) => b.token.includes(`{${k}}`)));
const sizePaths = sizeProp
  ? c.props[sizeProp].values.flatMap((v) => pathsOf(groups.size.filter((b) => b.token.includes(`{${sizeProp}}`))).filter((t) => t.split('.').includes(v)))
  : [];
const sizeRest = pathsOf(groups.size.filter((b) => !sizeProp || !b.token.includes(`{${sizeProp}}`)));
const colourProp = Object.keys(c.props ?? {})
  .map((k) => [k, groups.colour.filter((b) => b.token.includes(`{${k}}`)).length])
  .filter(([, n]) => n > 0)
  .sort((a, b) => b[1] - a[1])[0]?.[0];
const conditions = (b) => Object.entries(b.when ?? {}).filter(([k]) => k !== 'state').map(([k, v]) => `${fp(k)}: ${v.join(', ')}`).join('; ') || 'Always';

// ---- Usage (non-technical) --------------------------------------------------------------------
// One line per contract status: STATUS, from status.mjs.
if (!STATUS[c.status]) fail(`no status line for "${c.status}"`);
const storyChoice = Object.fromEntries(items(sec('Stories')?.body ?? []).map((i) => [i.key, i.text]));
const exampleId = storyChoice.example ?? storyIds.find((s) => s.id !== 'playground')?.id;

const usage = [];
const dep = c.status === 'deprecated' && c.deprecation;
const statusLine = [
  esc(STATUS[c.status]),
  ...(dep ? [md(dep.reason), ...(dep.replacedBy ? [`Use <strong>${esc(displayName(dep.replacedBy))}</strong> instead.`] : []), `It will be removed: ${esc(dep.removal)}.`] : []),
].join(' ');
usage.push(`<callout background="2">${p(`<strong>Status:</strong> ${statusLine}`)}</callout>`);
// A component that holds a list of others (a Checkbox Group) needs more room.
const tall = Object.values(c.layout ?? {}).some((n) => n.slot);
// A field people type in: its label and the text under it need some room too.
const isField = c.anatomy.includes('field');
// A field that is a button (a select: it has a pressed state) opens a list: no editing, and the focus ring is for the keyboard only.
const isButtonField = isField && (c.states ?? []).includes('pressed');
usage.push(h(2, 'Example'), storybook(exampleId, { height: tall ? 210 : isField ? 160 : 120, code: false, controls: false }));

usage.push(h(2, 'What it does'), ul(bullets(sec('What it does').body).map(md)));

const anatomy = items(sec('Anatomy')?.body ?? []);
if (anatomy.length) {
  usage.push(h(2, 'Anatomy'), design('Anatomy'));
  usage.push(table([['Part', 'What it is'], ...anatomy.map((a) => [`<strong>${esc(cap(a.key.replace(/-/g, ' ')))}</strong>`, md(a.text)])]));
}

usage.push(h(2, 'Properties'), p('The names and values are the same in Figma, in Storybook and in code.'));
for (const sub of sec('Properties').subs) {
  const def = c.props[sub.title];
  usage.push(h(3, fp(sub.title)));
  usage.push(p(`${md(paragraphs(sub.body).join(' '))} <code>${esc(valueLabel(sub.title, def.default))}</code> is the default.`));
  usage.push(design(fp(sub.title)));
  const byValue = Object.fromEntries(items(sub.body).map((i) => [i.key, i.text]));
  usage.push(table([['Option', 'When to use it'], ...def.values.map((v) => [`<code>${esc(valueLabel(sub.title, v))}</code>`, md(byValue[v])])]));
}

const icons = items(sec('Icons')?.body ?? []);
if (icons.length) {
  // The Content frame shows the optional icons; a component whose only icon is always shown has none.
  usage.push(h(2, 'Icons'), Object.values(c.iconSlots ?? {}).some((s) => s.toggle) ? design('Content') : '');
  usage.push(table([['Icon', 'When to use it'], ...icons.map((i) => [`<code>${esc(c.iconSlots[i.key]?.prop ?? i.key)}</code>`, md(i.text)])]));
}

if (states.length > 1) {
  usage.push(h(2, 'States'), design('States'));
  const st = Object.fromEntries(items(sec('States')?.body ?? []).map((i) => [i.key, i.text]));
  if (st.interaction) usage.push(p(md(st.interaction)));
  if (st.disabled) usage.push(p(`<strong>Disabled:</strong> ${md(st.disabled)}`));
}

for (const sub of sec('Guidance')?.subs ?? []) usage.push(h(2, sub.title), freeForm(sub.body));

if (c.rules) {
  const rules = [];
  for (const [type, label] of [['do', 'Do'], ['dont', 'Don’t']]) {
    (c.rules[type] ?? []).forEach((r, i) => {
      const itemId = r.example?.length ? ruleItem(`${label} ${i + 1}`) : undefined;
      if (r.example?.length && !itemId) missingDesigns.push(`${name} / ${label} ${i + 1}`);
      rules.push(`<rule type="${type}"${itemId ? ` item-id="${itemId}"` : ''}>${md(r.text)}</rule>`);
    });
  }
  usage.push(h(2, 'Do’s and don’ts'), `<rules>${rules.join('')}</rules>`);
}

const behavior = sec('Behavior')?.subs ?? [];
if (behavior.length) {
  usage.push(h(2, 'Behavior'));
  for (const sub of behavior) usage.push(h(3, sub.title), freeForm(sub.body));
}

const related = items(sec('Related')?.body ?? []);
if (related.length) usage.push(h(2, 'Related components'), table([['Component', 'When to use it instead'], ...related.map((r) => [`<strong>${esc(displayName(r.key))}</strong>`, md(r.text)])]));

// ---- Content (writing) ------------------------------------------------------------------------
const content = [];
for (const sub of sec('Content')?.subs ?? []) content.push(h(2, sub.title), freeForm(sub.body));

// ---- Code -------------------------------------------------------------------------------------
const code = [];
// The commit tells ds-sync-zeroheight what the page was built from (the next sync diffs from it).
code.push(`<callout>${p(`Generated from <code>${esc(name)}.docs.md</code>, <code>${esc(name)}.contract.json</code> and the Storybook stories${preview ? '' : ` at commit <code>${commit}</code> on main`}. Change the code, not this page.`)}</callout>`);
if (storyIds.some((s) => s.id === 'playground')) {
  code.push(h(2, 'Playground'), p('Change the controls to try every property. Select <strong>Show code</strong> to copy the snippet.'), storybook('playground', { height: tall ? 236 : isField ? 186 : 146 }));
}
// A copyable code block (zeroheight's code-only jsx livecode): the import and the component with
// every prop at its default, the first icon slot with its Figma icon and the stories' label: the
// children, or the aria-label of a component that shows no text. An icon slot with a toggle is
// optional (no icon by default in code); one without is required.
const label = storiesSrc.match(/children:\s*'([^']*)'/)?.[1];
const ariaLabel = storiesSrc.match(/'aria-label':\s*'([^']*)'/)?.[1];
const slot = Object.values(c.iconSlots ?? {}).find((s) => s.default);
// Props that take the component's value (a Radio's value): a required one is in the snippet, named after the label.
const valueProps = c.valueProps ?? [];
// A contract prop with "args" is set in code through other props (Checked: isSelected, isIndeterminate):
// its code props are the args' keys, and one that is false by default isn't in the snippet.
const codeProps = (def) => [...new Set(Object.values(def.args).flatMap((a) => Object.keys(a)))];
const defaultArgs = (def) => Object.entries(def.args[def.default] ?? {}).filter(([, v]) => v !== false);
const attrs = [
  ...(label ? valueProps.filter((v) => v.default === 'required').map((v) => `${v.prop}="${kebab(label).replace(/ /g, '-')}"`) : []),
  ...(label === undefined && ariaLabel !== undefined ? [`aria-label="${ariaLabel}"`] : []),
  ...Object.entries(c.props ?? {}).flatMap(([prop, def]) => (def.args
    ? defaultArgs(def).map(([k, v]) => (v === true ? k : typeof v === 'string' ? `${k}="${v}"` : `${k}={${JSON.stringify(v)}}`))
    : [`${prop}="${def.default}"`])),
  ...(slot ? [`${slot.prop}="${slot.default}"`] : []),
];
// A component that holds others in a slot (a Checkbox Group) is shown with its title and the stories' options,
// a field with its label.
// A plain part's slot (a card's content and footer, under "parts") is a row of the props table instead.
const slotEntry = Object.entries(c.layout ?? {}).find(([p, n]) => n.slot && !c.parts?.[p]);
const slotNode = slotEntry?.[1];
// A slot on container (a Menu) holds its items straight in the component; they take an id, as React Aria's collections do.
const slotOnContainer = slotEntry?.[0] === 'container';
const slotItem = slotNode && c.components[slotNode.children.find((ch) => c.components?.[ch])].component;
const slotOptions = slotNode ? (storiesSrc.match(/const OPTIONS = '([^']*)'/)?.[1] ?? '').split(',').map((x) => x.trim()).filter(Boolean) : [];
const groupLabel = ((slotNode && !slotOnContainer) || isField) && storiesSrc.match(/\n    label:\s*'([^']*)'/)?.[1];
if (groupLabel) attrs.unshift(`label="${groupLabel}"`);
// A plain text part (a card's title and description) is shown with the stories' text, before the options.
const partText = Object.entries(c.parts ?? {}).filter(([part, sp]) => !c.layout?.[part]?.slot && sp.content.prop !== 'children')
  .map(([, sp]) => [sp.content.prop, storiesSrc.match(new RegExp(`\\n    ${sp.content.prop}:\\s*'([^']*)'`))?.[1]]).filter(([, v]) => v);
attrs.unshift(...partText.map(([k, v]) => `${k}="${v}"`));
// A list that opens over the page (a select's options) is shown with the stories' first three options, as <NameOption id="…">.
const listItem = !slotNode && c.components?.option?.overlay && new RegExp(`export function ${name}Option\\b`).test(fs.readFileSync(path.join(dir, `${name}.tsx`), 'utf8')) ? `${name}Option` : null;
const listOptions = listItem ? (storiesSrc.match(/const OPTIONS = '([^']*)'/)?.[1] ?? '').split(',').map((x) => x.trim()).filter(Boolean).slice(0, 3) : [];
const slotCode = slotOptions.map((x) => `  <${slotItem} ${slotOnContainer ? 'id' : 'value'}="${kebab(x).replace(/ /g, '-')}">${x}</${slotItem}>\n`).join('')
  + listOptions.map((x) => `  <${listItem} id="${x}">${x}</${listItem}>\n`).join('');
const open = `<${name}\n${attrs.map((a) => `  ${a}\n`).join('')}`;
const snippet = `import { ${[name, slotItem, listOptions.length ? listItem : null].filter(Boolean).sort().join(', ')} } from '@total-recall/react';\n\n${slotCode ? `${open}>\n${slotCode}</${name}>` : label === undefined ? `${open}/>` : `${open}>\n  ${label}\n</${name}>`}`;
if (snippet.includes(']]>')) fail('the code snippet can\'t contain "]]>"');
code.push(h(2, 'Usage'), p(`The options are at their default values${slot?.toggle ? `; <code>${esc(slot.prop)}</code> is optional` : ''}. Select the copy button to copy the code.`),
  `<livecode template="jsx"><code-file name="/main.jsx"><![CDATA[${snippet}]]></code-file></livecode>`);
const propTable = [['Prop', 'Values', 'Default', 'Description']];
if ((c.a11y?.requires ?? []).some((x) => x.startsWith('aria-label'))) {
  propTable.push(['<code>aria-label</code>', 'Text', 'required', `${md(c.a11y.requires.find((x) => x.startsWith('aria-label')).replace(/^aria-label:\s*/, ''))}.`.replace(/^./, (ch) => ch.toUpperCase())]);
}
// A part that shows a prop's text (an error message): its row follows the prop it depends on; one that
// is always there (a label) comes first.
const contentRows = Object.values(c.components ?? {}).filter((r) => r.content).map((r) => ({
  after: Object.keys(r.when ?? {}).at(-1) ?? null,
  row: [`<code>${esc(r.content.prop)}</code>`, 'Text', md(r.content.default), md(r.content.description)],
}));
const addContent = (prop) => propTable.push(...contentRows.filter((r) => r.after === prop).map((r) => r.row));
addContent(null);
// A plain part that shows a prop (a card's title; its content and footer are slots, so they take anything).
for (const [part, spec] of Object.entries(c.parts ?? {})) {
  propTable.push([`<code>${esc(spec.content.prop)}</code>`, c.layout?.[part]?.slot ? 'Any content' : 'Text', md(spec.content.default), md(spec.content.description)]);
}
// A value prop takes text (a field's value), or a number when its default is one (a textarea's rows).
for (const v of valueProps) propTable.push([`<code>${esc(v.prop)}</code>`, /^\d+$/.test(v.default) ? 'Number' : 'Text', md(v.default), md(v.description)]);
if (slotNode) propTable.push([`<code>${esc(slotNode.slot)}</code>`, `<code>${esc(slotItem)}</code> elements`, 'required', slotOnContainer ? 'The items: any number of them, in order.' : 'The options: any number of them, in order.']);
for (const [prop, def] of Object.entries(c.props ?? {})) {
  if (def.args) {
    for (const key of codeProps(def)) {
      const values = [...new Set(Object.values(def.args).map((a) => a[key]).filter((v) => v !== undefined))];
      const list = values.every((v) => typeof v === 'boolean') ? [true, false] : values;
      propTable.push([`<code>${esc(key)}</code>`, list.map((v) => `<code>${esc(v)}</code>`).join(', '), `<code>${esc(def.args[def.default]?.[key] ?? false)}</code>`, md(def.description ?? '')]);
    }
    addContent(prop);
    continue;
  }
  propTable.push([`<code>${esc(prop)}</code>`, def.values.map((v) => `<code>${esc(v)}</code>`).join(', '), `<code>${esc(def.default)}</code>`, md(def.description ?? '')]);
  addContent(prop);
}
for (const slot of Object.values(c.iconSlots ?? {})) propTable.push([`<code>${esc(slot.prop)}</code>`, 'Icon name from the Icons page', slot.toggle ? 'none' : 'required', md(slot.description ?? '')]);
if (states.includes('disabled')) propTable.push(['<code>isDisabled</code>', '<code>true</code>, <code>false</code>', '<code>false</code>', isButtonField ? 'Uses the shared disabled colours and doesn’t open.' : isField ? 'Uses the shared disabled colours and can’t be edited.' : 'Uses the shared disabled colours and ignores presses.']);
code.push(h(2, 'Props'), table(propTable));
if (interactive.length) {
  const names = interactive.map(cap);
  const joined = names.length === 1 ? names[0] : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
  code.push(p(`${joined} aren’t props: React Aria tracks them. Every other React Aria prop passes through.`));
}

// ---- Tokens -----------------------------------------------------------------------------------
const tokens = [];
tokens.push(p(`${esc(displayName(name))} uses only the <strong>${esc(cap(c.category))}</strong> tokens and the shared tokens. The tables show the Light theme values.`));
if (sizePaths.length || sizeRest.length) tokens.push(h(2, 'Size'), tokenTable([...new Set([...sizePaths, ...sizeRest])]));
const textStyles = (c.tokens ?? []).filter((b) => b.property === 'textStyle');
if (textStyles.length) tokens.push(p(`Text style: ${textStyles.map((b) => `${esc(Object.values(b.when ?? {}).flat().map(cap).join(', ') || 'All')} <code>${esc(b.token)}</code>`).join(', ')}.`));
if (groups.colour.length) {
  tokens.push(h(2, 'Colour'));
  if (colourProp) {
    tokens.push(`<tabs>${c.props[colourProp].values.map((v) => `<tab name="${esc(cap(v))}">${tokenTable(pathsOf(groups.colour).filter((t) => t.split('.').includes(v)))}</tab>`).join('')}</tabs>`);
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
// Only a component built on React Aria says so (a card is a plain element).
const onReactAria = /from 'react-aria(-components)?'/.test(fs.readFileSync(path.join(dir, `${name}.tsx`), 'utf8'));
if (a11y.role) accItems.push(`Role: <code>${esc(a11y.role)}</code>.${onReactAria ? ' Built on React Aria, so it works with a keyboard, touch and screen readers.' : ''}`);
for (const r of a11y.requires ?? []) accItems.push(`Needs ${md(r.charAt(0).toLowerCase() + r.slice(1))}.`);
if (a11y.keyboard?.length) accItems.push(`Keyboard: ${a11y.keyboard.map((k) => `<code>${esc(k)}</code>`).join(', ')}.`);
for (const n of a11y.notes ?? []) accItems.push(md(n));
if (groups.focus.length) accItems.push(isField && !isButtonField ? 'The focus ring shows while the field has focus, after a click too.' : 'The focus ring appears only for keyboard focus.');
if (Object.keys(c.iconSlots ?? {}).length) accItems.push('Icons are decorative and hidden from assistive technology.');

// ---- page -------------------------------------------------------------------------------------
const TOKENS_TAB = false;
const tabs = [['Usage', usage], ['Content', content], ['Code', code], ['Tokens', tokens], ['Accessibility', [h(2, 'Accessibility'), ul(accItems)]]]
  .filter(([, b]) => b.length);
const hidden = (label) => (label === 'Tokens' && !TOKENS_TAB ? ' hidden="true"' : '');
const xml = `<zh-doc><zh-intro>${p(md(doc.summary))}</zh-intro>${tabs.map(([label, b], i) => `<doc-tab name="${label}" order="${i + 1}"${hidden(label)}>${b.join('')}</doc-tab>`).join('')}</zh-doc>\n`;

const outDir = path.join(here, 'out');
fs.mkdirSync(outDir, { recursive: true });
const outPath = opt('xml') ? path.resolve(opt('xml')) : path.join(outDir, `${name}.xml`);
fs.writeFileSync(outPath, xml);
console.log(`Wrote ${path.relative(process.cwd(), outPath)} (${xml.length} chars, tabs: ${tabs.map(([l]) => l + (hidden(l) ? ' (hidden)' : '')).join(', ')})`);
if (missingDesigns.length) console.warn(`No zeroheight design ids for ${missingDesigns.length} frame(s), so no image there: ${missingDesigns.join(', ')}. Write ${path.relative(process.cwd(), designsPath)} (docs/component-docs.md).`);
