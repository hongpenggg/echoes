import { useState, type FormEvent } from 'react';
import {
  situationFor,
  type DecisionPoint,
  type Scenario,
  type ScenarioRun,
} from '../../domain/scenario.js';
import { choose } from '../../services/scenarios.js';
import { Button, ChoiceList, Section, TextArea } from '../ui/index.js';
import { Documents } from './Documents.js';
import { orderedOptions } from './model.js';

export function Decision({
  scenario,
  run,
  point,
  onDecided,
}: {
  scenario: Scenario;
  run: ScenarioRun;
  point: DecisionPoint;
  onDecided: () => void;
}) {
  const [optionId, setOptionId] = useState<string>();
  const [reason, setReason] = useState('');
  const [consulted, setConsulted] = useState<readonly string[]>([]);
  const [missing, setMissing] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!optionId) {
      setMissing(true);
      e.currentTarget.querySelector<HTMLInputElement>('input[type="radio"]')?.focus();
      return;
    }
    choose(run, scenario, {
      pointId: point.id,
      optionId,
      reason: reason.trim() || undefined,
      consulted: [...consulted],
    });
    onDecided();
  };

  return (
    <>
      <p className="measure text-lg">{situationFor(point, run)}</p>

      <Section title="Documents you can open" className="mt-10!">
        <Documents
          documents={point.available}
          onOpen={(id) => setConsulted((c) => (c.includes(id) ? c : [...c, id]))}
        />
      </Section>

      <form noValidate onSubmit={submit}>
        <Section title="What will you do?" className="mt-10!">
          <ChoiceList
            legend="Your options"
            hideLegend
            name="option"
            value={optionId}
            onChange={(value) => {
              setOptionId(value);
              setMissing(false);
            }}
            options={orderedOptions(point, run.id).map((o) => ({
              value: o.id,
              label: o.text,
              description: `The case for it: ${o.caseFor}`,
            }))}
          />
          {missing && (
            <p role="alert" className="mt-2 text-sm text-ember">
              Choose one of the options first.
            </p>
          )}
          <div className="mt-6">
            <TextArea
              label="Why, in your own words"
              optional
              value={reason}
              maxLength={1000}
              onChange={(e) => setReason(e.target.value)}
              hint="Kept in this browser and shown back to you in the review."
            />
          </div>
          <Button type="submit" className="mt-6 w-full sm:w-auto">
            Confirm your decision
          </Button>
          <p className="mt-2 text-sm text-mist">A confirmed decision cannot be changed.</p>
        </Section>
      </form>
    </>
  );
}
