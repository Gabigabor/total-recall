import type { ReactNode } from 'react';
import { Group, Input, TextField as AriaTextField, type TextFieldProps as AriaTextFieldProps } from 'react-aria-components';
import { textStyles } from '@total-recall/tokens';
import type { PropValue } from '@total-recall/contracts';
import contract from './TextField.contract.json';
import { FormLabel } from '../form-label/FormLabel.tsx';
import { FormHelperText, FormValidationMessage, type ErrorMessage } from '../form-helper-text/FormHelperText.tsx';
import styles from './TextField.module.css';

export type TextFieldSize = PropValue<typeof contract, 'size'>;

interface TextFieldBaseProps extends Omit<AriaTextFieldProps, 'className' | 'style' | 'children' | 'isInvalid'> {
  size?: TextFieldSize;
  /** Visible label above the field. Without one, give the field an aria-label. */
  label?: ReactNode;
  /** Example value shown while the field is empty. Never a replacement for the label. */
  placeholder?: string;
  /** The text in the field. Use defaultValue to only set how it starts. */
  value?: string;
  /** Helper text under the field; replaced by the error message while the field is invalid. */
  description?: ReactNode;
  className?: string;
}

/**
 * The error is never shown by colour alone (WCAG 1.4.1): a field that sets isInvalid must have an
 * errorMessage, shown under it with the error icon. Say how to fix the value; a function gets React
 * Aria's validation result. Without isInvalid it is optional: isRequired and validate bring their
 * own messages.
 */
export type TextFieldProps = TextFieldBaseProps &
  ({ isInvalid?: false; errorMessage?: ErrorMessage } | { isInvalid: boolean; errorMessage: ErrorMessage });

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
      {({ isInvalid, isDisabled }) => (
        <>
          {label != null && label !== '' && (
            <FormLabel size={size} isDisabled={isDisabled} isRequired={rest.isRequired} data-part="label">
              {label}
            </FormLabel>
          )}
          <Group className={styles.field} data-part="field">
            <span className={styles.overlay} data-part="state-overlay" aria-hidden="true" />
            <Input className={[styles.value, VALUE_STYLE[size]].join(' ')} placeholder={placeholder} data-part="value" />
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
