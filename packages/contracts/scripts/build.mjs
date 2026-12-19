// Validates every component contract, writes dist/contracts.json and generates the type
// file next to each contract.
//
// For each packages/react/src/**/<Name>.contract.json it checks that (and, when <Name>.docs.md
// exists, that it covers the contract: see checkDocs):
//   1. the contract is valid JSON with every required field and no unknown ones
//      (contract.schema.json describes them), and each prop default is one of its values;
//   2. for every combination of props × states, each token binding that applies resolves to
//      a real token (or text style), and no part/property gets two different tokens;
//   3. only the category collection, text styles and the shared tokens (focus ring, state
//      overlays, disabled colours) are used;
//   4. every binding applies to at least one combination (no dead bindings);
//   5. <Name>.module.css uses exactly the --tr- tokens the contract lists, no more, no less;
//   6. <Name>.stories.tsx exists, exports Playground and has the contract's title;
//   7. every anatomy part is marked with data-part="<part>" in <Name>.tsx (or handed on as
//      'data-part': '<part>'), and every rule
//      example uses valid values for the contract's variant props;
//   8. colours that apply only when disabled use the shared disabled tokens: colors/state/disabled
//      (fills), colors/border/disabled (outlines), colors/surface/on-surface/disabled (text and
//      icons) or colors/state/inverse/disabled (anything on inverse);
//   9. every part listed in "components" is an anatomy part, has no token bindings of its own
//      (they belong to the nested component), and names a component that has a contract; in the
//      object form, every prop it sets exists on that component and every value it can take, for
//      every combination of the parent, is one of that prop's values;
//  10. every part listed in "icons" is an anatomy part, every icon name exists in
//      packages/icons/icons.json, and <Name>.tsx draws it with <Icon name=…>.
//  11. every part listed in "iconSlots" is an anatomy part not also under "icons" (fixed),
//      its default is in icons.json, <Name>.tsx has its prop, its Figma names don't clash with
//      the variant props, and <Name>.stories.tsx builds its controls with iconSlotArgs.
//  12. "layout" names anatomy parts only; container is the root, every other part has at most
//      one parent, there are no loops, a part that is another component has no entry of its own,
//      a "slot" holds at least one other component (plain parts and repeats only as sample content there),
//      "grow" names one of the entry's children, and direction / align / justify resolve to an allowed value for every combination;
//      figma.text names anatomy parts; figma.textProps names value props and their part's tokens (lines: a whole number);
//      figma.codeOnly names an anatomy part outside the layout, or part.property of a binding;
//      figma.native names token-less anatomy parts marked by an aria-hidden span; figma.icons picks one of the part's icons for every
//      combination; a "components" count is a whole number of at least 1, and the prop its "content"
//      names is in <Name>.tsx; every part it "hide"s has a "toggle" in the nested contract; its "each"
//      has one entry per instance; a slot on a part other than container may hold only "text" instead
//      (the part's own text, which then needs a text style); "wrap" only on a horizontal part.
//  15. every part under "parts" is a plain anatomy part (not under "components"), its content prop is in
//      <Name>.tsx, and its "toggle" is show + that prop. A building block that only sits in a slot (a card's
//      actions, the user's Buttons) is sample content and needs no data-part.
//  13. one name everywhere: a prop's key is the code prop's name, and Figma and Storybook use it as it
//      is. The only names without a prop are State (hovered, pressed, focused) and the show… booleans
//      (show + the prop, e.g. showLeadingIcon). Storybook controls have no name of their own.
//  14. every prop in "valueProps" (a Radio's value) is not a variant prop, and <Name>.tsx declares it.
//
// It also writes <Name>.contract.d.json.ts: the contract's exact literal types, so that
// `import contract from './Button.contract.json'` gives 'filled' | 'outlined' | 'text'
// instead of string. The file is generated; CI fails if it is out of date.
// No dependencies: `node packages/contracts/scripts/build.mjs`.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseDocs, items, bullets, paragraphs, SECTIONS as DOC_SECTIONS } from './docs-md.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '../../..');
const COMPONENTS = path.join(repo, 'packages/react/src');
const TOKENS = path.join(repo, 'packages/tokens/src/total-recall.tokens.json');
const OUT = path.resolve(here, '../dist/contracts.json');

// ---- tokens ---------------------------------------------------------------------------------
const doc = JSON.parse(fs.readFileSync(TOKENS, 'utf8'));
// Shared semantic tokens every component may use directly (focus ring, state overlays, disabled
// colours), listed in the token JSON under $extensions["io.total-recall"].sharedTokens.
const SHARED = new Set(doc.$extensions['io.total-recall'].sharedTokens);
// The four disabled roles: background, border, and text and icons (one token for both).
const DISABLED = new Set(['colors.state.disabled', 'colors.border.disabled', 'colors.surface.on-surface.disabled', 'colors.state.inverse.disabled']);
const meta = doc.$extensions['com.figma'];
const collectionKeys = new Set(meta.collections.map((c) => c.key));
const textStyles = new Set(meta.textStyles.map((s) => s.name));
const cssOf = new Map(); // dotted path -> --tr-…
const walk = (node, trail) => {
  for (const [k, v] of Object.entries(node)) {
    if (k.startsWith('$') || !v || typeof v !== 'object') continue;
    if ('$value' in v) cssOf.set([...trail, k].join('.'), v.$extensions['com.figma'].codeSyntax.WEB.slice(4, -1));
    else walk(v, [...trail, k]);
  }
};
walk(doc, []);

