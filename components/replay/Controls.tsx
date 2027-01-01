import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button, Toggle } from '../ui/index.js';
import { FILTERS, type TurnFilter } from './model.js';

interface ControlsProps {
  /** Position within the filtered turns. */
  index: number;
  total: number;
  /** Number of the current turn in the whole debate. */
  turn: number;
  of: number;
  onStep: (step: 1 | -1) => void;
  onSeek: (index: number) => void;
}

/** Stays on screen while the transcript scrolls. */
export function Controls({ index, total, turn, of, onStep, onSeek }: ControlsProps) {
  return (
    <div className="sticky top-0 z-10 border-b border-line bg-ink py-3">
      <div className="flex items-center gap-3 sm:gap-5">
        <Button
          variant="secondary"
          aria-label="Previous turn"
          className="px-3! sm:px-4!"
          icon={<ChevronLeft size={18} aria-hidden="true" />}
          disabled={index <= 0}
          onClick={() => onStep(-1)}
        >
          <span className="hidden sm:inline">Previous</span>
        </Button>
        <div className="min-w-0 flex-1">
          <p aria-live="polite" className="text-center text-sm">
            Turn {turn} of {of}
          </p>
          <input
            type="range"
            aria-label="Choose a turn"
            aria-valuetext={`Turn ${turn} of ${of}`}
            min={0}
            max={Math.max(total - 1, 0)}
            value={Math.max(index, 0)}
            disabled={total < 2}
            onChange={(e) => onSeek(Number(e.target.value))}
            className="h-6 w-full accent-beam"
          />
        </div>
        <Button
          variant="secondary"
          aria-label="Next turn"
          className="flex-row-reverse px-3! sm:px-4!"
          icon={<ChevronRight size={18} aria-hidden="true" />}
          disabled={index < 0 || index >= total - 1}
          onClick={() => onStep(1)}
        >
          <span className="hidden sm:inline">Next</span>
        </Button>
      </div>
    </div>
  );
}

export function Filters({
  value,
  onChange,
}: {
  value: TurnFilter;
  onChange: (filter: TurnFilter) => void;
}) {
  return (
    <div role="group" aria-label="Which turns to show" className="flex flex-wrap gap-2">
      {FILTERS.map((f) => (
        <Toggle key={f.id} pressed={value === f.id} onChange={() => onChange(f.id)}>
          {f.label}
        </Toggle>
      ))}
    </div>
  );
}
