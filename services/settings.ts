import { z } from 'zod';
import { createStore } from './persistence/store.js';

const settingsSchema = z.object({
  /** Critical feedback during a debate is opt-in. */
  liveFeedback: z.boolean(),
  recentThinkerIds: z.array(z.string()).max(12),
});
export type Settings = z.infer<typeof settingsSchema>;

export const settingsStore = createStore<Settings>({
  key: 'settings',
  version: 1,
  schema: settingsSchema,
  initial: () => ({ liveFeedback: false, recentThinkerIds: [] }),
});

export function recordThinkerVisit(id: string): void {
  settingsStore.update((s) => ({
    ...s,
    recentThinkerIds: [id, ...s.recentThinkerIds.filter((x) => x !== id)].slice(0, 12),
  }));
}
