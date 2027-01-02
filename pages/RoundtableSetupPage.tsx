import { useState, type FormEvent } from 'react';
import { flushSync } from 'react-dom';
import { useNavigate, useSearchParams } from 'react-router';
import { RadioRows } from '../components/arena/RadioRows.js';
import { ParticipantsField } from '../components/roundtable/ParticipantsField.js';
import { SavedRoundtables } from '../components/roundtable/SavedRoundtables.js';
import {
  ERROR_ORDER,
  initialTableForm,
  toNewRoundtable,
  validateTable,
  type TableForm,
} from '../components/roundtable/setup.js';
import { Button, Page, Section, TextArea, TextField } from '../components/ui/index.js';
import { getThinker } from '../content/thinkers/index.js';
import { LIMITS } from '../domain/limits.js';
import { ROUNDTABLE_STYLES, roundtableStyleSchema } from '../domain/roundtable.js';
import { createRoundtable } from '../services/roundtables.js';

function Setup({ params }: { params: URLSearchParams }) {
  const navigate = useNavigate();
  const [form, setForm] = useState(() => initialTableForm(params, (id) => Boolean(getThinker(id))));
  const [tried, setTried] = useState(false);
  const errors = tried ? validateTable(form) : {};
  const change = (patch: Partial<TableForm>) => setForm((f) => ({ ...f, ...patch }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateTable(form);
    const first = ERROR_ORDER.find((field) => found[field]);
    if (first) {
      // The error has to be on the page before focus arrives, so it is read out.
      flushSync(() => setTried(true));
      const holder = document.getElementById(`table-${first}`);
      const control = holder?.matches('input, textarea')
        ? holder
        : holder?.querySelector<HTMLElement>(':scope > button');
      control?.focus();
      return;
    }
    const table = createRoundtable(toNewRoundtable(form));
    void navigate(`/roundtable/${table.id}`);
  };

  return (
    <form noValidate onSubmit={submit}>
      <TextArea
        id="table-topic"
        label="Question for the table"
        value={form.topic}
        maxLength={LIMITS.propositionChars}
        error={errors.topic}
        placeholder="For example: is it ever right to lie?"
        rows={2}
        onChange={(e) => change({ topic: e.target.value })}
      />
      <Section title="Participants">
        <ParticipantsField
          participants={form.participants}
          error={errors.participants}
          onChange={(participants) => change({ participants })}
        />
      </Section>
      <Section title="Style of discussion">
        <RadioRows
          id="table-style"
          legend="Style of discussion"
          value={form.style}
          onChange={(style) => change({ style })}
          options={roundtableStyleSchema.options.map((value) => ({
            value,
            ...ROUNDTABLE_STYLES[value],
          }))}
        />
      </Section>
      <Section title="Your goal">
        <TextField
          id="table-objective"
          label="What you hope to get out of it"
          optional
          value={form.objective}
          maxLength={LIMITS.objectiveChars}
          error={errors.objective}
          onChange={(e) => change({ objective: e.target.value })}
        />
      </Section>
      <div className="mt-10">
        <Button type="submit">Open the roundtable</Button>
        <p className="measure mt-3 text-sm text-mist">
          Nobody speaks until you say so. Every reply is an AI simulation, not a quotation.
        </p>
        {Object.keys(errors).length > 0 && (
          <p className="mt-2 text-sm text-ember">Check the fields marked above.</p>
        )}
      </div>
    </form>
  );
}

export default function RoundtableSetupPage() {
  const [params] = useSearchParams();
  return (
    <Page
      width="reading"
      title="Set up a roundtable"
      lead="Put one question to two or more thinkers and hear them answer each other. You can step in at any point."
    >
      <Setup key={params.toString()} params={params} />
      <SavedRoundtables title="Unfinished roundtables" unfinishedOnly />
    </Page>
  );
}
