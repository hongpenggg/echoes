import { useEffect } from 'react';
import { useParams } from 'react-router';
import { ProfileBody } from '../components/library/ProfileBody.js';
import { ProfileHeader } from '../components/library/ProfileHeader.js';
import { LifeBar, TimelineAxis } from '../components/library/Timeline.js';
import { ButtonLink, EmptyState, Page, useDocumentTitle } from '../components/ui/index.js';
import { CONNECTIONS } from '../content/connections/index.js';
import { THINKERS } from '../content/thinkers/index.js';
import { getProfile } from '../content/thinkers/profiles/index.js';
import type { ThinkerSummary } from '../domain/thinkers.js';
import { recordThinkerVisit } from '../services/settings.js';

export default function ThinkerPage() {
  const { slug } = useParams();
  const thinker = THINKERS.find((t) => t.slug === slug);
  if (!thinker) {
    return (
      <Page title="Figure not found">
        <EmptyState
          title="Nobody in the Library has this address."
          action={<ButtonLink to="/library">Browse the Library</ButtonLink>}
        />
      </Page>
    );
  }
  return <Profile key={thinker.id} thinker={thinker} />;
}

const SECTIONS = [
  ['about', 'About'],
  ['ideas', 'Ideas'],
  ['words', 'Passages'],
  ['works', 'Works'],
  ['start', 'Where to begin'],
  ['criticisms', 'Criticisms'],
  ['unknown', 'Unknowns'],
  ['sources', 'Sources'],
] as const;

function Profile({ thinker }: { thinker: ThinkerSummary }) {
  useDocumentTitle(thinker.name);
  useEffect(() => recordThinkerVisit(thinker.id), [thinker.id]);
  const profile = getProfile(thinker.id);

  return (
    <div className="max-w-4xl px-5 pt-8 pb-20 sm:px-10 sm:pt-14">
      <ProfileHeader thinker={thinker} status={profile?.contentStatus} />
      {CONNECTIONS.some((c) => c.from === thinker.id || c.to === thinker.id) && (
        <ButtonLink
          to={`/library/connections?focus=${thinker.id}`}
          variant="quiet"
          className="mt-3 -ml-5"
        >
          See connections
        </ButtonLink>
      )}
      {thinker.birthYear !== null && (
        <div className="mt-10 border-b border-line">
          <LifeBar thinker={thinker} className="h-10" />
          <TimelineAxis />
        </div>
      )}
      {profile && (
        <nav aria-label="On this page" className="sticky top-0 z-10 -mx-1 mt-6 bg-ink">
          <ul className="flex overflow-x-auto border-b border-line">
            {SECTIONS.map(([id, label]) => (
              <li key={id} className="shrink-0">
                <a
                  href={`#${id}`}
                  className="flex min-h-11 items-center px-3 text-sm text-mist hover:text-chalk focus-visible:-outline-offset-2"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <ProfileBody thinker={thinker} profile={profile} />
    </div>
  );
}
