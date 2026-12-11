import { Children, type ReactNode } from 'react';
import type { PropValue } from '@total-recall/contracts';
import contract from './NavigationBar.contract.json';
import { NavLinkContext } from '../nav-link/NavLink.tsx';
import styles from './NavigationBar.module.css';

export type NavigationBarSize = PropValue<typeof contract, 'size'>;
export type NavigationBarAppearance = PropValue<typeof contract, 'appearance'>;

export interface NavigationBarProps {
  /** Names the navigation for screen readers. Default "Main". */
  'aria-label'?: string;
  size?: NavigationBarSize;
  appearance?: NavigationBarAppearance;
  /** The Nav Links, in order. Each is put in a list item. */
  children?: ReactNode;
  className?: string;
  id?: string;
}

// The links are the bar's "item" parts.
const ITEM_PART = { 'data-part': 'item' } as const;

// Only the navigation items: a <nav> landmark with a <ul> of Nav Links, never a menu. A brand,
// actions, a background or a divider belong to the page header around it, not to the bar.
export function NavigationBar({
  'aria-label': ariaLabel = 'Main',
  size = contract.props.size.default,
  appearance = contract.props.appearance.default,
  children,
  className,
  id,
}: NavigationBarProps) {
  return (
    <NavLinkContext.Provider value={{ size, appearance, itemProps: ITEM_PART }}>
      <nav
        id={id}
        aria-label={ariaLabel}
        className={[styles.bar, className].filter(Boolean).join(' ')}
        data-part="container"
        data-size={size}
        data-appearance={appearance}
      >
        <ul className={styles.list} data-part="list">
          {Children.map(children, (child) => (child == null ? null : <li className={styles.listItem}>{child}</li>))}
        </ul>
      </nav>
    </NavLinkContext.Provider>
  );
}
