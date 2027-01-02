import { ChevronDown } from 'lucide-react';
import { CRITERIA, SCORE_LABELS, type DebateEvaluation } from '../../domain/evaluation.js';
import { Note } from './Note.js';
import { Quote, type Source } from './Quote.js';

function Steps({ score }: { score: number | null }) {
  return (
    <span aria-hidden="true" className="flex gap-1">
      {[1, 2, 3, 4, 5].map((step) => (
        <span
          key={step}
          data-filled={score !== null && step <= score}
          className={`h-2 w-6 rounded-sm ${
            score === null
              ? 'border border-dashed border-line'
              : step <= score
                ? 'bg-beam'
                : 'bg-line'
          }`}
        />
      ))}
    </span>
  );
}

export function SkillProfile({
  evaluation,
  source,
}: {
  evaluation: DebateEvaluation;
  source: Source;
}) {
  return (
    <Note title="Skill by skill">
      <ul className="divide-y divide-line border-b border-line">
        {CRITERIA.map(({ id, label, question }) => {
          const result = evaluation.criteria.find((c) => c.id === id);
          const score = result?.score ?? null;
          return (
            <li key={id}>
              <details className="group">
                <summary className="flex min-h-14 list-none items-center gap-3 py-3 hover:text-beam [&::-webkit-details-marker]:hidden">
                  <span className="grid min-w-0 flex-1 items-center gap-x-4 gap-y-2 md:grid-cols-[11rem_auto_minmax(0,1fr)]">
                    <span className="font-medium">{label}</span>
                    <Steps score={score} />
                    <span className="text-sm text-mist">
                      {score === null
                        ? 'Not enough evidence'
                        : `${score} of 5, ${SCORE_LABELS[score]}`}
                    </span>
                  </span>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-mist transition-transform group-open:rotate-180"
                  />
                </summary>
                <div className="measure space-y-3 pb-5 text-sm">
                  <p className="text-mist">{question}</p>
                  <p>{result?.summary ?? 'The reviewer did not assess this.'}</p>
                  {result?.evidence.map((e) => (
                    <Quote
                      key={`${e.messageId}-${e.excerpt}`}
                      evidence={e}
                      source={source}
                      size="text-base"
                    />
                  ))}
                  {result?.improvement && (
                    <p>
                      <span className="font-medium">To improve: </span>
                      {result.improvement}
                    </p>
                  )}
                  {result?.confidence && (
                    <p className="text-mist">Reviewer’s confidence: {result.confidence}.</p>
                  )}
                </div>
              </details>
            </li>
          );
        })}
      </ul>
      {evaluation.evidenceQuality && (
        <div className="measure mt-6">
          <h3 className="text-sm font-medium">Your use of evidence</h3>
          <p className="mt-1 text-mist">{evaluation.evidenceQuality}</p>
        </div>
      )}
    </Note>
  );
}
