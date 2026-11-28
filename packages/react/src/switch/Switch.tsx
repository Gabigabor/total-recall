import type { ReactNode } from 'react';
import { Switch as AriaSwitch, type SwitchProps as AriaSwitchProps } from 'react-aria-components';
import { textStyles } from '@updown/tokens';
import type { PropValue } from '@updown/contracts';
import contract from './Switch.contract.json';
import styles from './Switch.module.css';

export type SwitchSize = PropValue<typeof contract, 'size'>;

export interface SwitchProps extends Omit<AriaSwitchProps, 'className' | 'style' | 'children'> {
  size?: SwitchSize;
  /** The label: the name of the setting. Without one, give the switch an aria-label. */
  children?: ReactNode;
  className?: string;
}

const LABEL_STYLE: Record<SwitchSize, string> = {
  small: textStyles['Body/Small'],
  medium: textStyles['Body/Medium'],
  large: textStyles['Body/Large'],
};

// Selected is React Aria's isSelected / defaultSelected; React Aria reflects it as data-selected.
export function Switch({ size = contract.props.size.default, children, className, ...rest }: SwitchProps) {
  return (
    <AriaSwitch {...rest} className={[styles.switch, className].filter(Boolean).join(' ')} data-size={size} data-part="container">
      <span className={styles.track} data-part="track" aria-hidden="true">
        <span className={styles.overlay} data-part="state-overlay" />
        <span className={styles.thumb} data-part="thumb" />
        <span className={styles.focusRing} data-part="focus-ring" />
      </span>
      {children != null && (
        <span className={LABEL_STYLE[size]} data-part="label">
          {children}
        </span>
      )}
    </AriaSwitch>
  );
}
