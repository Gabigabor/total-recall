#!/usr/bin/env node
// Figma docs generator for the zeroheight Icons page (docs/zeroheight/icons.md): builds its do's and
// don'ts on the "Icons" page of the Total Recall Docs Figma file. zeroheight shows them as images.
//
//   node scripts/figma-docs/icons.mjs      ->  scripts/figma-docs/out/Icons.js
//
// Run the output with the Figma MCP use_figma tool on the Docs file (library.json docsFileKey).
//   Icons / Do 1, Don't 1 … Do 4, Don't 4      424 px, a card on the muted stage
// The icons themselves aren't pictures: the page shows the Total Recall library's icon components
// ({icons <Group>} in icons.md; scripts/figma/build.mjs --icons builds all of them).
// The icon shapes come from packages/icons (icons.json and the active set's SVGs), the text styles and
// colours from the token file (Light). Re-running updates the frames in place, found by name.
// Code is the source of truth: nothing here reads Figma.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '../..');
const file = JSON.parse(fs.readFileSync(path.join(repo, 'packages/tokens/zeroheight/total-recall.zeroheight.light.tokens.json'), 'utf8'));
const at = (dotted) => dotted.split('.').reduce((n, k) => (n && typeof n === 'object' ? n[k] : undefined), file);
const value = (dotted, depth = 0) => {
  const token = at(dotted);
  if (!token || !('$value' in token)) throw new Error(`figma-docs icons: no token ${dotted}`);
  const m = typeof token.$value === 'string' && /^\{(.+)\}$/.exec(token.$value);
  return m && depth < 10 ? value(m[1], depth + 1) : token.$value;
};
const px = (v) => {
  const m = /^(-?[\d.]+)px$/.exec(String(v));
  if (!m) throw new Error(`figma-docs icons: ${v} isn't a px size`);
  return Number(m[1]);
};
const colour = (v) => {
  const s = String(value(`colors.${v.replace(/\//g, '.')}`)).toLowerCase();
  if (!/^#[0-9a-f]{6}([0-9a-f]{2})?$/.test(s)) throw new Error(`figma-docs icons: ${v} isn't a hex colour (${s})`);
  return s.slice(1);
};
const WEIGHT = { 400: 'Regular', 600: 'SemiBold', 700: 'Bold' };
const style = (role, size) => {
  const base = `typography.${role}.${size}`;
  const weight = Number(value(`${base}.font-weight`));
  if (!WEIGHT[weight]) throw new Error(`figma-docs icons: no Figma style name for weight ${weight}`);
  return { family: String(value(`${base}.font-family`)), style: WEIGHT[weight], size: px(value(`${base}.font-size`)), lh: px(value(`${base}.line-height`)), ls: px(value(`${base}.letter-spacing`)) };
};

// The icons, by semantic name, from the active set (as scripts/figma/build.mjs reads them).
const iconsDoc = JSON.parse(fs.readFileSync(path.join(repo, 'packages/icons/icons.json'), 'utf8'));
const setDir = iconsDoc.set;
const svgs = {};
const icon = (name) => {
  const def = iconsDoc.icons[name];
  if (!def) throw new Error(`figma-docs icons: "${name}" is not in icons.json`);
  svgs[name] ??= fs.readFileSync(path.join(repo, 'packages/icons/sets', setDir, 'svg', `${def.source}.svg`), 'utf8')
    .replace(/fill="currentColor"/g, '').replace(/<path /g, '<path fill="#000" ');
  return name;
};

// Items of a rule card: a button with a leading icon, a field, a message, a row of icon buttons or bare icons.
const button = (label, iconName, extra = {}) => ({ e: 'button', label, icon: icon(iconName), ...extra });
const rules = [
  ['Do 1', [button('Delete', 'delete', { kind: 'destructive' })]],
  ["Don't 1", [button('Delete', 'close', { kind: 'destructive' })]],
  ['Do 2', [button('Download', 'download', { kind: 'outlined' })]],
  ["Don't 2", [button('Download', 'download', { kind: 'outlined', iconColour: 'primary' })]],
  ['Do 3', [{ e: 'field', label: 'Email', value: 'anna@example', error: true }, { e: 'message', icon: icon('error'), text: 'Enter an email address like name@example.com.' }]],
  ["Don't 3", [{ e: 'field', label: 'Email', value: 'anna@example', error: true, icon: icon('error') }]],
  ['Do 4', [{ e: 'toolbar', icons: ['edit', 'copy', 'delete'].map(icon), buttons: true }]],
  ["Don't 4", [{ e: 'toolbar', icons: ['edit', 'copy', 'delete'].map(icon), buttons: false }]],
].map(([n, items]) => ({ name: `Icons / ${n}`, items }));

const SPEC = {
  page: 'Icons',
  ruleWidth: 424,
  // Icon Button Medium is 32 px square with a 20 px icon (IconButton.contract.json).
  iconButton: 32,
  styles: { label: style('label', 'medium'), body: style('body', 'medium'), small: style('body', 'small') },
  colours: {
    bg: colour('surface/default'),
    stage: colour('surface/muted'),
    ink: colour('surface/on-surface/default'),
    sub: colour('surface/on-surface/subtle'),
    edge: colour('border/subtle'),
    border: colour('border/default'),
    primary: colour('primary/default'),
    error: colour('semantic/error/default'),
    onError: colour('semantic/error/on-error'),
  },
  svgs,
  rules,
};

const runtime = String.raw`
const SPEC = __SPEC__;
let page = figma.root.children.find((p) => p.name === SPEC.page);
if (!page) { page = figma.createPage(); page.name = SPEC.page; }
await figma.setCurrentPageAsync(page);
for (const s of Object.values(SPEC.styles)) await figma.loadFontAsync({ family: s.family, style: s.style });

const C = SPEC.colours;
const ch = (hex, i) => parseInt(hex.slice(i, i + 2), 16) / 255;
const paint = (hex) => ({ type: 'SOLID', color: { r: ch(hex, 0), g: ch(hex, 2), b: ch(hex, 4) }, opacity: hex.length > 6 ? ch(hex, 6) : 1 });
const text = (str, key, color) => {
  const s = SPEC.styles[key];
  const t = figma.createText();
  t.fontName = { family: s.family, style: s.style };
  t.fontSize = s.size;
  t.lineHeight = { unit: 'PIXELS', value: s.lh };
  t.letterSpacing = { unit: 'PIXELS', value: s.ls };
  t.characters = str;
  t.fills = [paint(color)];
  return t;
};
// An icon from the set's SVG, size px square, in one colour.
const glyph = (name, size, color) => {
  const f = figma.createNodeFromSvg(SPEC.svgs[name]);
  f.name = name;
  f.resize(size, size);
  f.fills = [];
  for (const n of f.findAll((x) => 'fills' in x && x.type !== 'FRAME')) n.fills = [paint(color)];
  return f;
};
const stack = (name, dir = 'VERTICAL') => {
  const f = figma.createAutoLayout(dir);
  f.name = name;
  f.fills = [];
  f.clipsContent = false;
  return f;
};
const fill = (parent, child) => { parent.appendChild(child); child.layoutSizingHorizontal = 'FILL'; if (child.type === 'TEXT') child.textAutoResize = 'HEIGHT'; return child; };
const frameFor = (name, width) => {
  let frame = page.children.find((n) => n.type === 'FRAME' && n.name === name);
  if (frame) { for (const c of [...frame.children]) c.remove(); }
  else { frame = figma.createAutoLayout('VERTICAL'); page.appendChild(frame); }
  frame.name = name;
  frame.layoutMode = 'VERTICAL';
  frame.resize(width, Math.max(frame.height, 10));
  frame.primaryAxisSizingMode = 'AUTO';
  frame.counterAxisSizingMode = 'FIXED';
  frame.paddingTop = frame.paddingBottom = frame.paddingLeft = frame.paddingRight = 24;
  frame.itemSpacing = 0;
  frame.cornerRadius = 0;
  frame.strokes = [];
  frame.fills = [paint(C.stage)];
  frame.clipsContent = true;
  return frame;
};
const ids = {};
let y = 0;
const place = (frame) => { frame.x = 0; frame.y = y; y += frame.height + 80; ids[frame.name] = frame.id; };

for (const spec of SPEC.rules) {
  const frame = frameFor(spec.name, SPEC.ruleWidth);
  const card = stack('Example');
  card.itemSpacing = 8;
  card.paddingTop = card.paddingBottom = card.paddingLeft = card.paddingRight = 24;
  card.cornerRadius = 8;
  card.fills = [paint(C.bg)];
  card.strokes = [paint(C.edge)];
  card.strokeAlign = 'INSIDE';
  card.counterAxisAlignItems = 'MIN';
  fill(frame, card);
  for (const it of spec.items) {
    if (it.e === 'button') {
      // A Medium button with a leading icon: the icon takes the label's colour unless the rule says otherwise.
      const b = stack('Button', 'HORIZONTAL');
      b.itemSpacing = 8;
      b.counterAxisAlignItems = 'CENTER';
      b.paddingLeft = b.paddingRight = 16;
      b.paddingTop = b.paddingBottom = 8;
      b.cornerRadius = 8;
      const ink = it.kind === 'destructive' ? C.onError : C.ink;
      if (it.kind === 'destructive') b.fills = [paint(C.error)];
      else { b.strokes = [paint(C.border)]; b.strokeAlign = 'INSIDE'; }
      b.appendChild(glyph(it.icon, 20, it.iconColour ? C[it.iconColour] : ink));
      b.appendChild(text(it.label, 'label', ink));
      card.appendChild(b);
    } else if (it.e === 'field') {
      const f = stack('Field');
      f.itemSpacing = 4;
      fill(card, f);
      fill(f, text(it.label, 'label', C.ink));
      const box = stack('Input', 'HORIZONTAL');
      box.counterAxisAlignItems = 'CENTER';
      box.itemSpacing = 8;
      box.paddingLeft = box.paddingRight = 12;
      box.paddingTop = box.paddingBottom = 10;
      box.cornerRadius = 8;
      box.strokes = [paint(it.error ? C.error : C.border)];
      box.strokeAlign = 'INSIDE';
      fill(f, box);
      fill(box, text(it.value, 'body', C.ink));
      if (it.icon) box.appendChild(glyph(it.icon, 20, C.error));
    } else if (it.e === 'message') {
      const m = stack('Message', 'HORIZONTAL');
      m.itemSpacing = 4;
      m.counterAxisAlignItems = 'MIN';
      fill(card, m);
      m.appendChild(glyph(it.icon, 16, C.error));
      fill(m, text(it.text, 'small', C.error));
    } else if (it.e === 'toolbar') {
      // Icon Buttons (each icon has its own target) or the same icons drawn bare, small and close together.
      const row = stack('Toolbar', 'HORIZONTAL');
      row.itemSpacing = it.buttons ? 8 : 4;
      row.counterAxisAlignItems = 'CENTER';
      card.appendChild(row);
      for (const name of it.icons) {
        if (!it.buttons) { row.appendChild(glyph(name, 16, C.ink)); continue; }
        const b = stack('Icon Button', 'HORIZONTAL');
        b.primaryAxisAlignItems = 'CENTER';
        b.counterAxisAlignItems = 'CENTER';
        b.resize(SPEC.iconButton, SPEC.iconButton);
        b.primaryAxisSizingMode = 'FIXED';
        b.counterAxisSizingMode = 'FIXED';
        b.cornerRadius = 8;
        b.strokes = [paint(C.border)];
        b.strokeAlign = 'INSIDE';
        b.appendChild(glyph(name, 20, C.ink));
        row.appendChild(b);
      }
    }
  }
  place(frame);
}
return { page: page.id, frames: ids };
`;

const outDir = path.join(here, 'out');
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, 'Icons.js');
fs.writeFileSync(outPath, runtime.replace('__SPEC__', JSON.stringify(SPEC)).trim() + '\n');
console.log(`Wrote ${path.relative(process.cwd(), outPath)}: ${rules.length} frames (${rules.map((r) => r.name.split(' / ')[1]).join(', ')})`);
