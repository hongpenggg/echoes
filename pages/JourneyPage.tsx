import { History } from '../components/journey/History.js';
import { YourData } from '../components/journey/YourData.js';
import { Page } from '../components/ui/index.js';
import { useStore } from '../services/persistence/store.js';
import { sessionStore } from '../services/sessions.js';
// Loaded so that a backup or "delete everything" covers the settings store too.
import '../services/settings.js';

export default function JourneyPage() {
  const sessions = useStore(sessionStore);
  return (
    <Page title="Journey" lead="The arguments you have had, and the ones still open.">
      <History sessions={sessions} />
      <YourData />
    </Page>
  );
}
