#!/usr/bin/env node
// Figma docs generator for the zeroheight Colors page (docs/zeroheight/colors.md): builds the colour
// swatch frames on the "Colors" page of the Total Recall Docs Figma file. zeroheight shows them as
// images, like a component's frames.
//
//   node scripts/figma-docs/colors.mjs      ->  scripts/figma-docs/out/Colors.js
//
// Run the output with the Figma MCP use_figma tool on the Docs file (library.json docsFileKey).
// One frame per colour group, each with a Light and a Dark row:
//   Colors / Primary, Accent 1, Accent 2, Error, Warning, Success, Info   the eight-colour scale
//   Colors / Surfaces, Text, Borders                                       the neutrals
//   Colors / States                                                        the interaction layers
//   Colors / Do 1, Don't 1 … Do 4, Don't 4                                 the page's do's and don'ts
// (424 px, like a component's rule frames; numbered per type in the order of colors.md).
// The colours and their labels come from the token files (Light and Dark), not from the library:
// the library publishes only the colours components use. Re-running updates the frames in place,
// found by name, so zeroheight's links stay. Code is the source of truth: nothing here reads Figma.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '../..');
const lib = JSON.parse(fs.readFileSync(path.join(here, 'library.json'), 'utf8'));
const MODES = ['Light', 'Dark'];
const files = Object.fromEntries(MODES.map((m) => [m, JSON.parse(fs.readFileSync(path.join(repo, `packages/tokens/zeroheight/total-recall.zeroheight.${m.toLowerCase()}.tokens.json`), 'utf8'))]));
const at = (doc, dotted) => dotted.split('.').reduce((n, k) => (n && typeof n === 'object' ? n[k] : undefined), doc);
const value = (mode, dotted, depth = 0) => {
  const token = at(files[mode], dotted);
  if (!token || !('$value' in token)) throw new Error(`figma-docs colors: no token ${dotted}`);
  const m = typeof token.$value === 'string' && /^\{(.+)\}$/.exec(token.$value);
  return m && depth < 10 ? value(mode, m[1], depth + 1) : token.$value;
};
// A colour token's label: "#7F22FE", or "#000000 at 5%" for a translucent one.
const label = (mode, v) => {
  const s = String(value(mode, `colors.${v.replace(/\//g, '.')}`)).toLowerCase();
  const m = /^#([0-9a-f]{6})([0-9a-f]{2})?$/.exec(s);
  if (!m) throw new Error(`figma-docs colors: ${v} isn't a hex colour (${s})`);
  const alpha = m[2] ? Math.round((parseInt(m[2], 16) / 255) * 100) : 100;
  return `#${m[1].toUpperCase()}${alpha < 100 ? ` at ${alpha}%` : ''}`;
};
const labels = (v) => Object.fromEntries(MODES.map((m) => [m, label(m, v)]));
// A colour as its hex value (6 or 8 digits), turned into a Figma paint at run time.
const rgba = (mode, v) => String(value(mode, `colors.${v.replace(/\//g, '.')}`)).toLowerCase().slice(1);
const scrimOpacity = Number(value('Light', 'opacity.opacity.overlay')) / 100;

// Tiles. `fill`, `on`, `surface`, `stroke`, `layer` name library Colors variables (the token path
// without "colors/").
const fillTile = (name, fill, on) => ({ kind: 'fill', name, fill, on, labels: labels(fill) });
const textTile = (name, ink, surface = 'surface/default') => ({ kind: 'text', name, on: ink, fill: surface, labels: labels(ink) });
const borderTile = (name, stroke) => ({ kind: 'border', name, stroke, labels: labels(stroke) });
const stateTile = (name, layer) => ({ kind: 'state', name, fill: 'primary/default', layer, on: 'primary/on-primary', labels: layer ? labels(layer) : { Light: 'No layer', Dark: 'No layer' } });
const scale = (base, on) => {
  const short = on.replace(/^on-/, '').replace(/-/g, ' ');
  return [
    fillTile('Default', `${base}/default`, `${base}/${on}`),
    fillTile('Lighter', `${base}/lighter`, `${base}/${on}`),
    fillTile('Darker', `${base}/darker`, `${base}/${on}`),
    fillTile('Subtle', `${base}/subtle`, `${base}/${on}-subtle`),
    fillTile('Subtler', `${base}/subtler`, `${base}/${on}-subtle`),
    fillTile('Subtlest', `${base}/subtlest`, `${base}/${on}-subtle`),
    fillTile(`On ${short}`, `${base}/${on}`),
    fillTile(`On ${short} subtle`, `${base}/${on}-subtle`),
  ];
};

