// Builds the token files zeroheight imports, from the source of truth.
//
//   src/total-recall.tokens.json  ->  zeroheight/total-recall.tokens.json       every token, Light mode
//                                     zeroheight/total-recall.dark.tokens.json  Dark colours, with the
//                                                                               primitives and opacities
//                                                                               they alias
//
// zeroheight reads plain W3C tokens: one value per token and no root $extensions. Our JSON keeps the
// modes and the Figma data in $extensions["com.figma"], so zeroheight would see the Light value only.
// These files resolve one mode each. Colours made of a colour and an opacity (the state overlays)
// can't be an alias in the W3C format, so they get the computed value and their recipe in the
// description.
//
// The files are committed (zeroheight syncs them from GitHub); never edit them. `pnpm tokens`
// writes them, and CI fails when they are out of date.

const MODE_COLLECTION = 'Colors';
const DARK_GROUPS = ['primitives', 'opacity', 'colors'];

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

function resolve(doc, value, seen = new Set()) {
  if (!isRef(value)) return value;
  if (seen.has(value)) throw new Error(`zeroheight: alias loop at ${value}`);
  seen.add(value);
  const target = get(doc, refPath(value));
  if (!isToken(target)) throw new Error(`zeroheight: ${value} is not a token`);
  return resolve(doc, target.$value, seen);
}

function hexWithAlpha(hex, percent) {
  let h = hex.replace('#', '');
  if (h.length === 3) h = [...h].map((c) => c + c).join('');
  if (h.length !== 6) throw new Error(`zeroheight: can't add opacity to ${hex}`);
  const a = Math.round((percent / 100) * 255).toString(16).padStart(2, '0');
  return `#${h}${a}`.toLowerCase();
}

function tokenFor(doc, token, mode, path) {
  const figma = token.$extensions?.['com.figma'] ?? {};
  const out = { $type: token.$type };
  let value = token.$value;
  let description = token.$description ?? '';

  if (figma.collection === MODE_COLLECTION) {
    const modeValue = figma.modes?.[mode];
    if (modeValue === undefined) throw new Error(`zeroheight: ${path} has no ${mode} value`);
    if (modeValue && typeof modeValue === 'object') {
      const color = resolve(doc, modeValue.color);
      const opacity = resolve(doc, modeValue.opacity);
      value = hexWithAlpha(color, opacity);
      if (mode === 'Light' && String(token.$value).toLowerCase() !== value) {
        throw new Error(`zeroheight: ${path} is ${token.$value} in the JSON but ${value} from its recipe`);
      }
      description = `${description} ${mode}: ${slashes(modeValue.color)} at ${slashes(modeValue.opacity)} opacity.`.trim();
    } else {
      value = modeValue;
    }
  }

  out.$value = value;
  if (description) out.$description = description;
  return out;
}

function convert(doc, node, mode, path) {
  if (isToken(node)) return tokenFor(doc, node, mode, path.join('/'));
  const out = {};
  for (const [key, child] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    out[key] = convert(doc, child, mode, [...path, key]);
  }
  return out;
}

function checkRefs(file, name) {
  const walk = (node, path) => {
    if (isToken(node)) {
      if (isRef(node.$value) && !isToken(get(file, refPath(node.$value)))) {
        throw new Error(`zeroheight: ${path.join('/')} in ${name} aliases ${node.$value}, which isn't in that file`);
      }
      return;
    }
    for (const [key, child] of Object.entries(node)) walk(child, [...path, key]);
  };
  walk(file, []);
}

export function buildZeroheightFiles(doc) {
  const groups = Object.keys(doc).filter((k) => !k.startsWith('$'));
  const light = {};
  const dark = {};
  for (const g of groups) light[g] = convert(doc, doc[g], 'Light', [g]);
  for (const g of DARK_GROUPS) dark[g] = convert(doc, doc[g], 'Dark', [g]);

  const files = {
    'total-recall.tokens.json': light,
    'total-recall.dark.tokens.json': dark,
  };
  for (const [name, file] of Object.entries(files)) checkRefs(file, name);
  return Object.fromEntries(Object.entries(files).map(([n, f]) => [n, `${JSON.stringify(f, null, 2)}\n`]));
}
