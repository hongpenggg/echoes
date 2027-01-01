import { useDeferredValue, useState } from 'react';
import { THINKERS } from '../../content/thinkers/index.js';
import { FIGURE_LABELS } from '../../domain/thinkers.js';
import { matchesQuery } from '../library/filter.js';
import { Dialog, EchoMark, TextField } from '../ui/index.js';

export function ThinkerPicker({
  open,
  onClose,
  selectedId,
  onSelect,
}: {
  open: boolean;
  onClose: () => void;
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  const [query, setQuery] = useState('');
  const deferred = useDeferredValue(query);
  const found = THINKERS.filter((t) => matchesQuery(t, deferred));
  const close = () => {
    setQuery('');
    onClose();
  };

  return (
    <Dialog open={open} onClose={close} title="Choose your opponent">
      <div className="sticky -top-2 bg-slate py-2">
        <TextField
          label="Search by name, topic or era"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <p aria-live="polite" className="mt-2 text-sm text-mist">
          {found.length} {found.length === 1 ? 'figure' : 'figures'}
        </p>
      </div>
      {found.length === 0 ? (
        <p className="py-6 text-mist">Nobody matches. Try a shorter search.</p>
      ) : (
        <ul className="divide-y divide-line border-t border-line">
          {found.map((t) => (
            <li key={t.id}>
              <button
                type="button"
                aria-pressed={t.id === selectedId}
                onClick={() => {
                  onSelect(t.id);
                  close();
                }}
                className="flex w-full items-start gap-4 px-1 py-3 text-left hover:bg-rise aria-pressed:bg-rise"
              >
                <EchoMark thinker={t} size={44} />
                <span className="min-w-0 text-sm text-mist">
                  <span className="block font-medium text-chalk">{t.name}</span>
                  <span className="block">
                    {t.title}, {t.era}
                  </span>
                  <span className="block">{t.topics.join(', ')}</span>
                  <span
                    className={`block ${t.category === 'historical_person' ? '' : 'text-beam'}`}
                  >
                    {FIGURE_LABELS[t.category]}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </Dialog>
  );
}