const frames = [
  ['Primary', scale('primary', 'on-primary')],
  ['Accent 1', scale('accent/1', 'on-accent-1')],
  ['Accent 2', scale('accent/2', 'on-accent-2')],
  ['Error', scale('semantic/error', 'on-error')],
  ['Warning', scale('semantic/warning', 'on-warning')],
  ['Success', scale('semantic/success', 'on-success')],
  ['Info', scale('semantic/info', 'on-info')],
  ['Surfaces', [
    fillTile('Default', 'surface/default', 'surface/on-surface/default'),
    fillTile('Subtle', 'surface/subtle', 'surface/on-surface/default'),
    fillTile('Muted', 'surface/muted', 'surface/on-surface/default'),
    fillTile('Strong', 'surface/strong', 'surface/on-surface/default'),
    fillTile('Overlay', 'surface/overlay', 'surface/on-surface/default'),
    fillTile('Inverse', 'surface/inverse', 'surface/on-surface/inverse'),
  ]],
  ['Text', [
    textTile('Default', 'surface/on-surface/default'),
    textTile('Subtle', 'surface/on-surface/subtle'),
    textTile('Muted', 'surface/on-surface/muted'),
    textTile('Brand', 'surface/on-surface/brand'),
    textTile('Disabled', 'surface/on-surface/disabled'),
    textTile('Inverse', 'surface/on-surface/inverse', 'surface/inverse'),
  ]],
  ['Borders', [
    borderTile('Subtle', 'border/subtle'),
    borderTile('Default', 'border/default'),
    borderTile('Strong', 'border/strong'),
    borderTile('Bold', 'border/bold'),
    borderTile('Disabled', 'border/disabled'),
    { kind: 'focus', name: 'Focus ring', fill: 'primary/default', stroke: 'focus-ring', labels: labels('focus-ring') },
  ]],
  ['States', [
    stateTile('Rest', null),
    stateTile('Hover', 'state/hover'),
    stateTile('Focus', 'state/focus'),
    stateTile('Selected', 'state/selected'),
    stateTile('Pressed', 'state/pressed'),
    { kind: 'fill', name: 'Disabled', fill: 'state/disabled', on: 'surface/on-surface/disabled', labels: labels('state/disabled') },
    { kind: 'scrim', name: 'Backdrop', fill: 'surface/default', on: 'surface/on-surface/default', layer: 'scrim', opacity: scrimOpacity, labels: Object.fromEntries(MODES.map((m) => [m, `${label(m, 'scrim')} at ${Math.round(scrimOpacity * 100)}%`])) },
  ]],
].map(([group, tiles]) => ({ name: `Colors / ${group}`, tiles }));

