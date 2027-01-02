import { Link, useParams } from 'react-router';
import { ExerciseSteps } from '../components/academy/ExerciseSteps.js';
import { LessonNext } from '../components/academy/LessonNext.js';
import { LEVELS, lessonAfter } from '../components/academy/progress.js';
import { RichText } from '../components/academy/RichText.js';
import { ButtonLink, EmptyState, Page, Section } from '../components/ui/index.js';
import { getLesson, TRACKS, trackOf } from '../content/curriculum/index.js';
import type { Lesson } from '../domain/curriculum.js';
import { useStore } from '../services/persistence/store.js';
import { learningStore } from '../services/learning.js';

const link = 'text-beam underline underline-offset-4';

function Lead({ lesson }: { lesson: Lesson }) {
  const { completedLessons } = useStore(learningStore);
  const track = trackOf(lesson.id)!;
  const before = lesson.prerequisites
    .filter((id) => completedLessons[id] === undefined)
    .flatMap((id) => getLesson(id) ?? []);
  return (
    <>
      <p>{lesson.description}</p>
      <p className="mt-2 text-sm">
        Lesson {track.lessons.indexOf(lesson) + 1} of {track.lessons.length} in {track.title}.{' '}
        {LEVELS[lesson.difficulty]}, about {lesson.minutes} minutes.
      </p>
      {before.length > 0 && (
        <p className="mt-2 text-sm">
          It is easier after{' '}
          {before.map((l, i) => (
            <span key={l.id}>
              {i > 0 && ' and '}
              <Link to={`/academy/lessons/${l.id}`} className={link}>
                {l.title}
              </Link>
            </span>
          ))}
          , but you can start here.
        </p>
      )}
    </>
  );
}

export default function LessonPage() {
  const { lessonId = '' } = useParams();
  const lesson = getLesson(lessonId);

  if (!lesson) {
    return (
      <Page title="Lesson not found" width="reading">
        <EmptyState
          title="There is no lesson at this address."
          action={<ButtonLink to="/academy">See all lessons</ButtonLink>}
        />
      </Page>
    );
  }

  return (
    <Page title={lesson.title} lead={<Lead lesson={lesson} />} width="reading">
      <Section title="What you will be able to do" className="mt-0!">
        <ul className="measure list-disc space-y-1 pl-5">
          {lesson.objectives.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </Section>
      <Section title="The idea">
        <div className="measure space-y-4">
          {lesson.explanation.map((p) => (
            <p key={p}>
              <RichText text={p} />
            </p>
          ))}
        </div>
      </Section>
      <Section title="Examples">
        <ul className="measure">
          {lesson.examples.map((x) => (
            <li key={x.title} className="border-t border-line py-5">
              <h3 className="font-medium">
                {x.kind === 'example' ? 'Example' : 'Counterexample'}: {x.title}
              </h3>
              <p className="mt-3 border-l-2 border-edge pl-4">{x.text}</p>
              <p className="mt-3 text-mist">{x.analysis}</p>
            </li>
          ))}
        </ul>
      </Section>
      <ExerciseSteps lesson={lesson} />
      <LessonNext lesson={lesson} next={lessonAfter(TRACKS, lesson.id)} />
    </Page>
  );
}
