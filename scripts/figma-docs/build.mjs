#!/usr/bin/env node
// Figma docs generator: builds the documentation frames of one component in the Total Recall Docs
// Figma file, from its contract. zeroheight shows these frames as images on the component's page.
//
//   node scripts/figma-docs/build.mjs Button      ->  scripts/figma-docs/out/Button.js
//
// Run the output with the Figma MCP use_figma tool on the Docs file (library.json docsFileKey).
// The frames are instances of the published Total Recall library (library.json keys), never
// copies, and sit on a page named after the component:
//   <Name> / Anatomy          the component with numbered parts and a legend
//   <Name> / <Figma prop>     one tile per value of each variant prop (e.g. Button / Appearance)
//   <Name> / Content          label only, leading icon, trailing icon, both (when it has optional icon slots)
//   <Name> / States           one tile per state
//   <Name> / Do 1, Don't 1…   one per contract rule with an example
// An item's icons are { part: true } for the slot's default icon, or { part: '<icon name>' } for
// another one (its key must be in library.json).
// Re-running updates the frames in place, found by name, so their node ids (and zeroheight's
// links to them) stay the same. Code is the source of truth: nothing here reads Figma.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '../..');
const lib = JSON.parse(fs.readFileSync(path.join(here, 'library.json'), 'utf8'));
const name = process.argv[2];
if (!name) fail('Usage: node scripts/figma-docs/build.mjs <ComponentName> [--only <frame>,<frame>…]');
// --only Anatomy,States: rebuild just those frames (named after " / "), e.g. after fixing one of them.
const onlyArg = process.argv.includes('--only') ? process.argv[process.argv.indexOf('--only') + 1] : null;
const only = onlyArg ? new Set(onlyArg.split(',').map((s) => s.trim())) : null;

