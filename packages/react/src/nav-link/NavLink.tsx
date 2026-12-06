import { createContext, useContext, type ReactNode } from 'react';
import { Link as AriaLink, type LinkProps as AriaLinkProps, type PressEvent } from 'react-aria-components';
import { textStyles } from '@updown/tokens';
import type { PropValue } from '@updown/contracts';
import { renderIconSlot, type IconSlot } from '@updown/icons';
import contract from './NavLink.contract.json';
import styles from './NavLink.module.css';

export type NavLinkSize = PropValue<typeof contract, 'size'>;
export type NavLinkAppearance = PropValue<typeof contract, 'appearance'>;

/**
 * What a Navigation Bar gives the Nav Links inside it: size, appearance, their "item" part name,
 * and a callback that closes the bar's collapsed menu when a link is pressed.
 */
export const NavLinkContext = createContext<{
  size: NavLinkSize;
  appearance: NavLinkAppearance;
  itemProps: { 'data-part': string };
  onNavigate?: () => void;
} | null>(null);
export const useNavLinkContext = () => useContext(NavLinkContext);

export interface NavLinkProps extends Omit<AriaLinkProps, 'className' | 'style' | 'children'> {
  /** The link to the page the user is on: sets aria-current="page". */
  isCurrent?: boolean;
  /** In a Navigation Bar the bar sets it. */
  size?: NavLinkSize;
  /** In a Navigation Bar the bar sets it. */
  appearance?: NavLinkAppearance;
  /** Icon before the label: a name from icons.json (e.g. 'settings'), or a React element. Decorative. */
  icon?: IconSlot;
  /** The label. */
  children?: ReactNode;
  className?: string;
}

const LABEL_STYLE: Record<NavLinkSize, string> = {
  small: textStyles['Label/Small'],
  medium: textStyles['Label/Medium'],
  large: textStyles['Label/Large'],
};

// A real link (<a href>), not a menu item or a tab: Tab moves between links, Enter follows one,
// and screen readers announce the current page. React Aria adds data-hovered, data-pressed,
// data-focus-visible and data-disabled.
export function NavLink({
  isCurrent = false,
  size: sizeProp,
  appearance: appearanceProp,
  icon,
  children,
  className,
  onPress,
  ...rest
}: NavLinkProps) {
  const bar = useNavLinkContext();
  const size = bar?.size ?? sizeProp ?? contract.props.size.default;
  const appearance = bar?.appearance ?? appearanceProp ?? contract.props.appearance.default;
  return (
    <AriaLink
      data-part="container"
      {...bar?.itemProps}
      {...rest}
      aria-current={isCurrent ? 'page' : undefined}
      onPress={(e: PressEvent) => {
        onPress?.(e);
        bar?.onNavigate?.();
      }}
      className={[styles.link, LABEL_STYLE[size], className].filter(Boolean).join(' ')}
      data-size={size}
      data-appearance={appearance}
      data-current={isCurrent || undefined}
      data-context={bar ? 'bar' : undefined}
    >
      <span className={styles.overlay} data-part="state-overlay" aria-hidden="true" />
      {icon != null && (
        <span className={styles.icon} data-part="icon" aria-hidden="true">
          {renderIconSlot(icon)}
        </span>
      )}
      <span className={styles.label} data-part="label">
        {children}
      </span>
      <span className={styles.indicator} data-part="indicator" aria-hidden="true" />
      <span className={styles.focusRing} data-part="focus-ring" aria-hidden="true" />
    </AriaLink>
  );
}
