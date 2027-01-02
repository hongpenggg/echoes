import { useSyncExternalStore } from 'react';
import { z } from 'zod';
import { localStorageAdapter, type StorageAdapter, type WriteResult } from './storage.js';

/** Turns data written by schema version N into version N + 1. */
export type Migration = (data: unknown) => unknown;

export interface StoreOptions<T> {
  key: string;
  version: number;
  schema: z.ZodType<T>;
  initial: () => T;
  /** Keyed by the version being migrated from. */
  migrations?: Record<number, Migration>;
  /** Rescues what it can from data that fails validation, e.g. valid list items. */
  salvage?: (data: unknown) => T | undefined;
  adapter?: StorageAdapter;
}

export interface Store<T> {
  readonly key: string;
  get(): T;
  set(next: T): WriteResult;
  update(change: (current: T) => T): WriteResult;
  /** Back to the initial value, and removes the stored copy and its backup. */
  clear(): void;
  subscribe(listener: () => void): () => void;
  lastWrite(): WriteResult;
}

const envelopeSchema = z.object({
  schemaVersion: z.number().int().min(1),
  updatedAt: z.number(),
  data: z.unknown(),
});

const PREFIX = 'echoes:';
const allStores = new Set<Store<unknown>>();
const statusListeners = new Set<() => void>();
const failing = new Map<string, WriteResult>();
let worstWrite: WriteResult = 'saved';

function reportWrite(key: string, result: WriteResult): void {
  if (result === 'saved') failing.delete(key);
  else failing.set(key, result);
  const next = [...failing.values()][0] ?? 'saved';
  if (next === worstWrite) return;
  worstWrite = next;
  statusListeners.forEach((l) => l());
}

export function createStore<T>(options: StoreOptions<T>): Store<T> {
  const adapter = options.adapter ?? localStorageAdapter;
  const key = PREFIX + options.key;
  const backupKeys = ['backup', 'backup-2', 'backup-3'].map((n) => `${key}:${n}`);
  const listeners = new Set<() => void>();
  let cachedRaw: string | null | undefined;
  let cached: T;
  let lastWrite: WriteResult = 'saved';

  /** Unreadable data is kept aside, never silently thrown away. The first copies win. */
  const backup = (raw: string) => {
    for (const backupKey of backupKeys) {
      const held = adapter.read(backupKey);
      if (held === raw) return;
      if (held === null) {
        adapter.write(backupKey, raw);
        return;
      }
    }
  };

  function decode(raw: string | null): T {
    if (raw === null) return options.initial();
    let data: unknown;
    try {
      const envelope = envelopeSchema.parse(JSON.parse(raw));
      data = envelope.data;
      if (envelope.schemaVersion > options.version) {
        // Written by a newer release, e.g. a tab that has already been updated.
        backup(raw);
        return options.initial();
      }
      for (let v = envelope.schemaVersion; v < options.version; v++) {
        const migrate = options.migrations?.[v];
        if (!migrate) throw new Error(`No migration from version ${v}`);
        data = migrate(data);
      }
      const parsed = options.schema.safeParse(data);
      if (parsed.success) return parsed.data;
    } catch {
      // Fall through to salvage.
    }
    backup(raw);
    try {
      const rescued = options.salvage?.(data);
      if (rescued !== undefined) return rescued;
    } catch {
      // Nothing usable.
    }
    return options.initial();
  }

  const notify = () => listeners.forEach((l) => l());

  const store: Store<T> = {
    key,
    get() {
      // After a failed write the in-memory value is newer than what is stored.
      if (cachedRaw !== undefined && lastWrite !== 'saved') return cached;
      const raw = adapter.read(key);
      if (raw !== cachedRaw || cachedRaw === undefined) {
        cachedRaw = raw;
        cached = decode(raw);
      }
      return cached;
    },
    set(next) {
      const raw = JSON.stringify({
        schemaVersion: options.version,
        updatedAt: Date.now(),
        data: next,
      });
      lastWrite = adapter.write(key, raw);
      cachedRaw = raw;
      cached = next;
      reportWrite(key, lastWrite);
      notify();
      return lastWrite;
    },
    update(change) {
      return store.set(change(store.get()));
    },
    clear() {
      adapter.remove(key);
      backupKeys.forEach((k) => adapter.remove(k));
      cachedRaw = undefined;
      lastWrite = 'saved';
      reportWrite(key, 'saved');
      notify();
    },
    subscribe(listener) {
      listeners.add(listener);
      const onStorage = (e: StorageEvent) => {
        if (e.key === key || e.key === null) listener();
      };
      window.addEventListener('storage', onStorage);
      return () => {
        listeners.delete(listener);
        window.removeEventListener('storage', onStorage);
      };
    },
    lastWrite: () => lastWrite,
  };
  allStores.add(store as Store<unknown>);
  return store;
}

export function useStore<T>(store: Store<T>): T {
  return useSyncExternalStore(store.subscribe, store.get);
}

/** Tells the user when their work is only in memory. */
export function useStorageStatus(): WriteResult {
  return useSyncExternalStore(
    (l) => {
      statusListeners.add(l);
      return () => statusListeners.delete(l);
    },
    () => worstWrite,
  );
}

export function clearAllStores(): void {
  allStores.forEach((s) => s.clear());
}

/** Everything held on this device, for a full backup. */
export function exportAllStores(): Record<string, unknown> {
  return Object.fromEntries([...allStores].map((s) => [s.key, s.get()]));
}

/** Salvage helper for stores that hold a list: keeps the items that still validate. */
export function salvageList<T>(schema: z.ZodType<T>) {
  return (data: unknown): T[] | undefined => {
    if (!Array.isArray(data)) return undefined;
    return data.flatMap((item) => {
      const parsed = schema.safeParse(item);
      return parsed.success ? [parsed.data] : [];
    });
  };
}
