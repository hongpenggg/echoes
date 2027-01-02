import { useState } from 'react';
import { Download } from 'lucide-react';
import {
  ROUNDTABLE_ROLES,
  ROUNDTABLE_STYLES,
  type RoundtableSession,
  type SharedClaim,
} from '../../domain/roundtable.js';
import { Button, Tabs } from '../ui/index.js';
import { Analysis } from './Analysis.js';
import { Claims } from './Claims.js';
import { exportRoundtable } from './exportRoundtable.js';
import { speakerName } from './logic.js';

export type PanelTab = 'claims' | 'analysis' | 'table';

export function SidePanel({
  table,
  busy,
  onSummary,
  onShow,
  onChallenge,
}: {
  table: RoundtableSession;
  busy: boolean;
  onSummary: () => void;
  onShow: (messageId: string) => void;
  onChallenge?: (claim: SharedClaim) => void;
}) {
  const [tab, setTab] = useState<PanelTab>('claims');
  const [failed, setFailed] = useState(false);
  const download = () => {
    setFailed(false);
    exportRoundtable(table).catch(() => setFailed(true));
  };

  return (
    <Tabs
      label="About this roundtable"
      active={tab}
      onChange={setTab}
      items={[
        {
          id: 'claims',
          label: 'Claims',
          content: <Claims table={table} onShow={onShow} onChallenge={onChallenge} />,
        },
        {
          id: 'analysis',
          label: 'Analysis',
          content: <Analysis table={table} busy={busy} onSummary={onSummary} onShow={onShow} />,
        },
        {
          id: 'table',
          label: 'Table',
          content: (
            <div className="space-y-4 text-sm">
              <ul className="space-y-3">
                {table.participants.map((p) => (
                  <li key={p.thinkerId}>
                    <p className="font-medium">{speakerName(p.thinkerId)}</p>
                    <p className="text-mist">{ROUNDTABLE_ROLES[p.role]}</p>
                    {p.stance && (
                      <p className="text-mist">
                        Asked to argue from: {p.stance}. A counterfactual exercise.
                      </p>
                    )}
                  </li>
                ))}
              </ul>
              <p className="text-mist">
                {ROUNDTABLE_STYLES[table.style].label}. {ROUNDTABLE_STYLES[table.style].description}
              </p>
              {table.learningObjective && <p>Your goal: {table.learningObjective}</p>}
              <Button
                variant="secondary"
                size="sm"
                icon={<Download size={16} aria-hidden="true" />}
                onClick={download}
              >
                Export as Markdown
              </Button>
              {failed && (
                <p role="alert" className="text-ember">
                  The file could not be made. Try again.
                </p>
              )}
            </div>
          ),
        },
      ]}
    />
  );
}
