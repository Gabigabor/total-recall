// Reads a component's <Name>.docs.md: the plain-language text of its zeroheight page.
//
// The file is Markdown with fixed headings (see docs/component-docs.md):
//   # <Name>                 then the summary paragraph
//   ## Principles            ### one per principle, a paragraph each            (optional)
//   ## What it does          a bullet list                                       (required)
//   ## Anatomy               - <part>: text, parts from the contract's anatomy   (optional)
//   ## Properties            ### <prop>, a summary line, then - <value>: text    (required)
//   ## Icons                 - <icon slot part>: text                             (required with icon slots)
//   ## States                - disabled: text, - interaction: text               (disabled required when the contract has it)
//   ## Guidance              ### free-form sections: paragraphs and bullets       (optional)
//   ## Behavior              ### free-form sections                               (optional)
//   ## Content               ### free-form sections about writing labels          (optional)
//   ## Related               - <ContractName>: when to use it instead             (optional)
//   ## Stories               - example: <story>, - all: <story>                   (optional)
// No dependencies; used by the contract check and scripts/zeroheight/build-page.mjs.

export const SECTIONS = ['Principles', 'What it does', 'Anatomy', 'Properties', 'Icons', 'States', 'Guidance', 'Behavior', 'Content', 'Related', 'Stories'];

export function parseDocs(text) {
  const doc = { title: null, summary: '', sections: {}, order: [], problems: [] };
  let section = null;
  let sub = null;
  const intro = [];
  for (const line of text.split(/\r?\n/)) {
    const h = line.match(/^(#{1,3})\s+(.*)$/);
    if (h) {
      const [, hashes, title] = h;
      if (hashes === '#') { doc.title = title.trim(); continue; }
      if (hashes === '##') {
        section = { name: title.trim(), body: [], subs: [] };
        if (doc.sections[section.name]) doc.problems.push(`"## ${section.name}" appears twice`);
        doc.sections[section.name] = section;
        doc.order.push(section.name);
        sub = null;
        continue;
      }
      if (!section) { doc.problems.push(`"### ${title}" comes before any ## section`); continue; }
      sub = { title: title.trim(), body: [] };
      section.subs.push(sub);
      continue;
    }
    if (sub) sub.body.push(line);
    else if (section) section.body.push(line);
    else if (doc.title) intro.push(line);
  }
  doc.summary = paragraphs(intro.join('\n')).join(' ');
  return doc;
}

// "- key: text" lines of a body, in order.
export function items(lines) {
  const out = [];
  for (const line of lines) {
    const m = line.match(/^-\s+([^:]+?):\s+(.*)$/);
    if (m) out.push({ key: m[1].trim(), text: m[2].trim() });
  }
  return out;
}

// "- text" lines of a body.
export function bullets(lines) {
  return lines.filter((l) => /^-\s+/.test(l)).map((l) => l.replace(/^-\s+/, '').trim());
}

// Paragraphs (runs of non-empty, non-list lines) of a text.
export function paragraphs(text) {
  const out = [];
  let cur = [];
  for (const line of (Array.isArray(text) ? text : text.split('\n'))) {
    if (!line.trim() || /^-\s+/.test(line)) {
      if (cur.length) out.push(cur.join(' ').trim());
      cur = [];
    } else cur.push(line.trim());
  }
  if (cur.length) out.push(cur.join(' ').trim());
  return out;
}

// A free-form body as blocks, in order: { type: 'p', text } or { type: 'ul', items }.
export function blocks(lines) {
  const out = [];
  let para = [];
  let list = null;
  const flushPara = () => { if (para.length) out.push({ type: 'p', text: para.join(' ').trim() }); para = []; };
  const flushList = () => { if (list) out.push({ type: 'ul', items: list }); list = null; };
  for (const line of lines) {
    if (/^-\s+/.test(line)) { flushPara(); (list ??= []).push(line.replace(/^-\s+/, '').trim()); }
    else if (!line.trim()) { flushPara(); flushList(); }
    else { flushList(); para.push(line.trim()); }
  }
  flushPara();
  flushList();
  return out;
}
