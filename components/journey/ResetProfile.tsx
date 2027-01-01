import { useState } from 'react';
import { resetProfile } from '../../services/learning.js';
import { Button, ConfirmDialog, Section } from '../ui/index.js';
import { longDate } from './dates.js';

export function ResetProfile({ since }: { since: number }) {
  const [asking, setAsking] = useState(false);
  return (
    <Section title="Start your skills again">
      <p className="measure text-mist">
        If your older debates no longer reflect how you argue, you can set them aside.
        {since > 0 && ` You last did this on ${longDate(since)}.`}
      </p>
      <Button variant="secondary" className="mt-4" onClick={() => setAsking(true)}>
        Reset my skill profile
      </Button>
      <ConfirmDialog
        open={asking}
        onClose={() => setAsking(false)}
        onConfirm={resetProfile}
        title="Reset your skill profile?"
        confirmLabel="Reset profile"
        cancelLabel="Keep it"
        danger
      >
        <p>
          Skills and suggestions will ignore every review made before now, and dismissed suggestions
          are forgotten. This cannot be undone.
        </p>
        <p className="mt-3">
          Nothing is deleted. Your debates and their reports, completed lessons, exercise answers,
          journal and beliefs all stay.
        </p>
      </ConfirmDialog>
    </Section>
  );
}
