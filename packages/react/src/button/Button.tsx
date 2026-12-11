import type { ReactNode } from 'react';
import { Button as AriaButton, type ButtonProps as AriaButtonProps } from 'react-aria-components';
import { textStyles } from '@total-recall/tokens';
import type { PropValue } from '@total-recall/contracts';
import { renderIconSlot, type IconSlot } from '@total-recall/icons';
import { useButtonGroupContext } from '../button-group/ButtonGroup.tsx';
import contract from './Button.contract.json';
import styles from './Button.module.css';

// Prop types and defaults come from the contract, so code and contract can't disagree.
export type ButtonAppearance = PropValue<typeof contract, 'appearance'>;
export type ButtonVariant = PropValue<typeof contract, 'variant'>;
export type ButtonSize = PropValue<typeof contract, 'size'>;

export interface ButtonProps extends Omit<AriaButtonProps, 'className' | 'style' | 'children'> {
  /** Emphasis. */
  appearance?: ButtonAppearance;
  /** Colour role. Use inverse only on surface/inverse backgrounds. */
  variant?: ButtonVariant;
  size?: ButtonSize;
  /**
   * Icon before the label: a name from icons.json (e.g. 'add'), or a React element as an escape
   * hatch. Decorative: it is hidden from assistive technology.
   */
  leadingIcon?: IconSlot;
  /** Icon after the label, like leadingIcon (e.g. 'chevron-down' for a menu). Decorative. */
  trailingIcon?: IconSlot;
  children?: ReactNode;
  className?: string;
}

const LABEL_STYLE: Record<ButtonSize, string> = {
  small: textStyles['Label/Small'],
  medium: textStyles['Label/Medium'],
  large: textStyles['Label/Large'],
};

export function Button({
  appearance: appearanceProp,
  variant: variantProp,
  size: sizeProp,
  leadingIcon,
  trailingIcon,
  children,
  className,
  ...rest
}: ButtonProps) {
  // In a Button Group the group gives the defaults; the button's own props win.
  const group = useButtonGroupContext();
  const appearance = appearanceProp ?? group?.appearance ?? contract.props.appearance.default;
  const variant = variantProp ?? group?.variant ?? contract.props.variant.default;
  const size = sizeProp ?? group?.size ?? contract.props.size.default;
  return (
    <AriaButton
      data-part="container"
      {...group?.itemProps}
      {...rest}
      className={[styles.button, LABEL_STYLE[size], className].filter(Boolean).join(' ')}
      data-appearance={appearance}
      data-variant={variant}
      data-size={size}
      // Inverse sits on a background that stays dark in both themes, so it keeps Light mode.
      data-theme={variant === 'inverse' ? 'light' : undefined}
    >
      <span className={styles.overlay} data-part="state-overlay" aria-hidden="true" />
      {leadingIcon != null && <span className={styles.icon} data-part="leading-icon" aria-hidden="true">{renderIconSlot(leadingIcon)}</span>}
      {children != null && <span className={styles.label} data-part="label">{children}</span>}
      {trailingIcon != null && <span className={styles.icon} data-part="trailing-icon" aria-hidden="true">{renderIconSlot(trailingIcon)}</span>}
      <span className={styles.focusRing} data-part="focus-ring" aria-hidden="true" />
    </AriaButton>
  );
}
