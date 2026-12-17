import type { ReactNode } from 'react';
import { Radio as AriaRadio, type RadioProps as AriaRadioProps } from 'react-aria-components';
import type { PropValue } from '@total-recall/contracts';
import contract from './Radio.contract.json';
import { ControlLabel } from '../control-label/ControlLabel.tsx';
import { useRadioGroupContext } from '../radio-group/RadioGroup.tsx';
import styles from './Radio.module.css';

export type RadioSize = PropValue<typeof contract, 'size'>;

export interface RadioProps extends Omit<AriaRadioProps, 'className' | 'style' | 'children'> {
  /** Inside a Radio Group it follows the group’s size; set it only for a different one. */
  size?: RadioSize;
  /** What the form sends when this option is chosen; every option in a group has its own. */
  value: string;
  /** The label. Without one, give the radio an aria-label. */
  children?: ReactNode;
  className?: string;
}

// isSelected comes from the Radio Group's value; isInvalid and isDisabled from the group too (one
// radio can also be disabled on its own). React Aria reflects them as data-selected, data-invalid
// and data-disabled. The label is the ControlLabel building block. The group shows the error
// message, once for all its options, and names the radio "item".
export function Radio({ size: sizeProp, children, className, ...rest }: RadioProps) {
  const group = useRadioGroupContext();
  const size = sizeProp ?? group?.size ?? contract.props.size.default;
  return (
    <AriaRadio data-part="container" {...group?.itemProps} {...rest} className={[styles.radio, className].filter(Boolean).join(' ')} data-size={size}>
      {({ isDisabled }) => (
        <>
          <span className={styles.circle} data-part="circle" aria-hidden="true">
            <span className={styles.overlay} data-part="state-overlay" />
            <span className={styles.focusRing} data-part="focus-ring" />
          </span>
          {children != null && (
            <ControlLabel size={size} isDisabled={isDisabled} data-part="label">
              {children}
            </ControlLabel>
          )}
        </>
      )}
    </AriaRadio>
  );
}
