import { useState, type FormEvent } from 'react';
import { createBelief } from '../../services/journal.js';
import { Button, TextArea, TextField } from '../ui/index.js';
import { ConfidenceField } from './ConfidenceField.js';
import { fromDateInput, toDateInput } from './dates.js';

export function BeliefForm({
  onCreated,
  onCancel,
}: {
  onCreated: (id: string) => void;
  onCancel: () => void;
}) {
  const [now] = useState(() => Date.now());
  const [question, setQuestion] = useState('');
  const [position, setPosition] = useState('');
  const [confidence, setConfidence] = useState<number>();
  const [revisit, setRevisit] = useState('');
  const ready = question.trim() && position.trim() && confidence !== undefined;

  const save = (e: FormEvent) => {
    e.preventDefault();
    if (!ready) return;
    const belief = createBelief({
      question: question.trim(),
      initialPosition: position.trim(),
      confidence,
      ...(revisit ? { revisitAt: fromDateInput(revisit) } : {}),
    });
    onCreated(belief.id);
  };

  return (
    <form onSubmit={save} aria-label="Record a position" className="max-w-3xl space-y-5">
      <TextField
        label="The question"
        hint="For example: is it ever right to break a promise?"
        value={question}
        maxLength={300}
        required
        // Opened by the button just above, so this is where the person is headed.
        // eslint-disable-next-line jsx-a11y/no-autofocus
        autoFocus
        onChange={(e) => setQuestion(e.target.value)}
      />
      <TextArea
        label="Where you stand now"
        value={position}
        maxLength={2000}
        required
        onChange={(e) => setPosition(e.target.value)}
      />
      <ConfidenceField value={confidence} onChange={setConfidence} />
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
          Save this position
        </Button>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        {!ready && (
          <p className="text-sm text-mist">Needs a question, your position and a confidence.</p>
        )}
      </div>
    </form>
  );
}
