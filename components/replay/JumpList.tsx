import type { Mark } from './model.js';

export function JumpList({
  marks,
  turnOf,
  current,
  onJump,
}: {
  marks: readonly Mark[];
  turnOf: (messageId: string) => number;
  current: string;
  onJump: (messageId: string) => void;
}) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {marks.map((m) => (
        <li key={m.id}>
          <button
            type="button"
            aria-current={m.messageId === current ? 'true' : undefined}
            onClick={() => onJump(m.messageId)}
            className="flex min-h-11 w-full items-baseline justify-between gap-3 border-l-2 border-transparent py-2.5 pr-1 pl-2.5 text-left text-sm hover:bg-rise focus-visible:-outline-offset-2 aria-[current]:border-beam aria-[current]:bg-rise"
          >
            <span className="min-w-0">{m.label}</span>
            <span className="shrink-0 text-xs text-mist">Turn {turnOf(m.messageId)}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
