import { Scale } from 'lucide-react';
import { getThinker } from '../../content/thinkers/index.js';
import {
  ROUNDTABLE_ROLES,
  type RoundtableMessage,
  type RoundtableSession,
} from '../../domain/roundtable.js';
import { EchoMark } from '../ui/index.js';
import { answeredMessage, speakerName } from './logic.js';
import { Sources } from './Sources.js';

const row =
  'scroll-mt-4 grid gap-x-8 gap-y-2 rounded-md py-5 transition-colors sm:grid-cols-[8rem_minmax(0,1fr)]';

/** One turn at the table, laid out like the debate: speaker in the margin, words beside it. */
export function Entry({
  message,
  table,
  highlighted,
  onShow,
}: {
  message: RoundtableMessage;
  table: RoundtableSession;
  highlighted: boolean;
  onShow: (messageId: string) => void;
}) {
  const id = `message-${message.id}`;
  const lit = highlighted ? 'bg-rise/70' : '';

  if (message.kind === 'summary') {
    return (
      <article id={id} tabIndex={-1} aria-label="Moderator summary" className={`${row} ${lit}`}>
        <div className="flex items-center gap-2 self-start text-sm font-medium text-mist sm:flex-row-reverse sm:pt-4 sm:text-right">
          <Scale size={20} aria-hidden="true" className="shrink-0" />
          Moderator
        </div>
        <div className="min-w-0 rounded-md border border-edge bg-slate px-4 py-4 sm:px-6">
          <h2 className="text-sm font-medium">Summary so far</h2>
          <p className="measure mt-1 whitespace-pre-wrap">{message.text}</p>
        </div>
      </article>
    );
  }

  const user = message.speakerId === 'user';
  const participant = table.participants.find((p) => p.thinkerId === message.speakerId);
  const thinker = getThinker(message.speakerId);
  const name = speakerName(message.speakerId);
  const answered = answeredMessage(table.messages, message);

  return (
    <article id={id} tabIndex={-1} aria-label={name} className={`${row} ${lit}`}>
      <div className="flex items-center gap-2.5 self-start text-sm sm:flex-col sm:items-end sm:gap-1.5 sm:text-right">
        {!user && thinker && <EchoMark thinker={thinker} size={36} />}
        <span className={`font-medium ${user ? 'text-beam sm:pt-1' : 'text-chalk'}`}>{name}</span>
        {participant && participant.role !== 'open' && (
          <span className="text-mist">{ROUNDTABLE_ROLES[participant.role]}</span>
        )}
      </div>
      <div className={`min-w-0 border-l-2 pl-4 sm:pl-6 ${user ? 'border-signal' : 'border-line'}`}>
        {message.addressedTo && (
          <p className="mb-1 text-sm text-mist">To {speakerName(message.addressedTo)}</p>
        )}
        {message.respondsTo && (
          <p className="mb-1 text-sm text-mist">
            {answered ? (
              <a
                href={`#message-${answered.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onShow(answered.id);
                }}
                className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-chalk sm:min-h-0"
              >
                Answering {message.respondsTo === 'user' ? 'you' : speakerName(message.respondsTo)}
              </a>
            ) : (
              `Answering ${message.respondsTo === 'user' ? 'you' : speakerName(message.respondsTo)}`
            )}
          </p>
        )}
        <div className="measure whitespace-pre-wrap">{message.text}</div>
        {message.sourceIds && message.sourceIds.length > 0 && <Sources ids={message.sourceIds} />}
      </div>
    </article>
  );
}
