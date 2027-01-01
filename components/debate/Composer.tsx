import { useState, type FormEvent, type KeyboardEvent } from 'react';
import { ArrowUp } from 'lucide-react';
import { canSend, getStage, type TurnIntent } from '../../domain/formats.js';
import { LIMITS } from '../../domain/limits.js';
import type { DebateSession } from '../../domain/session.js';
import { toRequestError } from '../../services/apiClient.js';
import { sendMessage, swapSides } from '../../services/debate/orchestrator.js';
import { useStore } from '../../services/persistence/store.js';
import { draftStore, setDraft } from '../../services/sessions.js';
import { Button, TextArea } from '../ui/index.js';

/** Input for the current stage. The format decides which actions are offered. */
export function Composer({ session, disabled }: { session: DebateSession; disabled: boolean }) {
  const draft = useStore(draftStore)[session.id] ?? '';
  const [error, setError] = useState<string>();
  const { format, progress } = session;
  const stage = getStage(format, progress.stageId);
  if (!stage || stage.intents.length === 0) return null;

  const allows = (intent: TurnIntent) => canSend(format, progress.stageId, intent);
  const mainIntent: TurnIntent = allows('restate') ? 'restate' : 'argue';
  const hasReply = session.messages.some((m) => m.role !== 'user');

  const send = (intent: TurnIntent) => {
    setError(undefined);
    sendMessage(session.id, draft, intent).catch((e: unknown) =>
      setError(toRequestError(e).message),
    );
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!disabled) send(mainIntent);
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) submit(e);
  };

  if (allows('open')) {
    return (
      <div className="flex flex-wrap items-center gap-4">
        <p className="text-sm text-mist">{stage.userTask}</p>
        <Button onClick={() => send('open')} disabled={disabled}>
          Hear the argument
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={submit}>
      <TextArea
        label={stage.userTask}
        value={draft}
        onChange={(e) => {
          setDraft(session.id, e.target.value);
          setError(undefined);
        }}
        onKeyDown={onKeyDown}
        maxLength={LIMITS.messageChars}
        error={error}
        rows={2}
        className="max-h-[32dvh] min-h-18! sm:min-h-24!"
      />
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <Button
          type="submit"
          disabled={disabled || !draft.trim()}
          icon={<ArrowUp size={18} aria-hidden="true" />}
        >
          {mainIntent === 'restate' ? 'Check my restatement' : 'Send'}
        </Button>
        {allows('hint') && hasReply && (
          <Button variant="quiet" disabled={disabled} onClick={() => send('hint')}>
            Give me a hint
          </Button>
        )}
        {allows('clarify') && hasReply && (
          <Button
            variant="quiet"
            disabled={disabled || !draft.trim()}
            onClick={() => send('clarify')}
          >
            Send as a question
          </Button>
        )}
        {allows('synthesis') && hasReply && (
          <Button variant="quiet" disabled={disabled} onClick={() => send('synthesis')}>
            Summarise both sides
          </Button>
        )}
        {format === 'devils_advocate' && hasReply && (
          <Button variant="quiet" disabled={disabled} onClick={() => swapSides(session.id)}>
            Swap sides
          </Button>
        )}
        {draft.length > LIMITS.messageChars * 0.8 && (
          <span className="ml-auto text-sm text-mist">
            {(LIMITS.messageChars - draft.length).toLocaleString()} characters left
          </span>
        )}
      </div>
    </form>
  );
}
