// Builds a zeroheight site page (Introduction…) from its Markdown source in docs/zeroheight/.
//
//   node scripts/zeroheight/build-site-page.mjs <slug> [--preview]
//
// docs/zeroheight/<slug>.md -> scripts/zeroheight/out/<slug>.xml (git-ignored), editor XML for the
// page config.json → sitePages[<slug>]. The ds-sync-zeroheight skill writes it to zeroheight.
//
// The Markdown is a small subset: "# Title" (the page's name, not written), the first paragraph
// (the page introduction; a page that starts with an image instead has none, so the image is on top), "## " and "### " headings, paragraphs, "- " bullets, **bold**, `code`,
// [links](https://…) and images "![alt](repo/path.svg)" (small, left-aligned; "![alt](repo/path.svg){full}"
// spans the content column, for swatches and diagrams). An image is uploaded to zeroheight once:
// config.json → assets[<repo path>] holds its upload path and the file's sha256, and the build
// fails when the file has changed since, so it is uploaded again instead of going stale.
//
// More blocks:
// - "{design Colors / Primary}" on its own line: a frame of the Total Recall Docs Figma file (built
//   by scripts/figma-docs/, e.g. colors.mjs), by its zeroheight design id from
//   out/<slug>.designs.json (git-ignored, written from the Zeroheight MCP get-designs), like the
//   images of a component page.
// - "{tokens colors.primary}" on its own line: a live token table (zeroheight's token set, the
//   Light theme) with the tokens directly under that path, in the order of the token file, or that
//   one token when the path names a token. Paths are checked against
//   packages/tokens/zeroheight/total-recall.zeroheight.light.tokens.json. Translucent colours are left
//   out (zeroheight draws them solid, docs/component-docs.md principle 12): describe them in words.
// - "{text-styles Headline: Account settings}" on its own line: the role's Large, Medium and Small
//   text styles of the Total Recall Figma library (built from the token file by scripts/figma/build.mjs
//   --text-styles), drawn live by zeroheight with the sample text after the colon. Their design ids
//   are in out/<slug>.designs.json under the style names ("Headline/Large"), from get-designs on the
//   Total Recall library (kind text_style).
// - "{icons Navigation}" on its own line: the icons of that group of packages/icons/icons.json, as the
//   Total Recall library's icon components (built by scripts/figma/build.mjs --icons; their design ids
//   in out/<slug>.designs.json under "Icon/<name>", from get-designs on the Total Recall library), each
//   shown with its name.
// - "{layout breakpoints}" / "{layout spacing}" on its own line: a table read from the token file. Breakpoints:
//   each screen width with the layout grid's columns, gutter and page margin. Spacing: the gap scale of
//   Stack and Grid. Plain values only, no token names.
// - "{tiles}" on its own line, then a bullet list of "[Title](https://…): description": shortcut
//   tiles, three to a row. A link off the zeroheight site opens in a new tab.
// - "{status-table}" on its own line, then a bullet list of "[Name](https://total-recall.zeroheight.com/…/p/<uid>)":
//   zeroheight's live status table of those pages.
// - "{component-status}" on its own line, then a bullet list of "[Component](https://total-recall.zeroheight.com/…)":
//   a table of those components and their status, read from each <Name>.contract.json (its name
//   without spaces), with what the status means (status.mjs). zeroheight's own page statuses aren't used:
//   the status lives in the contract.
// - "{latest-release}" on its own line: the newest "## " section of docs/zeroheight/release-notes.md
//   (the top one), its heading one level down. The Release notes page is built from that file too.
// - "{tab Overview}" on its own line: everything after it, up to the next {tab …}, is one page tab.
//   Once a page has a tab, every block after the introduction must be in one.
// - A bullet list whose every item starts with "Do:", "Don't:" or "Caution:": a do's and don'ts block.
//   An item ending in "{design <frame>}" shows that Docs frame as its image.
// No dependencies.

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { STATUS } from './status.mjs';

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

