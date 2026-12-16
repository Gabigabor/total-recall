import type { ReactNode } from 'react';
import { CheckboxButton, CheckboxField, type CheckboxFieldProps } from 'react-aria-components';
import type { PropValue } from '@total-recall/contracts';
import { Icon } from '@total-recall/icons';
import contract from './Checkbox.contract.json';
import { ControlLabel } from '../control-label/ControlLabel.tsx';
import { FormValidationMessage, type ErrorMessage } from '../form-helper-text/FormHelperText.tsx';
import { useCheckboxGroupContext } from '../checkbox-group/CheckboxGroup.tsx';
import styles from './Checkbox.module.css';

export type CheckboxSize = PropValue<typeof contract, 'size'>;

interface CheckboxBaseProps extends Omit<CheckboxFieldProps, 'className' | 'style' | 'children' | 'isInvalid'> {
  /** Inside a Checkbox Group it follows the group’s size; set it only for a different one. */
  size?: CheckboxSize;
  /** The label. Without one, give the checkbox an aria-label. */
  children?: ReactNode;
  className?: string;
}

/**
 * The error is never shown by colour alone (WCAG 1.4.1): a checkbox that sets isInvalid must have an
 * errorMessage, shown under it with the error icon. Say how to fix it. Without isInvalid it is
 * optional: isRequired and validate bring their own messages. Inside a Checkbox Group the group
 * shows the message, once for all its options.
 */
export type CheckboxProps = CheckboxBaseProps &
  ({ isInvalid?: false; errorMessage?: ErrorMessage } | { isInvalid: boolean; errorMessage: ErrorMessage });

// Checked, Indeterminate and Invalid are React Aria props (isSelected, isIndeterminate,
// isInvalid); React Aria reflects them as data-selected, data-indeterminate and data-invalid.
// CheckboxField links the error message to the checkbox (aria-describedby); CheckboxButton is the
// clickable label. The label is the ControlLabel building block, the message FormHelperText.
// A parent can pass data-part with its own anatomy name (e.g. "checkbox" in a Table); a Checkbox Group names it "item".
export function Checkbox({ size: sizeProp, children, errorMessage, className, ...rest }: CheckboxProps) {
  const group = useCheckboxGroupContext();
  const size = sizeProp ?? group?.size ?? contract.props.size.default;
  return (
    <CheckboxField data-part="container" {...group?.itemProps} {...rest} className={[styles.container, className].filter(Boolean).join(' ')} data-size={size}>
      {({ isInvalid, isDisabled }) => (
        <>
          <CheckboxButton className={styles.control} data-part="control" data-size={size}>
            {({ isSelected, isIndeterminate }) => (
              <>
                <span className={styles.box} data-part="box" aria-hidden="true">
                  <span className={styles.overlay} data-part="state-overlay" />
                  <span className={styles.mark} data-part="mark">
                    {isIndeterminate ? <Icon name="remove" /> : isSelected ? <Icon name="check" /> : null}
                  </span>
                  <span className={styles.focusRing} data-part="focus-ring" />
                </span>
                {children != null && (
                  <ControlLabel size={size} isDisabled={isDisabled} isRequired={rest.isRequired} data-part="label">
                    {children}
                  </ControlLabel>
                )}
              </>
            )}
          </CheckboxButton>
          {isInvalid && !group && (
            <FormValidationMessage errorMessage={errorMessage} isDisabled={isDisabled} data-part="error-message" />
          )}
        </>
      )}
    </CheckboxField>
  );
}
