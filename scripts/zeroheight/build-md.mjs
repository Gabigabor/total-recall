#!/usr/bin/env node
// TEMPORARY, until 2027-01-01 (while the zeroheight MCP isn't used): builds a component's zeroheight
// page as Markdown, to paste into zeroheight's "Build with AI" by hand. After that date, delete this
// file and the "Manual mode" section of .claude/skills/ds-sync-zeroheight/SKILL.md, and go back to
// build-page.mjs + the MCP (create-page / edit-page).
//
//   node scripts/zeroheight/build-md.mjs <Name> [--preview]   ->  scripts/zeroheight/out/<Name>.zeroheight.md
//
// It runs build-page.mjs, so the page has exactly the same content, and turns its XML into Markdown.
// Build with AI can't fill Design, Storybook or Tokens blocks, the page intro or table settings: those
// become marker lines (DESIGN:, STORYBOOK:, TOKENS, PAGE INTRO, TABLE SETTINGS:) that say what to pick
// by hand. The images are the Total Recall Docs frames: out/<Name>.frames.json maps each frame name
// to its node id in the Docs file, as the scripts/figma-docs/out/<Name>.js run returns it
// ({ "page": "90:2", "frames": { "<Name> / Anatomy": "90:222", ... } }, or just the frames).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const here = path.dirname(fileURLToPath(import.meta.url));
const STORYBOOK = 'https://gabigabor.github.io/total-recall/';
const DOCS_FILE = JSON.parse(fs.readFileSync(path.join(here, '../figma-docs/library.json'), 'utf8')).docsFileKey;
const name = process.argv[2];
if (!name) { console.error('Usage: node scripts/zeroheight/build-md.mjs <Name> [--preview]'); process.exit(1); }
const outDir = path.join(here, 'out');
fs.mkdirSync(outDir, { recursive: true });
const framesPath = path.join(outDir, `${name}.frames.json`);
if (!fs.existsSync(framesPath)) console.warn(`build-md: no ${path.relative(process.cwd(), framesPath)}, so no DESIGN: lines. Write it from the Docs frames' node ids.`);
const raw = fs.existsSync(framesPath) ? JSON.parse(fs.readFileSync(framesPath, 'utf8')) : {};
const frames = raw.frames ?? raw;

