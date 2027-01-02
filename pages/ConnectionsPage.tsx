import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { useSearchParams } from 'react-router';
import { About } from '../components/connections/About.js';
import { Legend } from '../components/connections/BasisLine.js';
import { ConnectionList } from '../components/connections/ConnectionList.js';
import { Controls } from '../components/connections/Controls.js';
import { Details } from '../components/connections/Details.js';
import {
  connectionsOf,
  filterConnections,
  NO_CONNECTION_FILTERS,
  nodesIn,
  toMapNodes,
} from '../components/connections/model.js';
import type { Selection } from '../components/connections/selection.js';
import { LIBRARY } from '../components/library/entries.js';
import { filterThinkers, NO_FILTERS } from '../components/library/filter.js';
import { useMediaQuery } from '../components/map/useMediaQuery.js';
import {
  Button,
  ButtonLink,
  Dialog,
  EmptyState,
  IconButton,
  Notice,
  Page,
  Tabs,
  Working,
} from '../components/ui/index.js';
import { CONNECTIONS, NODES } from '../content/connections/index.js';
import { getThinker } from '../content/thinkers/index.js';
import type { FigureCategory } from '../domain/thinkers.js';

const GraphView = lazy(() => import('../components/connections/GraphView.js'));

type View = 'map' | 'list';

const ALL = toMapNodes(NODES, CONNECTIONS, getThinker);
const BY_ID = new Map(ALL.map((n) => [n.id, n]));
const label = (id: string) => BY_ID.get(id)?.label ?? id;

export default function ConnectionsPage() {
  const phone = useMediaQuery('(max-width: 767px)');
  const wide = useMediaQuery('(min-width: 1024px)');
  const [params, setParams] = useSearchParams();
  const asked = params.get('focus') ?? '';
  const focus = BY_ID.has(asked) ? asked : undefined;
  const [chosen, setView] = useState<View>();
  const view = chosen ?? (phone ? 'list' : 'map');
  const [filters, setFilters] = useState(NO_CONNECTION_FILTERS);
  const [selection, setSelection] = useState<Selection>();

  const shown = useMemo(() => {
    const { category, era, region, discipline } = filters;
    const matching =
      category || era || region || discipline
        ? new Set(
            filterThinkers(LIBRARY, {
              ...NO_FILTERS,
              category: category as FigureCategory | '',
              era,
              region,
              discipline,
            }).map((t) => t.id),
          )
        : null;
    const pool = focus ? connectionsOf(CONNECTIONS, focus) : CONNECTIONS;
    return filterConnections(pool, filters, label, matching);
  }, [filters, focus]);
  const nodes = useMemo(() => nodesIn(ALL, shown), [shown]);

  const heading = useRef<HTMLHeadingElement>(null);
  const opener = useRef<Element | null>(null);
  useEffect(() => {
    if (wide && selection) heading.current?.focus({ preventScroll: true });
  }, [wide, selection]);

  const select = (next: Selection) => {
    if (!selection) opener.current = document.activeElement;
    setSelection(next);
  };
  const close = () => {
    setSelection(undefined);
    if (wide && opener.current instanceof HTMLElement) opener.current.focus();
  };
  const focusOn = (id: string) => {
    setSelection(undefined);
    setFilters(NO_CONNECTION_FILTERS);
    setParams(id ? { focus: id } : {});
  };

  const title = selection?.type === 'edge' ? 'Connection' : 'About';
  const details = selection && (
    <Details
      selection={selection}
      nodes={BY_ID}
      connections={shown}
      focus={focus}
      onSelect={select}
      onFocus={focusOn}
    />
  );
  const focused = focus ? BY_ID.get(focus) : undefined;
  const pane = view === 'map' && selection;

  const empty = (
    <EmptyState
      title="No connection matches that."
      action={
        <Button variant="secondary" onClick={() => setFilters(NO_CONNECTION_FILTERS)}>
          Clear search and filters
        </Button>
      }
    >
      Try a shorter search or fewer filters.
    </EmptyState>
  );

  return (
    <Page
      title="Connections"
      lead="Who taught, influenced or criticised whom, and who can usefully be compared. Every link names its sources, and this is a selection, not the whole history."
      actions={
        <ButtonLink to="/library" variant="secondary">
          Back to the Library
        </ButtonLink>
      }
    >
      <div className="space-y-4">
        {asked && !focus && (
          <Notice title="That person or idea is not on the map yet">
            Everything is shown instead. Choose another from the list below.
          </Notice>
        )}
        <Controls
          nodes={ALL}
          connections={CONNECTIONS}
          filters={filters}
          onChange={setFilters}
          focus={focus}
          onFocus={focusOn}
          shown={shown.length}
        />
        {focused && (
          <section aria-labelledby="focus-heading" className="border-l-2 border-beam pl-4">
            <h2 id="focus-heading" className="text-xl">
              {focused.label}
            </h2>
            <About node={focused} />
            <Button variant="quiet" size="sm" className="-ml-3" onClick={() => focusOn('')}>
              Show everyone
            </Button>
          </section>
        )}
        <Legend />
        <div
          className={`grid items-start gap-6 ${wide && pane ? 'grid-cols-[minmax(0,1fr)_20rem]' : ''}`}
        >
          <div className="min-w-0">
            <Tabs<View>
              label="How to show the connections"
              active={view}
              onChange={(next) => {
                setSelection(undefined);
                setView(next);
              }}
              items={[
                {
                  id: 'map',
                  label: 'Map',
                  content:
                    shown.length === 0 ? (
                      empty
                    ) : (
                      <Suspense fallback={<Working>Drawing the map</Working>}>
                        <GraphView
                          nodes={nodes}
                          connections={shown}
                          focus={focus}
                          selection={selection}
                          onSelect={select}
                        />
                      </Suspense>
                    ),
                },
                {
                  id: 'list',
                  label: 'List',
                  content:
                    shown.length === 0 ? (
                      empty
                    ) : (
                      <ConnectionList
                        connections={shown}
                        nodes={BY_ID}
                        focus={focus}
                        onFocus={focusOn}
                      />
                    ),
                },
              ]}
            />
          </div>
          {wide && pane && (
            // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
            <aside
              aria-label={title}
              onKeyDown={(e) => e.key === 'Escape' && close()}
              className="sticky top-6 max-h-[calc(100dvh-3rem)] overflow-y-auto rounded-lg border border-line bg-slate px-5 pt-3 pb-5"
            >
              <div className="mb-2 flex items-center justify-between gap-3">
                <h2 ref={heading} tabIndex={-1} className="text-lg font-medium">
                  {title}
                </h2>
                <IconButton label="Close detail" className="-mr-3" onClick={close}>
                  <X size={20} />
                </IconButton>
              </div>
              {details}
            </aside>
          )}
        </div>
        {!wide && (
          <Dialog open={Boolean(pane)} onClose={close} title={title} variant="drawer">
            {details}
          </Dialog>
        )}
      </div>
    </Page>
  );
}
