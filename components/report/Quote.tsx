import type { EvidenceRef } from '../../domain/evaluation.js';
import type { DebateMessage } from '../../domain/session.js';

export type ShowMessage = (messageId: string, from: HTMLElement) => void;

export interface Source {
  messages: readonly DebateMessage[];
  opponent: string;
  onShow: ShowMessage;
}

function cite({ messages, opponent }: Source, messageId: string) {
  const message = messages.find((m) => m.id === messageId);
  if (!message) return undefined;
  const user = message.role === 'user';
  const turn =
    messages.filter((m) => m.role === message.role).findIndex((m) => m.id === messageId) + 1;
  return { user, label: user ? `Your turn ${turn}` : `${opponent}, reply ${turn}` };
}

/** Words lifted from the transcript. The whole quotation leads back to its place. */
export function Quote({
  evidence,
  source,
  size = 'text-lg',
}: {
  evidence: EvidenceRef;
  source: Source;
  size?: 'text-base' | 'text-lg' | 'text-xl';
}) {
  const from = cite(source, evidence.messageId);
  if (!from) return null;
  return (
    <a
      href={`#message-${evidence.messageId}`}
      onClick={(e) => {
        e.preventDefault();
        source.onShow(evidence.messageId, e.currentTarget);
      }}
      className={`group block border-l-2 py-1 pl-4 sm:pl-6 ${from.user ? 'border-signal' : 'border-edge'}`}
    >
      <q className={`block font-light whitespace-pre-wrap ${size}`}>{evidence.excerpt}</q>
      <span className="mt-1 flex min-h-11 items-center text-sm text-beam underline underline-offset-4 sm:min-h-8">
        {from.label}
      </span>
    </a>
  );
}
