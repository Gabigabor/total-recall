import { createContext, useContext, type ReactNode } from 'react';
import { RadioGroup as AriaRadioGroup, type RadioGroupProps as AriaRadioGroupProps, type ValidationResult } from 'react-aria-components';
import type { PropValue } from '@total-recall/contracts';
import contract from './RadioGroup.contract.json';
import { FormLabel } from '../form-label/FormLabel.tsx';
import { FormHelperText, FormValidationMessage } from '../form-helper-text/FormHelperText.tsx';
import styles from './RadioGroup.module.css';

export type RadioGroupSize = PropValue<typeof contract, 'size'>;

/** The group's size, read by the Radioes inside it. */
export const RadioGroupContext = createContext<{ size: RadioGroupSize } | null>(null);
export const useRadioGroupContext = () => useContext(RadioGroupContext);

export interface RadioGroupProps extends Omit<AriaRadioGroupProps, 'className' | 'style' | 'children'> {
  /** Size of the label, the Radioes and the gaps. */
  size?: RadioGroupSize;
  /** Visible label above the options. Without one, give the group an aria-label. */
  label?: ReactNode;
  /** Helper text under the options; replaced by the error message while the group is invalid. */
  description?: ReactNode;
  /** Shown under the options while the group is invalid: say how to fix it. */
  errorMessage?: ReactNode | ((validation: ValidationResult) => ReactNode);
  /** The Radio items. */
  children?: ReactNode;
  className?: string;
}

// Orientation, Invalid and Disabled are React Aria props; React Aria reflects them as
// data-orientation, data-invalid and data-disabled, and passes Invalid and Disabled to every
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
        <RadioGroupContext.Provider value={{ size }}>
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
