import { useContext, type ReactNode } from 'react';
import {
  Button,
  Select as AriaSelect,
  SelectStateContext,
  SelectValue,
  type SelectProps as AriaSelectProps,
} from 'react-aria-components';
import { textStyles } from '@total-recall/tokens';
import type { PropValue } from '@total-recall/contracts';
import { Icon } from '@total-recall/icons';
import contract from './Select.contract.json';
import { FormLabel } from '../form-label/FormLabel.tsx';
import { FormHelperText, FormValidationMessage, type ErrorMessage } from '../form-helper-text/FormHelperText.tsx';
import { MenuListBox, MenuPopover } from '../menu/Menu.tsx';
import { MenuOption, type MenuOptionProps } from '../menu-item/MenuItem.tsx';
import styles from './Select.module.css';

export type SelectSize = PropValue<typeof contract, 'size'>;

interface SelectBaseProps<T extends object> extends Omit<AriaSelectProps<T>, 'className' | 'style' | 'children' | 'isInvalid'> {
  size?: SelectSize;
  /** Visible label above the field. Without one, give the select an aria-label. */
  label?: ReactNode;
  /** Shown in the field while nothing is chosen: say what to choose. */
  placeholder?: string;
  /** The chosen option's id. Use defaultValue to only set how it starts. */
  value?: AriaSelectProps<T>['value'];
  /** Helper text under the field; replaced by the error message while invalid. */
  description?: ReactNode;
  /** Options for a dynamic list; render each with `children` as a function. */
  items?: Iterable<T>;
  /** SelectOption elements, or a function that renders one per item. */
  children: ReactNode | ((item: T) => ReactNode);
  /** Sets the width from outside (the field fills it); never wider than its parent. */
  className?: string;
}

/**
 * The error is never shown by colour alone (WCAG 1.4.1): a select that sets isInvalid must have an
 * errorMessage, shown under it with the error icon. Say what to choose; a function gets React Aria's
 * validation result. Without isInvalid it is optional: isRequired and validate bring their own messages.
 */
export type SelectProps<T extends object> = SelectBaseProps<T> &
  ({ isInvalid?: false; errorMessage?: ErrorMessage } | { isInvalid: boolean; errorMessage: ErrorMessage });

const VALUE_STYLE: Record<SelectSize, string> = {
  small: textStyles['Body/Small'],
  medium: textStyles['Body/Medium'],
  large: textStyles['Body/Large'],
};

// The field is as wide as its longest option (and the placeholder), so choosing another never moves it:
// every option's text sits, invisible, in the same grid cell as the value. In a narrower space the value
// is cut off with an ellipsis.
function OptionSizer({ placeholder }: { placeholder?: string }) {
  const state = useContext(SelectStateContext);
  const collection = state?.collection;
  const texts = new Set<string>(placeholder ? [placeholder] : []);
  if (collection) {
    for (const node of collection) {
      if (node.type === 'section') for (const child of collection.getChildren?.(node.key) ?? []) texts.add(child.textValue);
      else texts.add(node.textValue);
    }
  }
  return (
    <>
      {[...texts].map((text) => (
        <span key={text} className={styles.sizer} aria-hidden="true">
          {text}
        </span>
      ))}
    </>
  );
}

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
            <span className={[styles.valueStack, VALUE_STYLE[size]].join(' ')}>
              <SelectValue className={styles.value} data-part="value" />
              <OptionSizer placeholder={placeholder} />
            </span>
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
