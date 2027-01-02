import { CircleCheck, CircleDot, Swords } from 'lucide-react';
import type { RoundtableSession, SharedClaim } from '../../domain/roundtable.js';
import { Button } from '../ui/index.js';
import { CLAIM_BASIS, CLAIM_STATUS, speakerName } from './logic.js';
import { Sources } from './Sources.js';

const STATUS_LOOK: Record<SharedClaim['status'], { icon: typeof CircleDot; tone: string }> = {
  open: { icon: CircleDot, tone: 'text-mist' },
  challenged: { icon: Swords, tone: 'text-ember' },
  agreed: { icon: CircleCheck, tone: 'text-fern' },
};

export function Claims({
  table,
  onShow,
  onChallenge,
}: {
  table: RoundtableSession;
  onShow: (messageId: string) => void;
  /** Absent once the roundtable has ended. */
  onChallenge?: (claim: SharedClaim) => void;
}) {
  if (table.claims.length === 0) {
    return (
      <p className="text-sm text-mist">
        The main claims people make will collect here, with whether anyone has challenged or
        accepted them.
      </p>
    );
  }
  return (
    <ul className="divide-y divide-line">
      {[...table.claims].reverse().map((c) => {
        const { icon: Icon, tone } = STATUS_LOOK[c.status];
        return (
          <li key={c.id} className="py-4 text-sm first:pt-0">
            <div className="flex items-center justify-between gap-3">
              <span className="font-medium">{speakerName(c.speakerId)}</span>
              <span className={`flex items-center gap-1.5 ${tone}`}>
                <Icon size={14} aria-hidden="true" />
                {CLAIM_STATUS[c.status]}
              </span>
            </div>
            <p className="mt-1">{c.text}</p>
            <p className={`mt-1 ${c.basis === 'documented' ? 'text-gilt' : 'text-mist'}`}>
              {CLAIM_BASIS[c.basis]}
            </p>
            {c.sourceIds.length > 0 && (
              <div className="mt-1">
                <Sources ids={c.sourceIds} />
              </div>
            )}
            <div className="mt-1 -ml-3 flex flex-wrap">
              <Button variant="quiet" size="sm" onClick={() => onShow(c.messageId)}>
                Show in transcript
              </Button>
              {onChallenge && (
                <Button variant="quiet" size="sm" onClick={() => onChallenge(c)}>
                  Ask for a challenge
                </Button>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
