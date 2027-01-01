/**
 * Vercel runs the compiled api/ files as unbundled ES modules. This compiles
 * them the same way and imports each one in plain Node, so a bad import fails
 * here and not in production.
 */
import { execSync } from 'node:child_process';
import { readdirSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const out = '.server-check';
rmSync(out, { recursive: true, force: true });
execSync(`npx tsc -p tsconfig.server.json --noEmit false --outDir ${out}`, { stdio: 'inherit' });
try {
  for (const file of readdirSync(`${out}/api`)) {
    const mod = await import(pathToFileURL(`${out}/api/${file}`).href);
    if (typeof mod.POST !== 'function') throw new Error(`${file} does not export POST`);
    const res = await mod.POST(
      new Request('http://localhost/', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: '{}',
      }),
    );
    if (res.status !== 400) throw new Error(`${file}: expected 400 for {}, got ${res.status}`);
    console.log(`ok ${file}`);
  }
} finally {
  rmSync(out, { recursive: true, force: true });
}
