import { X } from 'lucide-react';
import { Link } from 'react-router';
import { getLesson, TRACKS } from '../../content/curriculum/index.js';
import { getThinker, THINKERS } from '../../content/thinkers/index.js';
import type { JournalEntry } from '../../domain/journal.js';
import { useStore } from '../../services/persistence/store.js';
import { sessionStore, sessionTitle } from '../../services/sessions.js';
import { IconButton, SelectField } from '../ui/index.js';

type Links = JournalEntry['links'];
type Kind = 'sessionIds' | 'thinkerIds' | 'lessonIds';

/** Debates, thinkers and lessons an entry is about. */
export function EntryLinks({ links, onChange }: { links: Links; onChange: (next: Links) => void }) {
  const sessions = useStore(sessionStore);
  const kinds: Array<{
    kind: Kind;
    noun: string;
    options: Array<{ value: string; label: string }>;
    find: (id: string) => { label: string; to: string } | undefined;
  }> = [
    {
      kind: 'sessionIds',
      noun: 'debate',
      options: sessions.map((s) => ({ value: s.id, label: sessionTitle(s) })),
      find: (id) => {
        const s = sessions.find((x) => x.id === id);
        return s && { label: sessionTitle(s), to: `/debate/${id}/report` };
      },
    },
    {
      kind: 'thinkerIds',
      noun: 'thinker',
      options: THINKERS.map((t) => ({ value: t.id, label: t.name })),
      find: (id) => {
        const t = getThinker(id);
        return t && { label: t.name, to: `/library/${t.slug}` };
      },
    },
    {
      kind: 'lessonIds',
      noun: 'lesson',
      options: TRACKS.flatMap((t) => t.lessons).map((l) => ({ value: l.id, label: l.title })),
      find: (id) => {
        const l = getLesson(id);
        return l && { label: l.title, to: `/academy/lessons/${id}` };
      },
    },
  ];

  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">
        Linked to <span className="font-normal text-mist">(optional)</span>
      </legend>
      <ul className="mb-3 divide-y divide-line">
        {kinds.flatMap(({ kind, noun, find }) =>
          links[kind].map((id) => {
            const target = find(id);
            const label = target?.label ?? `A ${noun} that is no longer here`;
            return (
              <li key={`${kind}-${id}`} className="flex items-center gap-2">
                <span className="w-16 shrink-0 text-sm text-mist capitalize">{noun}</span>
                <span className="min-w-0 flex-1 py-2 text-sm">
                  {target ? (
                    <Link to={target.to} className="text-beam underline-offset-4 hover:underline">
                      {label}
                    </Link>
                  ) : (
                    label
                  )}
                </span>
                <IconButton
                  label={`Remove link to ${label}`}
                  onClick={() =>
                    onChange({ ...links, [kind]: links[kind].filter((x) => x !== id) })
                  }
                >
                  <X size={18} aria-hidden="true" />
                </IconButton>
              </li>
            );
          }),
        )}
      </ul>
      <div className="grid gap-3 sm:grid-cols-3">
        {kinds.map(({ kind, noun, options }) => {
          const free = options.filter((o) => !links[kind].includes(o.value));
          return (
            free.length > 0 && (
              <SelectField
                key={kind}
                label={`Link a ${noun}`}
                value=""
                onChange={(id) => id && onChange({ ...links, [kind]: [...links[kind], id] })}
                options={[{ value: '', label: `Choose a ${noun}` }, ...free]}
              />
            )
          );
        })}
      </div>
    </fieldset>
  );
}
