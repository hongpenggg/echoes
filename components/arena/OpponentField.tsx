import { useState } from 'react';
import { getThinker, THINKERS } from '../../content/thinkers/index.js';
import { FIGURE_LABELS } from '../../domain/thinkers.js';
import { Button, EchoMark, Section } from '../ui/index.js';
import {
  curatedTopic,
  matchThinkers,
  opponentId,
  surprise,
  topicText,
  type SetupForm,
} from './setup.js';
import { ThinkerPicker } from './ThinkerPicker.js';

export function OpponentField({
  form,
  error,
  change,
}: {
  form: SetupForm;
  error?: string;
  change: (patch: Partial<SetupForm>) => void;
}) {
  const [picking, setPicking] = useState(false);
  const topic = curatedTopic(form);
  const id = opponentId(form);
  const thinker = getThinker(id);
  const matches = form.mode === 'custom' ? matchThinkers(topicText(form), THINKERS) : [];
  const matched = matches.find((m) => m.thinker.id === id);

  let reason: string | undefined;
  if (topic && topic.thinkerId === id) reason = `Suggested for this topic. ${topic.whyThisThinker}`;
  else if (matched) {
    reason = `Their topics include ${matched.tags.join(' and ').toLowerCase()}, which your topic mentions.`;
  }

  return (
    <Section title="Opponent">
      {thinker ? (
        <div className="flex items-start gap-4 sm:gap-6">
          <EchoMark thinker={thinker} className="size-16 sm:size-28" />
          <div className="measure min-w-0">
            <p className="text-lg font-medium">{thinker.name}</p>
            <p className="text-sm text-mist">
              {thinker.title}, {thinker.era}. {FIGURE_LABELS[thinker.category]}.
            </p>
            <p className="mt-2 text-sm">{thinker.shortDescription}</p>
            <p className="mt-1 text-sm text-mist">Thinks about {thinker.topics.join(', ')}.</p>
            {reason && <p className="mt-2 text-sm text-beam">{reason}</p>}
          </div>
        </div>
      ) : (
        <p className="measure text-mist">
          {form.mode === 'curated'
            ? 'Choose a topic and we will suggest someone, or pick for yourself.'
            : 'Pick anyone in the Library to argue with.'}
        </p>
      )}

      <div id="arena-opponent" className="mt-4 flex flex-wrap gap-3">
        <Button
          variant="secondary"
          aria-describedby={error ? 'arena-opponent-error' : undefined}
          onClick={() => setPicking(true)}
        >
          {thinker ? 'Choose someone else' : 'Choose an opponent'}
        </Button>
        {matches.length > 0 && (
          <Button
            variant="quiet"
            onClick={() => change({ thinkerId: surprise(matches, id)!.thinker.id })}
          >
            Surprise me
          </Button>
        )}
        {form.thinkerId && topic && form.thinkerId !== topic.thinkerId && (
          <Button variant="quiet" onClick={() => change({ thinkerId: '' })}>
            Use the suggestion, {getThinker(topic.thinkerId)?.name}
          </Button>
        )}
      </div>
      {error && (
        <p id="arena-opponent-error" role="alert" className="mt-2 text-sm text-ember">
          {error}
        </p>
      )}
      <ThinkerPicker
        open={picking}
        onClose={() => setPicking(false)}
        selectedId={id}
        onSelect={(thinkerId) => change({ thinkerId })}
      />
    </Section>
  );
}
