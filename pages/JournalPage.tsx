import { Link, Navigate, useParams, useSearchParams } from 'react-router';
import { JourneyFrame } from '../components/journey/JourneyFrame.js';
import { hasPrefill, prefillFrom } from '../components/journey/journalDraft.js';
import { JournalEditor } from '../components/journey/JournalEditor.js';
import { JournalList } from '../components/journey/JournalList.js';
import { ButtonLink, EmptyState } from '../components/ui/index.js';
import { journalStore } from '../services/journal.js';
import { useStore } from '../services/persistence/store.js';

const PRIVACY = 'Only for you. Your journal stays in this browser and is never sent to the AI.';

export default function JournalPage() {
  const { entryId } = useParams();
  const [params, setParams] = useSearchParams();
  const entries = useStore(journalStore);

  if (!entryId && hasPrefill(params)) {
    return <Navigate to={`/journey/journal/new?${params.toString()}`} replace />;
  }

  // A new entry keeps this address while it is written, with its id in the query,
  // so the editor stays mounted and reloading finds the same entry.
  const isNew = entryId === 'new';
  const id = isNew ? params.get('entry') : entryId;
  const entry = entries.find((e) => e.id === id);

  return (
    <JourneyFrame title="Journal" lead={PRIVACY}>
      {entryId === undefined ? (
        <JournalList entries={entries} />
      ) : (
        <>
          <Link
            to="/journey/journal"
            className="mb-4 inline-flex min-h-11 items-center text-sm text-beam underline-offset-4 hover:underline"
          >
            All entries
          </Link>
          {id && !entry ? (
            <EmptyState
              title="This entry is not on this device."
              action={<ButtonLink to="/journey/journal">Go to your journal</ButtonLink>}
            >
              It may have been deleted, or written in another browser.
            </EmptyState>
          ) : (
            <JournalEditor
              entry={entry}
              prefill={prefillFrom(params)}
              onCreated={(created) => {
                const next = new URLSearchParams(params);
                next.set('entry', created);
                setParams(next, { replace: true });
              }}
            />
          )}
        </>
      )}
    </JourneyFrame>
  );
}
