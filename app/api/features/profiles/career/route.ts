import { NextRequest } from 'next/server'
import { authenticateSimple, ErrorResponses } from '@/lib/auth/server'
import { prisma } from '@/lib/prisma'
import { careerExperienceSchema } from '@/features/profiles/validations/profile-schemas'
import { SimpleCache } from '@/lib/redis/simple'

// Create career experience - OPTIMIZED FOR SPEED
export async function POST(request: NextRequest) {
  try {
    console.log('=== OPTIMIZED CAREER API START ===')
    
    // Fast authentication - no database lookup
    console.log('1. Starting authentication...')
    const auth = await authenticateSimple(request)
    console.log('2. Auth result:', { success: auth.success, userId: auth.userId })
    
    if (!auth.success) {
      console.log('3. Auth failed, returning error response')
      return auth.response!
    }

    // Parse and validate data
    console.log('4. Parsing request body...')
    const body = await request.json()
    console.log('5. Body parsed:', body)
    
    console.log('6. Validating data...')
    const validatedData = careerExperienceSchema.parse(body)
    console.log('7. Data validated:', validatedData)

    // Direct database insert - single query
    console.log('8. Creating career record...')
    const career = await prisma.career.create({
      data: {
        user_id: auth.userId!,
        job_title: validatedData.job_title,
        company_name: validatedData.company_name,
        country: validatedData.country,
        city: validatedData.city,
        start_month: validatedData.start_month,
        start_year: validatedData.start_year,
        end_month: validatedData.end_month || null,
        end_year: validatedData.end_year || null,
        is_current: validatedData.is_current,
      },
    })
    console.log('9. Career created successfully:', career)

    console.log('10. Invalidating cache and returning success response...')
    
    // Invalidate user's career cache so next request gets fresh data
    await SimpleCache.del(`careers:${auth.userId!}`)
    
    return ErrorResponses.created({
      message: 'Career experience added successfully',
      career,
    })

  } catch (error) {
    console.error('Create career error:', error)
    
    if (error instanceof Error && error.name === 'ZodError') {
      return ErrorResponses.badRequest('Invalid form data')
    }

    return ErrorResponses.internalError('Failed to create career experience')
  }
}

// Get user's career experiences - REDIS CACHED FOR SPEED
export async function GET(request: NextRequest) {
  try {
    console.log('=== GET CAREERS API START ===')
    
    // Fast authentication - no database lookup
    const auth = await authenticateSimple(request)
    if (!auth.success) {
      return auth.response!
    }
    
    console.log('🔐 Authentication successful for user:', auth.userId)

    // Try Redis cache first, fallback to database
    const cacheKey = `careers:${auth.userId!}`
    console.log('🔍 Trying Redis cache for key:', cacheKey)
    let careers = await SimpleCache.get(cacheKey)
    
    if (!careers) {
      // Cache miss - fetch from database
      console.log('📊 Fetching careers from database...')
      careers = await prisma.career.findMany({
        where: { user_id: auth.userId! },
        orderBy: [
          { is_current: 'desc' }, // Current positions first
          { end_year: 'desc' },   // Then by end year (most recent first)
          { end_month: 'desc' },  // Then by end month
          { start_year: 'desc' }, // Then by start year
          { start_month: 'desc' } // Finally by start month
        ]
      })
      
      // Cache for 15 minutes (900 seconds)
      await SimpleCache.set(cacheKey, careers, 900)
    }

    return ErrorResponses.success({ careers })

  } catch (error) {
    console.error('Get careers error:', error)
    return ErrorResponses.internalError('Failed to fetch career experiences')
  }
}