function fail(msg) {
  console.error(`figma-docs: ${msg}`);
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
const c = JSON.parse(fs.readFileSync(contractPath, 'utf8'));
const figmaName = c.figma?.componentSet ?? c.figma?.name ?? c.name;
const setKey = lib.componentSets[figmaName] ?? fail(`library.json has no component set key for "${figmaName}"`);

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const human = (s) => cap(s.replace(/-/g, ' '));
const props = c.props ?? {};
// Names and values are the code's own, in the library and in the captions. A key that stands for several
// props (a checkbox's checked) gives those: isSelected, isIndeterminate.
const propsOf = (prop) => (props[prop].args ? [...new Set(Object.values(props[prop].args).flatMap((a) => Object.keys(a)))] : [prop]);
const valuesOf = (prop, v) => (props[prop].args ? Object.fromEntries(propsOf(prop).map((n) => [n, String(props[prop].args[v]?.[n] ?? false)])) : { [prop]: v });
const fp = (prop) => propsOf(prop).join(', ');
const label = (prop, v) => {
  if (propsOf(prop).length === 1) return v;
  const on = Object.entries(valuesOf(prop, v)).filter(([, x]) => x === 'true');
  return (on.length ? on : [[propsOf(prop)[0], 'false']]).map(([n, x]) => `${n}: ${x}`).join(', ');
};
const states = c.states ?? ['default'];
const slots = Object.entries(c.iconSlots ?? {});
// An icon slot with a toggle can be switched off (optional); one without is always shown.
const optional = slots.filter(([, s]) => s.toggle);
// The stories' label, as on the Code tab; a narrow tile (one per state) shows a long one as "Label".
const storiesPath = contractPath.replace('.contract.json', '.stories.tsx');
const storiesSrc = fs.existsSync(storiesPath) ? fs.readFileSync(storiesPath, 'utf8') : '';
const storyArg = (prop) => storiesSrc.match(new RegExp(`\\n    ${prop}:\\s*'([^']*)'`))?.[1] ?? null;
const sample = storiesSrc.match(/children:\s*'([^']*)'/)?.[1] || storyArg('label') || 'Button';
// A component that holds others in a slot (a Checkbox Group): its texts and options come from the stories'
// args, or from a rule's example (label, description, errorMessage, options and checked, comma-separated,
// or defaultValue: the one option a radio group starts with).
// A slot on container (a Menu) keeps the library's sample content (a heading, items, a separator): it isn't a group of options.
// A plain part's slot (a card's content and footer, under "parts") keeps the library's sample content too.
const slotPart = Object.entries(c.layout ?? {}).find(([p, n]) => n.slot && p !== 'container' && !c.parts?.[p])?.[0] ?? null;
const contentParts = Object.entries(c.components ?? {}).filter(([, r]) => r.content).map(([part, r]) => [part, r.content.prop]);
const names = (list) => (list ?? '').split(',').map((n) => n.trim()).filter(Boolean);
const storyOptions = storiesSrc.match(/const OPTIONS = '([^']*)'/)?.[1];
const groupContent = (ex = {}) => (slotPart ? {
  texts: Object.fromEntries(contentParts.map(([part, prop]) => [part, ex[prop] ?? storyArg(prop)])),
  options: names(ex.options ?? storyOptions),
  checked: names(ex.checked ?? ex.defaultValue ?? storyArg('checked') ?? storyArg('defaultValue')),
} : {});
const shortSample = sample.length > 8 ? 'Label' : sample;
// An error is never colour alone: an invalid example shows its error message (an example's errorMessage)
// in the component's own error-message part. An example without one (a Don't) hides the part.
const errorMessage = (c.rules?.do ?? []).flatMap((r) => r.example ?? []).find((e) => e.errorMessage)?.errorMessage ?? storyArg('errorMessage');
const messagePart = c.components?.['error-message'];
// A field people type in: its texts come from the stories' args or a rule's example. It shows a value when the example has
// one (an invalid field: the value of the rule that fixes it), otherwise the placeholder.
const isField = !!c.figma?.textProps;
const invalidValue = (c.rules?.do ?? []).flatMap((r) => r.example ?? []).find((e) => e.isInvalid && e.defaultValue)?.defaultValue;
const fieldContent = (ex = {}, invalid = false) => (isField ? {
  field: {
    label: ex.label ?? sample,
    description: ex.description ?? storyArg('description'),
    value: ex.defaultValue ?? (invalid ? invalidValue : null) ?? null,
    placeholder: ex.placeholder ?? storyArg('placeholder'),
  },
} : {});
const isBoolean = (def) => def.values.every((v) => v === 'true' || v === 'false');
for (const [, slot] of slots) if (!lib.icons[slot.default]) fail(`library.json has no key for icon "${slot.default}"`);
// The icons the rules' examples name (a menu item's copy and delete icons).
const exampleIcons = [...new Set(['do', 'dont'].flatMap((t) => (c.rules?.[t] ?? []).flatMap((r) => r.example ?? [])).flatMap((ex) => slots.map(([, s]) => ex[s.prop]).filter((v) => typeof v === 'string')))];
for (const n of exampleIcons) if (!lib.icons[n]) fail(`library.json has no key for icon "${n}"`);

// The showcase defaults: every prop at its default, medium size when there is one.
const base = Object.assign({}, ...Object.entries(props).map(([k, d]) => valuesOf(k, k === 'size' && d.values.includes('medium') ? 'medium' : d.default)));
// As in the library: isDisabled is a boolean of its own, State holds the other states.
if (states.includes('disabled')) base.isDisabled = 'false';
if (states.filter((s) => s !== 'disabled').length > 1) base.State = 'Default';
const stateProps = (s) => (s === 'disabled' ? { isDisabled: 'true' } : base.State ? { State: cap(s) } : {});
// A tile shows on the inverse surface when its instances are inverse.
const bgFor = (variantProps) => (Object.values(variantProps).includes('inverse') ? 'surfaceInverse' : 'surfaceMuted');
const item = (over = {}, label = sample, icons = {}, message = null) => {
  const variant = { ...base, ...over };
  return { variant, label, icons, ...(message ? { message } : {}), ...groupContent(variant.isInvalid === 'true' ? { checked: '' } : {}), ...fieldContent({}, variant.isInvalid === 'true') };
};
// Checkable components (a box, circle or track with a label) stack like a list; buttons sit side by side.
const stacked = (c.anatomy ?? []).some((p) => ['box', 'circle', 'track'].includes(p)) || !!slotPart;
const tile = (caption, items) => ({ caption, bg: bgFor(Object.assign({}, ...items.map((i) => i.variant))), items, stacked });

// Frame widths: zeroheight's content column (848 px) for the property, content, states and anatomy
// frames, half of it for do/don't frames (zeroheight shows those two to a row). Tiles share the
// width equally, so every image of a page has the same width and scale.
const WIDE = 848;
const RULE = 424;
const frames = [];

