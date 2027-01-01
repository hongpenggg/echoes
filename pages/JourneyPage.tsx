import { DueBeliefs } from '../components/journey/DueBeliefs.js';
import { History } from '../components/journey/History.js';
import { JourneyFrame } from '../components/journey/JourneyFrame.js';
import { YourData } from '../components/journey/YourData.js';
import { useStore } from '../services/persistence/store.js';
import { sessionStore } from '../services/sessions.js';
// Loaded so that a backup or "delete everything" covers every store.
import '../services/allStores.js';

export default function JourneyPage() {
  const sessions = useStore(sessionStore);
  return (
    <JourneyFrame title="Journey" lead="The arguments you have had, and the ones still open.">
      <DueBeliefs />
      <History sessions={sessions} />
      <YourData />
    </JourneyFrame>
  );
}
