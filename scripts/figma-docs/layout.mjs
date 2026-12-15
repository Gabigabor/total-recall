#!/usr/bin/env node
// Figma docs generator for the zeroheight Layout page (docs/zeroheight/layout.md): builds its do's and
// don'ts on the "Layout" page of the Total Recall Docs Figma file. zeroheight shows them as images.
//
//   node scripts/figma-docs/layout.mjs      ->  scripts/figma-docs/out/Layout.js
//
// Run the output with the Figma MCP use_figma tool on the Docs file (library.json docsFileKey).
//   Layout / Do 1, Don't 1 … Do 4, Don't 4      424 px, a small screen on the muted stage
//   Layout / Grid, Page width, Spans            848 px figures for the Grid tab: screens drawn to one
//                                               scale with the grid of their breakpoint, each with a label
// Examples 1 to 3 are a phone-sized screen drawn with the layout grid of the smallest screens (columns,
// gutter, page margin) and the spacing scale, all from the token file, so they show the real grid.
// Example 4 is a wide screen (the lg breakpoint) scaled down to the same width, with its 12 columns.
// Text is drawn as grey lines: the examples are about where things go, not what they say.
// The breakpoint and spacing tables are live text on the page ({layout …}), not pictures.
// Re-running updates the frames in place, found by name. Code is the source of truth: nothing here reads Figma.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '../..');
const file = JSON.parse(fs.readFileSync(path.join(repo, 'packages/tokens/zeroheight/total-recall.zeroheight.light.tokens.json'), 'utf8'));
const at = (dotted) => dotted.split('.').reduce((n, k) => (n && typeof n === 'object' ? n[k] : undefined), file);
const value = (dotted, depth = 0) => {
  const token = at(dotted);
  if (!token || !('$value' in token)) throw new Error(`figma-docs layout: no token ${dotted}`);
  const m = typeof token.$value === 'string' && /^\{(.+)\}$/.exec(token.$value);
  return m && depth < 10 ? value(m[1], depth + 1) : token.$value;
};
const px = (v) => {
  const m = /^(-?[\d.]+)px$/.exec(String(v));
  if (!m) throw new Error(`figma-docs layout: ${v} isn't a px size`);
  return Number(m[1]);
};
const colour = (v) => {
  const s = String(value(`colors.${v.replace(/\//g, '.')}`)).toLowerCase();
  if (!/^#[0-9a-f]{6}([0-9a-f]{2})?$/.test(s)) throw new Error(`figma-docs layout: ${v} isn't a hex colour (${s})`);
  return s.slice(1);
};

// The smallest screens' grid. The example screen is as wide as the rule card allows (376 px).
const SCREEN = 376;
const grid = { columns: Number(value('layout.size.base.columns')), gutter: px(value('layout.size.base.gutter')), margin: px(value('layout.size.base.margin')) };
const gap = Object.fromEntries(['xs', 'sm', 'md', 'lg'].map((k) => [k, px(value(`layout.size.gap.${k}`))]));
const col = (SCREEN - 2 * grid.margin - (grid.columns - 1) * grid.gutter) / grid.columns;
const span = (start, n) => ({ x: grid.margin + start * (col + grid.gutter), w: n * col + (n - 1) * grid.gutter });
// The lg grid, scaled from the lg breakpoint's width down to the example's width.
const scale = SCREEN / px(value('sizes.breakpoint.lg'));
const wide = { columns: Number(value('layout.size.lg.columns')), gutter: px(value('layout.size.lg.gutter')) * scale, margin: px(value('layout.size.lg.margin')) * scale };
const wcol = (SCREEN - 2 * wide.margin - (wide.columns - 1) * wide.gutter) / wide.columns;
const wspan = (start, n) => ({ x: wide.margin + start * (wcol + wide.gutter), w: n * wcol + (n - 1) * wide.gutter });

// Items, absolutely placed on the screen: a card (box), grey text lines, the grid's column overlay.
const card = (x, y, w, h) => ({ e: 'card', x, y, w, h });
const lines = (x, y, w, n, step = 12) => ({ e: 'lines', x, y, w, n, step });

// ---- Figures for the Grid tab -------------------------------------------------------------------
// Real screen widths, all drawn at one scale so the phone, the tablet and the desktop compare.
const FIG = 800;
const devices = [
  { key: 'base', name: 'Phone', from: 'smallest screens', width: 375 },
  { key: 'md', name: 'Tablet', from: `from ${px(value('sizes.breakpoint.md'))} px`, width: px(value('sizes.breakpoint.md')) },
  { key: 'lg', name: 'Desktop', from: `from ${px(value('sizes.breakpoint.lg'))} px`, width: px(value('sizes.breakpoint.lg')) },
];
const S = FIG / devices[2].width;
const gridOf = (key, width, s = S) => {
  const g = { columns: Number(value(`layout.size.${key}.columns`)), gutter: px(value(`layout.size.${key}.gutter`)), margin: px(value(`layout.size.${key}.margin`)) };
  const c = (width - 2 * g.margin - (g.columns - 1) * g.gutter) / g.columns;
  const at = (start, n) => ({ x: (g.margin + start * (c + g.gutter)) * s, w: (n * c + (n - 1) * g.gutter) * s });
  return { ...g, at, cols: [...Array(g.columns)].map((_, i) => at(i, 1)) };
};
const figures = [
  { name: 'Layout / Grid', rows: devices.map((d) => {
    const g = gridOf(d.key, d.width);
    return { label: `${d.name}, ${d.from}: ${g.columns} columns, ${g.gutter} px gutters, ${g.margin} px margins`, w: d.width * S, h: 96, columns: g.cols, items: [] };
  }) },
  { name: 'Layout / Spans', rows: devices.map((d) => {
    const g = gridOf(d.key, d.width);
    const n = g.columns === 4 ? 4 : g.columns === 8 ? 4 : 3;
    const per = g.columns / n;
    const cards = [...Array(Math.min(per, 4))].map((_, i) => {
      const a = g.at(i * n, n);
      return card(a.x, 12, a.w, 72);
    });
    return { label: `${d.name}: each card spans ${n} of ${g.columns} columns`, w: d.width * S, h: 96, columns: g.cols, items: cards };
  }) },
];
// Page width: one wide screen (2xl) for the three Container widths.
{
  const width = px(value('sizes.breakpoint.2xl'));
  const s = FIG / width;
  const max = px(value('layout.size.max-width'));
  const margin = px(value('layout.size.2xl.margin'));
  const h = 88;
  const box = (x, w) => card(x, 12, w, h - 24);
  figures.push({ name: 'Layout / Page width', rows: [
    { label: `Contained, the default: at most ${max} px wide, centred`, w: FIG, h, columns: [], items: [box(((width - max) / 2 + margin) * s, (max - 2 * margin) * s)] },
    { label: `Full: the ${margin} px page margins, no maximum width`, w: FIG, h, columns: [], items: [box(margin * s, (width - 2 * margin) * s)] },
    { label: 'Bleed: edge to edge, with a contained Container inside for the text', w: FIG, h, columns: [], items: [{ e: 'band', x: 0, y: 12, w: FIG, h: h - 24 }, lines(((width - max) / 2 + margin) * s, 28, (max - 2 * margin) * s * 0.6, 3, 14)] },
  ] });
}

const rules = [
  // 1: cards on the grid's columns vs. cards placed by eye.
  ['Do 1', 140, true, [card(span(0, 2).x, 16, span(0, 2).w, 108), card(span(2, 2).x, 16, span(2, 2).w, 108)]],
  ["Don't 1", 140, true, [card(10, 16, 150, 108), card(182, 28, 170, 96)]],
  // 2: a stack with one gap from the scale vs. gaps by eye.
  ['Do 2', 196, false, [0, 1, 2].map((i) => card(grid.margin, 16 + i * (44 + gap.md), SCREEN - 2 * grid.margin, 44))],
  ["Don't 2", 196, false, [card(grid.margin, 16, SCREEN - 2 * grid.margin, 44), card(grid.margin, 16 + 44 + 5, SCREEN - 2 * grid.margin, 44), card(grid.margin, 16 + 88 + 5 + 27, SCREEN - 2 * grid.margin, 44)]],
  // 3: on a small screen, side-by-side columns stack in reading order vs. stay side by side and run off the screen.
  ['Do 3', 300, true, [0, 1, 2].map((i) => card(span(0, 4).x, 16 + i * (80 + gap.md), span(0, 4).w, 80))],
  ["Don't 3", 300, true, [0, 1, 2].map((i) => card(grid.margin + i * (160 + grid.gutter), 16, 160, 268))],
  // 4: text in a measure people can read vs. text running across the whole width.
  ['Do 4', 160, 'wide', [lines(wspan(0, 7).x, 24, wspan(0, 7).w, 7, 16)]],
  ["Don't 4", 160, 'wide', [lines(wspan(0, 12).x, 24, wspan(0, 12).w, 7, 16)]],
].map(([n, h, overlay, items]) => ({ name: `Layout / ${n}`, h, overlay, items }));

const SPEC = {
  page: 'Layout',
  ruleWidth: 424,
  screen: SCREEN,
  columns: [...Array(grid.columns)].map((_, i) => span(i, 1)),
  wideColumns: [...Array(wide.columns)].map((_, i) => wspan(i, 1)),
  figureWidth: 848,
  figures,
  font: { family: String(value('typography.label.medium.font-family')), label: 'SemiBold', size: px(value('typography.label.medium.font-size')) },
  colours: {
    bg: colour('surface/default'),
    stage: colour('surface/muted'),
    edge: colour('border/subtle'),
    border: colour('border/default'),
    column: colour('primary/subtlest'),
    columnStrong: colour('primary/subtler'),
    band: colour('primary/subtle'),
    ink: colour('surface/on-surface/default'),
    card: colour('surface/subtle'),
    line: colour('border/default'),
  },
  rules,
};

const runtime = String.raw`
const SPEC = __SPEC__;
let page = figma.root.children.find((p) => p.name === SPEC.page);
if (!page) { page = figma.createPage(); page.name = SPEC.page; }
await figma.setCurrentPageAsync(page);

const C = SPEC.colours;
const ch = (hex, i) => parseInt(hex.slice(i, i + 2), 16) / 255;
const paint = (hex) => ({ type: 'SOLID', color: { r: ch(hex, 0), g: ch(hex, 2), b: ch(hex, 4) }, opacity: hex.length > 6 ? ch(hex, 6) : 1 });
const rect = (parent, name, x, y, w, h, fill, radius = 0, stroke) => {
  const r = figma.createRectangle();
  r.name = name;
  parent.appendChild(r);
  r.x = x; r.y = y; r.resize(Math.max(w, 1), Math.max(h, 1));
  r.cornerRadius = radius;
  r.fills = fill ? [paint(fill)] : [];
  if (stroke) { r.strokes = [paint(stroke)]; r.strokeAlign = 'INSIDE'; }
  return r;
};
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
  // The screen: fixed size, absolutely placed content, clipped like a real screen edge.
  const screen = figma.createFrame();
  screen.name = 'Screen';
  frame.appendChild(screen);
  screen.resize(SPEC.screen, spec.h);
  screen.cornerRadius = 8;
  screen.fills = [paint(C.bg)];
  screen.strokes = [paint(C.edge)];
  screen.strokeAlign = 'INSIDE';
  screen.clipsContent = true;
  if (spec.overlay) (spec.overlay === 'wide' ? SPEC.wideColumns : SPEC.columns).forEach((c, i) => rect(screen, 'Column ' + (i + 1), c.x, 0, c.w, spec.h, C.column));
  for (const it of spec.items) {
    if (it.e === 'card') {
      rect(screen, 'Card', it.x, it.y, it.w, it.h, C.card, 8, C.border);
      rect(screen, 'Title', it.x + 12, it.y + 12, Math.min(96, it.w - 24), 8, C.line, 4);
      if (it.h > 50) rect(screen, 'Line', it.x + 12, it.y + 28, Math.max(it.w - 40, 8), 6, C.line, 3);
    } else if (it.e === 'lines') {
      for (let i = 0; i < it.n; i++) rect(screen, 'Text line', it.x, it.y + i * it.step, i === it.n - 1 ? it.w * 0.6 : it.w, 6, C.line, 3);
    }
  }
  place(frame);
}
// Figures: a label above each screen; the screen keeps the real proportions at one scale.
await figma.loadFontAsync({ family: SPEC.font.family, style: SPEC.font.label });
for (const fig of SPEC.figures) {
  const frame = frameFor(fig.name, SPEC.figureWidth);
  frame.itemSpacing = 12;
  fig.rows.forEach((row, i) => {
    const t = figma.createText();
    t.fontName = { family: SPEC.font.family, style: SPEC.font.label };
    t.fontSize = SPEC.font.size;
    t.characters = row.label;
    t.fills = [paint(C.ink)];
    frame.appendChild(t);
    const screen = figma.createFrame();
    screen.name = 'Screen';
    frame.appendChild(screen);
    screen.resize(row.w, row.h);
    screen.cornerRadius = 4;
    screen.fills = [paint(C.bg)];
    screen.strokes = [paint(C.border)];
    screen.strokeAlign = 'INSIDE';
    screen.clipsContent = true;
    row.columns.forEach((c, j) => rect(screen, 'Column ' + (j + 1), c.x, 0, c.w, row.h, C.columnStrong));
    for (const it of row.items) {
      if (it.e === 'card') rect(screen, 'Content', it.x, it.y, it.w, it.h, C.card, 6, C.border);
      else if (it.e === 'band') rect(screen, 'Band', it.x, it.y, it.w, it.h, C.band);
      else if (it.e === 'lines') for (let k = 0; k < it.n; k++) rect(screen, 'Text line', it.x, it.y + k * it.step, k === it.n - 1 ? it.w * 0.6 : it.w, 6, C.bg, 3);
    }
    if (i < fig.rows.length - 1) { const gapR = figma.createFrame(); gapR.name = 'Gap'; gapR.fills = []; frame.appendChild(gapR); gapR.resize(10, 8); }
  });
  place(frame);
}
return { page: page.id, frames: ids };
`;

const outDir = path.join(here, 'out');
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, 'Layout.js');
fs.writeFileSync(outPath, runtime.replace('__SPEC__', JSON.stringify(SPEC)).trim() + '\n');
const all = [...rules, ...figures].map((r) => r.name.split(' / ')[1]);
console.log(`Wrote ${path.relative(process.cwd(), outPath)}: ${all.length} frames (${all.join(', ')})`);
