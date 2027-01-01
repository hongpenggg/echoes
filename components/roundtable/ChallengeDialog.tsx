import { useState } from 'react';
import type { RoundtableSession } from '../../domain/roundtable.js';
import { Button, Dialog, SelectField } from '../ui/index.js';
import { challengeText, speakerName } from './logic.js';

export interface ChallengeAbout {
  speakerId: string;
  text: string;
}

/** Composes a request from the user, addressed to whoever should do the challenging. */
export function ChallengeDialog({
  table,
  about,
  onClose,
  onSend,
}: {
  table: RoundtableSession;
  /** A claim to challenge, `null` for none in particular, `undefined` when closed. */
  about: ChallengeAbout | null | undefined;
  onClose: () => void;
  onSend: (text: string, addressedTo: string) => void;
}) {
  return (
    <Dialog open={about !== undefined} onClose={onClose} title="Ask for a challenge">
      {about !== undefined && (
        <Form table={table} about={about} onClose={onClose} onSend={onSend} />
      )}
    </Dialog>
  );
}

function Form({
  table,
  about,
  onClose,
  onSend,
}: {
  table: RoundtableSession;
  about: ChallengeAbout | null;
  onClose: () => void;
  onSend: (text: string, addressedTo: string) => void;
}) {
  const ids = table.participants.map((p) => p.thinkerId);
  const lastSpeaker = table.messages.findLast((m) => m.kind === 'contribution')?.speakerId;
  const [target, setTarget] = useState(about?.speakerId ?? lastSpeaker ?? ids[0]!);
  const others = ids.filter((id) => id !== target);
  const [picked, setPicked] = useState('');
  const challenger = others.includes(picked) ? picked : others[0]!;
  const text = challengeText(challenger, target, about?.text);
  const options = (list: string[]) => list.map((id) => ({ value: id, label: speakerName(id) }));

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        onSend(text, challenger);
        onClose();
      }}
    >
      {!about && (
        <SelectField
          label="Who should be challenged"
          value={target}
          onChange={setTarget}
          options={options(ids)}
        />
      )}
      <SelectField
        label="Who should challenge them"
        value={challenger}
        onChange={setPicked}
        options={options(others)}
      />
      <div className="text-sm">
        <p className="text-mist">You will say:</p>
        <p className="mt-1 border-l-2 border-signal pl-3">{text}</p>
      </div>
      <Button type="submit">Ask for the challenge</Button>
    </form>
  );
}
