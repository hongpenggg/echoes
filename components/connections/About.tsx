import { Link } from 'react-router';
import { ButtonLink, Button } from '../ui/index.js';
import { kindText, type MapNode } from './model.js';
import { Sources } from './Sources.js';

/** Who or what a node is, with the way to its profile and to its own neighbourhood. */
export function About({ node, onFocus }: { node: MapNode; onFocus?: () => void }) {
  return (
    <div className="space-y-2 text-sm">
      <p className={node.thinker?.birthYear != null ? 'text-gilt' : 'text-mist'}>
        {kindText(node)}
      </p>
      <p className="measure text-mist">{node.description ?? node.thinker?.shortDescription}</p>
      <div className="flex flex-wrap gap-2 pt-1">
        {node.thinker && (
          <ButtonLink size="sm" variant="secondary" to={`/library/${node.thinker.slug}`}>
            Read the profile
          </ButtonLink>
        )}
        {onFocus && (
          <Button size="sm" variant="quiet" onClick={onFocus}>
            Show only these connections
          </Button>
        )}
      </div>
      {node.sourceIds.length > 0 && <Sources ids={node.sourceIds} />}
    </div>
  );
}

export const textLink = 'inline-flex min-h-11 items-center text-beam underline underline-offset-4';

export function ProfileLink({ node }: { node: MapNode }) {
  if (!node.thinker) return null;
  return (
    <Link to={`/library/${node.thinker.slug}`} className={textLink}>
      Profile of {node.label}
    </Link>
  );
}
