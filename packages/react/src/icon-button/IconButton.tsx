import { Button as AriaButton, type ButtonProps as AriaButtonProps } from 'react-aria-components';
import type { PropValue } from '@total-recall/contracts';
import { renderIconSlot, type IconSlot } from '@total-recall/icons';
import { useButtonGroupContext } from '../button-group/ButtonGroup.tsx';
import contract from './IconButton.contract.json';
import styles from './IconButton.module.css';

// Prop types and defaults come from the contract, so code and contract can't disagree.
export type IconButtonAppearance = PropValue<typeof contract, 'appearance'>;
export type IconButtonVariant = PropValue<typeof contract, 'variant'>;
export type IconButtonSize = PropValue<typeof contract, 'size'>;

export interface IconButtonProps extends Omit<AriaButtonProps, 'className' | 'style' | 'children'> {
  /** The action in words. Required: the button shows no text. */
  'aria-label': string;
  /**
   * A name from icons.json (e.g. 'add'), or a React element as an escape hatch. Sized by the
   * button and coloured with the label colour.
   */
  icon: IconSlot;
  appearance?: IconButtonAppearance;
  /** Colour role. Use inverse only on surface/inverse backgrounds. */
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  className?: string;
}

export function IconButton({
  icon,
  appearance: appearanceProp,
  variant: variantProp,
  size: sizeProp,
  className,
  ...rest
}: IconButtonProps) {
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
      className={[styles.button, className].filter(Boolean).join(' ')}
      data-appearance={appearance}
      data-variant={variant}
      data-size={size}
      data-theme={variant === 'inverse' ? 'light' : undefined}
    >
      <span className={styles.overlay} data-part="state-overlay" aria-hidden="true" />
      <span className={styles.icon} data-part="icon" aria-hidden="true">{renderIconSlot(icon)}</span>
      <span className={styles.focusRing} data-part="focus-ring" aria-hidden="true" />
    </AriaButton>
  );
}
