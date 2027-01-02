import {
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from 'react';

const control =
  'w-full rounded-md border border-edge bg-well px-4 py-3 text-base text-chalk placeholder:text-mist/80 aria-invalid:border-ember disabled:opacity-60';

interface Shared {
  label: string;
  /** Hides the label visually when the surrounding layout already names the field. */
  hideLabel?: boolean;
  hint?: ReactNode;
  error?: string;
  optional?: boolean;
}

function Wrap({
  id,
  label,
  hideLabel,
  hint,
  error,
  optional,
  children,
}: Shared & { id: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={hideLabel ? 'sr-only' : 'mb-1.5 block text-sm font-medium'}>
        {label}
        {optional && <span className="font-normal text-mist"> (optional)</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-note`} role="alert" className="mt-1.5 text-sm text-ember">
          {error}
        </p>
      ) : (
        hint && (
          <div id={`${id}-note`} className="mt-1.5 text-sm text-mist">
            {hint}
          </div>
        )
      )}
    </div>
  );
}

export function TextField({
  label,
  hideLabel,
  hint,
  error,
  optional,
  className = '',
  ...rest
}: Shared & InputHTMLAttributes<HTMLInputElement>) {
  const auto = useId();
  const id = rest.id ?? auto;
  return (
    <Wrap {...{ id, label, hideLabel, hint, error, optional }}>
      <input
        {...rest}
        id={id}
        className={`${control} min-h-11 ${className}`}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? `${id}-note` : undefined}
      />
    </Wrap>
  );
}

export function TextArea({
  label,
  hideLabel,
  hint,
  error,
  optional,
  className = '',
  ...rest
}: Shared & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const auto = useId();
  const id = rest.id ?? auto;
  return (
    <Wrap {...{ id, label, hideLabel, hint, error, optional }}>
      <textarea
        {...rest}
        id={id}
        className={`${control} field-sizing-content max-h-[50dvh] min-h-24 resize-y ${className}`}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? `${id}-note` : undefined}
      />
    </Wrap>
  );
}

export function SelectField({
  label,
  hideLabel,
  hint,
  value,
  onChange,
  options,
  className = '',
}: Shared & {
  value: string;
  onChange: (value: string) => void;
  options: ReadonlyArray<{ value: string; label: string }>;
  className?: string;
}) {
  const id = useId();
  return (
    <Wrap {...{ id, label, hideLabel, hint }}>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${control} min-h-11 ${className}`}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Wrap>
  );
}

/** Radio group drawn as rows with a description, for choices worth reading about. */
export function ChoiceList<T extends string>({
  legend,
  hideLegend,
  name,
  value,
  onChange,
  options,
  columns = 1,
}: {
  legend: string;
  hideLegend?: boolean;
  name: string;
  value: T | undefined;
  onChange: (value: T) => void;
  options: ReadonlyArray<{
    value: T;
    label: string;
    description?: ReactNode;
    leading?: ReactNode;
  }>;
  columns?: 1 | 2 | 3;
}) {
  const grid = { 1: '', 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3' }[columns];
  return (
    <fieldset>
      <legend className={hideLegend ? 'sr-only' : 'mb-2 text-sm font-medium'}>{legend}</legend>
      <div className={`grid gap-2 ${grid}`}>
        {options.map((o) => (
          <label
            key={o.value}
            className="flex min-h-11 items-start gap-3 rounded-md border border-line px-4 py-3 transition-colors hover:border-edge has-checked:border-beam has-checked:bg-rise has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-beam"
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="mt-1 size-4 shrink-0 accent-beam focus-visible:outline-none"
            />
            {o.leading}
            <span className="min-w-0">
              <span className="block text-sm font-medium">{o.label}</span>
              {o.description && (
                <span className="mt-0.5 block text-sm text-mist">{o.description}</span>
              )}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** On/off filter or setting. */
export function Toggle({
  pressed,
  onChange,
  children,
}: {
  pressed: boolean;
  onChange: (pressed: boolean) => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={() => onChange(!pressed)}
      className="min-h-11 rounded-full border border-line px-4 text-sm text-mist transition-colors hover:border-edge hover:text-chalk aria-pressed:border-beam aria-pressed:bg-rise aria-pressed:text-chalk sm:min-h-9"
    >
      {children}
    </button>
  );
}
