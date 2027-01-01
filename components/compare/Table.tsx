import { rows } from './rows.js';
import type { Side } from './compare.js';

/** A table on wide screens. On phones each heading is followed by the two answers in turn. */
export function ComparisonTable({ sides, theme }: { sides: [Side, Side]; theme: string }) {
  return (
    <table className="w-full table-fixed border-collapse text-left text-sm max-md:block">
      <caption className="sr-only">
        {sides[0].thinker.name} and {sides[1].thinker.name}, side by side
      </caption>
      <thead className="sticky top-0 z-10 bg-ink max-md:hidden">
        <tr className="border-b border-line">
          <td className="w-40" />
          {sides.map(({ thinker }) => (
            <th key={thinker.id} scope="col" className="py-3 pl-6 text-base font-medium">
              {thinker.name}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="max-md:block">
        {rows(theme).map((row) => (
          <tr key={row.label} className="border-b border-line align-top max-md:block max-md:py-5">
            <th scope="row" className="py-4 font-medium max-md:block max-md:py-0 max-md:text-base">
              {row.label}
            </th>
            {sides.map((side) => (
              <td
                key={side.thinker.id}
                className="py-4 pl-6 max-md:mt-3 max-md:block max-md:border-l-2 max-md:border-line max-md:py-0 max-md:pl-4"
              >
                <p className="mb-1 font-medium text-mist md:hidden">{side.thinker.name}</p>
                {row.cell(side) ?? (
                  <p className="text-mist">
                    {side.profile
                      ? `Nothing here for ${side.thinker.name}.`
                      : 'No full profile has been written yet.'}
                  </p>
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