// Resolve every colour a tile or row uses, per mode.
const ROW = { bg: 'surface/default', ink: 'surface/on-surface/default', sub: 'surface/on-surface/subtle', edge: 'border/subtle' };
const resolve = (o) => Object.fromEntries(MODES.map((m) => [m, Object.fromEntries(Object.entries(o).filter(([, v]) => v).map(([k, v]) => [k, rgba(m, v)]))]));
for (const f of frames) {
  // Labels are written at run time from the colour named by \`main\`; \`note\` replaces one ("No layer").
  f.tiles = f.tiles.map((t) => {
    const main = { fill: 'fill', text: 'on', border: 'stroke', focus: 'stroke', state: 'layer', scrim: 'layer' }[t.kind];
    const out = { k: t.kind, n: t.name, m: main, c: resolve({ fill: t.fill, on: t.on, stroke: t.stroke, layer: t.layer }) };
    if (t.opacity) out.o = t.opacity;
    if (t.kind === 'state' && !t.layer) out.note = t.labels.Light;
    for (const m of MODES) {
      const hex = out.c[m][main];
      const want = t.labels[m];
      const got = out.note ?? `#${hex.slice(0, 6).toUpperCase()}${hex.length > 6 ? ` at ${Math.round((parseInt(hex.slice(6), 16) / 255) * 100 * (t.opacity ?? 1))}%` : t.opacity ? ` at ${Math.round(t.opacity * 100)}%` : ''}`;
      if (got !== want) throw new Error(`figma-docs colors: label of ${f.name} ${t.name} would be "${got}", not "${want}"`);
    }
    return out;
  });
}
// The do's and don'ts examples (Light mode). Elements: a button-like pill, a message banner (with
// an optional icon dot), a line of text and a row of dots.
const L = (v) => rgba('Light', v);
const pill = (fill, ink, text) => ({ e: 'pill', fill: L(fill), ink: L(ink), text });
const banner = (fill, ink, text, dot, dotInk) => ({ e: 'banner', fill: L(fill), ink: L(ink), text, ...(dot ? { dot: L(dot), dotInk: L(dotInk) } : {}) });
const line = (ink, text, style = 'label') => ({ e: 'text', ink: L(ink), text, style });
const dots = (...vs) => ({ e: 'dots', fills: vs.map(L) });
// A text field: label, box (border colour and width), value, and an optional error message with icon.
const field = (border, width, message) => ({
  e: 'field', label: 'Email', value: 'anna@example', ink: L('surface/on-surface/default'), sub: L('surface/on-surface/subtle'),
  bg: L('surface/default'), border: L(border), width,
  ...(message ? { message, msgInk: L('semantic/error/default'), dot: L('semantic/error/default'), dotInk: L('semantic/error/on-error') } : {}),
});
// A list of orders with a status dot, and the status in words when labelled.
const status = (labelled) => ({
  e: 'status', ink: L('surface/on-surface/default'), sub: L('surface/on-surface/subtle'), edge: L('border/subtle'),
  rows: [['Order 1024', 'Paid', 'semantic/success/default'], ['Order 1025', 'Pending', 'semantic/warning/default'], ['Order 1026', 'Failed', 'semantic/error/default']]
    .map(([name, state, c]) => ({ name, state: labelled ? state : null, dot: L(c) })),
});
const rules = [
  ['Do 1', [pill('primary/default', 'primary/on-primary', 'Save changes'), banner('primary/subtle', 'primary/on-primary-subtle', 'Your plan renews on 1 March.')]],
  ["Don't 1", [pill('primary/default', 'semantic/error/default', 'Delete'), banner('primary/subtle', 'semantic/success/default', 'Changes saved.')]],
  ['Do 2', [banner('semantic/error/subtler', 'semantic/error/on-error-subtle', 'Payment failed. Check your card details.', 'semantic/error/default', 'semantic/error/on-error')]],
  ['Do 3', [field('semantic/error/default', 2, 'Enter an email address with an @ and a domain.')]],
  ["Don't 3", [field('semantic/error/default', 2)]],
  ['Do 4', [status(true)]],
  ["Don't 4", [status(false)]],
  ["Don't 2", [dots('semantic/error/default', 'semantic/warning/default', 'semantic/success/default'), line('semantic/success/default', 'Summer collection'), line('surface/on-surface/subtle', 'New colours for the season.', 'caption')]],
].map(([n, items]) => ({ name: `Colors / ${n}`, items }));
const spec = { page: 'Colors', width: 848, ruleWidth: 424, stage: L('surface/muted'), card: L('surface/default'), edge: L('border/subtle'), modes: MODES, row: resolve(ROW), textStyles: lib.textStyles, frames, rules };

