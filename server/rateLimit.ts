export interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
}

/** Swap in a durable implementation (Redis, Postgres, ...) without touching callers. */
export interface RateLimiter {
  check(key: string): RateLimitResult | Promise<RateLimitResult>;
}

/**
 * Best-effort sliding window held in module memory.
 *
 * This is NOT a global limit. Each serverless instance has its own counters and
 * loses them on a cold start, so a determined client can exceed the limit. It
 * only slows down accidental loops and casual abuse.
 */
export class InMemoryRateLimiter implements RateLimiter {
  private readonly hits = new Map<string, number[]>();
  constructor(
    private readonly limit: number,
    private readonly windowMs: number,
    private readonly maxKeys = 5_000,
    private readonly now: () => number = Date.now,
  ) {}

  check(key: string): RateLimitResult {
    const now = this.now();
    const recent = (this.hits.get(key) ?? []).filter((t) => now - t < this.windowMs);
    if (recent.length >= this.limit) {
      this.hits.set(key, recent);
      return {
        allowed: false,
        retryAfterSeconds: Math.max(1, Math.ceil((recent[0]! + this.windowMs - now) / 1000)),
      };
    }
    recent.push(now);
    // Re-insert so the map stays ordered by last use, then evict the oldest.
    this.hits.delete(key);
    this.hits.set(key, recent);
    if (this.hits.size > this.maxKeys) this.hits.delete(this.hits.keys().next().value!);
    return { allowed: true, retryAfterSeconds: 0 };
  }
}
