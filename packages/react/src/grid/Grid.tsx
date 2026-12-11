import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import type { PropValue } from '@total-recall/contracts';
import contract from './Grid.contract.json';
import styles from './Grid.module.css';

export type GridGap = PropValue<typeof contract, 'gap'>;
export type GridBreakpoint = 'base' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
/** Columns to span: one number for every size, or one per breakpoint from that width up. */
export type GridSpan = number | Partial<Record<GridBreakpoint, number>>;

export interface GridProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'style'> {
  /** The layout grid’s gutter (default), or a fixed gap from the spacing scale. */
  gap?: GridGap;
  children?: ReactNode;
  className?: string;
}

/** The layout grid: 4 / 8 / 12 columns by breakpoint, with the gutters of each. */
export function Grid({ gap = contract.props.gap.default, className, ...rest }: GridProps) {
  return <div {...rest} className={[styles.grid, className].filter(Boolean).join(' ')} data-gap={gap === 'gutter' ? undefined : gap} data-part="container" />;
}

export interface GridItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'style'> {
  /** Columns to span (default: the full row). A number, or { base, sm, md, lg, xl, '2xl' }. */
  span?: GridSpan;
  children?: ReactNode;
  className?: string;
}

/** A cell of the Grid. Its span can change at each breakpoint; it never exceeds the columns. */
export function GridItem({ span, className, ...rest }: GridItemProps) {
  const spans = typeof span === 'number' ? { base: span } : (span ?? {});
  const vars = Object.fromEntries(Object.entries(spans).map(([bp, n]) => [`--_span-${bp}`, n])) as CSSProperties;
  return <div {...rest} style={vars} className={[styles.item, className].filter(Boolean).join(' ')} data-part="item" />;
}
