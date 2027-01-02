import { useId } from 'react';

/** Your own number. It starts unset, because any default would be the app guessing. */
export function ConfidenceField({
  value,
  onChange,
  hint,
}: {
  value: number | undefined;
  onChange: (value: number | undefined) => void;
  hint?: string;
}) {
  const id = useId();
  const set = (text: string) => {
    const n = Number(text);
    onChange(
      text === '' || !Number.isFinite(n) ? undefined : Math.round(Math.min(100, Math.max(0, n))),
    );
  };
  return (
    <fieldset>
      <legend className="text-sm font-medium">How confident are you?</legend>
      <p id={`${id}-hint`} className="text-sm text-mist">
        0 means not at all, 100 means certain. {hint}
      </p>
      <div className="mt-2 flex max-w-md items-center gap-4">
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          aria-label="Confidence slider"
          aria-describedby={`${id}-hint`}
          aria-valuetext={value === undefined ? 'Not set' : `${value} out of 100`}
          value={value ?? 50}
          onChange={(e) => set(e.target.value)}
          className={`h-11 min-w-0 flex-1 accent-beam ${value === undefined ? 'opacity-50' : ''}`}
        />
        <input
          type="number"
          inputMode="numeric"
          min={0}
          max={100}
          required
          aria-label="Confidence, 0 to 100"
          placeholder="0–100"
          value={value ?? ''}
          onChange={(e) => set(e.target.value)}
          className="min-h-11 w-24 rounded-md border border-edge bg-well px-3 text-base"
        />
      </div>
    </fieldset>
  );
}
