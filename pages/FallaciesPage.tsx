import { useParams } from 'react-router';
import { FAMILIES, FallacyList } from '../components/academy/FallacyList.js';
import { Practice } from '../components/academy/Practice.js';
import { ButtonLink, EmptyState, Page, Section } from '../components/ui/index.js';
import { FALLACIES } from '../content/curriculum/fallacies.js';
import type { FallacyEntry } from '../domain/curriculum.js';

const CAUTION =
  'A label is not a rebuttal. Naming a fallacy only helps if you can show what goes wrong in this particular argument.';

function Case({ title, text, analysis }: { title: string; text: string; analysis: string }) {
  return (
    <Section title={title}>
      <div className="measure">
        <p className="border-l-2 border-edge pl-4">{text}</p>
        <p className="mt-3 text-mist">{analysis}</p>
      </div>
    </Section>
  );
}

function Detail({ fallacy }: { fallacy: FallacyEntry }) {
  return (
    <Page
      title={fallacy.name}
      width="reading"
      lead={
        <>
          <p className="text-chalk">{fallacy.definition}</p>
          <p className="mt-2 text-sm">
            {FAMILIES[fallacy.family]}.
            {fallacy.alsoKnownAs.length > 0 && ` Also called: ${fallacy.alsoKnownAs.join(', ')}.`}
          </p>
        </>
      }
    >
      <Section title="Why it fails" className="mt-0!">
        <p className="measure">{fallacy.whyItFails}</p>
      </Section>
      <Case title="An example" {...fallacy.example} />
      <Case title="Looks similar, but is reasonable" {...fallacy.lookalike} />
      <Section title="How to respond">
        <p className="measure">{fallacy.howToRespond}</p>
      </Section>
      <Section title="Judge for yourself">
        <p className="measure mb-5 text-mist">{CAUTION}</p>
        <Practice fallacy={fallacy} />
      </Section>
      <div className="mt-14 border-t border-line pt-6">
        <ButtonLink to="/academy/fallacies" variant="secondary">
          All fallacies
        </ButtonLink>
      </div>
    </Page>
  );
}

export default function FallaciesPage() {
  const { fallacyId } = useParams();
  if (!fallacyId) {
    return (
      <Page title="Logical fallacies" lead={CAUTION}>
        <FallacyList />
      </Page>
    );
  }
  const fallacy = FALLACIES.find((f) => f.id === fallacyId);
  if (!fallacy) {
    return (
      <Page title="Fallacy not found" width="reading">
        <EmptyState
          title="There is no fallacy at this address."
          action={<ButtonLink to="/academy/fallacies">See all fallacies</ButtonLink>}
        />
      </Page>
    );
  }
  return <Detail key={fallacy.id} fallacy={fallacy} />;
}
