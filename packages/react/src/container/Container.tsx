import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import styles from './Container.module.css';

export interface ContainerProps extends Omit<HTMLAttributes<HTMLElement>, 'className' | 'style'> {
  /** The element to render: div by default, or main, section, header… for landmarks. */
  as?: ElementType;
  children?: ReactNode;
  className?: string;
}

/** The page’s content column: page margins per breakpoint, the layout’s max width, centred. */
export function Container({ as: Tag = 'div', className, ...rest }: ContainerProps) {
  return <Tag {...rest} className={[styles.container, className].filter(Boolean).join(' ')} data-part="container" />;
}
