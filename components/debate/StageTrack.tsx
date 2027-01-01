import { FORMATS, getStage, SOCRATIC_CHECKPOINT_EVERY } from '../../domain/formats.js';
import type { DebateSession } from '../../domain/session.js';

/** Where the debate stands. Only formats with a fixed order show their stages. */
export function StageTrack({ session }: { session: DebateSession }) {
  const format = FORMATS[session.format];
  const { stageId, argumentTurns, counter, sidesSwapped } = session.progress;

  if (format.linear) {
    const current = format.stages.findIndex((s) => s.id === stageId);
    return (
      <ol aria-label="Rounds" className="flex gap-1.5 overflow-x-auto text-xs sm:text-sm">
        {format.stages.map((s, i) => (
          <li
            key={s.id}
            aria-current={i === current ? 'step' : undefined}
            className={`min-w-20 flex-1 border-t-2 pt-1.5 ${
              i === current
                ? 'border-beam font-medium text-chalk'
                : i < current
                  ? 'border-signal text-mist'
                  : 'border-line text-mist'
            }`}
          >
            {s.label}
            {i < current && <span className="sr-only"> (done)</span>}
          </li>
        ))}
      </ol>
    );
  }

  let text: string | undefined;
  if (session.format === 'socratic') {
    const left = SOCRATIC_CHECKPOINT_EVERY - (argumentTurns % SOCRATIC_CHECKPOINT_EVERY);
    text =
      stageId === 'checkpoint'
        ? 'Your next answer will be followed by a summary.'
        : `${left} answers until the next summary. ${counter} so far.`;
  } else if (session.format === 'devils_advocate') {
    text = sidesSwapped
      ? 'Sides swapped: you are now arguing against your own position.'
      : 'Your opponent is arguing the other side on purpose, for practice.';
  } else {
    text = undefined;
  }
  return text ? (
    <p className="text-sm text-mist">
      {text}
      <span className="sr-only"> Current stage: {getStage(session.format, stageId)?.label}.</span>
    </p>
  ) : null;
}