// The property names Figma and Storybook use: each prop's own name, or the props its args stand for.
const codeNames = (props) => Object.entries(props).flatMap(([prop, def]) => (def.args ? [...new Set(Object.values(def.args).flatMap((a) => Object.keys(a)))] : [prop]));
const showName = (prop) => `show${prop.charAt(0).toUpperCase()}${prop.slice(1)}`;

// ---- find contracts -------------------------------------------------------------------------
const files = [];
const find = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) find(p);
    else if (e.name.endsWith('.contract.json')) files.push(p);
  }
};
find(COMPONENTS);

const combos = (contract) => {
  let list = [{}];
  for (const [prop, def] of Object.entries(contract.props)) {
    list = list.flatMap((c) => def.values.map((v) => ({ ...c, [prop]: v })));
  }
  return list.flatMap((c) => contract.states.map((s) => ({ ...c, state: s })));
};
const applies = (binding, combo) =>
  Object.entries(binding.when ?? {}).every(([k, allowed]) => allowed.includes(combo[k]));
const fill = (template, combo, contract) =>
  template.replace(/\{(\w+)\}/g, (_, k) => {
    const v = combo[k];
    if (v === undefined) throw new Error(`unknown placeholder {${k}}`);
    return k === 'state' ? (contract.stateTokenNames?.[v] ?? v) : v;
  });

const ICONS = new Set(Object.keys(JSON.parse(fs.readFileSync(path.resolve(repo, 'packages/icons/icons.json'), 'utf8')).icons));
const KNOWN = new Set(Object.keys(JSON.parse(fs.readFileSync(path.resolve(here, '../contract.schema.json'), 'utf8')).properties));

// <Name>.docs.md: the plain-language text for the zeroheight page (see docs/component-docs.md).
// Optional; when it exists it must cover every prop, value and icon slot of the contract, name
// only parts, components and stories that exist, and use only the known sections.
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
const sameKeys = (have, want, where, err) => {
  for (const k of want) if (!have.includes(k)) err(`${where}: missing "${k}"`);
  for (const k of have) if (!want.includes(k)) err(`${where}: "${k}" isn't in the contract`);
};
const checkDocs = (contract, dir, name, err) => {
  if (fs.existsSync(path.join(dir, `${name}.docs.json`))) err(`${name}.docs.json is the old format: move its text to ${name}.docs.md`);
  const docsPath = path.join(dir, `${name}.docs.md`);
  if (!fs.existsSync(docsPath)) return;
  const at = (m) => err(`${name}.docs.md: ${m}`);
  const doc = parseDocs(fs.readFileSync(docsPath, 'utf8'));
  doc.problems.forEach(at);
  if (doc.title !== contract.name) at(`the title is "# ${doc.title}"; the contract is "${contract.name}"`);
  if (!doc.summary) at('needs a summary paragraph under the title');
  for (const s of doc.order) if (!DOC_SECTIONS.includes(s)) at(`unknown section "## ${s}" (known: ${DOC_SECTIONS.join(', ')})`);
  const sec = (s) => doc.sections[s];
  if (!sec('What it does') || bullets(sec('What it does').body).length === 0) at('"## What it does" needs at least one bullet');
  const props = sec('Properties');
  if (!props) at('"## Properties" is missing');
  else {
    sameKeys(props.subs.map((s) => s.title), Object.keys(contract.props ?? {}), '## Properties', at);
    for (const sub of props.subs) {
      const def = contract.props?.[sub.title];
      if (!def) continue;
      if (!paragraphs(sub.body).length) at(`### ${sub.title} needs a summary line`);
      sameKeys(items(sub.body).map((i) => i.key), def.values, `### ${sub.title} values`, at);
    }
  }
  const slotParts = Object.keys(contract.iconSlots ?? {});
  if (slotParts.length || sec('Icons')) sameKeys(items(sec('Icons')?.body ?? []).map((i) => i.key), slotParts, '## Icons', at);
  const stateItems = items(sec('States')?.body ?? []);
  for (const i of stateItems) if (!['disabled', 'interaction'].includes(i.key)) at(`## States: unknown "${i.key}" (disabled, interaction)`);
  if (contract.states?.includes('disabled') && !stateItems.some((i) => i.key === 'disabled')) at('## States needs "- disabled:": the contract has a disabled state');
  for (const i of items(sec('Anatomy')?.body ?? [])) if (!(contract.anatomy ?? []).includes(i.key)) at(`## Anatomy: "${i.key}" isn't a part in the contract's anatomy`);
  for (const i of items(sec('Related')?.body ?? [])) if (!contractNames.has(i.key)) at(`## Related: "${i.key}" has no contract`);
  const stories = items(sec('Stories')?.body ?? []);
  if (stories.length) {
    const storiesPath = path.join(dir, `${name}.stories.tsx`);
    const exports = fs.existsSync(storiesPath)
      ? [...fs.readFileSync(storiesPath, 'utf8').matchAll(/export const (\w+)/g)].map((m) => kebab(m[1]))
      : [];
    for (const { key, text } of stories) {
      if (key !== 'example') at(`## Stories: unknown "${key}" (example)`);
      else if (!exports.includes(text)) at(`## Stories: "${text}" is not a story in ${name}.stories.tsx (${exports.join(', ')})`);
    }
  }
};

