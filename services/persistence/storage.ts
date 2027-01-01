/**
 * The only module that touches localStorage. Everything else goes through
 * `createStore`, so the backend can move to IndexedDB later.
 */
export type WriteResult = 'saved' | 'quota_exceeded' | 'unavailable';

export interface StorageAdapter {
  read(key: string): string | null;
  write(key: string, value: string): WriteResult;
  remove(key: string): void;
}

function isQuotaError(e: unknown): boolean {
  return (
    e instanceof DOMException &&
    (e.name === 'QuotaExceededError' || e.name === 'NS_ERROR_DOM_QUOTA_REACHED')
  );
}

export const localStorageAdapter: StorageAdapter = {
  read(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  write(key, value) {
    try {
      window.localStorage.setItem(key, value);
      return 'saved';
    } catch (e) {
      return isQuotaError(e) ? 'quota_exceeded' : 'unavailable';
    }
  },
  remove(key) {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Nothing to remove when storage is unavailable.
    }
  },
};
