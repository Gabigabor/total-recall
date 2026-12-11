import type { HTMLAttributes, ReactNode } from 'react';
import { textStyles } from '@total-recall/tokens';
import type { PropValue } from '@total-recall/contracts';
import { Icon } from '@total-recall/icons';
import contract from './Alert.contract.json';
import { Button } from '../button/Button.tsx';
import { IconButton } from '../icon-button/IconButton.tsx';
import styles from './Alert.module.css';

export type AlertVariant = PropValue<typeof contract, 'variant'>;

/** The status icon of each variant (Neutral uses the info icon). */
const FEEDBACK_ICON: Record<AlertVariant, 'info' | 'success' | 'warning' | 'error'> = {
  neutral: 'info',
  info: 'info',
  success: 'success',
  warning: 'warning',
  error: 'error',
};

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'className' | 'style' | 'children' | 'title'> {
  variant?: AlertVariant;
  /** What happened, in a few words. */
  title: ReactNode;
  /** More detail, and what to do next. */
  children?: ReactNode;
  /** One action, e.g. { label: 'Try again', onAction }: drawn as a text Button. */
  action?: { label: string; onAction?: () => void };
  /** Shows a close button; onDismiss is called when it is pressed. */
  isDismissable?: boolean;
  onDismiss?: () => void;
  /** Accessible name of the close button. */
  closeLabel?: string;
  className?: string;
}

// Static by default; give it role="alert" or role="status" when it appears after the page has
// loaded, so screen readers announce it. Hiding it after onDismiss is up to the parent.
export function Alert({
  variant = contract.props.variant.default,
  title,
  children,
  action,
  isDismissable = false,
  onDismiss,
  closeLabel = 'Dismiss',
  className,
  ...rest
}: AlertProps) {
  return (
    <div {...rest} className={[styles.alert, className].filter(Boolean).join(' ')} data-variant={variant} data-part="container">
      <span className={styles.icon} data-part="icon" aria-hidden="true">
        <Icon name={FEEDBACK_ICON[variant]} />
      </span>
      <div className={styles.text}>
        <div className={[styles.title, textStyles['Title/Small']].join(' ')} data-part="title">
          {title}
        </div>
        {children != null && (
          <div className={[styles.description, textStyles['Body/Medium']].join(' ')} data-part="description">
            {children}
          </div>
        )}
      </div>
      {action != null && (
        <Button appearance="text" variant="neutral" size="small" onPress={action.onAction} className={styles.action} data-part="action">
          {action.label}
        </Button>
      )}
      {isDismissable && (
        <IconButton appearance="text" variant="neutral" size="small" icon="close" aria-label={closeLabel} onPress={onDismiss} data-part="close" />
      )}
    </div>
  );
}
