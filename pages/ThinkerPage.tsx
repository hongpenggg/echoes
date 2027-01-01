import { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { LifeBar, TimelineAxis } from '../components/library/Timeline.js';
import {
  ButtonLink,
  EchoMark,
  echoCount,
  EmptyState,
  Page,
  Section,
  useDocumentTitle,
} from '../components/ui/index.js';
import { DEBATE_TOPICS } from '../content/topics.js';
import { THINKERS } from '../content/thinkers/index.js';
import { FIGURE_LABELS, lifespan, type ThinkerSummary } from '../domain/thinkers.js';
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

function Profile({ thinker }: { thinker: ThinkerSummary }) {
  useDocumentTitle(thinker.name);
  useEffect(() => recordThinkerVisit(thinker.id), [thinker.id]);

  return (
    <div className="max-w-4xl px-5 pt-8 pb-20 sm:px-10 sm:pt-14">
      <Header thinker={thinker} />
      {thinker.birthYear !== null && (
        <div className="mt-10 border-b border-line">
          <LifeBar thinker={thinker} className="h-10" />
          <TimelineAxis />
        </div>
      )}
      <About thinker={thinker} />
      <SuggestedTopics thinker={thinker} />
    </div>
  );
}

function Header({ thinker }: { thinker: ThinkerSummary }) {
  const rings = echoCount(thinker);
  const dates = lifespan(thinker);
  return (
    <header className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
      <EchoMark thinker={thinker} className="size-48 sm:size-64" />
      <div className="min-w-0">
        <h1 className="text-3xl font-light sm:text-4xl">{thinker.name}</h1>
        <p className="mt-2 text-lg">{thinker.title}</p>
        {dates ? (
          <p className="text-gilt">
            {dates}. {rings} {rings === 1 ? 'ring' : 'rings'}, one for each century since.
          </p>
        ) : (
          <p className="text-mist">{thinker.fictionalOrigin}</p>
        )}
        <p className="text-mist">
          {FIGURE_LABELS[thinker.category]}, {thinker.region ?? thinker.era}
        </p>
        <ButtonLink to={`/arena?thinker=${thinker.id}`} className="mt-5">
          Debate {thinker.name}
        </ButtonLink>
        <p className="mt-3 max-w-md text-sm text-mist">
          Every reply is an AI simulation. It can be wrong, and it is not a quotation.
        </p>
      </div>
    </header>
  );
}

function About({ thinker }: { thinker: ThinkerSummary }) {
  return (
    <>
      <Section title="About">
        <div className="measure space-y-4">
          <p className="text-lg">{thinker.shortDescription}</p>
          <p className="text-mist">{thinker.historicalContext}</p>
        </div>
      </Section>
      <Section title="Topics">
        <ul className="flex flex-wrap gap-x-6">
          {thinker.topics.map((topic) => (
            <li key={topic}>
              <Link
                to={`/library?topic=${encodeURIComponent(topic)}`}
                className="inline-flex min-h-11 items-center text-beam underline-offset-4 hover:underline"
              >
                {topic}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}

function SuggestedTopics({ thinker }: { thinker: ThinkerSummary }) {
  const topics = DEBATE_TOPICS.filter((t) => t.thinkerId === thinker.id);
  if (topics.length === 0) return null;
  return (
    <Section title="Where to start">
      <ul className="divide-y divide-line border-y border-line">
        {topics.map((t) => (
          <li key={t.id}>
            <Link
              to={`/arena?topic=${t.id}&thinker=${thinker.id}`}
              className="block py-4 hover:text-beam"
            >
              {t.proposition}
              <span className="mt-0.5 block text-sm text-mist">{t.whyThisThinker}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
