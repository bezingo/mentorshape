import { NextRequest, NextResponse } from 'next/server'
import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { prisma } from '@/lib/prisma'
import { careerExperienceSchema } from '@/features/profiles/validations/profile-schemas'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = careerExperienceSchema.parse(body)

    console.log('Career API received data:', validatedData)

    // Create Supabase client with proper cookie handling
    const cookieStore = await cookies()
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll()
          },
          setAll(cookiesToSet) {
            try {
              cookiesToSet.forEach(({ name, value, options }) =>
                cookieStore.set(name, value, options)
              )
            } catch {
              // The `setAll` method was called from a Server Component.
              // This can be ignored if you have middleware refreshing
              // user sessions.
            }
          },
        },
      }
    )

    // Get the authenticated user
    const { data: { session }, error: sessionError } = await supabase.auth.getSession()

    console.log('Session check:', { 
      hasSession: !!session, 
      hasUser: !!session?.user, 
      userId: session?.user?.id,
      error: sessionError?.message 
    })

    if (sessionError || !session?.user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }

    // Create career experience
    console.log('Creating career with data:', {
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
    })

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

    console.log('Career created successfully:', career)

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
