import { Link } from 'react-router';
import { getLesson } from '../../content/curriculum/index.js';
import { getSource } from '../../content/sources/index.js';
import { getThinker } from '../../content/thinkers/index.js';
import type { Scenario } from '../../domain/scenario.js';
import { SourceButton } from '../sources/Cite.js';
import { ButtonLink, Section } from '../ui/index.js';
import { scenarioSourceIds } from './model.js';

const row = 'flex min-h-11 items-center gap-3 py-2 text-beam hover:underline';

export function Onward({ scenario }: { scenario: Scenario }) {
  const thinkers = scenario.thinkerIds.flatMap((id) => getThinker(id) ?? []);
  const lessons = scenario.lessonIds.flatMap((id) => getLesson(id) ?? []);
  const sources = scenarioSourceIds(scenario).flatMap((id) => getSource(id) ?? []);
  return (
    <>
      <Section title="Take it further">
        <p className="measure font-medium">{scenario.debateTopic}</p>
        <ButtonLink
          to={`/arena?custom=${encodeURIComponent(scenario.debateTopic)}`}
          variant="secondary"
          className="mt-3"
        >
          Debate this question
        </ButtonLink>
        <div className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {thinkers.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-mist">Related thinkers</h3>
              <ul>
                {thinkers.map((t) => (
                  <li key={t.id}>
                    <Link to={`/library/${t.slug}`} className={row}>
                      {t.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {lessons.length > 0 && (
            <div>
              <h3 className="text-sm font-medium text-mist">Related lessons</h3>
              <ul>
                {lessons.map((l) => (
                  <li key={l.id}>
                    <Link to={`/academy/lessons/${l.id}`} className={row}>
                      {l.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Section>
      <Section title="Sources">
        <ul>
          {sources.map((s) => (
            <li key={s.id}>
              <SourceButton source={s} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
