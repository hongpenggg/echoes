import type { ReactNode } from 'react';
import type { RoundtableSession } from '../../domain/roundtable.js';
import { Button, Notice } from '../ui/index.js';
import { nameList, sourcesUsed, speakerName, synthesisIsStale } from './logic.js';
import { Sources } from './Sources.js';

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="font-medium">{title}</h3>
      <div className="mt-2 space-y-2">{children}</div>
    </div>
  );
}

function Lines({ title, items }: { title: string; items: readonly string[] }) {
  if (items.length === 0) return null;
  return (
    <Group title={title}>
      {items.map((i) => (
        <p key={i} className="text-mist">
          {i}
        </p>
      ))}
    </Group>
  );
}

export function Analysis({
  table,
  busy,
  onSummary,
  onShow,
}: {
  table: RoundtableSession;
  busy: boolean;
  onSummary: () => void;
  onShow: (messageId: string) => void;
}) {
  const s = table.synthesis;
  const spoken = table.messages.some((m) => m.kind === 'contribution');
  const ask = (label: string) => (
    <Button variant="secondary" size="sm" disabled={busy} onClick={onSummary}>
      {label}
    </Button>
  );

  if (!s) {
    return (
      <div className="space-y-3 text-sm">
        <p className="text-mist">
          A summary compares where the speakers agree, where they differ and what is still open.
          {spoken ? '' : ' There is nothing to compare until someone has spoken.'}
        </p>
        {spoken && ask('Ask for a summary')}
      </div>
    );
  }

  const points = (title: string, list: typeof s.agreements) =>
    list.length > 0 && (
      <Group title={title}>
        {list.map((p) => (
          <div key={p.text}>
            <p>{p.text}</p>
            <p className="text-mist">{nameList(p.speakerIds)}</p>
          </div>
        ))}
      </Group>
    );
  const uses = sourcesUsed(table);

  return (
    <div className="space-y-6 text-sm">
      {synthesisIsStale(table) && (
        <Notice actions={ask('Update the summary')}>
          More has been said since this analysis was made.
        </Notice>
      )}
      <p className="text-mist">
        Written by AI from the transcript. No one wins a roundtable: this shows where things stand.
      </p>
      {points('Agreements', s.agreements)}
      {points('Disagreements', s.disagreements)}
      <Lines title="Terms used differently" items={s.definitions} />
      {s.strongest.length > 0 && (
        <Group title="Strongest contribution from each">
          {s.strongest.map((x) => (
            <figure key={x.messageId} className="border-l-2 border-edge pl-3">
              <blockquote>“{x.text}”</blockquote>
              <figcaption>
                <a
                  href={`#message-${x.messageId}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onShow(x.messageId);
                  }}
                  className="inline-flex min-h-11 items-center text-beam underline underline-offset-4 sm:min-h-8"
                >
                  {speakerName(x.speakerId)}, in the transcript
                </a>
              </figcaption>
            </figure>
          ))}
        </Group>
      )}
      <Lines title="Unanswered questions" items={s.unanswered} />
      <Lines title="Limits of each figure’s time" items={s.mismatches} />
      <Group title="Sources used">
        {uses.length === 0 ? (
          <p className="text-mist">
            No checked source was cited. Treat every claim here as interpretation or role-play.
          </p>
        ) : (
          uses.map((u) => (
            <div key={u.sourceId}>
              <Sources ids={[u.sourceId]} />
              <ul className="mt-1 list-disc pl-5 text-mist marker:text-edge">
                {u.claims.map((c) => (
                  <li key={c.text}>
                    {speakerName(c.speakerId)}: {c.text}
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </Group>
    </div>
  );
}
