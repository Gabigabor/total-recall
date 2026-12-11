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
  /** The label. Without one, give the radio an aria-label. */
  children?: ReactNode;
  className?: string;
}

// Selected comes from the Radio Group's value; Invalid and Disabled from the group too. React
// Aria reflects them as data-selected, data-invalid and data-disabled. The label is the
// ControlLabel building block.
export function Radio({ size, children, className, ...rest }: RadioProps) {
  const group = useRadioGroupContext();
  const resolved = size ?? group?.size ?? contract.props.size.default;
  return (
    <AriaRadio {...rest} className={[styles.radio, className].filter(Boolean).join(' ')} data-size={resolved} data-part="container">
      {({ isDisabled }) => (
        <>
          <span className={styles.circle} data-part="circle" aria-hidden="true">
            <span className={styles.overlay} data-part="state-overlay" />
            <span className={styles.focusRing} data-part="focus-ring" />
          </span>
          {children != null && (
            <ControlLabel size={resolved} isDisabled={isDisabled} data-part="label">
              {children}
            </ControlLabel>
          )}
        </>
      )}
    </AriaRadio>
  );
}
