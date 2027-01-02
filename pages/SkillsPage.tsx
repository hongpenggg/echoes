import { JourneyFrame } from '../components/journey/JourneyFrame.js';
import { Recommendations } from '../components/journey/Recommendations.js';
import { ResetProfile } from '../components/journey/ResetProfile.js';
import { SkillRow } from '../components/journey/SkillRow.js';
import { ButtonLink, EmptyState, Section } from '../components/ui/index.js';
import { observationsFrom, recommend, summariseSkills } from '../domain/learning.js';
import { learningStore } from '../services/learning.js';
import { useStore } from '../services/persistence/store.js';
import { sessionStore, sessionTitle } from '../services/sessions.js';

export default function SkillsPage() {
  const sessions = useStore(sessionStore);
  const { profileSince, dismissed } = useStore(learningStore);
  const observations = observationsFrom(sessions, profileSince);
  const assessed = new Set(observations.map((o) => o.sessionId)).size;
  const recommendations = recommend(sessions, { since: profileSince, dismissed });
  const titleOf = (id: string) => {
    const found = sessions.find((s) => s.id === id);
    return found ? sessionTitle(found) : 'A deleted debate';
  };

  return (
    <JourneyFrame title="Skills" lead="What the reviews of your debates have shown, and when.">
      {assessed === 0 && recommendations.length === 0 ? (
        <EmptyState
          title={
            profileSince > 0
              ? 'Nothing has been assessed since your reset.'
              : 'No debate has been assessed yet.'
          }
          action={
            <ButtonLink to={sessions.length ? '/journey' : '/arena'}>
              {sessions.length ? 'Choose a debate to review' : 'Start a debate'}
            </ButtonLink>
          }
        >
          Finish a debate, open its report and ask for feedback. The results then appear here.
        </EmptyState>
      ) : (
        <>
          <Recommendations items={recommendations} titleOf={titleOf} />
          <Section title="Skill by skill">
            <p className="measure mb-4 text-mist">
              {assessed === 1
                ? 'One assessed debate so far, so treat this as a single snapshot.'
                : `Each dot is one of your ${assessed} assessed debates.`}{' '}
              Scores run from 1 (needs work) to 5 (excellent). They come from an AI review and can
              be wrong; open a dot to see what it was based on.
            </p>
            {summariseSkills(observations).map((s) => (
              <SkillRow key={s.criterion} summary={s} titleOf={titleOf} />
            ))}
          </Section>
        </>
      )}
      {(observations.length > 0 || profileSince > 0) && <ResetProfile since={profileSince} />}
    </JourneyFrame>
  );
}
