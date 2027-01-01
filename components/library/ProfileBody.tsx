import { Link } from 'react-router';
import { getSource } from '../../content/sources/index.js';
import type { ThinkerProfile } from '../../domain/library.js';
import type { ThinkerSummary } from '../../domain/thinkers.js';
import { Cite } from '../sources/Cite.js';
import { SourceCard } from '../sources/SourceCard.js';
import { Passages } from './Passages.js';
import { startingQuestions } from './profile.js';
import { Bullets, ProfileSection } from './ProfileSection.js';

function Topics({ thinker }: { thinker: ThinkerSummary }) {
  return (
    <ul aria-label="Topics" className="mt-3 flex flex-wrap gap-x-6">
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
  );
}

function About({ thinker, profile }: { thinker: ThinkerSummary; profile?: ThinkerProfile }) {
  const fictional = thinker.category === 'fictional_character';
  return (
    <ProfileSection id="about" title={fictional ? 'The character' : 'Life'}>
      <div className="measure space-y-4">
        <p className="text-lg">{thinker.shortDescription}</p>
        {profile && (
          <div>
            <p>{profile.biography.text}</p>
            <Cite ids={profile.biography.sourceIds} />
          </div>
        )}
        {profile && profile.traditions.length + profile.disciplines.length > 0 && (
          <dl className="text-sm">
            {profile.traditions.length > 0 && (
              <div>
                <dt className="inline text-mist">Traditions: </dt>
                <dd className="inline">{profile.traditions.join(', ')}</dd>
              </div>
            )}
            <div>
              <dt className="inline text-mist">Fields: </dt>
              <dd className="inline">{profile.disciplines.join(', ')}</dd>
            </div>
          </dl>
        )}
      </div>
      <Topics thinker={thinker} />
    </ProfileSection>
  );
}

function Start({ thinker, profile }: { thinker: ThinkerSummary; profile?: ThinkerProfile }) {
  const questions = startingQuestions(thinker.id);
  if (!profile?.startWith && questions.length === 0) return null;
  return (
    <ProfileSection id="start" title="Where to begin">
      {profile?.startWith && <p className="measure mb-5">Read first: {profile.startWith}</p>}
      {questions.length > 0 && (
        <>
          <h3 className="mb-2 font-medium">Or start a debate with a question</h3>
          <ul className="divide-y divide-line border-y border-line">
            {questions.map((q) => (
              <li key={q.to}>
                <Link to={q.to} className="block py-4 hover:text-beam">
                  {q.text}
                  {q.note && <span className="mt-0.5 block text-sm text-mist">{q.note}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </ProfileSection>
  );
}

function Ideas({ profile }: { profile: ThinkerProfile }) {
  return (
    <ProfileSection id="ideas" title="Key ideas">
      <ul className="divide-y divide-line border-y border-line">
        {profile.keyIdeas.map((idea) => (
          <li key={idea.id} className="py-4">
            <h3 className="font-medium">{idea.title}</h3>
            <p className="measure mt-1">{idea.summary}</p>
            {idea.interpretation && (
              <p className="mt-1 text-sm text-mist">
                Our interpretation. The source does not say this outright.
              </p>
            )}
            <Cite ids={idea.sourceIds} />
          </li>
        ))}
      </ul>
    </ProfileSection>
  );
}

function Unknowns({ thinker, profile }: { thinker: ThinkerSummary; profile: ThinkerProfile }) {
  const { undocumented, knownNuances, anachronismWarnings } = profile.debateGuidance;
  const fictional = thinker.category === 'fictional_character';
  const groups = [
    [fictional ? 'The stories give no view on' : 'No documented position on', undocumented],
    ['Easy to get wrong', knownNuances],
    [
      fictional ? 'Outside the world of the story' : 'Ideas from after their time',
      anachronismWarnings,
    ],
  ] as const;
  if (groups.every(([, items]) => items.length === 0)) return null;
  return (
    <ProfileSection id="unknown" title="What is not known">
      <div className="space-y-5">
        {groups.map(
          ([title, items]) =>
            items.length > 0 && (
              <div key={title}>
                <h3 className="mb-1 font-medium">{title}</h3>
                <Bullets items={items} />
              </div>
            ),
        )}
      </div>
    </ProfileSection>
  );
}

export function ProfileBody({
  thinker,
  profile,
}: {
  thinker: ThinkerSummary;
  profile: ThinkerProfile | undefined;
}) {
  if (!profile) {
    return (
      <>
        <About thinker={thinker} />
        <p className="measure mt-8 text-mist">
          A full profile with ideas, criticisms and sources has not been written for {thinker.name}{' '}
          yet. You can still debate them.
        </p>
        <Start thinker={thinker} />
      </>
    );
  }
  const sources = profile.sourceIds.flatMap((id) => getSource(id) ?? []);
  return (
    <>
      <About thinker={thinker} profile={profile} />
      <Ideas profile={profile} />
      <ProfileSection
        id="words"
        title={
          thinker.category === 'fictional_character' ? 'From the stories' : 'In the source texts'
        }
      >
        <Passages thinkerId={thinker.id} />
      </ProfileSection>
      <ProfileSection id="works" title="Works">
        {profile.majorWorks.length === 0 ? (
          <p className="text-mist">No works are listed.</p>
        ) : (
          <ul className="divide-y divide-line border-y border-line">
            {profile.majorWorks.map((w) => (
              <li key={w.title} className="py-3">
                <p>
                  {w.title}
                  {w.date && <span className="text-gilt">, {w.date}</span>}
                </p>
                {w.note && <p className="measure text-sm text-mist">{w.note}</p>}
              </li>
            ))}
          </ul>
        )}
      </ProfileSection>
      <Start thinker={thinker} profile={profile} />
      <ProfileSection id="criticisms" title="Criticisms">
        <ul className="space-y-4">
          {profile.criticisms.map((c) => (
            <li key={c.text}>
              <p className="measure">{c.text}</p>
              <Cite ids={c.sourceIds} />
            </li>
          ))}
        </ul>
      </ProfileSection>
      <Unknowns thinker={thinker} profile={profile} />
      <ProfileSection id="sources" title="Sources">
        <ul className="divide-y divide-line border-y border-line">
          {sources.map((s) => (
            <li key={s.id} className="py-5">
              <SourceCard source={s} />
            </li>
          ))}
        </ul>
      </ProfileSection>
    </>
  );
}
