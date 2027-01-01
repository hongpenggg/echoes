import { Link } from 'react-router';
import { getThinker } from '../../content/thinkers/index.js';
import type { Lesson } from '../../domain/curriculum.js';
import { FORMATS } from '../../domain/formats.js';
import { ButtonLink, EchoMark, Section } from '../ui/index.js';
import { lessonDebateLink, practiceTopic } from './progress.js';

const link = 'text-beam underline-offset-4 hover:underline';

/** Everything after the exercises: what to keep, and where to take it. */
export function LessonNext({ lesson, next }: { lesson: Lesson; next?: Lesson }) {
  const thinkers = lesson.relatedThinkerIds.flatMap((id) => getThinker(id) ?? []);
  return (
    <>
      <Section title="Takeaway">
        <p className="measure text-lg">{lesson.takeaway}</p>
      </Section>

      <Section title="Practise in a debate">
        <p className="measure">{lesson.practiseIn.why}</p>
        <p className="measure mt-2 text-mist">
          {FORMATS[lesson.practiseIn.format].name} on this claim:{' '}
          {practiceTopic(lesson).proposition} You can change the topic before you start. Your
          opponent is an AI simulation.
        </p>
        <ButtonLink to={lessonDebateLink(lesson)} className="mt-4">
          Set up this debate
        </ButtonLink>
      </Section>

      {thinkers.length > 0 && (
        <Section title="Related thinkers">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {thinkers.map((t) => (
              <li key={t.id}>
                <Link to={`/library/${t.slug}`} className="flex items-center gap-3 hover:text-beam">
                  <EchoMark thinker={t} size={44} />
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {lesson.reading.length > 0 && (
        <Section title="Further reading">
          <ul className="measure space-y-1">
            {lesson.reading.map((r) => (
              <li key={r.url}>
                <a
                  href={r.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`${link} inline-block py-2`}
                >
                  {r.title}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                {(r.author || r.note) && (
                  <p className="text-sm text-mist">
                    {[r.author, r.note].filter(Boolean).join('. ')}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </Section>
      )}

      <div className="mt-14 border-t border-line pt-6">
        {next ? (
          <>
            <h2 className="text-sm text-mist">Next lesson</h2>
            <p className="mt-1 text-xl">{next.title}</p>
            <p className="measure mt-1 text-mist">{next.description}</p>
          </>
        ) : (
          <h2 className="text-xl">That was the last lesson.</h2>
        )}
        <div className="mt-4 flex flex-wrap gap-3">
          {next && (
            <ButtonLink to={`/academy/lessons/${next.id}`} variant="secondary">
              Open the next lesson
            </ButtonLink>
          )}
          <ButtonLink to="/academy" variant="quiet">
            All lessons
          </ButtonLink>
        </div>
      </div>
    </>
  );
}
