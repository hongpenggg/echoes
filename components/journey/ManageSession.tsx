import { useState, type FormEvent } from 'react';
import { Download, Trash2 } from 'lucide-react';
import { LIMITS } from '../../domain/limits.js';
import type { DebateSession } from '../../domain/session.js';
import { downloadFile, fileSlug, sessionToMarkdown } from '../../services/exportSession.js';
import { deleteSession, renameSession, sessionTitle } from '../../services/sessions.js';
import { Button, ConfirmDialog, Dialog, TextField } from '../ui/index.js';

/** Rename, export and delete for one debate. */
export function ManageSession({
  session,
  onDone,
}: {
  session: DebateSession | undefined;
  onDone: () => void;
}) {
  const [deleting, setDeleting] = useState(false);
  const done = () => {
    setDeleting(false);
    onDone();
  };
  return (
    <>
      <Dialog
        open={session !== undefined && !deleting}
        // A closing dialog reports it late; ignore that once the delete question is up.
        onClose={() => {
          if (!deleting) onDone();
        }}
        title="Debate options"
      >
        {session && (
          <Options
            key={session.id}
            session={session}
            onDone={done}
            onDelete={() => setDeleting(true)}
          />
        )}
      </Dialog>
      <ConfirmDialog
        open={session !== undefined && deleting}
        onClose={done}
        onConfirm={() => session && deleteSession(session.id)}
        title="Delete this debate?"
        confirmLabel="Delete"
        cancelLabel="Keep it"
        danger
      >
        “{session && sessionTitle(session)}” and its feedback will be removed from this browser.
        This cannot be undone.
      </ConfirmDialog>
    </>
  );
}

function Options({
  session,
  onDone,
  onDelete,
}: {
  session: DebateSession;
  onDone: () => void;
  onDelete: () => void;
}) {
  const [name, setName] = useState(sessionTitle(session));
  const file = fileSlug(sessionTitle(session));
  const original = session.proposition ?? session.topic;

  const save = (e: FormEvent) => {
    e.preventDefault();
    renameSession(session.id, name.trim() === original ? '' : name);
    onDone();
  };

  return (
    <div className="space-y-6">
      <form onSubmit={save} className="space-y-3">
        <TextField
          label="Name"
          value={name}
          maxLength={LIMITS.titleChars}
          hint="Leave it empty to go back to the original title."
          onChange={(e) => setName(e.target.value)}
        />
        <Button type="submit">Save name</Button>
      </form>
      <div className="flex flex-wrap gap-2 border-t border-line pt-4">
        <Button
          variant="secondary"
          size="sm"
          icon={<Download size={16} aria-hidden="true" />}
          onClick={() => downloadFile(`${file}.md`, sessionToMarkdown(session), 'text/markdown')}
        >
          Export as Markdown
        </Button>
        <Button
          variant="secondary"
          size="sm"
          icon={<Download size={16} aria-hidden="true" />}
          onClick={() =>
            downloadFile(`${file}.json`, JSON.stringify(session, null, 2), 'application/json')
          }
        >
          Export as JSON
        </Button>
        <Button
          variant="danger"
          size="sm"
          icon={<Trash2 size={16} aria-hidden="true" />}
          onClick={onDelete}
        >
          Delete debate
        </Button>
      </div>
    </div>
  );
}
