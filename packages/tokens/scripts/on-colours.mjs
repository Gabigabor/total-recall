// On-colours follow their background. Every colour group with a solid main colour (primary,
// accent/1, accent/2, semantic/error, warning, success, info) has an on-<group> token: the text and
// icon colour on that group's default, lighter and darker shades. It is white or neutral/950,
// whichever contrasts better with the group's default, in each mode. When a default changes (a new
// brand colour, a project theme), the on-colour must follow, and with it every label and icon that
// uses it (Button labels, checkbox marks…) through their category tokens.
//
//   node packages/tokens/scripts/on-colours.mjs           report, exit 1 if an on-colour is wrong
//   node packages/tokens/scripts/on-colours.mjs --write   set every on-colour to the better one
//
// tokens:validate runs the same check (rule 8), so a wrong on-colour fails pnpm check.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const CANDIDATES = ['primitives.color.white', 'primitives.color.neutral.950'];
const REF = /^\{([^}]+)\}$/;

const get = (doc, p) => p.split('.').reduce((n, k) => (n && typeof n === 'object' ? n[k] : undefined), doc);
const resolveHex = (doc, value, mode) => {
  const m = typeof value === 'string' && value.match(REF);
  if (!m) return typeof value === 'string' && value.startsWith('#') ? value : null;
  const t = get(doc, m[1]);
  if (!t) return null;
  const modes = t.$extensions?.['com.figma']?.modes ?? {};
  return resolveHex(doc, modes[mode] ?? t.$value, mode);
};
export const luminance = (hex) => {
  const n = hex.replace('#', '').slice(0, 6);
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

/** Every on-<group> token, per mode: what it is, what it should be, and the contrast. */
export function checkOnColours(doc) {
  const results = [];
  const walk = (node, trail) => {
    for (const [k, v] of Object.entries(node)) {
      if (k.startsWith('$') || !v || typeof v !== 'object') continue;
      if (!('$value' in v)) { walk(v, [...trail, k]); continue; }
      // on-<group>, not on-<group>-subtle (that one is a tint of the group, by design)
      if (!k.startsWith('on-') || k.endsWith('-subtle')) continue;
      const group = trail.join('.');
      const background = get(doc, `${group}.default`);
      if (!background) continue;
      const modes = v.$extensions['com.figma'].modes;
      for (const mode of Object.keys(modes)) {
        const bg = resolveHex(doc, background.$extensions['com.figma'].modes[mode] ?? background.$value, mode);
        if (!bg) continue;
        const scored = CANDIDATES.map((c) => ({ ref: c, ratio: ratio(resolveHex(doc, `{${c}}`, mode), bg) }));
        const best = scored.reduce((a, b) => (b.ratio > a.ratio ? b : a));
        const current = modes[mode].match(REF)?.[1];
        results.push({ token: [...trail, k].join('.'), background: `${group}.default`, mode, current, best: best.ref, ratio: best.ratio, ok: current === best.ref });
      }
    }
  };
  walk(doc.colors, ['colors']);
  return results;
}

// ---- CLI --------------------------------------------------------------------------------------
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const file = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src/total-recall.tokens.json');
  const doc = JSON.parse(fs.readFileSync(file, 'utf8'));
  const results = checkOnColours(doc);
  const wrong = results.filter((r) => !r.ok);
  if (process.argv.includes('--write')) {
    for (const r of wrong) {
      const t = get(doc, r.token);
      t.$extensions['com.figma'].modes[r.mode] = `{${r.best}}`;
      const fig = meta(doc, r.token);
      if (r.mode === fig) t.$value = `{${r.best}}`;
    }
    fs.writeFileSync(file, JSON.stringify(doc, null, 2) + '\n');
    for (const r of wrong) console.log(`${r.token} [${r.mode}]: ${r.current} → ${r.best} (${r.ratio.toFixed(2)}:1 on ${r.background})`);
    console.log(wrong.length ? `Updated ${wrong.length} on-colour value(s).` : 'Every on-colour already follows its background.');
  } else {
    for (const r of results) console.log(`${r.ok ? 'ok   ' : 'WRONG'} ${r.token} [${r.mode}]: ${r.current}${r.ok ? '' : ` → should be ${r.best}`} (${r.ratio.toFixed(2)}:1)`);
    if (wrong.length) { console.error(`${wrong.length} on-colour(s) don't follow their background: run with --write.`); process.exit(1); }
  }
}

function meta(doc, tokenPath) {
  const key = tokenPath.split('.')[0];
  return doc.$extensions['com.figma'].collections.find((c) => c.key === key)?.defaultMode;
}
