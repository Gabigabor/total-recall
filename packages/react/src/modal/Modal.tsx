import { useContext, type ReactNode } from 'react';
import { Dialog, Heading, Modal as AriaModal, ModalOverlay, OverlayTriggerStateContext } from 'react-aria-components';
import { textStyles } from '@total-recall/tokens';
import type { PropValue } from '@total-recall/contracts';
import contract from './Modal.contract.json';
import { IconButton } from '../icon-button/IconButton.tsx';
import styles from './Modal.module.css';

export { DialogTrigger as ModalTrigger } from 'react-aria-components';

export type ModalSize = PropValue<typeof contract, 'size'>;

export interface ModalPanelProps {
  /** Width: Small, Medium or Large. */
  size?: ModalSize;
  /** The close button, Escape and a click on the backdrop close it (the default). */
  isDismissable?: boolean;
  /** 'alertdialog' for a decision that interrupts, like confirming a delete. */
  role?: 'dialog' | 'alertdialog';
  /** The heading; it also names the dialog. */
  title: ReactNode;
  /** The content; it scrolls when it is taller than the screen. */
  children?: ReactNode;
  /** Actions at the bottom, main one last, e.g. Cancel and Save Buttons. */
  footer?: ReactNode | ((close: () => void) => ReactNode);
  /** Accessible name of the close button. */
  closeLabel?: string;
  className?: string;
}

export interface ModalProps extends ModalPanelProps {
  /** Open state when used without ModalTrigger. Inside a ModalTrigger, leave these out. */
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
}

/**
 * The dialog box alone, without the overlay and backdrop: for previews and documentation.
 * In an app, use Modal, which puts it over the page.
 */
export function ModalPanel({
  size = contract.props.size.default,
  isDismissable = true,
  role = 'dialog',
  title,
  children,
  footer,
  closeLabel = 'Close',
  className,
  onClose,
}: ModalPanelProps & { onClose?: () => void }) {
  return (
    <Dialog role={role} className={[styles.dialog, className].filter(Boolean).join(' ')} data-size={size} data-part="container">
      {({ close }) => {
        const done = () => {
          close();
          onClose?.();
        };
        return (
          <>
            {/* Plain divs, not <header>/<footer>: inside a dialog those would be exposed as page-level
                banner and contentinfo landmarks. The dialog is named by its title. */}
            <div className={styles.header} data-part="header">
              <Heading slot="title" className={[styles.title, textStyles['Title/Large']].join(' ')} data-part="title">
                {title}
              </Heading>
              {isDismissable && (
                <IconButton appearance="text" variant="neutral" icon="close" aria-label={closeLabel} onPress={done} data-part="close" />
              )}
            </div>
            <div className={[styles.content, textStyles['Body/Medium']].join(' ')} data-part="content">
              {children}
            </div>
            {footer != null && (
              <div className={styles.footer} data-part="footer">
                {typeof footer === 'function' ? footer(done) : footer}
              </div>
            )}
          </>
        );
      }}
    </Dialog>
  );
}

/**
 * A dialog over the page. Use it inside a ModalTrigger (React Aria's DialogTrigger) with a
 * Button, or control it with isOpen / onOpenChange.
 */
export function Modal({ isOpen, onOpenChange, isDismissable = true, ...panel }: ModalProps) {
  const trigger = useContext(OverlayTriggerStateContext);
  const open = isOpen ?? trigger?.isOpen ?? false;
  const setOpen = (value: boolean) => {
    onOpenChange?.(value);
    if (!value) trigger?.close();
  };
  return (
    <ModalOverlay
      isOpen={open}
      onOpenChange={setOpen}
      isDismissable={isDismissable}
      isKeyboardDismissDisabled={!isDismissable}
      className={styles.overlay}
    >
      <span className={styles.scrim} data-part="scrim" aria-hidden="true" />
      <AriaModal className={styles.modal}>
        <ModalPanel {...panel} isDismissable={isDismissable} onClose={() => setOpen(false)} />
      </AriaModal>
    </ModalOverlay>
  );
}
