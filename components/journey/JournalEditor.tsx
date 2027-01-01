import { useState } from 'react';
import { Archive, ArchiveRestore, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router';
import { JOURNAL_LIMITS, JOURNAL_TYPES, type JournalEntry } from '../../domain/journal.js';
import { createEntry, deleteEntry, journalStore, updateEntry } from '../../services/journal.js';
import { useStorageStatus, useStore } from '../../services/persistence/store.js';
import { Button, ConfirmDialog, SelectField, TextArea, TextField } from '../ui/index.js';
import { clockTime, longDate } from './dates.js';
import { EntryLinks } from './EntryLinks.js';
import { isJournalType, parseTags, type prefillFrom } from './journalDraft.js';

type Fields = Pick<JournalEntry, 'type' | 'title' | 'body' | 'tags' | 'links'>;

/**
 * Edits go straight to the store. A new entry is only stored once something has
 * been typed, so opening the page and leaving never creates an empty one.
 */
export function JournalEditor({
  entry: fromAddress,
  prefill,
  onCreated,
}: {
  entry: JournalEntry | undefined;
  prefill: ReturnType<typeof prefillFrom>;
  onCreated: (id: string) => void;
}) {
  const navigate = useNavigate();
  const status = useStorageStatus();
  const [draft, setDraft] = useState<Fields>(prefill);
  // The address takes a moment to catch up, so remember the id here too. Without
  // it, quick typing would store the same new entry twice.
  const [createdId, setCreatedId] = useState<string>();
  const entries = useStore(journalStore);
  const entry = fromAddress ?? entries.find((e) => e.id === createdId);
  const fields: Fields = entry ?? draft;
  const [tagText, setTagText] = useState(fields.tags.join(', '));
  const [deleting, setDeleting] = useState(false);

  const change = (patch: Partial<Fields>) => {
    if (entry) return updateEntry(entry.id, patch);
    const next = { ...draft, ...patch };
    setDraft(next);
    if (!next.title.trim() && !next.body.trim()) return;
    const created = createEntry(next.type, next);
    updateEntry(created.id, { tags: next.tags });
    setCreatedId(created.id);
    onCreated(created.id);
  };

  const saved = !entry
    ? 'Saved as soon as you write something.'
    : status === 'saved' && journalStore.lastWrite() === 'saved'
      ? `Saved in this browser at ${clockTime(entry.updatedAt)}.`
      : 'Not saved. Copy your text somewhere safe before leaving.';

  return (
    <div className="max-w-3xl space-y-5">
      <TextField
        label="Title"
        value={fields.title}
        maxLength={JOURNAL_LIMITS.title}
        onChange={(e) => change({ title: e.target.value })}
      />
      <SelectField
        label="Type"
        value={fields.type}
        onChange={(type) => isJournalType(type) && change({ type })}
        options={Object.entries(JOURNAL_TYPES).map(([value, label]) => ({ value, label }))}
        className="sm:max-w-sm"
      />
      <div>
        <TextArea
          label="Entry"
          value={fields.body}
          maxLength={JOURNAL_LIMITS.body}
          className="min-h-60"
          onChange={(e) => change({ body: e.target.value })}
        />
        <p role="status" className="mt-1.5 text-sm text-mist">
          {saved}
        </p>
      </div>
      <TextField
        label="Tags"
        optional
        hint={`Separate tags with commas. Up to ${JOURNAL_LIMITS.tags}.`}
        value={tagText}
        onChange={(e) => {
          setTagText(e.target.value);
          change({ tags: parseTags(e.target.value) });
        }}
      />
      <EntryLinks links={fields.links} onChange={(links) => change({ links })} />

      {entry && (
        <div className="flex flex-wrap items-center gap-2 border-t border-line pt-5">
          <Button
            variant="secondary"
            size="sm"
            icon={
              entry.archived ? (
                <ArchiveRestore size={16} aria-hidden="true" />
              ) : (
                <Archive size={16} aria-hidden="true" />
              )
            }
            onClick={() => updateEntry(entry.id, { archived: !entry.archived })}
          >
            {entry.archived ? 'Restore from archive' : 'Archive'}
          </Button>
          <Button
            variant="danger"
            size="sm"
            icon={<Trash2 size={16} aria-hidden="true" />}
            onClick={() => setDeleting(true)}
          >
            Delete entry
          </Button>
          <p className="text-sm text-mist sm:ml-auto">
            {entry.archived && 'Archived. '}Started {longDate(entry.createdAt)}.
          </p>
        </div>
      )}
      <ConfirmDialog
        open={deleting}
        onClose={() => setDeleting(false)}
        onConfirm={() => {
          void navigate('/journey/journal', { replace: true });
          if (entry) deleteEntry(entry.id);
        }}
        title="Delete this entry?"
        confirmLabel="Delete"
        cancelLabel="Keep it"
        danger
      >
        It will be removed from this browser. This cannot be undone.
      </ConfirmDialog>
    </div>
  );
}
