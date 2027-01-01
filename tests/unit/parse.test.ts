import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { parseModelJson, parseModelOutput } from '../../server/parse.js';

describe('model output parsing', () => {
  it.each([
    '{"a":1}',
    '```json\n{"a":1}\n```',
    'Here you go:\n{"a":1}\nHope that helps.',
    '```\n{"a":1}\n```',
  ])('reads %j', (raw) => {
    expect(parseModelJson(raw)).toEqual({ a: 1 });
  });

  it('keeps code fences that are inside a JSON string', () => {
    const raw = JSON.stringify({ message: 'Use ```x``` here' });
    expect(parseModelJson(raw)).toEqual({ message: 'Use ```x``` here' });
  });

  it.each(['', 'null', '[1]', '42', '"text"', '{"a":', 'no braces'])('rejects %j', (raw) => {
    expect(() => parseModelJson(raw)).toThrow(expect.objectContaining({ code: 'invalid_output' }));
  });

  it('reports only paths and codes on a shape mismatch', () => {
    const schema = z.object({ n: z.number() });
    try {
      parseModelOutput('{"n":"SECRET"}', schema);
      expect.unreachable();
    } catch (e) {
      expect(e).toMatchObject({ code: 'invalid_output', detail: 'n:invalid_type' });
    }
  });
});
