// Checks src/total-recall.tokens.json against the Total Recall variable taxonomy, so the JSON alone is
// enough to rebuild the Figma variables. Fails (exit 1) on any rule break; contrast results
// are warnings unless run with --strict-contrast.
//
// Rules (docs: docs/variable-taxonomy.md):
//   1. Every token has $type, $description and $extensions["com.figma"] with
//      collection, codeSyntax.WEB, scopes and a value for every mode of its collection.
//   2. Its collection matches its top-level group, and the mode names match the collection.
//   3. Scopes: primitives have none; nobody uses ALL_SCOPES.
//   4. Tiers alias one tier up only: semantic -> primitives, category -> semantic.
//      Primitives hold raw values only.
//   5. Text styles bind all five properties to Typography tokens.
//   6. Contrast: text/background pairs in Inputs reach 4.5:1 in Light and Dark.
//   7. Category tokens are named by role: no segment is a component name (a folder in
//      packages/react/src) or a component word (field, form, control, menu, …).
//   8. On-colours follow their background: every on-<group> is white or neutral/950, whichever
//      contrasts better with the group's default in that mode, and reaches 4.5:1. Labels and
//      icons on coloured backgrounds alias an on-colour, so they follow a new default too.
//      Fix with pnpm tokens:on-colours --write (scripts/on-colours.mjs).
//   9. Text on surfaces reaches 4.5:1, always (not only with --strict-contrast): every
//      colors/surface/on-surface/* text colour (except disabled and inverse) and every category
//      label or content colour drawn without a fill (Inputs outlined/text labels except inverse,
//      Inputs content/*) on surface/default, subtle, muted and overlay, in Light and Dark.
//      Known failures waiting for a decision are listed in SURFACE_TEXT_EXCEPTIONS and only warn.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkOnColours } from './on-colours.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const doc = JSON.parse(fs.readFileSync(path.join(root, 'src/total-recall.tokens.json'), 'utf8'));
const strictContrast = process.argv.includes('--strict-contrast');

const TIER = { primitives: 1, colors: 2, opacity: 2, sizes: 2, typography: 2 }; // everything else: 3 (category)
const tierOf = (collectionKey) => TIER[collectionKey] ?? 3;

const meta = doc.$extensions?.['com.figma'];
const errors = [];
const warnings = [];
if (!meta?.collections) {
  console.error('Missing $extensions["com.figma"].collections');
  process.exit(1);
}
const collections = new Map(meta.collections.map((c) => [c.key, c]));

// ---- collect --------------------------------------------------------------------------------
const tokens = new Map();
const walk = (node, trail) => {
  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith('$') || !value || typeof value !== 'object') continue;
    const here = [...trail, key];
    if ('$value' in value) tokens.set(here.join('.'), { path: here, ...value });
    else walk(value, here);
  }
};
walk(doc, []);

const refOf = (v) => (typeof v === 'string' && v.match(/^\{(.+)\}$/)?.[1]) || null;
const refsIn = (v) => {
  if (refOf(v)) return [refOf(v)];
  if (v && typeof v === 'object') return [v.color, v.opacity].map(refOf).filter(Boolean);
  return [];
};

// ---- rule 7: role names, never component names --------------------------------------------
const componentsDir = new URL('../../react/src/', import.meta.url);
const componentNames = new Set(
  fs.existsSync(componentsDir) ? fs.readdirSync(componentsDir, { withFileTypes: true }).filter((e) => e.isDirectory() && !e.name.startsWith('_')).map((e) => e.name) : [],
);
const COMPONENT_WORDS = new Set(['field', 'form', 'control', 'menu', 'card', 'dialog', 'sheet', 'accordion', 'button', 'checkbox', 'radio', 'switch', 'select', 'toggle', 'tab', 'tabs', 'label-gap']);
for (const [p, t] of tokens) {
  if (tierOf(t.path[0]) !== 3) continue;
  const bad = t.path.slice(1).find((seg) => componentNames.has(seg) || COMPONENT_WORDS.has(seg));
  if (bad) errors.push(`${p}: "${bad}" names a component; category tokens are named by role (content, surface, border, checked…)`);
}

