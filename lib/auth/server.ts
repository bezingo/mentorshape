import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { prisma } from '@/lib/prisma'
import type { User } from '@supabase/supabase-js'

export interface AuthenticatedUser {
  id: string
  email: string
  supabaseUser: User
  profile?: {
    id: string
    role: 'user' | 'admin'
    user_type: 'mentor' | 'mentee' | 'both'
    full_name: string | null
    organization_users?: Array<{
      role: string
      organizations: {
        id: string
        name: string
      }
    }>
  }
}

export interface AuthResult {
  success: boolean
  user?: AuthenticatedUser
  error?: string
  response?: NextResponse
}

/**
 * Lightweight authentication for simple CRUD operations
 * Only validates session without database lookup
 */
export async function authenticateSimple(request?: NextRequest): Promise<{ success: boolean; userId?: string; error?: string; response?: NextResponse }> {
  try {
    const supabase = await createClient()
    const { data: { session }, error: sessionError } = await supabase.auth.getSession()

    if (sessionError || !session?.user) {
      return {
        success: false,
        error: 'Authentication required',
        response: NextResponse.json(
          { error: 'Authentication required' },
          { status: 401 }
        )
      }
    }

    return {
      success: true,
      userId: session.user.id
    }
  } catch (error) {
    console.error('Simple auth error:', error)
    return {
      success: false,
      error: 'Authentication error',
      response: NextResponse.json(
        { error: 'Internal server error' },
        { status: 500 }
      )
    }
  }
}

/**
 * Standard authentication middleware for API routes
 * Returns authenticated user or error response
 */
export async function authenticateRequest(request?: NextRequest): Promise<AuthResult> {
  try {
    const supabase = await createClient()
    
    // Use getSession() for better performance in API routes
    // This is secure in server context and avoids unnecessary network calls
    const { data: { session }, error: sessionError } = await supabase.auth.getSession()

    if (sessionError) {
      console.error('Session error:', sessionError)
      return {
        success: false,
        error: 'Session error',
        response: NextResponse.json(
          { error: 'Authentication error' },
          { status: 401 }
        )
      }
    }

    if (!session?.user) {
      return {
        success: false,
        error: 'No session',
        response: NextResponse.json(
          { error: 'Authentication required' },
          { status: 401 }
        )
      }
    }

    // Get minimal user profile for performance
    // Only fetch organization data if needed for role checks
    const profile = await prisma.profiles.findUnique({
      where: { id: session.user.id },
      select: {
        id: true,
        role: true,
        user_type: true,
        full_name: true,
        // Only include organization data if we need role checking
        organization_users: {
          select: {
            role: true,
            organizations: {
              select: {
                id: true,
                name: true
              }
            }
          }
        }
      }
    })

    const authenticatedUser: AuthenticatedUser = {
      id: session.user.id,
      email: session.user.email!,
      supabaseUser: session.user,
      profile: profile ? {
        id: profile.id,
        role: profile.role as 'user' | 'admin',
        user_type: profile.user_type as 'mentor' | 'mentee' | 'both',
        full_name: profile.full_name,
        organization_users: profile.organization_users
      } : undefined
    }

    return {
      success: true,
      user: authenticatedUser
    }

  } catch (error) {
    console.error('Authentication error:', error)
    return {
      success: false,
      error: 'Internal authentication error',
      response: NextResponse.json(
        { error: 'Internal server error' },
        { status: 500 }
      )
    }
  }
}

/**
 * Require specific user role
 */
export async function requireRole(
  role: 'user' | 'admin' | 'org_admin',
  _request?: NextRequest
): Promise<AuthResult> {
  const authResult = await authenticateRequest(_request)
  
  if (!authResult.success) {
    return authResult
  }

  const user = authResult.user!

  switch (role) {
    case 'admin':
      if (user.profile?.role !== 'admin') {
        return {
          success: false,
          error: 'Admin access required',
          response: NextResponse.json(
            { error: 'Admin access required' },
            { status: 403 }
          )
        }
      }
      break

    case 'org_admin':
      const isOrgAdmin = user.profile?.organization_users?.some(ou => ou.role === 'admin')
      if (!isOrgAdmin) {
        return {
          success: false,
          error: 'Organization admin access required',
          response: NextResponse.json(
            { error: 'Organization admin access required' },
            { status: 403 }
          )
        }
      }
      break

    case 'user':
      // Any authenticated user is valid
      break
  }

  return authResult
}

/**
 * Standard error responses
 */
export const ErrorResponses = {
  unauthorized: () => NextResponse.json(
    { error: 'Authentication required' },
    { status: 401 }
  ),
  
  forbidden: (message = 'Access denied') => NextResponse.json(
    { error: message },
    { status: 403 }
  ),
  
  badRequest: (message = 'Invalid request') => NextResponse.json(
    { error: message },
    { status: 400 }
  ),
  
  notFound: (message = 'Resource not found') => NextResponse.json(
    { error: message },
    { status: 404 }
  ),
  
  internalError: (message = 'Internal server error') => NextResponse.json(
    { error: message },
    { status: 500 }
  ),
  
  success: (data: unknown, status = 200) => NextResponse.json(data, { status }),
  
  created: (data: unknown) => NextResponse.json(data, { status: 201 })
}
