import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { prisma } from '@/lib/prisma'
import { organizationSignupSchema } from '@/features/organizations/validations/org-schemas'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = organizationSignupSchema.parse(body)

    // Create Supabase user for admin
    const supabase = await createClient()
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: validatedData.adminEmail,
      password: validatedData.adminPassword,
      options: {
        data: {
          full_name: validatedData.adminName,
          user_type: 'both', // Can be both mentor and mentee, admin role is in org_users
        },
      },
    })

    if (authError) {
      return NextResponse.json(
        { error: authError.message },
        { status: 400 }
      )
    }

    if (!authData.user) {
      return NextResponse.json(
        { error: 'Failed to create user account' },
        { status: 400 }
      )
    }

    // Create organization
    const organization = await prisma.organizations.create({
      data: {
        name: validatedData.companyName,
        website: validatedData.website || null,
        city: validatedData.city || null,
        country: validatedData.country,
        created_by: authData.user.id,
      },
    })

    // Create admin profile
    const profile = await prisma.profiles.create({
      data: {
        id: authData.user.id,
        full_name: validatedData.adminName,
        role: 'user',
        user_type: 'both', // Can be both mentor and mentee, admin role is in org_users
        is_active: true,
      },
    })

    // Create organization-user relationship
    await prisma.organization_users.create({
      data: {
        org_id: organization.id,
        user_id: authData.user.id,
        role: 'admin',
      },
    })

    // TODO: Create Stripe customer and subscription
    // This will be implemented when we add Stripe integration

    return NextResponse.json({
      message: 'Organization created successfully',
      organization: {
        id: organization.id,
        name: organization.name,
        admin: {
          id: profile.id,
          name: profile.full_name,
          email: validatedData.adminEmail,
        },
      },
      // TODO: Add Stripe subscription details
    }, { status: 201 })

  } catch (error) {
    console.error('Organization signup error:', error)
    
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