const runtime = String.raw`
const SPEC = __SPEC__;
let page = figma.root.children.find((p) => p.name === SPEC.page);
if (!page) { page = figma.createPage(); page.name = SPEC.page; }
await figma.setCurrentPageAsync(page);

const styleList = await Promise.all(Object.entries(SPEC.textStyles).map(async ([n, k]) => [n, await figma.importStyleByKeyAsync(k)]));
const styles = Object.fromEntries(styleList);
for (const s of Object.values(styles)) await figma.loadFontAsync(s.fontName);

const ch = (hex, i) => parseInt(hex.slice(i, i + 2), 16) / 255;
const paint = (hex, opacity = 1) => ({ type: 'SOLID', color: { r: ch(hex, 0), g: ch(hex, 2), b: ch(hex, 4) }, opacity: (hex.length > 6 ? ch(hex, 6) : 1) * opacity });
const text = (str, style, color) => {
  const t = figma.createText();
  t.textStyleId = styles[style].id;
  t.characters = str;
  t.fills = [paint(color)];
  return t;
};
const aa = (color, size) => {
  const t = figma.createText();
  t.fontName = styles.label.fontName;
  t.fontSize = size;
  t.characters = 'Aa';
  t.fills = [paint(color)];
  return t;
};
// The value under a swatch: "#7F22FE", or "#000000 at 5%" for a see-through colour.
const label = (t, mode) => {
  if (t.note) return t.note;
  const hex = t.c[mode][t.m];
  const a = (hex.length > 6 ? ch(hex, 6) : 1) * (t.o ?? 1);
  return '#' + hex.slice(0, 6).toUpperCase() + (a < 1 ? ' at ' + Math.round(a * 100) + '%' : '');
};
const box = (name) => {
  const f = figma.createAutoLayout('HORIZONTAL');
  f.name = name;
  f.fills = [];
  f.clipsContent = false;
  return f;
};
const swatch = (t, mode) => {
  const C = t.c[mode];
  const R = SPEC.row[mode];
  const s = box('Swatch');
  s.primaryAxisAlignItems = 'CENTER';
  s.counterAxisAlignItems = 'CENTER';
  s.cornerRadius = 8;
  s.resize(100, 64);
  s.counterAxisSizingMode = 'FIXED';
  if (t.k === 'border') {
    s.strokes = [paint(C.stroke)];
    s.strokeWeight = 2;
    s.strokeAlign = 'INSIDE';
  } else if (t.k === 'focus') {
    s.strokes = [paint(C.stroke)];
    s.strokeWeight = 2;
    s.strokeAlign = 'INSIDE';
    s.paddingTop = s.paddingBottom = s.paddingLeft = s.paddingRight = 4;
    const inner = box('Component');
    inner.cornerRadius = 6;
    inner.fills = [paint(C.fill)];
    s.appendChild(inner);
    inner.layoutSizingHorizontal = 'FILL';
    inner.layoutSizingVertical = 'FILL';
  } else {
    const fills = [paint(C.fill)];
    if (t.k === 'state' && C.layer) fills.push(paint(C.layer));
    if (t.k === 'scrim') fills.push(paint(C.layer, t.o));
    s.fills = fills;
    s.strokes = t.k === 'state' ? [] : [paint(R.edge)];
    s.strokeWeight = 1;
    s.strokeAlign = 'INSIDE';
    if (C.on && t.k !== 'scrim') s.appendChild(aa(C.on, t.k === 'text' ? 28 : 20));
  }
  return s;
};

const ids = {};
let y = 0;
for (const spec of SPEC.frames) {
  let frame = page.children.find((n) => n.type === 'FRAME' && n.name === spec.name);
  if (frame) { for (const ch of [...frame.children]) ch.remove(); }
  else { frame = figma.createAutoLayout('VERTICAL'); page.appendChild(frame); }
  frame.name = spec.name;
  frame.layoutMode = 'VERTICAL';
  frame.itemSpacing = 0;
  frame.paddingTop = frame.paddingBottom = frame.paddingLeft = frame.paddingRight = 0;
  frame.resize(SPEC.width, Math.max(frame.height, 10));
  frame.primaryAxisSizingMode = 'AUTO';
  frame.counterAxisSizingMode = 'FIXED';
  frame.fills = [];
  frame.clipsContent = true;
  for (const mode of SPEC.modes) {
    const row = figma.createAutoLayout('VERTICAL');
    row.name = mode;
    row.itemSpacing = 12;
    row.paddingTop = row.paddingBottom = row.paddingLeft = row.paddingRight = 16;
    const R = SPEC.row[mode];
    row.fills = [paint(R.bg)];
    frame.appendChild(row);
    row.layoutSizingHorizontal = 'FILL';
    row.appendChild(text(mode, 'caption', R.sub));
    const tiles = box('Swatches');
    tiles.itemSpacing = 8;
    tiles.counterAxisAlignItems = 'MIN';
    row.appendChild(tiles);
    tiles.layoutSizingHorizontal = 'FILL';
    for (const t of spec.tiles) {
      const tile = figma.createAutoLayout('VERTICAL');
      tile.name = t.n;
      tile.fills = [];
      tile.itemSpacing = 4;
      tiles.appendChild(tile);
      tile.layoutSizingHorizontal = 'FILL';
      const s = swatch(t, mode);
      tile.appendChild(s);
      s.layoutSizingHorizontal = 'FILL';
      for (const [str, style, color] of [[t.n, 'label', R.ink], [label(t, mode), 'caption', R.sub]]) {
        const tx = text(str, style, color);
        tile.appendChild(tx);
        tx.layoutSizingHorizontal = 'FILL';
        tx.textAutoResize = 'HEIGHT';
      }
    }
  }
  frame.x = 0;
  frame.y = y;
  y += frame.height + 80;
  ids[spec.name] = frame.id;
}
// Do's and don'ts: a card on the muted stage, like a component's rule frames.
for (const spec of SPEC.rules) {
  let frame = page.children.find((n) => n.type === 'FRAME' && n.name === spec.name);
  if (frame) { for (const c of [...frame.children]) c.remove(); }
  else { frame = figma.createAutoLayout('VERTICAL'); page.appendChild(frame); }
  frame.name = spec.name;
  frame.layoutMode = 'VERTICAL';
  frame.resize(SPEC.ruleWidth, Math.max(frame.height, 10));
  frame.primaryAxisSizingMode = 'AUTO';
  frame.counterAxisSizingMode = 'FIXED';
  frame.paddingTop = frame.paddingBottom = frame.paddingLeft = frame.paddingRight = 24;
  frame.itemSpacing = 0;
  frame.fills = [paint(SPEC.stage)];
  frame.clipsContent = true;
  const card = figma.createAutoLayout('VERTICAL');
  card.name = 'Example';
  card.itemSpacing = 12;
  card.paddingTop = card.paddingBottom = card.paddingLeft = card.paddingRight = 24;
  card.cornerRadius = 8;
  card.fills = [paint(SPEC.card)];
  card.strokes = [paint(SPEC.edge)];
  card.strokeAlign = 'INSIDE';
  card.counterAxisAlignItems = 'MIN';
  frame.appendChild(card);
  card.layoutSizingHorizontal = 'FILL';
  for (const it of spec.items) {
    if (it.e === 'pill') {
      const b = box('Button');
      b.paddingLeft = b.paddingRight = 16;
      b.paddingTop = b.paddingBottom = 10;
      b.cornerRadius = 8;
      b.fills = [paint(it.fill)];
      b.appendChild(text(it.text, 'label', it.ink));
      card.appendChild(b);
    } else if (it.e === 'banner') {
      const b = box('Message');
      b.itemSpacing = 8;
      b.counterAxisAlignItems = 'CENTER';
      b.paddingLeft = b.paddingRight = 12;
      b.paddingTop = b.paddingBottom = 10;
      b.cornerRadius = 8;
      b.fills = [paint(it.fill)];
      card.appendChild(b);
      b.layoutSizingHorizontal = 'FILL';
      if (it.dot) {
        const d = box('Icon');
        d.resize(20, 20);
        d.primaryAxisSizingMode = d.counterAxisSizingMode = 'FIXED';
        d.primaryAxisAlignItems = d.counterAxisAlignItems = 'CENTER';
        d.cornerRadius = 10;
        d.fills = [paint(it.dot)];
        d.appendChild(text('!', 'label', it.dotInk));
        b.appendChild(d);
      }
      const t = text(it.text, 'label', it.ink);
      b.appendChild(t);
      t.layoutSizingHorizontal = 'FILL';
      t.textAutoResize = 'HEIGHT';
    } else if (it.e === 'text') {
      card.appendChild(text(it.text, it.style, it.ink));
    } else if (it.e === 'field') {
      const f = figma.createAutoLayout('VERTICAL');
      f.name = 'Field';
      f.fills = [];
      f.itemSpacing = 6;
      card.appendChild(f);
      f.layoutSizingHorizontal = 'FILL';
      f.appendChild(text(it.label, 'label', it.ink));
      const input = box('Input');
      input.paddingLeft = input.paddingRight = 12;
      input.paddingTop = input.paddingBottom = 10;
      input.cornerRadius = 8;
      input.fills = [paint(it.bg)];
      input.strokes = [paint(it.border)];
      input.strokeWeight = it.width;
      input.strokeAlign = 'INSIDE';
      input.appendChild(text(it.value, 'caption', it.ink));
      f.appendChild(input);
      input.layoutSizingHorizontal = 'FILL';
      if (it.message) {
        const m = box('Message');
        m.itemSpacing = 6;
        m.counterAxisAlignItems = 'CENTER';
        const d = box('Icon');
        d.resize(16, 16);
        d.primaryAxisSizingMode = d.counterAxisSizingMode = 'FIXED';
        d.primaryAxisAlignItems = d.counterAxisAlignItems = 'CENTER';
        d.cornerRadius = 8;
        d.fills = [paint(it.dot)];
        d.appendChild(text('!', 'caption', it.dotInk));
        m.appendChild(d);
        m.appendChild(text(it.message, 'caption', it.msgInk));
        f.appendChild(m);
      }
    } else if (it.e === 'status') {
      const list = figma.createAutoLayout('VERTICAL');
      list.name = 'List';
      list.fills = [];
      list.itemSpacing = 0;
      card.appendChild(list);
      list.layoutSizingHorizontal = 'FILL';
      it.rows.forEach((r, i) => {
        const row = box(r.name);
        row.paddingTop = row.paddingBottom = 10;
        row.counterAxisAlignItems = 'CENTER';
        row.primaryAxisAlignItems = 'SPACE_BETWEEN';
        if (i) { row.strokes = [paint(it.edge)]; row.strokeTopWeight = 1; row.strokeBottomWeight = row.strokeLeftWeight = row.strokeRightWeight = 0; }
        list.appendChild(row);
        row.layoutSizingHorizontal = 'FILL';
        row.appendChild(text(r.name, 'label', it.ink));
        const st = box('Status');
        st.itemSpacing = 6;
        st.counterAxisAlignItems = 'CENTER';
        const d = figma.createEllipse();
        d.resize(10, 10);
        d.fills = [paint(r.dot)];
        st.appendChild(d);
        if (r.state) st.appendChild(text(r.state, 'caption', it.sub));
        row.appendChild(st);
      });
    } else if (it.e === 'dots') {
      const r = box('Decoration');
      r.itemSpacing = 6;
      for (const f of it.fills) {
        const d = figma.createEllipse();
        d.resize(12, 12);
        d.fills = [paint(f)];
        r.appendChild(d);
      }
      card.appendChild(r);
    }
  }
  frame.x = 0;
  frame.y = y;
  y += frame.height + 80;
  ids[spec.name] = frame.id;
}
return { page: page.id, frames: ids };
`;

const outDir = path.join(here, 'out');
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, 'Colors.js');
fs.writeFileSync(outPath, runtime.replace('__SPEC__', JSON.stringify(spec)).trim() + '\n');
console.log(`Wrote ${path.relative(process.cwd(), outPath)}: ${frames.length} frames (${frames.map((f) => f.name.split(' / ')[1]).join(', ')})`);
