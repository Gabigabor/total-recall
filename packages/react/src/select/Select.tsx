import type { ReactNode } from 'react';
import {
  Button,
  ListBox,
  ListBoxItem,
  Popover,
  Select as AriaSelect,
  SelectValue,
  type ListBoxItemProps,
  type SelectProps as AriaSelectProps,
  type ValidationResult,
} from 'react-aria-components';
import { textStyles } from '@updown/tokens';
import type { PropValue } from '@updown/contracts';
import contract from './Select.contract.json';
import { FormLabel } from '../form-label/FormLabel.tsx';
import { FormHelperText } from '../form-helper-text/FormHelperText.tsx';
import styles from './Select.module.css';

export type SelectSize = PropValue<typeof contract, 'size'>;

export interface SelectProps<T extends object> extends Omit<AriaSelectProps<T>, 'className' | 'style' | 'children'> {
  size?: SelectSize;
  /** Visible label above the field. Without one, give the select an aria-label. */
  label?: ReactNode;
  /** Shown in the field while nothing is selected: say what to choose. */
  placeholder?: string;
  /** Helper text under the field; replaced by the error message while invalid. */
  description?: ReactNode;
  /** Shown under the field while invalid: say what to choose. A function gets the validation result. */
  errorMessage?: ReactNode | ((validation: ValidationResult) => ReactNode);
  /** Options for a dynamic list; render each with `children` as a function. */
  items?: Iterable<T>;
  /** SelectOption elements, or a function that renders one per item. */
  children: ReactNode | ((item: T) => ReactNode);
  className?: string;
}

const VALUE_STYLE: Record<SelectSize, string> = {
  small: textStyles['Body/Small'],
  medium: textStyles['Body/Medium'],
  large: textStyles['Body/Large'],
};

const Chevron = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

// Invalid is React Aria's isInvalid (data-invalid on the root). The field is a Button, so it gets
// data-hovered, data-pressed and data-focus-visible. The list opens in a Popover (a portal), so it
// carries data-size itself. Label, hint and validation message are the FormLabel and
// FormHelperText building blocks.
export function Select<T extends object>({
  size = contract.props.size.default,
  label,
  placeholder,
  description,
  errorMessage,
  items,
  children,
  className,
  ...rest
}: SelectProps<T>) {
  return (
    <AriaSelect {...rest} placeholder={placeholder} className={[styles.select, className].filter(Boolean).join(' ')} data-size={size} data-part="container">
      {({ isInvalid, isDisabled, validation }) => (
        <>
          {label != null && label !== '' && (
            <FormLabel size={size} isDisabled={isDisabled} data-part="label">
              {label}
            </FormLabel>
          )}
          <Button className={styles.field} data-part="field">
            <span className={styles.overlay} data-part="state-overlay" aria-hidden="true" />
            <SelectValue className={[styles.value, VALUE_STYLE[size]].join(' ')} data-part="value" />
            <span className={styles.icon} data-part="icon" aria-hidden="true">
              <Chevron />
            </span>
            <span className={styles.focusRing} data-part="focus-ring" aria-hidden="true" />
          </Button>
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
          <Popover className={styles.menu} data-size={size} data-part="menu">
            <ListBox items={items} className={[styles.list, VALUE_STYLE[size]].join(' ')}>
              {children}
            </ListBox>
          </Popover>
        </>
      )}
    </AriaSelect>
  );
}

/** One option in a Select. Its text is the `children`; give it an `id` to select it by value. */
export function SelectOption(props: Omit<ListBoxItemProps, 'className' | 'style'>) {
  return <ListBoxItem {...props} className={styles.option} data-part="option" />;
}
