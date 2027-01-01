import { ArrowLeftRight } from 'lucide-react';
import { THINKERS } from '../../content/thinkers/index.js';
import { Button, SelectField, TextField } from '../ui/index.js';

const NAMES = [...THINKERS]
  .sort((a, b) => a.name.localeCompare(b.name))
  .map((t) => ({
    value: t.id,
    label: t.category === 'historical_person' ? t.name : `${t.name} (fictional)`,
  }));

const TOPICS = [...new Set(THINKERS.flatMap((t) => t.topics))].sort();

export function Pickers({
  a,
  b,
  theme,
  onChange,
}: {
  a: string;
  b: string;
  theme: string;
  onChange: (patch: { a?: string; b?: string; theme?: string }) => void;
}) {
  const options = (other: string) => [
    { value: '', label: 'Choose a figure' },
    ...NAMES.filter((n) => n.value !== other),
  ];
  return (
    <div className="max-w-4xl space-y-4">
      <div className="grid items-end gap-4 sm:grid-cols-[1fr_auto_1fr]">
        <SelectField
          label="First figure"
          value={a}
          onChange={(v) => onChange({ a: v })}
          options={options(b)}
          className="h-12"
        />
        <Button
          variant="secondary"
          className="h-12"
          disabled={!a && !b}
          icon={<ArrowLeftRight size={18} aria-hidden="true" />}
          onClick={() => onChange({ a: b, b: a })}
        >
          Swap
        </Button>
        <SelectField
          label="Second figure"
          value={b}
          onChange={(v) => onChange({ b: v })}
          options={options(a)}
          className="h-12"
        />
      </div>
      <TextField
        label="Theme or question"
        optional
        hint="For example justice, or: should rulers be feared? The table then starts with entries that use it."
        list="compare-themes"
        maxLength={200}
        value={theme}
        onChange={(e) => onChange({ theme: e.target.value })}
        className="h-12"
      />
      <datalist id="compare-themes">
        {TOPICS.map((t) => (
          <option key={t} value={t} />
        ))}
      </datalist>
    </div>
  );
}
