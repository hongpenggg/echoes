import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { localDate } from '../../domain/learning.js';
import { useStore } from '../../services/persistence/store.js';
import { learningStore } from '../../services/learning.js';
import { Section } from '../ui/index.js';

type Rules = typeof import('../academy/daily.js');

/**
 * Today's challenge in one line. The catalogue loads after the page does, into
 * a row that already has its height, so nothing moves.
 */
export function DailyPrompt() {
  const { daily } = useStore(learningStore);
  const [rules, setRules] = useState<Rules>();

  useEffect(() => {
    let live = true;
    // If this fails the link still works, and the challenge page reports the problem.
    import('../academy/daily.js').then(
      (loaded) => live && setRules(loaded),
      () => {},
    );
    return () => {
      live = false;
    };
  }, []);

  const date = localDate();
  const status = daily.find((d) => d.date === date)?.status;

  return (
    <Section title="Today's challenge">
      <Link
        to="/academy/daily"
        className="flex h-20 flex-col justify-center border-y border-line hover:text-beam"
      >
        <span className="truncate text-beam">
          {rules ? rules.challengeOn(date, daily).title : 'One short problem in reasoning'}
        </span>
        <span className="truncate text-sm text-mist">
          {rules && status ? `${rules.STATUS_WORDS[status]} today` : 'About two minutes'}
        </span>
      </Link>
    </Section>
  );
}
