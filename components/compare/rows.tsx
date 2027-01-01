import type { ReactNode } from 'react';
import { getSource } from '../../content/sources/index.js';
import { Bullets } from '../library/ProfileSection.js';
import { Cite, SourceButton } from '../sources/Cite.js';
import { mentions, type Side } from './compare.js';

export interface Row {
  label: string;
  /** null means this side has nothing under this heading. */
  cell: (side: Side) => ReactNode | null;
}

const none = (items: readonly unknown[] | undefined) => !items || items.length === 0;

export function rows(theme: string): Row[] {
  const out: Row[] = [];
  if (theme.trim()) {
    out.push({
      label: `Entries using “${theme.trim()}”`,
      cell: ({ profile }) => {
        const found = profile ? mentions(profile, theme) : [];
        return found.length === 0 ? null : <Bullets items={found} />;
      },
    });
  }
  out.push(
    {
      label: 'Life',
      cell: ({ profile }) =>
        profile ? (
          <>
            <p>{profile.biography.text}</p>
            <Cite ids={profile.biography.sourceIds} />
          </>
        ) : null,
    },
    {
      label: 'Traditions and fields',
      cell: ({ profile }) =>
        profile ? <p>{[...profile.traditions, ...profile.disciplines].join(', ')}</p> : null,
    },
    {
      label: 'Core positions',
      cell: ({ profile }) =>
        none(profile?.debateGuidance.corePositions) ? null : (
          <Bullets items={profile!.debateGuidance.corePositions} />
        ),
    },
    {
      label: 'Key ideas',
      cell: ({ profile }) =>
        profile ? (
          <ul className="space-y-3">
            {profile.keyIdeas.map((i) => (
              <li key={i.id}>
                <p className="font-medium">{i.title}</p>
                <p>{i.summary}</p>
                {i.interpretation && <p className="text-mist">Our interpretation.</p>}
                <Cite ids={i.sourceIds} />
              </li>
            ))}
          </ul>
        ) : null,
    },
    {
      label: 'How they argue',
      cell: ({ profile }) => (profile ? <p>{profile.debateGuidance.style}</p> : null),
    },
    {
      label: 'Criticisms',
      cell: ({ profile }) =>
        profile ? (
          <ul className="space-y-3">
            {profile.criticisms.map((c) => (
              <li key={c.text}>
                <p>{c.text}</p>
                <Cite ids={c.sourceIds} />
              </li>
            ))}
          </ul>
        ) : null,
    },
    {
      label: 'Where the record is silent',
      cell: ({ profile }) =>
        none(profile?.debateGuidance.undocumented) ? null : (
          <Bullets items={profile!.debateGuidance.undocumented} />
        ),
    },
    {
      label: 'Works',
      cell: ({ profile }) =>
        none(profile?.majorWorks) ? null : (
          <Bullets
            items={profile!.majorWorks.map((w) => (w.date ? `${w.title} (${w.date})` : w.title))}
          />
        ),
    },
    {
      label: 'Sources',
      cell: ({ profile }) =>
        profile ? (
          <ul>
            {profile.sourceIds.map((id) => {
              const source = getSource(id);
              return (
                source && (
                  <li key={id}>
                    <SourceButton source={source} />
                  </li>
                )
              );
            })}
          </ul>
        ) : null,
    },
  );
  return out;
}
