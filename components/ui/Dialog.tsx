import { useEffect, useId, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { Button, IconButton } from './Button.js';

interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  /** `drawer` slides in from the right on wide screens and from below on phones. */
  variant?: 'modal' | 'drawer';
  footer?: ReactNode;
}

/** Native modal dialog: the browser handles the focus trap, Escape and focus return. */
export function Dialog({ open, onClose, title, children, variant = 'modal', footer }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  const shape =
    variant === 'drawer'
      ? 'mt-auto mb-0 w-full max-w-none rounded-t-lg max-h-[88dvh] sm:mr-0 sm:my-0 sm:ml-auto sm:h-dvh sm:max-h-none sm:w-[26rem] sm:rounded-none'
      : 'm-auto w-[calc(100%-2rem)] max-w-lg rounded-lg max-h-[88dvh]';

  return (
    // The click handler only adds backdrop dismissal; Escape and the close button cover keyboards.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      className={`border border-line bg-slate p-0 backdrop:bg-well/75 ${shape}`}
    >
      {open && (
        <div className="flex max-h-[inherit] flex-col sm:h-full">
          <div className="flex items-start justify-between gap-4 pt-3 pr-3 pl-6">
            <h2 id={titleId} className="pt-2 text-lg font-medium">
              {title}
            </h2>
            <IconButton label="Close" onClick={onClose}>
              <X size={20} />
            </IconButton>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-6 pt-2 pb-6">{children}</div>
          {footer && (
            <div className="flex flex-wrap justify-end gap-3 border-t border-line px-6 py-4">
              {footer}
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}

interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  children: ReactNode;
  confirmLabel: string;
  cancelLabel?: string;
  danger?: boolean;
}

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  children,
  confirmLabel,
  cancelLabel = 'Cancel',
  danger,
}: ConfirmDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={title}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            {cancelLabel}
          </Button>
          <Button
            variant={danger ? 'danger' : 'primary'}
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div className="text-mist">{children}</div>
    </Dialog>
  );
}
