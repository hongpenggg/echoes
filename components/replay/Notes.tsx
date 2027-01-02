import { useState } from 'react';
import { NotebookPen, Pencil, Trash2 } from 'lucide-react';
import { LIMITS } from '../../domain/limits.js';
import type { DebateAnnotation } from '../../domain/session.js';
import { addNote, deleteNote, editNote } from '../../services/annotations.js';
import { draftStore, setDraft } from '../../services/sessions.js';
import { Button, ConfirmDialog, TextArea } from '../ui/index.js';

function Editor({
  draftKey,
  initial = '',
  onSave,
  onClose,
}: {
  draftKey: string;
  initial?: string;
  onSave: (text: string) => void;
  onClose: () => void;
}) {
  // Held here because an emptied field is a choice, while an empty draft is not stored.
  const [text, setText] = useState(() => draftStore.get()[draftKey] ?? initial);
  const close = () => {
    setDraft(draftKey, '');
    onClose();
  };
  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        onSave(text);
        close();
      }}
    >
      <TextArea
        label="Your note"
        hint="Only you see this. Notes stay in this browser and are not sent to the AI."
        value={text}
        maxLength={LIMITS.noteChars}
        // The field appears because the user asked to write in it.
        // eslint-disable-next-line jsx-a11y/no-autofocus
        autoFocus
        onChange={(e) => {
          setText(e.target.value);
          setDraft(draftKey, e.target.value);
        }}
      />
      <div className="flex gap-2">
        <Button type="submit" size="sm" disabled={!text.trim()}>
          Save note
        </Button>
        <Button variant="quiet" size="sm" onClick={close}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

/** Notes on one turn. They can be changed only on the turn being looked at. */
export function Notes({
  sessionId,
  messageId,
  notes,
  active,
}: {
  sessionId: string;
  messageId: string;
  notes: readonly DebateAnnotation[];
  active: boolean;
}) {
  const addKey = `${sessionId}:note:${messageId}`;
  const [editing, setEditing] = useState<string>();
  const [adding, setAdding] = useState(() => addKey in draftStore.get());
  const [removing, setRemoving] = useState<string>();
  const open = active && adding;

  return (
    <div className="measure space-y-3">
      {notes.map((n) =>
        active && editing === n.id ? (
          <Editor
            key={n.id}
            draftKey={`${sessionId}:note-edit:${n.id}`}
            initial={n.note}
            onSave={(text) => editNote(sessionId, n.id, text)}
            onClose={() => setEditing(undefined)}
          />
        ) : (
          <div key={n.id} className="border-l-2 border-dashed border-edge pl-3 text-sm">
            <p className="font-medium">Your note</p>
            <p className="whitespace-pre-wrap text-mist">{n.note}</p>
            {active && (
              <div className="-ml-3 flex gap-1">
                <Button
                  variant="quiet"
                  size="sm"
                  icon={<Pencil size={15} aria-hidden="true" />}
                  onClick={() => setEditing(n.id)}
                >
                  Edit note
                </Button>
                <Button
                  variant="quiet"
                  size="sm"
                  className="text-ember!"
                  icon={<Trash2 size={15} aria-hidden="true" />}
                  onClick={() => setRemoving(n.id)}
                >
                  Delete note
                </Button>
              </div>
            )}
          </div>
        ),
      )}
      {open && (
        <Editor
          draftKey={addKey}
          onSave={(text) => addNote(sessionId, messageId, text)}
          onClose={() => setAdding(false)}
        />
      )}
      {active && !open && (
        <Button
          variant="quiet"
          size="sm"
          className="-ml-3"
          icon={<NotebookPen size={16} aria-hidden="true" />}
          onClick={() => setAdding(true)}
        >
          Add a note
        </Button>
      )}
      <ConfirmDialog
        open={removing !== undefined}
        onClose={() => setRemoving(undefined)}
        onConfirm={() => removing && deleteNote(sessionId, removing)}
        title="Delete this note?"
        confirmLabel="Delete"
        cancelLabel="Keep it"
        danger
      >
        This cannot be undone. The debate itself is not changed.
      </ConfirmDialog>
    </div>
  );
}
