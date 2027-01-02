import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Dialog, IconButton, Tabs, Working } from '../ui/index.js';
import { X } from 'lucide-react';
import type { ArgumentMap } from '../../domain/analysis.js';
import type { DebateMessage } from '../../domain/session.js';
import { Details } from './Details.js';
import { FilterBar } from './FilterBar.js';
import { filterMap, NO_FILTERS } from './model.js';
import { buildOutline } from './outline.js';
import { OutlineView } from './OutlineView.js';
import type { Selection } from './selection.js';
import { useMediaQuery } from './useMediaQuery.js';

const GraphView = lazy(() => import('./GraphView.js'));

type View = 'graph' | 'outline';

/** Filters, the two views and the detail of whatever is selected. */
export function MapView({
  map,
  thinker,
  sessionId,
  messages,
}: {
  map: ArgumentMap;
  thinker: string;
  sessionId: string;
  messages: readonly DebateMessage[];
}) {
  const phone = useMediaQuery('(max-width: 767px)');
  const wide = useMediaQuery('(min-width: 1024px)');
  const [chosen, setView] = useState<View>();
  const view = chosen ?? (phone ? 'outline' : 'graph');
  const [filters, setFilters] = useState(NO_FILTERS);
  const [selection, setSelection] = useState<Selection>();
  const shown = useMemo(() => filterMap(map, filters), [map, filters]);
  const outline = useMemo(() => buildOutline(shown), [shown]);
  const visible = useMemo(() => new Set(shown.nodes.map((n) => n.id)), [shown]);

  useEffect(() => {
    if (view !== 'outline' || !wide || selection?.type !== 'node') return;
    document.getElementById(`outline-${selection.id}`)?.scrollIntoView({ block: 'nearest' });
  }, [view, wide, selection]);

  // The side pane comes after the whole map in reading order, so focus follows the selection
  // there and goes back to where it started on closing. The phone dialog does this itself.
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
  const title = selection?.type === 'edge' ? 'Link between points' : 'Point';
  const details = selection && (
    <Details {...{ map, selection, thinker, sessionId, messages, visible }} onSelect={select} />
  );
  const views = { thinker, selection, onSelect: select };
  const empty = (
    <p className="py-8 text-mist">
      Your filters hide every point. Open Filters and choose Show everything.
    </p>
  );

  return (
    <div>
      <FilterBar
        map={map}
        thinker={thinker}
        filters={filters}
        onChange={setFilters}
        shown={shown.nodes.length}
      />
      <div
        className={`mt-4 grid items-start gap-6 ${
          wide && selection ? 'grid-cols-[minmax(0,1fr)_22rem]' : ''
        }`}
      >
        <div className="min-w-0">
          <Tabs<View>
            label="How to show the map"
            active={view}
            onChange={setView}
            items={[
              {
                id: 'graph',
                label: 'Map',
                content:
                  shown.nodes.length === 0 ? (
                    empty
                  ) : (
                    <Suspense fallback={<Working>Drawing the map</Working>}>
                      <GraphView map={shown} {...views} />
                    </Suspense>
                  ),
              },
              {
                id: 'outline',
                label: 'Outline',
                content:
                  shown.nodes.length === 0 ? empty : <OutlineView outline={outline} {...views} />,
              },
            ]}
          />
        </div>
        {wide && selection && (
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
        <Dialog open={Boolean(selection)} onClose={close} title={title} variant="drawer">
          {details}
        </Dialog>
      )}
    </div>
  );
}
