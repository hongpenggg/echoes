import { useState } from 'react';
import { getSource } from '../../content/sources/index.js';
import type { Passage, SourceRecord } from '../../domain/library.js';
import { Dialog } from '../ui/index.js';
import { sourceLabel } from './describe.js';
import { SourceCard } from './SourceCard.js';

const link =
  'inline-flex min-h-11 items-center text-left text-beam underline decoration-beam/50 underline-offset-4 hover:decoration-beam sm:min-h-7';

/** A button that opens the source card without losing your place. */
export function SourceButton({
  source,
  passage,
  label = sourceLabel(source),
}: {
  source: SourceRecord;
  passage?: Passage;
  label?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className={link} aria-haspopup="dialog" onClick={() => setOpen(true)}>
        {label}
      </button>
      <Dialog open={open} onClose={() => setOpen(false)} title="Source" variant="drawer">
        <SourceCard source={source} passage={passage} />
      </Dialog>
    </>
  );
}

/** The sources behind one statement. Unknown ids are left out rather than shown as broken. */
export function Cite({ ids }: { ids: readonly string[] }) {
  const sources = ids.flatMap((id) => getSource(id) ?? []);
  if (sources.length === 0) return null;
  return (
    <div className="mt-1 flex flex-wrap items-center gap-x-4 text-sm">
      <span className="text-mist">{sources.length === 1 ? 'Source' : 'Sources'}</span>
      {sources.map((s) => (
        <SourceButton key={s.id} source={s} />
      ))}
    </div>
  );
}