// Anatomy: large, every icon slot on, numbered parts.
const anatomyArgs = storiesSrc.match(/contractDocs:[^\n]*anatomy:\s*\{([^}\n]*)\}/)?.[1] ?? '';
const anatomyFlags = Object.fromEntries([...anatomyArgs.matchAll(/(\w+):\s*true/g)].map((m) => m[1]).filter((k) => props[k] && isBoolean(props[k])).map((k) => [k, 'true']));
const anatomyItem = item({
  ...(props.size?.values.includes('large') ? { size: 'large' } : {}),
  // A checkable component is shown checked, so its mark is there to point at.
  ...(props.checked?.values.includes('checked') ? valuesOf('checked', 'checked') : {}),
  ...(props.isSelected && c.anatomy.some((p) => ['circle', 'track'].includes(p)) ? { isSelected: 'true' } : {}),
  // The parts the Storybook anatomy switches on (a menu item's check mark and submenu arrow): its boolean props set to true.
  ...anatomyFlags,
  // And one with its own error message is shown invalid, so the message is there too.
  ...(messagePart && !slotPart && !isField && props.isInvalid ? { isInvalid: 'true' } : {}),
}, sample, Object.fromEntries(optional.map(([part]) => [part, true])), messagePart && 'Error message');
// A field is shown filled in: with the value the Storybook anatomy shows (contractDocs.anatomy.defaultValue,
// a select's chosen option), else its placeholder text as the value.
const anatomyValue = storiesSrc.match(/contractDocs:[^\n]*anatomy:\s*\{[^}\n]*defaultValue:\s*'([^']*)'/)?.[1];
if (isField) anatomyItem.field.value = anatomyValue ?? anatomyItem.field.placeholder;
const layers = ['container', 'control', 'field', 'value', 'box', 'circle', 'track', 'mark', 'thumb', 'label', 'items', 'item', 'section-header', 'separator', 'description', 'error-message', ...slots.map(([part]) => part), ...Object.keys(c.icons ?? {}), ...Object.keys(c.figma?.native ?? {})];
// A component with plain parts (a card) shows them and its building blocks; a holder that only groups them (a card's header) isn't marked.
if (c.parts) layers.push(...Object.keys(c.parts), ...Object.keys(c.components ?? {}));
const parts = (c.anatomy ?? []).filter((p) => layers.includes(p)).map((p) => ({
  layer: (p !== 'container' && c.layout?.[p]?.slot) || p, // Figma names a slot's layer after its property; container is the variant itself
  label: `${human(p)}${optional.some(([s]) => s === p) || c.parts?.[p]?.toggle ? ' (optional)' : ''}`,
  // A part the browser draws (a textarea's resize grip) sits in a corner: its marker goes beside it, on the right.
  ...(c.figma?.native?.[p] ? { native: true } : {}),
}));
frames.push({ name: `${name} / Anatomy`, kind: 'anatomy', width: WIDE, item: anatomyItem, parts });

// A large component whose variants don't fit side by side (a modal: contractDocs.stackVariants in its stories)
// shows its property tiles one under the other, each instance at its real width, as Storybook does.
const stackVariants = /contractDocs:[^\n]*stackVariants:\s*true/.test(storiesSrc);
// One frame per variant prop: a tile per value.
for (const [prop, def] of Object.entries(props)) {
  frames.push({ name: `${name} / ${fp(prop)}`, kind: 'row', column: stackVariants, width: WIDE, tiles: def.values.map((v) => tile(label(prop, v), [item(valuesOf(prop, v), isBoolean(def) || def.args || isField ? sample : cap(v), {}, prop === 'isInvalid' && v === 'true' ? errorMessage : null)])) });
}

// Content variants: label only, each optional icon, all of them.
if (optional.length) {
  const tiles = [tile('Label only', [item()])];
  for (const [part] of optional) tiles.push(tile(`With ${human(part).toLowerCase()}`, [item({}, sample, { [part]: true })]));
  if (optional.length > 1) tiles.push(tile('With both icons', [item({}, sample, Object.fromEntries(optional.map(([p]) => [p, true])))]));
  frames.push({ name: `${name} / Content`, kind: 'row', width: WIDE, tiles });
}

