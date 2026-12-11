import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import type { PropValue } from '@total-recall/contracts';
import contract from './Container.contract.json';
import styles from './Container.module.css';

export type ContainerWidth = PropValue<typeof contract, 'width'>;

export interface ContainerProps extends Omit<HTMLAttributes<HTMLElement>, 'className' | 'style'> {
  /** contained (default): margins and max width. full: margins only. bleed: edge to edge. */
  width?: ContainerWidth;
  /** The element to render: div by default, or main, section, header… for landmarks. */
  as?: ElementType;
  children?: ReactNode;
  className?: string;
}

/** The page’s content column: page margins per breakpoint and the layout’s max width (contained), margins only (full), or edge to edge (bleed). */
export function Container({ width = contract.props.width.default, as: Tag = 'div', className, ...rest }: ContainerProps) {
  return <Tag {...rest} className={[styles.container, className].filter(Boolean).join(' ')} data-width={width} data-part="container" />;
}
