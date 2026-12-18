import type { ReactNode } from 'react';
import {
  ListBoxItem,
  MenuItem as AriaMenuItem,
  type ListBoxItemProps,
  type MenuItemProps as AriaMenuItemProps,
} from 'react-aria-components';
import { textStyles } from '@total-recall/tokens';
import type { PropValue } from '@total-recall/contracts';
import { Icon, renderIconSlot, type IconSlot } from '@total-recall/icons';
import contract from './MenuItem.contract.json';
import { useMenuContext } from '../menu/Menu.tsx';
import styles from './MenuItem.module.css';

export type MenuItemSize = PropValue<typeof contract, 'size'>;
export type MenuItemVariant = PropValue<typeof contract, 'variant'>;

interface ItemLook {
  /** Inside a Menu it follows the Menu’s size; set it only for a different one. */
  size?: MenuItemSize;
  /** Destructive for actions that delete or can’t be undone. */
  variant?: MenuItemVariant;
  /** Icon before the text: a name from icons.json (e.g. 'edit'), or a React element. Decorative. */
  icon?: IconSlot;
  /** The item’s text. */
  children?: ReactNode;
  className?: string;
}

export interface MenuItemProps extends Omit<AriaMenuItemProps, 'className' | 'style' | 'children'>, ItemLook {}
export interface MenuOptionProps extends Omit<ListBoxItemProps, 'className' | 'style' | 'children'>, ItemLook {}

const LABEL_STYLE: Record<MenuItemSize, string> = {
  small: textStyles['Body/Small'],
  medium: textStyles['Body/Medium'],
  large: textStyles['Body/Large'],
};

function useLook({ size, variant = contract.props.variant.default, className, children }: ItemLook) {
  const menu = useMenuContext();
  const resolved = size ?? menu?.size ?? contract.props.size.default;
  return {
    size: resolved,
    root: {
      // The Menu marks its items as data-part="item"; a parent can pass its own (Select: "option").
      ...menu?.itemProps,
      className: [styles.item, className].filter(Boolean).join(' '),
      'data-size': resolved,
      'data-variant': variant,
      textValue: typeof children === 'string' ? children : undefined,
    },
  };
}

interface ContentProps {
  size: MenuItemSize;
  icon?: IconSlot;
  isSelected: boolean;
  hasSubmenu: boolean;
  children?: ReactNode;
}

function Content({ size, icon, isSelected, hasSubmenu, children }: ContentProps) {
  return (
    <>
      <span className={styles.overlay} data-part="state-overlay" aria-hidden="true" />
      {icon != null && (
        <span className={styles.icon} data-part="icon" aria-hidden="true">
          {renderIconSlot(icon)}
        </span>
      )}
      <span className={[styles.label, LABEL_STYLE[size]].join(' ')} data-part="label">
        {children}
      </span>
      {isSelected && (
        <span className={styles.check} data-part="check" aria-hidden="true">
          <Icon name="check" />
        </span>
      )}
      {hasSubmenu && (
        <span className={styles.submenu} data-part="submenu-icon" aria-hidden="true">
          <Icon name="chevron-right" />
        </span>
      )}
    </>
  );
}

/**
 * An action in a Menu (Edit, Copy, Delete…). With the Menu’s selectionMode it can be selected; inside a
 * SubmenuTrigger it opens a submenu and shows a chevron.
 */
export function MenuItem({ size, variant, icon, children, className, ...rest }: MenuItemProps) {
  const look = useLook({ size, variant, className, children });
  return (
    <AriaMenuItem data-part="container" {...look.root} {...rest}>
      {({ isSelected, hasSubmenu }) => (
        <Content size={look.size} icon={icon} isSelected={isSelected} hasSubmenu={hasSubmenu}>
          {children}
        </Content>
      )}
    </AriaMenuItem>
  );
}

/** An option in a MenuListBox (what a Select opens). Selected options show the check mark. */
export function MenuOption({ size, variant, icon, children, className, ...rest }: MenuOptionProps) {
  const look = useLook({ size, variant, className, children });
  return (
    <ListBoxItem data-part="container" {...look.root} {...rest}>
      {({ isSelected }) => (
        <Content size={look.size} icon={icon} isSelected={isSelected} hasSubmenu={false}>
          {children}
        </Content>
      )}
    </ListBoxItem>
  );
}
