import type { ReactNode } from 'react';
import {
  FieldError,
  Group,
  Input,
  Label,
  Text,
  TextField as AriaTextField,
  type TextFieldProps as AriaTextFieldProps,
} from 'react-aria-components';
import { textStyles } from '@updown/tokens';
import type { PropValue } from '@updown/contracts';
import contract from './TextField.contract.json';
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
  /** Shown under the field while it is invalid: say how to fix the value. */
  errorMessage?: ReactNode;
  className?: string;
}

const LABEL_STYLE: Record<TextFieldSize, string> = {
  small: textStyles['Label/Small'],
  medium: textStyles['Label/Medium'],
  large: textStyles['Label/Large'],
};
const VALUE_STYLE: Record<TextFieldSize, string> = {
  small: textStyles['Body/Small'],
  medium: textStyles['Body/Medium'],
  large: textStyles['Body/Large'],
};

// Invalid is React Aria's isInvalid; React Aria reflects it as data-invalid on the root, and the
// field (a Group) gets data-hovered and data-focus-within.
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
      {label != null && label !== '' && (
        <Label className={LABEL_STYLE[size]} data-part="label">
          {label}
        </Label>
      )}
      <Group className={styles.field} data-part="field">
        <span className={styles.overlay} data-part="state-overlay" aria-hidden="true" />
        <Input className={[styles.value, VALUE_STYLE[size]].join(' ')} placeholder={placeholder} data-part="value" />
        <span className={styles.focusRing} data-part="focus-ring" aria-hidden="true" />
      </Group>
      {description != null && (
        <Text slot="description" className={[styles.description, textStyles['Body/Small']].join(' ')} data-part="description">
          {description}
        </Text>
      )}
      <FieldError className={[styles.error, textStyles['Body/Small']].join(' ')} data-part="error-message">
        {errorMessage}
      </FieldError>
    </AriaTextField>
  );
}
