import { createContext, useContext, type ReactNode } from 'react';
import {
  Tabs as AriaTabs,
  TabList as AriaTabList,
  TabPanel as AriaTabPanel,
  type TabsProps as AriaTabsProps,
  type TabListProps as AriaTabListProps,
  type TabPanelProps as AriaTabPanelProps,
} from 'react-aria-components';
import type { PropValue } from '@total-recall/contracts';
import contract from './Tabs.contract.json';
import styles from './Tabs.module.css';

export type TabsSize = PropValue<typeof contract, 'size'>;
export type TabsAppearance = PropValue<typeof contract, 'appearance'>;
export type TabsOrientation = PropValue<typeof contract, 'orientation'>;

/** What Tabs give the Tabs inside them: size, appearance, orientation and their "item" part name. */
export const TabsContext = createContext<{
  size: TabsSize;
  appearance: TabsAppearance;
  orientation: TabsOrientation;
  itemProps: { 'data-part': string };
} | null>(null);
export const useTabsContext = () => useContext(TabsContext);

// The tabs are the Tabs' "item" parts.
const ITEM_PART = { 'data-part': 'item' } as const;

export interface TabsProps extends Omit<AriaTabsProps, 'className' | 'style' | 'children' | 'orientation'> {
  size?: TabsSize;
  appearance?: TabsAppearance;
  orientation?: TabsOrientation;
  /** A TabList of Tabs, then one TabPanel per Tab (same `id`). */
  children?: ReactNode;
  className?: string;
}

// Selection is React Aria's selectedKey / defaultSelectedKey and onSelectionChange.
export function Tabs({
  size = contract.props.size.default,
  appearance = contract.props.appearance.default,
  orientation = contract.props.orientation.default,
  children,
  className,
  ...rest
}: TabsProps) {
  return (
    <TabsContext.Provider value={{ size, appearance, orientation, itemProps: ITEM_PART }}>
      <AriaTabs
        {...rest}
        orientation={orientation}
        className={[styles.tabs, className].filter(Boolean).join(' ')}
        data-size={size}
        data-appearance={appearance}
        data-orientation={orientation}
        data-part="container"
      >
        {children}
      </AriaTabs>
    </TabsContext.Provider>
  );
}

export interface TabListProps<T extends object> extends Omit<AriaTabListProps<T>, 'className' | 'style'> {
  className?: string;
}

/** The row (or column) of Tabs. Give it an aria-label that names what the tabs switch. */
export function TabList<T extends object>({ className, ...rest }: TabListProps<T>) {
  return <AriaTabList {...rest} className={[styles.list, className].filter(Boolean).join(' ')} data-part="list" />;
}

export interface TabPanelProps extends Omit<AriaTabPanelProps, 'className' | 'style' | 'children'> {
  children?: ReactNode;
  className?: string;
}

/** The content of one Tab, shown while that Tab is selected. Same `id` as its Tab. */
export function TabPanel({ children, className, ...rest }: TabPanelProps) {
  return (
    <AriaTabPanel {...rest} className={[styles.panel, className].filter(Boolean).join(' ')} data-part="panel">
      {children}
      <span className={styles.focusRing} data-part="focus-ring" aria-hidden="true" />
    </AriaTabPanel>
  );
}
