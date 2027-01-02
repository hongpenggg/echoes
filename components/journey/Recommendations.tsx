import { useState } from 'react';
import { Link } from 'react-router';
import { getLesson } from '../../content/curriculum/index.js';
import {
  LOW_SCORE,
  RECENT_WINDOW,
  REPEAT_MIN_SESSIONS,
  type Recommendation,
} from '../../domain/learning.js';
import { dismissRecommendation } from '../../services/learning.js';
import { Button, ButtonLink, EmptyState, Section } from '../ui/index.js';

const link =
  'inline-flex min-h-11 items-center text-beam underline-offset-4 hover:underline sm:min-h-8';

export function Recommendations({
  items,
  titleOf,
}: {
  items: readonly Recommendation[];
  titleOf: (sessionId: string) => string;
}) {
  const [dismissed, setDismissed] = useState(false);
  return (
    <Section title="What to practise next" className="mt-0!">
      {items.length === 0 ? (
        <EmptyState
          title="Nothing to suggest yet."
          action={
            <ButtonLink to="/academy" variant="secondary">
              Browse the Academy
            </ButtonLink>
          }
        >
          A suggestion appears only when the same thing shows up in at least {REPEAT_MIN_SESSIONS}{' '}
          debates. One debate on its own is not a pattern.
        </EmptyState>
      ) : (
        <ul className="divide-y divide-line border-y border-line">
          {items.map((r) => (
            <li key={r.id} className="py-5">
              <p className="measure font-medium">{r.reason}</p>
              <dl className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[8rem_minmax(0,1fr)]">
                <dt className="text-mist sm:pt-1">Lessons</dt>
                <dd>
                  {r.lessonIds.map((id) => {
                    const lesson = getLesson(id);
                    return (
                      lesson && (
                        <span key={id} className="mr-6 inline-block">
                          <Link to={`/academy/lessons/${id}`} className={link}>
                            {lesson.title}
                          </Link>
                        </span>
                      )
                    );
                  })}
                </dd>
                <dt className="text-mist sm:pt-1">Based on</dt>
                <dd>
                  <ul>
                    {r.sessionIds.map((id) => (
                      <li key={id}>
                        <Link to={`/debate/${id}/report`} className={link}>
                          {titleOf(id)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </dd>
              </dl>
              <Button
                variant="quiet"
                size="sm"
                className="mt-2 -ml-3"
                aria-label={`Dismiss the suggestion: ${r.reason}`}
                onClick={() => {
                  dismissRecommendation(r.id);
                  setDismissed(true);
                }}
              >
                Dismiss
              </Button>
            </li>
          ))}
        </ul>
      )}
      <p role="status" className="text-sm text-mist">
        {dismissed &&
          `Dismissed. It comes back only if the same thing shows up in ${REPEAT_MIN_SESSIONS} new debates.`}
      </p>
      <details className="measure mt-2 text-sm text-mist">
        <summary className="flex min-h-11 w-fit items-center text-beam sm:min-h-9">
          How suggestions are decided
        </summary>
        <p>
          A fixed rule, not a judgement about you. Echoes looks at your last {RECENT_WINDOW}{' '}
          assessed debates. It suggests lessons when at least {REPEAT_MIN_SESSIONS} of them have a
          score of {LOW_SCORE} or lower out of 5 on the same skill, or the same reasoning issue in
          their analysis notes. Notes you marked as not applying, and uncertain ones, are left out.
          The scores and notes themselves come from the AI review of each debate, which can be
          wrong.
        </p>
      </details>
    </Section>
  );
}
