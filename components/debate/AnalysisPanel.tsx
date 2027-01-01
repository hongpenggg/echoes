import { lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router';
import { getThinker } from '../../content/thinkers/index.js';
import { lifespan } from '../../domain/thinkers.js';
import type { ReasoningFlag } from '../../domain/analysis.js';
import type { DebateSession } from '../../domain/session.js';
import { useAction } from '../../hooks/useAction.js';
import { analyzeSession, canEvaluate } from '../../services/debate/orchestrator.js';
import { useStore } from '../../services/persistence/store.js';
import { updateSession } from '../../services/sessions.js';
import { settingsStore } from '../../services/settings.js';
import { Button, ErrorNotice, Tabs, Toggle, Working } from '../ui/index.js';
import { flagLabel } from './Message.js';

// The source collection is long, so it loads only when a passage has been cited.
const CitedSources = lazy(() => import('../sources/CitedSources.js'));

type TabId = 'context' | 'arguments' | 'tactics' | 'sources';

function List({ title, items }: { title: string; items: readonly string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h3 className="text-sm font-medium">{title}</h3>
      <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-mist marker:text-edge">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

const VERDICTS = [
  { id: 'agree', label: 'Fair point' },
  { id: 'not_applicable', label: 'Does not apply' },
  { id: 'uncertain', label: 'Not sure' },
] as const;

function Flag({ flag, sessionId }: { flag: ReasoningFlag; sessionId: string }) {
  const judge = (verdict: (typeof VERDICTS)[number]['id']) =>
    updateSession(sessionId, (s) =>
      s.analysis
        ? {
            ...s,
            analysis: {
              ...s.analysis,
              flags: s.analysis.flags.map((f) =>
                f.id === flag.id
                  ? { ...f, userVerdict: f.userVerdict === verdict ? undefined : verdict }
                  : f,
              ),
            },
          }
        : s,
    );
  return (
    <li className="border-t border-line py-4 text-sm first:border-0 first:pt-0">
      <h3 className="font-medium">{flagLabel(flag)}</h3>
      <p className="mt-1 border-l-2 border-signal pl-3">“{flag.evidence.excerpt}”</p>
      <p className="mt-2 text-mist">{flag.explanation}</p>
      <p className="mt-2">
        <span className="font-medium">Try this: </span>
        {flag.improvement}
      </p>
      <p className="mt-2 text-xs text-mist">The reviewer's certainty: {flag.certainty}.</p>
      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Your view of this note">
        {VERDICTS.map((v) => (
          <Toggle key={v.id} pressed={flag.userVerdict === v.id} onChange={() => judge(v.id)}>
            {v.label}
          </Toggle>
        ))}
      </div>
    </li>
  );
}

/** Notes beside the debate. Feedback appears only when it is asked for or switched on. */
export function AnalysisPanel({ session }: { session: DebateSession }) {
  const [tab, setTab] = useState<TabId>('context');
  const { liveFeedback } = useStore(settingsStore);
  const thinker = getThinker(session.thinkerId);
  const { analysis } = session;
  const { run, busy, error } = useAction((signal) => analyzeSession(session.id, signal));

  const last = session.messages.at(-1);
  const ready = canEvaluate(session) && last !== undefined && last.role !== 'user';
  const stale = analysis !== undefined && analysis.throughMessageId !== last?.id;
  const lastId = last?.id;

  useEffect(() => {
    if (
      liveFeedback &&
      ready &&
      session.status === 'active' &&
      analysis?.throughMessageId !== lastId
    ) {
      void run();
    }
    // Once per new reply. Not on `analysis`, or a failed request would loop.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [liveFeedback, lastId]);

  const controls = (
    <div className="mb-5 space-y-3">
      {busy ? (
        <Working>Reading the latest exchange</Working>
      ) : (
        <Button
          variant="secondary"
          size="sm"
          disabled={!ready || (analysis !== undefined && !stale)}
          onClick={() => void run()}
        >
          {analysis ? 'Update notes' : 'Analyse the exchange so far'}
        </Button>
      )}
      {error && (
        <ErrorNotice error={error} onRetry={error.retryable ? () => void run() : undefined} />
      )}
      {!ready && !analysis && (
        <p className="text-sm text-mist">Available after your first exchange.</p>
      )}
      {stale && !busy && (
        <p className="text-sm text-mist">The debate has moved on since these notes were made.</p>
      )}
    </div>
  );

  const cited = [...new Set(session.messages.flatMap((m) => m.sourceIds ?? []))];
  const references = [...new Set(session.messages.flatMap((m) => m.unverifiedReferences ?? []))];

  return (
    <div>
      <Tabs<TabId>
        label="Debate notes"
        active={tab}
        onChange={setTab}
        items={[
          {
            id: 'context',
            label: 'Context',
            content: thinker ? (
              <div className="space-y-4 text-sm">
                <div>
                  <h3 className="text-base font-medium">{thinker.name}</h3>
                  <p className="text-mist">
                    {thinker.title}
                    {lifespan(thinker) && (
                      <>
                        , <span className="text-gilt">{lifespan(thinker)}</span>
                      </>
                    )}
                    {thinker.fictionalOrigin && `, fictional. ${thinker.fictionalOrigin}`}
                  </p>
                </div>
                <p>{thinker.shortDescription}</p>
                <p>
                  <Link to={`/library/${thinker.slug}`} className="text-beam hover:underline">
                    Read the profile
                  </Link>
                </p>
                {session.learningObjective && (
                  <p>
                    <span className="font-medium">Your goal: </span>
                    {session.learningObjective}
                  </p>
                )}
                {analysis && analysis.definitions.length > 0 && (
                  <div>
                    <h3 className="font-medium">Terms in play</h3>
                    <dl className="mt-1 space-y-2">
                      {analysis.definitions.map((d) => (
                        <div key={d.term}>
                          <dt>{d.term}</dt>
                          <dd className="text-mist">{d.note}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
              </div>
            ) : null,
          },
          {
            id: 'arguments',
            label: 'Arguments',
            content: (
              <>
                {controls}
                {analysis && (
                  <div className="space-y-5">
                    <List title="Your latest claims" items={analysis.userClaims} />
                    <List
                      title={`${thinker?.name ?? 'Opponent'}'s latest claims`}
                      items={analysis.opponentClaims}
                    />
                    <div>
                      <h3 className="text-sm font-medium">Where it stands</h3>
                      <p className="mt-1 text-sm text-mist">{analysis.synthesis}</p>
                    </div>
                  </div>
                )}
              </>
            ),
          },
          {
            id: 'tactics',
            label: 'Reasoning',
            content: (
              <>
                {controls}
                {analysis &&
                  (analysis.flags.length > 0 ? (
                    <ul>
                      {analysis.flags.map((f) => (
                        <Flag key={f.id} flag={f} sessionId={session.id} />
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm">No reasoning problems stood out in this exchange.</p>
                  ))}
                <p className="mt-4 text-xs text-mist">
                  Provisional AI notes. A label is a prompt to look again, not a verdict.
                </p>
              </>
            ),
          },
          {
            id: 'sources',
            label: 'Sources',
            content: (
              <div className="space-y-6 text-sm">
                {cited.length > 0 && (
                  <div>
                    <h3 className="text-base font-medium">Passages the AI drew on</h3>
                    <p className="mt-1 mb-4 text-mist">
                      These come from our checked collection. The replies that use them are still AI
                      simulation.
                    </p>
                    <Suspense fallback={<Working>Loading the passages</Working>}>
                      <CitedSources ids={cited} />
                    </Suspense>
                  </div>
                )}
                {references.length > 0 && (
                  <div>
                    <h3 className="font-medium">Mentioned by the AI, not checked</h3>
                    <p className="mt-1 text-mist">
                      These may be misremembered or may not exist. Look them up before you rely on
                      them.
                    </p>
                    <ul className="mt-3 list-disc space-y-1 pl-5 marker:text-edge">
                      {references.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {cited.length === 0 && references.length === 0 && (
                  <p className="text-mist">No sources have come up in this debate yet.</p>
                )}
              </div>
            ),
          },
        ]}
      />
      <div className="mt-6 border-t border-line pt-4">
        <Toggle
          pressed={liveFeedback}
          onChange={(on) => settingsStore.update((s) => ({ ...s, liveFeedback: on }))}
        >
          Analyse after every reply
        </Toggle>
      </div>
    </div>
  );
}
