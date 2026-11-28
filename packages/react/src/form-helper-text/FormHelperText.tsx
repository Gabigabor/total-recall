import type { ReactNode } from 'react';
import { Text, type TextProps } from 'react-aria-components';
import { textStyles } from '@updown/tokens';
import styles from './FormHelperText.module.css';

export interface FormHelperTextProps extends Omit<TextProps, 'className' | 'style' | 'children' | 'slot'> {
  /** Shows the validation message (error colour) instead of a hint. */
  isInvalid?: boolean;
  /** Shows the disabled colour, e.g. when its field is disabled. */
  isDisabled?: boolean;
  children?: ReactNode;
  className?: string;
}

/**
 * Building block: the hint under a field, or its validation message while invalid. Inside a
 * React Aria field it fills the field's "description" or "errorMessage" slot, so screen readers
 * read it with the control (aria-describedby). A parent passes data-part with its own anatomy
 * name (e.g. "description" or "error-message").
 */
export function FormHelperText({ isInvalid, isDisabled, children, className, ...rest }: FormHelperTextProps) {
  return (
    <Text
      data-part="container"
      {...rest}
      slot={isInvalid ? 'errorMessage' : 'description'}
      className={[styles.text, textStyles['Body/Small'], className].filter(Boolean).join(' ')}
      data-invalid={isInvalid || undefined}
      data-disabled={isDisabled || undefined}
    >
      {children}
    </Text>
  );
}