// The zeroheight token set (config.json → tokenSetId) is imported from the Light token file.
const tokenFile = JSON.parse(fs.readFileSync(path.join(repo, 'packages/tokens/zeroheight/total-recall.zeroheight.light.tokens.json'), 'utf8'));
const tokenAt = (dotted) => dotted.split('.').reduce((n, k) => (n && typeof n === 'object' ? n[k] : undefined), tokenFile);
const resolve = (value, seen = 0) => {
  const m = typeof value === 'string' && /^\{(.+)\}$/.exec(value);
  if (!m || seen > 10) return value;
  return resolve(tokenAt(m[1])?.$value, seen + 1);
};
const translucent = (token) => token.$type === 'color' && /^#[0-9a-f]{6}(?!ff)[0-9a-f]{2}$/i.test(String(resolve(token.$value)));
const skipped = [];
const designsPath = path.join(here, 'out', `${slug}.designs.json`);
const designs = fs.existsSync(designsPath) ? JSON.parse(fs.readFileSync(designsPath, 'utf8')) : {};
const designBlock = (frame) => {
  const d = designs[frame];
  if (!d?.version_id) return problems.push(`{design ${frame}}: no design id in out/${slug}.designs.json (build the frame, sync the Docs library in zeroheight, then get-designs)`), '';
  return `<design-uploads preview-percent="11"><design version-id="${d.version_id}"/></design-uploads>`;
};

const SIZES = ['Large', 'Medium', 'Small'];
const textStylesBlock = (role, sample) => {
  const names = SIZES.map((size) => `${role}/${size}`);
  if (!tokenFile.typography?.[role.toLowerCase()]) return problems.push(`{text-styles ${role}}: no ${role} text styles in the token file`), '';
  const missing = names.filter((n) => !designs[n]?.version_id);
  if (missing.length) return problems.push(`{text-styles ${role}}: no design id for ${missing.join(', ')} in out/${slug}.designs.json (build the text styles with scripts/figma/build.mjs --text-styles, publish the library, sync it in zeroheight, then get-designs)`), '';
  return `<design-uploads preview-percent="11">${names.map((n) => `<design version-id="${designs[n].version_id}"${sample ? ` example-text="${esc(sample)}"` : ''}/>`).join('')}</design-uploads>`;
};

const iconsDoc = JSON.parse(fs.readFileSync(path.join(repo, 'packages/icons/icons.json'), 'utf8'));
const iconsBlock = (group) => {
  const names = Object.entries(iconsDoc.icons).filter(([, d]) => d.group === group).map(([n]) => n);
  if (!names.length) return problems.push(`{icons ${group}}: no icons in that group of icons.json (groups: ${[...new Set(Object.values(iconsDoc.icons).map((d) => d.group))].join(', ')})`), '';
  const missing = names.filter((n) => !designs[`Icon/${n}`]?.version_id);
  if (missing.length) return problems.push(`{icons ${group}}: no design id for ${missing.map((n) => `Icon/${n}`).join(', ')} in out/${slug}.designs.json (build them with scripts/figma/build.mjs --icons, publish the library, sync it in zeroheight, then get-designs)`), '';
  return `<design-uploads item-layout="row" component-alignment="left" preview-percent="2">${names.map((n) => `<design version-id="${designs[`Icon/${n}`].version_id}" display-name="${esc(n)}"/>`).join('')}</design-uploads>`;
};

