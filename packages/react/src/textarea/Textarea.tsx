import type { ReactNode } from 'react';
import { Group, TextArea, TextField as AriaTextField, type TextFieldProps as AriaTextFieldProps, type ValidationResult } from 'react-aria-components';
import { textStyles } from '@total-recall/tokens';
import type { PropValue } from '@total-recall/contracts';
import contract from './Textarea.contract.json';
import { FormLabel } from '../form-label/FormLabel.tsx';
import { FormHelperText, FormValidationMessage } from '../form-helper-text/FormHelperText.tsx';
import styles from './Textarea.module.css';

export type TextareaSize = PropValue<typeof contract, 'size'>;

export interface TextareaProps extends Omit<AriaTextFieldProps, 'className' | 'style' | 'children'> {
  size?: TextareaSize;
  /** Visible label above the field. Without one, give the field an aria-label. */
  label?: ReactNode;
  /** Example value shown while the field is empty. Never a replacement for the label. */
  placeholder?: string;
  /** Visible lines before it scrolls; the user can drag it taller. */
  rows?: number;
  /** Helper text under the field; replaced by the error message while the field is invalid. */
  description?: ReactNode;
  /**
   * Shown under the field while it is invalid: say how to fix the value. A function gets
   * React Aria's validation result (e.g. from `validate` or `isRequired`).
   */
  errorMessage?: ReactNode | ((validation: ValidationResult) => ReactNode);
  className?: string;
}

const VALUE_STYLE: Record<TextareaSize, string> = {
  small: textStyles['Body/Small'],
  medium: textStyles['Body/Medium'],
  large: textStyles['Body/Large'],
};

// A multi-line Text Field: the same parts and tokens, with vertical padding and no fixed height.
// Invalid is React Aria's isInvalid, or a failed validation; React Aria reflects it as
// data-invalid on the root, and the field (a Group) gets data-hovered and data-focus-within.
// Label, hint and validation message are the FormLabel and FormHelperText building blocks.
export function Textarea({
  size = contract.props.size.default,
  label,
  placeholder,
  rows = 3,
  description,
  errorMessage,
  className,
  ...rest
}: TextareaProps) {
  return (
    <AriaTextField {...rest} className={[styles.textarea, className].filter(Boolean).join(' ')} data-size={size} data-part="container">
      {({ isInvalid, isDisabled }) => (
        <>
          {label != null && label !== '' && (
            <FormLabel size={size} isDisabled={isDisabled} isRequired={rest.isRequired} data-part="label">
              {label}
            </FormLabel>
          )}
          <Group className={styles.field} data-part="field">
            <span className={styles.overlay} data-part="state-overlay" aria-hidden="true" />
            <TextArea className={[styles.value, VALUE_STYLE[size]].join(' ')} placeholder={placeholder} rows={rows} data-part="value" />
            <span className={styles.focusRing} data-part="focus-ring" aria-hidden="true" />
          </Group>
          {isInvalid ? (
            <FormValidationMessage errorMessage={errorMessage} isDisabled={isDisabled} data-part="error-message" />
          ) : (
            description != null && (
              <FormHelperText isDisabled={isDisabled} data-part="description">
                {description}
              </FormHelperText>
            )
          )}
        </>
      )}
    </AriaTextField>
  );
}
