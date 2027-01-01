import type { ThinkerSummary } from '../../domain/thinkers.js';
import { axisPercent } from './filter.js';

const END = new Date().getFullYear();

const TICKS = [
  { year: -500, label: '500 BCE' },
  { year: 1, label: '1 CE' },
  { year: 500, label: '500' },
  { year: 1000, label: '1000' },
  { year: 1500, label: '1500' },
  { year: 2000, label: '2000' },
];

const at = (year: number) => `${axisPercent(year, END)}%`;

/** Year labels for the shared axis. Decorative: every row states its dates in text. */
export function TimelineAxis() {
  return (
    <div aria-hidden="true" className="relative h-9 text-xs text-gilt">
      {TICKS.map(({ year, label }) => (
        <span
          key={year}
          className={`absolute bottom-2 whitespace-nowrap ${year === 2000 ? '-translate-x-full' : '-translate-x-1/2'}`}
          style={{ left: at(year) }}
        >
          {label}
        </span>
      ))}
    </div>
  );
}

/** One life drawn on the shared axis. */
export function LifeBar({
  thinker,
  className = '',
}: {
  thinker: Pick<ThinkerSummary, 'birthYear' | 'deathYear'>;
  className?: string;
}) {
  const { birthYear, deathYear } = thinker;
  if (birthYear === null) return null;
  const left = axisPercent(birthYear, END);
  const width = axisPercent(deathYear ?? END, END) - left;
  return (
    <div aria-hidden="true" className={`relative ${className}`}>
      {TICKS.map(({ year }) => (
        <span key={year} className="absolute inset-y-0 w-px bg-line" style={{ left: at(year) }} />
      ))}
      <span
        className="absolute top-1/2 h-2.5 min-w-1 -translate-y-1/2 rounded-sm bg-gilt"
        style={{ left: `${left}%`, width: `${width}%` }}
      />
    </div>
  );
}
