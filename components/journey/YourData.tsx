import { useState, type FormEvent } from 'react';
import { Download, Trash2 } from 'lucide-react';
import { downloadFile } from '../../services/exportSession.js';
import { clearAllStores, exportAllStores } from '../../services/allStores.js';
import { Button, Dialog, Notice, Section, TextField } from '../ui/index.js';

const WORD = 'delete';

const backup = () =>
  downloadFile(
    `echoes-backup-${new Date().toISOString().slice(0, 10)}.json`,
    JSON.stringify(exportAllStores(), null, 2),
    'application/json',
  );

export function YourData() {
  const [asking, setAsking] = useState(false);
  const [typed, setTyped] = useState('');
  const [deleted, setDeleted] = useState(false);
  const confirmed = typed.trim().toLowerCase() === WORD;

  const close = () => {
    setAsking(false);
    setTyped('');
  };
  const erase = (e: FormEvent) => {
    e.preventDefault();
    if (!confirmed) return;
    clearAllStores();
    close();
    setDeleted(true);
  };

  return (
    <Section title="Your data" className="max-w-4xl">
      <div className="measure space-y-3 text-mist">
        <p>
          Your debates, journal, beliefs, learning progress and settings are stored only in this
          browser. There is no account, and clearing the browser’s data removes them.
        </p>
        <p>
          A debate’s text is sent to the AI service when you send a message, ask for feedback or
          notes, or have a rewrite checked. With live notes switched on, it is also sent after each
          reply. Your journal and beliefs are never sent.
        </p>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button
          variant="secondary"
          icon={<Download size={18} aria-hidden="true" />}
          onClick={backup}
        >
          Download a backup
        </Button>
        <Button
          variant="danger"
          icon={<Trash2 size={18} aria-hidden="true" />}
          onClick={() => {
            setDeleted(false);
            setAsking(true);
          }}
        >
          Delete everything
        </Button>
      </div>
      {deleted && (
        <div className="measure mt-4">
          <Notice tone="success">Everything Echoes stored in this browser has been deleted.</Notice>
        </div>
      )}
      <Dialog open={asking} onClose={close} title="Delete everything?">
        <form onSubmit={erase} className="space-y-4">
          <p className="text-mist">
            Every debate and its feedback, your journal, beliefs, learning progress, drafts and
            settings will be removed from this browser. This cannot be undone. Download a backup
            first if you may want them.
          </p>
          <TextField
            label={`Type “${WORD}” to confirm`}
            value={typed}
            autoComplete="off"
            onChange={(e) => setTyped(e.target.value)}
          />
          <div className="flex flex-wrap justify-end gap-3">
            <Button variant="secondary" onClick={close}>
              Keep my data
            </Button>
            <Button type="submit" variant="danger" disabled={!confirmed}>
              Delete everything
            </Button>
          </div>
        </form>
      </Dialog>
    </Section>
  );
}
