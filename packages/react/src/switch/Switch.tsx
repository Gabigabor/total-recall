import type { ReactNode } from 'react';
import { Switch as AriaSwitch, type SwitchProps as AriaSwitchProps } from 'react-aria-components';
import type { PropValue } from '@total-recall/contracts';
import contract from './Switch.contract.json';
import { ControlLabel } from '../control-label/ControlLabel.tsx';
import styles from './Switch.module.css';

export type SwitchSize = PropValue<typeof contract, 'size'>;

export interface SwitchProps extends Omit<AriaSwitchProps, 'className' | 'style' | 'children'> {
  size?: SwitchSize;
  /** The label: the name of the setting. Without one, give the switch an aria-label. */
  children?: ReactNode;
  className?: string;
}

// Selected is React Aria's isSelected / defaultSelected; React Aria reflects it as data-selected.
// The label is the ControlLabel building block.
// A parent can pass data-part with its own anatomy name.
export function Switch({ size = contract.props.size.default, children, className, ...rest }: SwitchProps) {
  return (
    <AriaSwitch data-part="container" {...rest} className={[styles.switch, className].filter(Boolean).join(' ')} data-size={size}>
      {({ isDisabled }) => (
        <>
          <span className={styles.track} data-part="track" aria-hidden="true">
            <span className={styles.overlay} data-part="state-overlay" />
            <span className={styles.thumb} data-part="thumb" />
            <span className={styles.focusRing} data-part="focus-ring" />
          </span>
          {children != null && (
            <ControlLabel size={size} isDisabled={isDisabled} data-part="label">
              {children}
            </ControlLabel>
          )}
        </>
      )}
    </AriaSwitch>
  );
}
