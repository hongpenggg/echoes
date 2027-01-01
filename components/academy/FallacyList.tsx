import { Link, useSearchParams } from 'react-router';
import { FALLACIES } from '../../content/curriculum/fallacies.js';
import { Button, EmptyState, TextField, Toggle } from '../ui/index.js';
import { filterFallacies } from './progress.js';

export const FAMILIES = {
  relevance: 'Beside the point',
  evidence: 'Weak evidence',
  structure: 'Broken structure',
  language: 'Slippery wording',
} as const;

/** Search and family live in the address, so going back keeps them. */
export function FallacyList() {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const family = params.get('family') ?? '';
  const found = filterFallacies(FALLACIES, query, family);
  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  return (
    <>
      <div className="max-w-md">
        <TextField
          type="search"
          label="Search fallacies"
          value={query}
          onChange={(e) => set('q', e.target.value)}
        />
      </div>
      <div role="group" aria-label="Kind of problem" className="mt-3 flex flex-wrap gap-2">
        {Object.entries(FAMILIES).map(([id, name]) => (
          <Toggle key={id} pressed={family === id} onChange={(on) => set('family', on ? id : '')}>
            {name}
          </Toggle>
        ))}
      </div>
      <p role="status" className="mt-6 mb-2 text-sm text-mist">
        {found.length} of {FALLACIES.length} shown
      </p>
      {found.length === 0 ? (
        <EmptyState
          title="No fallacy matches that."
          action={
            <Button variant="secondary" onClick={() => setParams({}, { replace: true })}>
              Show all of them
            </Button>
          }
        />
      ) : (
        <ul className="border-b border-line">
          {found.map((f) => (
            <li key={f.id} className="border-t border-line">
              <Link
                to={`/academy/fallacies/${f.id}`}
                className="group grid gap-x-10 gap-y-1 py-5 focus-visible:-outline-offset-2 md:grid-cols-[16rem_minmax(0,1fr)]"
              >
                <span>
                  <span className="block text-lg font-medium group-hover:text-beam">{f.name}</span>
                  <span className="block text-sm text-mist">{FAMILIES[f.family]}</span>
                </span>
                <span className="measure">{f.definition}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
