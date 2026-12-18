import type { ReactNode } from 'react';
import {
  ComboBox,
  Group,
  Input,
  type ComboBoxProps,
} from 'react-aria-components';
import { textStyles } from '@total-recall/tokens';
import type { PropValue } from '@total-recall/contracts';
import contract from './Autocomplete.contract.json';
import { IconButton } from '../icon-button/IconButton.tsx';
import { FormLabel } from '../form-label/FormLabel.tsx';
import { FormHelperText, FormValidationMessage, type ErrorMessage } from '../form-helper-text/FormHelperText.tsx';
import { MenuListBox, MenuPopover } from '../menu/Menu.tsx';
import { MenuOption, type MenuOptionProps } from '../menu-item/MenuItem.tsx';
import styles from './Autocomplete.module.css';

export type AutocompleteSize = PropValue<typeof contract, 'size'>;

interface AutocompleteBaseProps<T extends object>
  extends Omit<ComboBoxProps<T>, 'className' | 'style' | 'children' | 'isInvalid' | 'value' | 'defaultValue'> {
  size?: AutocompleteSize;
  /** Visible label above the field. Without one, give the autocomplete an aria-label. */
  label?: ReactNode;
  /** Shown while the field is empty: say what to pick and that typing narrows the list. */
  placeholder?: string;
  /** The chosen option's id; the field shows its text. Use defaultValue to only set how it starts. */
  value?: ComboBoxProps<T>['value'];
  /** The option chosen at the start, by id. */
  defaultValue?: ComboBoxProps<T>['defaultValue'];
  /** Helper text under the field; replaced by the error message while invalid. */
  description?: ReactNode;
  /** Accessible name of the button that opens the full list. */
  openLabel?: string;
  /** AutocompleteOption elements, or a function that renders one per item. */
  children: ReactNode | ((item: T) => ReactNode);
  /** Sets the width from outside (the field fills it); never wider than its parent. */
  className?: string;
}

/**
 * The error is never shown by colour alone (WCAG 1.4.1): an autocomplete that sets isInvalid must
 * have an errorMessage, shown under it with the error icon. Say what to pick; a function gets React
 * Aria's validation result. Without isInvalid it is optional: isRequired and validate bring their
 * own messages.
 */
export type AutocompleteProps<T extends object> = AutocompleteBaseProps<T> &
  ({ isInvalid?: false; errorMessage?: ErrorMessage } | { isInvalid: boolean; errorMessage: ErrorMessage });

// A button inside a field is an Icon Button one size smaller than the field.
const INNER_BUTTON: Record<AutocompleteSize, 'xsmall' | 'small' | 'medium'> = { small: 'xsmall', medium: 'small', large: 'medium' };

const VALUE_STYLE: Record<AutocompleteSize, string> = {
  small: textStyles['Body/Small'],
  medium: textStyles['Body/Medium'],
  large: textStyles['Body/Large'],
};

// React Aria's ComboBox: it filters the options by the typed text (contains, ignoring case) unless
// `items` and `inputValue` are controlled. The chosen option is `value` (its id), React Aria's
// current name (selectedKey is deprecated). Invalid is isInvalid (data-invalid on the root); the
// field (a Group) gets data-hovered and data-focus-within. The list is the Menu surface
// (MenuListBox in a MenuPopover) with MenuOption rows, as in Select.
export function Autocomplete<T extends object>({
  size = contract.props.size.default,
  label,
  placeholder,
  description,
  errorMessage,
  openLabel = 'Show options',
  items,
  children,
  className,
  menuTrigger = 'input',
  ...rest
}: AutocompleteProps<T>) {
  return (
    <ComboBox
      {...rest}
      items={items}
      menuTrigger={menuTrigger}
      className={[styles.autocomplete, className].filter(Boolean).join(' ')}
      data-size={size}
      data-part="container"
    >
      {({ isInvalid, isDisabled }) => (
        <>
          {label != null && label !== '' && (
            <FormLabel size={size} isDisabled={isDisabled} isRequired={rest.isRequired} data-part="label">
              {label}
            </FormLabel>
          )}
          <Group className={styles.field} data-part="field">
            <span className={styles.overlay} data-part="state-overlay" aria-hidden="true" />
            <Input className={[styles.value, VALUE_STYLE[size]].join(' ')} placeholder={placeholder} data-part="value" />
            <IconButton appearance="text" variant="neutral" size={INNER_BUTTON[size]} icon="chevron-down" aria-label={openLabel} className={styles.button} data-part="button" />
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
          <MenuPopover>
            <MenuListBox size={size} data-part="menu">
              {children}
            </MenuListBox>
          </MenuPopover>
        </>
      )}
    </ComboBox>
  );
}

/**
 * One option in an Autocomplete: a MenuOption. Its text is the `children` (also what typing
 * matches); give it an `id` to select it by value. It can show an icon (`icon`).
 */
export function AutocompleteOption(props: Omit<MenuOptionProps, 'className'>) {
  return <MenuOption {...props} data-part="option" />;
}
