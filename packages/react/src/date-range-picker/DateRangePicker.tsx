import type { ReactNode } from 'react';
import {
  DateInput,
  DateSegment,
  Dialog,
  Group,
  DateRangePicker as AriaDateRangePicker,
  type DateRangePickerProps as AriaDateRangePickerProps,
  type DateValue,
  type ValidationResult,
} from 'react-aria-components';
import { textStyles } from '@total-recall/tokens';
import type { PropValue } from '@total-recall/contracts';
import contract from './DateRangePicker.contract.json';
import { IconButton } from '../icon-button/IconButton.tsx';
import { FormLabel } from '../form-label/FormLabel.tsx';
import { FormHelperText, FormValidationMessage } from '../form-helper-text/FormHelperText.tsx';
import { Popover } from '../popover/Popover.tsx';
import { RangeCalendar } from '../range-calendar/RangeCalendar.tsx';
import styles from './DateRangePicker.module.css';

export type DateRangePickerSize = PropValue<typeof contract, 'size'>;

export interface DateRangePickerProps<T extends DateValue> extends Omit<AriaDateRangePickerProps<T>, 'className' | 'style' | 'children'> {
  size?: DateRangePickerSize;
  /** Visible label above the field. Without one, give the field an aria-label. */
  label?: ReactNode;
  /** Helper text under the field; replaced by the error message while the field is invalid. */
  description?: ReactNode;
  /** Shown under the field while it is invalid: say what is allowed. A function gets the validation result. */
  errorMessage?: ReactNode | ((validation: ValidationResult) => ReactNode);
  /** Accessible name of the button that opens the calendar. */
  calendarLabel?: string;
  className?: string;
}

// A button inside a field is an Icon Button one size smaller than the field.
const INNER_BUTTON: Record<DateRangePickerSize, 'xsmall' | 'small' | 'medium'> = { small: 'xsmall', medium: 'small', large: 'medium' };

const VALUE_STYLE: Record<DateRangePickerSize, string> = {
  small: textStyles['Body/Small'],
  medium: textStyles['Body/Medium'],
  large: textStyles['Body/Large'],
};

/**
 * React Aria's DateRangePicker: two Date Fields (start and end) and a button that opens a Range Calendar in a
 * Popover. value / defaultValue / onChange, minValue / maxValue, isDateUnavailable, granularity,
 * isOpen / onOpenChange, shouldCloseOnSelect, firstDayOfWeek, allowsNonContiguousRanges, isRequired, isDisabled,
 * isReadOnly, isInvalid and validate work as in React Aria.
 */
export function DateRangePicker<T extends DateValue>({
  size = contract.props.size.default,
  label,
  description,
  errorMessage,
  calendarLabel = 'Open calendar',
  className,
  ...rest
}: DateRangePickerProps<T>) {
  return (
    <AriaDateRangePicker {...rest} className={[styles.field, className].filter(Boolean).join(' ')} data-size={size} data-part="container">
      {({ isInvalid, isDisabled }) => (
        <>
          {label != null && label !== '' && (
            <FormLabel size={size} isDisabled={isDisabled} isRequired={rest.isRequired} data-part="label">
              {label}
            </FormLabel>
          )}
          <Group className={styles.box} data-part="field">
            <span className={styles.overlay} data-part="state-overlay" aria-hidden="true" />
            <DateInput slot="start" className={[styles.input, VALUE_STYLE[size]].join(' ')}>
              {(segment) => <DateSegment segment={segment} className={styles.segment} data-part="segment" />}
            </DateInput>
            <span className={[styles.separator, VALUE_STYLE[size]].join(' ')} data-part="separator" aria-hidden="true">
              –
            </span>
            <DateInput slot="end" className={[styles.input, VALUE_STYLE[size]].join(' ')}>
              {(segment) => <DateSegment segment={segment} className={styles.segment} data-part="segment" />}
            </DateInput>
            <IconButton appearance="text" variant="neutral" size={INNER_BUTTON[size]} icon="calendar" aria-label={calendarLabel} className={styles.button} data-part="button" />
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
          <Popover size={size} placement="bottom start" data-part="popover">
            <Dialog aria-label={typeof label === 'string' ? label : undefined}>
              <RangeCalendar size={size} data-part="calendar" />
            </Dialog>
          </Popover>
        </>
      )}
    </AriaDateRangePicker>
  );
}
