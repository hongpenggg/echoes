import { useState, type FormEvent } from 'react';
import { CHANGE_LABELS, type BeliefRecord, type BeliefRevision } from '../../domain/journal.js';
import { currentConfidence, currentPosition, reviseBelief } from '../../services/journal.js';
import { useStore } from '../../services/persistence/store.js';
import { sessionStore, sessionTitle } from '../../services/sessions.js';
import { Button, ChoiceList, SelectField, TextArea, TextField } from '../ui/index.js';
import { ConfidenceField } from './ConfidenceField.js';
import { fromDateInput, toDateInput } from './dates.js';

type Change = BeliefRevision['change'];
const CHANGES = (Object.keys(CHANGE_LABELS) as Change[]).map((value) => ({
  value,
  label: CHANGE_LABELS[value],
}));

export function RevisionForm({ belief, onDone }: { belief: BeliefRecord; onDone: () => void }) {
  const [now] = useState(() => Date.now());
  const sessions = useStore(sessionStore);
  const [change, setChange] = useState<Change>();
  const [position, setPosition] = useState(currentPosition(belief));
  const [confidence, setConfidence] = useState<number>();
  const [reason, setReason] = useState('');
  const [sessionId, setSessionId] = useState('');
  const [revisit, setRevisit] = useState('');
  const ready = change && position.trim() && confidence !== undefined;

  const save = (e: FormEvent) => {
    e.preventDefault();
    if (!ready) return;
    reviseBelief(
      belief.id,
      {
        change,
        position: position.trim(),
        confidence,
        ...(reason.trim() ? { reason: reason.trim() } : {}),
        linkedSessionIds: sessionId ? [sessionId] : [],
        linkedSourceIds: [],
      },
      revisit ? fromDateInput(revisit) : undefined,
    );
    onDone();
  };

  return (
    <form onSubmit={save} aria-label="Add where you stand now" className="max-w-3xl space-y-5">
      <ChoiceList
        legend="Since last time"
        name="change"
        value={change}
        onChange={setChange}
        options={CHANGES}
        columns={2}
      />
      <TextArea
        label="Where you stand now"
        hint="Starts with your latest wording. Keep it or change it."
        value={position}
        maxLength={2000}
        required
        onChange={(e) => setPosition(e.target.value)}
      />
      <ConfidenceField
        value={confidence}
        onChange={setConfidence}
        hint={`Last time you said ${currentConfidence(belief)}.`}
      />
      <TextArea
        label="Why"
        optional
        value={reason}
        maxLength={2000}
        onChange={(e) => setReason(e.target.value)}
      />
      {sessions.length > 0 && (
        <SelectField
          label="A debate that played a part (optional)"
          value={sessionId}
          onChange={setSessionId}
          options={[
            { value: '', label: 'None' },
            ...sessions.map((s) => ({ value: s.id, label: sessionTitle(s) })),
          ]}
        />
      )}
      <TextField
        label="Look at it again on"
        optional
        type="date"
        min={toDateInput(now)}
        value={revisit}
        onChange={(e) => setRevisit(e.target.value)}
        className="sm:max-w-56"
      />
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={!ready}>
          Add to the timeline
        </Button>
        <Button variant="secondary" onClick={onDone}>
          Cancel
        </Button>
        {!ready && (
          <p className="text-sm text-mist">Choose what happened and set your confidence.</p>
        )}
      </div>
    </form>
  );
}
