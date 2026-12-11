import type { ReactNode } from 'react';
import {
  Button,
  Select as AriaSelect,
  SelectValue,
  type SelectProps as AriaSelectProps,
  type ValidationResult,
} from 'react-aria-components';
import { textStyles } from '@total-recall/tokens';
import type { PropValue } from '@total-recall/contracts';
import { Icon } from '@total-recall/icons';
import contract from './Select.contract.json';
import { FormLabel } from '../form-label/FormLabel.tsx';
import { FormHelperText, FormValidationMessage } from '../form-helper-text/FormHelperText.tsx';
import { MenuListBox, MenuPopover } from '../menu/Menu.tsx';
import { MenuOption, type MenuOptionProps } from '../menu-item/MenuItem.tsx';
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

// Invalid is React Aria's isInvalid (data-invalid on the root). The field is a Button, so it gets
// data-hovered, data-pressed and data-focus-visible. Label, hint and validation message are the
// FormLabel and FormHelperText building blocks; the list is the Menu surface (MenuListBox in a
// MenuPopover) with MenuOption rows.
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
      {({ isInvalid, isDisabled }) => (
        <>
          {label != null && label !== '' && (
            <FormLabel size={size} isDisabled={isDisabled} isRequired={rest.isRequired} data-part="label">
              {label}
            </FormLabel>
          )}
          <Button className={styles.field} data-part="field">
            <span className={styles.overlay} data-part="state-overlay" aria-hidden="true" />
            <SelectValue className={[styles.value, VALUE_STYLE[size]].join(' ')} data-part="value" />
            <span className={styles.icon} data-part="icon" aria-hidden="true">
              <Icon name="chevron-down" />
            </span>
            <span className={styles.focusRing} data-part="focus-ring" aria-hidden="true" />
          </Button>
          {isInvalid ? (
            <FormValidationMessage errorMessage={errorMessage} isDisabled={isDisabled} data-part="error-message" />
          ) : (
            description != null && (
              <FormHelperText isDisabled={isDisabled} data-part="description">
                {description}
              </FormHelperText>
            )
          )}
          <MenuPopover>
            <MenuListBox items={items} size={size} data-part="menu">
              {children}
            </MenuListBox>
          </MenuPopover>
        </>
      )}
    </AriaSelect>
  );
}

/**
 * One option in a Select: a MenuOption. Its text is the `children`; give it an `id` to select it
 * by value. It can show an icon (`icon`), and the selected option shows a check mark.
 */
export function SelectOption(props: Omit<MenuOptionProps, 'className'>) {
  return <MenuOption {...props} data-part="option" />;
}
