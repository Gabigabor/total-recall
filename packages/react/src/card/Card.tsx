import type { HTMLAttributes, ReactNode } from 'react';
import { textStyles } from '@total-recall/tokens';
import type { PropValue } from '@total-recall/contracts';
import contract from './Card.contract.json';
import styles from './Card.module.css';

export type CardSize = PropValue<typeof contract, 'size'>;

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'style' | 'title' | 'children'> {
  /** Padding, gaps and the text styles: small, medium or large. */
  size?: CardSize;
  /** The card’s heading. */
  title?: ReactNode;
  /** The heading level of the title, to fit the page outline. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** A short line under the title (date, status…). */
  description?: ReactNode;
  /** Actions at the bottom: one or two Buttons in the card’s size. */
  footer?: ReactNode;
  /** The content. */
  children?: ReactNode;
  className?: string;
}

const TEXT: Record<CardSize, { title: string; body: string }> = {
  small: { title: textStyles['Title/Small'], body: textStyles['Body/Small'] },
  medium: { title: textStyles['Title/Medium'], body: textStyles['Body/Medium'] },
  large: { title: textStyles['Title/Large'], body: textStyles['Body/Large'] },
};

/** Related content and actions about one subject, on the page. */
export function Card({
  size = contract.props.size.default,
  title,
  headingLevel = 3,
  description,
  footer,
  children,
  className,
  ...rest
}: CardProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <div {...rest} className={[styles.card, className].filter(Boolean).join(' ')} data-size={size} data-part="container">
      {(title != null || description != null) && (
        <div className={styles.header} data-part="header">
          {title != null && (
            <Heading className={[styles.title, TEXT[size].title].join(' ')} data-part="title">
              {title}
            </Heading>
          )}
          {description != null && (
            <p className={[styles.description, TEXT[size].body].join(' ')} data-part="description">
              {description}
            </p>
          )}
        </div>
      )}
      {children != null && (
        <div className={[styles.content, TEXT[size].body].join(' ')} data-part="content">
          {children}
        </div>
      )}
      {footer != null && (
        <div className={styles.footer} data-part="footer">
          {footer}
        </div>
      )}
    </div>
  );
}
