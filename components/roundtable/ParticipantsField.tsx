import { useState } from 'react';
import { X } from 'lucide-react';
import { getThinker } from '../../content/thinkers/index.js';
import {
  ROUNDTABLE_LIMITS,
  ROUNDTABLE_ROLES,
  roundtableRoleSchema,
  type Participant,
} from '../../domain/roundtable.js';
import { FIGURE_LABELS } from '../../domain/thinkers.js';
import { Button, EchoMark, IconButton, SelectField, TextField } from '../ui/index.js';
import { ParticipantPicker } from './ParticipantPicker.js';
import { toggleParticipant } from './setup.js';

const ROLE_OPTIONS = roundtableRoleSchema.options.map((value) => ({
  value,
  label: ROUNDTABLE_ROLES[value],
}));

export function ParticipantsField({
  participants,
  error,
  onChange,
}: {
  participants: Participant[];
  error?: string;
  onChange: (next: Participant[]) => void;
}) {
  const [picking, setPicking] = useState(false);
  const toggle = (id: string) => onChange(toggleParticipant(participants, id));

  return (
    <div id="table-participants">
      <p className="measure mb-4 text-sm text-mist">
        Choose {ROUNDTABLE_LIMITS.minParticipants} to {ROUNDTABLE_LIMITS.maxParticipants}. You can
        leave everyone as an open participant. A role or a requested perspective is a deliberate
        “what if” exercise: it may not be what that person held.
      </p>
      {participants.length > 0 && (
        <ul className="mb-4 divide-y divide-line border-y border-line">
          {participants.map((p) => (
            <Row
              key={p.thinkerId}
              participant={p}
              onRemove={() => toggle(p.thinkerId)}
              onEdit={(patch) =>
                onChange(
                  participants.map((x) => (x.thinkerId === p.thinkerId ? { ...x, ...patch } : x)),
                )
              }
            />
          ))}
        </ul>
      )}
      <Button
        variant="secondary"
        aria-describedby={error ? 'table-participants-error' : undefined}
        onClick={() => setPicking(true)}
      >
        {participants.length === 0 ? 'Choose participants' : 'Add or remove participants'}
      </Button>
      {error && (
        <p id="table-participants-error" role="alert" className="mt-2 text-sm text-ember">
          {error}
        </p>
      )}
      <ParticipantPicker
        open={picking}
        onClose={() => setPicking(false)}
        chosen={participants}
        onToggle={toggle}
      />
    </div>
  );
}

function Row({
  participant,
  onEdit,
  onRemove,
}: {
  participant: Participant;
  onEdit: (patch: Partial<Participant>) => void;
  onRemove: () => void;
}) {
  const thinker = getThinker(participant.thinkerId);
  const [open, setOpen] = useState(participant.role !== 'open' || Boolean(participant.stance));
  if (!thinker) return null;
  const { role, stance } = participant;

  return (
    <li className="py-3">
      <div className="flex items-center gap-3">
        <EchoMark thinker={thinker} size={44} />
        <div className="min-w-0 flex-1">
          <p className="font-medium">{thinker.name}</p>
          <p className="text-sm text-mist">
            {thinker.title}
            {thinker.category !== 'historical_person' && `. ${FIGURE_LABELS[thinker.category]}`}
          </p>
        </div>
        <IconButton label={`Remove ${thinker.name}`} onClick={onRemove}>
          <X size={18} aria-hidden="true" />
        </IconButton>
      </div>
      <div className="sm:pl-14">
        <Button
          variant="quiet"
          size="sm"
          className="-ml-3"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          Role and perspective
          <span className="sr-only"> for {thinker.name}</span>
        </Button>
        {open && (
          <div className="mt-2 grid gap-3 pb-1 sm:grid-cols-[12rem_minmax(0,1fr)]">
            <SelectField
              label="Role"
              value={role}
              onChange={(value) => onEdit({ role: roundtableRoleSchema.parse(value) })}
              options={ROLE_OPTIONS}
            />
            <TextField
              label="Ask them to argue from"
              optional
              maxLength={200}
              value={stance ?? ''}
              placeholder="For example, the view of a sceptic"
              hint={stance?.trim() ? 'Shown at the table as a counterfactual exercise.' : undefined}
              onChange={(e) => onEdit({ stance: e.target.value })}
            />
          </div>
        )}
      </div>
    </li>
  );
}
