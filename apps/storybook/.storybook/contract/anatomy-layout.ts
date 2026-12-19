// Where the anatomy badges go, and the leaders from them to their parts. Like the Figma Docs
// frames, every leader is straight and either vertical (a badge above or below its part) or
// horizontal (a badge beside it). A leader can meet its part anywhere along the part's edge, so
// the badge and the point slide together to keep badges apart instead of bending the line.

export type Box = { left: number; top: number; right: number; bottom: number };
export type AnatomyItem = { n: number; part: string; r: Box; row: 'top' | 'bottom'; big: boolean };
export type Callout = { n: number; part: string; bx: number; by: number; tx: number; ty: number };

const GAP = 30; // badge centres at least this far apart (a badge is 22 px)
const EDGE = 18; // badge centre to the stage edge
const INSET = 4; // a leader meets a part at least this far inside its corners
const BESIDE = 28; // a badge beside the component: its centre this far from the component's edge
// Big parts (as wide as the container) are marked near their ends first, like the Figma frames.
const BIG_FRACTIONS = { top: [0.06, 0.94, 0.5], bottom: [0.94, 0.06, 0.5] } as const;

type Slot = { item: AnatomyItem; pref: number; lo: number; hi: number; x: number };

const range = (from: number, to: number, pref: number) => {
  const lo = from + INSET;
  const hi = to - INSET;
  return lo <= hi ? { lo, hi, pref: Math.min(hi, Math.max(lo, pref)) } : { lo: (from + to) / 2, hi: (from + to) / 2, pref: (from + to) / 2 };
};

/** Small parts keep their centre where they can; neighbours slide within their own edges. Returns the parts that don't fit. */
function spread(slots: Slot[], min: number, max: number): Slot[] {
  const rest: Slot[] = [];
  let list = [...slots].sort((a, b) => a.pref - b.pref);
  for (;;) {
    list.forEach((s, i) => (s.x = Math.max(s.pref, s.lo, min, i > 0 ? list[i - 1]!.x + GAP : -Infinity)));
    for (let i = list.length - 1; i >= 0; i--) list[i]!.x = Math.min(list[i]!.x, list[i]!.hi, max, i < list.length - 1 ? list[i + 1]!.x - GAP : Infinity);
    const bad = (s: Slot, i: number) =>
      Math.max(s.lo - s.x, s.x - s.hi, min - s.x, i > 0 ? list[i - 1]!.x + GAP - s.x : 0, 0);
    const worst = list.map((s, i) => [bad(s, i), i] as const).sort((a, b) => b[0] - a[0])[0];
    if (!worst || worst[0] < 0.5) return rest;
    rest.push(list[worst[1]]!);
    list = list.filter((_, i) => i !== worst[1]);
  }
}

/** A big part takes the free point along its edge nearest its preferred one, or none. */
function fit(slot: Slot, taken: number[], min: number, max: number): boolean {
  let best: number | null = null;
  for (let x = Math.max(slot.lo, min); x <= Math.min(slot.hi, max); x += 1) {
    if (taken.every((t) => Math.abs(t - x) >= GAP) && (best === null || Math.abs(x - slot.pref) < Math.abs(best - slot.pref))) best = x;
  }
  if (best === null) return false;
  slot.x = best;
  return true;
}

export function layoutCallouts(items: AnatomyItem[], width: number, height: number): Callout[] {
  const out: Callout[] = [];
  const beside: AnatomyItem[] = [];
  for (const row of ['top', 'bottom'] as const) {
    const inRow = items.filter((it) => it.row === row);
    const lip = (it: AnatomyItem) => (it.big ? 3 : 0);
    const ty = (it: AnatomyItem) => (row === 'top' ? it.r.top + lip(it) : it.r.bottom - lip(it));
    const by = row === 'top' ? EDGE : height - EDGE;
    const small = inRow.filter((it) => !it.big).map((item): Slot => ({ item, x: 0, ...range(item.r.left, item.r.right, (item.r.left + item.r.right) / 2) }));
    beside.push(...spread(small, EDGE, width - EDGE).map((s) => s.item));
    const placed = small.filter((s) => !beside.includes(s.item));
    let bigUsed = 0;
    for (const item of inRow.filter((it) => it.big)) {
      const f = BIG_FRACTIONS[row][bigUsed++ % 3]!;
      const slot: Slot = { item, x: 0, ...range(item.r.left, item.r.right, item.r.left + (item.r.right - item.r.left) * f) };
      if (fit(slot, placed.map((s) => s.x), EDGE, width - EDGE)) placed.push(slot);
      else beside.push(item);
    }
    for (const s of placed) out.push({ n: s.item.n, part: s.item.part, bx: s.x, by, tx: s.x, ty: ty(s.item) });
  }
  // Beside the component, with a horizontal leader to the part's near edge. Big parts go left
  // first (the container's edge is clear there); others to the side they are nearer.
  const middle = width / 2;
  // Badges beside sit next to the component, not at the stage's edge.
  const left = Math.max(EDGE, Math.min(...items.map((it) => it.r.left)) - BESIDE);
  const right = Math.min(width - EDGE, Math.max(...items.map((it) => it.r.right)) + BESIDE);
  // What doesn't fit on its side tries the other one; past that (very crowded) it is marked level
  // with the part's middle even if badges touch, so a leader never misses its part.
  const sides: Record<'left' | 'right', Slot[]> = { left: [], right: [] };
  const slotOf = (item: AnatomyItem): Slot => ({ item, x: 0, ...range(item.r.top, item.r.bottom, (item.r.top + item.r.bottom) / 2) });
  const place = (side: 'left' | 'right', items: AnatomyItem[]): AnatomyItem[] => {
    const all = [...sides[side], ...items.map(slotOf)];
    const overflow = spread(all, EDGE, height - EDGE);
    sides[side] = all.filter((s) => !overflow.includes(s));
    return overflow.map((s) => s.item);
  };
  const leftFirst = beside.filter((it) => it.big || (it.r.left + it.r.right) / 2 < middle);
  let rest = place('left', leftFirst);
  rest = place('right', [...beside.filter((it) => !leftFirst.includes(it)), ...rest]);
  rest = place('left', rest);
  for (const item of rest) sides.left.push({ ...slotOf(item), x: (item.r.top + item.r.bottom) / 2 });
  for (const side of ['left', 'right'] as const) {
    for (const s of sides[side]) out.push({ n: s.item.n, part: s.item.part, bx: side === 'left' ? left : right, by: s.x, tx: side === 'left' ? s.item.r.left : s.item.r.right, ty: s.x });
  }
  return out.sort((a, b) => a.n - b.n);
}
