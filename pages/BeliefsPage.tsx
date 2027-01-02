import { Link, useParams } from 'react-router';
import { BeliefDetail } from '../components/journey/BeliefDetail.js';
import { BeliefList } from '../components/journey/BeliefList.js';
import { JourneyFrame } from '../components/journey/JourneyFrame.js';
import { ButtonLink, EmptyState } from '../components/ui/index.js';
import { beliefStore } from '../services/journal.js';
import { useStore } from '../services/persistence/store.js';

export default function BeliefsPage() {
  const { beliefId } = useParams();
  const beliefs = useStore(beliefStore);
  const belief = beliefs.find((b) => b.id === beliefId);

  return (
    <JourneyFrame
      title="Beliefs"
      lead="Where you stand on open questions, in your own words, over time. Kept in this browser and never sent to the AI."
    >
      {beliefId === undefined ? (
        <BeliefList beliefs={beliefs} />
      ) : (
        <>
          <Link
            to="/journey/beliefs"
            className="mb-4 inline-flex min-h-11 items-center text-sm text-beam underline-offset-4 hover:underline"
          >
            All questions
          </Link>
          {belief ? (
            <BeliefDetail key={belief.id} belief={belief} />
          ) : (
            <EmptyState
              title="This question is not on this device."
              action={<ButtonLink to="/journey/beliefs">Go to your beliefs</ButtonLink>}
            >
              It may have been deleted, or recorded in another browser.
            </EmptyState>
          )}
        </>
      )}
    </JourneyFrame>
  );
}
