import { useState } from 'react';
import { Download, Trash2 } from 'lucide-react';
import { Link } from 'react-router';
import { JOURNAL_TYPES, type JournalEntry } from '../../domain/journal.js';
import { downloadFile } from '../../services/exportSession.js';
import { filterEntries, journalStore, journalToMarkdown } from '../../services/journal.js';
import {
  Button,
  ButtonLink,
  ConfirmDialog,
  EmptyState,
  SelectField,
  TextField,
  Toggle,
} from '../ui/index.js';
import { longDate } from './dates.js';
import { isJournalType } from './journalDraft.js';

const day = () => new Date().toISOString().slice(0, 10);

export function JournalList({ entries }: { entries: readonly JournalEntry[] }) {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('');
  const [tag, setTag] = useState('');
  const [archived, setArchived] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const newEntry = <ButtonLink to="/journey/journal/new">Write an entry</ButtonLink>;
  if (entries.length === 0) {
    return (
      <EmptyState title="Your journal is empty." action={newEntry}>
        Note a thought after a debate, a question you cannot settle, or something you read.
      </EmptyState>
    );
  }

  const tags = [...new Set(entries.flatMap((e) => e.tags))].sort();
  const activeTag = tags.includes(tag) ? tag : '';
  const found = filterEntries(entries, {
    query,
    type: isJournalType(type) ? type : undefined,
    tag: activeTag || undefined,
    archived,
  });
  const filtered = Boolean(query || type || activeTag);

  return (
    <>
      {newEntry}
      <div className="mt-6 grid gap-3 sm:grid-cols-[minmax(0,1fr)_14rem_10rem]">
        <TextField
          label="Search entries"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <SelectField
          label="Type"
          value={type}
          onChange={setType}
          options={[
            { value: '', label: 'All types' },
            ...Object.entries(JOURNAL_TYPES).map(([value, label]) => ({ value, label })),
          ]}
        />
        <SelectField
          label="Tag"
          value={activeTag}
          onChange={setTag}
          options={[
            { value: '', label: tags.length ? 'All tags' : 'No tags yet' },
            ...tags.map((t) => ({ value: t, label: t })),
          ]}
        />
      </div>
      <div className="mt-3 mb-4">
        <Toggle pressed={archived} onChange={setArchived}>
          Show archived entries
        </Toggle>
      </div>

      {found.length > 0 ? (
        <ul className="divide-y divide-line border-y border-line">
          {found.map((e) => (
            <li key={e.id}>
              <Link to={`/journey/journal/${e.id}`} className="block py-4 hover:text-beam">
                <span className="line-clamp-2 font-medium">{e.title || 'Untitled'}</span>
                {e.body && <span className="measure line-clamp-2 text-mist">{e.body}</span>}
                <span className="mt-1 block text-sm text-mist">
                  {JOURNAL_TYPES[e.type]}, edited {longDate(e.updatedAt)}
                  {e.tags.length > 0 && `. Tags: ${e.tags.join(', ')}`}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          title={
            filtered
              ? 'No entry matches.'
              : archived
                ? 'Nothing is archived.'
                : 'Every entry is archived.'
          }
          action={
            filtered && (
              <Button
                variant="secondary"
                onClick={() => {
                  setQuery('');
                  setType('');
                  setTag('');
                }}
              >
                Clear search and filters
              </Button>
            )
          }
        />
      )}

      <div className="mt-8 flex flex-wrap gap-2">
        <Button
          variant="secondary"
          size="sm"
          icon={<Download size={16} aria-hidden="true" />}
          onClick={() =>
            downloadFile(`echoes-journal-${day()}.md`, journalToMarkdown(entries), 'text/markdown')
          }
        >
          Export as Markdown
        </Button>
        <Button
          variant="secondary"
          size="sm"
          icon={<Download size={16} aria-hidden="true" />}
          onClick={() =>
            downloadFile(
              `echoes-journal-${day()}.json`,
              JSON.stringify(entries, null, 2),
              'application/json',
            )
          }
        >
          Export as JSON
        </Button>
        <Button
          variant="danger"
          size="sm"
          icon={<Trash2 size={16} aria-hidden="true" />}
          onClick={() => setDeleting(true)}
        >
          Delete all entries
        </Button>
      </div>
      <ConfirmDialog
        open={deleting}
        onClose={() => setDeleting(false)}
        onConfirm={() => journalStore.clear()}
        title="Delete all journal entries?"
        confirmLabel="Delete all"
        cancelLabel="Keep them"
        danger
      >
        All {entries.length} entries, archived ones included, will be removed from this browser.
        This cannot be undone. Export them first if you may want them.
      </ConfirmDialog>
    </>
  );
}
