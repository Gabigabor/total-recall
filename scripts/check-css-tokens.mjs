// Checks every component stylesheet in packages/react/src:
//   1. each var(--tr-…) exists in the token JSON;
//   2. it is a category token (tier 3, e.g. Inputs) or one of the shared tokens (focus ring,
//      state overlays, disabled colours, listed in the token JSON) —
//      never a primitive or another semantic token (Total Recall taxonomy);
//   3. there are no raw design values (hex/rgb/hsl colours, px/rem/em sizes);
//   4. media and container queries use only breakpoint and container sizes (Sizes
//      breakpoint/* and container/*, written in rem), and media queries appear only in Layout
//      components: every other component adapts to its container (container queries).
// No dependencies: `node scripts/check-css-tokens.mjs`.
import fs from 'node:fs';
import path from 'node:path';

const doc = JSON.parse(fs.readFileSync('packages/tokens/src/total-recall.tokens.json', 'utf8'));
const SEMANTIC_OR_PRIMITIVE = new Set(['primitives', 'colors', 'opacity', 'sizes', 'typography']);
// Shared semantic tokens (focus ring, state overlays, disabled colours), from the token JSON.
const SHARED = new Set(doc.$extensions['io.total-recall'].sharedTokens);

const tokenByCss = new Map();
const walk = (node, trail) => {
  for (const [k, v] of Object.entries(node)) {
    if (k.startsWith('$') || !v || typeof v !== 'object') continue;
    if ('$value' in v) tokenByCss.set(v.$extensions['com.figma'].codeSyntax.WEB.slice(4, -1), [...trail, k].join('.'));
    else walk(v, [...trail, k]);
  }
};
walk(doc, []);

// Breakpoint and container widths in rem, resolved from the token JSON (px / 16).
const get = (ref) => ref.split('.').reduce((n, k) => n?.[k], doc);
const remOf = (t) => {
  let v = t.$value;
  while (typeof v === 'string' && v.startsWith('{')) v = get(v.slice(1, -1)).$value;
  return `${Math.round((v / 16) * 100000) / 100000}rem`;
};
const BREAKPOINTS = new Set(Object.values(doc.sizes.breakpoint).map(remOf));
const CONTAINERS = new Set(Object.values(doc.sizes.container).map(remOf));
const categoryOf = (cssFile) => {
  const dir = path.dirname(cssFile);
  const contract = fs.readdirSync(dir).find((f) => f.endsWith('.contract.json'));
  return contract ? JSON.parse(fs.readFileSync(path.join(dir, contract), 'utf8')).category : undefined;
};

const files = [];
const find = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) find(p);
    else if (p.endsWith('.css')) files.push(p);
  }
};
find('packages/react/src');

const problems = [];
for (const file of files) {
  const css = fs.readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, ' '));
  css.split('\n').forEach((line, i) => {
    const where = `${file}:${i + 1}`;
    for (const [, name] of line.matchAll(/var\((--tr-[a-z0-9-]+)/g)) {
      const token = tokenByCss.get(name);
      if (!token) problems.push(`${where}  ${name} is not a token`);
      else if (SEMANTIC_OR_PRIMITIVE.has(token.split('.')[0]) && !SHARED.has(token)) {
        problems.push(`${where}  ${name} is ${token}; components use category tokens (or the shared tokens) only`);
      }
    }
    const query = /^\s*@(media|container)\b/.exec(line);
    if (query) {
      const allowed = query[1] === 'media' ? BREAKPOINTS : CONTAINERS;
      for (const [len] of line.matchAll(/\b\d*\.?\d+(px|rem|em)\b/g)) {
        if (!allowed.has(len)) problems.push(`${where}  ${len} in @${query[1]} is not a ${query[1] === 'media' ? 'breakpoint' : 'container'} size (${[...allowed].join(', ')})`);
      }
      if (query[1] === 'media' && /width/.test(line) && categoryOf(file) !== 'layout') {
        problems.push(`${where}  a media query in a component; components use container queries (@container), only Layout components use media queries`);
      }
      return;
    }
    if (/#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(|oklch\(|\b\d*\.?\d+(px|rem|em)\b/i.test(line)) {
      problems.push(`${where}  raw value: ${line.trim()}`);
    }
  });
}

if (problems.length) {
  console.error(`Component CSS breaks the token rules:\n${problems.map((p) => '  ' + p).join('\n')}`);
  process.exit(1);
}
console.log(`${files.length} stylesheet(s) use only category and shared tokens (${tokenByCss.size} tokens known).`);
