import { CONNECTION_BASIS, RELATION_TYPES, type Connection } from '../../domain/connections.js';
import { facetOptions, NO_FILTERS } from '../library/filter.js';
import { LIBRARY } from '../library/entries.js';
import { Button, SelectField, TextField } from '../ui/index.js';
import { NO_CONNECTION_FILTERS, type ConnectionFilters, type MapNode } from './model.js';

const FACETS = [
  ['era', 'Era', 'Any era'],
  ['region', 'Region', 'Any region'],
  ['discipline', 'Discipline', 'Any discipline'],
] as const;

const options = (any: string, values: Record<string, string>) => [
  { value: '', label: any },
  ...Object.entries(values).map(([value, label]) => ({ value, label })),
];

interface Props {
  nodes: readonly MapNode[];
  connections: readonly Connection[];
  filters: ConnectionFilters;
  onChange: (filters: ConnectionFilters) => void;
  focus: string | undefined;
  onFocus: (id: string) => void;
  shown: number;
}

export function Controls(props: Props) {
  const { nodes, connections, filters, onChange, focus, onFocus, shown } = props;
  const set = (patch: Partial<ConnectionFilters>) => onChange({ ...filters, ...patch });
  const onMap = new Set(nodes.map((n) => n.id));
  const figures = LIBRARY.filter((t) => onMap.has(t.id));
  const types = Object.entries(RELATION_TYPES).filter(([t]) =>
    connections.some((c) => c.type === t),
  );
  const { query, ...rest } = filters;
  const active = Object.values(rest).filter(Boolean).length;

  return (
    <div role="search" className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <TextField
          label="Search connections"
          type="search"
          value={query}
          onChange={(e) => set({ query: e.target.value })}
        />
        <SelectField
          label="Focus on one person or idea"
          value={focus ?? ''}
          onChange={onFocus}
          options={[
            { value: '', label: 'Everyone and everything' },
            ...[...nodes]
              .sort((a, b) => a.label.localeCompare(b.label))
              .map((n) => ({ value: n.id, label: n.label })),
          ]}
        />
      </div>
      <details className="border-y border-line">
        <summary className="flex min-h-11 flex-wrap items-center gap-x-4 text-sm">
          <span className="font-medium text-beam">
            {active > 0 ? `Filters (${active} on)` : 'Filters'}
          </span>
          <span className="text-mist" role="status">
            Showing {shown} of {connections.length} connections
          </span>
        </summary>
        <div className="grid gap-3 pt-2 pb-4 sm:grid-cols-3">
          <SelectField
            label="Relationship"
            value={filters.type}
            onChange={(v) => set({ type: v as ConnectionFilters['type'] })}
            options={options('Any relationship', Object.fromEntries(types))}
          />
          <SelectField
            label="How it is known"
            value={filters.basis}
            onChange={(v) => set({ basis: v as ConnectionFilters['basis'] })}
            options={options('Any basis', CONNECTION_BASIS)}
          />
          <SelectField
            label="Kind of figure"
            value={filters.category}
            onChange={(category) => set({ category })}
            options={options('Everyone', {
              historical_person: 'Historical',
              fictional_character: 'Fictional',
            })}
          />
          {FACETS.map(([facet, label, any]) => (
            <SelectField
              key={facet}
              label={label}
              value={filters[facet]}
              onChange={(v) => set({ [facet]: v })}
              options={[
                { value: '', label: any },
                ...facetOptions(figures, NO_FILTERS, facet).map(({ value }) => ({
                  value,
                  label: value,
                })),
              ]}
            />
          ))}
          <p className="text-sm text-mist sm:col-span-3">
            The last four keep every connection that involves a matching figure.
          </p>
        </div>
      </details>
      {(active > 0 || query) && (
        <Button
          variant="quiet"
          size="sm"
          className="-ml-3"
          onClick={() => onChange(NO_CONNECTION_FILTERS)}
        >
          Clear search and filters
        </Button>
      )}
    </div>
  );
}
