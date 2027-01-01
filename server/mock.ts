/**
 * The mock provider returns fixed, clearly labelled replies so the app can be
 * developed and tested without an API key. It can never run in production.
 */
export function mockEnabled(): boolean {
  return process.env.ECHOES_MOCK_AI === '1' && !process.env.VERCEL_ENV;
}
export const MOCK_LABEL = '[Mock reply, no AI model was used]';

/** The start of a text, cut between words so it still counts as a quotation. */
export function opening(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max + 1);
  const space = cut.lastIndexOf(' ');
  return space > 0 ? cut.slice(0, space) : text.slice(0, max);
}
