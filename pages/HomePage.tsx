import { useState, type FormEvent } from 'react';
import { ArrowUp, RefreshCw } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { DailyPrompt } from '../components/home/DailyPrompt.js';
import { SessionList } from '../components/SessionList.js';
import {
  Button,
  ButtonLink,
  EchoMark,
  echoCount,
  Section,
  TextArea,
  useDocumentTitle,
} from '../components/ui/index.js';
import { DEBATE_TOPICS, OPENING_QUESTIONS } from '../content/topics.js';
import { getThinker } from '../content/thinkers/index.js';
import { LIMITS } from '../domain/limits.js';
import { sendMessage } from '../services/debate/orchestrator.js';
import { useStore } from '../services/persistence/store.js';
import { createSession, sessionStore } from '../services/sessions.js';
import { settingsStore } from '../services/settings.js';

/** One question, one box. Answering it is how a first debate starts. */
function OpeningQuestion() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [error, setError] = useState<string>();
  const opening = OPENING_QUESTIONS[index % OPENING_QUESTIONS.length]!;
  const thinker = getThinker(opening.thinkerId)!;
  const rings = echoCount(thinker);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!answer.trim()) {
      setError('Write an answer first. One sentence is enough.');
      return;
    }
    const session = createSession({
      thinkerId: thinker.id,
      topic: opening.question,
      format: 'free',
      difficulty: 'standard',
    });
    void sendMessage(session.id, answer);
    void navigate(`/debate/${session.id}`);
  };

  return (
    <section className="relative overflow-hidden px-5 pt-10 pb-14 sm:px-10 sm:pt-20">
      <div className="pointer-events-none absolute -top-32 -right-56 opacity-35 sm:-top-28 sm:-right-36 sm:opacity-100 lg:-right-24">
        <EchoMark
          key={thinker.id}
          thinker={thinker}
          animate
          initialsClassName="max-lg:hidden"
          className="size-[26rem] sm:size-[40rem]"
        />
      </div>
      <div className="relative max-w-2xl">
        <h1 className="text-3xl font-light sm:text-4xl">{opening.question}</h1>
        <p className="mt-4 text-mist">
          Answer, and a simulation of {thinker.name} will argue with you.
        </p>
        <form onSubmit={submit} className="mt-8">
          <TextArea
            label="Your answer"
            hideLabel
            placeholder="Your answer"
            value={answer}
            maxLength={LIMITS.messageChars}
            error={error}
            onChange={(e) => {
              setAnswer(e.target.value);
              setError(undefined);
            }}
          />
          <div className="mt-3 flex flex-wrap gap-3">
            <Button type="submit" icon={<ArrowUp size={18} aria-hidden="true" />}>
              Start the debate
            </Button>
            <Button
              variant="quiet"
              icon={<RefreshCw size={16} aria-hidden="true" />}
              onClick={() => setIndex((i) => i + 1)}
            >
              Another question
            </Button>
          </div>
        </form>
        <p className="mt-8 max-w-md text-sm text-mist">
          <span className="text-gilt">
            {rings} {rings === 1 ? 'ring' : 'rings'}
          </span>{' '}
          around {thinker.name}: one for each century since they died. The replies come from an AI
          model. They are not quotations.
        </p>
      </div>
    </section>
  );
}

export default function HomePage() {
  useDocumentTitle('Home');
  const sessions = useStore(sessionStore);
  const { recentThinkerIds } = useStore(settingsStore);
  const recent = [...sessions].sort((a, b) => b.updatedAt - a.updatedAt);
  const unfinished = recent.find((s) => s.status === 'active' && s.messages.length > 0);
  const others = recent.filter((s) => s !== unfinished).slice(0, 4);
  const explored = recentThinkerIds.flatMap((id) => getThinker(id) ?? []).slice(0, 6);

  return (
    <>
      <OpeningQuestion />
      <div className="max-w-6xl px-5 pb-20 sm:px-10">
        {unfinished && (
          <Section title="Pick up where you left off" className="mt-4!">
            <SessionList sessions={[unfinished]} />
          </Section>
        )}

        <DailyPrompt />

        <Section
          title="Propositions to argue about"
          action={
            <Link to="/arena" className="text-sm text-beam underline-offset-4 hover:underline">
              All topics, or write your own
            </Link>
          }
        >
          <ul className="grid gap-x-12 md:grid-cols-2">
            {DEBATE_TOPICS.slice(0, 6).map((t) => {
              const thinker = getThinker(t.thinkerId)!;
              return (
                <li key={t.id} className="border-t border-line">
                  <Link
                    to={`/arena?topic=${t.id}`}
                    className="flex min-h-20 items-center gap-4 py-4 hover:text-beam"
                  >
                    <EchoMark thinker={thinker} size={48} />
                    <span>
                      {t.proposition}
                      <span className="mt-0.5 block text-sm text-mist">With {thinker.name}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Section>

        {others.length > 0 && (
          <Section
            title="Your recent debates"
            action={
              <Link to="/journey" className="text-sm text-beam underline-offset-4 hover:underline">
                See all
              </Link>
            }
          >
            <SessionList sessions={others} />
          </Section>
        )}

        {explored.length > 0 && (
          <Section title="Thinkers you looked at">
            <ul className="flex flex-wrap gap-x-8 gap-y-4">
              {explored.map((t) => (
                <li key={t.id}>
                  <Link
                    to={`/library/${t.slug}`}
                    className="flex items-center gap-3 hover:text-beam"
                  >
                    <EchoMark thinker={t} size={44} />
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </Section>
        )}

        <Section title="What happens in a debate">
          <p className="measure text-mist">
            You argue. Your opponent pushes back and never grades you. When you decide to stop, a
            separate reviewer reads the transcript and shows where your reasoning held, where it
            slipped, and the exact words it is judging. Changing your mind counts as progress.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink to="/academy" variant="secondary">
              Learn the tools of argument
            </ButtonLink>
            <ButtonLink to="/library" variant="secondary">
              Meet the thinkers
            </ButtonLink>
          </div>
        </Section>
      </div>
    </>
  );
}
