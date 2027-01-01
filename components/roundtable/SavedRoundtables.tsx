import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { Link } from 'react-router';
import { getThinker } from '../../content/thinkers/index.js';
import type { RoundtableSession } from '../../domain/roundtable.js';
import { useStore } from '../../services/persistence/store.js';
import { deleteRoundtable, roundtableStore } from '../../services/roundtables.js';
import { formatDate } from '../SessionList.js';
import { ConfirmDialog, EchoMark, IconButton, Section } from '../ui/index.js';
import { nameList } from './logic.js';

/** Saved roundtables, newest first. Renders nothing when there are none. */
export function SavedRoundtables({
  title,
  unfinishedOnly,
}: {
  title: string;
  unfinishedOnly?: boolean;
}) {
  const all = useStore(roundtableStore);
  const [deleting, setDeleting] = useState<RoundtableSession>();
  const shown = all
    .filter((r) => !unfinishedOnly || r.status === 'active')
    .sort((a, b) => b.updatedAt - a.updatedAt);
  if (shown.length === 0) return null;

  return (
    <Section title={title}>
      <ul className="divide-y divide-line border-y border-line">
        {shown.map((r) => (
          <li key={r.id} className="flex items-center gap-2">
            <Link
              to={`/roundtable/${r.id}`}
              className="flex min-w-0 flex-1 flex-col gap-2 py-4 hover:text-beam sm:flex-row sm:items-center sm:gap-4"
            >
              <span className="flex shrink-0 -space-x-2 sm:w-44" aria-hidden="true">
                {r.participants.map((p) => {
                  const t = getThinker(p.thinkerId);
                  return (
                    t && (
                      <EchoMark
                        key={p.thinkerId}
                        thinker={t}
                        size={40}
                        className="rounded-full bg-ink"
                      />
                    )
                  );
                })}
              </span>
              <span className="min-w-0">
                <span className="line-clamp-2 font-medium">{r.topic}</span>
                <span className="block text-sm text-mist">
                  {nameList(r.participants.map((p) => p.thinkerId))}, {formatDate(r.updatedAt)}
                  {r.status === 'active' && <span className="text-beam"> (unfinished)</span>}
                </span>
              </span>
            </Link>
            <IconButton label={`Delete roundtable: ${r.topic}`} onClick={() => setDeleting(r)}>
              <Trash2 size={18} aria-hidden="true" />
            </IconButton>
          </li>
        ))}
      </ul>
      <ConfirmDialog
        open={deleting !== undefined}
        onClose={() => setDeleting(undefined)}
        onConfirm={() => deleting && deleteRoundtable(deleting.id)}
        title="Delete this roundtable?"
        confirmLabel="Delete"
        cancelLabel="Keep it"
        danger
      >
        “{deleting?.topic}” will be removed from this browser. This cannot be undone.
      </ConfirmDialog>
    </Section>
  );
}