// ---- rules 1–4 ------------------------------------------------------------------------------
for (const [p, t] of tokens) {
  const fig = t.$extensions?.['com.figma'];
  const col = collections.get(t.path[0]);
  if (!t.$type) errors.push(`${p}: no $type`);
  if (!t.$description?.trim()) errors.push(`${p}: no $description`);
  if (!fig) { errors.push(`${p}: no $extensions["com.figma"]`); continue; }
  if (!col) { errors.push(`${p}: top-level group "${t.path[0]}" is not a declared collection`); continue; }
  if (fig.collection !== col.name) errors.push(`${p}: collection "${fig.collection}" but lives under "${col.name}"`);
  if (!/^var\(--tr-[a-z0-9-]+\)$/.test(fig.codeSyntax?.WEB ?? '')) errors.push(`${p}: WEB code syntax must be var(--tr-…), got ${fig.codeSyntax?.WEB}`);
  if (!Array.isArray(fig.scopes)) errors.push(`${p}: scopes missing`);
  else if (fig.scopes.includes('ALL_SCOPES')) errors.push(`${p}: uses ALL_SCOPES`);
  else if (tierOf(t.path[0]) === 1 && fig.scopes.length) errors.push(`${p}: primitives must have no scopes`);

  const modeNames = Object.keys(fig.modes ?? {});
  for (const m of col.modes) if (!modeNames.includes(m)) errors.push(`${p}: no value for mode "${m}"`);
  for (const m of modeNames) if (!col.modes.includes(m)) errors.push(`${p}: unknown mode "${m}"`);

  const tier = tierOf(t.path[0]);
  for (const [mode, value] of Object.entries(fig.modes ?? {})) {
    const refs = refsIn(value);
    if (tier === 1 && refs.length) errors.push(`${p} [${mode}]: primitives hold raw values, not aliases`);
    if (tier > 1 && !refs.length) errors.push(`${p} [${mode}]: raw value ${JSON.stringify(value)}; alias a tier-${tier - 1} token instead`);
    for (const r of refs) {
      const target = tokens.get(r);
      if (!target) { errors.push(`${p} [${mode}]: broken alias {${r}}`); continue; }
      const want = tier === 2 ? 1 : 2;
      if (tierOf(target.path[0]) !== want) errors.push(`${p} [${mode}]: aliases {${r}} (tier ${tierOf(target.path[0])}); tier ${tier} may only alias tier ${want}`);
    }
  }
}

// ---- rule 5: text styles ---------------------------------------------------------------------
for (const s of meta.textStyles ?? []) {
  for (const prop of ['fontFamily', 'fontSize', 'lineHeight', 'fontWeight', 'letterSpacing']) {
    const r = refOf(s[prop]);
    if (!r) errors.push(`text style ${s.name}: ${prop} is not bound to a token`);
    else if (!tokens.has(r)) errors.push(`text style ${s.name}: ${prop} points at missing {${r}}`);
    else if (!r.startsWith('typography.')) errors.push(`text style ${s.name}: ${prop} must bind a Typography token, not {${r}}`);
  }
}

