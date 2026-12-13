// Builds a zeroheight site page (Introduction…) from its Markdown source in docs/zeroheight/.
//
//   node scripts/zeroheight/build-site-page.mjs <slug> [--preview]
//
// docs/zeroheight/<slug>.md -> scripts/zeroheight/out/<slug>.xml (git-ignored), editor XML for the
// page config.json → sitePages[<slug>]. The ds-sync-zeroheight skill writes it to zeroheight.
//
// The Markdown is a small subset: "# Title" (the page's name, not written), the first paragraph
// (the page introduction), "## " and "### " headings, paragraphs, "- " bullets, **bold**, `code`,
// [links](https://…) and images "![alt](repo/path.svg)". An image is uploaded to zeroheight once:
// config.json → assets[<repo path>] holds its upload path and the file's sha256, and the build
// fails when the file has changed since, so it is uploaded again instead of going stale.
// No dependencies.

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const here = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(here, '../..');
const fail = (msg) => {
  console.error(`build-site-page: ${msg}`);
  process.exit(1);
};

const slug = process.argv[2];
if (!slug) fail('Usage: node scripts/zeroheight/build-site-page.mjs <slug> [--preview]');
// Published from main only (docs/component-docs.md, principle 2); --preview builds from a branch.
const preview = process.argv.includes('--preview');
const git = (...args) => execFileSync('git', args, { cwd: repo, encoding: 'utf8' }).trim();
const branch = git('branch', '--show-current');
if (!preview && branch !== 'main') fail(`on branch "${branch}": pages are published from main only. Check out main (git pull), or pass --preview for a look`);
if (!preview && git('status', '--porcelain', '--untracked-files=no')) fail('main has uncommitted changes: publish only what is committed');

const config = JSON.parse(fs.readFileSync(path.join(here, 'config.json'), 'utf8'));
if (!config.sitePages?.[slug]) fail(`no page for "${slug}" in config.json → sitePages (create the page first, then add its id)`);
const srcPath = path.join(repo, 'docs/zeroheight', `${slug}.md`);
if (!fs.existsSync(srcPath)) fail(`no docs/zeroheight/${slug}.md`);
const lines = fs.readFileSync(srcPath, 'utf8').replace(/\r\n/g, '\n').split('\n');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const md = (s) =>
  String(s)
    .split('`')
    .map((part, i) => {
      if (i % 2) return `<code>${esc(part)}</code>`;
      return esc(part)
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, (_, text, url) => `<a href="${url}"${url.startsWith('https://total-recall.zeroheight.com/') ? '' : ' target="_blank"'}>${text}</a>`);
    })
    .join('');

const problems = [];
const image = (alt, file) => {
  const asset = config.assets?.[file];
  const abs = path.join(repo, file);
  if (!fs.existsSync(abs)) return problems.push(`image ${file} doesn't exist`), '';
  const sha256 = crypto.createHash('sha256').update(fs.readFileSync(abs)).digest('hex');
  if (!asset) return problems.push(`image ${file} isn't uploaded: upload it (upload-asset) and add { path, sha256: "${sha256}" } to config.json → assets`), '';
  if (asset.sha256 !== sha256) return problems.push(`image ${file} changed since it was uploaded: upload it again and update config.json → assets (sha256 "${sha256}")`), '';
  return `<img src="${esc(asset.path)}" alt="${esc(alt)}" alignment="left" preview-percent="4" lightbox-enabled="false"/>`;
};

// Group lines into blocks: headings, images, bullet lists and paragraphs (blank lines separate).
const blocks = [];
let para = [];
let list = null;
const flush = () => {
  if (para.length) blocks.push({ type: 'p', text: para.join(' ') });
  if (list) blocks.push({ type: 'ul', items: list });
  para = [];
  list = null;
};
let title = null;
for (const line of lines) {
  const t = line.trim();
  let m;
  if (!t) flush();
  else if ((m = /^# (.+)$/.exec(t))) (flush(), (title = m[1]));
  else if ((m = /^(#{2,3}) (.+)$/.exec(t))) (flush(), blocks.push({ type: 'h', level: m[1].length, text: m[2] }));
  else if ((m = /^!\[([^\]]*)\]\(([^)\s]+)\)$/.exec(t))) (flush(), blocks.push({ type: 'img', alt: m[1], file: m[2] }));
  else if ((m = /^- (.+)$/.exec(t))) {
    if (para.length) flush();
    (list ??= []).push(m[1]);
  } else if (list && /^\s+/.test(line)) list[list.length - 1] += ` ${t}`;
  else {
    if (list) flush();
    para.push(t);
  }
}
flush();
if (!title) problems.push('no "# Title" line');
const introIndex = blocks.findIndex((b) => b.type === 'p');
if (introIndex !== 0) problems.push('the first block after the title must be a paragraph: the page introduction');

const body = blocks.slice(1).map((b) => {
  if (b.type === 'h') return `<heading level="${b.level}">${esc(b.text)}</heading>`;
  if (b.type === 'img') return image(b.alt, b.file);
  if (b.type === 'ul') return `<ul>${b.items.map((i) => `<li>${md(i)}</li>`).join('')}</ul>`;
  return `<p>${md(b.text)}</p>`;
});
if (problems.length) fail(`docs/zeroheight/${slug}.md:\n  - ${problems.join('\n  - ')}`);

const xml = `<zh-doc><zh-intro><p>${md(blocks[0].text)}</p></zh-intro>${body.join('')}</zh-doc>\n`;
const outDir = path.join(here, 'out');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, `${slug}.xml`), xml);
console.log(`Wrote scripts/zeroheight/out/${slug}.xml ("${title}", page ${config.sitePages[slug]}, ${blocks.length} blocks${preview ? ', preview' : `, from ${git('rev-parse', '--short', 'HEAD')}`})`);
