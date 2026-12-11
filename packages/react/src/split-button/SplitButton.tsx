import type { Key, ReactNode } from 'react';
import type { PropValue } from '@total-recall/contracts';
import type { IconSlot } from '@total-recall/icons';
import contract from './SplitButton.contract.json';
import { Button } from '../button/Button.tsx';
import { IconButton } from '../icon-button/IconButton.tsx';
import { Menu, MenuPopover, MenuTrigger } from '../menu/Menu.tsx';
import styles from './SplitButton.module.css';

export type SplitButtonAppearance = PropValue<typeof contract, 'appearance'>;
export type SplitButtonVariant = PropValue<typeof contract, 'variant'>;
export type SplitButtonSize = PropValue<typeof contract, 'size'>;

export interface SplitButtonProps {
  appearance?: SplitButtonAppearance;
  variant?: SplitButtonVariant;
  size?: SplitButtonSize;
  /** The main action’s label. */
  children: ReactNode;
  /** Icon before the main action’s label (an icon name, or a React element). */
  icon?: IconSlot;
  /** Runs the main action. */
  onAction?: () => void;
  /** The related actions: MenuItem, MenuSection and MenuSeparator elements. */
  menu: ReactNode;
  /** Runs when a menu item is chosen, with its id. */
  onMenuAction?: (key: Key) => void;
  /** Accessible name of the menu trigger, e.g. “More save options”. */
  menuLabel?: string;
  isDisabled?: boolean;
  className?: string;
}

/** A main action (Button) joined to a menu of related actions (Icon Button + Menu). */
export function SplitButton({
  appearance = contract.props.appearance.default,
  variant = contract.props.variant.default,
  size = contract.props.size.default,
  children,
  icon,
  onAction,
  menu,
  onMenuAction,
  menuLabel = 'More options',
  isDisabled,
  className,
}: SplitButtonProps) {
  return (
    <div role="group" className={[styles.split, className].filter(Boolean).join(' ')} data-appearance={appearance} data-part="container">
      <Button appearance={appearance} variant={variant} size={size} leadingIcon={icon} onPress={onAction} isDisabled={isDisabled} data-part="action">
        {children}
      </Button>
      <MenuTrigger>
        <IconButton appearance={appearance} variant={variant} size={size} icon="chevron-down" aria-label={menuLabel} isDisabled={isDisabled} data-part="trigger" />
        <MenuPopover placement="bottom end">
          <Menu size={size} onAction={onMenuAction} data-part="menu">
            {menu}
          </Menu>
        </MenuPopover>
      </MenuTrigger>
    </div>
  );
}
