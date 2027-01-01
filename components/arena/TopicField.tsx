import { useState } from 'react';
import { DEBATE_TOPICS } from '../../content/topics.js';
import { FORMATS } from '../../domain/formats.js';
import { LIMITS } from '../../domain/limits.js';
import { Button, Section, TextArea, TextField, Toggle } from '../ui/index.js';
import { RadioRows } from './RadioRows.js';
import { propositionText, type SetupErrors, type SetupForm } from './setup.js';

const SHOWN = 6;

export function TopicField({
  form,
  errors,
  change,
}: {
  form: SetupForm;
  errors: SetupErrors;
  change: (patch: Partial<SetupForm>) => void;
}) {
  const [all, setAll] = useState(false);
  const topics = DEBATE_TOPICS.filter((t, i) => all || i < SHOWN || t.id === form.topicId);
  const required = FORMATS[form.format].requiresProposition;

  return (
    <Section title="Topic" className="mt-0!">
      <div
        role="group"
        aria-label="Where the topic comes from"
        className="mb-4 flex flex-wrap gap-2"
      >
        <Toggle pressed={form.mode === 'curated'} onChange={() => change({ mode: 'curated' })}>
          Suggested topics
        </Toggle>
        <Toggle pressed={form.mode === 'custom'} onChange={() => change({ mode: 'custom' })}>
          Write your own
        </Toggle>
      </div>

      {form.mode === 'curated' ? (
        <>
          <RadioRows
            id="arena-topic"
            legend="Topic"
            value={form.topicId}
            onChange={(topicId) => change({ topicId, proposition: null })}
            options={topics.map((t) => ({ value: t.id, label: t.title, description: t.question }))}
            error={errors.topic}
            className="sm:grid-cols-2 sm:gap-x-6"
          />
          {!all && (
            <Button variant="quiet" size="sm" className="mt-2" onClick={() => setAll(true)}>
              Show all {DEBATE_TOPICS.length} topics
            </Button>
          )}
        </>
      ) : (
        <TextField
          id="arena-topic"
          label="Your topic"
          placeholder="AI and work"
          value={form.customTopic}
          maxLength={LIMITS.topicChars}
          error={errors.topic}
          onChange={(e) => change({ customTopic: e.target.value })}
        />
      )}

      <div className="mt-6">
        <TextArea
          id="arena-proposition"
          label="Proposition"
          optional={!required}
          value={propositionText(form)}
          maxLength={LIMITS.propositionChars}
          error={errors.proposition}
          className="min-h-20!"
          onChange={(e) => change({ proposition: e.target.value })}
          hint={
            <>
              A topic names a subject, such as “AI and work”. A proposition is a claim someone could
              reject, such as “Governments should guarantee a basic income as AI replaces jobs”.
            </>
          }
        />
      </div>
    </Section>
  );
}
