import { createContext, useContext, type HTMLAttributes, type ReactNode } from 'react';
import type { PropValue } from '@total-recall/contracts';
import contract from './ButtonGroup.contract.json';
import styles from './ButtonGroup.module.css';

export type ButtonGroupSize = PropValue<typeof contract, 'size'>;
export type ButtonGroupAppearance = PropValue<typeof contract, 'appearance'>;
export type ButtonGroupVariant = PropValue<typeof contract, 'variant'>;

/** What a Button Group gives the Buttons and Icon Buttons inside it (each can still override). */
export const ButtonGroupContext = createContext<{
  size: ButtonGroupSize;
  appearance: ButtonGroupAppearance;
  variant: ButtonGroupVariant;
  itemProps: { 'data-part': string };
} | null>(null);
export const useButtonGroupContext = () => useContext(ButtonGroupContext);

// The buttons are the group's "item" parts.
const ITEM_PART = { 'data-part': 'item' } as const;

export interface ButtonGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'style' | 'children'> {
  size?: ButtonGroupSize;
  appearance?: ButtonGroupAppearance;
  variant?: ButtonGroupVariant;
  /** Joins the buttons into one bar: shared borders, rounded corners only at the ends. */
  isAttached?: boolean;
  orientation?: 'horizontal' | 'vertical';
  /** Buttons and Icon Buttons. */
  children?: ReactNode;
  className?: string;
}

/** Related Buttons and Icon Buttons, laid out together with one Size, Appearance and Variant. */
export function ButtonGroup({
  size = contract.props.size.default,
  appearance = contract.props.appearance.default,
  variant = contract.props.variant.default,
  isAttached = false,
  orientation = 'horizontal',
  children,
  className,
  ...rest
}: ButtonGroupProps) {
  return (
    <ButtonGroupContext.Provider value={{ size, appearance, variant, itemProps: ITEM_PART }}>
      <div
        role="group"
        {...rest}
        className={[styles.group, className].filter(Boolean).join(' ')}
        data-size={size}
        data-appearance={appearance}
        data-attached={isAttached || undefined}
        data-orientation={orientation}
        data-part="container"
      >
        {children}
      </div>
    </ButtonGroupContext.Provider>
  );
}
