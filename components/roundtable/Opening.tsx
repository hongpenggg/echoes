import { getThinker } from '../../content/thinkers/index.js';
import type { RoundtableSession } from '../../domain/roundtable.js';
import { EchoMark } from '../ui/index.js';

/** The transcript before anyone has spoken. */
export function Opening({ table }: { table: RoundtableSession }) {
  return (
    <div className="py-6 sm:py-12 sm:pl-40">
      <ul className="flex flex-wrap gap-x-8 gap-y-4">
        {table.participants.map((p) => {
          const t = getThinker(p.thinkerId);
          return (
            t && (
              <li key={p.thinkerId} className="flex w-24 flex-col items-center gap-2 text-center">
                <EchoMark thinker={t} className="size-20" />
                <span className="text-sm">{t.name}</span>
              </li>
            )
          );
        })}
      </ul>
      <p className="measure mt-8 text-lg">The table is set. Nobody has spoken yet.</p>
      <p className="measure mt-2 text-mist">
        Start the discussion and two of them will speak, then wait for you. An AI model writes every
        reply. It can be wrong, and nothing here is a quotation.
      </p>
    </div>
  );
}
