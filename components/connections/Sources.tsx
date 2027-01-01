import { getSource } from '../../content/sources/index.js';

export function Sources({ ids }: { ids: readonly string[] }) {
  const sources = ids.flatMap((id) => getSource(id) ?? []);
  return (
    <ul aria-label="Sources">
      {sources.map((s) => (
        <li key={s.id}>
          <a
            href={s.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center text-sm text-gilt underline underline-offset-4 sm:min-h-8"
          >
            {s.title}, {s.author}
          </a>
        </li>
      ))}
    </ul>
  );
}
