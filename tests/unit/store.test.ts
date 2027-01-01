import { describe, expect, it, vi } from 'vitest';
import { z } from 'zod';
import { createStore, salvageList } from '../../services/persistence/store.js';

const item = z.object({ n: z.number() });
let seq = 0;
const make = (version = 1, extra: object = {}) =>
  createStore({
    key: `t${seq++}`,
    version,
    schema: z.array(item),
    initial: () => [],
    salvage: salvageList(item),
    ...extra,
  });
const put = (key: string, schemaVersion: number, data: unknown) =>
  localStorage.setItem(key, JSON.stringify({ schemaVersion, updatedAt: 1, data }));

describe('createStore', () => {
  it('round trips and notifies', () => {
    const store = make();
    const listener = vi.fn();
    const off = store.subscribe(listener);
    expect(store.set([{ n: 1 }])).toBe('saved');
    expect(listener).toHaveBeenCalledTimes(1);
    off();
    expect(JSON.parse(localStorage.getItem(store.key)!)).toMatchObject({
      schemaVersion: 1,
      data: [{ n: 1 }],
    });
    expect(store.get()).toEqual([{ n: 1 }]);
    expect(store.get()).toBe(store.get());
  });

  it('runs the migration chain in order', () => {
    const store = make(3, {
      migrations: {
        1: (d: number[]) => d.map((n) => ({ value: n })),
        2: (d: Array<{ value: number }>) => d.map(({ value }) => ({ n: value * 10 })),
      },
    });
    put(store.key, 1, [1, 2]);
    expect(store.get()).toEqual([{ n: 10 }, { n: 20 }]);
  });

  it('keeps a backup when a migration is missing', () => {
    const store = make(3, { migrations: { 2: (d: unknown) => d } });
    put(store.key, 1, [{ n: 1 }]);
    const raw = localStorage.getItem(store.key);
    store.get();
    expect(localStorage.getItem(`${store.key}:backup`)).toBe(raw);
  });

  it.each(['{{{', '"text"', '{"data":[]}', ''])('survives corrupted %j', (raw) => {
    const store = make();
    localStorage.setItem(store.key, raw);
    expect(store.get()).toEqual([]);
    expect(localStorage.getItem(`${store.key}:backup`)).toBe(raw);
  });

  it('does not misread a newer version and backs it up before it is overwritten', () => {
    const store = make();
    put(store.key, 9, [{ n: 1 }]);
    const raw = localStorage.getItem(store.key);
    expect(store.get()).toEqual([]);
    store.set([{ n: 2 }]);
    expect(localStorage.getItem(`${store.key}:backup`)).toBe(raw);
  });

  it('salvages the good items of a list and backs up the original', () => {
    const store = make();
    put(store.key, 1, [{ n: 1 }, { n: 'bad' }, null, { n: 2 }]);
    const raw = localStorage.getItem(store.key);
    expect(store.get()).toEqual([{ n: 1 }, { n: 2 }]);
    expect(localStorage.getItem(`${store.key}:backup`)).toBe(raw);
  });

  it('does not lose a second unreadable payload when a backup already exists', () => {
    const store = make();
    localStorage.setItem(store.key, 'first corruption');
    store.get();
    put(store.key, 9, [{ n: 42 }]);
    const newer = localStorage.getItem(store.key);
    store.set([...store.get(), { n: 1 }]);
    const kept = Object.keys(localStorage).map((k) => localStorage.getItem(k));
    expect(kept).toContain(newer);
  });

  it('keeps the value in memory and reports a full quota, then recovers', () => {
    const store = make();
    store.set([{ n: 1 }]);
    const spy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('full', 'QuotaExceededError');
    });
    expect(store.set([{ n: 2 }])).toBe('quota_exceeded');
    expect(store.get()).toEqual([{ n: 2 }]);
    expect(store.lastWrite()).toBe('quota_exceeded');
    spy.mockRestore();
    expect(store.update((all) => [...all, { n: 3 }])).toBe('saved');
    expect(store.get()).toEqual([{ n: 2 }, { n: 3 }]);
  });

  it('works in memory when storage throws on every access', () => {
    for (const method of ['getItem', 'setItem', 'removeItem'] as const) {
      vi.spyOn(Storage.prototype, method).mockImplementation(() => {
        throw new DOMException('denied', 'SecurityError');
      });
    }
    const store = make();
    expect(store.get()).toEqual([]);
    expect(store.set([{ n: 5 }])).toBe('unavailable');
    expect(store.get()).toEqual([{ n: 5 }]);
    expect(() => store.clear()).not.toThrow();
  });
});
