/**
 * The journal and beliefs never leave the browser. This walks the import graph
 * of everything that talks to the API, or runs on the server, and fails if any
 * of it can reach the journal store.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import ts from 'typescript';
import { describe, expect, it } from 'vitest';

const root = process.cwd();

const filesUnder = (dir: string): string[] =>
  readdirSync(join(root, dir), { recursive: true, encoding: 'utf8' })
    .map((f) => join(root, dir, f))
    .filter((f) => /\.tsx?$/.test(f) && statSync(f).isFile());

function resolveImport(from: string, specifier: string): string | undefined {
  if (!specifier.startsWith('.')) return undefined;
  const base = resolve(dirname(from), specifier).replace(/\.js$/, '');
  const found = [`${base}.ts`, `${base}.tsx`, join(base, 'index.ts')].find(existsSync);
  if (!found) throw new Error(`Cannot follow ${specifier} from ${relative(root, from)}`);
  return found;
}

/** Every file reachable from the entries, with the chain that led there. */
function walk(entries: string[]): Map<string, string[]> {
  const seen = new Map<string, string[]>();
  const queue = entries.map((file) => ({ file, chain: [relative(root, file)] }));
  for (let next = queue.pop(); next; next = queue.pop()) {
    const { file, chain } = next;
    if (seen.has(chain.at(-1)!)) continue;
    seen.set(chain.at(-1)!, chain);
    // Covers static imports, re-exports and dynamic import().
    for (const { fileName } of ts.preProcessFile(readFileSync(file, 'utf8')).importedFiles) {
      const target = resolveImport(file, fileName);
      if (target) queue.push({ file: target, chain: [...chain, relative(root, target)] });
    }
  }
  return seen;
}

describe('journal privacy', () => {
  const reached = walk([
    join(root, 'services/apiClient.ts'),
    ...filesUnder('services/debate'),
    ...filesUnder('server'),
    ...filesUnder('api'),
  ]);

  it('follows imports, so an empty result cannot pass by accident', () => {
    expect(reached.has('services/sessions.ts')).toBe(true);
    expect(reached.has('services/persistence/store.ts')).toBe(true);
  });

  it('never reaches the journal store from code that sends or serves requests', () => {
    expect(reached.get('services/journal.ts')?.join(' imports ')).toBeUndefined();
  });

  it('never reaches the simulation runs or private replay notes either', () => {
    expect(reached.get('services/scenarios.ts')?.join(' imports ')).toBeUndefined();
    expect(reached.get('services/annotations.ts')?.join(' imports ')).toBeUndefined();
  });
});