// Marker "design ids": build-page.mjs writes them where an image goes, and they become DESIGN: lines.
const markerPath = path.join(outDir, `${name}.frames-designs.json`);
fs.writeFileSync(markerPath, JSON.stringify(Object.fromEntries(Object.keys(frames).map((f) => [f, { version_id: `FRAME::${f}`, item_id: `FRAME::${f}` }])), null, 1));
const xmlPath = path.join(outDir, `${name}.manual.xml`);
execFileSync(process.execPath, [path.join(here, 'build-page.mjs'), name, `--designs=${markerPath}`, `--xml=${xmlPath}`, ...process.argv.slice(3)], { stdio: 'inherit' });
const xml = fs.readFileSync(xmlPath, 'utf8');
const frameLink = (frame) => (frames[frame] ? ` (https://www.figma.com/design/${DOCS_FILE}/Total-Recall-Docs?node-id=${frames[frame].replace(':', '-')})` : '');
// ---- a tiny XML parser (the builder writes well-formed XML) -----------------------------------
function parse(s) {
  const root = { tag: '#root', attrs: {}, children: [] };
  const stack = [root];
  const re = /<!\[CDATA\[([\s\S]*?)\]\]>|<\/([\w-]+)>|<([\w-]+)((?:\s+[\w-]+="[^"]*")*)\s*(\/?)>|([^<]+)/g;
  let m;
  while ((m = re.exec(s))) {
    const top = stack.at(-1);
    if (m[1] !== undefined) top.children.push({ text: m[1], raw: true });
    else if (m[2]) stack.pop();
    else if (m[3]) {
      const attrs = Object.fromEntries([...m[4].matchAll(/([\w-]+)="([^"]*)"/g)].map((a) => [a[1], unesc(a[2])]));
      const node = { tag: m[3], attrs, children: [] };
      top.children.push(node);
      if (!m[5]) stack.push(node);
    } else top.children.push({ text: unesc(m[6]) });
  }
  return root;
}
function unesc(s) { return s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&'); }

// ---- inline -----------------------------------------------------------------------------------
const inline = (n) => n.children.map((c) => {
  if (c.text !== undefined) return c.text;
  if (c.tag === 'code') return '`' + inline(c) + '`';
  if (c.tag === 'strong') return '**' + inline(c) + '**';
  if (c.tag === 'a') return `[${inline(c)}](${c.attrs.href})`;
  if (c.tag === 'p') return inline(c);
  return inline(c);
}).join('');
const cellText = (td) => td.children.map((c) => (c.tag === 'ul' ? c.children.map((li) => inline(li)).join('; ') : inline(c))).join(' ').replace(/\|/g, '\\|');

// ---- blocks -----------------------------------------------------------------------------------
const out = [];
const push = (...l) => out.push(...l, '');
function block(n) {
  switch (n.tag) {
    case 'heading': return push(`${'#'.repeat(Number(n.attrs.level) + 1)} ${inline(n)}`);
    case 'p': return push(inline(n));
    case 'ul': return push(n.children.map((li) => `- ${inline(li)}`).join('\n'));
    case 'callout': return push(`CALLOUT: ${n.children.map(inline).join(' ')}`);
    case 'table': {
      const rows = n.children.filter((r) => r.tag === 'tr').map((r) => r.children.filter((d) => d.tag === 'td').map(cellText));
      const [head, ...body] = rows;
      const opts = [n.attrs['full-width'] === 'true' ? 'full width table' : 'normal width table', n.attrs['show-header'] === 'true' ? 'show header row' : 'no header row', 'display borders'];
      push(`TABLE SETTINGS: ${opts.join('; ')}`);
      return push([`| ${head.join(' | ')} |`, `| ${head.map(() => '---').join(' | ')} |`, ...body.map((r) => `| ${r.join(' | ')} |`)].join('\n'));
    }
    case 'design-uploads':
      for (const d of n.children.filter((c) => c.tag === 'design')) {
        const frame = d.attrs['version-id'].replace(/^FRAME::/, '');
        push(`DESIGN: ${frame}${frameLink(frame)}`);
      }
      return;
    case 'storybook': {
      const a = n.attrs;
      const kind = a['is-code-enabled'] === 'false' ? 'preview only, no code, no controls' : 'with code and controls';
      return push(`STORYBOOK: ${a['story-title']} › ${a['story-name']} (story id ${a['story-id']}; ${kind}; height ${a['preview-height'] ?? 'auto'}) ${STORYBOOK}?path=/story/${a['story-id']}`);
    }
    case 'livecode': {
      const file = n.children.find((c) => c.tag === 'code-file');
      return push('```jsx\n' + file.children.map((c) => c.text).join('').trim() + '\n```');
    }
    case 'tokens-management-v2': {
      const paths = n.children.filter((c) => c.tag === 'token').map((t) => t.attrs.path);
      return push(`TOKENS (Light, resolved values): ${paths.join(', ')}`);
    }
    case 'tabs':
      for (const t of n.children.filter((c) => c.tag === 'tab')) { push(`TOKENS TAB: ${t.attrs.name}`); t.children.forEach(block); }
      return;
    case 'rules': {
      const lines = n.children.filter((c) => c.tag === 'rule').map((r) => {
        const label = r.attrs.type === 'do' ? 'Do' : 'Don’t';
        const frame = r.attrs['item-id']?.replace(/^FRAME::/, '');
        return `- ${label}: ${inline(r)} — ${frame ? `image: ${frame}${frameLink(frame)}` : 'no image'}`;
      });
      return push(lines.join('\n'));
    }
    default: n.children?.forEach(block);
  }
}

const doc = parse(xml).children.find((c) => c.tag === 'zh-doc');
const intro = doc.children.find((c) => c.tag === 'zh-intro');
const tabs = doc.children.filter((c) => c.tag === 'doc-tab');
push(
  'Build this component page. Put the text under "PAGE INTRO" into the page\'s intro (the description shown under the page title), word for word. Then build the page exactly from the content below. Create one page tab for each "## TAB:" heading, in this order. Use the headings, paragraphs, bullets, tables and code blocks as written; don\'t add, shorten or rewrite text. Turn each "CALLOUT:" line into a Callout block. Leave an empty placeholder block, at exactly that spot, for each line that starts with "DESIGN:" (Design block), "STORYBOOK:" (Storybook block) or "TOKENS" (Tokens block): they are filled by hand afterwards with what the line names. Before each table there is a "TABLE SETTINGS:" line: apply those settings to the table that follows (full width, header row, borders) and don\'t show the line itself. Turn each ```jsx block into a code block (JSX). Under "Do’s and don’ts", create one Rules block with each Do and Don’t as its own rule, in this order, with the text as written.',
);
push('# PAGE INTRO', intro.children.map(inline).join(' '));
for (const t of tabs) {
  push('---', `## TAB: ${t.attrs.name}`);
  t.children.forEach(block);
}
const md = (out.join('\n').replace(/\n{3,}/g, '\n\n'));
const mdPath = path.join(outDir, `${name}.zeroheight.md`);
fs.writeFileSync(mdPath, md);
fs.rmSync(markerPath);
fs.rmSync(xmlPath);
const unused = Object.keys(frames).filter((f) => !md.includes(f));
console.log(`Wrote ${path.relative(process.cwd(), mdPath)} (${md.length} chars). Paste it into Build with AI on an empty page.`);
if (unused.length) console.warn(`Frames not on the page: ${unused.join(', ')}`);
