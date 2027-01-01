/** Daily challenge rules that need the catalogue but not the 300 KB curriculum. */
import { DAILY_CHALLENGES } from '../../content/curriculum/daily-challenges.js';
import type { DailyChallenge } from '../../domain/curriculum.js';
import { dailyIndex, type DailyRecord } from '../../domain/learning.js';

export const challengeById = (id: string): DailyChallenge | undefined =>
  DAILY_CHALLENGES.find((c) => c.id === id);

/** What was answered or skipped stays the day's challenge, even if the catalogue changes. */
export function challengeOn(date: string, records: readonly DailyRecord[]): DailyChallenge {
  const record = records.find((d) => d.date === date);
  return (
    (record && challengeById(record.challengeId)) ??
    DAILY_CHALLENGES[dailyIndex(date, DAILY_CHALLENGES.length)]!
  );
}

export const STATUS_WORDS: Record<DailyRecord['status'], string> = {
  completed: 'Done',
  attempted: 'Tried',
  skipped: 'Skipped',
};

/** Earlier days that were answered or skipped, newest first. Missed days are not listed. */
export const pastDays = (
  records: readonly DailyRecord[],
  today: string,
  limit = 7,
): DailyRecord[] =>
  records
    .filter((d) => d.date < today)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit);

export function dayName(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(y!, m! - 1, d).toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}
