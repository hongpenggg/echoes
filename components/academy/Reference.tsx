import { TACTICS, TIPS } from '../../content/toolkit.js';
import { Section } from '../ui/index.js';

function Entries({
  title,
  items,
}: {
  title: string;
  items: ReadonlyArray<{ name: string; text: string; example?: string }>;
}) {
  return (
    <div className="min-w-0">
      <h3 className="mb-2 font-medium">{title}</h3>
      <ul className="border-b border-line">
        {items.map((item) => (
          <li key={item.name} className="border-t border-line">
            <details>
              <summary className="flex min-h-11 items-center py-2 hover:text-beam">
                {item.name}
              </summary>
              <p className="pb-3 text-sm">{item.text}</p>
              {item.example && (
                <p className="pb-4 text-sm text-mist">For example: {item.example}</p>
              )}
            </details>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Short notes to glance at before or during a debate. */
export function Reference() {
  return (
    <Section title="Quick reference">
      <div className="grid items-start gap-x-12 gap-y-8 md:grid-cols-2">
        <Entries
          title="Tactics"
          items={TACTICS.map((t) => ({ name: t.name, text: t.description, example: t.example }))}
        />
        <Entries
          title="Habits of a good arguer"
          items={TIPS.map((t) => ({ name: t.title, text: t.advice }))}
        />
      </div>
    </Section>
  );
}
