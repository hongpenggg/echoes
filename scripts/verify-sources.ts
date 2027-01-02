/**
 * Proves that every `quote` passage occurs word for word in the edition its
 * source record points to. Needs network access, so it is run when sources
 * change and not in CI: npm run verify:sources [-- file-substring]
 */
import { readdirSync } from 'node:fs';
import { createServer } from 'vite';
import {
  passageSchema,
  sourceRecordSchema,
  type Passage,
  type SourceRecord,
} from '../domain/library.js';

const filter = process.argv[2] ?? '';
const loader = await createServer({
  configFile: false,
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false, ws: false },
  optimizeDeps: { noDiscovery: true },
});
const sources: SourceRecord[] = [];
const passages: Passage[] = [];
for (const file of readdirSync('content/sources')) {
  if (file === 'index.ts' || !file.endsWith('.ts') || !file.includes(filter)) continue;
  const mod = await loader.ssrLoadModule(`/content/sources/${file}`);
  sources.push(...((mod.SOURCES ?? []) as unknown[]).map((s) => sourceRecordSchema.parse(s)));
  passages.push(...((mod.PASSAGES ?? []) as unknown[]).map((p) => passageSchema.parse(p)));
}
await loader.close();

const normalise = (s: string) =>
  s
    .replace(/&(?:#8217|#x27|#39|rsquo|lsquo);/g, "'")
    .replace(/&(?:quot|ldquo|rdquo|#8220|#8221);/g, '"')
    .replace(/&(?:mdash|ndash|#8212|#8211);/g, '-')
    .replace(/&(?:nbsp|#160);/g, ' ')
    .replace(/&amp;/g, '&')
    .normalize('NFKC')
    .replace(/[\u2018\u2019\u02bc]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/[\u2012-\u2015]/g, '-')
    .replace(/[_*]/g, '')
    .replace(/-+/g, '-')
    .replace(/\s*-\s*/g, '-')
    .replace(/\s+/g, ' ')
    .trim();

let failures = 0;
const fail = (message: string) => {
  failures++;
  console.error(`FAIL ${message}`);
};
const texts = new Map<string, string>();
async function load(url: string): Promise<string> {
  const known = texts.get(url);
  if (known !== undefined) return known;
  const response = await fetch(url, { headers: { 'User-Agent': 'echoes-source-check' } });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  let body = await response.text();
  if (/html/.test(response.headers.get('content-type') ?? '')) {
    body = body
      .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<br\s*\/?>|<\/p>|<\/div>/gi, ' ')
      .replace(/<[^>]+>/g, '');
  }
  const text = normalise(body);
  texts.set(url, text);
  // Be a polite visitor: these are volunteer-run libraries.
  await new Promise((r) => setTimeout(r, 400));
  return text;
}

const byId = new Map(sources.map((s) => [s.id, s]));
if (byId.size !== sources.length) fail('duplicate source ids');
for (const source of sources) {
  try {
    await load(source.textUrl ?? source.url);
  } catch (e) {
    fail(`${source.id}: cannot open ${source.textUrl ?? source.url} (${(e as Error).message})`);
  }
}
let quotes = 0;
for (const passage of passages) {
  const source = byId.get(passage.sourceId);
  if (!source) {
    fail(`${passage.id}: unknown source ${passage.sourceId}`);
    continue;
  }
  if (passage.kind !== 'quote') continue;
  quotes++;
  if (!source.textUrl) {
    fail(`${passage.id}: a quotation needs textUrl on ${source.id}`);
    continue;
  }
  const text = texts.get(source.textUrl);
  if (!text) continue;
  for (const part of passage.text.split(/\s*\[\u2026\]\s*/)) {
    if (!text.includes(normalise(part)))
      fail(`${passage.id}: not in ${source.id}: "${part.slice(0, 70)}"`);
  }
}
console.log(`${sources.length} sources, ${quotes} quotations checked, ${failures} failures`);
process.exit(failures ? 1 : 0);
