import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { prisma } from '@/lib/prisma'
import { careerExperienceSchema } from '@/features/profiles/validations/profile-schemas'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = careerExperienceSchema.parse(body)

    // Get the authenticated user
    const supabase = await createClient()
    const { data: { session }, error: sessionError } = await supabase.auth.getSession()

    if (sessionError || !session?.user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }

    // Create career experience
    const career = await prisma.career.create({
      data: {
        user_id: session.user.id,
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

    return NextResponse.json({
      message: 'Career experience added successfully',
      career,
    }, { status: 201 })

  } catch (error) {
    console.error('Add career experience error:', error)
    
    if (error instanceof Error && error.message.includes('validation')) {
      return NextResponse.json(
        { error: 'Invalid form data' },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
