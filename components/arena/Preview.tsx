import type { ReactNode } from 'react';
import { getThinker } from '../../content/thinkers/index.js';
import { DIFFICULTY_META, FORMATS } from '../../domain/formats.js';
import { Button, EchoMark } from '../ui/index.js';
import { opponentId, propositionText, stancePreview, topicText, type SetupForm } from './setup.js';

function Row({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[5.5rem_1fr] gap-3 border-t border-line py-2.5">
      <dt className="text-mist">{term}</dt>
      <dd className="min-w-0">{children}</dd>
    </div>
  );
}

/** What you are about to start, beside the button that starts it. */
export function Preview({ form, problems }: { form: SetupForm; problems: number }) {
  const thinker = getThinker(opponentId(form));
  const proposition = propositionText(form).trim();
  const topic = topicText(form);
  const format = FORMATS[form.format];
  const stance = stancePreview(form);

  return (
    <div className="rounded-lg border border-line bg-slate p-5">
      <h2 className="text-lg font-medium">Your debate</h2>
      <p className={`mt-2 mb-4 ${proposition || topic ? '' : 'text-mist'}`}>
        {proposition || topic || 'No topic chosen yet.'}
      </p>
      <dl className="text-sm">
        <Row term="Opponent">
          {thinker ? (
            <span className="flex items-center gap-2">
              <EchoMark thinker={thinker} size={32} />
              {thinker.name}, AI simulation
            </span>
          ) : (
            <span className="text-mist">Not chosen yet</span>
          )}
        </Row>
        <Row term="Format">{format.name}</Row>
        <Row term="Difficulty">{DIFFICULTY_META[form.difficulty].label}</Row>
        {format.position !== 'none' && (
          <Row term="Position">
            {stance ?? (
              <span className="text-mist">
                {format.position === 'required' ? 'Not chosen yet' : 'Not stated'}
              </span>
            )}
          </Row>
        )}
        <Row term="Structure">{format.structure}</Row>
      </dl>
      <Button type="submit" className="mt-4 w-full">
        Start the debate
      </Button>
      {problems > 0 && (
        <p className="mt-2 text-sm text-ember">
          {problems === 1 ? 'One thing needs' : `${problems} things need`} your attention above.
        </p>
      )}
    </div>
  );
}
