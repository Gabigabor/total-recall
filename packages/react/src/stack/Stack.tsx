import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import type { PropValue } from '@total-recall/contracts';
import contract from './Stack.contract.json';
import styles from './Stack.module.css';

export type StackDirection = PropValue<typeof contract, 'direction'>;
export type StackGap = PropValue<typeof contract, 'gap'>;

export interface StackProps extends Omit<HTMLAttributes<HTMLElement>, 'className' | 'style'> {
  direction?: StackDirection;
  gap?: StackGap;
  /** Cross-axis alignment (default stretch for vertical, as flexbox does). */
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline';
  /** Main-axis distribution. */
  justify?: 'start' | 'center' | 'end' | 'between';
  /** Lets horizontal items wrap onto more lines. */
  wrap?: boolean;
  /** The element to render: div by default (ul for a list…). */
  as?: ElementType;
  children?: ReactNode;
  className?: string;
}

/** Items in a column or a row, with a gap from the spacing scale. */
export function Stack({
  direction = contract.props.direction.default,
  gap = contract.props.gap.default,
  align,
  justify,
  wrap,
  as: Tag = 'div',
  className,
  ...rest
}: StackProps) {
  return (
    <Tag
      {...rest}
      className={[styles.stack, className].filter(Boolean).join(' ')}
      data-direction={direction}
      data-gap={gap}
      data-align={align}
      data-justify={justify}
      data-wrap={wrap || undefined}
      data-part="container"
    />
  );
}
