import { describe, expect, it } from 'vitest';
import { InMemoryRateLimiter } from '../../server/rateLimit.js';

describe('InMemoryRateLimiter', () => {
  it('slides the window and does not extend it for blocked calls', () => {
    let now = 0;
    const limiter = new InMemoryRateLimiter(2, 1_000, 10, () => now);
    limiter.check('a');
    now = 600;
    limiter.check('a');
    now = 900;
    expect(limiter.check('a')).toEqual({ allowed: false, retryAfterSeconds: 1 });
    now = 1_000;
    expect(limiter.check('a').allowed).toBe(true);
    now = 1_500;
    expect(limiter.check('a').allowed).toBe(false);
  });

  it('evicts the least recently used key when full', () => {
    const limiter = new InMemoryRateLimiter(2, 1_000, 2, () => 0);
    limiter.check('a');
    limiter.check('b');
    limiter.check('a');
    limiter.check('c');
    expect(limiter.check('a').allowed).toBe(false);
    limiter.check('b');
    expect(limiter.check('b').allowed).toBe(true);
  });
});
