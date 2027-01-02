import { deleteRun } from '../../services/scenarios.js';
import { ConfirmDialog } from '../ui/index.js';

export function DeleteRun({
  runId,
  onClose,
  onDeleted,
}: {
  runId: string | undefined;
  onClose: () => void;
  onDeleted?: () => void;
}) {
  return (
    <ConfirmDialog
      open={runId !== undefined}
      onClose={onClose}
      onConfirm={() => {
        if (!runId) return;
        onDeleted?.();
        deleteRun(runId);
      }}
      title="Delete this run?"
      confirmLabel="Delete"
      cancelLabel="Keep it"
      danger
    >
      Your decisions, reasons and reflection for this run will be removed from this browser. This
      cannot be undone.
    </ConfirmDialog>
  );
}
