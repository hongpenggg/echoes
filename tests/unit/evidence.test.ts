import { describe, expect, it } from 'vitest';
import { createEvaluateHandler } from '../../server/endpoints/evaluate.js';
import { createAnalyzeHandler, createArgumentMapHandler } from '../../server/endpoints/analysis.js';
import { excerptOccursIn, TranscriptIndex } from '../../server/evidence.js';
import type { DebateEvaluation } from '../../domain/evaluation.js';
import type { ArgumentMap, LiveAnalysis } from '../../domain/analysis.js';

describe('excerptOccursIn', () => {
  const text = 'Justice is “giving each their due” — it isn’t mere custom.\n\nLaws can be unjust.';

  it.each([
    'giving each their due',
    '"giving each their due"',
    "it isn't mere custom",
    'JUSTICE IS GIVING',
    'due - it   isnt mere\ncustom. Laws',
    'Justice is … unjust',
    'Justice is... mere custom... unjust.',
    '...laws can be unjust!',
  ])('accepts %j', (excerpt) => {
    expect(excerptOccursIn(excerpt, text)).toBe(true);
  });

  it.each([
    '',
    '   ',
    '...',
    '…',
    'is',
    '.,;',
    'unjust ... Justice',
    'laws are unjust',
    'giving each ... their own',
  ])('rejects %j', (excerpt) => {
    expect(excerptOccursIn(excerpt, text)).toBe(false);
  });

  it('does not match inside a longer word, which can reverse the meaning', () => {
    expect(excerptOccursIn('able to vote', 'Women were unable to vote.')).toBe(false);
  });

  it('does not accept a single stop word as evidence', () => {
    expect(excerptOccursIn('the', 'Justice is the first virtue.')).toBe(false);
  });
});

const messages = [
  {
    id: 'real-1',
    speaker: 'user' as const,
    content: 'Justice means giving each person their due.',
  },
  { id: 'real-2', speaker: 'opponent' as const, content: 'Then who decides what each is due?' },
];
const mine = { messageId: 'm1', excerpt: 'giving each person their due' };
const theirs = { messageId: 'm2', excerpt: 'who decides what each is due' };
const fake = { messageId: 'm1', excerpt: 'words never written here' };

async function post<T>(create: typeof createEvaluateHandler, reply: object) {
  const handler = create({
    limiter: { check: () => ({ allowed: true, retryAfterSeconds: 0 }) },
    provider: async () => JSON.stringify(reply),
  });
  const response = await handler(
    new Request('http://echoes.test/api/x', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        sessionId: 's1',
        topic: 'Justice',
        format: 'free',
        truncated: false,
        messages,
      }),
    }),
  );
  return { status: response.status, data: (await response.json()) as T };
}

describe('TranscriptIndex', () => {
  it('resolves aliases to real ids and filters by speaker', () => {
    const index = new TranscriptIndex(messages);
    expect(index.verify([mine, theirs, fake, { ...mine, messageId: 'm9' }], ['user'])).toEqual([
      { messageId: 'real-1', excerpt: mine.excerpt },
    ]);
    expect(index.verify([{ ...mine, messageId: 'real-1' }])).toEqual([]);
  });
});

const criterion = (id: string, score: number | null, evidence: object[]) => ({
  id,
  score,
  summary: `about ${id}`,
  evidence,
  confidence: 'high',
});
const evaluation = (criteria: object[], extra: object = {}) => ({
  criteria,
  nextSteps: ['a', 'b', 'c', 'd'],
  ...extra,
});

