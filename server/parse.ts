import type { z } from 'zod';
import { ApiError } from './errors.js';

/** Extracts the JSON object from a completion, tolerating code fences and lead-in text. */
export function parseModelJson(raw: string): unknown {
  const text = raw.trim();
  const candidates = [text];
  const fenced = /```(?:json)?\s*([\s\S]*?)```/i.exec(text);
  if (fenced?.[1]) candidates.push(fenced[1]);
  const start = text.indexOf('{');
  const end = text.lastIndexOf('}');
  if (start !== -1 && end > start) candidates.push(text.slice(start, end + 1));
  for (const candidate of candidates) {
    try {
      const value: unknown = JSON.parse(candidate);
      if (value && typeof value === 'object' && !Array.isArray(value)) return value;
    } catch {
      // Try the next candidate.
    }
  }
  throw new ApiError('invalid_output', 'not JSON');
}

export function parseModelOutput<S extends z.ZodType>(raw: string, schema: S): z.output<S> {
  const result = schema.safeParse(parseModelJson(raw));
  if (!result.success) {
    // Paths and codes only: messages could echo model text into the logs.
    const detail = result.error.issues
      .slice(0, 5)
      .map((i) => `${i.path.join('.')}:${i.code}`)
      .join(', ');
    throw new ApiError('invalid_output', detail);
  }
  return result.data;
}
