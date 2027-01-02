import { useState } from 'react';
import { getSource } from '../../content/sources/index.js';
import { passagesBy } from '../../content/sources/lookup.js';
import { SourceButton } from '../sources/Cite.js';
import { sourceLabel } from '../sources/describe.js';
import { PassageText } from '../sources/PassageText.js';
import { Button } from '../ui/index.js';

const FIRST = 4;

export function Passages({ thinkerId }: { thinkerId: string }) {
  const [all, setAll] = useState(false);
  const passages = passagesBy(thinkerId);
  if (passages.length === 0) {
    return <p className="text-mist">We have not added any checked passages yet.</p>;
  }
  return (
    <>
      <ul className="space-y-7">
        {passages.slice(0, all ? undefined : FIRST).map((passage) => {
          const source = getSource(passage.sourceId);
          return (
            <li key={passage.id}>
              <PassageText passage={passage} />
              {source && (
                <div className="mt-1 flex flex-wrap items-center gap-x-4 pl-4 text-sm">
                  <SourceButton source={source} passage={passage} label={sourceLabel(source)} />
                  {passage.locator !== source.title && (
                    <span className="text-mist">{passage.locator}</span>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>
      {passages.length > FIRST && (
        <Button variant="secondary" size="sm" className="mt-6" onClick={() => setAll(!all)}>
          {all ? 'Show fewer passages' : `Show all ${passages.length} passages`}
        </Button>
      )}
    </>
  );
}
