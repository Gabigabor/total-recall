// Column widths of a zeroheight table, in px. Without them zeroheight's editor saves its own the first
// time the page is opened, a few px too narrow for inline code: the name then breaks inside the word
// ("fals|e"). So every column gets the width of its longest cell:
// - The first column (the prop, option or part) always fits on one line.
// - A column between the first and the last does too, as long as that leaves TEXT_MIN for the last one.
//   When it can't, it breaks between values or words, never inside one.
// - The last column, the running text, gets at most what is left of the page: a wider table scrolls.
// Measured on the pages: text is DM Sans 16px, code a 16px monospace font in a box.

const PAGE = 848; // the content column of a page: zeroheight draws the widths as they are
const TEXT_MIN = 340;
const CELL = 8 + 8 + 1 + 3; // padding, border and some room for rounding
const CODE_CHAR = 9.6;
const CODE_BOX = 4 + 4 + 1 + 1 + 4 + 4; // padding, border and the gap around the box

// Rounded up from DM Sans' widths, as parts of the font size.
const charWidth = (ch) => (/[ilj.,:;'’|! ]/.test(ch) ? 0.28 : /[frt()“”"-]/.test(ch) ? 0.4 : /[mwMW]/.test(ch) ? 0.9 : /[A-Z]/.test(ch) ? 0.72 : 0.6);
const textWidth = (s) => [...s].reduce((sum, ch) => sum + charWidth(ch) * 16, 0);
const codeWidth = (s) => [...s].length * CODE_CHAR + CODE_BOX;
const decode = (s) => s.replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');

// The width of a cell's content on one line, and of its longest piece that must not break.
const measure = (html) => {
  let line = 0;
  let piece = 0;
  for (const m of html.matchAll(/<code[^>]*>(.*?)<\/code>|<[^>]+>|([^<]+)/gs)) {
    if (m[1] !== undefined) {
      line += codeWidth(decode(m[1]));
      piece = Math.max(piece, codeWidth(decode(m[1])) + charWidth(',') * 16);
    } else if (m[2] !== undefined) {
      line += textWidth(decode(m[2]));
      piece = Math.max(piece, ...decode(m[2]).split(/\s+/).map(textWidth));
    }
  }
  return { line: Math.ceil(line + CELL), piece: Math.ceil(piece + CELL) };
};

/** rows: the cells' inner XML, row by row. Returns the width of every column. */
export const columnWidths = (rows) => {
  const cols = rows[0].map((_, i) => rows.map((r) => measure(r[i])));
  const max = (i, key) => Math.max(...cols[i].map((c) => c[key]));
  const last = cols.length - 1;
  const widths = cols.map((_, i) => (i === last ? 0 : max(i, i === 0 ? 'line' : 'piece')));
  const middle = cols.map((_, i) => i).slice(1, last);
  const wants = middle.map((i) => max(i, 'line') - widths[i]);
  const want = wants.reduce((a, b) => a + b, 0);
  const spare = Math.max(0, PAGE - TEXT_MIN - widths.slice(0, last).reduce((a, b) => a + b, 0));
  middle.forEach((i, n) => { if (want) widths[i] += Math.floor(wants[n] * Math.min(1, spare / want)); });
  const used = widths.slice(0, last).reduce((a, b) => a + b, 0);
  widths[last] = Math.min(max(last, 'line'), PAGE - used);
  return widths;
};

/** A table's rows as XML, every cell with its column's width. */
export const tableRows = (rows) => {
  const widths = columnWidths(rows);
  return rows.map((r) => `<tr>${r.map((x, i) => `<td colwidth="${widths[i]}">${x}</td>`).join('')}</tr>`).join('');
};
