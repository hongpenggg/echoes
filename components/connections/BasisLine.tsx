import { CONNECTION_BASIS, type Connection } from '../../domain/connections.js';
import { DASHES } from './dashes.js';

/** A sample of the line, always beside or in place of nothing but its words. */
export function BasisLine({ basis }: { basis: Connection['basis'] }) {
  return (
    <svg
      viewBox="0 0 32 8"
      width="32"
      height="8"
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
    >
      <path
        d="M1 4H31"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray={DASHES[basis]}
      />
    </svg>
  );
}

export function BasisName({ basis }: { basis: Connection['basis'] }) {
  return (
    <span className="inline-flex items-center gap-2">
      <BasisLine basis={basis} />
      {CONNECTION_BASIS[basis]}
    </span>
  );
}

export function Legend() {
  return (
    <ul aria-label="Line styles" className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-mist">
      {(Object.keys(CONNECTION_BASIS) as Connection['basis'][]).map((basis) => (
        <li key={basis}>
          <BasisName basis={basis} />
        </li>
      ))}
    </ul>
  );
}
