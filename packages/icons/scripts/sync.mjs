// Copies the SVG of every icon in icons.json from the active set's package into
// sets/<set>/svg/, and removes SVGs nobody uses any more. Run it after changing icons.json.
//
//   pnpm icons:sync                 copy from node_modules/<package>/<iconsDir>
//   pnpm icons:sync --from <dir>    copy from another folder (e.g. a git checkout of the set)
//   pnpm icons:sync --check         change nothing; fail if sets/<set>/svg differs from the package
//
// The copies are committed, so `pnpm check` and Storybook never need the package itself.
// No dependencies.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const check = args.includes('--check');
const fromArg = args.includes('--from') ? args[args.indexOf('--from') + 1] : undefined;

const mapping = JSON.parse(fs.readFileSync(path.join(root, 'icons.json'), 'utf8'));
const setDir = path.join(root, 'sets', mapping.set);
const set = JSON.parse(fs.readFileSync(path.join(setDir, 'set.json'), 'utf8'));
const pkgDir = path.join(root, 'node_modules', set.package);
const sourceDir = fromArg ? path.resolve(fromArg) : path.join(pkgDir, set.iconsDir);

if (!fs.existsSync(sourceDir)) {
  console.error(`No icons at ${sourceDir}. Run pnpm install (it installs ${set.package}), or pass --from <folder>.`);
  process.exit(1);
}
if (!fromArg) {
  const installed = JSON.parse(fs.readFileSync(path.join(pkgDir, 'package.json'), 'utf8')).version;
  if (installed !== set.version) {
    console.error(`${set.package} ${installed} is installed, but sets/${mapping.set}/set.json says ${set.version}. Pin the same version in packages/icons/package.json and set.json.`);
    process.exit(1);
  }
}

// Sets keep icons in category folders; index them by file name.
const index = new Map();
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.svg')) index.set(e.name.slice(0, -4), p);
  }
};
walk(sourceDir);

const svgDir = path.join(setDir, 'svg');
fs.mkdirSync(svgDir, { recursive: true });
const wanted = new Set(Object.values(mapping.icons).map((i) => i.source));
const problems = [];
let changed = 0;

for (const source of wanted) {
  const from = index.get(source);
  if (!from) { problems.push(`${set.name} has no icon "${source}"`); continue; }
  const to = path.join(svgDir, `${source}.svg`);
  const svg = fs.readFileSync(from, 'utf8').trim() + '\n';
  if (fs.existsSync(to) && fs.readFileSync(to, 'utf8') === svg) continue;
  changed++;
  if (check) problems.push(`sets/${mapping.set}/svg/${source}.svg differs from ${set.package}`);
  else fs.writeFileSync(to, svg);
}
for (const file of fs.readdirSync(svgDir)) {
  if (wanted.has(file.replace(/\.svg$/, ''))) continue;
  changed++;
  if (check) problems.push(`sets/${mapping.set}/svg/${file} is not used by icons.json`);
  else fs.rmSync(path.join(svgDir, file));
}

if (problems.length) {
  console.error(`Icon sync ${check ? 'check ' : ''}failed:\n${problems.map((p) => `  - ${p}`).join('\n')}${check ? '\nRun pnpm icons:sync and commit sets/.' : ''}`);
  process.exit(1);
}
console.log(check ? `sets/${mapping.set}/svg matches ${set.package} ${set.version} (${wanted.size} icons).` : `${wanted.size} icons from ${set.name}: ${changed} file(s) changed in sets/${mapping.set}/svg.`);