// ---- rule 6: contrast ------------------------------------------------------------------------
const resolve = (p, mode, seen = new Set()) => {
  const t = tokens.get(p);
  if (!t || seen.has(p)) return null;
  seen.add(p);
  const modes = t.$extensions['com.figma'].modes;
  const v = modes[mode] ?? Object.values(modes)[0];
  if (refOf(v)) return resolve(refOf(v), mode, seen);
  return typeof v === 'string' && v.startsWith('#') ? v : null; // translucent values are skipped
};
const luminance = (hex) => {
  const n = hex.replace('#', '').slice(0, 6);
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const contrast = [];
const colorModes = collections.get('colors')?.modes ?? ['Light'];
for (const [p] of tokens) {
  const m = p.match(/^(inputs\.color\.[a-z-]+)\.filled\.label$/);
  if (!m) continue;
  const bg = `${m[1]}.filled.background`;
  if (!tokens.has(bg)) continue;
  for (const mode of colorModes) {
    const [fg, back] = [resolve(p, mode), resolve(bg, mode)];
    if (!fg || !back) continue;
    const r = ratio(fg, back);
    const line = `${p} on ${bg} [${mode}]: ${r.toFixed(2)}:1`;
    contrast.push(line);
    if (r < 4.5) (strictContrast ? errors : warnings).push(`contrast below 4.5:1 — ${line}`);
  }
}

// Pairs a component draws on a coloured fill: a checked or invalid checkbox's mark.
for (const [bg, fg] of [['inputs.color.checked.background', 'inputs.color.checked.content'], ['inputs.color.invalid.background', 'inputs.color.invalid.content']]) {
  if (!tokens.has(bg) || !tokens.has(fg)) continue;
  for (const mode of colorModes) {
    const [f, b] = [resolve(fg, mode), resolve(bg, mode)];
    if (!f || !b) continue;
    const r = ratio(f, b);
    const line = `${fg} on ${bg} [${mode}]: ${r.toFixed(2)}:1`;
    contrast.push(line);
    if (r < 4.5) (strictContrast ? errors : warnings).push(`contrast below 4.5:1 — ${line}`);
  }
}

// ---- rule 9: text on surfaces ----------------------------------------------------------------
// Pairs that fail today and wait for a decision (docs/variable-taxonomy.md, open decisions).
// They warn instead of failing; remove a line once its pair is fixed. Never add a primary one.
const SURFACE_TEXT_EXCEPTIONS = new Set([
  'colors.surface.on-surface.muted on colors.surface.default [Dark]',
  'colors.surface.on-surface.muted on colors.surface.subtle [Dark]',
  'colors.surface.on-surface.muted on colors.surface.muted [Light]',
  'colors.surface.on-surface.muted on colors.surface.muted [Dark]',
  'colors.surface.on-surface.muted on colors.surface.overlay [Dark]',
  'inputs.color.destructive.outlined.label on colors.surface.muted [Dark]',
  'inputs.color.destructive.text.label on colors.surface.muted [Dark]',
  'inputs.color.content.error on colors.surface.muted [Dark]',
]);
const SURFACES = ['default', 'subtle', 'muted', 'overlay'].map((s) => `colors.surface.${s}`).filter((s) => tokens.has(s));
const surfaceText = [...tokens.keys()].filter((p) =>
  /^colors\.surface\.on-surface\.(?!disabled$|inverse$)[a-z-]+$/.test(p) ||
  /^inputs\.color\.(?!inverse\.)[a-z-]+\.(outlined|text)\.label$/.test(p) ||
  /^inputs\.color\.content\.[a-z-]+$/.test(p));
for (const fg of surfaceText) {
  for (const bg of SURFACES) {
    for (const mode of colorModes) {
      const [f, b] = [resolve(fg, mode), resolve(bg, mode)];
      if (!f || !b) continue;
      const r = ratio(f, b);
      const pair = `${fg} on ${bg} [${mode}]`;
      contrast.push(`${pair}: ${r.toFixed(2)}:1`);
      if (r >= 4.5) continue;
      if (SURFACE_TEXT_EXCEPTIONS.has(pair)) warnings.push(`known exception, contrast below 4.5:1 — ${pair}: ${r.toFixed(2)}:1`);
      else errors.push(`text on a surface must reach 4.5:1 — ${pair}: ${r.toFixed(2)}:1; use a darker (Light) or lighter (Dark) shade`);
    }
  }
}

// ---- rule 8: on-colours follow their background --------------------------------------------
const onColours = checkOnColours(doc);
for (const r of onColours) {
  if (!r.ok) errors.push(`${r.token} [${r.mode}] is {${r.current}}, but {${r.best}} contrasts better with ${r.background} (${r.ratio.toFixed(2)}:1): run pnpm tokens:on-colours --write`);
  else if (r.ratio < 4.5) errors.push(`${r.token} [${r.mode}]: neither white nor neutral/950 reaches 4.5:1 on ${r.background} (best ${r.ratio.toFixed(2)}:1); pick a lighter or darker default shade`);
}

// …and a category label or icon on a group's solid colour must use that group's on-colour, so it
// follows when the colour changes: x/background → colors.<group>.default|lighter|darker means
// x/label and x/content alias colors.<group>.on-<group>.
const SOLID = /^colors\.((?:primary|accent\.\d|semantic\.[a-z]+))\.(default|lighter|darker)$/;
for (const [p, t] of tokens) {
  if (tierOf(p.split('.')[0]) !== 3 || !p.endsWith('.background')) continue;
  const m = refOf(t.$value)?.match(SOLID);
  if (!m) continue;
  const group = m[1];
  const on = `colors.${group}.on-${group.split('.').at(-1).replace(/^(\d)$/, `${group.split('.')[0]}-$1`)}`;
  for (const fgName of ['label', 'content']) {
    const fg = p.replace(/background$/, fgName);
    if (!tokens.has(fg)) continue;
    if (refOf(tokens.get(fg).$value) !== on) errors.push(`${fg} sits on ${p} ({colors.${group}.${m[2]}}), so it must alias {${on}} to follow that colour, not {${refOf(tokens.get(fg).$value)}}`);
  }
}

// ---- report ---------------------------------------------------------------------------------
for (const w of warnings) console.warn(`warning: ${w}`);
if (errors.length) {
  console.error(`Token validation failed with ${errors.length} problem(s):\n${errors.map((e) => `  - ${e}`).join('\n')}`);
  process.exit(1);
}
console.log(`${tokens.size} tokens and ${meta.textStyles?.length ?? 0} text styles follow the taxonomy. ${contrast.length} contrast pairs checked; ${onColours.length / 2 || 0} on-colours follow their background.`);
