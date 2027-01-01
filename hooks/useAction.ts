import { useCallback, useEffect, useRef, useState } from 'react';
import { toRequestError, type RequestError } from '../services/apiClient.js';

/**
 * Runs an async action with busy and error state. Ignores calls made while one
 * is running, and passes an AbortSignal that fires when the component unmounts.
 */
export function useAction<Args extends unknown[]>(
  action: (signal: AbortSignal, ...args: Args) => Promise<void>,
) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<RequestError | null>(null);
  const controller = useRef<AbortController | null>(null);
  const latest = useRef(action);
  useEffect(() => {
    latest.current = action;
  });
  useEffect(
    () => () => {
      controller.current?.abort();
      controller.current = null;
    },
    [],
  );

  const run = useCallback(async (...args: Args): Promise<boolean> => {
    if (controller.current) return false;
    const current = new AbortController();
    controller.current = current;
    setBusy(true);
    setError(null);
    try {
      await latest.current(current.signal, ...args);
      return true;
    } catch (e) {
      const failure = toRequestError(e);
      if (failure.code !== 'aborted') setError(failure);
      return false;
    } finally {
      if (controller.current === current) {
        controller.current = null;
        setBusy(false);
      }
    }
  }, []);

  return { run, busy, error, clearError: useCallback(() => setError(null), []) };
}
