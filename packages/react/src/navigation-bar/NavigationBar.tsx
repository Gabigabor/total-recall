import { Children, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import type { PropValue } from '@updown/contracts';
import contract from './NavigationBar.contract.json';
import { NavLinkContext } from '../nav-link/NavLink.tsx';
import { IconButton } from '../icon-button/IconButton.tsx';
import styles from './NavigationBar.module.css';

export type NavigationBarSize = PropValue<typeof contract, 'size'>;
export type NavigationBarAppearance = PropValue<typeof contract, 'appearance'>;

export interface NavigationBarProps {
  /** Names the navigation for screen readers. Default "Main". */
  'aria-label'?: string;
  size?: NavigationBarSize;
  appearance?: NavigationBarAppearance;
  /** The logo or product name at the start, usually a link to the home page. */
  brand?: ReactNode;
  /** Actions at the end, e.g. icon buttons for search or the account. */
  actions?: ReactNode;
  /** The Nav Links, in order. Each is put in a list item. */
  children?: ReactNode;
  /** Accessible name of the menu button on a narrow bar. Default "Menu". */
  menuLabel?: string;
  /** Narrow bar: whether the links are open (controlled). */
  isMenuOpen?: boolean;
  /** Narrow bar: the links were opened or closed. */
  onMenuOpenChange?: (isOpen: boolean) => void;
  className?: string;
  id?: string;
}

// The links are the bar's "item" parts.
const ITEM_PART = { 'data-part': 'item' } as const;

// A <nav> landmark with a <ul> of links, never a menu. The bar is a container (ingrid-navigation),
// so it adapts to its own width: below 48rem (768px) the links collapse behind the menu button.
export function NavigationBar({
  'aria-label': ariaLabel = 'Main',
  size = contract.props.size.default,
  appearance = contract.props.appearance.default,
  brand,
  actions,
  children,
  menuLabel = 'Menu',
  isMenuOpen,
  onMenuOpenChange,
  className,
  id,
}: NavigationBarProps) {
  const [openState, setOpenState] = useState(false);
  const open = isMenuOpen ?? openState;
  const setOpen = (next: boolean) => {
    setOpenState(next);
    onMenuOpenChange?.(next);
  };
  const listId = useId();
  const navRef = useRef<HTMLElement>(null);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && open) {
      setOpen(false);
      navRef.current?.querySelector<HTMLElement>('[data-part="menu-button"]')?.focus();
    }
  };

  return (
    <NavLinkContext.Provider value={{ size, appearance, itemProps: ITEM_PART, onNavigate: () => setOpen(false) }}>
      <nav
        ref={navRef}
        id={id}
        aria-label={ariaLabel}
        className={[styles.bar, className].filter(Boolean).join(' ')}
        data-part="container"
        data-size={size}
        data-appearance={appearance}
        data-open={open || undefined}
        onKeyDown={onKeyDown}
      >
        <div className={styles.row}>
          {brand != null && (
            <div className={styles.brand} data-part="brand">
              {brand}
            </div>
          )}
          <ul id={listId} className={styles.list} data-part="list">
            {Children.map(children, (child) => (child == null ? null : <li className={styles.listItem}>{child}</li>))}
          </ul>
          {actions != null && (
            <div className={styles.actions} data-part="actions">
              {actions}
            </div>
          )}
          <IconButton
            className={styles.menuButton}
            data-part="menu-button"
            appearance="text"
            variant="neutral"
            size={size}
            icon={open ? 'close' : 'menu'}
            aria-label={menuLabel}
            aria-expanded={open}
            aria-controls={listId}
            onPress={() => setOpen(!open)}
          />
        </div>
      </nav>
    </NavLinkContext.Provider>
  );
}
