import { Redis } from '@upstash/redis'

// Simple Redis client - no complex types
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
})

// Simple cache functions
export const SimpleCache = {
  async get(key: string) {
    try {
      console.log(`🔍 Checking cache for: ${key}`)
      const data = await redis.get(key)
      if (data) {
        console.log(`✅ Cache HIT: ${key}`)
        return data
      } else {
        console.log(`❌ Cache MISS: ${key}`)
        return null
      }
    } catch (error) {
      console.error('Redis get error:', error)
      return null
    }
  },

  async set(key: string, data: unknown, ttlSeconds: number) {
    try {
      console.log(`💾 Caching data for: ${key} (TTL: ${ttlSeconds}s)`)
      await redis.setex(key, ttlSeconds, JSON.stringify(data))
      console.log(`✅ Data cached: ${key}`)
      return true
    } catch (error) {
      console.error('Redis set error:', error)
      return false
    }
  },

  async del(key: string) {
    try {
      console.log(`🗑️ Deleting cache: ${key}`)
      await redis.del(key)
      console.log(`✅ Cache deleted: ${key}`)
      return true
    } catch (error) {
      console.error('Redis delete error:', error)
      return false
    }
  }
}
