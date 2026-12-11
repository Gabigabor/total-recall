import type { ReactNode } from 'react';
import { Tab as AriaTab, type TabProps as AriaTabProps } from 'react-aria-components';
import { textStyles } from '@total-recall/tokens';
import type { PropValue } from '@total-recall/contracts';
import { renderIconSlot, type IconSlot } from '@total-recall/icons';
import contract from './Tab.contract.json';
import { useTabsContext } from '../tabs/Tabs.tsx';
import styles from './Tab.module.css';

export type TabSize = PropValue<typeof contract, 'size'>;
export type TabAppearance = PropValue<typeof contract, 'appearance'>;

export interface TabProps extends Omit<AriaTabProps, 'className' | 'style' | 'children'> {
  /** Icon before the label: a name from icons.json (e.g. 'settings'), or a React element. Decorative. */
  icon?: IconSlot;
  /** The label. */
  children?: ReactNode;
  className?: string;
}

const LABEL_STYLE: Record<TabSize, string> = {
  small: textStyles['Label/Small'],
  medium: textStyles['Label/Medium'],
  large: textStyles['Label/Large'],
};

// A Tab sits in a TabList inside Tabs, which give it its size, appearance and orientation.
// Selected is the Tabs' selectedKey / defaultSelectedKey; React Aria reflects it as
// data-selected, plus data-hovered, data-pressed, data-focus-visible and data-disabled.
export function Tab({ icon, children, className, ...rest }: TabProps) {
  const tabs = useTabsContext();
  const size = tabs?.size ?? contract.props.size.default;
  const appearance = tabs?.appearance ?? contract.props.appearance.default;
  return (
    <AriaTab
      data-part="container"
      {...tabs?.itemProps}
      {...rest}
      className={[styles.tab, LABEL_STYLE[size], className].filter(Boolean).join(' ')}
      data-size={size}
      data-appearance={appearance}
      data-orientation={tabs?.orientation ?? 'horizontal'}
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
    </AriaTab>
  );
}
