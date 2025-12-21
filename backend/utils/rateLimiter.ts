type RateLimitConfig = {
  limit: number;
  windowMs: number;
};

type RateLimitRecord = {
  count: number;
  resetTime: number;
};

export class RateLimiter {
  private store = new Map<string, RateLimitRecord>();
  private config: RateLimitConfig;

  constructor(config: RateLimitConfig) {
    this.config = config;
  }

  check(key: string) {
    const now = Date.now();
    const record = this.store.get(key);

    if (!record || record.resetTime < now) {
      const resetTime = now + this.config.windowMs;
      this.store.set(key, { count: 1, resetTime });

      return {
        allowed: true,
        remaining: this.config.limit - 1,
        resetTime,
      };
    }

    if (record.count >= this.config.limit) {
      return {
        allowed: false,
        remaining: 0,
        resetTime: record.resetTime,
      };
    }

    record.count += 1;
    this.store.set(key, record);

    return {
      allowed: true,
      remaining: this.config.limit - record.count,
      resetTime: record.resetTime,
    };
  }
}
