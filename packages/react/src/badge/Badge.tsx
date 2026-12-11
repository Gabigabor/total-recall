import type { HTMLAttributes, ReactNode } from 'react';
import { textStyles } from '@total-recall/tokens';
import type { PropValue } from '@total-recall/contracts';
import contract from './Badge.contract.json';
import styles from './Badge.module.css';

export type BadgeVariant = PropValue<typeof contract, 'variant'>;
export type BadgeType = PropValue<typeof contract, 'type'>;
export type BadgeSize = PropValue<typeof contract, 'size'>;

export interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'className' | 'style' | 'children'> {
  variant?: BadgeVariant;
  type?: BadgeType;
  size?: BadgeSize;
  /** The label (type label). */
  children?: ReactNode;
  /** The number (type count). */
  count?: number;
  /** Above this, a count shows as max+ (default 99). */
  max?: number;
  className?: string;
}

export function Badge({
  variant = contract.props.variant.default,
  type = contract.props.type.default,
  size = contract.props.size.default,
  children,
  count = 0,
  max = 99,
  className,
  ...rest
}: BadgeProps) {
  const text = type === 'count' ? (count > max ? `${max}+` : String(count)) : children;
  return (
    <span
      {...(type === 'dot' ? { role: 'img' } : {})}
      {...rest}
      className={[styles.badge, className].filter(Boolean).join(' ')}
      data-variant={variant}
      data-type={type}
      data-size={size}
      data-part="container"
    >
      {type !== 'dot' && (
        <span className={[styles.label, textStyles['Label/Small']].join(' ')} data-part="label">
          {text}
        </span>
      )}
    </span>
  );
}