// States.
if (states.length > 1) {
  frames.push({ name: `${name} / States`, kind: 'row', width: WIDE, tiles: states.map((s) => tile(cap(s), [item(stateProps(s), shortSample)])) });
}

// Rules with an example: one frame each, the example's buttons side by side.
const toVariant = (ex) => {
  const over = {};
  for (const [k, v] of Object.entries(ex)) if (k in base) over[k] = String(v);
  // An example's icon: its slot's toggle on, and the icon it names (a menu item's copy icon).
  const icons = Object.fromEntries(slots.filter(([, s]) => (s.toggle ? ex[s.toggle] : ex[s.prop])).map(([part, s]) => [part, ex[s.prop] ?? true]));
  return { ...item(over, ex.children ?? sample, icons, ex.errorMessage), ...groupContent(ex), ...fieldContent(ex, over.isInvalid === 'true') };
};
for (const [type, label] of [['do', 'Do'], ['dont', 'Don’t']]) {
  (c.rules?.[type] ?? []).forEach((r, i) => {
    if (!r.example?.length) return;
    const items = r.example.map(toVariant);
    // A don't shows the mistake as it would look: an inverse button on a normal surface.
    const bg = type === 'do' ? bgFor(Object.assign({}, ...items.map((x) => x.variant))) : 'surfaceMuted';
    frames.push({ name: `${name} / ${label} ${i + 1}`, kind: 'row', width: RULE, tiles: [{ caption: null, bg, items, stacked }] });
  });
}

const spec = {
  page: name,
  setKey,
  messageToggle: messagePart?.toggle ?? null,
  // Texts stacked in a part of their own (a card's title and description) are marked from the left, one under the other.
  ...(c.parts ? { textsLeft: true } : {}),
  itemHide: slotPart ? Object.values(c.components).flatMap((r) => r.hide ?? []).map((p) => `show${p.split('-').map(cap).join('')}`) : [],
  iconKeys: Object.fromEntries([...slots.map(([, s]) => s.default), ...exampleIcons].map((n) => [n, lib.icons[n]])),
  // A component as wide as the room it's given (a menu, a menu item whose label fills the row) fills its tile.
  fillTiles: !!(c.layout?.container?.grow || c.layout?.container?.slot),
  slots: Object.fromEntries(slots.map(([part, s]) => [part, { toggle: s.toggle ?? null, swap: s.prop, icon: s.default }])),
  textStyles: lib.textStyles,
  variables: lib.variables,
  frames: only ? frames.filter((f) => only.has(f.name.split(' / ').slice(1).join(' / '))) : frames,
};
if (only && spec.frames.length !== only.size) fail(`--only: no frame named ${[...only].filter((o) => !frames.some((f) => f.name.endsWith(' / ' + o))).join(', ')}; the frames are ${frames.map((f) => f.name.split(' / ').slice(1).join(' / ')).join(', ')}`);

