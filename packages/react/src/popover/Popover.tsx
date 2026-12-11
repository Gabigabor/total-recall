import type { ReactNode } from 'react';
import { Popover as AriaPopover, type PopoverProps as AriaPopoverProps } from 'react-aria-components';
import type { PropValue } from '@total-recall/contracts';
import contract from './Popover.contract.json';
import styles from './Popover.module.css';

export type PopoverSize = PropValue<typeof contract, 'size'>;

/**
 * Where the popover opens relative to its trigger (React Aria's placement): the side first
 * (top, bottom, start, end, or left / right), then the alignment along that side (start, end;
 * centred when left out), e.g. 'bottom start' or 'end top'. start and end follow the reading
 * direction.
 */
export type PopoverPlacement = NonNullable<AriaPopoverProps['placement']>;

/** Every placement React Aria supports, in the order the Storybook control lists them. */
export const POPOVER_PLACEMENTS: readonly PopoverPlacement[] = [
  'bottom', 'bottom start', 'bottom end',
  'top', 'top start', 'top end',
  'start', 'start top', 'start bottom',
  'end', 'end top', 'end bottom',
  'left', 'left top', 'left bottom',
  'right', 'right top', 'right bottom',
];

export interface PopoverProps extends Omit<AriaPopoverProps, 'className' | 'style'> {
  size?: PopoverSize;
  /** Where it opens relative to its trigger (default 'bottom'). It flips to the other side when there isn’t room (shouldFlip). */
  placement?: PopoverPlacement;
  /** Gap between the trigger and the popover, in px (default 4). */
  offset?: number;
  /** Shift along the trigger’s edge, in px (default 0). */
  crossOffset?: number;
  /**
   * Draws the surface (background, border, radius, padding). Off for content that draws its own,
   * like a Menu or a list box: then it only positions it.
   */
  hasSurface?: boolean;
  className?: string;
}

/**
 * React Aria's Popover with Total Recall's surface. Open it with a DialogTrigger (a Button and the
 * Popover, with a Dialog inside), or as part of a Select, ComboBox, Menu or Date Picker.
 * placement, offset, crossOffset, shouldFlip, containerPadding, isOpen and onOpenChange are
 * React Aria's; React Aria sets data-placement to the side it actually opened on. placement is
 * left to React Aria when not given, so a Select or a Date Picker keeps its own default.
 */
export function Popover({
  size = contract.props.size.default,
  offset = 4,
  hasSurface = true,
  className,
  ...rest
}: PopoverProps) {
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
