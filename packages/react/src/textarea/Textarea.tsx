import type { ReactNode } from 'react';
import { Group, TextArea, TextField as AriaTextField, type TextFieldProps as AriaTextFieldProps } from 'react-aria-components';
import { textStyles } from '@total-recall/tokens';
import type { PropValue } from '@total-recall/contracts';
import contract from './Textarea.contract.json';
import { FormLabel } from '../form-label/FormLabel.tsx';
import { FormHelperText, FormValidationMessage, type ErrorMessage } from '../form-helper-text/FormHelperText.tsx';
import styles from './Textarea.module.css';

export type TextareaSize = PropValue<typeof contract, 'size'>;

interface TextareaBaseProps extends Omit<AriaTextFieldProps, 'className' | 'style' | 'children' | 'isInvalid'> {
  size?: TextareaSize;
  /** Visible label above the field. Without one, give the field an aria-label. */
  label?: ReactNode;
  /** Example of what to write, shown while the field is empty. Never a replacement for the label. */
  placeholder?: string;
  /** The text in the field. Use defaultValue to only set how it starts. */
  value?: string;
  /** Lines shown before the text scrolls (the native textarea attribute); people can drag the field taller. */
  rows?: number;
  /** Helper text under the field; replaced by the error message while the field is invalid. */
  description?: ReactNode;
  className?: string;
}

/**
 * The error is never shown by colour alone (WCAG 1.4.1): a textarea that sets isInvalid must have an
 * errorMessage, shown under it with the error icon. Say how to fix the value; a function gets React
 * Aria's validation result. Without isInvalid it is optional: isRequired and validate bring their
 * own messages.
 */
export type TextareaProps = TextareaBaseProps &
  ({ isInvalid?: false; errorMessage?: ErrorMessage } | { isInvalid: boolean; errorMessage: ErrorMessage });

const VALUE_STYLE: Record<TextareaSize, string> = {
  small: textStyles['Body/Small'],
  medium: textStyles['Body/Medium'],
  large: textStyles['Body/Large'],
};

// A multi-line Text Field: the same parts and tokens, with vertical padding and no fixed height.
// The resize grip is the browser's own; the empty resize-handle span only marks its corner for the anatomy.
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
            <span className={styles.resizeHandle} aria-hidden="true" data-part="resize-handle" />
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
