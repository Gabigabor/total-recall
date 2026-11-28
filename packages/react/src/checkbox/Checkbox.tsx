import type { ReactNode } from 'react';
import { Checkbox as AriaCheckbox, type CheckboxProps as AriaCheckboxProps } from 'react-aria-components';
import type { PropValue } from '@updown/contracts';
import { Icon } from '@updown/icons';
import contract from './Checkbox.contract.json';
import { ControlLabel } from '../control-label/ControlLabel.tsx';
import styles from './Checkbox.module.css';

export type CheckboxSize = PropValue<typeof contract, 'size'>;

export interface CheckboxProps extends Omit<AriaCheckboxProps, 'className' | 'style' | 'children'> {
  size?: CheckboxSize;
  /** The label. Without one, give the checkbox an aria-label. */
  children?: ReactNode;
  className?: string;
}

// Checked, Indeterminate and Invalid are React Aria props (isSelected, isIndeterminate,
// isInvalid); React Aria reflects them as data-selected, data-indeterminate and data-invalid.
// The label is the ControlLabel building block.
export function Checkbox({ size = contract.props.size.default, children, className, ...rest }: CheckboxProps) {
  return (
    <AriaCheckbox {...rest} className={[styles.checkbox, className].filter(Boolean).join(' ')} data-size={size} data-part="container">
      {({ isSelected, isIndeterminate, isDisabled }) => (
        <>
          <span className={styles.box} data-part="box" aria-hidden="true">
            <span className={styles.overlay} data-part="state-overlay" />
            <span className={styles.mark} data-part="mark">
              {isIndeterminate ? <Icon name="remove" /> : isSelected ? <Icon name="check" /> : null}
            </span>
            <span className={styles.focusRing} data-part="focus-ring" />
          </span>
          {children != null && (
            <ControlLabel size={size} isDisabled={isDisabled} data-part="label">
              {children}
            </ControlLabel>
          )}
        </>
      )}
    </AriaCheckbox>
  );
}