const px = (v) => String(resolve(v)).replace(/px$/, ' px');
const table = (head, rows) => `<table show-header="true" border-style="rows"><tr>${head.map((h) => `<td><p>${esc(h)}</p></td>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c, i) => `<td><p>${i ? esc(c) : `<strong>${esc(c)}</strong>`}</p></td>`).join('')}</tr>`).join('')}</table>`;
const layoutBlock = (what) => {
  const grid = tokenAt('layout.size');
  if (!grid) return problems.push('{layout}: no layout.size in the token file'), '';
  if (what === 'breakpoints') {
    const bp = tokenAt('sizes.breakpoint');
    const steps = [['base', 'Smallest screens', '0 px'], ...Object.keys(bp).filter((k) => !k.startsWith('$')).map((k) => [k, k, px(bp[k].$value)])];
    return table(['Screen', 'From', 'Columns', 'Gutter', 'Page margin'], steps.map(([k, label, from]) => {
      const g = grid[k];
      if (!g) return problems.push(`{layout breakpoints}: no layout grid for ${k}`), [];
      return [label, from, String(resolve(g.columns.$value)), px(g.gutter.$value), px(g.margin.$value)];
    }));
  }
  if (what === 'spacing') {
    const gap = grid.gap;
    return table(['Gap', 'Size'], Object.keys(gap).filter((k) => !k.startsWith('$')).map((k) => [k, px(gap[k].$value)]));
  }
  return problems.push(`{layout ${what}}: use breakpoints or spacing`), '';
};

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
const image = (alt, file, full) => {
  const asset = config.assets?.[file];
  const abs = path.join(repo, file);
  if (!fs.existsSync(abs)) return problems.push(`image ${file} doesn't exist`), '';
  const sha256 = crypto.createHash('sha256').update(fs.readFileSync(abs)).digest('hex');
  if (!asset) return problems.push(`image ${file} isn't uploaded: upload it (upload-asset) and add { path, sha256: "${sha256}" } to config.json → assets`), '';
  if (asset.sha256 !== sha256) return problems.push(`image ${file} changed since it was uploaded: upload it again and update config.json → assets (sha256 "${sha256}")`), '';
  if (full) return `<img src="${esc(asset.path)}" alt="${esc(alt)}" preview-percent="11" lightbox-enabled="false"/>`;
  return `<img src="${esc(asset.path)}" alt="${esc(alt)}" alignment="left" preview-percent="4" lightbox-enabled="false"/>`;
};

