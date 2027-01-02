import { Reference } from '../components/academy/Reference.js';
import { challengeOn, STATUS_WORDS } from '../components/academy/daily.js';
import { LEVELS, nextStep } from '../components/academy/progress.js';
import { TrackList } from '../components/academy/TrackList.js';
import { ButtonLink, Page, Section } from '../components/ui/index.js';
import { TRACKS, trackOf } from '../content/curriculum/index.js';
import { CHALLENGE_TYPES } from '../domain/curriculum.js';
import { localDate } from '../domain/learning.js';
import { useStore } from '../services/persistence/store.js';
import { learningStore } from '../services/learning.js';

const HEADINGS = { start: 'Start here', continue: 'Continue', done: 'Every lesson done' };

export default function AcademyPage() {
  const { completedLessons, attempts, daily } = useStore(learningStore);
  const { kind, lesson } = nextStep(TRACKS, { completedLessons, attempts });
  const today = localDate();
  const challenge = challengeOn(today, daily);
  const status = daily.find((d) => d.date === today)?.status;

  return (
    <Page
      title="Academy"
      lead="Short lessons on how arguments work and how they go wrong. Take them in any order."
    >
      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-2">
        <Section title={HEADINGS[kind]} className="mt-0! border-t border-beam pt-5">
          {lesson ? (
            <>
              <p className="text-lg font-medium">{lesson.title}</p>
              <p className="measure mt-1 text-mist">{lesson.description}</p>
              <p className="mt-2 text-sm text-mist">
                {trackOf(lesson.id)!.title}. {LEVELS[lesson.difficulty]}, about {lesson.minutes}{' '}
                minutes.
              </p>
              <ButtonLink to={`/academy/lessons/${lesson.id}`} className="mt-4">
                {kind === 'start' ? 'Start the first lesson' : 'Continue the lesson'}
              </ButtonLink>
            </>
          ) : (
            <>
              <p className="measure text-mist">
                You have finished all of them. Put one to work in a debate.
              </p>
              <ButtonLink to="/arena" className="mt-4">
                Set up a debate
              </ButtonLink>
            </>
          )}
        </Section>

        <Section title="Today's challenge" className="mt-0! border-t border-line pt-5">
          <p className="text-lg font-medium">{challenge.title}</p>
          <p className="measure mt-1 text-mist">{CHALLENGE_TYPES[challenge.type]}</p>
          <p className="mt-2 text-sm text-mist">
            {status ? `${STATUS_WORDS[status]} today.` : 'One short problem. Skip it if you like.'}
          </p>
          <ButtonLink to="/academy/daily" variant="secondary" className="mt-4">
            {status ? 'Look at it again' : "Open today's challenge"}
          </ButtonLink>
        </Section>
      </div>

      <Section title="Lessons">
        <TrackList tracks={TRACKS} completed={completedLessons} />
      </Section>

      <Section title="Logical fallacies">
        <p className="measure text-mist">
          Learn the common ways an argument goes wrong, and practise judging whether a label really
          fits.
        </p>
        <ButtonLink to="/academy/fallacies" variant="secondary" className="mt-4">
          Open the fallacy playground
        </ButtonLink>
      </Section>

      <Section title="Historical simulations">
        <p className="measure text-mist">
          Make a hard decision from history with only what could be known at the time.
        </p>
        <ButtonLink to="/simulations" variant="secondary" className="mt-4">
          Open the simulations
        </ButtonLink>
      </Section>

      <Reference />
    </Page>
  );
}
