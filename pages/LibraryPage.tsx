import { useDeferredValue, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router';
import { LIBRARY } from '../components/library/entries.js';
import {
  FACETS,
  filterThinkers,
  NO_FILTERS,
  splitForTimeline,
  type LibraryFilters,
} from '../components/library/filter.js';
import { Filters } from '../components/library/Filters.js';
import { LifeBar, TimelineAxis } from '../components/library/Timeline.js';
import { useUrlText } from '../components/library/useUrlText.js';
import { Button, ButtonLink, EchoMark, EmptyState, Page } from '../components/ui/index.js';
import { lifespan, type ThinkerSummary } from '../domain/thinkers.js';

const COLUMNS = 'md:grid md:grid-cols-[19rem_1fr] md:gap-6';

function Identity({ thinker, detail }: { thinker: ThinkerSummary; detail?: string }) {
  return (
    <span className="flex items-center gap-4 py-3">
      <EchoMark thinker={thinker} size={48} />
      <span className="min-w-0">
        <span className="block font-medium group-hover:text-beam">{thinker.name}</span>
        <span className="block text-sm text-mist">{thinker.title}</span>
        {detail ? (
          <span className="block text-sm text-mist">{detail}</span>
        ) : (
          <span className="block text-sm text-gilt">{lifespan(thinker)}</span>
        )}
      </span>
    </span>
  );
}

export default function LibraryPage() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useUrlText('q');
  const category = params.get('category');
  const filters: LibraryFilters = {
    ...NO_FILTERS,
    ...Object.fromEntries(FACETS.map((f) => [f, params.get(f) ?? ''])),
    category:
      category === 'historical_person' || category === 'fictional_character' ? category : '',
    query,
  };

  const write = (patch: Partial<LibraryFilters>) => {
    const { query: q, ...rest } = { ...filters, ...patch };
    setQuery(q);
    const entries = Object.entries({ q, ...rest }).filter(([, v]) => v);
    setParams(Object.fromEntries(entries), { replace: true });
  };

  const deferred = useDeferredValue(query);
  const { category: kind, topic, discipline, tradition, era, region } = filters;
  const { dated, undated, total } = useMemo(() => {
    const found = filterThinkers(LIBRARY, {
      query: deferred,
      category: kind,
      topic,
      discipline,
      tradition,
      era,
      region,
    });
    return { ...splitForTimeline(found), total: found.length };
  }, [deferred, kind, topic, discipline, tradition, era, region]);
  const filtered = Object.values(filters).some(Boolean);
  const unprofiled = LIBRARY.filter((t) => !t.profiled).length;

  return (
    <Page
      title="Library"
      lead={`${LIBRARY.length} minds you can debate, set out along one line of time.`}
      actions={
        <>
          <ButtonLink to="/library/connections" variant="secondary">
            See how they connect
          </ButtonLink>
          <ButtonLink to="/compare" variant="secondary">
            Compare two figures
          </ButtonLink>
        </>
      }
    >
      <Filters filters={filters} onChange={write} />
      <div className="mt-4 flex min-h-11 flex-wrap items-center gap-x-4">
        <p aria-live="polite" className="text-sm text-mist">
          {total} of {LIBRARY.length} figures
        </p>
        {filtered && (
          <Button variant="quiet" size="sm" onClick={() => write(NO_FILTERS)}>
            Clear all
          </Button>
        )}
      </div>
      {(discipline || tradition) && unprofiled > 0 && (
        <p className="measure text-sm text-mist">
          {unprofiled} figures have no full profile yet, so discipline and tradition filters cannot
          find them.
        </p>
      )}

      {total === 0 && (
        <EmptyState
          title="Nobody matches that."
          action={
            <Button variant="secondary" onClick={() => write(NO_FILTERS)}>
              Clear filters
            </Button>
          }
        >
          Try a shorter search or fewer filters.
        </EmptyState>
      )}

      {dated.length > 0 && (
        <section aria-labelledby="timeline-heading" className="mt-4">
          <h2 id="timeline-heading" className="sr-only">
            Historical people, by year of birth
          </h2>
          <div className={`sticky top-0 z-10 hidden border-b border-line bg-ink ${COLUMNS}`}>
            <span className="self-end pb-2 text-sm text-mist">In order of birth</span>
            <TimelineAxis />
          </div>
          <ul className="border-b border-line">
            {dated.map((t) => (
              <li key={t.id} className="border-t border-line first:border-t-0">
                <Link to={`/library/${t.slug}`} className={`group block hover:bg-slate ${COLUMNS}`}>
                  <Identity thinker={t} />
                  <LifeBar thinker={t} className="hidden md:block" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {undated.length > 0 && (
        <section aria-labelledby="fiction-heading" className="mt-14">
          <h2 id="fiction-heading" className="text-xl">
            Fictional characters
          </h2>
          <p className="measure mt-1 mb-4 text-mist">
            Invented by authors, so they have no place on the timeline. Their rings are dashed.
          </p>
          <ul className="grid gap-x-12 md:grid-cols-2">
            {undated.map((t) => (
              <li key={t.id} className="border-t border-line">
                <Link to={`/library/${t.slug}`} className="group block hover:bg-slate">
                  <Identity thinker={t} detail={t.fictionalOrigin} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </Page>
  );
}
