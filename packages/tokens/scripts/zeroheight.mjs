// Builds the token files zeroheight imports, from the source of truth.
//
//   src/total-recall.tokens.json  ->  zeroheight/total-recall.zeroheight.light.tokens.json  every token, Light mode
//                                     zeroheight/total-recall.zeroheight.dark.tokens.json   every token, Dark mode
//
// zeroheight reads plain W3C (DTCG) tokens: one value per token, no root $extensions, and
// the standard types. Our JSON keeps the modes and the Figma data in $extensions["com.figma"] and
// stores every size as a plain number (Figma works in px), so this build:
//   - resolves one mode per file (only the Colors collection has modes; the rest is the same in both);
//   - gives every token its DTCG type, taken from the primitive it resolves to, as the CSS build
//     does: sizes and letter spacing are dimensions in px (written "16px"), font weights fontWeight, the font family
//     fontFamily, opacities and column counts number. An alias and its target always share a type;
//   - writes colours made of a colour and an opacity (the state overlays), which can't be an alias
//     in DTCG, as their computed value with the recipe in the description;
//   - writes every translucent colour as rgba(r, g, b, a): zeroheight's colour swatches ignore the
//     alpha of an 8-digit hex (#00000040 shows solid black), so the value is written in the RGBA
//     string form its import guide also names.
//
// The files are committed (zeroheight syncs them from GitHub); never edit them. `pnpm tokens`
// writes them, and CI fails when they are out of date.

const MODE_COLLECTION = 'Colors';
const MODES = { light: 'Light', dark: 'Dark' };
const fileName = (mode) => `total-recall.zeroheight.${mode}.tokens.json`;

const isToken = (node) => node && typeof node === 'object' && '$value' in node;
const isRef = (v) => typeof v === 'string' && /^\{[^}]+\}$/.test(v);
const refPath = (v) => v.slice(1, -1).split('.');
const slashes = (v) => v.slice(1, -1).replaceAll('.', '/');

function get(doc, parts) {
  let node = doc;
  for (const p of parts) {
    node = node?.[p];
    if (node === undefined) return undefined;
  }
  return node;
}

// The path of the token a value ends at, following aliases ($value, i.e. the default mode).
function endPath(doc, value, path, seen = new Set()) {
  if (!isRef(value)) return path;
  if (seen.has(value)) throw new Error(`zeroheight: alias loop at ${value}`);
  seen.add(value);
  const parts = refPath(value);
  const target = get(doc, parts);
  if (!isToken(target)) throw new Error(`zeroheight: ${value} is not a token`);
  return endPath(doc, target.$value, parts, seen);
}

const resolve = (doc, value) => (isRef(value) ? get(doc, endPath(doc, value, null)).$value : value);

// DTCG type of a primitive, from its group (mirrors unitFor in build-core.mjs).
function primitiveType(parts, sourceType) {
  const p = parts.join('/');
  if (sourceType === 'color') return 'color';
  if (p.startsWith('primitives/size/')) return 'dimension';
  if (p.startsWith('primitives/typography/letter-spacing/')) return 'dimension';
  if (p.startsWith('primitives/typography/font-weight/')) return 'fontWeight';
  if (p.startsWith('primitives/typography/font-family/')) return 'fontFamily';
  if (p.startsWith('primitives/opacity/')) return 'number';
  if (p.startsWith('primitives/count/')) return 'number';
  throw new Error(`zeroheight: no DTCG type for ${p} (${sourceType}); add its group to primitiveType()`);
}

function typeOf(doc, token, path) {
  if (token.$type === 'color') return 'color';
  const end = endPath(doc, token.$value, path);
  return primitiveType(end, get(doc, end).$type);
}

// zeroheight's import rejects the DTCG 2025.10 object form ({ value, unit }) for dimensions, so they
// are written as strings ("16px"), the form its import guide gives.
const literal = (type, value) => (type === 'dimension' ? `${value}px` : value);

function hexWithAlpha(hex, percent) {
  let h = hex.replace('#', '');
  if (h.length === 3) h = [...h].map((c) => c + c).join('');
  if (h.length !== 6) throw new Error(`zeroheight: can't add opacity to ${hex}`);
  const a = Math.round((percent / 100) * 255).toString(16).padStart(2, '0');
  return `#${h}${a}`.toLowerCase();
}

// #rrggbbaa with an alpha below ff -> rgba(r, g, b, a); opaque colours stay hex.
function rgbaIfTranslucent(value) {
  const m = typeof value === 'string' && /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(value);
  if (!m || m[4].toLowerCase() === 'ff') return value;
  const [r, g, b, a] = m.slice(1).map((x) => parseInt(x, 16));
  return `rgba(${r}, ${g}, ${b}, ${Number((a / 255).toFixed(2))})`;
}

function tokenFor(doc, token, mode, path) {
  const figma = token.$extensions?.['com.figma'] ?? {};
  const type = typeOf(doc, token, path);
  let value = token.$value;
  let description = token.$description ?? '';

  if (figma.collection === MODE_COLLECTION) {
    const modeValue = figma.modes?.[mode];
    if (modeValue === undefined) throw new Error(`zeroheight: ${path.join('/')} has no ${mode} value`);
    if (modeValue && typeof modeValue === 'object') {
      value = hexWithAlpha(resolve(doc, modeValue.color), resolve(doc, modeValue.opacity));
      if (mode === 'Light' && String(token.$value).toLowerCase() !== value) {
        throw new Error(`zeroheight: ${path.join('/')} is ${token.$value} in the JSON but ${value} from its recipe`);
      }
      description = `${description} ${mode}: ${slashes(modeValue.color)} at ${slashes(modeValue.opacity)} opacity.`.trim();
    } else {
      value = modeValue;
    }
  }

  const out = { $type: type, $value: isRef(value) ? value : type === 'color' ? rgbaIfTranslucent(value) : literal(type, value) };
  if (description) out.$description = description;
  return out;
}

function convert(doc, node, mode, path) {
  if (isToken(node)) return tokenFor(doc, node, mode, path);
  const out = {};
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    out[key] = convert(doc, child, mode, [...path, key]);
  }
  return out;
}

// Every alias points at a token in the same file, of the same type.
function checkRefs(file, name) {
  const walk = (node, path) => {
    if (isToken(node)) {
      if (!isRef(node.$value)) return;
      const target = get(file, refPath(node.$value));
      if (!isToken(target)) {
        throw new Error(`zeroheight: ${path.join('/')} in ${name} aliases ${node.$value}, which isn't in that file`);
      }
      if (target.$type !== node.$type) {
        throw new Error(`zeroheight: ${path.join('/')} in ${name} is ${node.$type} but aliases ${node.$value} (${target.$type})`);
      }
      return;
    }
    for (const [key, child] of Object.entries(node)) walk(child, [...path, key]);
  };
  walk(file, []);
}

export function buildZeroheightFiles(doc) {
  const out = {};
  for (const [mode, figmaMode] of Object.entries(MODES)) {
    const file = {};
    for (const g of Object.keys(doc)) if (!g.startsWith('$')) file[g] = convert(doc, doc[g], figmaMode, [g]);
    const name = fileName(mode);
    checkRefs(file, name);
    out[name] = `${JSON.stringify(file, null, 2)}\n`;
  }
  return out;
}
