import { Link } from 'react-router';
import { getLesson } from '../../content/curriculum/index.js';

/** Loaded on demand: the curriculum is large. */
export default function Lesson({ lessonId, why }: { lessonId: string; why: string }) {
  const lesson = getLesson(lessonId);
  if (!lesson) return null;
  return (
    <p className="measure mt-5">
      {why} A lesson that may help:{' '}
      <Link to={`/academy/lessons/${lesson.id}`} className="text-beam underline underline-offset-4">
        {lesson.title}
      </Link>
      .
    </p>
  );
}
