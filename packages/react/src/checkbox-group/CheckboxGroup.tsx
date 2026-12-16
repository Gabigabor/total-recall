import { createContext, useContext, type ReactNode } from 'react';
import { CheckboxGroup as AriaCheckboxGroup, type CheckboxGroupProps as AriaCheckboxGroupProps } from 'react-aria-components';
import type { PropValue } from '@total-recall/contracts';
import contract from './CheckboxGroup.contract.json';
import { FormLabel } from '../form-label/FormLabel.tsx';
import { FormHelperText, FormValidationMessage, type ErrorMessage } from '../form-helper-text/FormHelperText.tsx';
import styles from './CheckboxGroup.module.css';

export type CheckboxGroupSize = PropValue<typeof contract, 'size'>;

/** What a group gives the Checkboxes inside it: the size and the "item" part name. */
export const CheckboxGroupContext = createContext<{ size: CheckboxGroupSize; itemProps?: { 'data-part': string } } | null>(null);
export const useCheckboxGroupContext = () => useContext(CheckboxGroupContext);

const ITEM_PART = { 'data-part': 'item' } as const;

interface CheckboxGroupBaseProps extends Omit<AriaCheckboxGroupProps, 'className' | 'style' | 'children' | 'isInvalid'> {
  /** Size of the label, the Checkboxes and the gaps. */
  size?: CheckboxGroupSize;
  /** Visible label above the options. Without one, give the group an aria-label. */
  label?: ReactNode;
  /** Helper text under the options; replaced by the error message while the group is invalid. */
  description?: ReactNode;
  /** A list (vertical, the default) or a row (horizontal). */
  orientation?: 'vertical' | 'horizontal';
  /** The Checkbox items. */
  children?: ReactNode;
  className?: string;
}

/**
 * The error is never shown by colour alone (WCAG 1.4.1): a group that sets isInvalid must have an
 * errorMessage, shown under the options with the error icon. Say how to fix it. Without isInvalid
 * it is optional: isRequired and validate bring their own messages.
 */
export type CheckboxGroupProps = CheckboxGroupBaseProps &
  ({ isInvalid?: false; errorMessage?: ErrorMessage } | { isInvalid: boolean; errorMessage: ErrorMessage });

// Invalid and Disabled are React Aria props; React Aria reflects them as data-invalid and
// data-disabled, and passes them to every
// Checkbox. Label, hint and validation message are the FormLabel and FormHelperText building blocks.
export function CheckboxGroup({
  size = contract.props.size.default,
  orientation = contract.props.orientation.default,
  label,
  description,
  errorMessage,
  children,
  className,
  ...rest
}: CheckboxGroupProps) {
  return (
    <AriaCheckboxGroup
      {...rest}
      className={[styles.group, className].filter(Boolean).join(' ')}
      data-size={size}
      data-part="container"
    >
      {({ isInvalid, isDisabled }) => (
        <CheckboxGroupContext.Provider value={{ size, itemProps: ITEM_PART }}>
          {label != null && label !== '' && (
            <FormLabel size={size} isDisabled={isDisabled} isRequired={rest.isRequired} data-part="label">
              {label}
            </FormLabel>
          )}
          <div className={styles.items} data-orientation={orientation} data-part="items">
            {children}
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
        </CheckboxGroupContext.Provider>
      )}
    </AriaCheckboxGroup>
  );
}