// Literal TypeScript type of a JSON value, readonly all the way down.
const typeOf = (v, indent = 0) => {
  const pad = '  '.repeat(indent);
  if (Array.isArray(v)) return `readonly [${v.map((x) => typeOf(x, indent)).join(', ')}]`;
  if (v && typeof v === 'object') {
    const body = Object.entries(v).map(([k, x]) => `${pad}  readonly ${JSON.stringify(k)}: ${typeOf(x, indent + 1)};`).join('\n');
    return `{\n${body}\n${pad}}`;
  }
  return JSON.stringify(v);
};
const typeFile = (name, contract) => {
  const { $schema, ...rest } = contract;
  return `// Generated from ${name}.contract.json by packages/contracts/scripts/build.mjs. Do not edit.
// Gives the JSON import its exact literal types (TypeScript allowArbitraryExtensions).
declare const contract: ${typeOf(rest)};
export default contract;
`;
};

const problems = [];
const out = [];
// For the status rules: every contract name, and the components with a zeroheight page.
const contractNames = new Set(files.map((f) => path.basename(f, '.contract.json')));
const zeroheightPages = JSON.parse(fs.readFileSync(path.join(repo, 'scripts/zeroheight/config.json'), 'utf8')).pages ?? {};

for (const file of files.sort()) {
  const rel = path.relative(repo, file);
  const name = path.basename(file, '.contract.json');
  const dir = path.dirname(file);
  const err = (m) => problems.push(`${rel}: ${m}`);
  let contract;
  try {
    contract = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (e) {
    err(`not valid JSON: ${e.message}`);
    continue;
  }
  for (const key of Object.keys(contract)) if (!KNOWN.has(key)) err(`unknown field "${key}"`);

  // 1. shape
  const missing = ['name', 'status', 'description', 'category', 'anatomy', 'props', 'states', 'tokens', 'a11y', 'rules', 'figma', 'storybook']
    .filter((key) => contract?.[key] === undefined);
  for (const key of missing) err(`missing "${key}"`);
  if (missing.length) continue;
  if (contract.name !== name) err(`name "${contract.name}" does not match the file name "${name}"`);
  if (!['alpha', 'beta', 'stable', 'deprecated'].includes(contract.status)) err(`unknown status "${contract.status}"`);
  // Status rules (docs/storybook-conventions.md, "Status"). beta's requirements (stories, Figma
  // set, tokens) are checked for every contract below; stable adds the docs and the page.
  if (contract.status === 'stable') {
    if (!fs.existsSync(path.join(dir, `${name}.docs.md`))) err(`status "stable" needs ${name}.docs.md (reviewed by design)`);
    if (!zeroheightPages[name]) err(`status "stable" needs a zeroheight page: sync it (ds-sync-zeroheight) and add it to scripts/zeroheight/config.json → pages`);
  }
  if (contract.status === 'deprecated') {
    const d = contract.deprecation;
    if (!d?.reason || !d?.removal) err('status "deprecated" needs "deprecation" with "reason" and "removal"');
    if (d?.replacedBy && !contractNames.has(d.replacedBy)) err(`deprecation.replacedBy "${d.replacedBy}" is not a contract`);
    if (d?.replacedBy === name) err('deprecation.replacedBy names the component itself');
  } else if (contract.deprecation) err(`"deprecation" is only for status "deprecated" (this one is "${contract.status}")`);
  if (!collectionKeys.has(contract.category)) err(`category "${contract.category}" is not a token collection`);
  if (contract.states[0] !== 'default') err(`states must start with "default"`);
  for (const [prop, def] of Object.entries(contract.props)) {
    if (!def.values.includes(def.default)) err(`props.${prop}.default "${def.default}" is not one of its values`);
    // 13. one name everywhere: the key is the code prop, unless it stands for several (args lists them)
    if ('figma' in def) err(`props.${prop}.figma: Figma uses the prop's own name; remove it`);
    const named = [...new Set(Object.values(def.args ?? {}).flatMap((a) => Object.keys(a)))];
    if (named.length === 1 && named[0] !== prop) err(`props.${prop}: name it after the code prop, "${named[0]}"`);
    for (const value of Object.keys(def.args ?? {})) {
      if (!def.values.includes(value)) err(`props.${prop}.args has "${value}", which is not one of its values`);
    }
  }

  // 2–4. bindings
  const used = new Map(); // binding index -> count
  const resolved = new Map(); // css name -> token path
  const cells = [];
  for (const combo of combos(contract)) {
    const seen = new Map();
    const cell = { combo, bindings: [] };
    contract.tokens.forEach((b, i) => {
      if (!applies(b, combo)) return;
      used.set(i, (used.get(i) ?? 0) + 1);
      let token;
      try { token = fill(b.token, combo, contract); } catch (e) { err(`tokens[${i}]: ${e.message}`); return; }
      const key = `${b.part}.${b.property}`;
      if (seen.has(key) && seen.get(key) !== token) err(`${key} gets both ${seen.get(key)} and ${token} for ${JSON.stringify(combo)}`);
      seen.set(key, token);
      if (b.property === 'textStyle') {
        if (!textStyles.has(token)) err(`tokens[${i}]: text style "${token}" does not exist`);
        cell.bindings.push({ part: b.part, property: b.property, textStyle: token });
        return;
      }
      const segs = token.split('/');
      // A path in the category collection wins (containers.opacity.scrim); otherwise a path that
      // starts with a collection key is absolute (colors/focus-ring).
      const inCategory = [contract.category, ...segs].join('.');
      const absolute = !cssOf.has(inCategory) && collectionKeys.has(segs[0]);
      const dotted = absolute ? segs.join('.') : inCategory;
      if (absolute && !SHARED.has(dotted)) err(`tokens[${i}]: ${token} is outside the "${contract.category}" collection; only the shared tokens (focus ring, state overlays, disabled colours) can be used from outside it`);
      const css = cssOf.get(dotted);
      if (!css) { err(`tokens[${i}]: ${dotted} does not exist (for ${JSON.stringify(combo)})`); return; }
      resolved.set(css, dotted);
      cell.bindings.push({ part: b.part, property: b.property, token: dotted, css });
    });
    cells.push(cell);
  }
  contract.tokens.forEach((b, i) => { if (!used.get(i)) err(`tokens[${i}] (${b.part}.${b.property}) never applies`); });
  // 8. disabled colours
  contract.tokens.forEach((b, i) => {
    const onlyDisabled = b.when?.state?.length === 1 && b.when.state[0] === 'disabled';
    const colour = b.property !== 'textStyle' && /colou?r|background|border|fill|stroke/.test(b.property);
    if (onlyDisabled && colour && !DISABLED.has(b.token.split('/').join('.'))) {
      err(`tokens[${i}] (${b.part}.${b.property}) is disabled-only but uses ${b.token}; use colors/state/disabled (fills), colors/border/disabled (outlines), colors/surface/on-surface/disabled (text and icons) or colors/state/inverse/disabled (on inverse)`);
    }
  });

  // 5. CSS module matches the contract
  const cssFile = path.join(dir, `${name}.module.css`);
  if (!fs.existsSync(cssFile)) err(`missing ${name}.module.css`);
  else {
    const css = fs.readFileSync(cssFile, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    const inCss = new Set([...css.matchAll(/var\((--tr-[a-z0-9-]+)/g)].map((m) => m[1]));
    for (const v of inCss) if (!resolved.has(v)) err(`${name}.module.css uses ${v}, which the contract does not list`);
    for (const v of resolved.keys()) if (!inCss.has(v)) err(`contract lists ${v} (${resolved.get(v)}), but ${name}.module.css never uses it`);
  }

  // 7. anatomy marked in the component; rule examples valid
  const tsxFile = path.join(dir, `${name}.tsx`);
  let tsxSource;
  if (!fs.existsSync(tsxFile)) err(`missing ${name}.tsx`);
  else {
    const tsx = fs.readFileSync(tsxFile, 'utf8');
    tsxSource = tsx;
    // A building block that only sits in a slot is the user's own content (a card's actions): sample content, unmarked.
    const sampleOnly = (part) => !!contract.components?.[part]
      && Object.values(contract.layout ?? {}).some((n) => n.slot !== undefined && n.children.includes(part))
      && !Object.values(contract.layout ?? {}).some((n) => n.slot === undefined && n.children.includes(part));
    for (const part of contract.anatomy) {
      if (sampleOnly(part)) continue;
      // data-part="x" on an element, or 'data-part': 'x' in props handed to a nested component
      // (a Menu marks the items inside it as "item").
      if (!tsx.includes(`data-part="${part}"`) && !tsx.includes(`'data-part': '${part}'`)) err(`anatomy part "${part}" is not marked with data-part="${part}" in ${name}.tsx`);
    }
  }
  for (const kind of ['do', 'dont']) {
    contract.rules[kind].forEach((rule, i) => {
      if (typeof rule !== 'object' || !rule.text) { err(`rules.${kind}[${i}] needs a "text"`); return; }
      (rule.example ?? []).forEach((props, j) => {
        for (const [prop, value] of Object.entries(props)) {
          const def = contract.props[prop];
          if (def && !def.values.includes(String(value))) err(`rules.${kind}[${i}].example[${j}].${prop} is "${value}", not one of ${def.values.join(', ')}`);
        }
      });
    });
  }

  // 14. props that take the component's value
  for (const [i, v] of (contract.valueProps ?? []).entries()) {
    for (const key of ['prop', 'default', 'description']) if (typeof v[key] !== 'string' || !v[key]) err(`valueProps[${i}] needs "${key}"`);
    if (codeNames(contract.props).includes(v.prop)) err(`valueProps[${i}]: "${v.prop}" is already under "props"`);
    if (tsxSource !== undefined && !new RegExp(`\\b${v.prop}\\??:`).test(tsxSource)) err(`valueProps[${i}]: ${name}.tsx doesn't declare a prop "${v.prop}"`);
  }

  // 15. plain parts that show a prop's content (a card's title): their toggle and content
  for (const [part, spec] of Object.entries(contract.parts ?? {})) {
    if (!contract.anatomy.includes(part)) err(`parts.${part}: "${part}" is not an anatomy part`);
    if (contract.components?.[part]) err(`parts.${part}: "${part}" is another component; give its toggle and content under "components"`);
    for (const k of Object.keys(spec)) if (!['toggle', 'content'].includes(k)) err(`parts.${part}: unknown key "${k}"`);
    const ct = spec.content ?? {};
    for (const key of ['prop', 'default', 'description']) if (typeof ct[key] !== 'string' || !ct[key]) err(`parts.${part}.content needs "${key}"`);
    for (const key of Object.keys(ct)) if (!['prop', 'default', 'description'].includes(key)) err(`parts.${part}.content: unknown field "${key}"`);
    if (ct.prop && tsxSource !== undefined && !new RegExp(`\\b${ct.prop}\\??:`).test(tsxSource)) err(`parts.${part}.content.prop: ${name}.tsx doesn't declare a prop "${ct.prop}"`);
    if (ct.prop && codeNames(contract.props).includes(ct.prop)) err(`parts.${part}.content.prop: "${ct.prop}" is already under "props"`);
    if (spec.toggle !== undefined && spec.toggle !== showName(ct.prop ?? '')) err(`parts.${part}.toggle: "${spec.toggle}" must be show + the prop in "content" (${showName(ct.prop ?? 'prop')})`);
  }

  // 9. nested components (checked against the full list after the loop)
  for (const [part, ref] of Object.entries(contract.components ?? {})) {
    const component = typeof ref === 'string' ? ref : ref.component;
    if (!contract.anatomy.includes(part)) err(`components.${part}: "${part}" is not an anatomy part`);
    if (contract.tokens.some((b) => b.part === part)) err(`components.${part}: part "${part}" is ${component}; its tokens belong in ${component}.contract.json`);
  }

  // 10. icons by semantic name
  for (const [part, names] of Object.entries(contract.icons ?? {})) {
    if (!contract.anatomy.includes(part)) err(`icons.${part}: "${part}" is not an anatomy part`);
    for (const icon of names) {
      if (!ICONS.has(icon)) err(`icons.${part}: "${icon}" is not in packages/icons/icons.json`);
      else if (tsxSource !== undefined && !new RegExp(`['"]${icon}['"]`).test(tsxSource)) err(`icons.${part}: ${name}.tsx never draws "${icon}"`);
    }
  }
  // 11. swappable icon slots
  const figmaNames = new Set(codeNames(contract.props));
  for (const [part, slot] of Object.entries(contract.iconSlots ?? {})) {
    if (!contract.anatomy.includes(part)) err(`iconSlots.${part}: "${part}" is not an anatomy part`);
    for (const key of ['prop', 'default', 'description']) if (typeof slot[key] !== 'string' || !slot[key]) err(`iconSlots.${part} needs "${key}"`);
    for (const key of Object.keys(slot)) if (!['prop', 'toggle', 'default', 'description'].includes(key)) err(`iconSlots.${part}: unknown field "${key}"`);
    if (contract.icons?.[part]) err(`iconSlots.${part}: "${part}" is also under "icons"; a part is either fixed or swappable`);
    if (!ICONS.has(slot.default)) err(`iconSlots.${part}.default: "${slot.default}" is not in packages/icons/icons.json`);
    if (tsxSource !== undefined && !new RegExp(`\\b${slot.prop}\\b`).test(tsxSource)) err(`iconSlots.${part}.prop: ${name}.tsx has no prop "${slot.prop}"`);
    if (slot.toggle && slot.prop && slot.toggle !== showName(slot.prop)) err(`iconSlots.${part}.toggle: "${slot.toggle}" must be "${showName(slot.prop)}"`);
    for (const n of [slot.prop, slot.toggle].filter(Boolean)) {
      if (figmaNames.has(n)) err(`iconSlots.${part}: Figma name "${n}" is already used`);
      figmaNames.add(n);
    }
  }
  if (contract.iconSlots && Object.keys(contract.iconSlots).length) {
    const storyFile = path.join(dir, `${name}.stories.tsx`);
    if (fs.existsSync(storyFile) && !fs.readFileSync(storyFile, 'utf8').includes('iconSlotArgs(')) err(`${name}.stories.tsx must build its icon controls with iconSlotArgs(contract)`);
  }
  if (tsxSource !== undefined && /<svg\b/.test(tsxSource)) err(`${name}.tsx draws its own <svg>; use <Icon name="…"> from @total-recall/icons and list it under "icons"`);

  // 12. layout tree, sample text, repeated items
  const LAYOUT_VALUES = {
    direction: ['horizontal', 'vertical', 'stack'],
    align: ['start', 'center', 'end', 'stretch'],
    justify: ['start', 'center', 'end', 'space-between'],
  };
  const parentOf = new Map();
  const nestedParts = new Set(Object.keys(contract.components ?? {}));
  for (const [part, node] of Object.entries(contract.layout ?? {})) {
    if (!contract.anatomy.includes(part)) err(`layout.${part}: "${part}" is not an anatomy part`);
    if (nestedParts.has(part)) err(`layout.${part}: "${part}" is another component; its structure is in its own contract`);
    for (const k of Object.keys(node)) if (!['children', 'direction', 'align', 'justify', 'width', 'wrap', 'slot', 'grow'].includes(k)) err(`layout.${part}: unknown key "${k}"`);
    // A slot that holds only the part's own text (a card's content): sample text where anything can go.
    const textSlot = node.slot !== undefined && part !== 'container' && node.children?.length === 1 && node.children[0] === 'text';
    if (textSlot && !contract.tokens.some((b) => b.part === part && b.property === 'textStyle')) err(`layout.${part}.children: "text" needs a text style on ${part}`);
    if (!Array.isArray(node.children) || !node.children.length) { err(`layout.${part}.children: list the parts it holds`); continue; }
    for (const child of node.children) {
      // "text": where a container that is itself text (a label) puts its own text among its parts.
      if (child === 'text' && part === 'container' && contract.tokens.some((b) => b.part === 'container' && b.property === 'textStyle')) continue;
      if (textSlot) continue;
      if (!contract.anatomy.includes(child)) err(`layout.${part}.children: "${child}" is not an anatomy part`);
      if (child === 'container') err(`layout.${part}.children: container is the root; it can't be inside another part`);
      // A slot's children are its sample content: a part may come back there (a menu's items after a separator).
      if (parentOf.has(child) && !(node.slot !== undefined && parentOf.get(child) === part)) err(`layout.${part}.children: "${child}" is already inside ${parentOf.get(child)}`);
      parentOf.set(child, part);
    }
    if (node.slot !== undefined) {
      if (tsxSource !== undefined && !new RegExp(`\\b${node.slot}\\b`).test(tsxSource)) err(`layout.${part}.slot: ${name}.tsx has no prop "${node.slot}"`);
      // On container, the slot is a Figma-only frame that fills the variant (code has no element around the items: a menu).
      if (!textSlot && !node.children.some((ch) => nestedParts.has(ch))) err(`layout.${part}.slot: it must hold at least one other component (listed in "components")`);
      if (codeNames(contract.props).includes(node.slot)) err(`layout.${part}.slot: "${node.slot}" is already a property`);
    }
    if (node.wrap !== undefined && (typeof node.wrap !== 'boolean' || ['vertical', 'stack'].includes(node.direction))) err(`layout.${part}.wrap: only true or false, on a horizontal part`);
    if (node.width !== undefined && !['hug', 'fill'].includes(node.width)) err(`layout.${part}.width: "${node.width}" is not hug or fill`);
    if (node.grow !== undefined && (!node.children.includes(node.grow) || nestedParts.has(node.grow))) err(`layout.${part}.grow: "${node.grow}" must be one of its own children that isn't another component`);
    for (const [key, allowed] of Object.entries(LAYOUT_VALUES)) {
      const spec = node[key];
      if (spec === undefined) continue;
      for (const combo of cells.map((c) => c.combo)) {
        let v;
        if (typeof spec === 'string') v = spec.replace(/\{(\w+)\}/g, (_, k) => (k in combo ? combo[k] : `{${k}}`));
        else { const [from, map] = Object.entries(spec)[0]; v = from in combo ? map[combo[from]] : `{${from}}`; }
        if (!allowed.includes(v)) { err(`layout.${part}.${key}: "${v ?? 'nothing'}" for ${JSON.stringify(combo)} is not one of ${allowed.join(', ')}`); break; }
      }
    }
  }
  for (const part of Object.keys(contract.layout ?? {})) {
    if (part === 'container') continue;
    const seen = new Set([part]);
    for (let p = parentOf.get(part); p; p = parentOf.get(p)) {
      if (seen.has(p)) { err(`layout.${part}: loop through ${[...seen].join(' → ')}`); break; }
      seen.add(p);
    }
  }
  // isDisabled comes from the disabled state, in Figma too; State is the only property without a prop.
  if (contract.states.includes('disabled') && 'isDisabled' in contract.props) err('props.isDisabled: the disabled state already makes that property');
  if (contract.figma?.stateProperty !== 'State') err('figma.stateProperty must be "State"');
  for (const [prop, t] of Object.entries(contract.figma?.textProps ?? {})) {
    if (!(contract.valueProps ?? []).some((v) => v.prop === prop)) err(`figma.textProps.${prop}: "${prop}" is not under "valueProps"`);
    if (!contract.tokens.some((b) => b.part === t.part && b.property === t.color)) err(`figma.textProps.${prop}: no token gives "${t.part}" a "${t.color}"`);
    if (!contract.tokens.some((b) => b.part === t.part && b.property === 'textStyle')) err(`figma.textProps.${prop}: "${t.part}" has no text style`);
    if (typeof t.text !== 'string' || !t.text || typeof t.shown !== 'boolean') err(`figma.textProps.${prop} needs "text" and "shown"`);
    if (t.lines !== undefined && !(Number.isInteger(t.lines) && t.lines >= 1)) err(`figma.textProps.${prop}.lines: ${t.lines} is not a whole number of at least 1`);
  }
  // Parts the browser draws (a textarea's resize grip): no tokens of their own, a known shape, a valid when.
  for (const [part, n] of Object.entries(contract.figma?.native ?? {})) {
    if (!contract.anatomy.includes(part)) err(`figma.native.${part}: "${part}" is not an anatomy part`);
    if (contract.tokens.some((b) => b.part === part)) err(`figma.native.${part}: the browser draws "${part}"; it can't have tokens`);
    if (nestedParts.has(part) || contract.icons?.[part] || contract.iconSlots?.[part]) err(`figma.native.${part}: "${part}" is already a component or an icon`);
    if (n.shape !== 'resize-grip') err(`figma.native.${part}.shape: "${n.shape}" is not resize-grip`);
    for (const [k, vals] of Object.entries(n.when ?? {})) {
      const allowed = k === 'state' ? contract.states : contract.props[k]?.values;
      if (!allowed) { err(`figma.native.${part}.when: "${k}" is not a prop of ${name}`); continue; }
      for (const v of vals) if (!allowed.includes(v)) err(`figma.native.${part}.when.${k}: "${v}" is not one of ${allowed.join(', ')}`);
    }
    if (tsxSource !== undefined && !new RegExp(`aria-hidden="true"[^>]*data-part="${part}"|data-part="${part}"[^>]*aria-hidden="true"`).test(tsxSource)) err(`figma.native.${part}: mark it in ${name}.tsx with an empty aria-hidden span`);
  }
  for (const part of Object.keys(contract.figma?.text ?? {})) if (!contract.anatomy.includes(part)) err(`figma.text.${part}: "${part}" is not an anatomy part`);
  // What exists only in code, around the component (a modal's scrim, its margin): a part with bindings, or one binding.
  for (const entry of contract.figma?.codeOnly ?? []) {
    const [part, property, ...extra] = String(entry).split('.');
    if (extra.length || !contract.anatomy.includes(part)) { err(`figma.codeOnly: "${entry}" is not an anatomy part or part.property`); continue; }
    if (!contract.tokens.some((b) => b.part === part && (property === undefined || b.property === property))) err(`figma.codeOnly: no token binding for "${entry}"`);
    if (property === undefined && (nestedParts.has(part) || part === 'container' || Object.entries(contract.layout ?? {}).some(([k, n]) => k === part || n.children.includes(part)))) err(`figma.codeOnly: "${part}" can't be left out of Figma: it is the container, a building block or in "layout"`);
  }
  for (const [part, ref] of Object.entries(contract.components ?? {})) {
    if (typeof ref !== 'object' || !ref.when) continue;
    for (const [k, vals] of Object.entries(ref.when)) {
      const allowed = k === 'state' ? contract.states : contract.props[k]?.values;
      if (!allowed) { err(`components.${part}.when: "${k}" is not a prop of ${name}`); continue; }
      for (const v of vals) if (!allowed.includes(v)) err(`components.${part}.when.${k}: "${v}" is not one of ${allowed.join(', ')}`);
    }
  }
  for (const [part, spec] of Object.entries(contract.figma?.icons ?? {})) {
    const allowed = contract.icons?.[part];
    if (!allowed) { err(`figma.icons.${part}: "${part}" has no icons (list them under "icons")`); continue; }
    for (const combo of cells.map((c) => c.combo)) {
      let v;
      if (typeof spec === 'string') v = spec.replace(/\{(\w+)\}/g, (_, k) => (k in combo ? combo[k] : `{${k}}`));
      else { const [from, map] = Object.entries(spec)[0]; v = from in combo ? map[combo[from]] : undefined; }
      if (!allowed.includes(v)) { err(`figma.icons.${part}: "${v ?? 'nothing'}" for ${JSON.stringify(combo)} is not one of its icons (${allowed.join(', ')})`); break; }
    }
  }
  for (const [part, ref] of Object.entries(contract.components ?? {})) {
    if (typeof ref === 'object' && ref.count !== undefined && !(Number.isInteger(ref.count) && ref.count >= 1)) err(`components.${part}.count: ${ref.count} is not a whole number of at least 1`);
    if (typeof ref === 'object' && ref.each !== undefined && (!Array.isArray(ref.each) || ref.each.length !== (ref.count ?? 1))) err(`components.${part}.each: one entry per instance (${ref.count ?? 1})`);
  }

  // 6. stories
  const storyFile = path.join(dir, `${name}.stories.tsx`);
  if (!fs.existsSync(storyFile)) err(`missing ${name}.stories.tsx`);
  else {
    const src = fs.readFileSync(storyFile, 'utf8');
    for (const story of ['Playground']) {
      if (!new RegExp(`export const ${story}\\b`).test(src)) err(`${name}.stories.tsx has no "${story}" story`);
    }
    // Storybook only accepts a string literal title, so it can't be read from the contract.
    const argTypes = src.match(/\n  argTypes: \{\n([\s\S]*?)\n  \},/)?.[1] ?? '';
    for (const m of argTypes.matchAll(/^    (['\w-]+): \{\s*name:/gm)) err(`${name}.stories.tsx: the control "${m[1]}" has its own name; controls use the prop's name`);
    const title = src.match(/\btitle:\s*(['"])(.+?)\1/)?.[2];
    if (title !== contract.storybook.title) err(`${name}.stories.tsx title is ${title ? `"${title}"` : 'not a string literal'}; the contract says "${contract.storybook.title}"`);
  }

  checkDocs(contract, dir, name, err);

  const typesPath = path.join(dir, `${name}.contract.d.json.ts`);
  const types = typeFile(name, contract);
  if (!fs.existsSync(typesPath) || fs.readFileSync(typesPath, 'utf8') !== types) fs.writeFileSync(typesPath, types);

  const { $schema, ...data } = contract;
  out.push({ ...data, source: rel, combinations: cells.length, resolvedTokens: Object.fromEntries(resolved), matrix: cells });
}

const byName = new Map(out.map((c) => [c.name, c]));
for (const c of out) {
  for (const [part, ref] of Object.entries(c.components ?? {})) {
    const component = typeof ref === 'string' ? ref : ref.component;
    const nested = byName.get(component);
    const where = `${c.source}: components.${part}`;
    if (!nested) { problems.push(`${where} names ${component}, which has no contract`); continue; }
    if (typeof ref === 'string') continue;
    for (const k of Object.keys(ref)) if (!['component', 'props', 'corners', 'overlay', 'count', 'each', 'when', 'toggle', 'content', 'hide'].includes(k)) problems.push(`${where}: unknown key "${k}"`);
    if (ref.toggle !== undefined && ref.toggle !== showName(ref.content?.prop ?? '')) problems.push(`${where}.toggle: "${ref.toggle}" must be show + the prop in "content" (${showName(ref.content?.prop ?? 'prop')})`);
    if (ref.hide !== undefined && !Array.isArray(ref.hide)) problems.push(`${where}.hide must be a list of ${component} parts`);
    else for (const p of ref.hide ?? []) if (!nested.components?.[p]?.toggle) problems.push(`${where}.hide: ${component}'s "${p}" has no toggle`);
    if (ref.content !== undefined) {
      for (const key of ['prop', 'default', 'description']) if (typeof ref.content[key] !== 'string' || !ref.content[key]) problems.push(`${where}.content needs "${key}"`);
      for (const key of Object.keys(ref.content)) if (!['prop', 'default', 'description'].includes(key)) problems.push(`${where}.content: unknown field "${key}"`);
      const tsx = path.join(repo, c.source).replace(/\.contract\.json$/, '.tsx');
      if (ref.content.prop && fs.existsSync(tsx) && !new RegExp(`\\b${ref.content.prop}\\b`).test(fs.readFileSync(tsx, 'utf8'))) problems.push(`${where}.content.prop: ${path.basename(tsx)} has no prop "${ref.content.prop}"`);
    }
    if (ref.corners !== undefined) {
      // A literal, or a map from one parent prop's values (every value covered) to a literal or none.
      const CORNERS = ['start', 'end', 'joined'];
      if (typeof ref.corners === 'string') {
        if (!CORNERS.includes(ref.corners)) problems.push(`${where}.corners: "${ref.corners}" is not start, end or joined`);
      } else {
        const entries = Object.entries(ref.corners ?? {});
        const [prop, map] = entries[0] ?? [];
        if (entries.length !== 1 || !c.props[prop]) problems.push(`${where}.corners: a map must follow one of ${c.name}'s props`);
        else {
          for (const v of c.props[prop].values) if (!(v in map)) problems.push(`${where}.corners.${prop}: no value for "${v}"`);
          for (const [k, v] of Object.entries(map)) {
            if (!c.props[prop].values.includes(k)) problems.push(`${where}.corners.${prop}: ${prop} has no value "${k}"`);
            if (![...CORNERS, 'none'].includes(v)) problems.push(`${where}.corners.${prop}.${k}: "${v}" is not start, end, joined or none`);
          }
        }
      }
      if ((ref.corners === 'joined' || Object.values(Object.values(ref.corners ?? {})[0] ?? {}).includes('joined')) && !(ref.count > 1)) problems.push(`${where}.corners: joined needs a count above 1`);
    }
    const slotProps = new Map(Object.values(nested.iconSlots ?? {}).map((s) => [s.prop, s]));
    // Every value a nested prop can take, one per parent combination.
    const parentCombos = combos(c).filter((combo) => !ref.when || Object.entries(ref.when).every(([k, vals]) => vals.includes(combo[k])));
    // `each` sets an instance's props over `props`: every entry's values are checked the same way.
    const specs = [...Object.entries(ref.props ?? {}), ...(Array.isArray(ref.each) ? ref.each.flatMap((e) => Object.entries(e ?? {})) : [])];
    for (const [prop, spec] of specs) {
      const allowed = prop === 'state' ? nested.states : nested.props[prop]?.values;
      if (!allowed && !slotProps.has(prop) && prop !== 'children') { problems.push(`${where}.props.${prop}: ${component} has no prop "${prop}"`); continue; }
      const valueFor = (combo) => {
        if (typeof spec === 'string') return spec.replace(/\{(\w+)\}/g, (_, k) => (k in combo ? combo[k] : `{${k}}`));
        const [from, map] = Object.entries(spec)[0];
        if (!(from in combo)) return `{${from}}`;
        return map[combo[from]];
      };
      const seen = new Set(parentCombos.map(valueFor));
      for (const v of seen) {
        if (v === undefined) problems.push(`${where}.props.${prop}: the map misses a value of the parent's ${Object.keys(spec)[0]}`);
        else if (/\{\w+\}/.test(v)) problems.push(`${where}.props.${prop}: "${v}" names no prop of ${c.name}`);
        else if (allowed && !allowed.includes(v)) problems.push(`${where}.props.${prop}: "${v}" is not a ${component} ${prop} (${allowed.join(', ')})`);
        else if (slotProps.has(prop) && !ICONS.has(v)) problems.push(`${where}.props.${prop}: "${v}" is not in packages/icons/icons.json`);
      }
    }
  }
}

if (problems.length) {
  console.error(`Contract check failed with ${problems.length} problem(s):\n${problems.map((p) => `  - ${p}`).join('\n')}`);
  process.exit(1);
}
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify({ generatedFrom: 'packages/react/src/**/*.contract.json', contracts: out }, null, 2) + '\n');
console.log(`${out.length} contract(s) valid: ${out.map((c) => `${c.name} (${c.combinations} combinations, ${Object.keys(c.resolvedTokens).length} tokens)`).join(', ')}. Wrote ${path.relative(process.cwd(), OUT)}`);
