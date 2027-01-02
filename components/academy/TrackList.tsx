import { Check } from 'lucide-react';
import { Link } from 'react-router';
import type { Track } from '../../domain/curriculum.js';
import type { LearningRecord } from '../../domain/learning.js';
import { doneCount, LEVELS } from './progress.js';

/** Tracks as reading lists, in the order the lessons are best taken. */
export function TrackList({
  tracks,
  completed,
}: {
  tracks: readonly Track[];
  completed: LearningRecord['completedLessons'];
}) {
  return (
    <>
      {tracks.map((t) => (
        <section
          key={t.id}
          aria-labelledby={`track-${t.id}`}
          className="grid gap-x-10 gap-y-3 border-t border-line py-8 lg:grid-cols-[18rem_minmax(0,1fr)]"
        >
          <div>
            <h3 id={`track-${t.id}`} className="text-lg font-medium">
              {t.title}
            </h3>
            <p className="measure mt-1 text-sm text-mist">{t.description}</p>
            <p className="mt-2 text-sm">
              {doneCount(t, completed)} of {t.lessons.length} done
            </p>
          </div>
          <ol className="min-w-0">
            {t.lessons.map((l, i) => (
              <li key={l.id} className="border-b border-line last:border-b-0">
                <Link
                  to={`/academy/lessons/${l.id}`}
                  className="group flex min-h-14 gap-4 py-3 focus-visible:-outline-offset-2"
                >
                  <span className="w-5 shrink-0 text-mist">{i + 1}</span>
                  <span className="flex min-w-0 flex-1 flex-col gap-x-6 sm:flex-row sm:justify-between">
                    <span className="group-hover:text-beam">{l.title}</span>
                    <span className="flex shrink-0 flex-wrap items-center gap-x-3 text-sm text-mist">
                      {completed[l.id] !== undefined && (
                        <span className="inline-flex items-center gap-1 text-fern">
                          <Check size={16} aria-hidden="true" />
                          Done
                        </span>
                      )}
                      <span className="sm:w-44 sm:text-right">
                        {l.minutes} min, {LEVELS[l.difficulty].toLowerCase()}
                      </span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </>
  );
}
