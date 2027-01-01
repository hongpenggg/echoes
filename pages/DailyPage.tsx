import { challengeOn, dayName } from '../components/academy/daily.js';
import { DailyHistory } from '../components/academy/DailyHistory.js';
import { Exercise } from '../components/academy/Exercise.js';
import { challengeDebateLink } from '../components/academy/progress.js';
import { Button, ButtonLink, Page, Section } from '../components/ui/index.js';
import { CHALLENGE_CATALOGUE_VERSION } from '../content/curriculum/daily-challenges.js';
import { getLesson } from '../content/curriculum/index.js';
import { CHALLENGE_TYPES } from '../domain/curriculum.js';
import { localDate } from '../domain/learning.js';
import { useStore } from '../services/persistence/store.js';
import { learningStore, newAttempt, recordDaily } from '../services/learning.js';

export default function DailyPage() {
  const { daily } = useStore(learningStore);
  const date = localDate();
  const challenge = challengeOn(date, daily);
  const record = daily.find((d) => d.date === date);
  const lesson = getLesson(challenge.lessonId);
  const stamp = { id: challenge.id, catalogueVersion: CHALLENGE_CATALOGUE_VERSION };

  return (
    <Page
      title="Daily challenge"
      lead="One short problem a day. It is the same all day, and skipping costs nothing."
      width="reading"
    >
      <Section title={challenge.title} className="mt-0!">
        <p className="mb-5 flex flex-wrap gap-x-6 text-sm text-mist">
          <span>{CHALLENGE_TYPES[challenge.type]}</span>
          <span>{dayName(date)}</span>
        </p>
        <Exercise
          key={`${date}-${challenge.id}`}
          exercise={challenge.exercise}
          previous={record?.attempts.at(-1)?.answer}
          onAttempt={(answer, correct) =>
            recordDaily(
              stamp,
              {
                status: correct === false ? 'attempted' : 'completed',
                attempt: newAttempt({
                  exerciseId: challenge.exercise.id,
                  lessonId: challenge.lessonId,
                  answer,
                  correct,
                }),
              },
              date,
            )
          }
        />
        {!record && (
          <Button
            variant="secondary"
            className="mt-3"
            onClick={() => recordDaily(stamp, { status: 'skipped' }, date)}
          >
            Skip today's challenge
          </Button>
        )}
        <p role="status" className="mt-3 text-sm text-mist">
          {record?.status === 'skipped' &&
            'Skipped for today. You can still answer it if you change your mind.'}
        </p>
      </Section>

      <Section title="Take it further">
        <p className="measure text-mist">
          Debate a related question with an AI simulation: {challenge.practiseIn.topic}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <ButtonLink
            to={challengeDebateLink(challenge.practiseIn, lesson?.relatedThinkerIds[0])}
            variant="secondary"
          >
            Debate this
          </ButtonLink>
          {lesson && (
            <ButtonLink to={`/academy/lessons/${lesson.id}`} variant="quiet">
              Read the lesson: {lesson.title}
            </ButtonLink>
          )}
        </div>
      </Section>

      <DailyHistory records={daily} today={date} />
    </Page>
  );
}
