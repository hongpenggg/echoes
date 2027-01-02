import { Link } from 'react-router';
import { getSource } from '../../content/sources/index.js';
import { lifespan } from '../../domain/thinkers.js';
import { sourceLabel } from '../sources/describe.js';
import { LifeBar, TimelineAxis } from '../library/Timeline.js';
import { ButtonLink, EchoMark, Section } from '../ui/index.js';
import { overlaps, synthesise, type Side } from './compare.js';

const ROW = 'sm:grid sm:grid-cols-[17rem_1fr] sm:items-center sm:gap-6';

function Lifelines({ sides }: { sides: [Side, Side] }) {
  const dated = sides.some((s) => s.thinker.birthYear !== null);
  return (
    <div>
      {sides.map(({ thinker }) => (
        <div key={thinker.id} className={`border-b border-line py-3 ${ROW}`}>
          <Link to={`/library/${thinker.slug}`} className="group flex items-center gap-4">
            <EchoMark thinker={thinker} size={48} />
            <span>
              <span className="block font-medium group-hover:text-beam">{thinker.name}</span>
              {lifespan(thinker) ? (
                <span className="block text-sm text-gilt">{lifespan(thinker)}</span>
              ) : (
                <span className="block text-sm text-mist">Fictional character</span>
              )}
            </span>
          </Link>
          <LifeBar thinker={thinker} className="h-8" />
        </div>
      ))}
      {dated && (
        <div className={ROW}>
          <span />
          <TimelineAxis />
        </div>
      )}
    </div>
  );
}

const named = (label: string, value: string) => {
  const source = label === 'Sources' ? getSource(value) : undefined;
  return source ? sourceLabel(source) : value;
};

function MeetAndPart({ sides: [a, b] }: { sides: [Side, Side] }) {
  const found = overlaps(a, b);
  const meet = found.filter((o) => o.shared.length > 0);
  const part = found.filter((o) => o.label !== 'Sources' && o.onlyA.length + o.onlyB.length > 0);
  return (
    <>
      <div className="grid gap-x-12 md:grid-cols-2">
        <Section title="Where they meet">
          {meet.length === 0 ? (
            <p className="text-mist">Their records share no subject, tradition or source.</p>
          ) : (
            <dl className="space-y-3">
              {meet.map((o) => (
                <div key={o.label}>
                  <dt className="text-sm text-mist">Shared {o.label.toLowerCase()}</dt>
                  <dd>{o.shared.map((v) => named(o.label, v)).join(', ')}</dd>
                </div>
              ))}
            </dl>
          )}
        </Section>
        <Section title="Where they part">
          {part.length === 0 ? (
            <p className="text-mist">Their subjects and traditions are the same.</p>
          ) : (
            <dl className="space-y-3">
              {part.map((o) => (
                <div key={o.label}>
                  <dt className="text-sm text-mist">{o.label} listed for one only</dt>
                  {[[a.thinker.name, o.onlyA] as const, [b.thinker.name, o.onlyB] as const].map(
                    ([name, values]) =>
                      values.length > 0 && (
                        <dd key={name}>
                          {name}: {values.join(', ')}
                        </dd>
                      ),
                  )}
                </div>
              ))}
            </dl>
          )}
        </Section>
      </div>
      <p className="measure mt-4 text-sm text-mist">
        These come from the labels and sources in the two records. A different label is not a
        disagreement, and we do not guess what one would say about the other.
      </p>
    </>
  );
}

export function Overview({ sides, theme }: { sides: [Side, Side]; theme: string }) {
  const [a, b] = sides;
  const params = new URLSearchParams({ participants: `${a.thinker.id},${b.thinker.id}` });
  if (theme.trim()) params.set('topic', theme.trim());
  return (
    <>
      <div className="mt-8">
        <Lifelines sides={sides} />
      </div>
      <p className="measure mt-6 text-lg">{synthesise(a, b, new Date().getFullYear()).join(' ')}</p>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
        <ButtonLink to={`/roundtable?${params}`}>Ask them at a roundtable</ButtonLink>
        <p className="max-w-md text-sm text-mist">
          It will be an imagined exchange, written by AI. It is not what either of them said.
        </p>
      </div>
      <MeetAndPart sides={sides} />
    </>
  );
}
