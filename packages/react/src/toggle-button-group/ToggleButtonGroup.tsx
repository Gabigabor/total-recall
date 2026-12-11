import { createContext, useContext, type ReactNode } from 'react';
import { ToggleButtonGroup as AriaToggleButtonGroup, type ToggleButtonGroupProps as AriaToggleButtonGroupProps } from 'react-aria-components';
import type { PropValue } from '@total-recall/contracts';
import contract from './ToggleButtonGroup.contract.json';
import styles from './ToggleButtonGroup.module.css';

export type ToggleButtonGroupSize = PropValue<typeof contract, 'size'>;

/** What a Toggle Button Group gives the Toggle Buttons inside it. */
export const ToggleButtonGroupContext = createContext<{ size: ToggleButtonGroupSize; itemProps: { 'data-part': string } } | null>(null);
export const useToggleButtonGroupContext = () => useContext(ToggleButtonGroupContext);

// The toggle buttons are the group's "item" parts.
const ITEM_PART = { 'data-part': 'item' } as const;

export interface ToggleButtonGroupProps extends Omit<AriaToggleButtonGroupProps, 'className' | 'style' | 'children'> {
  size?: ToggleButtonGroupSize;
  /** Joins the buttons into one bar (the default); false spaces them by the group gap. */
  isAttached?: boolean;
  /** Toggle Buttons, each with an `id`. */
  children?: ReactNode;
  className?: string;
}

// Selection is React Aria's selectionMode ("single" by default here), selectedKeys /
// defaultSelectedKeys and onSelectionChange; React Aria gives each Toggle Button its state.
export function ToggleButtonGroup({
  size = contract.props.size.default,
  isAttached = true,
  selectionMode = 'single',
  orientation = 'horizontal',
  children,
  className,
  ...rest
}: ToggleButtonGroupProps) {
  return (
    <ToggleButtonGroupContext.Provider value={{ size, itemProps: ITEM_PART }}>
      <AriaToggleButtonGroup
        {...rest}
        selectionMode={selectionMode}
        orientation={orientation}
        className={[styles.group, className].filter(Boolean).join(' ')}
        data-size={size}
        data-attached={isAttached || undefined}
        data-orientation={orientation}
        data-part="container"
      >
        {children}
      </AriaToggleButtonGroup>
    </ToggleButtonGroupContext.Provider>
  );
}