const runtime = String.raw`
const SPEC = __SPEC__;
let page = figma.root.children.find((p) => p.name === SPEC.page);
if (!page) { page = figma.createPage(); page.name = SPEC.page; }
await figma.setCurrentPageAsync(page);

const varEntries = Object.entries(SPEC.variables);
const [set, iconList, styleList, varList] = await Promise.all([
  figma.importComponentSetByKeyAsync(SPEC.setKey),
  Promise.all(Object.entries(SPEC.iconKeys).map(async ([n, k]) => [n, await figma.importComponentByKeyAsync(k)])),
  Promise.all(Object.entries(SPEC.textStyles).map(async ([n, k]) => [n, await figma.importStyleByKeyAsync(k)])),
  Promise.all(varEntries.map(async ([n, k]) => [n, await figma.variables.importVariableByKeyAsync(k)])),
]);
const icons = Object.fromEntries(iconList);
const styles = Object.fromEntries(styleList);
const vars = Object.fromEntries(varList);
for (const s of Object.values(styles)) await figma.loadFontAsync(s.fontName);
await figma.loadFontAsync({ family: 'Inter', style: 'Regular' });
// The instances' own texts (a field's value, its label) must have their fonts loaded before they are placed.
const setFonts = new Map();
for (const t of set.findAllWithCriteria({ types: ['TEXT'] })) if (t.fontName !== figma.mixed) setFonts.set(t.fontName.family + '/' + t.fontName.style, t.fontName);
for (const f of setFonts.values()) await figma.loadFontAsync(f);

const defs = set.componentPropertyDefinitions;
const propKey = (prefix) => Object.keys(defs).find((k) => k.split('#')[0] === prefix);
// The component's own text; a children property that is a slot (a Menu's items) isn't one.
const labelKey = Object.keys(defs).find((k) => k.split('#')[0] === 'children' && defs[k].type === 'TEXT');
// Bind a fill to a variable, with the resolved colour as the paint's own colour: some exports
// (and node screenshots) show that colour instead of resolving the variable.
const fill = (node, v) => {
  const { r, g, b } = vars[v].resolveForConsumer(node).value;
  node.fills = [figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r, g, b } }, 'color', vars[v])];
};
const bindPad = (f, v) => { for (const side of ['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft']) f.setBoundVariable(side, vars[v]); };
const text = (str, style, color) => {
  const t = figma.createText();
  t.textStyleId = styles[style].id;
  t.characters = str;
  fill(t, color);
  return t;
};
const findVariant = (want) => set.children.find((c) => Object.entries(want).every(([k, v]) => c.variantProperties[k] === v));
const instance = (it) => {
  const comp = findVariant(it.variant);
  if (!comp) throw new Error('No variant ' + JSON.stringify(it.variant));
  const inst = comp.createInstance();
  const over = {};
  if (labelKey) over[labelKey] = it.label;
  for (const [part, slot] of Object.entries(SPEC.slots)) {
    const want = it.icons[part];
    const tk = slot.toggle && propKey(slot.toggle);
    const sk = propKey(slot.swap);
    if (tk) over[tk] = !!want;
    // Swap only to a different icon: setting the slot to its own default icon drops the icon's
    // colour override (the label colour) and leaves the icon's own default colour.
    if (typeof want === 'string' && want !== slot.icon && sk && icons[want]) over[sk] = icons[want].id;
  }
  inst.setProperties(over);
  // A label that is its own component (Control Label) has the text property on the nested instance.
  if (!labelKey) {
    const nested = inst.findOne((n) => n.type === 'INSTANCE' && n.name === 'label');
    const key = nested && Object.keys(nested.componentProperties).find((k) => k.split('#')[0] === 'children');
    if (key) nested.setProperties({ [key]: it.label });
  }
  if (it.field) {
    const { label, description, value, placeholder } = it.field;
    inst.setProperties({
      [propKey('showLabel')]: !!label, [propKey('showDescription')]: !!description,
      [propKey('showValue')]: !!value, [propKey('showPlaceholder')]: !value,
      ...(value ? { [propKey('value')]: value } : { [propKey('placeholder')]: placeholder }),
    });
    for (const [part, str] of [['label', label], ['description', description]]) {
      const n = str && inst.children.find((x) => x.type === 'INSTANCE' && x.name === part);
      if (n) n.setProperties({ [Object.keys(n.componentProperties).find((k) => k.split('#')[0] === 'children')]: str });
    }
  }
  if (it.options) {
    const own = (n, name) => n.children.find((x) => x.name === name && x.type === 'INSTANCE');
    const setText = (n, value) => n.setProperties({ [Object.keys(n.componentProperties).find((k) => k.split('#')[0] === 'children')]: value });
    for (const [part, value] of Object.entries(it.texts)) if (value && own(inst, part)) setText(own(inst, part), value);
    // The slot: one item per option, with the first one's variant; read it again after every change.
    const slot = () => inst.children.find((n) => n.type === 'SLOT');
    while (slot().children.length > it.options.length) slot().children[slot().children.length - 1].remove();
    while (slot().children.length < it.options.length) slot().appendChild(slot().children[0].mainComponent.createInstance());
    it.options.forEach((option, i) => {
      const hide = Object.keys(slot().children[i].componentProperties).filter((k) => SPEC.itemHide.includes(k.split('#')[0]));
      slot().children[i].setProperties({ ...Object.fromEntries(hide.map((k) => [k, false])), ...(it.checked.includes(option) ? { isSelected: 'true' } : {}) });
      setText(slot().children[i].findOne((n) => n.type === 'INSTANCE' && n.name === 'label'), option);
    });
    return inst;
  }
  const message = inst.findOne((n) => n.type === 'INSTANCE' && n.name === 'error-message');
  if (message && it.message) message.setProperties({ [Object.keys(message.componentProperties).find((k) => k.split('#')[0] === 'children')]: it.message });
  else if (message && SPEC.messageToggle) inst.setProperties({ [propKey(SPEC.messageToggle)]: false });
  return inst;
};
const autoLayout = (dir, gap) => {
  const f = figma.createAutoLayout(dir);
  f.fills = [];
  f.clipsContent = false;
  if (gap) f.setBoundVariable('itemSpacing', vars[gap]);
  return f;
};

const ids = {};
// A new frame goes under the page's lowest one; at the end every frame is stacked again in its order,
// so a frame that grew pushes the ones under it down, also when only some are rebuilt (--only).
const bottom = () => Math.max(0, ...page.children.filter((n) => n.type === 'FRAME').map((n) => n.y + n.height + 80));
for (const spec of SPEC.frames) {
  let frame = page.children.find((n) => n.type === 'FRAME' && n.name === spec.name);
  if (frame) { for (const ch of [...frame.children]) ch.remove(); }
  else { const y0 = bottom(); frame = figma.createAutoLayout('HORIZONTAL'); page.appendChild(frame); frame.x = 0; frame.y = y0; }
  frame.name = spec.name;
  frame.layoutMode = spec.kind === 'anatomy' || spec.column ? 'VERTICAL' : 'HORIZONTAL';
  frame.primaryAxisSizingMode = 'AUTO';
  frame.counterAxisSizingMode = 'AUTO';
  frame.resize(spec.width, Math.max(frame.height, 10));
  if (spec.kind === 'anatomy' || spec.column) { frame.counterAxisSizingMode = 'FIXED'; frame.primaryAxisSizingMode = 'AUTO'; }
  else { frame.primaryAxisSizingMode = 'FIXED'; frame.counterAxisSizingMode = 'AUTO'; }
  frame.counterAxisAlignItems = 'MIN';
  fill(frame, 'surface');
  frame.cornerRadius = 0;
  frame.clipsContent = false;
  bindPad(frame, 'padding');
  frame.setBoundVariable('itemSpacing', vars.gapMedium);

  if (spec.kind === 'row') {
    for (const t of spec.tiles) {
      const tileFrame = autoLayout('VERTICAL', 'gapMedium');
      tileFrame.name = t.caption ?? 'Example';
      tileFrame.counterAxisAlignItems = 'CENTER';
      fill(tileFrame, t.bg);
      tileFrame.cornerRadius = 8;
      bindPad(tileFrame, 'padding');
      const row = autoLayout(t.stacked ? 'VERTICAL' : 'HORIZONTAL', 'gapSmall');
      row.name = 'Items';
      row.counterAxisAlignItems = t.stacked ? 'MIN' : 'CENTER';
      for (const it of t.items) row.appendChild(instance(it));
      tileFrame.appendChild(row);
      if (t.caption) tileFrame.appendChild(text(t.caption, 'caption', t.bg === 'surfaceInverse' ? 'textInverse' : 'textSubtle'));
      frame.appendChild(tileFrame);
      tileFrame.layoutSizingHorizontal = 'FILL';
    }
    // Only now, with every tile in place, is their width final.
    for (const [i, tileFrame] of [...frame.children].entries()) {
      const t = spec.tiles[i];
      const row = tileFrame.children.find((n) => n.name === 'Items');
      // Options that don't fit in a row continue in the next one, as in code.
      const room = tileFrame.width - tileFrame.paddingLeft - tileFrame.paddingRight;
      if (SPEC.fillTiles) {
        row.layoutSizingHorizontal = 'FILL';
        for (const inst of row.children) inst.layoutSizingHorizontal = 'FILL';
        continue;
      }
      for (const inst of row.children) {
        // A field wider than its tile takes the tile's width, and the text under it wraps.
        if (t.items[0].field && inst.width > room) { inst.resize(room, inst.height); inst.layoutSizingVertical = 'HUG'; }
        const slot = inst.width > room && inst.children.find((n) => n.type === 'SLOT' && n.layoutMode === 'HORIZONTAL');
        if (!slot) continue;
        slot.layoutWrap = 'WRAP';
        // The instance takes the width and the slot fills it: a slot's own resize falls back to the library's width.
        inst.layoutSizingHorizontal = 'FIXED';
        inst.resize(room, inst.height);
        slot.layoutSizingHorizontal = 'FILL';
        slot.layoutSizingVertical = 'HUG';
        inst.layoutSizingVertical = 'HUG';
        slot.counterAxisSpacing = slot.itemSpacing;
      }
    }
  } else {
    const inst = instance(spec.item);
    const W = spec.width - frame.paddingLeft - frame.paddingRight;
    const H = inst.height + 160;
    const stage = figma.createFrame();
    stage.name = 'Stage';
    stage.resize(W, H);
    fill(stage, 'surfaceMuted');
    stage.cornerRadius = 8;
    stage.clipsContent = false;
    stage.appendChild(inst);
    inst.x = Math.round((W - inst.width) / 2);
    inst.y = Math.round((H - inst.height) / 2);
    const legend = autoLayout('VERTICAL', 'gapSmall');
    legend.name = 'Legend';
    // Find each part by its position in the main component: an icon swap renames the layer.
    const main = inst.mainComponent;
    const targetOf = (layer) => {
      if (layer === 'container') return inst;
      const path = pathTo(main, layer);
      // Follow it by layer name where the instance has that name (it can list its children differently: a
      // field's hidden placeholder layer), else by position (an icon swap renames the layer).
      let node = main;
      return path && path.reduce((n, i) => { node = node.children[i]; return n && (n.children.find((ch) => ch.name === node.name) ?? n.children[i]); }, inst);
    };
    // Child indexes from a component to the named layer: its own layers first, then what is inside them.
    const pathTo = (node, layer) => {
      if (!('children' in node)) return null;
      const idx = node.children.findIndex((n) => n.name === layer);
      if (idx >= 0) return [idx];
      for (let i = 0; i < node.children.length; i++) {
        const rest = pathTo(node.children[i], layer);
        if (rest) return [i, ...rest];
      }
      return null;
    };
    // A part that holds another one (a box with its mark) is marked from the left, so the two markers
    // don't meet above it; the container is then marked under its middle, clear of that part.
    const paths = Object.fromEntries(spec.parts.map((p) => [p.layer, pathTo(main, p.layer)]));
    const holds = (layer) => paths[layer] && Object.entries(paths).some(([k, p]) => k !== layer && p && p.length > paths[layer].length && paths[layer].every((v, i) => p[i] === v));
    const holders = spec.parts.filter((p) => holds(p.layer)).map((p) => p.layer);
    // Inside a part that isn't the first of a vertical stack (an option): on the left, level with it.
    // Also any part stacked in a vertical slot (a menu's heading, items and separator):
    // they span its width, so from above their markers would all meet in the middle.
    const left = (layer) => {
      if (paths[layer]?.length > 1 && paths[layer][0] > 0 && main.layoutMode === 'VERTICAL') return true;
      const t = targetOf(layer);
      if (SPEC.textsLeft && t && t.type === 'TEXT' && t.parent !== inst && t.parent?.layoutMode === 'VERTICAL') return true;
      return !!t && t.parent?.type === 'SLOT' && t.parent.layoutMode === 'VERTICAL';
    };
    // On the right, so it doesn't cover a marker on the left or on top: a part that holds another
    // holder (a control around its box), and a part under the first one (an error message).
    const right = (layer) => {
      const p = paths[layer];
      if (!p) return false;
      if (spec.parts.some((x) => x.layer === layer && x.native)) return true;
      return (p.length === 1 && p[0] > 0 && main.layoutMode === 'VERTICAL')
        || holders.some((h) => h !== layer && paths[h].length > p.length && p.every((v, i) => paths[h][i] === v));
    };
    // A part after the first in a row inside the component (a select's arrow after its value) is marked from above,
    // with a leader down to it: beside the row, its marker would cover the first part's.
    const fromAbove = (layer) => {
      const t = targetOf(layer);
      const row = t && t.parent;
      if (!row || row === inst || row.layoutMode !== 'HORIZONTAL' || spec.parts.some((x) => x.layer === layer && x.native)) return false;
      const shownSiblings = row.children.filter((n) => n.visible && n.layoutPositioning !== 'ABSOLUTE');
      return shownSiblings.indexOf(t) > 0;
    };
    const nestedParts = spec.parts.some((p) => holds(p.layer));
    const shown = spec.parts.filter((p) => { const t = targetOf(p.layer); return t && t.visible; });
    shown.forEach((p, i) => {
      const target = targetOf(p.layer);
      // A label as wide as its field is marked over its text.
      const box = ((p.layer === 'label' && target.type === 'INSTANCE' && target.children.find((n) => n.type === 'TEXT')) || target).absoluteBoundingBox;
      const ib = inst.absoluteBoundingBox;
      // A text that fills its row (a menu item's label) is marked near its start, where the words are.
      const half = target.type === 'TEXT' && target.layoutSizingHorizontal === 'FILL' ? Math.min(box.width / 2, 16) : box.width / 2;
      const cx = inst.x + (box.x - ib.x) + (p.layer === 'container' ? (nestedParts ? box.width / 2 : 6) : half);
      const above = p.layer !== 'container';
      const marker = autoLayout('HORIZONTAL');
      marker.name = 'Marker ' + (i + 1);
      marker.resize(20, 20);
      marker.primaryAxisSizingMode = 'FIXED';
      marker.counterAxisSizingMode = 'FIXED';
      marker.primaryAxisAlignItems = 'CENTER';
      marker.counterAxisAlignItems = 'CENTER';
      marker.cornerRadius = 10;
      fill(marker, 'accent');
      marker.appendChild(text(String(i + 1), 'caption', 'textInverse'));
      const line = figma.createRectangle();
      line.name = 'Leader';
      line.resize(1, 14);
      fill(line, 'accent');
      stage.appendChild(line);
      stage.appendChild(marker);
      marker.x = Math.round(cx - 10);
      line.x = Math.round(cx);
      if (fromAbove(p.layer)) {
        marker.y = inst.y - 40; line.y = inst.y - 20;
        line.resize(1, Math.max(1, Math.round(box.y - ib.y) + 18));
      } else if (right(p.layer)) {
        const cy = inst.y + (box.y - ib.y) + box.height / 2;
        const from = inst.x + (box.x - ib.x) + box.width + 6;
        marker.x = Math.round(inst.x + inst.width + 24); marker.y = Math.round(cy - 10);
        line.resize(Math.max(1, marker.x - from), 1);
        line.x = Math.round(from); line.y = Math.round(cy);
      } else if (holds(p.layer) || left(p.layer)) {
        const cy = inst.y + (box.y - ib.y) + box.height / 2;
        // Text inside a field: the line reaches the text; so does a part set in from the edge (a modal's actions at the end of its footer).
        line.resize(target.type === 'TEXT' ? Math.round(box.x - ib.x) + 16 : box.x - ib.x > 8 ? Math.round(box.x - ib.x) + 20 : 14, 1);
        marker.x = inst.x - 40; marker.y = Math.round(cy - 10);
        line.x = inst.x - 20; line.y = Math.round(cy);
      } else if (above) {
        marker.y = inst.y - 40; line.y = inst.y - 20;
        // A part set in from the top (a modal's title, inside its header's padding): the line reaches it.
        if (box.y - ib.y > 8) line.resize(1, Math.round(box.y - ib.y) + 18);
      }
      else { marker.y = inst.y + inst.height + 20; line.y = inst.y + inst.height + 6; }
      const row = autoLayout('HORIZONTAL', 'gapSmall');
      row.name = 'Part ' + (i + 1);
      row.counterAxisAlignItems = 'CENTER';
      row.appendChild(text(String(i + 1) + '.', 'label', 'text'));
      row.appendChild(text(p.label, 'label', 'text'));
      legend.appendChild(row);
    });
    frame.appendChild(stage);
    frame.appendChild(legend);
  }

  ids[spec.name] = frame.id;
}
let y = 0;
for (const f of page.children.filter((n) => n.type === 'FRAME').sort((a, b) => a.y - b.y)) { f.x = 0; f.y = y; y += f.height + 80; }
return { page: page.id, frames: ids };
`;

const outDir = path.join(here, 'out');
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, `${name}.js`);
// Sent whole to use_figma: no comment lines, indentation or blank lines.
const compact = (code) => code.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('//')).join('\n');
fs.writeFileSync(outPath, compact(runtime).replace('__SPEC__', () => JSON.stringify(spec)) + '\n');
console.log(`Wrote ${path.relative(process.cwd(), outPath)}: ${spec.frames.length} frames (${spec.frames.map((f) => f.name.split(' / ')[1]).join(', ')})`);
