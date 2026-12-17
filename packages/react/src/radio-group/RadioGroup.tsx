import { createContext, useContext, type ReactNode } from 'react';
import { RadioGroup as AriaRadioGroup, type RadioGroupProps as AriaRadioGroupProps } from 'react-aria-components';
import type { PropValue } from '@total-recall/contracts';
import contract from './RadioGroup.contract.json';
import { FormLabel } from '../form-label/FormLabel.tsx';
import { FormHelperText, FormValidationMessage, type ErrorMessage } from '../form-helper-text/FormHelperText.tsx';
import styles from './RadioGroup.module.css';

export type RadioGroupSize = PropValue<typeof contract, 'size'>;

/** What a group gives the Radios inside it: the size and the "item" part name. */
export const RadioGroupContext = createContext<{ size: RadioGroupSize; itemProps: { 'data-part': string } } | null>(null);
export const useRadioGroupContext = () => useContext(RadioGroupContext);

const ITEM_PART = { 'data-part': 'item' } as const;

interface RadioGroupBaseProps extends Omit<AriaRadioGroupProps, 'className' | 'style' | 'children' | 'isInvalid'> {
  /** Size of the label, the Radios and the gaps. */
  size?: RadioGroupSize;
  /** The option chosen at the start: its value. Without it, no option is. Leave it out for a payment method or consent. */
  defaultValue?: string | null;
  /** Visible label above the options. Without one, give the group an aria-label. */
  label?: ReactNode;
  /** Helper text under the options; replaced by the error message while the group is invalid. */
  description?: ReactNode;
  /** The Radio items. */
  children?: ReactNode;
  className?: string;
}

/**
 * The error is never shown by colour alone (WCAG 1.4.1): a group that sets isInvalid must have an
 * errorMessage, shown under the options with the error icon. Say how to fix it. Without isInvalid
 * it is optional: isRequired and validate bring their own messages.
 */
export type RadioGroupProps = RadioGroupBaseProps &
  ({ isInvalid?: false; errorMessage?: ErrorMessage } | { isInvalid: boolean; errorMessage: ErrorMessage });

// orientation, isInvalid and isDisabled are React Aria props; React Aria reflects them as
// data-orientation, data-invalid and data-disabled, and passes isInvalid and isDisabled to every
// Radio. Label, hint and validation message are the FormLabel and FormHelperText building blocks.
export function RadioGroup({
  size = contract.props.size.default,
  orientation = contract.props.orientation.default,
  label,
  description,
  errorMessage,
  children,
  className,
  ...rest
}: RadioGroupProps) {
  return (
    <AriaRadioGroup
      {...rest}
      orientation={orientation}
      className={[styles.group, className].filter(Boolean).join(' ')}
      data-size={size}
      data-part="container"
    >
      {({ isInvalid, isDisabled }) => (
        <RadioGroupContext.Provider value={{ size, itemProps: ITEM_PART }}>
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
        </RadioGroupContext.Provider>
      )}
    </AriaRadioGroup>
  );
}
