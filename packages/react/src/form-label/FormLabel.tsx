import type { ReactNode } from 'react';
import { Label, type LabelProps } from 'react-aria-components';
import { textStyles } from '@total-recall/tokens';
import type { PropValue } from '@total-recall/contracts';
import contract from './FormLabel.contract.json';
import styles from './FormLabel.module.css';

export type FormLabelSize = PropValue<typeof contract, 'size'>;

export interface FormLabelProps extends Omit<LabelProps, 'className' | 'style' | 'children'> {
  /** Use the size of the field it labels. */
  size?: FormLabelSize;
  /** Shows the disabled colour, e.g. when the field it labels is disabled. */
  isDisabled?: boolean;
  /** Adds the required asterisk after the text (hidden from assistive technology, which reads the control’s own required state). */
  isRequired?: boolean;
  children?: ReactNode;
  className?: string;
}

const STYLE: Record<FormLabelSize, string> = {
  small: textStyles['Label/Small'],
  medium: textStyles['Label/Medium'],
  large: textStyles['Label/Large'],
};

/**
 * Building block. Inside a React Aria field (TextField, Select…) it is linked to the control
 * automatically. A parent component passes data-part with its own anatomy name (e.g. "label").
 */
export function FormLabel({ size = contract.props.size.default, isDisabled, isRequired, children, className, ...rest }: FormLabelProps) {
  return (
    <Label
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
    </Label>
  );
}
