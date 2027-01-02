import { useId, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { Button, SelectField, TextField, Toggle } from '../ui/index.js';
import { LIBRARY } from './entries.js';
import { FACETS, facetOptions, type Facet, type LibraryFilters } from './filter.js';

const LABELS: Record<Facet, [label: string, any: string]> = {
  topic: ['Topic', 'Any topic'],
  discipline: ['Discipline', 'Any discipline'],
  tradition: ['Tradition', 'Any tradition'],
  era: ['Era', 'Any era'],
  region: ['Region', 'Any region'],
};

const CATEGORIES = [
  { value: '', label: 'Everyone' },
  { value: 'historical_person', label: 'Historical' },
  { value: 'fictional_character', label: 'Fictional' },
] as const;

export function Filters({
  filters,
  onChange,
}: {
  filters: LibraryFilters;
  onChange: (patch: Partial<LibraryFilters>) => void;
}) {
  const [open, setOpen] = useState(false);
  const panel = useId();
  const active = FACETS.filter((f) => filters[f]).length;

  return (
    <div role="search" className="space-y-4">
      <TextField
        label="Search name, place, tradition or work"
        type="search"
        value={filters.query}
        onChange={(e) => onChange({ query: e.target.value })}
        className="h-12"
      />
      <Button
        variant="secondary"
        className="w-full sm:hidden"
        icon={<SlidersHorizontal size={18} aria-hidden="true" />}
        aria-expanded={open}
        aria-controls={panel}
        onClick={() => setOpen(!open)}
      >
        {active > 0 ? `Filters (${active} on)` : 'Filters'}
      </Button>
      <div
        id={panel}
        className={`gap-4 sm:grid sm:grid-cols-3 lg:grid-cols-5 ${open ? 'grid' : 'hidden'}`}
      >
        {FACETS.map((facet) => (
          <SelectField
            key={facet}
            label={LABELS[facet][0]}
            value={filters[facet]}
            onChange={(v) => onChange({ [facet]: v })}
            options={[
              { value: '', label: LABELS[facet][1] },
              ...facetOptions(LIBRARY, filters, facet).map(({ value, count }) => ({
                value,
                label: `${value} (${count})`,
              })),
            ]}
            className="h-12"
          />
        ))}
      </div>
      <div role="group" aria-label="Kind of figure" className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <Toggle
            key={c.value}
            pressed={filters.category === c.value}
            onChange={() => onChange({ category: c.value })}
          >
            {c.label}
          </Toggle>
        ))}
      </div>
    </div>
  );
}
