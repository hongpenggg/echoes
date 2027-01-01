import type { ThinkerProfile } from '../../domain/library.js';
import { FIGURE_LABELS, lifespan, type ThinkerSummary } from '../../domain/thinkers.js';
import { ButtonLink, EchoMark, echoCount } from '../ui/index.js';

const STATUS_NOTES: Record<ThinkerProfile['contentStatus'], string> = {
  draft:
    'This profile was drafted with AI help and checked against the sources it lists. A historian has not reviewed it yet.',
  reviewed: 'This profile has been reviewed by an editor against the sources it lists.',
  published: 'This profile has been reviewed and published by an editor.',
};

export function ProfileHeader({
  thinker,
  status,
}: {
  thinker: ThinkerSummary;
  status: ThinkerProfile['contentStatus'] | undefined;
}) {
  const rings = echoCount(thinker);
  const dates = lifespan(thinker);
  const fictional = thinker.category === 'fictional_character';
  return (
    <header>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
        <EchoMark thinker={thinker} className="size-48 sm:size-64" />
        <div className="min-w-0">
          <h1 className="text-3xl font-light sm:text-4xl">{thinker.name}</h1>
          <p className="mt-2 text-lg">{thinker.title}</p>
          {fictional ? (
            <div className="mt-2 rounded-md border border-dashed border-beam px-3 py-2">
              <p className="font-medium">Fictional character. This person never lived.</p>
              <p className="text-sm text-mist">{thinker.fictionalOrigin}</p>
            </div>
          ) : (
            <>
              {dates && (
                <p className="text-gilt">
                  {dates}. {rings} {rings === 1 ? 'ring' : 'rings'}, one for each century since.
                </p>
              )}
              <p className="text-mist">
                {FIGURE_LABELS[thinker.category]}, {thinker.region ?? thinker.era}
              </p>
            </>
          )}
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink to={`/arena?thinker=${thinker.id}`}>Debate {thinker.name}</ButtonLink>
            <ButtonLink to={`/compare?a=${thinker.id}`} variant="secondary">
              Compare
            </ButtonLink>
            <ButtonLink to={`/roundtable?participants=${thinker.id}`} variant="secondary">
              Invite to a roundtable
            </ButtonLink>
          </div>
          <p className="mt-3 max-w-md text-sm text-mist">
            Every reply is an AI simulation. It can be wrong, and it is not a quotation.
          </p>
        </div>
      </div>
      {status && <p className="measure mt-6 text-sm text-mist">{STATUS_NOTES[status]}</p>}
    </header>
  );
}
