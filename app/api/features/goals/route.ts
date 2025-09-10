import { NextRequest, NextResponse } from 'next/server'
import { createSupabaseServerClient } from '@/features/auth/lib/supabase'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const supabase = await createSupabaseServerClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '10')
    const offset = parseInt(searchParams.get('offset') || '0')

    const goals = await prisma.goals.findMany({
      where: {
        user_id: user.id,
      },
      include: {
        goal_smarts: true,
        goal_documents: true,
        goal_weekly_checkins: {
          orderBy: { created_at: 'desc' },
          take: 1,
        },
      },
      orderBy: { created_at: 'desc' },
      take: limit,
      skip: offset,
    })

    const totalCount = await prisma.goals.count({
      where: {
        user_id: user.id,
      },
    })

    return NextResponse.json({
      goals,
      pagination: {
        total: totalCount,
        limit,
        offset,
        hasMore: offset + limit < totalCount,
      },
    })
  } catch (error) {
    console.error('Goals fetch error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createSupabaseServerClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { title, elevator_pitch, expected_completion_date, category } = body

    const goal = await prisma.goals.create({
      data: {
        user_id: user.id,
        title,
        elevator_pitch: elevator_pitch || '',
        expected_completion_date: expected_completion_date ? new Date(expected_completion_date) : null,
        category: category || 'Personal_Development',
        progress: 0,
      },
      include: {
        goal_smarts: true,
        goal_documents: true,
      },
    })

    return NextResponse.json(goal, { status: 201 })
  } catch (error) {
    console.error('Goal creation error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