describe('evaluate', () => {
  it('drops unverifiable and wrong-speaker evidence and nulls unsupported scores', async () => {
    const { data } = await post<DebateEvaluation>(
      createEvaluateHandler,
      evaluation(
        [
          criterion('clarity', 4, [mine, fake]),
          criterion('reasoning', 3, [fake]),
          criterion('evidence', 2, [theirs]),
          criterion('engagement', 5, []),
        ],
        {
          strongest: { text: 'opponent quote', evidence: [theirs] },
          weakest: { text: 'invented', evidence: [fake] },
          unansweredObjection: { text: 'open', evidence: [theirs, mine] },
          assumptions: [{ text: 'x', evidence: [fake] }],
        },
      ),
    );
    const by = Object.fromEntries(data.criteria.map((c) => [c.id, c]));
    expect(data.criteria).toHaveLength(7);
    expect(by.clarity).toMatchObject({ score: 4, evidence: [{ messageId: 'real-1' }] });
    expect(by.clarity!.evidence).toHaveLength(1);
    for (const id of ['reasoning', 'evidence', 'engagement']) {
      expect(by[id]).toMatchObject({ score: null, evidence: [] });
      expect(by[id]!.summary).not.toBe(`about ${id}`);
      expect(by[id]!.confidence).toBeUndefined();
    }
    expect(by.fairness).toMatchObject({ score: null, evidence: [] });
    expect(data.strongest).toBeNull();
    expect(data.weakest).toBeNull();
    expect(data.unansweredObjection!.evidence).toEqual([
      { messageId: 'real-2', excerpt: theirs.excerpt },
    ]);
    expect(data.assumptions).toEqual([]);
    expect(data.nextSteps).toEqual(['a', 'b', 'c']);
  });

  it.each([9, 0, 2.5])('rejects the score %d', async (score) => {
    const r = await post(createEvaluateHandler, evaluation([criterion('clarity', score, [mine])]));
    expect(r).toMatchObject({ status: 502, data: { error: { code: 'invalid_output' } } });
  });

  it('rejects a report in which no quote can be verified', async () => {
    const r = await post(
      createEvaluateHandler,
      evaluation([criterion('clarity', 4, [fake]), criterion('reasoning', 3, [theirs])]),
    );
    expect(r).toMatchObject({ status: 502, data: { error: { code: 'invalid_output' } } });
  });

  it('allows an honest report with no scores at all', async () => {
    const r = await post(createEvaluateHandler, evaluation([criterion('clarity', null, [])]));
    expect(r.status).toBe(200);
  });
});

describe('analyze', () => {
  it('keeps only flags quoting the user', async () => {
    const flag = (evidence: object) => ({
      pattern: 'unsupported',
      evidence,
      explanation: 'why',
      improvement: 'how',
      certainty: 'certain',
    });
    const { data } = await post<LiveAnalysis>(createAnalyzeHandler, {
      synthesis: 's',
      flags: [flag(fake), flag(theirs), flag(mine)],
    });
    expect(data.flags).toHaveLength(1);
    expect(data.flags[0]).toMatchObject({ certainty: 'low', evidence: { messageId: 'real-1' } });
    expect(data.throughMessageId).toBe('real-2');
  });
});

const node = (id: string, speaker: string, messageIds: string[]) => ({
  id,
  kind: 'claim',
  text: id,
  speaker,
  messageIds,
});
const edge = (from: string, to: string) => ({ from, to, kind: 'supports' });

describe('argument map', () => {
  it('drops untraceable nodes, duplicate ids and dangling, self and repeated edges', async () => {
    const { data } = await post<ArgumentMap>(createArgumentMapHandler, {
      nodes: [
        node('a', 'user', ['m1', 'm1']),
        node('a', 'opponent', ['m2']),
        node('b', 'opponent', ['m2']),
        node('wrong', 'user', ['m2']),
        node('none', 'opponent', []),
        node('ghost', 'user', ['m7']),
        node('c', 'analyst', []),
      ],
      edges: [
        edge('b', 'a'),
        edge('b', 'a'),
        edge('a', 'a'),
        edge('wrong', 'a'),
        edge('a', 'nowhere'),
        edge('a', 'c'),
      ],
    });
    expect(data.nodes.map((n) => n.id)).toEqual(['a', 'b', 'c']);
    expect(data.nodes[0]!.messageIds).toEqual(['real-1']);
    expect(data.nodes[2]!.uncertain).toBe(true);
    expect(data.edges.map((e) => `${e.sourceId}>${e.targetId}`)).toEqual(['b>a', 'a>c']);
    expect(new Set(data.edges.map((e) => e.id)).size).toBe(2);
  });

  it('rejects a map with no traceable node', async () => {
    const r = await post(createArgumentMapHandler, { nodes: [node('a', 'user', ['m9'])] });
    expect(r.status).toBe(502);
  });
});
