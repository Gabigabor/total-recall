#!/usr/bin/env node
// Figma docs generator for the zeroheight Typography page (docs/zeroheight/typography.md): builds the
// type frames on the "Typography" page of the Total Recall Docs Figma file. zeroheight shows them as
// images, like a component's frames.
//
//   node scripts/figma-docs/typography.mjs      ->  scripts/figma-docs/out/Typography.js
//
// Run the output with the Figma MCP use_figma tool on the Docs file (library.json docsFileKey).
//   Typography / Typeface                                   the font, its weights and characters
//   Typography / Display, Headline, Title, Body, Label      one row per size: sample and its values
//   Typography / Hierarchy                                  the styles used together on one screen
//   Typography / Do 1, Don't 1 … Do 4, Don't 4             the page's do's and don'ts (424 px)
// Every text style's font, size, line height, weight and letter spacing come from the token file
// (Light; type is the same in both modes), and so do the colours. Re-running updates the frames in
// place, found by name, so zeroheight's links stay. Code is the source of truth: nothing here reads Figma.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '../..');
const file = JSON.parse(fs.readFileSync(path.join(repo, 'packages/tokens/zeroheight/total-recall.zeroheight.light.tokens.json'), 'utf8'));
const at = (dotted) => dotted.split('.').reduce((n, k) => (n && typeof n === 'object' ? n[k] : undefined), file);
const value = (dotted, depth = 0) => {
  const token = at(dotted);
  if (!token || !('$value' in token)) throw new Error(`figma-docs typography: no token ${dotted}`);
  const m = typeof token.$value === 'string' && /^\{(.+)\}$/.exec(token.$value);
  return m && depth < 10 ? value(m[1], depth + 1) : token.$value;
};
const px = (v) => {
  const m = /^(-?[\d.]+)px$/.exec(String(v));
  if (!m) throw new Error(`figma-docs typography: ${v} isn't a px size`);
  return Number(m[1]);
};
const colour = (v) => {
  const s = String(value(`colors.${v.replace(/\//g, '.')}`)).toLowerCase();
  if (!/^#[0-9a-f]{6}([0-9a-f]{2})?$/.test(s)) throw new Error(`figma-docs typography: ${v} isn't a hex colour (${s})`);
  return s.slice(1);
};
const WEIGHT = { 100: 'Thin', 200: 'ExtraLight', 300: 'Light', 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold', 800: 'ExtraBold', 900: 'Black' };
const WEIGHT_LABEL = { 400: 'Regular', 600: 'Semibold', 700: 'Bold' };

// The text styles, in the order of the token file: { 'Headline/Large': { family, size, lh, weight, ls } }.
const ROLES = ['Display', 'Headline', 'Title', 'Body', 'Label'];
const SIZES = ['Large', 'Medium', 'Small'];
const styles = {};
for (const role of ROLES)
  for (const size of SIZES) {
    const base = `typography.${role.toLowerCase()}.${size.toLowerCase()}`;
    const weight = Number(value(`${base}.font-weight`));
    if (!WEIGHT[weight]) throw new Error(`figma-docs typography: no Figma style name for weight ${weight}`);
    styles[`${role}/${size}`] = {
      family: String(value(`${base}.font-family`)),
      style: WEIGHT[weight],
      weight,
      size: px(value(`${base}.font-size`)),
      lh: px(value(`${base}.line-height`)),
      ls: px(value(`${base}.letter-spacing`)),
    };
  }
const families = [...new Set(Object.values(styles).map((s) => s.family))];
if (families.length !== 1) throw new Error(`figma-docs typography: expected one typeface, found ${families.join(', ')}`);
const weights = [...new Set(Object.values(styles).map((s) => s.weight))].sort();
// "48 / 56 px · Regular": size / line height, and the weight's name.
const spec = (name) => {
  const s = styles[name];
  return `${s.size} / ${s.lh} px · ${WEIGHT_LABEL[s.weight] ?? s.weight}${s.ls ? ` · ${s.ls} px spacing` : ''}`;
};

// One sample line per role, short enough for one line at the largest size.
const SAMPLES = {
  Display: 'Remember everything',
  Headline: 'Account settings',
  Title: 'Billing details',
  Body: 'Your plan renews on 1 March. We’ll email you a reminder a week before.',
  Label: 'Save changes',
};
const roleFrames = ROLES.map((role) => ({
  name: `Typography / ${role}`,
  rows: SIZES.map((size) => ({ size, style: `${role}/${size}`, spec: spec(`${role}/${size}`), sample: SAMPLES[role] })),
}));

// The styles used together: one settings screen, each line tagged with its style.
const hierarchy = [
  ['Headline/Large', 'Account settings'],
  ['Body/Medium', 'Manage your plan, payment and invoices.', 'sub'],
  ['Title/Medium', 'Billing'],
  ['Body/Medium', 'Your plan renews on 1 March. We’ll email you a reminder a week before.'],
  ['Body/Small', 'Prices include VAT.', 'sub'],
  ['Label/Medium', 'Change plan', 'button'],
];

// Do's and don'ts (424 px, a card on the muted stage). Items: text lines, a button, a clipped box.
const t = (style, text, extra = {}) => ({ e: 'text', style, text, ...extra });
const button = (text) => ({ e: 'button', style: 'Label/Medium', text });
const LONG = 'Your subscription renews on 1 March. We’ll email you a reminder a week before, so you can change or cancel your plan in time.';
const rules = [
  ['Do 1', [t('Headline/Large', 'Account settings'), t('Title/Medium', 'Billing'), t('Body/Medium', 'Your plan renews on 1 March.')]],
  ["Don't 1", [t('Title/Small', 'Account settings'), t('Headline/Large', 'Billing'), t('Body/Medium', 'Your plan renews on 1 March.')]],
  ['Do 2', [t('Title/Medium', 'Payment details'), t('Body/Medium', 'Add a card to pay for your plan.'), button('Save changes')]],
  ["Don't 2", [t('Title/Medium', 'PAYMENT DETAILS'), t('Body/Medium', 'Add a card to pay for your plan.'), button('SAVE CHANGES')]],
  ['Do 3', [t('Title/Medium', 'Renewal'), t('Body/Medium', LONG, { box: 'grow' })]],
  ["Don't 3", [t('Title/Medium', 'Renewal'), t('Body/Medium', LONG, { box: 'clip' })]],
  ['Do 4', [t('Title/Medium', 'Renewal'), t('Body/Medium', LONG, { width: 200 })]],
  ["Don't 4", [t('Title/Medium', 'Renewal'), t('Body/Medium', LONG, { align: 'JUSTIFIED', width: 200 })]],
].map(([n, items]) => ({ name: `Typography / ${n}`, items }));

const SPEC = {
  page: 'Typography',
  width: 848,
  ruleWidth: 424,
  family: families[0],
  weights: weights.map((w) => ({ style: WEIGHT[w], label: `${WEIGHT_LABEL[w] ?? w} ${w}` })),
  styles,
  colours: {
    bg: colour('surface/default'),
    stage: colour('surface/muted'),
    ink: colour('surface/on-surface/default'),
    sub: colour('surface/on-surface/subtle'),
    edge: colour('border/subtle'),
    button: colour('primary/default'),
    onButton: colour('primary/on-primary'),
  },
  roleFrames,
  hierarchy,
  rules,
};

const runtime = String.raw`
const SPEC = __SPEC__;
let page = figma.root.children.find((p) => p.name === SPEC.page);
if (!page) { page = figma.createPage(); page.name = SPEC.page; }
await figma.setCurrentPageAsync(page);
for (const w of SPEC.weights) await figma.loadFontAsync({ family: SPEC.family, style: w.style });
for (const s of Object.values(SPEC.styles)) await figma.loadFontAsync({ family: s.family, style: s.style });

const C = SPEC.colours;
const ch = (hex, i) => parseInt(hex.slice(i, i + 2), 16) / 255;
const paint = (hex) => ({ type: 'SOLID', color: { r: ch(hex, 0), g: ch(hex, 2), b: ch(hex, 4) }, opacity: hex.length > 6 ? ch(hex, 6) : 1 });
// Text in a Total Recall text style, by its values from the token file.
const text = (str, name, color) => {
  const s = SPEC.styles[name];
  const t = figma.createText();
  t.fontName = { family: s.family, style: s.style };
  t.fontSize = s.size;
  t.lineHeight = { unit: 'PIXELS', value: s.lh };
  t.letterSpacing = { unit: 'PIXELS', value: s.ls };
  t.characters = str;
  t.fills = [paint(color)];
  return t;
};
const raw = (str, style, size, color) => {
  const t = figma.createText();
  t.fontName = { family: SPEC.family, style };
  t.fontSize = size;
  t.characters = str;
  t.fills = [paint(color)];
  return t;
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
  frame.paddingTop = frame.paddingBottom = frame.paddingLeft = frame.paddingRight = 0;
  frame.itemSpacing = 0;
  frame.cornerRadius = 0;
  frame.strokes = [];
  frame.fills = [paint(C.bg)];
  frame.clipsContent = true;
  return frame;
};
const ids = {};
let y = 0;
const place = (frame) => { frame.x = 0; frame.y = y; y += frame.height + 80; ids[frame.name] = frame.id; };

// Typeface
{
  const frame = frameFor('Typography / Typeface', SPEC.width);
  frame.layoutMode = 'HORIZONTAL';
  frame.counterAxisSizingMode = 'FIXED';
  frame.primaryAxisSizingMode = 'FIXED';
  frame.counterAxisAlignItems = 'CENTER';
  frame.resize(SPEC.width, 10);
  frame.layoutSizingVertical = 'HUG';
  frame.paddingTop = frame.paddingBottom = frame.paddingLeft = frame.paddingRight = 32;
  frame.itemSpacing = 40;
  frame.appendChild(raw('Aa', 'Regular', 120, C.ink));
  const info = stack('Details');
  info.itemSpacing = 12;
  fill(frame, info);
  fill(info, raw(SPEC.family, 'SemiBold', 28, C.ink));
  const w = stack('Weights', 'HORIZONTAL');
  w.itemSpacing = 24;
  for (const x of SPEC.weights) w.appendChild(raw(x.label, x.style, 18, C.ink));
  info.appendChild(w);
  for (const line of ['ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz áéíóöőúüű', '0123456789 !?&@%€$ ()[]']) fill(info, raw(line, 'Regular', 20, C.sub));
  place(frame);
}

// One frame per role: a row per size, its values on the left and a sample on the right.
for (const spec of SPEC.roleFrames) {
  const frame = frameFor(spec.name, SPEC.width);
  frame.paddingLeft = frame.paddingRight = 24;
  spec.rows.forEach((r, i) => {
    const row = stack(r.size, 'HORIZONTAL');
    row.itemSpacing = 24;
    row.paddingTop = row.paddingBottom = 20;
    row.counterAxisAlignItems = 'CENTER';
    if (i) { row.strokes = [paint(C.edge)]; row.strokeTopWeight = 1; row.strokeBottomWeight = row.strokeLeftWeight = row.strokeRightWeight = 0; }
    fill(frame, row);
    const meta = stack('Values');
    meta.itemSpacing = 4;
    meta.resize(160, 10);
    meta.counterAxisSizingMode = 'FIXED';
    meta.primaryAxisSizingMode = 'AUTO';
    row.appendChild(meta);
    fill(meta, text(r.size, 'Label/Medium', C.ink));
    fill(meta, text(r.spec, 'Body/Small', C.sub));
    fill(row, text(r.sample, r.style, C.ink));
  });
  place(frame);
}

// Hierarchy: a settings screen on the muted stage, each line tagged with its text style.
{
  const frame = frameFor('Typography / Hierarchy', SPEC.width);
  frame.fills = [paint(C.stage)];
  frame.paddingTop = frame.paddingBottom = frame.paddingLeft = frame.paddingRight = 32;
  const card = stack('Screen');
  card.itemSpacing = 12;
  card.paddingTop = card.paddingBottom = card.paddingLeft = card.paddingRight = 32;
  card.cornerRadius = 8;
  card.fills = [paint(C.bg)];
  card.strokes = [paint(C.edge)];
  card.strokeAlign = 'INSIDE';
  fill(frame, card);
  for (const [style, str, kind] of SPEC.hierarchy) {
    const row = stack(style, 'HORIZONTAL');
    row.itemSpacing = 24;
    row.counterAxisAlignItems = 'CENTER';
    if (style.startsWith('Title')) row.paddingTop = 16;
    fill(card, row);
    let el;
    if (kind === 'button') {
      el = stack('Button', 'HORIZONTAL');
      el.paddingLeft = el.paddingRight = 16;
      el.paddingTop = el.paddingBottom = 10;
      el.cornerRadius = 8;
      el.fills = [paint(C.button)];
      el.appendChild(text(str, style, C.onButton));
      const wrap = stack('Sample', 'HORIZONTAL');
      fill(row, wrap);
      wrap.appendChild(el);
    } else fill(row, text(str, style, kind === 'sub' ? C.sub : C.ink));
    const tag = text(style.replace('/', ' '), 'Body/Small', C.sub);
    tag.textAlignHorizontal = 'RIGHT';
    tag.resize(120, tag.height);
    row.appendChild(tag);
  }
  place(frame);
}

// Do's and don'ts: a card on the muted stage, like a component's rule frames.
for (const spec of SPEC.rules) {
  const frame = frameFor(spec.name, SPEC.ruleWidth);
  frame.fills = [paint(C.stage)];
  frame.paddingTop = frame.paddingBottom = frame.paddingLeft = frame.paddingRight = 24;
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
      const b = stack('Button', 'HORIZONTAL');
      b.paddingLeft = b.paddingRight = 16;
      b.paddingTop = b.paddingBottom = 10;
      b.cornerRadius = 8;
      b.fills = [paint(C.button)];
      b.appendChild(text(it.text, it.style, C.onButton));
      const gap = stack('Gap');
      gap.resize(10, 4);
      card.appendChild(gap);
      card.appendChild(b);
      continue;
    }
    const tx = text(it.text, it.style, C.ink);
    if (it.align) tx.textAlignHorizontal = it.align;
    if (it.box) {
      // A message box: it grows with its text, or has a fixed height that cuts the text off.
      const box = stack('Message');
      box.paddingTop = box.paddingBottom = box.paddingLeft = box.paddingRight = 12;
      box.cornerRadius = 8;
      box.strokes = [paint(C.edge)];
      box.strokeAlign = 'INSIDE';
      fill(card, box);
      fill(box, tx);
      if (it.box === 'clip') {
        box.clipsContent = true;
        box.layoutSizingVertical = 'FIXED';
        box.resize(box.width, Math.round(12 + SPEC.styles[it.style].lh * 1.6));
      }
    } else if (it.width) {
      // A narrow column, where justified text shows its gaps.
      card.appendChild(tx);
      tx.resize(it.width, tx.height);
      tx.textAutoResize = 'HEIGHT';
    } else fill(card, tx);
  }
  place(frame);
}
return { page: page.id, frames: ids };
`;

const outDir = path.join(here, 'out');
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, 'Typography.js');
fs.writeFileSync(outPath, runtime.replace('__SPEC__', JSON.stringify(SPEC)).trim() + '\n');
const names = ['Typeface', ...ROLES, 'Hierarchy', ...rules.map((r) => r.name.split(' / ')[1])];
console.log(`Wrote ${path.relative(process.cwd(), outPath)}: ${names.length} frames (${names.join(', ')})`);
