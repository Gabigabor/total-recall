import { createContext, useContext, type ReactNode } from 'react';
import { DisclosureGroup, type DisclosureGroupProps } from 'react-aria-components';
import type { PropValue } from '@total-recall/contracts';
import contract from './Accordion.contract.json';
import styles from './Accordion.module.css';

export type AccordionSize = PropValue<typeof contract, 'size'>;

/** What an Accordion gives its items: the size, the heading level and their "item" part name. */
export const AccordionContext = createContext<{ size: AccordionSize; headingLevel: 2 | 3 | 4 | 5 | 6; itemProps: { 'data-part': string } } | null>(null);
export const useAccordionContext = () => useContext(AccordionContext);

// The items are the Accordion's "item" parts.
const ITEM_PART = { 'data-part': 'item' } as const;

export interface AccordionProps extends Omit<DisclosureGroupProps, 'className' | 'style' | 'children'> {
  size?: AccordionSize;
  /** Heading level of every item title, to fit the page outline. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** Accordion Items, each with an `id`. */
  children?: ReactNode;
  className?: string;
}

// Multiple is React Aria's allowsMultipleExpanded; expandedKeys / defaultExpandedKeys choose the
// open items.
export function Accordion({ size = contract.props.size.default, headingLevel = 3, children, className, ...rest }: AccordionProps) {
  return (
    <AccordionContext.Provider value={{ size, headingLevel, itemProps: ITEM_PART }}>
      <DisclosureGroup {...rest} className={[styles.accordion, className].filter(Boolean).join(' ')} data-size={size} data-part="container">
        {children}
      </DisclosureGroup>
    </AccordionContext.Provider>
  );
}
