import type { ThinkerSummary } from '../../domain/thinkers.js';

/** One ring for every century since the person died, to a minimum of one. */
export function echoCount(t: Pick<ThinkerSummary, 'deathYear'>, year = new Date().getFullYear()) {
  if (t.deathYear === null) return 0;
  return Math.max(1, Math.round((year - t.deathYear) / 100));
}

const FICTION_RINGS = 3;

function initials(name: string): string {
  const words = name
    .replace(/\(.*?\)/g, '')
    .trim()
    .split(/\s+/);
  const first = words[0]?.[0] ?? '';
  return words.length > 1 ? first + (words.at(-1)?.[0] ?? '') : first;
}

interface EchoMarkProps {
  thinker: Pick<ThinkerSummary, 'name' | 'category' | 'deathYear'>;
  /** Pixels, or any CSS length through `className` when omitted. */
  size?: number;
  className?: string;
  initialsClassName?: string;
  /** Plays the rings outwards once. For one hero per page at most. */
  animate?: boolean;
  /** Pulses while this thinker's reply is being written. */
  busy?: boolean;
}

/**
 * Stands in for a portrait. No likeness is claimed: the rings count the
 * centuries between this person and the reader. Fictional characters have no
 * century, so their rings are dashed.
 */
export function EchoMark({
  thinker,
  size,
  className,
  initialsClassName,
  animate,
  busy,
}: EchoMarkProps) {
  const fictional = thinker.category !== 'historical_person';
  const count = fictional ? FICTION_RINGS : echoCount(thinker);
  // At small sizes single rings cannot be told apart, so they close up into a
  // band that gets thicker with every century. Large marks spread them out.
  const compact = size !== undefined && size < 100;
  const inner = compact ? 29 : count < 5 ? 26 : 17;
  const outer = 48.5;
  const step = compact
    ? fictional
      ? 5
      : 0.8
    : count > 1
      ? Math.min((outer - inner) / (count - 1), 9)
      : 0;
  const strokeWidth = compact ? (fictional ? 1.8 : count < 4 ? 1.8 : 0.62) : 1.25;
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={`shrink-0 ${className ?? ''}`}
      aria-hidden="true"
      focusable="false"
    >
      <g
        fill="none"
        stroke={fictional ? 'var(--color-beam)' : 'var(--color-gilt)'}
        strokeWidth={strokeWidth}
      >
        {Array.from({ length: count }, (_, i) => (
          <circle
            key={i}
            cx="50"
            cy="50"
            r={inner + i * step}
            opacity={compact ? 1 : 1 - (i / Math.max(count, 2)) * 0.72}
            vectorEffect={compact ? undefined : 'non-scaling-stroke'}
            strokeDasharray={fictional ? (compact ? '5 5' : '3 5') : undefined}
            style={{
              transformOrigin: '50px 50px',
              ...(animate
                ? {
                    animation: `ring-out 700ms ${i * 35}ms cubic-bezier(0.2, 0.7, 0.3, 1) backwards`,
                  }
                : {}),
              ...(busy
                ? { animation: `pulse-ring 1.6s ${i * (900 / count)}ms ease-in-out infinite` }
                : {}),
            }}
          />
        ))}
      </g>
      <text
        x="50"
        y="50"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={compact ? 24 : count < 5 ? 20 : 14}
        fontWeight="500"
        fill="var(--color-chalk)"
        className={initialsClassName}
      >
        {initials(thinker.name)}
      </text>
    </svg>
  );
}
