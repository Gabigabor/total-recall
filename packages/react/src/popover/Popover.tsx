import type { ReactNode } from 'react';
import { Popover as AriaPopover, type PopoverProps as AriaPopoverProps } from 'react-aria-components';
import type { PropValue } from '@updown/contracts';
import contract from './Popover.contract.json';
import styles from './Popover.module.css';

export type PopoverSize = PropValue<typeof contract, 'size'>;

export interface PopoverProps extends Omit<AriaPopoverProps, 'className' | 'style'> {
  size?: PopoverSize;
  /**
   * Draws the surface (background, border, radius, padding). Off for content that draws its own,
   * like a Menu or a list box: then it only positions it.
   */
  hasSurface?: boolean;
  className?: string;
}

/**
 * React Aria's Popover with Ingrid's surface. Open it with a DialogTrigger (a Button and the
 * Popover, with a Dialog inside), or as part of a Select, ComboBox, Menu or Date Picker.
 * placement, offset, isOpen and onOpenChange are React Aria's.
 */
export function Popover({ size = contract.props.size.default, hasSurface = true, offset = 4, className, ...rest }: PopoverProps) {
  return (
    <AriaPopover
      data-part="container"
      {...rest}
      offset={offset}
      className={[styles.popover, hasSurface && styles.surface, className].filter(Boolean).join(' ')}
      data-size={size}
    />
  );
}

export interface PopoverPanelProps {
  size?: PopoverSize;
  children?: ReactNode;
  className?: string;
}

/** The popover surface drawn in place, without positioning: for previews and documentation. */
export function PopoverPanel({ size = contract.props.size.default, children, className }: PopoverPanelProps) {
  return (
    <div className={[styles.popover, styles.surface, className].filter(Boolean).join(' ')} data-size={size} data-part="container">
      {children}
    </div>
  );
}
