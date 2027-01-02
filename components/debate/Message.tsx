import type { ReactNode } from 'react';
import { REASONING_PATTERNS } from '../../domain/analysis.js';
import type { DebateMessage, DebateSession } from '../../domain/session.js';
import type { ThinkerSummary } from '../../domain/thinkers.js';
import { EchoMark } from '../ui/index.js';

export function speakerName(role: DebateMessage['role'], thinker: ThinkerSummary | undefined) {
  if (role === 'user') return 'You';
  if (role === 'moderator') return 'Moderator';
  return thinker?.name ?? 'Opponent';
}

const isRequest = (m: DebateMessage) =>
  m.role === 'user' && ['open', 'hint', 'synthesis'].includes(m.intent ?? 'argue');

/**
 * One turn, set like a printed dialogue: the speaker in the margin, the words
 * in a readable column.
 */
export function Message({
  message,
  thinker,
  highlighted,
  children,
}: {
  message: DebateMessage;
  thinker: ThinkerSummary | undefined;
  highlighted?: boolean;
  /** Extra content under the text, such as notes, revisions or actions. */
  children?: ReactNode;
}) {
  const name = speakerName(message.role, thinker);
  const user = message.role === 'user';

  if (isRequest(message)) {
    return (
      <article id={`message-${message.id}`} className="py-3 text-sm text-mist sm:pl-40">
        <span className="sr-only">You asked: </span>
        {message.text}
        {children}
      </article>
    );
  }

  return (
    <article
      id={`message-${message.id}`}
      aria-label={name}
      className={`scroll-mt-28 grid gap-x-8 gap-y-2 rounded-md py-5 transition-colors sm:grid-cols-[8rem_minmax(0,1fr)] ${
        highlighted ? 'bg-rise/70' : ''
      }`}
    >
      <div className="flex items-center gap-2.5 self-start text-sm font-medium sm:flex-row-reverse sm:justify-start sm:text-right">
        {user || message.role === 'moderator'
          ? null
          : thinker && <EchoMark thinker={thinker} size={32} />}
        <span className={user ? 'text-beam sm:pt-1' : 'text-chalk'}>{name}</span>
      </div>
      <div className={`min-w-0 border-l-2 pl-4 sm:pl-6 ${user ? 'border-signal' : 'border-line'}`}>
        <div className="measure whitespace-pre-wrap">{message.text}</div>
        {message.judgement && <Judgement judgement={message.judgement} />}
        {children}
      </div>
    </article>
  );
}

function Judgement({ judgement }: { judgement: NonNullable<DebateMessage['judgement']> }) {
  const { captured, missing, distorted } = judgement;
  if (captured.length + missing.length + distorted.length === 0) return null;
  return (
    <dl className="measure mt-4 space-y-3 text-sm">
      {captured.length > 0 && (
        <div>
          <dt className="font-medium text-fern">You captured</dt>
          {captured.map((c) => (
            <dd key={c}>{c}</dd>
          ))}
        </div>
      )}
      {missing.length > 0 && (
        <div>
          <dt className="font-medium text-ember">Missing from your version</dt>
          {missing.map((m) => (
            <dd key={m.excerpt}>
              “{m.excerpt}” {m.note}
            </dd>
          ))}
        </div>
      )}
      {distorted.length > 0 && (
        <div>
          <dt className="font-medium text-ember">Not what they said</dt>
          {distorted.map((d) => (
            <dd key={d}>{d}</dd>
          ))}
        </div>
      )}
    </dl>
  );
}

export const flagLabel = (f: NonNullable<DebateSession['analysis']>['flags'][number]) =>
  f.pattern === 'possible_fallacy' && f.name
    ? `${REASONING_PATTERNS.possible_fallacy}: ${f.name}`
    : REASONING_PATTERNS[f.pattern];
