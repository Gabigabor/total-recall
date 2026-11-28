import type { ReactNode } from 'react';
import { Group, Input, TextField as AriaTextField, type TextFieldProps as AriaTextFieldProps, type ValidationResult } from 'react-aria-components';
import { textStyles } from '@updown/tokens';
import type { PropValue } from '@updown/contracts';
import contract from './TextField.contract.json';
import { FormLabel } from '../form-label/FormLabel.tsx';
import { FormHelperText } from '../form-helper-text/FormHelperText.tsx';
import styles from './TextField.module.css';

export type TextFieldSize = PropValue<typeof contract, 'size'>;

export interface TextFieldProps extends Omit<AriaTextFieldProps, 'className' | 'style' | 'children'> {
  size?: TextFieldSize;
  /** Visible label above the field. Without one, give the field an aria-label. */
  label?: ReactNode;
  /** Example value shown while the field is empty. Never a replacement for the label. */
  placeholder?: string;
  /** Helper text under the field; replaced by the error message while the field is invalid. */
  description?: ReactNode;
  /**
   * Shown under the field while it is invalid: say how to fix the value. A function gets
   * React Aria's validation result (e.g. from `validate` or `isRequired`).
   */
  errorMessage?: ReactNode | ((validation: ValidationResult) => ReactNode);
  className?: string;
}

const VALUE_STYLE: Record<TextFieldSize, string> = {
  small: textStyles['Body/Small'],
  medium: textStyles['Body/Medium'],
  large: textStyles['Body/Large'],
};

// Invalid is React Aria's isInvalid, or a failed validation; React Aria reflects it as
// data-invalid on the root, and the field (a Group) gets data-hovered and data-focus-within.
// Label, hint and validation message are the FormLabel and FormHelperText building blocks.
export function TextField({
  size = contract.props.size.default,
  label,
  placeholder,
  description,
  errorMessage,
  className,
  ...rest
}: TextFieldProps) {
  return (
    <AriaTextField {...rest} className={[styles.textField, className].filter(Boolean).join(' ')} data-size={size} data-part="container">
      {({ isInvalid, isDisabled, validation }) => (
        <>
          {label != null && label !== '' && (
            <FormLabel size={size} isDisabled={isDisabled} data-part="label">
              {label}
            </FormLabel>
          )}
          <Group className={styles.field} data-part="field">
            <span className={styles.overlay} data-part="state-overlay" aria-hidden="true" />
            <Input className={[styles.value, VALUE_STYLE[size]].join(' ')} placeholder={placeholder} data-part="value" />
            <span className={styles.focusRing} data-part="focus-ring" aria-hidden="true" />
          </Group>
          {isInvalid
            ? errorMessage != null && (
                <FormHelperText isInvalid isDisabled={isDisabled} data-part="error-message">
                  {typeof errorMessage === 'function' ? errorMessage(validation) : errorMessage}
                </FormHelperText>
              )
            : description != null && (
                <FormHelperText isDisabled={isDisabled} data-part="description">
                  {description}
                </FormHelperText>
              )}
        </>
      )}
    </AriaTextField>
  );
}
