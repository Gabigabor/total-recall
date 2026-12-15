import { useContext, type ReactNode } from 'react';
import { FieldErrorContext, Text, type TextProps, type ValidationResult } from 'react-aria-components';
import { textStyles } from '@total-recall/tokens';
import { Icon } from '@total-recall/icons';
import styles from './FormHelperText.module.css';

export interface FormHelperTextProps extends Omit<TextProps, 'className' | 'style' | 'children' | 'slot'> {
  /** Shows the validation message (error colour, with the error icon before it) instead of a hint. */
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
      {isInvalid ? (
        <>
          {/* Always shown with an error, so the message doesn't rely on colour alone. */}
          <span className={styles.icon} data-part="icon" aria-hidden="true">
            <Icon name="error" />
          </span>
          <span className={styles.message}>{children}</span>
        </>
      ) : (
        children
      )}
    </Text>
  );
}

/** What a control that is invalid must say: colour alone can't show an error (WCAG 1.4.1). */
export type ErrorMessage = Exclude<ReactNode, null | undefined | boolean> | ((validation: ValidationResult) => ReactNode);

export interface FormValidationMessageProps extends Omit<FormHelperTextProps, 'isInvalid' | 'children'> {
  /** The message; a function gets React Aria's validation result. Default: the built-in messages. */
  errorMessage?: ReactNode | ((validation: ValidationResult) => ReactNode);
}

/**
 * FormHelperText as a field's validation message: reads the field's validation result (from
 * isInvalid, isRequired or validate) and shows `errorMessage`, or the built-in messages.
 * Use it inside a React Aria field, while the field is invalid.
 */
export function FormValidationMessage({ errorMessage, ...rest }: FormValidationMessageProps) {
  const validation = useContext(FieldErrorContext);
  const message =
    typeof errorMessage === 'function'
      ? validation && errorMessage(validation)
      : (errorMessage ?? validation?.validationErrors.join(' '));
  if (message == null || message === '') return null;
  return (
    <FormHelperText {...rest} isInvalid>
      {message}
    </FormHelperText>
  );
}
