import { Link } from 'react-router';
import type { DailyRecord } from '../../domain/learning.js';
import { Section } from '../ui/index.js';
import { challengeById, dayName, pastDays, STATUS_WORDS } from './daily.js';

export function DailyHistory({
  records,
  today,
}: {
  records: readonly DailyRecord[];
  today: string;
}) {
  const days = pastDays(records, today);
  return (
    <Section title="Earlier days">
      {days.length === 0 ? (
        <p className="measure text-mist">Days you answer or skip will be listed here.</p>
      ) : (
        <ul className="measure border-b border-line">
          {days.map((d) => {
            const challenge = challengeById(d.challengeId);
            return (
              <li
                key={d.date}
                className="flex flex-wrap items-center justify-between gap-x-6 border-t border-line py-2"
              >
                <span>
                  {dayName(d.date)}: {STATUS_WORDS[d.status].toLowerCase()}
                </span>
                {challenge && (
                  <Link
                    to={`/academy/lessons/${challenge.lessonId}`}
                    aria-label={`Lesson behind "${challenge.title}"`}
                    className="inline-flex min-h-11 items-center text-beam underline-offset-4 hover:underline"
                  >
                    {challenge.title}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </Section>
  );
}
