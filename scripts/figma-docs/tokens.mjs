#!/usr/bin/env node
// Figma docs generator for the zeroheight Tokens page (docs/zeroheight/tokens.md): builds its do's and
// don'ts on the "Tokens" page of the Total Recall Docs Figma file. zeroheight shows them as images.
//
//   node scripts/figma-docs/tokens.mjs      ->  scripts/figma-docs/out/Tokens.js
//
// Run the output with the Figma MCP use_figma tool on the Docs file (library.json docsFileKey).
//   Tokens / Do 1, Don't 1      each level builds on the one before it vs. a component that skips the role
//   Tokens / Do 2, Don't 2      names that say the job vs. names that say the look, after the look changed
//   Tokens / Do 3, Don't 3      a button and a field on one shared height vs. a height each
//   Tokens / Do 4, Don't 4      each colour with its own text colour vs. the wrong one
// 424 px frames, a 376 px example on the muted stage. Every colour, size and font comes from the token
// file (Light). Re-running updates the frames in place, found by name, so zeroheight's links stay.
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
  if (!token || !('$value' in token)) throw new Error(`figma-docs tokens: no token ${dotted}`);
  const m = typeof token.$value === 'string' && /^\{(.+)\}$/.exec(token.$value);
  return m && depth < 10 ? value(m[1], depth + 1) : token.$value;
};
const px = (dotted) => {
  const m = /^(-?[\d.]+)px$/.exec(String(value(dotted)));
  if (!m) throw new Error(`figma-docs tokens: ${dotted} isn't a px size`);
  return Number(m[1]);
};
const colour = (dotted) => {
  const s = String(value(dotted)).toLowerCase();
  if (!/^#[0-9a-f]{6}$/.test(s)) throw new Error(`figma-docs tokens: ${dotted} isn't a solid hex colour (${s})`);
  return s.slice(1);
};

const C = {
  ink: colour('colors.surface.on-surface.default'),
  subtle: colour('colors.surface.on-surface.subtle'),
  line: colour('colors.border.strong'),
  field: colour('inputs.color.border.default'),
  surface: colour('inputs.color.surface.default'),
  primary: colour('colors.primary.default'),
  onPrimary: colour('colors.primary.on-primary'),
  error: colour('colors.semantic.error.default'),
  warning: colour('colors.semantic.warning.default'),
  onWarning: colour('colors.semantic.warning.on-warning'),
  // What a colour named "Violet" or "Red" could look like after a change.
  changed1: colour('primitives.color.blue.600'),
  changed2: colour('primitives.color.orange.600'),
};
const radius = px('inputs.size.border-radius');
const medium = px('inputs.size.medium.height');
const large = px('inputs.size.large.height');

// Items, absolutely placed on the example. Text is placed by the middle of its line (cy).
const box = (name, x, y, w, h, fill, r = radius, stroke, dash) => ({ e: 'box', name, x, y, w, h, fill, r, stroke, dash });
const text = (s, x, cy, style = 'label', fill = C.ink, align = 'LEFT', w = 0) => ({ e: 'text', s, x, cy, style, fill, align, w });
const path_ = (name, d, stroke, dash) => ({ e: 'path', name, d, stroke, dash });
const button = (x, y, w, h, s) => [box('Button', x, y, w, h, C.primary), text(s, x, y + h / 2, 'label', C.onPrimary, 'CENTER', w)];
const field = (x, y, w, h, s) => [box('Text field', x, y, w, h, C.surface, radius, C.field), text(s, x + 12, y + h / 2, 'body', C.ink)];

// 1: value → role → component. Three columns, a caption above and a name below each.
const cols = [16, 138, 260];
const CW = 100;
const column = (i, caption, name, faded) => [text(caption, cols[i], 22, 'body', C.subtle, 'CENTER', CW), text(name, cols[i], 128, 'label', faded ? C.subtle : C.ink, 'CENTER', CW)];
const value1 = [...column(0, 'Value', 'Violet 600'), box('Value', cols[0] + 32, 62, 36, 36, C.primary)];
const component1 = [...column(2, 'Component', 'Main button'), ...button(cols[2] + 10, 64, 80, medium, 'Save')];

const rules = [
  ['Do 1', 152, [...value1, ...column(1, 'Role', 'Primary'), box('Role', cols[1] + 32, 62, 36, 36, C.primary, 18), ...component1,
    path_('Arrow', 'M100 80H154M148 74L154 80L148 86', C.subtle), path_('Arrow', 'M222 80H254M248 74L254 80L248 86', C.subtle)]],
  ["Don't 1", 152, [...value1, ...column(1, 'Role', 'Skipped', true), box('Role', cols[1] + 32, 62, 36, 36, null, 18, C.line, true), ...component1,
    path_('Arrow', 'M66 54V42H310V54M304 48L310 54L316 48', C.subtle)]],
  // 2: the names stay true when the look changes, or they don't.
  ['Do 2', 136, [box('Swatch', 24, 20, 40, 40, C.primary), text('Primary', 80, 32), text('The main action', 80, 50, 'body', C.subtle), box('Swatch', 24, 76, 40, 40, C.error), text('Error', 80, 88), text('Something went wrong', 80, 106, 'body', C.subtle)]],
  ["Don't 2", 136, [box('Swatch', 24, 20, 40, 40, C.changed1), text('Violet', 80, 32), text('Blue since the last change', 80, 50, 'body', C.subtle), box('Swatch', 24, 76, 40, 40, C.changed2), text('Red', 80, 88), text('Orange since the last change', 80, 106, 'body', C.subtle)]],
  // 3: one height for the family, or one per component.
  ['Do 3', 136, [path_('Guide', `M16 40H360M16 ${40 + medium}H360`, C.line, true), ...field(24, 40, 216, medium, 'Anna Kovács'), ...button(256, 40, 96, medium, 'Save'),
    text('Medium height, shared by both', 24, 104, 'body', C.subtle)]],
  ["Don't 3", 136, [path_('Guide', `M16 40H360M16 ${40 + medium}H360`, C.line, true), ...field(24, 40, 216, large, 'Anna Kovács'), ...button(256, 40, 96, medium, 'Save'),
    text('Field height', 24, 108, 'body', C.subtle), text('Button height', 256, 108, 'body', C.subtle)]],
  // 4: each colour with the text colour made for it, or with the other one's.
  ['Do 4', 144, [box('Primary', 24, 20, 328, 44, C.primary), text('Your changes are saved', 40, 42, 'label', C.onPrimary), box('Warning', 24, 80, 328, 44, C.warning), text('Your storage is almost full', 40, 102, 'label', C.onWarning)]],
  ["Don't 4", 144, [box('Primary', 24, 20, 328, 44, C.primary), text('Your changes are saved', 40, 42, 'label', C.onWarning), box('Warning', 24, 80, 328, 44, C.warning), text('Your storage is almost full', 40, 102, 'label', C.onPrimary)]],
].map(([n, h, items]) => ({ name: `Tokens / ${n}`, h, items }));

const styleOf = (role, style) => ({ family: String(value(`typography.${role}.medium.font-family`)), style, size: px(`typography.${role}.medium.font-size`), line: px(`typography.${role}.medium.line-height`) });
const SPEC = {
  page: 'Tokens',
  width: 424,
  screen: 376,
  styles: { label: styleOf('label', 'SemiBold'), body: styleOf('body', 'Regular') },
  stage: colour('colors.surface.muted'),
  bg: colour('colors.surface.default'),
  edge: colour('colors.border.subtle'),
  rules,
};

const runtime = String.raw`
const SPEC = __SPEC__;
let page = figma.root.children.find((p) => p.name === SPEC.page);
if (!page) { page = figma.createPage(); page.name = SPEC.page; }
await figma.setCurrentPageAsync(page);
for (const s of Object.values(SPEC.styles)) await figma.loadFontAsync({ family: s.family, style: s.style });

const ch = (hex, i) => parseInt(hex.slice(i, i + 2), 16) / 255;
const paint = (hex) => ({ type: 'SOLID', color: { r: ch(hex, 0), g: ch(hex, 2), b: ch(hex, 4) } });
const frameFor = (name) => {
  let frame = page.children.find((n) => n.type === 'FRAME' && n.name === name);
  if (frame) { for (const c of [...frame.children]) c.remove(); }
  else { frame = figma.createAutoLayout('VERTICAL'); page.appendChild(frame); }
  frame.name = name;
  frame.layoutMode = 'VERTICAL';
  frame.resize(SPEC.width, Math.max(frame.height, 10));
  frame.primaryAxisSizingMode = 'AUTO';
  frame.counterAxisSizingMode = 'FIXED';
  frame.paddingTop = frame.paddingBottom = frame.paddingLeft = frame.paddingRight = 24;
  frame.fills = [paint(SPEC.stage)];
  frame.clipsContent = true;
  return frame;
};
const draw = {
  box(screen, it) {
    const r = figma.createRectangle();
    r.name = it.name;
    screen.appendChild(r);
    r.x = it.x; r.y = it.y; r.resize(it.w, it.h);
    r.cornerRadius = it.r;
    r.fills = it.fill ? [paint(it.fill)] : [];
    if (it.stroke) { r.strokes = [paint(it.stroke)]; r.strokeAlign = 'INSIDE'; if (it.dash) r.dashPattern = [4, 4]; }
  },
  text(screen, it) {
    const s = SPEC.styles[it.style];
    const t = figma.createText();
    t.fontName = { family: s.family, style: s.style };
    t.fontSize = s.size;
    t.lineHeight = { unit: 'PIXELS', value: s.line };
    t.characters = it.s;
    t.fills = [paint(it.fill)];
    screen.appendChild(t);
    if (it.w) { t.textAutoResize = 'HEIGHT'; t.resize(it.w, t.height); t.textAlignHorizontal = it.align; }
    t.x = it.x; t.y = it.cy - t.height / 2;
  },
  path(screen, it, h) {
    const svg = figma.createNodeFromSvg('<svg xmlns="http://www.w3.org/2000/svg" width="' + SPEC.screen + '" height="' + h + '" viewBox="0 0 ' + SPEC.screen + ' ' + h + '" fill="none"><path d="' + it.d + '" stroke="#' + it.stroke + '" stroke-width="' + (it.dash ? 1 : 2) + '"' + (it.dash ? ' stroke-dasharray="4 4"' : ' stroke-linecap="round" stroke-linejoin="round"') + '/></svg>');
    svg.name = it.name;
    svg.fills = [];
    screen.appendChild(svg);
    svg.x = 0; svg.y = 0;
  },
};
const ids = {};
SPEC.rules.forEach((spec, i) => {
  const frame = frameFor(spec.name);
  const screen = figma.createFrame();
  screen.name = 'Example';
  frame.appendChild(screen);
  screen.resize(SPEC.screen, spec.h);
  screen.cornerRadius = 8;
  screen.fills = [paint(SPEC.bg)];
  screen.strokes = [paint(SPEC.edge)];
  screen.strokeAlign = 'INSIDE';
  screen.clipsContent = true;
  for (const it of spec.items) draw[it.e](screen, it, spec.h);
  // Do and don't side by side, one pair per row.
  frame.x = (i % 2) * (SPEC.width + 80);
  frame.y = Math.floor(i / 2) * 280;
  ids[frame.name] = frame.id;
});
return { page: page.id, frames: ids };
`;

const outDir = path.join(here, 'out');
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, 'Tokens.js');
fs.writeFileSync(outPath, runtime.replace('__SPEC__', () => JSON.stringify(SPEC)).trim() + '\n');
console.log(`Wrote ${path.relative(process.cwd(), outPath)}: ${rules.length} frames (${rules.map((r) => r.name.split(' / ')[1]).join(', ')})`);
