import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';

/**
 * Whether an answer is showing. Revealing moves focus to the result so it is
 * read out; restoring an earlier answer does not steal focus.
 */
export function useReveal(initially: boolean) {
  const [revealed, setRevealed] = useState(initially);
  const result = useRef<HTMLDivElement>(null);
  const reveal = () => {
    flushSync(() => setRevealed(true));
    result.current?.focus();
  };
  return { revealed, reveal, hide: () => setRevealed(false), result };
}
