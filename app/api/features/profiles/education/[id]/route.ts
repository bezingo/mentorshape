import { NextRequest } from 'next/server'
import { authenticateSimple, ErrorResponses } from '@/lib/auth/server'
import { prisma } from '@/lib/prisma'
import { educationSchema } from '@/features/profiles/validations/profile-schemas'
import { SimpleCache } from '@/lib/redis/simple'

// Update education - OPTIMIZED FOR SPEED
export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    console.log('=== UPDATE EDUCATION API START ===')
    
    // Fast authentication
    const auth = await authenticateSimple(request)
    if (!auth.success) {
      return auth.response!
    }

    const { id: educationId } = await params

    // Parse and validate data
    const body = await request.json()
    const validatedData = educationSchema.parse(body)

    // Verify ownership and update
    const education = await prisma.education.updateMany({
      where: { 
        id: educationId,
        user_id: auth.userId! // Ensures user can only update their own records
      },
      data: {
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

    if (education.count === 0) {
      return ErrorResponses.notFound('Education not found')
    }

    // Invalidate cache after successful update
    await SimpleCache.del(`education:${auth.userId!}`)

    return ErrorResponses.success({
      message: 'Education updated successfully'
    })

  } catch (error) {
    console.error('Update education error:', error)
    return ErrorResponses.internalError('Failed to update education')
  }
}

// Delete education - OPTIMIZED FOR SPEED
export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    console.log('=== DELETE EDUCATION API START ===')
    
    // Fast authentication
    const auth = await authenticateSimple(request)
    if (!auth.success) {
      return auth.response!
    }

    const { id: educationId } = await params

    // Verify ownership and delete
    const result = await prisma.education.deleteMany({
      where: { 
        id: educationId,
        user_id: auth.userId! // Ensures user can only delete their own records
      }
    })

    if (result.count === 0) {
      return ErrorResponses.notFound('Education not found')
    }

    // Invalidate cache after successful deletion
    await SimpleCache.del(`education:${auth.userId!}`)

    return ErrorResponses.success({
      message: 'Education deleted successfully'
    })

  } catch (error) {
    console.error('Delete education error:', error)
    return ErrorResponses.internalError('Failed to delete education')
  }
}
