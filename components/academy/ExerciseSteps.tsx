import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import type { Lesson } from '../../domain/curriculum.js';
import { useStore } from '../../services/persistence/store.js';
import {
  completeLesson,
  learningStore,
  newAttempt,
  recordAttempt,
} from '../../services/learning.js';
import { Button, Section } from '../ui/index.js';
import { Exercise, skillName } from './Exercise.js';
import { latestAnswers, resumeIndex } from './progress.js';

/** A lesson's exercises, one at a time. Answering them all finishes the lesson. */
export function ExerciseSteps({ lesson }: { lesson: Lesson }) {
  const { attempts, completedLessons } = useStore(learningStore);
  const answered = latestAnswers(attempts);
  const [index, setIndex] = useState(() => resumeIndex(lesson, answered));
  const heading = useRef<HTMLHeadingElement>(null);
  const exercise = lesson.exercises[index]!;
  const total = lesson.exercises.length;
  const done = completedLessons[lesson.id] !== undefined;

  const go = (to: number) => {
    flushSync(() => setIndex(to));
    heading.current?.focus();
  };

  return (
    <Section title="Check your understanding">
      <h3 ref={heading} tabIndex={-1} className="mb-3 text-sm text-mist">
        Exercise {index + 1} of {total}: {skillName(exercise)}
      </h3>
      <Exercise
        key={exercise.id}
        exercise={exercise}
        previous={answered.get(exercise.id)}
        onAttempt={(answer, correct) => {
          recordAttempt(
            newAttempt({ exerciseId: exercise.id, lessonId: lesson.id, answer, correct }),
          );
          const now = latestAnswers(learningStore.get().attempts);
          if (!done && lesson.exercises.every((e) => now.has(e.id))) completeLesson(lesson.id);
        }}
      />
      <div className="mt-8 flex flex-wrap gap-3">
        {index > 0 && (
          <Button variant="secondary" onClick={() => go(index - 1)}>
            Previous exercise
          </Button>
        )}
        {index < total - 1 && (
          <Button variant="secondary" onClick={() => go(index + 1)}>
            Next exercise
          </Button>
        )}
      </div>
      <p role="status" className="mt-4 text-sm text-fern">
        {done ? 'You have finished this lesson.' : ''}
      </p>
    </Section>
  );
}
