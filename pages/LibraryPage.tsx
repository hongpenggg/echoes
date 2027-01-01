import { useDeferredValue, useMemo, useState } from 'react';
import { Link, useLocation, useNavigationType, useSearchParams } from 'react-router';
import {
  allTopics,
  filterThinkers,
  splitForTimeline,
  type LibraryFilters,
} from '../components/library/filter.js';
import { LifeBar, TimelineAxis } from '../components/library/Timeline.js';
import {
  Button,
  EchoMark,
  EmptyState,
  Page,
  SelectField,
  TextField,
  Toggle,
} from '../components/ui/index.js';
import { THINKERS } from '../content/thinkers/index.js';
import { lifespan, type ThinkerSummary } from '../domain/thinkers.js';

const TOPIC_OPTIONS = [
  { value: '', label: 'Any topic' },
  ...allTopics(THINKERS).map((t) => ({ value: t, label: t })),
];

const CATEGORIES = [
  { value: '', label: 'Everyone' },
  { value: 'historical_person', label: 'Historical' },
  { value: 'fictional_character', label: 'Fictional' },
] as const;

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
  const category = CATEGORIES.find((c) => c.value === params.get('category'))?.value ?? '';
  const topic = params.get('topic') ?? '';

  // The router applies URL changes in a transition, which drops letters from a field bound
  // straight to it. So the field has its own state, and the URL mirrors it.
  const { key } = useLocation();
  const navigation = useNavigationType();
  const [query, setQuery] = useState(() => params.get('q') ?? '');
  const [seenKey, setSeenKey] = useState(key);
  if (key !== seenKey) {
    setSeenKey(key);
    // Our own writes replace. Anything else (a link, Back) brings its own query.
    if (navigation !== 'REPLACE') setQuery(params.get('q') ?? '');
  }

  const write = (next: Partial<LibraryFilters>) => {
    const filters = { query, category, topic, ...next };
    setQuery(filters.query);
    const entries = { q: filters.query, category: filters.category, topic: filters.topic };
    setParams(Object.fromEntries(Object.entries(entries).filter(([, v]) => v)), { replace: true });
  };
  const clear = () => write({ query: '', category: '', topic: '' });

  const deferredQuery = useDeferredValue(query);
  const { dated, undated, total } = useMemo(() => {
    const filters: LibraryFilters = { query: deferredQuery, category, topic };
    const found = filterThinkers(THINKERS, filters);
    return { ...splitForTimeline(found), total: found.length };
  }, [deferredQuery, category, topic]);
  const filtered = Boolean(query || category || topic);

  return (
    <Page
      title="Library"
      lead={`${THINKERS.length} minds you can debate, set out along one line of time.`}
    >
      <div role="search" className="grid items-end gap-4 sm:grid-cols-[1fr_16rem]">
        <TextField
          label="Search by name, title, topic, era or region"
          type="search"
          value={query}
          onChange={(e) => write({ query: e.target.value })}
        />
        <SelectField
          label="Topic"
          value={topic}
          onChange={(v) => write({ topic: v })}
          options={TOPIC_OPTIONS}
        />
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <div role="group" aria-label="Kind of figure" className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <Toggle
              key={c.value}
              pressed={category === c.value}
              onChange={() => write({ category: c.value })}
            >
              {c.label}
            </Toggle>
          ))}
        </div>
        <p aria-live="polite" className="ml-auto text-sm text-mist">
          {total} {total === 1 ? 'figure' : 'figures'}
        </p>
      </div>

      {total === 0 && (
        <EmptyState
          title="Nobody matches that."
          action={
            <Button variant="secondary" onClick={clear}>
              Clear filters
            </Button>
          }
        >
          Try a shorter search or a broader topic.
        </EmptyState>
      )}

      {dated.length > 0 && (
        <section aria-labelledby="timeline-heading" className="mt-8">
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
      {filtered && total > 0 && (
        <Button variant="quiet" className="mt-6" onClick={clear}>
          Clear filters
        </Button>
      )}
    </Page>
  );
}
