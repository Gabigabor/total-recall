import type { ReactNode } from 'react';
import { ToggleButton as AriaToggleButton, type ToggleButtonProps as AriaToggleButtonProps } from 'react-aria-components';
import { textStyles } from '@total-recall/tokens';
import type { PropValue } from '@total-recall/contracts';
import { renderIconSlot, type IconSlot } from '@total-recall/icons';
import contract from './ToggleButton.contract.json';
import { useToggleButtonGroupContext } from '../toggle-button-group/ToggleButtonGroup.tsx';
import styles from './ToggleButton.module.css';

export type ToggleButtonSize = PropValue<typeof contract, 'size'>;

export interface ToggleButtonProps extends Omit<AriaToggleButtonProps, 'className' | 'style' | 'children'> {
  /** In a Toggle Button Group it follows the group’s size; set it only for a different one. */
  size?: ToggleButtonSize;
  /** Icon before the label: a name from icons.json (e.g. 'filter'), or a React element. Decorative. */
  icon?: IconSlot;
  /** The label. Without one the button shows only its icon and needs an aria-label. */
  children?: ReactNode;
  className?: string;
}

const LABEL_STYLE: Record<ToggleButtonSize, string> = {
  small: textStyles['Label/Small'],
  medium: textStyles['Label/Medium'],
  large: textStyles['Label/Large'],
};

// Selected is React Aria's isSelected / defaultSelected (or the group's selectedKeys); React
// Aria reflects it as data-selected, plus data-hovered, data-pressed, data-focus-visible and
// data-disabled.
export function ToggleButton({ size, icon, children, className, ...rest }: ToggleButtonProps) {
  const group = useToggleButtonGroupContext();
  const resolved = size ?? group?.size ?? contract.props.size.default;
  const iconOnly = children == null || children === '';
  return (
    <AriaToggleButton
      data-part="container"
      {...group?.itemProps}
      {...rest}
      className={[styles.toggle, LABEL_STYLE[resolved], className].filter(Boolean).join(' ')}
      data-size={resolved}
      data-icon-only={iconOnly || undefined}
    >
      <span className={styles.overlay} data-part="state-overlay" aria-hidden="true" />
      {icon != null && (
        <span className={styles.icon} data-part="icon" aria-hidden="true">
          {renderIconSlot(icon)}
        </span>
      )}
      {!iconOnly && (
        <span className={styles.label} data-part="label">
          {children}
        </span>
      )}
      <span className={styles.focusRing} data-part="focus-ring" aria-hidden="true" />
    </AriaToggleButton>
  );
}
