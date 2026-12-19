import { useContext, type ReactNode } from 'react';
import { Dialog, Heading, Modal, ModalOverlay, OverlayTriggerStateContext } from 'react-aria-components';
import { textStyles } from '@total-recall/tokens';
import type { PropValue } from '@total-recall/contracts';
import contract from './SideSheet.contract.json';
import { IconButton } from '../icon-button/IconButton.tsx';
import styles from './SideSheet.module.css';

export { DialogTrigger as SideSheetTrigger } from 'react-aria-components';

export type SideSheetSize = PropValue<typeof contract, 'size'>;
export type SideSheetSide = PropValue<typeof contract, 'side'>;

export interface SideSheetProps {
  /** Width: Small, Medium or Large. */
  size?: SideSheetSize;
  /** The edge it slides in from. */
  side?: SideSheetSide;
  /** A backdrop covers the page, which can’t be used until the sheet closes (the default). */
  isModal?: boolean;
  /** The heading; it also names the dialog. */
  title: ReactNode;
  /** The content; it scrolls when it is taller than the screen. */
  children?: ReactNode;
  /** Actions at the bottom, e.g. Save and Cancel Buttons. */
  footer?: ReactNode | ((close: () => void) => ReactNode);
  /** Accessible name of the close button. */
  closeLabel?: string;
  /** Open state when used without SideSheetTrigger. Inside a SideSheetTrigger, leave these out. */
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  className?: string;
}

/**
 * A panel that slides in from the side. Use it inside a SideSheetTrigger (React Aria's
 * DialogTrigger) with a Button, or control it with isOpen / onOpenChange.
 */
export function SideSheet({
  size = contract.props.size.default,
  side = contract.props.side.default,
  isModal = true,
  title,
  children,
  footer,
  closeLabel = 'Close',
  isOpen,
  onOpenChange,
  className,
}: SideSheetProps) {
  const trigger = useContext(OverlayTriggerStateContext);
  const open = isOpen ?? trigger?.isOpen ?? false;
  const setOpen = (value: boolean) => {
    onOpenChange?.(value);
    if (!value) trigger?.close();
  };

  const panel = (
    <Dialog
      className={[styles.sheet, className].filter(Boolean).join(' ')}
      data-size={size}
      data-side={side}
      data-modal={isModal || undefined}
      data-part="container"
    >
      {({ close }) => {
        const done = () => {
          close();
          setOpen(false);
        };
        return (
          <>
            {/* Plain divs, not <header>/<footer>: inside a dialog those would be exposed as page-level
                banner and contentinfo landmarks. The sheet is named by its title. */}
            <div className={styles.header} data-part="header">
              <Heading slot="title" className={[styles.title, textStyles['Title/Large']].join(' ')} data-part="title">
                {title}
              </Heading>
              <IconButton appearance="text" variant="neutral" icon="close" aria-label={closeLabel} onPress={done} data-part="close" />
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

  if (!isModal) {
    if (!open) return null;
    // Non-modal: Escape closes it (a modal sheet gets that from React Aria's Modal).
    return (
      <div className={styles.nonModal} onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
        {panel}
      </div>
    );
  }
  return (
    <ModalOverlay isOpen={open} onOpenChange={(v) => setOpen(v)} isDismissable className={styles.overlay}>
      <span className={styles.scrim} data-part="scrim" aria-hidden="true" />
      <Modal className={styles.modal} data-side={side}>
        {panel}
      </Modal>
    </ModalOverlay>
  );
}
