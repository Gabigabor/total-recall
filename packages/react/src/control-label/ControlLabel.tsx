import type { HTMLAttributes, ReactNode } from 'react';
import { textStyles } from '@total-recall/tokens';
import type { PropValue } from '@total-recall/contracts';
import contract from './ControlLabel.contract.json';
import styles from './ControlLabel.module.css';

export type ControlLabelSize = PropValue<typeof contract, 'size'>;

export interface ControlLabelProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'className' | 'style' | 'children'> {
  /** Use the size of the control it names. */
  size?: ControlLabelSize;
  /** Shows the disabled colour, when the control it names is disabled. */
  isDisabled?: boolean;
  /** Adds the required asterisk after the text (hidden from assistive technology, which reads the control’s own required state). */
  isRequired?: boolean;
  children?: ReactNode;
  className?: string;
}

const STYLE: Record<ControlLabelSize, string> = {
  small: textStyles['Body/Small'],
  medium: textStyles['Body/Medium'],
  large: textStyles['Body/Large'],
};

/**
 * Building block. It renders inside the control's own <label> (React Aria's Checkbox, Switch,
 * Radio), so its text names the control. A parent component passes data-part with its own
 * anatomy name (e.g. "label").
 */
export function ControlLabel({ size = contract.props.size.default, isDisabled, isRequired, children, className, ...rest }: ControlLabelProps) {
  return (
    <span
      data-part="container"
      {...rest}
      className={[styles.label, STYLE[size], className].filter(Boolean).join(' ')}
      data-size={size}
      data-disabled={isDisabled || undefined}
    >
      {children}
      {isRequired && (
        <span className={styles.required} data-part="required-indicator" aria-hidden="true">
          {'\u00a0*'}
        </span>
      )}
    </span>
  );
}
