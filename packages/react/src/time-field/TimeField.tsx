import type { ReactNode } from 'react';
import {
  DateInput,
  DateSegment,
  TimeField as AriaTimeField,
  type TimeFieldProps as AriaTimeFieldProps,
  type TimeValue,
  type ValidationResult,
} from 'react-aria-components';
import { textStyles } from '@total-recall/tokens';
import type { PropValue } from '@total-recall/contracts';
import contract from './TimeField.contract.json';
import { FormLabel } from '../form-label/FormLabel.tsx';
import { FormHelperText, FormValidationMessage } from '../form-helper-text/FormHelperText.tsx';
import styles from './TimeField.module.css';

export type TimeFieldSize = PropValue<typeof contract, 'size'>;

export interface TimeFieldProps<T extends TimeValue> extends Omit<AriaTimeFieldProps<T>, 'className' | 'style' | 'children'> {
  size?: TimeFieldSize;
  /** Visible label above the field. Without one, give the field an aria-label. */
  label?: ReactNode;
  /** Helper text under the field; replaced by the error message while the field is invalid. */
  description?: ReactNode;
  /** Shown under the field while it is invalid: say what is allowed. A function gets the validation result. */
  errorMessage?: ReactNode | ((validation: ValidationResult) => ReactNode);
  className?: string;
}

const VALUE_STYLE: Record<TimeFieldSize, string> = {
  small: textStyles['Body/Small'],
  medium: textStyles['Body/Medium'],
  large: textStyles['Body/Large'],
};

/**
 * React Aria's TimeField with the Text Field's look: value / defaultValue / onChange, granularity (hour, minute, second), minValue / maxValue, placeholderValue, hourCycle (12 or 24), hideTimeZone,
 * isRequired, isDisabled, isReadOnly, isInvalid and validate work as in React Aria. Segment
 * order and separators follow the locale.
 */
export function TimeField<T extends TimeValue>({
  size = contract.props.size.default,
  label,
  description,
  errorMessage,
  className,
  ...rest
}: TimeFieldProps<T>) {
  return (
    <AriaTimeField {...rest} className={[styles.field, className].filter(Boolean).join(' ')} data-size={size} data-part="container">
      {({ isInvalid, isDisabled }) => (
        <>
          {label != null && label !== '' && (
            <FormLabel size={size} isDisabled={isDisabled} isRequired={rest.isRequired} data-part="label">
              {label}
            </FormLabel>
          )}
          <div className={styles.box} data-part="field">
            <span className={styles.overlay} data-part="state-overlay" aria-hidden="true" />
            <DateInput className={[styles.input, VALUE_STYLE[size]].join(' ')}>
              {(segment) => <DateSegment segment={segment} className={styles.segment} data-part="segment" />}
            </DateInput>
            <span className={styles.focusRing} data-part="focus-ring" aria-hidden="true" />
          </div>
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
    </AriaTimeField>
  );
}
