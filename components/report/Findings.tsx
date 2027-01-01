import { ButtonLink } from '../ui/index.js';
import type { DebateEvaluation, Finding } from '../../domain/evaluation.js';
import { Note } from './Note.js';
import { Quote, type Source } from './Quote.js';

function Item({
  finding,
  source,
  size,
}: {
  finding: Finding;
  source: Source;
  size?: 'text-lg' | 'text-xl';
}) {
  return (
    <div className="space-y-2">
      {finding.evidence.map((e) => (
        <Quote key={`${e.messageId}-${e.excerpt}`} evidence={e} source={source} size={size} />
      ))}
      <p className="measure pl-4.5 text-mist sm:pl-6.5">{finding.text}</p>
    </div>
  );
}

/** The reviewer's remarks, each beside the words it is about. Empty ones are left out. */
export function Findings({
  evaluation,
  source,
  rewriteHref,
}: {
  evaluation: DebateEvaluation;
  source: Source;
  /** Where to rewrite a turn, for turns that can be rewritten. */
  rewriteHref: (messageId: string) => string | undefined;
}) {
  const weakest = evaluation.weakest?.evidence.map((e) => rewriteHref(e.messageId)).find(Boolean);
  const notes: Array<[string, Finding[]]> = [
    ['Strongest argument', evaluation.strongest ? [evaluation.strongest] : []],
    ['Least supported argument', evaluation.weakest ? [evaluation.weakest] : []],
    ['Best engagement', evaluation.bestEngagement ? [evaluation.bestEngagement] : []],
    ['Still unanswered', evaluation.unansweredObjection ? [evaluation.unansweredObjection] : []],
    ['What you took for granted', evaluation.assumptions],
    ['Where you gave ground or changed your mind', evaluation.concessions],
  ];
  const shown = notes.filter(([, findings]) => findings.length > 0);
  return (
    <>
      {shown.map(([title, findings], i) => (
        <Note key={title} title={title}>
          <div className="space-y-7">
            {findings.map((f) => (
              <Item
                key={f.text}
                finding={f}
                source={source}
                size={i === 0 && title === 'Strongest argument' ? 'text-xl' : 'text-lg'}
              />
            ))}
            {title === 'Least supported argument' && weakest && (
              <ButtonLink to={weakest} variant="secondary" size="sm" className="sm:ml-6.5">
                Rewrite this argument
              </ButtonLink>
            )}
          </div>
        </Note>
      ))}
      {shown.length === 0 && (
        <Note title="In your words">
          <p className="measure text-mist">
            The reviewer made no point that could be checked against the exact words of this debate,
            so none is shown.
          </p>
        </Note>
      )}
      <Note title="To practise next">
        <ul className="measure list-disc space-y-2 pl-5 marker:text-edge">
          {evaluation.nextSteps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>
      </Note>
    </>
  );
}
