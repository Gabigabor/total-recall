// Blocks for the Foundation/Layout/Overview Docs page, read from src/total-recall.tokens.json, so the page
// can't drift from the tokens.
import doc from './total-recall.tokens.json';

type Json = Record<string, any>;
const d = doc as Json;

const resolve = (value: unknown): number => {
  let v = value;
  while (typeof v === 'string' && v.startsWith('{')) v = v.slice(1, -1).split('.').reduce((n: Json, k) => n[k], d).$value;
  return Number(v);
};
const css = (t: Json) => String(t.$extensions['com.figma'].codeSyntax.WEB).replace(/^var\((.*)\)$/, '$1');
const rem = (px: number) => `${Math.round((px / 16) * 1000) / 1000}rem (${px}px)`;
const code = (s: string) => <code>{s}</code>;

/** Breakpoints: name, min width, the media query, the CSS variable. */
export function BreakpointTable() {
  return (
    <table>
      <thead>
        <tr>
          <th>Breakpoint</th>
          <th>From</th>
          <th>Media query</th>
          <th>Token</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{code('base')}</td>
          <td>0</td>
          <td>— (no query: the mobile-first default)</td>
          <td>—</td>
        </tr>
        {Object.entries(d.sizes.breakpoint as Json).map(([name, t]) => {
          const px = resolve(t.$value);
          return (
            <tr key={name}>
              <td>{code(name)}</td>
              <td>{rem(px)}</td>
              <td>{code(`@media (width >= ${px / 16}rem)`)}</td>
              <td>{code(css(t))}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

/** Container sizes: name, min width, the container query. */
export function ContainerTable() {
  return (
    <table>
      <thead>
        <tr>
          <th>Container size</th>
          <th>From</th>
          <th>Container query</th>
        </tr>
      </thead>
      <tbody>
        {Object.entries(d.sizes.container as Json).map(([name, t]) => {
          const px = resolve(t.$value);
          return (
            <tr key={name}>
              <td>{code(name)}</td>
              <td>{rem(px)}</td>
              <td>{code(`@container (width >= ${px / 16}rem)`)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

/** The layout grid per breakpoint: columns, gutter, margin, and a drawing of the columns. */
export function GridTable() {
  const grid = d.sizes.grid as Json;
  const bps = Object.keys(grid).filter((k) => k !== 'max-width');
  return (
    <table>
      <thead>
        <tr>
          <th>Breakpoint</th>
          <th>Columns</th>
          <th>Gutter</th>
          <th>Margin</th>
          <th style={{ width: '40%' }}>Columns</th>
        </tr>
      </thead>
      <tbody>
        {bps.map((bp) => {
          const cols = resolve(grid[bp].columns.$value);
          const gutter = resolve(grid[bp].gutter.$value);
          const margin = resolve(grid[bp].margin.$value);
          return (
            <tr key={bp}>
              <td>{code(bp === 'base' ? 'base (below sm)' : bp)}</td>
              <td>{cols}</td>
              <td>{rem(gutter)}</td>
              <td>{rem(margin)}</td>
              <td>
                <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 2 }} aria-hidden>
                  {Array.from({ length: cols }, (_, i) => (
                    <span key={i} style={{ height: 16, borderRadius: 2, background: 'color-mix(in srgb, var(--tr-color-primary-default) 35%, transparent)' }} />
                  ))}
                </div>
              </td>
            </tr>
          );
        })}
        <tr>
          <td>Max content width</td>
          <td colSpan={4}>
            {rem(resolve(grid['max-width'].$value))}: wider screens get wider margins ({code(css(grid['max-width']))})
          </td>
        </tr>
      </tbody>
    </table>
  );
}
