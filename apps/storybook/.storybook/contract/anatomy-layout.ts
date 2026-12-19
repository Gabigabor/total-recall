// Where the anatomy badges go, and the leaders from them to their parts. Like the Figma Docs
// frames, every leader is straight and either vertical (a badge above or below its part) or
// horizontal (a badge beside the component). A leader can meet its part anywhere along the part's
// edge, so the badge and the point slide together to keep badges apart instead of bending the line.
// Each part is marked from a side where its leader crosses no other part (a field's label from
// above, its hint from below, an icon inside the field from beside); a part that holds it (the
// container, the field) doesn't count, the leader has to enter it anyway.

export type Box = { left: number; top: number; right: number; bottom: number };
/** `row` is the preferred side when several are clear (parts alternate, so badges spread out). */
export type AnatomyItem = { n: number; part: string; r: Box; row: 'top' | 'bottom'; big: boolean };
export type Callout = { n: number; part: string; bx: number; by: number; tx: number; ty: number };

type Side = 'top' | 'bottom' | 'left' | 'right';
type Slot = { item: AnatomyItem; side: Side; pref: number; lo: number; hi: number; x: number };

const GAP = 30; // badge centres at least this far apart (a badge is 22 px)
const EDGE = 18; // badge centre to the stage edge
const INSET = 4; // a leader meets a part at least this far inside its corners
const CLEAR = 3; // a leader passes at least this far from a part it doesn't point at
const BESIDE = 28; // a badge beside the component: its centre this far from the component's edge
const MUCH_SHORTER = 24; // leaders within this much of each other count as the same length
// Big parts (as wide as the container) are marked near their ends first, like the Figma frames.
const BIG_FRACTIONS = { top: [0.06, 0.94, 0.5], bottom: [0.94, 0.06, 0.5] } as const;

const vertical = (side: Side) => side === 'top' || side === 'bottom';
const across = (r: Box, side: Side): [number, number] => (vertical(side) ? [r.left, r.right] : [r.top, r.bottom]);

/** The stretches of the part's edge on `side` where a straight leader from outside crosses no other part. */
function clearStretches(it: AnatomyItem, side: Side, items: AnatomyItem[]): [number, number][] {
  const [from, to] = across(it.r, side);
  let free: [number, number][] = from + INSET <= to - INSET ? [[from + INSET, to - INSET]] : [[(from + to) / 2, (from + to) / 2]];
  for (const o of items) {
    if (o === it) continue;
    // In the way: a part wholly on the leader's side of this one (one that holds it isn't), and a
    // part inside this one that reaches its edge there (a card's media at its top): a leader
    // ending on it would seem to point at that part.
    const inside = o.r.left >= it.r.left - 0.5 && o.r.right <= it.r.right + 0.5 && o.r.top >= it.r.top - 0.5 && o.r.bottom <= it.r.bottom + 0.5;
    const reach = 3 + 1;
    const inWay =
      side === 'top' ? o.r.bottom <= it.r.top + 1 || (inside && o.r.top <= it.r.top + reach) :
      side === 'bottom' ? o.r.top >= it.r.bottom - 1 || (inside && o.r.bottom >= it.r.bottom - reach) :
      side === 'left' ? o.r.right <= it.r.left + 1 || (inside && o.r.left <= it.r.left + reach) :
      o.r.left >= it.r.right - 1 || (inside && o.r.right >= it.r.right - reach);
    if (!inWay) continue;
    const [a, b] = across(o.r, side);
    free = free.flatMap(([lo, hi]): [number, number][] => {
      const cutLo = a - CLEAR;
      const cutHi = b + CLEAR;
      if (cutHi < lo || cutLo > hi) return [[lo, hi]];
      return [...(cutLo > lo ? [[lo, cutLo] as [number, number]] : []), ...(cutHi < hi ? [[cutHi, hi] as [number, number]] : [])];
    });
  }
  return free;
}

/**
 * The sides to try, in order: the preferred row, the other row, the nearer side, the farther one;
 * but a side whose leader is much shorter (from the component's edge to the part) comes first,
 * so a card's media is marked from above rather than down the whole card.
 */
function sidesFor(it: AnatomyItem, comp: Box): Side[] {
  const other = it.row === 'top' ? 'bottom' : 'top';
  const near = (it.r.left + it.r.right) / 2 < (comp.left + comp.right) / 2 ? 'left' : 'right';
  const order: Side[] = [it.row, other, near, near === 'left' ? 'right' : 'left'];
  const reach: Record<Side, number> = { top: it.r.top - comp.top, bottom: comp.bottom - it.r.bottom, left: it.r.left - comp.left, right: comp.right - it.r.right };
  const bucket = (side: Side) => Math.floor(reach[side] / MUCH_SHORTER);
  return order.map((side, i) => ({ side, i })).sort((a, b) => bucket(a.side) - bucket(b.side) || a.i - b.i).map((x) => x.side);
}

