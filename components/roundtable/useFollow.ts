import { useEffect, useRef, useState } from 'react';

const NEAR = 160;

/**
 * Keeps the transcript at the newest entry, unless the reader has scrolled up
 * to read something earlier.
 */
export function useFollow(changes: string) {
  const ref = useRef<HTMLDivElement>(null);
  const following = useRef(true);
  const [behind, setBehind] = useState(false);

  const toNewest = () => {
    following.current = true;
    setBehind(false);
    const el = ref.current;
    if (el) el.scrollTop = el.scrollHeight;
  };

  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    following.current = el.scrollHeight - el.scrollTop - el.clientHeight < NEAR;
    if (following.current) setBehind(false);
  };

  const first = useRef(true);
  useEffect(() => {
    if (following.current) {
      const el = ref.current;
      if (el) el.scrollTop = el.scrollHeight;
    } else if (!first.current) {
      setBehind(true);
    }
    first.current = false;
  }, [changes]);

  return { ref, onScroll, behind, toNewest };
}
