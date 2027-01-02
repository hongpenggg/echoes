import { PenLine } from 'lucide-react';
import { REVISION_OBJECTIVES } from '../../domain/analysis.js';
import type { DebateMessage, DebateSession } from '../../domain/session.js';
import type { ThinkerSummary } from '../../domain/thinkers.js';
import { Message } from '../debate/Message.js';
import { ButtonLink } from '../ui/index.js';
import { Notes } from './Notes.js';
import type { Mark } from './model.js';

const time = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' });

interface TurnProps {
  session: DebateSession;
  message: DebateMessage;
  thinker: ThinkerSummary | undefined;
  number: number;
  active: boolean;
  marks: readonly Mark[];
  canRewrite: boolean;
  onSelect: () => void;
}

export function Turn({
  session,
  message,
  thinker,
  number,
  active,
  marks,
  canRewrite,
  onSelect,
}: TurnProps) {
  const remarks = marks.filter((m) => m.detail);
  const latest = session.revisions.findLast((r) => r.messageId === message.id);
  return (
    <div
      id={`turn-${message.id}`}
      data-active={active || undefined}
      className={`scroll-mt-24 border-b border-line px-2 py-1 sm:px-3 ${active ? 'bg-slate' : ''}`}
    >
      <div className="flex flex-wrap items-center gap-x-4 sm:pl-40">
        <button
          type="button"
          aria-current={active ? 'true' : undefined}
          onClick={onSelect}
          className="min-h-11 text-xs text-mist underline underline-offset-4 hover:text-chalk aria-[current]:font-medium aria-[current]:text-beam sm:min-h-9"
        >
          Turn {number}
          {active && ', selected'}
        </button>
        <time dateTime={new Date(message.timestamp).toISOString()} className="text-xs text-mist">
          {time.format(message.timestamp)}
        </time>
        {marks.length > 0 && !active && (
          <span className="text-xs text-mist">{marks.map((m) => m.label).join(', ')}</span>
        )}
      </div>
      <Message message={message} thinker={thinker}>
        <div className="mt-3 space-y-4 empty:hidden">
          {active && remarks.length > 0 && (
            <ul aria-label="Feedback on this turn" className="measure space-y-3 text-sm">
              {remarks.map((m) => (
                <li key={m.id}>
                  <p className="font-medium">{m.label}</p>
                  {m.excerpt && <p className="text-mist">About the words “{m.excerpt}”</p>}
                  <p className="text-mist">{m.detail}</p>
                  {m.improvement && <p>Try this: {m.improvement}</p>}
                </li>
              ))}
            </ul>
          )}
          {latest && (
            <div className="measure rounded-md border border-line px-4 py-3 text-sm">
              <p className="font-medium">
                Your latest rewrite: {REVISION_OBJECTIVES[latest.objective].toLowerCase()}
              </p>
              <p className="mt-1 whitespace-pre-wrap text-mist">{latest.text}</p>
            </div>
          )}
          {active && canRewrite && (
            <ButtonLink
              to={`?turn=${encodeURIComponent(message.id)}&rewrite=1`}
              variant="secondary"
              size="sm"
              icon={<PenLine size={16} aria-hidden="true" />}
            >
              {latest ? 'Rewrite it again' : 'Rewrite this argument'}
            </ButtonLink>
          )}
          <Notes
            sessionId={session.id}
            messageId={message.id}
            notes={session.annotations.filter((a) => a.messageId === message.id)}
            active={active}
          />
        </div>
      </Message>
    </div>
  );
}
