import type { ReactNode } from 'react';
import { Button, Disclosure, DisclosurePanel, Heading, type DisclosureProps } from 'react-aria-components';
import { textStyles } from '@total-recall/tokens';
import type { PropValue } from '@total-recall/contracts';
import { Icon } from '@total-recall/icons';
import contract from './AccordionItem.contract.json';
import { useAccordionContext } from '../accordion/Accordion.tsx';
import styles from './AccordionItem.module.css';

export type AccordionItemSize = PropValue<typeof contract, 'size'>;

export interface AccordionItemProps extends Omit<DisclosureProps, 'className' | 'style' | 'children'> {
  /** In an Accordion it follows the Accordion’s size. */
  size?: AccordionItemSize;
  /** The header text. */
  title: ReactNode;
  /** The content of the panel. */
  children?: ReactNode;
  className?: string;
}

const TEXT: Record<AccordionItemSize, { title: string; body: string }> = {
  small: { title: textStyles['Title/Small'], body: textStyles['Body/Small'] },
  medium: { title: textStyles['Title/Medium'], body: textStyles['Body/Medium'] },
  large: { title: textStyles['Title/Large'], body: textStyles['Body/Large'] },
};

// Expanded is React Aria's isExpanded / defaultExpanded (or the Accordion's expandedKeys); React
// Aria reflects it as data-expanded, and adds data-hovered, data-pressed, data-focus-visible on
// the header and data-disabled.
export function AccordionItem({ size, title, children, className, ...rest }: AccordionItemProps) {
  const accordion = useAccordionContext();
  const resolved = size ?? accordion?.size ?? contract.props.size.default;
  return (
    <Disclosure
      data-part="container"
      {...accordion?.itemProps}
      {...rest}
      className={[styles.item, className].filter(Boolean).join(' ')}
      data-size={resolved}
    >
      <Heading level={accordion?.headingLevel ?? 3} className={styles.heading}>
        <Button slot="trigger" className={styles.header} data-part="header">
          <span className={styles.overlay} data-part="state-overlay" aria-hidden="true" />
          <span className={[styles.title, TEXT[resolved].title].join(' ')} data-part="title">
            {title}
          </span>
          <span className={styles.icon} data-part="icon" aria-hidden="true">
            <Icon name="chevron-down" />
          </span>
          <span className={styles.focusRing} data-part="focus-ring" aria-hidden="true" />
        </Button>
      </Heading>
      <DisclosurePanel className={[styles.panel, TEXT[resolved].body].join(' ')} data-part="panel">
        {children}
      </DisclosurePanel>
    </Disclosure>
  );
}
