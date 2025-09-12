import { NextRequest } from 'next/server'
import { authenticateSimple, ErrorResponses } from '@/lib/auth/server'
import { prisma } from '@/lib/prisma'
import { careerExperienceSchema } from '@/features/profiles/validations/profile-schemas'
import { CacheManager, CacheKeys } from '@/lib/redis/client'

// Update career experience - OPTIMIZED FOR SPEED
export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    console.log('=== UPDATE CAREER API START ===')
    
    // Fast authentication
    const auth = await authenticateSimple(request)
    if (!auth.success) {
      return auth.response!
    }

    const { id: careerId } = await params

    // Parse and validate data
    const body = await request.json()
    const validatedData = careerExperienceSchema.parse(body)

    // Verify ownership and update
    const career = await prisma.career.updateMany({
      where: { 
        id: careerId,
        user_id: auth.userId! // Ensures user can only update their own records
      },
      data: {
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

    if (career.count === 0) {
      return ErrorResponses.notFound('Career experience not found')
    }

    // Invalidate cache after successful update
    await CacheManager.del(CacheKeys.userCareers(auth.userId!))

    return ErrorResponses.success({
      message: 'Career experience updated successfully'
    })

  } catch (error) {
    console.error('Update career error:', error)
    return ErrorResponses.internalError('Failed to update career experience')
  }
}

// Delete career experience - OPTIMIZED FOR SPEED
export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    console.log('=== DELETE CAREER API START ===')
    
    // Fast authentication
    const auth = await authenticateSimple(request)
    if (!auth.success) {
      return auth.response!
    }

    const { id: careerId } = await params

    // Verify ownership and delete
    const result = await prisma.career.deleteMany({
      where: { 
        id: careerId,
        user_id: auth.userId! // Ensures user can only delete their own records
      }
    })

    if (result.count === 0) {
      return ErrorResponses.notFound('Career experience not found')
    }

    // Invalidate cache after successful deletion
    await CacheManager.del(CacheKeys.userCareers(auth.userId!))

    return ErrorResponses.success({
      message: 'Career experience deleted successfully'
    })

  } catch (error) {
    console.error('Delete career error:', error)
    return ErrorResponses.internalError('Failed to delete career experience')
  }
}
