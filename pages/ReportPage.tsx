import { useRef, useState } from 'react';
import { useParams } from 'react-router';
import { Message } from '../components/debate/Message.js';
import { Actions } from '../components/report/Actions.js';
import { Feedback } from '../components/report/Feedback.js';
import { Note } from '../components/report/Note.js';
import type { Source } from '../components/report/Quote.js';
import { Button, ButtonLink, EchoMark, EmptyState, Page } from '../components/ui/index.js';
import { getThinker } from '../content/thinkers/index.js';
import { FORMATS } from '../domain/formats.js';
import { argumentMessages, positionLabel, type DebateSession } from '../domain/session.js';
import { useStore } from '../services/persistence/store.js';
import { sessionStore, sessionTitle } from '../services/sessions.js';

const longDate = new Intl.DateTimeFormat(undefined, {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

function outcome(s: DebateSession) {
  if (s.status === 'active') return 'This debate is still open. You can come back to it.';
  if (s.endedBy === 'format') {
    return 'All the rounds are complete. There is no winner to announce; what matters is how you argued.';
  }
  return 'You ended this debate. It does not need a verdict: leaving a question open is a fair place to stop.';
}

export default function ReportPage() {
  const { sessionId } = useParams();
  const session = useStore(sessionStore).find((s) => s.id === sessionId);
  if (!session) {
    return (
      <Page title="Debate not found">
        <EmptyState
          title="This debate is not on this device."
          action={<ButtonLink to="/arena">Start a new debate</ButtonLink>}
        >
          Debates are stored only in the browser they took place in.
        </EmptyState>
      </Page>
    );
  }
  return <Report key={session.id} session={session} />;
}

function Report({ session }: { session: DebateSession }) {
  const thinker = getThinker(session.thinkerId);
  const name = thinker?.name ?? 'Unknown figure';
  const turns = argumentMessages(session).length;
  const position = positionLabel(session);
  const [shown, setShown] = useState<string>();
  const cameFrom = useRef<HTMLElement>(null);

  const source: Source = {
    messages: session.messages,
    opponent: name,
    onShow: (id, from) => {
      cameFrom.current = from;
      setShown(id);
      const target = document.getElementById(`message-${id}`);
      if (!target) return;
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start', behavior: 'smooth' });
    },
  };

  const back = () => {
    setShown(undefined);
    cameFrom.current?.focus({ preventScroll: true });
    cameFrom.current?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  };

  return (
    <Page
      title={sessionTitle(session)}
      lead={
        <div className="grid justify-items-start gap-x-8 gap-y-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
          {thinker && <EchoMark thinker={thinker} size={88} />}
          <div className="space-y-2">
            <p className="text-chalk">
              {FORMATS[session.format].name} with {name} (AI simulation), started{' '}
              {longDate.format(session.createdAt)}. You argued {turns}{' '}
              {turns === 1 ? 'turn' : 'turns'}.{position && ` Your position: ${position}.`}
            </p>
            {session.proposition && session.title && <p>Proposition: {session.proposition}</p>}
            {session.topic !== sessionTitle(session) && <p>Topic: {session.topic}</p>}
            <p>{outcome(session)}</p>
          </div>
        </div>
      }
    >
      <div className="max-w-4xl">
        <Feedback session={session} source={source} />
        <Actions session={session} />
        {session.messages.length > 0 && (
          <section aria-labelledby="transcript" className="border-t border-line pt-8">
            <h2 id="transcript" className="mb-2 text-xl">
              Transcript
            </h2>
            {session.messages.map((m) => (
              <Message key={m.id} message={m} thinker={thinker} highlighted={shown === m.id}>
                {shown === m.id && (
                  <Button variant="quiet" size="sm" className="mt-3 -ml-3" onClick={back}>
                    Back to the feedback
                  </Button>
                )}
              </Message>
            ))}
          </section>
        )}
        {session.messages.length === 0 && (
          <Note title="Transcript">
            <p className="text-mist">Nothing has been said in this debate yet.</p>
          </Note>
        )}
      </div>
    </Page>
  );
}
