import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router';
import { CRITERIA, SCORE_LABELS } from '../../domain/evaluation.js';
import type { SkillSummary } from '../../domain/learning.js';
import { formatDate } from '../SessionList.js';
import { longDate } from './dates.js';
import { countText, trendText } from './skillText.js';

/** Height of the scale in pixels, and where a score of 1 to 5 sits inside it. */
const PLOT = 112;
const offset = (score: number) => 8 + ((5 - score) / 4) * (PLOT - 16);

/** One skill: what is known, each result as a dot, and the same results as a list. */
export function SkillRow({
  summary,
  titleOf,
}: {
  summary: SkillSummary;
  titleOf: (sessionId: string) => string;
}) {
  const id = useId();
  const { label, question } = CRITERIA.find((c) => c.id === summary.criterion)!;
  const { observations, count, from, to } = summary;
  const [active, setActive] = useState<string>();
  const scroller = useRef<HTMLDivElement>(null);
  const shown = observations.find((o) => o.sessionId === active) ?? observations.at(-1);
  const describe = (o: (typeof observations)[number]) =>
    `${formatDate(o.at)}: ${o.score} of 5 (${SCORE_LABELS[o.score]!.toLowerCase()}), ${titleOf(o.sessionId)}`;

  // The newest results matter most, so a long history opens at its right end.
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [count]);

  return (
    <section
      aria-labelledby={id}
      className="grid gap-x-10 gap-y-4 border-t border-line py-7 md:grid-cols-[16rem_minmax(0,1fr)]"
    >
      <div>
        <h3 id={id} className="font-medium">
          {label}
        </h3>
        <p className="mt-1 text-sm text-mist">{question}</p>
        <p className="mt-2 text-sm">
          {countText(count)}
          {count > 1 && ` From ${formatDate(from!)} to ${formatDate(to!)}.`}
        </p>
        {trendText(summary) && <p className="text-sm text-mist">{trendText(summary)}</p>}
      </div>

      {shown && (
        <div className="min-w-0">
          <div className="flex gap-2">
            <div aria-hidden="true" className="relative w-3 shrink-0 text-xs text-mist">
              {[5, 1].map((n) => (
                <span key={n} className="absolute -translate-y-1/2" style={{ top: offset(n) }}>
                  {n}
                </span>
              ))}
            </div>
            <div className="relative min-w-0 flex-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <div
                  key={n}
                  aria-hidden="true"
                  className="absolute inset-x-0 h-px bg-line"
                  style={{ top: offset(n) }}
                />
              ))}
              <div ref={scroller} className="relative overflow-x-auto">
                <ol className="flex w-max" aria-label={`${label}, oldest first`}>
                  {observations.map((o) => (
                    <li key={o.sessionId}>
                      <Link
                        to={`/debate/${o.sessionId}/report`}
                        aria-label={describe(o)}
                        onMouseEnter={() => setActive(o.sessionId)}
                        onFocus={() => setActive(o.sessionId)}
                        className="group block w-14 rounded-sm hover:bg-rise/50 focus-visible:-outline-offset-2"
                      >
                        <span className="relative block" style={{ height: PLOT }}>
                          <span
                            className="absolute left-1/2 size-3 -translate-1/2 rounded-full bg-beam ring-2 ring-ink group-hover:size-4 group-focus-visible:size-4"
                            style={{ top: offset(o.score) }}
                          />
                        </span>
                        <span className="block pt-1 pb-1 text-center text-xs whitespace-nowrap text-mist">
                          {formatDate(o.at)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
          <p className="mt-2 text-sm text-mist">
            <span className="text-chalk">
              {shown.score} of 5, {SCORE_LABELS[shown.score]!.toLowerCase()}
            </span>{' '}
            in “{titleOf(shown.sessionId)}”.
          </p>
          <details className="text-sm">
            <summary className="flex min-h-11 w-fit items-center text-beam sm:min-h-9">
              All results as a list
            </summary>
            <ul className="divide-y divide-line border-y border-line">
              {[...observations].reverse().map((o) => (
                <li key={o.sessionId}>
                  <Link
                    to={`/debate/${o.sessionId}/report`}
                    className="flex min-h-11 flex-wrap items-center gap-x-4 py-2 hover:text-beam"
                  >
                    <span className="w-36 shrink-0 text-mist">{longDate(o.at)}</span>
                    <span className="w-32 shrink-0">
                      {o.score} of 5, {SCORE_LABELS[o.score]!.toLowerCase()}
                    </span>
                    <span className="min-w-0 flex-1 basis-48">{titleOf(o.sessionId)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        </div>
      )}
    </section>
  );
}
