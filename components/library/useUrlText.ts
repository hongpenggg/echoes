import { useState } from 'react';
import { useLocation, useNavigationType, useSearchParams } from 'react-router';

/**
 * Text for a field that is mirrored in the URL. The router applies URL changes
 * in a transition, which drops letters from a field bound straight to it, so the
 * field has its own state. The caller writes the URL with `replace`.
 */
export function useUrlText(param: string) {
  const [params] = useSearchParams();
  const { key } = useLocation();
  const navigation = useNavigationType();
  const [text, setText] = useState(() => params.get(param) ?? '');
  const [seenKey, setSeenKey] = useState(key);
  if (key !== seenKey) {
    setSeenKey(key);
    // Our own writes replace. Anything else (a link, Back) brings its own value.
    if (navigation !== 'REPLACE') setText(params.get(param) ?? '');
  }
  return [text, setText] as const;
}
