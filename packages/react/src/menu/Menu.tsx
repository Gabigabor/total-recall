import { createContext, useContext, type ReactNode } from 'react';
import {
  Header,
  ListBox,
  Menu as AriaMenu,
  MenuSection as AriaMenuSection,
  Separator,
  type ListBoxProps,
  type MenuProps as AriaMenuProps,
  type MenuSectionProps as AriaMenuSectionProps,
  type PopoverProps,
} from 'react-aria-components';
import { textStyles } from '@total-recall/tokens';
import type { PropValue } from '@total-recall/contracts';
import contract from './Menu.contract.json';
import { Popover as BasePopover } from '../popover/Popover.tsx';
import styles from './Menu.module.css';

export { MenuTrigger, SubmenuTrigger } from 'react-aria-components';

export type MenuSize = PropValue<typeof contract, 'size'>;

/**
 * What a Menu tells the MenuItems inside it: their size, and that they are its "item" parts.
 * A parent that names its items differently (Select: "option") passes its own data-part.
 */
export const MenuContext = createContext<{ size: MenuSize; itemProps: { 'data-part': string } } | null>(null);
export const useMenuContext = () => useContext(MenuContext);

const HEADER_STYLE = textStyles['Label/Small'];

// The items (MenuItem for actions, MenuOption for choices) are the Menu's "item" parts.
const ITEM_PART = { 'data-part': 'item' } as const;

function provide(size: MenuSize, children: ReactNode) {
  return <MenuContext.Provider value={{ size, itemProps: ITEM_PART }}>{children}</MenuContext.Provider>;
}

export interface MenuProps<T extends object> extends Omit<AriaMenuProps<T>, 'className' | 'style'> {
  /** Size of the items inside: Small, Medium or Large. */
  size?: MenuSize;
  className?: string;
}

/**
 * A list of actions (Edit, Copy, Delete…), drawn as the menu surface. Inside a MenuTrigger,
 * wrap it in MenuPopover so it opens as an overlay; on its own it renders in place.
 */
export function Menu<T extends object>({ size = contract.props.size.default, className, ...rest }: MenuProps<T>) {
  return provide(
    size,
    <AriaMenu data-part="container" {...rest} className={[styles.menu, className].filter(Boolean).join(' ')} data-size={size} />,
  );
}

export interface MenuListBoxProps<T extends object> extends Omit<ListBoxProps<T>, 'className' | 'style'> {
  size?: MenuSize;
  className?: string;
}

/**
 * The same surface for a list of options to choose from (React Aria ListBox): what a Select
 * opens. Its items are MenuOption. A parent may pass its own data-part (Select: "menu").
 */
export function MenuListBox<T extends object>({ size = contract.props.size.default, className, ...rest }: MenuListBoxProps<T>) {
  return provide(
    size,
    <ListBox data-part="container" {...rest} className={[styles.menu, className].filter(Boolean).join(' ')} data-size={size} />,
  );
}

export interface MenuPopoverProps extends Omit<PopoverProps, 'className' | 'style'> {
  className?: string;
}

/** Positions a Menu or MenuListBox as an overlay next to its trigger: the Popover without its surface. */
export function MenuPopover({ className, ...rest }: MenuPopoverProps) {
  return <BasePopover {...rest} hasSurface={false} className={[styles.popover, className].filter(Boolean).join(' ')} />;
}

export interface MenuSectionProps<T extends object> extends Omit<AriaMenuSectionProps<T>, 'className' | 'style'> {
  /** The group's heading. */
  title?: ReactNode;
  children?: ReactNode;
}

/** A group of items in a Menu, with an optional heading. */
export function MenuSection<T extends object>({ title, children, ...rest }: MenuSectionProps<T>) {
  const size = useMenuContext()?.size ?? contract.props.size.default;
  return (
    <AriaMenuSection {...rest} className={styles.section}>
      {title != null && (
        <Header className={[styles.header, HEADER_STYLE].join(' ')} data-size={size} data-part="section-header">
          {title}
        </Header>
      )}
      {children}
    </AriaMenuSection>
  );
}

/** A thin line between groups of items. */
export function MenuSeparator() {
  return <Separator className={styles.separator} data-part="separator" />;
}
