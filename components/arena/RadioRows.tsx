import type { ReactNode } from 'react';

/** Radio choices as divided rows. The selected row is filled and its dot is set. */
export function RadioRows<T extends string>({
  id,
  legend,
  value,
  onChange,
  options,
  error,
  className = '',
}: {
  id: string;
  legend: string;
  value: T;
  onChange: (value: T) => void;
  options: ReadonlyArray<{ value: T; label: string; description?: ReactNode }>;
  error?: string;
  className?: string;
}) {
  return (
    <fieldset id={id} aria-describedby={error ? `${id}-error` : undefined}>
      <legend className="sr-only">{legend}</legend>
      <div className={`grid border-t border-line ${className}`}>
        {options.map((o) => (
          <label
            key={o.value}
            className="flex min-h-12 items-start gap-3 border-b border-line px-2 py-3 transition-colors hover:bg-slate has-checked:bg-rise"
          >
            <input
              type="radio"
              name={id}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="mt-1 size-4 shrink-0 accent-beam"
            />
            <span className="min-w-0">
              <span className="block text-sm font-medium">{o.label}</span>
              {o.description && (
                <span className="mt-0.5 block text-sm text-mist">{o.description}</span>
              )}
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-ember">
          {error}
        </p>
      )}
    </fieldset>
  );
}