const tokenTable = (dotted) => {
  const node = tokenAt(dotted);
  if (!node || typeof node !== 'object') return problems.push(`{tokens ${dotted}}: no such token or group in the zeroheight token file`), '';
  const rows = '$value' in node ? [[dotted, node]] : Object.entries(node).filter(([k, v]) => !k.startsWith('$') && v && typeof v === 'object' && '$value' in v).map(([k, v]) => [`${dotted}.${k}`, v]);
  const shown = rows.filter(([p, t]) => (translucent(t) ? (skipped.push(p), false) : true));
  if (!shown.length) return problems.push(`{tokens ${dotted}}: no tokens to show (only groups, or only translucent colours)`), '';
  return `<tokens-management-v2 show-resolved-alias-values="true"><column name="Light"/>${shown.map(([p]) => `<token path="${esc(p)}" token-set-id="${config.tokenSetId}"/>`).join('')}</tokens-management-v2>`;
};
const RULE = /^(Do|Don’t|Don't|Caution):\s*(.+)$/;
const ruleType = { Do: 'do', 'Don’t': 'dont', "Don't": 'dont', Caution: 'caution' };

// Group lines into blocks: headings, images, bullet lists and paragraphs (blank lines separate).
const parse = (lines) => {
const blocks = [];
let para = [];
let list = null;
let title = null;
const flush = () => {
  if (para.length) blocks.push({ type: 'p', text: para.join(' ') });
  if (list) blocks.push({ type: 'ul', items: list });
  para = [];
  list = null;
};
for (const line of lines) {
  const t = line.trim();
  let m;
  if (!t) flush();
  else if ((m = /^# (.+)$/.exec(t))) (flush(), (title = m[1]));
  else if ((m = /^(#{2,3}) (.+)$/.exec(t))) (flush(), blocks.push({ type: 'h', level: m[1].length, text: m[2] }));
  else if ((m = /^!\[([^\]]*)\]\(([^)\s]+)\)(\{full\})?$/.exec(t))) (flush(), blocks.push({ type: 'img', alt: m[1], file: m[2], full: !!m[3] }));
  else if ((m = /^\{tokens ([a-z0-9.-]+)\}$/.exec(t))) (flush(), blocks.push({ type: 'tokens', path: m[1] }));
  else if ((m = /^\{design (.+)\}$/.exec(t))) (flush(), blocks.push({ type: 'design', frame: m[1] }));
  else if ((m = /^\{text-styles ([A-Za-z]+)(?::\s*(.+))?\}$/.exec(t))) (flush(), blocks.push({ type: 'text-styles', role: m[1], sample: m[2] ?? '' }));
  else if ((m = /^\{tab (.+)\}$/.exec(t))) (flush(), blocks.push({ type: 'tab', name: m[1] }));
  else if ((m = /^\{layout (\w+)\}$/.exec(t))) (flush(), blocks.push({ type: 'layout', what: m[1] }));
  else if ((m = /^\{icons (.+)\}$/.exec(t))) (flush(), blocks.push({ type: 'icons', group: m[1] }));
  else if ((m = /^\{(tiles|status-table|component-status|latest-release)\}$/.exec(t))) (flush(), blocks.push({ type: m[1] }));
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
// "{tiles}" and "{status-table}" take the bullet list after them.
for (let i = blocks.length - 1; i >= 0; i--)
  if (['tiles', 'status-table', 'component-status'].includes(blocks[i].type)) {
    if (blocks[i + 1]?.type !== 'ul') problems.push(`{${blocks[i].type}} needs a bullet list right after it`);
    else blocks[i].items = blocks.splice(i + 1, 1)[0].items;
  }
return { blocks, title };
};
const { blocks, title } = parse(lines);
if (!title) problems.push('no "# Title" line');
const hasIntro = blocks[0]?.type === 'p';
// zeroheight's page introduction takes bold and italics only: no links or code.
if (hasIntro && /\[[^\]]+\]\(|`/.test(blocks[0].text)) problems.push('the introduction (first paragraph) can’t hold a link or code: move it to the next paragraph');
if (!hasIntro && blocks[0]?.type !== 'img') problems.push('the first block after the title must be a paragraph (the page introduction) or an image (a page without one)');

const ZH = 'https://total-recall.zeroheight.com/';
const LINK = /^\[([^\]]+)\]\((https?:[^)\s]+)\)(?::\s*(.+))?$/;
const tiles = (items) => `<shortcut-tiles shortcut-columns="3">${items.map((i) => {
  const m = LINK.exec(i);
  if (!m) return problems.push(`{tiles}: "${i}" isn't "[Title](https://…): description"`), '';
  return `<tile title="${esc(m[1])}"${m[3] ? ` description="${esc(m[3])}"` : ''} link="${esc(m[2])}"${m[2].startsWith(ZH) ? '' : ' open-in-new-tab="true"'}/>`;
}).join('')}</shortcut-tiles>`;
const statusTable = (items) => {
  const uids = items.map((i) => {
    const m = LINK.exec(i);
    const uid = m && m[2].startsWith(ZH) && /\/p\/([0-9a-f]+)(?:[-/?#]|$)/.exec(m[2])?.[1];
    if (!uid) problems.push(`{status-table}: "${i}" isn't "[Name](${ZH}…/p/<uid>)"`);
    return uid;
  });
  return `<status-table selected-pages="${uids.filter(Boolean).join(',')}"/>`;
};
const contractFile = (name, dir = path.join(repo, 'packages/react/src')) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) { const hit = contractFile(name, f); if (hit) return hit; }
    else if (e.name === `${name}.contract.json`) return f;
  }
  return null;
};
const componentStatus = (items) => {
  const rows = items.map((i) => {
    const m = LINK.exec(i);
    if (!m) return problems.push(`{component-status}: "${i}" isn't "[Component](https://…)"`), '';
    const f = contractFile(m[1].replace(/\s+/g, ''));
    if (!f) return problems.push(`{component-status}: no ${m[1].replace(/\s+/g, '')}.contract.json for "${m[1]}"`), '';
    const status = JSON.parse(fs.readFileSync(f, 'utf8')).status;
    if (!STATUS[status]) return problems.push(`{component-status}: ${m[1]} has status "${status}", which status.mjs doesn't explain`), '';
    const [label, ...rest] = STATUS[status].split('. ');
    return `<tr><td><p>${md(`[${m[1]}](${m[2]})`)}</p></td><td><p><strong>${esc(label)}</strong></p></td><td><p>${esc(rest.join('. '))}</p></td></tr>`;
  });
  return `<table show-header="true" border-style="rows"><tr><td><p>Component</p></td><td><p>Status</p></td><td><p>What it means</p></td></tr>${rows.join('')}</table>`;
};
const latestRelease = () => {
  const file = path.join(repo, 'docs/zeroheight/release-notes.md');
  if (!fs.existsSync(file)) return problems.push('{latest-release}: no docs/zeroheight/release-notes.md'), '';
  const notes = parse(fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n').split('\n')).blocks;
  const start = notes.findIndex((b) => b.type === 'h' && b.level === 2);
  if (start < 0) return problems.push('{latest-release}: docs/zeroheight/release-notes.md has no "## " release yet'), '';
  const end = notes.findIndex((b, i) => i > start && b.type === 'h' && b.level === 2);
  return notes.slice(start, end < 0 ? undefined : end).map((b) => render(b.type === 'h' ? { ...b, level: b.level + 1 } : b)).join('');
};

const render = (b) => {
  if (b.type === 'tab') return { tab: b.name };
  if (b.type === 'h') return `<heading level="${b.level}">${esc(b.text)}</heading>`;
  if (b.type === 'img') return image(b.alt, b.file, b.full);
  if (b.type === 'tokens') return tokenTable(b.path);
  if (b.type === 'design') return designBlock(b.frame);
  if (b.type === 'text-styles') return textStylesBlock(b.role, b.sample);
  if (b.type === 'icons') return iconsBlock(b.group);
  if (b.type === 'layout') return layoutBlock(b.what);
  if (b.type === 'tiles') return tiles(b.items);
  if (b.type === 'status-table') return statusTable(b.items);
  if (b.type === 'component-status') return componentStatus(b.items);
  if (b.type === 'latest-release') return latestRelease();
  if (b.type === 'ul' && b.items.every((i) => RULE.test(i)))
    return `<rules>${b.items.map((i) => {
      const [, type, rest] = RULE.exec(i);
      const m = /^(.*?)\s*\{design (.+)\}$/.exec(rest);
      const text = m ? m[1] : rest;
      let item = '';
      if (m) {
        const d = designs[m[2]];
        if (d?.item_id) item = ` item-id="${d.item_id}"`;
        else problems.push(`{design ${m[2]}}: no design id in out/${slug}.designs.json (build the frame, sync the Docs library in zeroheight, then get-designs)`);
      }
      return `<rule type="${ruleType[type]}"${item}>${md(text)}</rule>`;
    }).join('')}</rules>`;
  if (b.type === 'ul') return `<ul>${b.items.map((i) => `<li>${md(i)}</li>`).join('')}</ul>`;
  return `<p>${md(b.text)}</p>`;
};
const body = blocks.slice(hasIntro ? 1 : 0).map(render);
if (problems.length) fail(`docs/zeroheight/${slug}.md:\n  - ${problems.join('\n  - ')}`);

// Group the blocks into tabs when the page has any.
let content = '';
if (body.some((b) => b?.tab)) {
  if (!body[0]?.tab) problems.push('the page has tabs, so the first block after the introduction must be a {tab …} line');
  let open = false;
  for (const b of body) {
    if (b?.tab) { content += `${open ? '</doc-tab>' : ''}<doc-tab name="${esc(b.tab)}">`; open = true; }
    else content += b;
  }
  if (open) content += '</doc-tab>';
} else content = body.join('');
if (problems.length) fail(`docs/zeroheight/${slug}.md:\n  - ${problems.join('\n  - ')}`);
// The cover page has its own shortcut tiles, always above its content. Total Recall’s tiles are a {tiles} block
// in the content instead, so the cover’s own stay empty.
const coverTiles = slug === 'cover' ? '<zh-cover-tiles/>' : '';
const xml = `<zh-doc>${hasIntro ? `<zh-intro><p>${md(blocks[0].text)}</p></zh-intro>` : ''}${coverTiles}${content}</zh-doc>\n`;
const outDir = path.join(here, 'out');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, `${slug}.xml`), xml);
if (skipped.length) console.log(`Left out of token tables (translucent, zeroheight draws them solid): ${skipped.join(', ')}`);
console.log(`Wrote scripts/zeroheight/out/${slug}.xml ("${title}", page ${config.sitePages[slug]}, ${blocks.length} blocks${preview ? ', preview' : `, from ${git('rev-parse', '--short', 'HEAD')}`})`);
