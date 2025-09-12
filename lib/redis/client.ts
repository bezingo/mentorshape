import { Redis } from '@upstash/redis'

// Initialize Upstash Redis client
export const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
})

// Cache key generators
export const CacheKeys = {
  userProfile: (userId: string) => `profile:${userId}`,
  userCareers: (userId: string) => `careers:${userId}`,
  userEducation: (userId: string) => `education:${userId}`,
  userTraits: (userId: string) => `traits:${userId}`,
  userSession: (userId: string) => `session:${userId}`,
  searchResults: (query: string, type: string) => `search:${type}:${query}`,
}

// Cache durations (in seconds)
export const CacheDurations = {
  profile: 30 * 60,      // 30 minutes
  careers: 15 * 60,      // 15 minutes  
  education: 15 * 60,    // 15 minutes
  traits: 30 * 60,       // 30 minutes
  session: 60 * 60,      // 1 hour
  search: 5 * 60,        // 5 minutes
}

// Redis utilities
export class CacheManager {
  /**
   * Get data from cache
   */
  static async get<T>(key: string): Promise<T | null> {
    try {
      const data = await redis.get(key)
      return data as T | null
    } catch (error) {
      console.error('Redis get error:', error)
      return null
    }
  }

  /**
   * Set data in cache with expiration
   */
  static async set<T>(key: string, data: T, ttl: number): Promise<boolean> {
    try {
      await redis.setex(key, ttl, JSON.stringify(data))
      return true
    } catch (error) {
      console.error('Redis set error:', error)
      return false
    }
  }

  /**
   * Delete from cache
   */
  static async del(key: string): Promise<boolean> {
    try {
      await redis.del(key)
      return true
    } catch (error) {
      console.error('Redis delete error:', error)
      return false
    }
  }

  /**
   * Delete multiple keys by pattern
   */
  static async delPattern(pattern: string): Promise<number> {
    try {
      const keys = await redis.keys(pattern)
      if (keys.length === 0) return 0
      
      await redis.del(...keys)
      return keys.length
    } catch (error) {
      console.error('Redis delete pattern error:', error)
      return 0
    }
  }

  /**
   * Get or set pattern - try cache first, fallback to database
   */
  static async getOrSet<T>(
    key: string,
    fetcher: () => Promise<T>,
    ttl: number
  ): Promise<T> {
    // Try cache first
    const cached = await this.get<T>(key)
    if (cached !== null) {
      console.log(`Cache HIT: ${key}`)
      return cached
    }

    console.log(`Cache MISS: ${key}`)
    
    // Fetch from database
    const data = await fetcher()
    
    // Cache the result
    await this.set(key, data, ttl)
    
    return data
  }

  /**
   * Invalidate user-related caches
   */
  static async invalidateUserCache(userId: string): Promise<void> {
    try {
      await Promise.all([
        this.del(CacheKeys.userProfile(userId)),
        this.del(CacheKeys.userCareers(userId)),
        this.del(CacheKeys.userEducation(userId)),
        this.del(CacheKeys.userTraits(userId)),
      ])
      console.log(`Invalidated cache for user: ${userId}`)
    } catch (error) {
      console.error('Cache invalidation error:', error)
    }
  }
}
