import { useState, type FormEvent } from 'react';
import { flushSync } from 'react-dom';
import { useNavigate, useSearchParams } from 'react-router';
import { OpponentField } from '../components/arena/OpponentField.js';
import { Preview } from '../components/arena/Preview.js';
import { RadioRows } from '../components/arena/RadioRows.js';
import {
  allowedPositions,
  effectivePosition,
  FIELD_ORDER,
  initialForm,
  toNewSession,
  validate,
  type Position,
  type SetupForm,
} from '../components/arena/setup.js';
import { TopicField } from '../components/arena/TopicField.js';
import { ButtonLink, Page, Section, SelectField, TextField } from '../components/ui/index.js';
import { getThinker } from '../content/thinkers/index.js';
import { DEBATE_FORMAT_IDS, DIFFICULTIES, DIFFICULTY_META, FORMATS } from '../domain/formats.js';
import { LIMITS } from '../domain/limits.js';
import { LEARNING_OBJECTIVES } from '../domain/session.js';
import { createSession } from '../services/sessions.js';

const POSITION_LABELS: Record<Position, string> = {
  for: 'For',
  against: 'Against',
  undecided: 'Undecided',
  custom: 'My own stance',
};

const OBJECTIVES = [
  { value: '', label: 'No particular objective' },
  ...LEARNING_OBJECTIVES.map((o) => ({ value: o, label: o })),
];

function Setup({ params }: { params: URLSearchParams }) {
  const navigate = useNavigate();
  const [form, setForm] = useState(() => initialForm(params, (id) => Boolean(getThinker(id))));
  const [tried, setTried] = useState(false);
  const errors = tried ? validate(form) : {};
  const change = (patch: Partial<SetupForm>) => setForm((f) => ({ ...f, ...patch }));
  const format = FORMATS[form.format];
  const positions = allowedPositions(form.format);
  const position = effectivePosition(form);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(form);
    const first = FIELD_ORDER.find((field) => found[field]);
    if (first) {
      // The error has to be on the page before focus arrives, so it is read out.
      flushSync(() => setTried(true));
      const holder = document.getElementById(`arena-${first}`);
      const control = holder?.matches('input, textarea')
        ? holder
        : holder?.querySelector<HTMLElement>('input, button');
      control?.focus();
      return;
    }
    const session = createSession(toNewSession(form));
    void navigate(`/debate/${session.id}`);
  };

  return (
    <form
      noValidate
      onSubmit={submit}
      className="lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start lg:gap-10"
    >
      <div className="min-w-0">
        <TopicField form={form} errors={errors} change={change} />
        <OpponentField form={form} error={errors.opponent} change={change} />

        <Section title="Format">
          <RadioRows
            id="arena-format"
            legend="Format"
            value={form.format}
            onChange={(value) => change({ format: value })}
            options={DEBATE_FORMAT_IDS.map((id) => ({
              value: id,
              label: FORMATS[id].name,
              description: (
                <>
                  {FORMATS[id].summary}
                  <span className="block">{FORMATS[id].structure}</span>
                </>
              ),
            }))}
          />
        </Section>

        {format.position !== 'none' && (
          <Section title="Your position">
            <RadioRows<Position | ''>
              id="arena-position"
              legend="Your position"
              value={position}
              onChange={(value) => change({ position: value })}
              error={errors.position}
              className="sm:grid-cols-3 sm:gap-x-6"
              options={[
                ...(format.position === 'optional'
                  ? [{ value: '' as const, label: 'Do not state one' }]
                  : []),
                ...positions.map((p) => ({ value: p, label: POSITION_LABELS[p] })),
              ]}
            />
            {position === 'custom' && (
              <div className="mt-4">
                <TextField
                  id="arena-customPosition"
                  label="Your stance"
                  value={form.customPosition}
                  maxLength={LIMITS.positionChars}
                  error={errors.customPosition}
                  onChange={(e) => change({ customPosition: e.target.value })}
                />
              </div>
            )}
          </Section>
        )}

        <Section title="Difficulty">
          <RadioRows
            id="arena-difficulty"
            legend="Difficulty"
            value={form.difficulty}
            onChange={(difficulty) => change({ difficulty })}
            options={DIFFICULTIES.map((d) => ({ value: d, ...DIFFICULTY_META[d] }))}
            className="sm:grid-cols-3 sm:gap-x-6"
          />
        </Section>

        <Section title="Learning objective">
          <div className="max-w-md">
            <SelectField
              label="What you want to practise (optional)"
              value={form.objective}
              onChange={(objective) => change({ objective })}
              options={OBJECTIVES}
            />
          </div>
        </Section>
      </div>

      <aside aria-label="Debate preview" className="mt-12 lg:sticky lg:top-6 lg:mt-0">
        <Preview form={form} problems={Object.keys(errors).length} />
      </aside>
    </form>
  );
}

export default function ArenaPage() {
  const [params] = useSearchParams();
  return (
    <Page
      title="Set up a debate"
      lead="Choose a topic and start. Everything else already has a sensible setting."
    >
      <Setup key={params.toString()} params={params} />
      <Section title="More than one voice">
        <p className="measure mb-4 text-mist">
          At a roundtable, two to five thinkers discuss one question and answer each other. You step
          in when you like.
        </p>
        <ButtonLink to="/roundtable" variant="secondary">
          Set up a roundtable
        </ButtonLink>
      </Section>
      <Section title="A decision from history">
        <p className="measure mb-4 text-mist">
          Take a place inside a real decision and choose with only what could be known then.
        </p>
        <ButtonLink to="/simulations" variant="secondary">
          Open the simulations
        </ButtonLink>
      </Section>
    </Page>
  );
}
