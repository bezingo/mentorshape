import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { prisma } from '@/lib/prisma'
import { organizationLoginSchema } from '@/features/organizations/validations/org-schemas'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = organizationLoginSchema.parse(body)

    // Authenticate with Supabase
    const supabase = await createClient()
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password: password!,
    })

    if (authError) {
      return NextResponse.json(
        { error: authError.message },
        { status: 401 }
      )
    }

    if (!authData.user) {
      return NextResponse.json(
        { error: 'Authentication failed' },
        { status: 401 }
      )
    }

    // Check if user is an organization admin
    const profile = await prisma.profiles.findUnique({
      where: { id: authData.user.id },
      include: {
        organization_users: {
          include: {
            organizations: true
          }
        }
      }
    })

    if (!profile) {
      return NextResponse.json(
        { error: 'User profile not found' },
        { status: 404 }
      )
    }

    // Check if user has organization admin access
    const isOrgAdmin = profile.organization_users.some(ou => ou.role === 'admin')

    if (!isOrgAdmin) {
      return NextResponse.json(
        { error: 'Access denied. Organization admin access required.' },
        { status: 403 }
      )
    }

    // Get user's organizations
    const organizations = profile.organization_users.map(ou => ({
      id: ou.organizations.id,
      name: ou.organizations.name,
      role: ou.role,
      website: ou.organizations.website,
    }))

    return NextResponse.json({
      user: {
        id: profile.id,
        name: profile.full_name,
        email: authData.user.email,
        role: profile.role,
        user_type: profile.user_type,
      },
      organizations,
      session: authData.session,
    })

  } catch (error) {
    console.error('Organization login error:', error)
    
    if (error instanceof Error && error.message.includes('validation')) {
      return NextResponse.json(
        { error: 'Invalid login credentials' },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
