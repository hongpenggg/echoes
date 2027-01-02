import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router';
import type { BeliefRecord } from '../../domain/journal.js';
import { beliefStore, deleteBelief, setRevisit } from '../../services/journal.js';
import { Button, ConfirmDialog, TextField } from '../ui/index.js';
import { BeliefTimeline } from './BeliefTimeline.js';
import { fromDateInput, longDate, toDateInput } from './dates.js';
import { RevisionForm } from './RevisionForm.js';

export function BeliefDetail({ belief }: { belief: BeliefRecord }) {
  const [now] = useState(() => Date.now());
  const navigate = useNavigate();
  const [revising, setRevising] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const saved = belief.revisitAt ? toDateInput(belief.revisitAt) : '';
  const [date, setDate] = useState(saved);
  const due = belief.revisitAt !== undefined && belief.revisitAt <= now;

  return (
    <>
      <h2 className="measure mb-4 text-xl">{belief.question}</h2>
      <BeliefTimeline belief={belief} />

      <div className="mt-6">
        {revising ? (
          <RevisionForm
            belief={belief}
            onDone={() => {
              setRevising(false);
              // The form can set a new date.
              const revisitAt = beliefStore.get().find((b) => b.id === belief.id)?.revisitAt;
              setDate(revisitAt ? toDateInput(revisitAt) : '');
            }}
          />
        ) : (
          <Button onClick={() => setRevising(true)}>Add where you stand now</Button>
        )}
      </div>

      {/* Hidden while revising, which asks for its own date. */}
      <div hidden={revising} className="mt-10 max-w-3xl border-t border-line pt-5">
        <TextField
          label="Look at it again on"
          type="date"
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            const revisitAt = fromDateInput(e.target.value);
            if (revisitAt) setRevisit(belief.id, revisitAt);
          }}
          // A half-typed date is not kept: the field goes back to what is saved.
          onBlur={() => setDate(saved)}
          hint={
            belief.revisitAt
              ? due
                ? `Due since ${longDate(belief.revisitAt)}.`
                : `It will be listed on your overview from ${longDate(belief.revisitAt)}.`
              : 'Pick a date to be reminded on your overview. Nothing is sent to you.'
          }
          className="sm:max-w-56"
        />
        {belief.revisitAt !== undefined && (
          <Button
            variant="quiet"
            size="sm"
            className="mt-2 -ml-3"
            onClick={() => {
              setRevisit(belief.id, undefined);
              setDate('');
            }}
          >
            Remove the date
          </Button>
        )}
        <div className="mt-6">
          <Button
            variant="danger"
            size="sm"
            icon={<Trash2 size={16} aria-hidden="true" />}
            onClick={() => setDeleting(true)}
          >
            Delete this question
          </Button>
        </div>
      </div>
      <ConfirmDialog
        open={deleting}
        onClose={() => setDeleting(false)}
        onConfirm={() => {
          void navigate('/journey/beliefs', { replace: true });
          deleteBelief(belief.id);
        }}
        title="Delete this question?"
        confirmLabel="Delete"
        cancelLabel="Keep it"
        danger
      >
        The question and every position on its timeline will be removed from this browser. This
        cannot be undone.
      </ConfirmDialog>
    </>
  );
}
