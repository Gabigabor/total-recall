import type { ReactNode } from 'react';
import { Checkbox as AriaCheckbox, type CheckboxProps as AriaCheckboxProps } from 'react-aria-components';
import { textStyles } from '@updown/tokens';
import type { PropValue } from '@updown/contracts';
import contract from './Checkbox.contract.json';
import styles from './Checkbox.module.css';

export type CheckboxSize = PropValue<typeof contract, 'size'>;

export interface CheckboxProps extends Omit<AriaCheckboxProps, 'className' | 'style' | 'children'> {
  size?: CheckboxSize;
  /** The label. Without one, give the checkbox an aria-label. */
  children?: ReactNode;
  className?: string;
}

const LABEL_STYLE: Record<CheckboxSize, string> = {
  small: textStyles['Body/Small'],
  medium: textStyles['Body/Medium'],
  large: textStyles['Body/Large'],
};

// Checked, Indeterminate and Invalid are React Aria props (isSelected, isIndeterminate,
// isInvalid); React Aria reflects them as data-selected, data-indeterminate and data-invalid.
export function Checkbox({ size = contract.props.size.default, children, className, ...rest }: CheckboxProps) {
  return (
    <AriaCheckbox {...rest} className={[styles.checkbox, className].filter(Boolean).join(' ')} data-size={size} data-part="container">
      {({ isSelected, isIndeterminate }) => (
        <>
          <span className={styles.box} data-part="box" aria-hidden="true">
            <span className={styles.overlay} data-part="state-overlay" />
            <svg className={styles.mark} data-part="mark" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              {isIndeterminate ? <path d="M4.5 9h9" /> : isSelected ? <path d="M4 9.5l3.2 3.2L14 5.5" /> : null}
            </svg>
            <span className={styles.focusRing} data-part="focus-ring" />
          </span>
          {children != null && (
            <span className={LABEL_STYLE[size]} data-part="label">
              {children}
            </span>
          )}
        </>
      )}
    </AriaCheckbox>
  );
}
