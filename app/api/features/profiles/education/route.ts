import { NextRequest } from 'next/server'
import { authenticateSimple, ErrorResponses } from '@/lib/auth/server'
import { prisma } from '@/lib/prisma'
import { educationSchema } from '@/features/profiles/validations/profile-schemas'
import { SimpleCache } from '@/lib/redis/simple'

export async function POST(request: NextRequest) {
  try {
    console.log('=== CREATE EDUCATION API START ===')
    
    // Fast authentication
    const auth = await authenticateSimple(request)
    if (!auth.success) {
      return auth.response!
    }

    const body = await request.json()
    const validatedData = educationSchema.parse(body)
    
    console.log('Education data validated:', validatedData)

    // Create education entry
    const education = await prisma.education.create({
      data: {
        user_id: auth.userId!,
        qualification: validatedData.qualification,
        school_university: validatedData.school_university,
        country: validatedData.country,
        city: validatedData.city,
        start_month: validatedData.start_month,
        start_year: validatedData.start_year,
        end_month: validatedData.end_month || null,
        end_year: validatedData.end_year || null,
        is_current: validatedData.is_current,
      },
    })

    console.log('Education created successfully:', education)
    
    // Invalidate education cache
    await SimpleCache.del(`education:${auth.userId!}`)

    return ErrorResponses.created({
      message: 'Education added successfully',
      education,
    })

  } catch (error) {
    console.error('Add education error:', error)
    
    if (error instanceof Error && error.name === 'ZodError') {
      return ErrorResponses.badRequest('Invalid form data')
    }

    return ErrorResponses.internalError('Failed to create education')
  }
}

// Get user's education - REDIS CACHED FOR SPEED
export async function GET(request: NextRequest) {
  try {
    console.log('=== GET EDUCATION API START ===')
    
    // Fast authentication
    const auth = await authenticateSimple(request)
    if (!auth.success) {
      return auth.response!
    }
    
    console.log('🔐 Authentication successful for user:', auth.userId)

    // Try Redis cache first, fallback to database
    const cacheKey = `education:${auth.userId!}`
    console.log('🔍 Trying Redis cache for key:', cacheKey)
    let education = await SimpleCache.get(cacheKey)
    
    if (!education) {
      // Cache miss - fetch from database
      console.log('📊 Fetching education from database...')
      education = await prisma.education.findMany({
        where: { user_id: auth.userId! },
        orderBy: [
          { is_current: 'desc' }, // Current education first
          { end_year: 'desc' },   // Then by end year (most recent first)
          { end_month: 'desc' },  // Then by end month
          { start_year: 'desc' }, // Then by start year
          { start_month: 'desc' } // Finally by start month
        ]
      })
      
      // Cache for 15 minutes (900 seconds)
      await SimpleCache.set(cacheKey, education, 900)
    }

    return ErrorResponses.success({ education })

  } catch (error) {
    console.error('Get education error:', error)
    return ErrorResponses.internalError('Failed to fetch education')
  }
}
