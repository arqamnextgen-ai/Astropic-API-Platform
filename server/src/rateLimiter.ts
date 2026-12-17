export interface RateLimitStatus {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetSeconds: number;
}

class TokenBucketRateLimiter {
  private requests: Map<string, number[]> = new Map();

  public check(keyId: string, limitRpm: number = 120): RateLimitStatus {
    const now = Date.now();
    const windowMs = 60 * 1000;
    const windowStart = now - windowMs;

    let timestamps = this.requests.get(keyId) || [];
    // Filter timestamps within the rolling 60-second window
    timestamps = timestamps.filter(t => t > windowStart);

    if (timestamps.length >= limitRpm) {
      const oldest = timestamps[0];
      const resetSeconds = Math.ceil((oldest + windowMs - now) / 1000);
      return {
        allowed: false,
        limit: limitRpm,
        remaining: 0,
        resetSeconds: Math.max(1, resetSeconds),
      };
    }

    timestamps.push(now);
    this.requests.set(keyId, timestamps);

    return {
      allowed: true,
      limit: limitRpm,
      remaining: Math.max(0, limitRpm - timestamps.length),
      resetSeconds: 60,
    };
  }
}

export const rateLimiter = new TokenBucketRateLimiter();
