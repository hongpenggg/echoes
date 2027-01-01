import { Link } from 'react-router';
import { getThinker } from '../content/thinkers/index.js';
import { FORMATS } from '../domain/formats.js';
import type { DebateSession } from '../domain/session.js';
import { sessionTitle } from '../services/sessions.js';
import type { ReactNode } from 'react';
import { EchoMark } from './ui/index.js';

const dateFormat = new Intl.DateTimeFormat(undefined, { day: 'numeric', month: 'short' });
export const formatDate = (t: number) => dateFormat.format(t);

export const sessionPath = (s: DebateSession) =>
  s.status === 'active' ? `/debate/${s.id}` : `/debate/${s.id}/report`;

/** Debates as rows. `renderActions` adds controls beside each link. */
export function SessionList({
  sessions,
  renderActions,
}: {
  sessions: readonly DebateSession[];
  renderActions?: (session: DebateSession) => ReactNode;
}) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {sessions.map((s) => {
        const thinker = getThinker(s.thinkerId);
        return (
          <li key={s.id} className="flex items-center gap-2">
            <Link
              to={sessionPath(s)}
              className="flex min-w-0 flex-1 items-center gap-4 py-4 hover:text-beam"
            >
              {thinker && <EchoMark thinker={thinker} size={44} />}
              <span className="min-w-0">
                <span className="line-clamp-2 font-medium">{sessionTitle(s)}</span>
                <span className="block text-sm text-mist">
                  {thinker?.name ?? 'Unknown figure'}, {FORMATS[s.format].name.toLowerCase()},{' '}
                  {formatDate(s.updatedAt)}
                  {s.status === 'active' && <span className="text-beam"> (unfinished)</span>}
                </span>
              </span>
            </Link>
            {renderActions?.(s)}
          </li>
        );
      })}
    </ul>
  );
}
