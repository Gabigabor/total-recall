import type { ReactNode } from 'react';
import {
  RangeCalendar as AriaRangeCalendar,
  CalendarCell,
  CalendarGrid,
  CalendarGridBody,
  CalendarGridHeader,
  CalendarHeaderCell,
  Heading,
  type RangeCalendarProps as AriaRangeCalendarProps,
  type DateValue,
} from 'react-aria-components';
import { getLocalTimeZone, isToday, type CalendarDate } from '@internationalized/date';
import { textStyles } from '@total-recall/tokens';
import type { PropValue } from '@total-recall/contracts';
import contract from './RangeCalendar.contract.json';
import { IconButton } from '../icon-button/IconButton.tsx';
import { FormHelperText } from '../form-helper-text/FormHelperText.tsx';
import styles from './RangeCalendar.module.css';

export type RangeCalendarSize = PropValue<typeof contract, 'size'>;

export interface RangeCalendarProps<T extends DateValue> extends Omit<AriaRangeCalendarProps<T>, 'className' | 'style'> {
  size?: RangeCalendarSize;
  /** Shown under the grid while isInvalid (e.g. a chosen date that isn’t allowed). */
  errorMessage?: ReactNode;
  /** Accessible names of the month buttons. */
  previousLabel?: string;
  nextLabel?: string;
  className?: string;
}

const TITLE_STYLE: Record<RangeCalendarSize, string> = {
  small: textStyles['Label/Small'],
  medium: textStyles['Label/Medium'],
  large: textStyles['Label/Large'],
};
const DAY_STYLE: Record<RangeCalendarSize, string> = {
  small: textStyles['Body/Small'],
  medium: textStyles['Body/Medium'],
  large: textStyles['Body/Large'],
};

/**
 * React Aria's RangeCalendar with Total Recall's styles: value / defaultValue / onChange, minValue and
 * maxValue, isDateUnavailable, isDisabled, isReadOnly, isInvalid, focusedValue, visibleDuration
 * and firstDayOfWeek, allowsNonContiguousRanges work as in React Aria. The month and weekday
 * names, and the first day of the week, follow the locale (I18nProvider, or the browser).
 */
export function RangeCalendar<T extends DateValue>({
  size = contract.props.size.default,
  errorMessage,
  previousLabel = 'Previous month',
  nextLabel = 'Next month',
  className,
  ...rest
}: RangeCalendarProps<T>) {
  return (
    <AriaRangeCalendar
      data-part="container"
      {...rest}
      className={[styles.calendar, className].filter(Boolean).join(' ')}
      data-size={size}
    >
      {({ isInvalid }) => (
        <>
          <div className={styles.header} data-part="header">
            <IconButton slot="previous" appearance="text" variant="neutral" size={size} icon="chevron-left" aria-label={previousLabel} data-part="previous" />
            <Heading className={[styles.title, TITLE_STYLE[size]].join(' ')} data-part="title" />
            <IconButton slot="next" appearance="text" variant="neutral" size={size} icon="chevron-right" aria-label={nextLabel} data-part="next" />
          </div>
          <CalendarGrid className={styles.grid} data-part="grid">
            <CalendarGridHeader>
              {(day) => (
                <CalendarHeaderCell className={[styles.weekday, textStyles['Label/Small']].join(' ')} data-part="weekday">
                  {day}
                </CalendarHeaderCell>
              )}
            </CalendarGridHeader>
            <CalendarGridBody>
              {(date) => <Day date={date} size={size} />}
            </CalendarGridBody>
          </CalendarGrid>
          {isInvalid && errorMessage != null && (
            <FormHelperText isInvalid data-part="error-message">
              {errorMessage}
            </FormHelperText>
          )}
        </>
      )}
    </AriaRangeCalendar>
  );
}

/** One day, shaped like an Icon Button, with its state overlay and focus ring; today has a border. */
function Day({ date, size }: { date: CalendarDate; size: RangeCalendarSize }) {
  return (
    <CalendarCell
      date={date}
      className={[styles.cell, DAY_STYLE[size]].join(' ')}
      data-today={isToday(date, getLocalTimeZone()) || undefined}
      data-part="cell"
    >
      {({ formattedDate }) => (
        <>
          <span className={styles.overlay} data-part="state-overlay" aria-hidden="true" />
          <span className={styles.label}>{formattedDate}</span>
          <span className={styles.focusRing} data-part="focus-ring" aria-hidden="true" />
        </>
      )}
    </CalendarCell>
  );
}
