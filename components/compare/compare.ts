import type { ThinkerProfile } from '../../domain/library.js';
import type { ThinkerSummary } from '../../domain/thinkers.js';
import { normalise } from '../library/filter.js';

export interface Side {
  thinker: ThinkerSummary;
  profile: ThinkerProfile | undefined;
}

const list = (items: readonly string[]) =>
  new Intl.ListFormat('en-GB', { style: 'long', type: 'conjunction' }).format(items);

const years = (n: number) => `${n} ${n === 1 ? 'year' : 'years'}`;

/** There is no year zero, so a span across BCE and CE is one year shorter. */
const between = (from: number, to: number) => to - from - (from < 0 && to > 0 ? 1 : 0);

/** What the dates alone show. Overlapping lives do not mean two people met. */
export function lifetimes(a: ThinkerSummary, b: ThinkerSummary, now: number): string {
  const fiction = [a, b].filter((t) => t.category !== 'historical_person');
  if (fiction.length > 0) {
    const names = list(fiction.map((t) => t.name));
    const verb = fiction.length === 1 ? 'is a fictional character' : 'are fictional characters';
    return `${names} ${verb}, so there are no two lifetimes to set side by side.`;
  }
  if (a.birthYear === null || b.birthYear === null) {
    return 'We do not hold birth dates for both, so we cannot say whether their lives overlapped.';
  }
  const [first, second] = a.birthYear <= b.birthYear ? [a, b] : [b, a];
  const firstEnd = first.deathYear ?? now;
  const secondStart = second.birthYear!;
  const approximate = a.datesApproximate || b.datesApproximate;
  // "About 1816 years" would claim more than uncertain dates allow.
  const span = (n: number) =>
    approximate ? `about ${years(n >= 100 ? Math.round(n / 10) * 10 : n)}` : years(n);
  if (secondStart > firstEnd) {
    return `They never lived at the same time. ${first.name} died ${span(between(firstEnd, secondStart))} before ${second.name} was born.`;
  }
  const shared = between(secondStart, Math.min(firstEnd, second.deathYear ?? now));
  return `Their lives overlapped for ${span(shared)}.`;
}

export interface Overlap {
  label: string;
  shared: string[];
  onlyA: string[];
  onlyB: string[];
}

/** Labels the two records share or do not. Sources are compared by id. */
export function overlaps(a: Side, b: Side): Overlap[] {
  const split = (label: string, x: readonly string[], y: readonly string[]): Overlap => ({
    label,
    shared: x.filter((v) => y.includes(v)),
    onlyA: x.filter((v) => !y.includes(v)),
    onlyB: y.filter((v) => !x.includes(v)),
  });
  // Topics and fields are one list here: a word in one record's topics can be in the other's fields.
  const subjects = (s: Side) => [
    ...new Set([...s.thinker.topics, ...(s.profile?.disciplines ?? [])]),
  ];
  const out = [split('Subjects', subjects(a), subjects(b))];
  if (a.profile && b.profile) {
    out.push(
      split('Traditions', a.profile.traditions, b.profile.traditions),
      split('Sources', a.profile.sourceIds, b.profile.sourceIds),
    );
  }
  return out;
}

/** A few plain sentences, each one read straight off the two records. */
export function synthesise(a: Side, b: Side, now: number): string[] {
  const found = overlaps(a, b);
  const shared = (label: string) => found.find((o) => o.label === label)?.shared ?? [];
  const sentences = [lifetimes(a.thinker, b.thinker, now)];

  const subjects = shared('Subjects');
  const missing = [a, b].filter((s) => !s.profile).map((s) => s.thinker.name);
  sentences.push(
    subjects.length > 0
      ? `Both are listed under ${list(subjects)}.`
      : 'They share no listed subject.',
  );

  if (shared('Traditions').length > 0) {
    sentences.push(`Both belong to ${list(shared('Traditions'))}.`);
  }
  const sources = shared('Sources').length;
  if (sources > 0) {
    sentences.push(
      `Their profiles rely on ${sources} of the same ${sources === 1 ? 'source' : 'sources'}.`,
    );
  }
  if (missing.length > 0) {
    sentences.push(
      `${list(missing)} ${missing.length === 1 ? 'has' : 'have'} no full profile yet, so much of the table is empty on that side.`,
    );
  }
  return sentences;
}

/** Profile entries that use every word of the theme. */
export function mentions(profile: ThinkerProfile, theme: string): string[] {
  const words = normalise(theme)
    .split(/[^\p{L}\p{N}]+/u)
    .filter((w) => w.length > 2);
  if (words.length === 0) return [];
  const entries = [
    ...profile.keyIdeas.map((i) => `${i.title}: ${i.summary}`),
    ...profile.debateGuidance.corePositions,
  ];
  return entries.filter((e) => words.every((w) => normalise(e).includes(w)));
}
