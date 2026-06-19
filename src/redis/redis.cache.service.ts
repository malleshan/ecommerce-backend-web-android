import { Injectable } from '@nestjs/common';

interface CacheEntry {
  value: unknown;
  expiresAt?: number;
}

@Injectable()
export class RedisCacheService {
  // TODO: swap this in-memory Map for an ioredis client.
  private readonly store = new Map<string, CacheEntry>();

  get<T = unknown>(key: string): T | null {
    const entry = this.store.get(key);
    if (!entry) {
      return null;
    }
    if (entry.expiresAt !== undefined && entry.expiresAt <= Date.now()) {
      this.store.delete(key);
      return null;
    }
    return entry.value as T;
  }

  set(key: string, val: unknown, ttlSeconds?: number): void {
    const expiresAt =
      ttlSeconds !== undefined ? Date.now() + ttlSeconds * 1000 : undefined;
    this.store.set(key, { value: val, expiresAt });
  }

  del(key: string): void {
    this.store.delete(key);
  }
}
