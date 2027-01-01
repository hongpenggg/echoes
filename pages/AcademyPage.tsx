import type { ReactNode } from 'react';
import { useSearchParams } from 'react-router';
import { ButtonLink, Page, Section, Tabs } from '../components/ui/index.js';
import { FALLACIES, TACTICS, TIPS } from '../content/toolkit.js';

function Entry({ name, note, children }: { name: string; note?: string; children: ReactNode }) {
  return (
    <li className="grid gap-x-10 gap-y-2 border-b border-line py-6 md:grid-cols-[14rem_1fr]">
      <div>
        <h2 className="text-lg font-medium">{name}</h2>
        {note && <p className="text-sm text-mist">{note}</p>}
      </div>
      <div className="measure space-y-2">{children}</div>
    </li>
  );
}

function Labelled({ label, children }: { label: string; children: ReactNode }) {
  return (
    <p className="text-sm text-mist">
      <span className="font-medium text-chalk">{label}:</span> {children}
    </p>
  );
}

const TABS = [
  {
    id: 'tactics',
    label: 'Tactics',
    content: (
      <ul>
        {TACTICS.map((t) => (
          <Entry key={t.name} name={t.name} note={t.level}>
            <p>{t.description}</p>
            <Labelled label="Example">{t.example}</Labelled>
          </Entry>
        ))}
      </ul>
    ),
  },
  {
    id: 'fallacies',
    label: 'Fallacies',
    content: (
      <ul>
        {FALLACIES.map((f) => (
          <Entry key={f.name} name={f.name}>
            <p>{f.description}</p>
            <Labelled label="Example">{f.example}</Labelled>
            <Labelled label="You could reply">{f.response}</Labelled>
          </Entry>
        ))}
      </ul>
    ),
  },
  {
    id: 'tips',
    label: 'Habits',
    content: (
      <ul>
        {TIPS.map((t) => (
          <Entry key={t.title} name={t.title}>
            <p>{t.advice}</p>
          </Entry>
        ))}
      </ul>
    ),
  },
] as const;

type TabId = (typeof TABS)[number]['id'];

export default function AcademyPage() {
  const [params, setParams] = useSearchParams();
  const active: TabId = TABS.find((t) => t.id === params.get('tab'))?.id ?? 'tactics';

  return (
    <Page title="Academy" lead="Tools for reasoning well, and common ways reasoning goes wrong.">
      <Tabs<TabId>
        label="Academy sections"
        items={TABS}
        active={active}
        onChange={(tab) => setParams({ tab }, { replace: true })}
      />
      <Section title="Try one out">
        <p className="measure mb-4 text-mist">
          Pick a tool above and use it in a debate. Your opponent is an AI simulation and will push
          back.
        </p>
        <ButtonLink to="/arena">Set up a debate</ButtonLink>
      </Section>
    </Page>
  );
}
