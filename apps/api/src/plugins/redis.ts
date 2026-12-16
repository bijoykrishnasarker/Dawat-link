import { Redis } from '@upstash/redis';
import { env } from '../config/env.js';

const memoryCache = new Map<string, { value: string; expiresAt: number }>();
const memoryRateLimits = new Map<string, { count: number; resetAt: number }>();

const redis =
  env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN
    ? new Redis({
        url: env.UPSTASH_REDIS_REST_URL,
        token: env.UPSTASH_REDIS_REST_TOKEN,
      })
    : null;

export async function cacheGet<T>(key: string): Promise<T | null> {
  if (redis) {
    return (await redis.get<T>(key)) ?? null;
  }
  const entry = memoryCache.get(key);
  if (!entry || entry.expiresAt < Date.now()) {
    memoryCache.delete(key);
    return null;
  }
  return JSON.parse(entry.value) as T;
}

export async function cacheSet(key: string, value: unknown, ttlSec: number): Promise<void> {
  if (redis) {
    await redis.set(key, value, { ex: ttlSec });
    return;
  }
  memoryCache.set(key, {
    value: JSON.stringify(value),
    expiresAt: Date.now() + ttlSec * 1000,
  });
}

export async function purgeInviteCache(slug: string): Promise<void> {
  const keys = [`evt:${slug}:all`, `evt:${slug}:family`, `evt:${slug}:vip`];
  if (redis) {
    await redis.del(...keys);
    return;
  }
  for (const key of keys) memoryCache.delete(key);
}

export async function checkRateLimit(
  bucketKey: string,
  limit: number,
  windowSec: number
): Promise<boolean> {
  if (redis) {
    const count = await redis.incr(bucketKey);
    if (count === 1) {
      await redis.expire(bucketKey, windowSec);
    }
    return count <= limit;
  }
  const now = Date.now();
  const entry = memoryRateLimits.get(bucketKey);
  if (!entry || entry.resetAt <= now) {
    memoryRateLimits.set(bucketKey, { count: 1, resetAt: now + windowSec * 1000 });
    return true;
  }
  entry.count += 1;
  return entry.count <= limit;
}
