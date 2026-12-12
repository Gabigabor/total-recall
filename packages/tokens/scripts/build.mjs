// Builds the token outputs from the source of truth.
//
//   src/total-recall.tokens.json  ->  dist/tokens.css        CSS custom properties (Light + Dark)
//                               dist/text-styles.css   one class per text style
//                               dist/tokens.js/.d.ts   token paths -> var(--tr-…)
//                               zeroheight/total-recall.zeroheight.{light,dark}.tokens.json  the files zeroheight imports (see zeroheight.mjs)
//
// Code is the source of truth: edit the JSON, run this, and the Figma sync plugin later
// writes the same values into Figma. Every CSS name is the token's WEB code syntax, and
// every alias stays an alias (var() pointing at var()).
// No dependencies: `node packages/tokens/scripts/build.mjs`.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildTokenFiles } from './build-core.mjs';
import { buildZeroheightFiles } from './zeroheight.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(root, 'src/total-recall.tokens.json');
const DIST = path.join(root, 'dist');
const ZEROHEIGHT = path.join(root, 'zeroheight');

let result;
let zeroheight;
try {
  const doc = JSON.parse(fs.readFileSync(SRC, 'utf8'));
  result = buildTokenFiles(doc);
  zeroheight = buildZeroheightFiles(doc);
} catch (err) {
  console.error(err.message);
  process.exit(1);
}

fs.mkdirSync(DIST, { recursive: true });
for (const [name, content] of Object.entries(result.files)) fs.writeFileSync(path.join(DIST, name), content);
console.log(`Built ${result.tokenCount} tokens and ${result.textStyleCount} text styles into ${path.relative(process.cwd(), DIST)}/`);

fs.mkdirSync(ZEROHEIGHT, { recursive: true });
for (const [name, content] of Object.entries(zeroheight)) fs.writeFileSync(path.join(ZEROHEIGHT, name), content);
console.log(`Wrote the zeroheight token files into ${path.relative(process.cwd(), ZEROHEIGHT)}/`);