/** One slot per clear stretch, the one nearest the wanted point first (the longer one on a tie). */
function slotsOn(it: AnatomyItem, side: Side, items: AnatomyItem[], fraction?: number): Slot[] {
  const [from, to] = across(it.r, side);
  const want = fraction === undefined ? (from + to) / 2 : from + (to - from) * fraction;
  return clearStretches(it, side, items)
    .map(([lo, hi]) => ({ lo, hi, d: Math.max(lo - want, want - hi, 0) }))
    .sort((a, b) => a.d - b.d || b.hi - b.lo - (a.hi - a.lo))
    .map(({ lo, hi }) => ({ item: it, side, lo, hi, pref: Math.min(hi, Math.max(lo, want)), x: 0 }));
}

/** Small parts keep their wanted point where they can; neighbours slide within their stretch. Returns the slots that don't fit. */
function spread(slots: Slot[], min: number, max: number): Slot[] {
  const rest: Slot[] = [];
  let list = [...slots].sort((a, b) => a.pref - b.pref);
  for (;;) {
    list.forEach((s, i) => (s.x = Math.max(s.pref, s.lo, min, i > 0 ? list[i - 1]!.x + GAP : -Infinity)));
    for (let i = list.length - 1; i >= 0; i--) list[i]!.x = Math.min(list[i]!.x, list[i]!.hi, max, i < list.length - 1 ? list[i + 1]!.x - GAP : Infinity);
    const bad = (s: Slot, i: number) => Math.max(s.lo - s.x, s.x - s.hi, min - s.x, i > 0 ? list[i - 1]!.x + GAP - s.x : 0, 0);
    const worst = list.map((s, i) => [bad(s, i), i] as const).sort((a, b) => b[0] - a[0])[0];
    if (!worst || worst[0] < 0.5) return rest;
    rest.push(list[worst[1]]!);
    list = list.filter((_, i) => i !== worst[1]);
  }
}

/** A big part takes the free point of its stretch nearest its wanted one, or none. */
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
  if (items.length === 0) return [];
  const comp: Box = {
    left: Math.min(...items.map((it) => it.r.left)),
    top: Math.min(...items.map((it) => it.r.top)),
    right: Math.max(...items.map((it) => it.r.right)),
    bottom: Math.max(...items.map((it) => it.r.bottom)),
  };
  // Badges beside sit next to the component, not at the stage's edge.
  const left = Math.max(EDGE, comp.left - BESIDE);
  const right = Math.min(width - EDGE, comp.right + BESIDE);
  const limits = (side: Side): [number, number] => (vertical(side) ? [EDGE, width - EDGE] : [EDGE, height - EDGE]);
  const placed: Record<Side, Slot[]> = { top: [], bottom: [], left: [], right: [] };
  const bigUsed = { top: 0, bottom: 0 };

  // The first clear side, in the item's order of preference, where its badge also finds room.
  const tryPlace = (it: AnatomyItem): boolean => {
    for (const side of sidesFor(it, comp)) {
      const row = vertical(side) ? (side as 'top' | 'bottom') : null;
      const fraction = it.big && row ? BIG_FRACTIONS[row][bigUsed[row] % 3] : undefined;
      const [min, max] = limits(side);
      for (const slot of slotsOn(it, side, items, fraction)) {
        if (it.big) {
          if (!fit(slot, placed[side].map((s) => s.x), min, max)) continue;
          if (row) bigUsed[row]++;
          placed[side].push(slot);
          return true;
        }
        const before = placed[side].map((s) => s.x);
        if (spread([...placed[side], slot], min, max).length === 0) {
          placed[side].push(slot);
          return true;
        }
        // No room here: the others go back where they were, and the next stretch or side is tried.
        placed[side].forEach((s, i) => (s.x = before[i]!));
      }
    }
    return false;
  };

  // Small parts first (they have the fewest clear points), then the big ones around them.
  for (const it of [...items.filter((i) => !i.big), ...items.filter((i) => i.big)]) {
    if (tryPlace(it)) continue;
    // No clear side has room (very crowded): the preferred row, at the part's middle, crossing what it must.
    const [from, to] = across(it.r, it.row);
    placed[it.row].push({ item: it, side: it.row, lo: from, hi: to, pref: (from + to) / 2, x: (from + to) / 2 });
  }

  const out: Callout[] = [];
  for (const side of ['top', 'bottom', 'left', 'right'] as const) {
    for (const s of placed[side]) {
      const { n, part, r } = s.item;
      const lip = s.item.big ? 3 : 0;
      if (side === 'top') out.push({ n, part, bx: s.x, by: EDGE, tx: s.x, ty: r.top + lip });
      else if (side === 'bottom') out.push({ n, part, bx: s.x, by: height - EDGE, tx: s.x, ty: r.bottom - lip });
      else if (side === 'left') out.push({ n, part, bx: left, by: s.x, tx: r.left, ty: s.x });
      else out.push({ n, part, bx: right, by: s.x, tx: r.right, ty: s.x });
    }
  }
  return out.sort((a, b) => a.n - b.n);
}
