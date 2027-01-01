import { useState } from 'react';
import { ChevronDown, FileText } from 'lucide-react';
import type { DecisionPoint } from '../../domain/scenario.js';
import { Cite } from '../sources/Cite.js';

/** Documents as closed rows, so that opening one is a deliberate act that can be noted. */
export function Documents({
  documents,
  onOpen,
}: {
  documents: DecisionPoint['available'];
  onOpen?: (id: string) => void;
}) {
  const [open, setOpen] = useState<readonly string[]>([]);
  const toggle = (id: string) => {
    if (open.includes(id)) return setOpen(open.filter((x) => x !== id));
    setOpen([...open, id]);
    onOpen?.(id);
  };
  return (
    <ul className="divide-y divide-line border-y border-line">
      {documents.map((d) => {
        const shown = open.includes(d.id);
        return (
          <li key={d.id}>
            <button
              type="button"
              aria-expanded={shown}
              onClick={() => toggle(d.id)}
              className="flex min-h-12 w-full items-center gap-3 py-2 text-left hover:text-beam"
            >
              <FileText size={18} className="shrink-0 text-mist" aria-hidden="true" />
              <span className="min-w-0 flex-1">{d.title}</span>
              <ChevronDown
                size={18}
                className={`shrink-0 text-mist transition-transform ${shown ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            {shown && (
              <div className="pb-4 pl-[1.875rem]">
                <p className="measure">{d.text}</p>
                <Cite ids={d.sourceIds} />
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
