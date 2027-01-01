import { useId, useState, type FormEvent, type KeyboardEvent } from 'react';
import { ArrowUp, Square } from 'lucide-react';
import { LIMITS } from '../../domain/limits.js';
import { nextSpeaker, type RoundtableSession } from '../../domain/roundtable.js';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';
import { useStore } from '../../services/persistence/store.js';
import {
  continueRound,
  intervene,
  stopRound,
  type RoundStatus,
} from '../../services/roundtables.js';
import { draftStore, setDraft } from '../../services/sessions.js';
import { Button, ErrorNotice, TextArea, Working } from '../ui/index.js';
import { awaitedSpeaker, speakerName } from './logic.js';

/** What the user can do now: let people talk, step in, or see why nothing is happening. */
export function Dock({
  table,
  status,
  onRetry,
  onSummary,
  onChallenge,
  onSpoke,
}: {
  table: RoundtableSession;
  status: RoundStatus | undefined;
  onRetry: () => void;
  onSummary: () => void;
  onChallenge: () => void;
  onSpoke: () => void;
}) {
  const draft = useStore(draftStore)[table.id] ?? '';
  const [to, setTo] = useState('');
  const toId = useId();
  const busy = status?.state === 'speaking' || status?.state === 'summarising';
  const spoken = table.messages.some((m) => m.kind === 'contribution');
  const awaited = awaitedSpeaker(table);
  // Shorter button text where three actions have to share one line.
  const wide = useMediaQuery('(min-width: 640px)');

  const send = (e: FormEvent | KeyboardEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    onSpoke();
    void intervene(table.id, draft, to || undefined);
    setDraft(table.id, '');
    setTo('');
  };
  const carryOn = () => {
    onSpoke();
    void continueRound(table.id, awaited ? 1 : undefined);
  };
  const carryOnLabel = awaited
    ? `Hear from ${speakerName(awaited)}`
    : table.messages.length === 0
      ? 'Start the discussion'
      : 'Let them continue';

  return (
    <div className="space-y-3">
      <Progress table={table} status={status} onRetry={onRetry} />
      <form onSubmit={send}>
        <TextArea
          label="Speak to the table"
          hideLabel
          placeholder="Speak to the table, or ask a question"
          value={draft}
          maxLength={LIMITS.messageChars}
          rows={1}
          className="max-h-[28dvh] min-h-12!"
          onChange={(e) => setDraft(table.id, e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) send(e);
          }}
        />
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 text-sm text-mist">
            <label htmlFor={toId}>To</label>
            <select
              id={toId}
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="min-h-11 max-w-40 rounded-md border border-edge bg-well px-2 text-chalk sm:min-h-9"
            >
              <option value="">Everyone</option>
              {table.participants.map((p) => (
                <option key={p.thinkerId} value={p.thinkerId}>
                  {speakerName(p.thinkerId)}
                </option>
              ))}
            </select>
          </div>
          <Button
            type="submit"
            size="sm"
            variant={draft.trim() ? 'primary' : 'secondary'}
            disabled={!draft.trim()}
            icon={<ArrowUp size={16} aria-hidden="true" />}
          >
            Send
          </Button>
          <div className="flex w-full items-center justify-between gap-1 sm:ml-auto sm:w-auto">
            {!busy && spoken && (
              <>
                <Button
                  variant="quiet"
                  size="sm"
                  aria-label="Ask for a challenge"
                  onClick={onChallenge}
                >
                  {wide ? 'Ask for a challenge' : 'Challenge'}
                </Button>
                <Button variant="quiet" size="sm" onClick={onSummary}>
                  Summarise
                </Button>
              </>
            )}
            {!busy && (
              <Button
                size="sm"
                variant={draft.trim() ? 'secondary' : 'primary'}
                className="ml-auto sm:ml-0"
                aria-label={carryOnLabel}
                onClick={carryOn}
              >
                {!wide && carryOnLabel === 'Let them continue' ? 'Continue' : carryOnLabel}
              </Button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}

/** Who is being waited for, or what went wrong. Also shown once a roundtable has ended. */
export function Progress({
  table,
  status,
  onRetry,
}: {
  table: RoundtableSession;
  status: RoundStatus | undefined;
  onRetry: () => void;
}) {
  if (!status) return null;
  if (status.state === 'failed') {
    return (
      <ErrorNotice
        title="Nothing was lost, but the reply did not arrive"
        error={status.error}
        onRetry={status.error.retryable ? onRetry : undefined}
      />
    );
  }
  return (
    <div className="flex items-center justify-between gap-3">
      <Working>
        {status.state === 'summarising'
          ? 'The moderator is writing a summary'
          : `${speakerName(nextSpeaker(table))} is thinking`}
      </Working>
      <Button
        variant="secondary"
        size="sm"
        icon={<Square size={14} aria-hidden="true" />}
        onClick={() => stopRound(table.id)}
      >
        Stop
      </Button>
    </div>
  );
}
