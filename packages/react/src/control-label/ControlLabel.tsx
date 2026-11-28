import type { HTMLAttributes, ReactNode } from 'react';
import { textStyles } from '@updown/tokens';
import type { PropValue } from '@updown/contracts';
import contract from './ControlLabel.contract.json';
import styles from './ControlLabel.module.css';

export type ControlLabelSize = PropValue<typeof contract, 'size'>;

export interface ControlLabelProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'className' | 'style' | 'children'> {
  /** Use the size of the control it names. */
  size?: ControlLabelSize;
  /** Shows the disabled colour, when the control it names is disabled. */
  isDisabled?: boolean;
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
export function ControlLabel({ size = contract.props.size.default, isDisabled, children, className, ...rest }: ControlLabelProps) {
  return (
    <span
      data-part="container"
      {...rest}
      className={[styles.label, STYLE[size], className].filter(Boolean).join(' ')}
      data-size={size}
      data-disabled={isDisabled || undefined}
    >
      {children}
    </span>
  );
}
