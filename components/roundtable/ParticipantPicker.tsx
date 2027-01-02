import { useDeferredValue, useState } from 'react';
import { THINKERS } from '../../content/thinkers/index.js';
import { ROUNDTABLE_LIMITS, type Participant } from '../../domain/roundtable.js';
import { FIGURE_LABELS } from '../../domain/thinkers.js';
import { matchesQuery } from '../library/filter.js';
import { Button, Dialog, EchoMark, TextField } from '../ui/index.js';

/** Like the opponent picker, but it stays open so several people can be chosen. */
export function ParticipantPicker({
  open,
  onClose,
  chosen,
  onToggle,
}: {
  open: boolean;
  onClose: () => void;
  chosen: readonly Participant[];
  onToggle: (id: string) => void;
}) {
  const [query, setQuery] = useState('');
  const deferred = useDeferredValue(query);
  const found = THINKERS.filter((t) => matchesQuery(t, deferred));
  const full = chosen.length >= ROUNDTABLE_LIMITS.maxParticipants;
  const close = () => {
    setQuery('');
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={close}
      title="Choose participants"
      footer={
        <>
          <p aria-live="polite" className="mr-auto self-center text-sm text-mist">
            {chosen.length} of {ROUNDTABLE_LIMITS.maxParticipants} chosen
            {full && '. The table is full.'}
          </p>
          <Button onClick={close}>Done</Button>
        </>
      }
    >
      <div className="sticky -top-2 bg-slate py-2">
        <TextField
          label="Search by name, topic or era"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      {found.length === 0 ? (
        <p className="py-6 text-mist">Nobody matches. Try a shorter search.</p>
      ) : (
        <ul className="divide-y divide-line border-t border-line">
          {found.map((t) => {
            const on = chosen.some((p) => p.thinkerId === t.id);
            return (
              <li key={t.id}>
                <label className="flex items-start gap-3 px-1 py-3 hover:bg-rise has-checked:bg-rise has-disabled:opacity-50">
                  <input
                    type="checkbox"
                    checked={on}
                    disabled={!on && full}
                    onChange={() => onToggle(t.id)}
                    className="mt-3.5 size-4 shrink-0 accent-beam"
                  />
                  <EchoMark thinker={t} size={44} />
                  <span className="min-w-0 text-sm text-mist">
                    <span className="block font-medium text-chalk">{t.name}</span>
                    <span className="block">
                      {t.title}, {t.era}
                    </span>
                    {t.category !== 'historical_person' && (
                      <span className="block text-beam">{FIGURE_LABELS[t.category]}</span>
                    )}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      )}
    </Dialog>
  );
}
