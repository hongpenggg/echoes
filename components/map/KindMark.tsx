import type { ArgumentNodeKind } from '../../domain/analysis.js';

/** One outline shape per kind, always beside the kind's name. */
const SHAPES: Record<ArgumentNodeKind, string> = {
  thesis: 'M8 1.5 14.5 8 8 14.5 1.5 8ZM8 5.5 10.5 8 8 10.5 5.5 8Z',
  claim: 'M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2Z',
  premise: 'M2.5 2.5h11v11h-11Z',
  evidence: 'M2.5 2.5h11v11h-11ZM2.5 8h11',
  assumption: 'M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2ZM2 8h12',
  objection: 'M8 2 14.5 13.5h-13Z',
  rebuttal: 'M1.5 2.5h13L8 14Z',
  question: 'M5 5.5a3 3 0 1 1 4.2 2.8C8.4 8.7 8 9.2 8 10.5M8 13.2v.6',
};

export function KindMark({ kind }: { kind: ArgumentNodeKind }) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      strokeDasharray={kind === 'assumption' ? '2.6 1.6' : undefined}
    >
      <path d={SHAPES[kind]} />
    </svg>
  );
}
