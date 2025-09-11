import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createSupabaseAdminClient } from '@/features/auth/lib/supabase'
import { prisma } from '@/lib/prisma'
import { adminLoginSchema } from '@/features/admin/validations/admin-schemas'
import { headers } from 'next/headers'

// Admin tokens (in production, these should be in a secure database)
const ADMIN_TOKENS = new Set([
  process.env.ADMIN_MASTER_TOKEN,
  process.env.ADMIN_BACKUP_TOKEN,
].filter(Boolean))

export async function POST(request: NextRequest) {
  try {
    // Get client IP and user agent for security logging
    const headersList = await headers()
    const clientIP = headersList.get('x-forwarded-for') || 
                    headersList.get('x-real-ip') || 
                    'unknown'
    const userAgent = headersList.get('user-agent') || 'unknown'

    const body = await request.json()
    const { email, password, adminToken } = adminLoginSchema.parse(body)

    // Security check: Log all admin login attempts
    console.log(`Admin login attempt: ${email} from ${clientIP} (${userAgent})`)

    // Method 1: Admin Token Authentication
    if (adminToken) {
      if (!ADMIN_TOKENS.has(adminToken)) {
        console.warn(`Invalid admin token attempt: ${email} from ${clientIP}`)
        return NextResponse.json(
          { error: 'Invalid admin token' },
          { status: 401 }
        )
      }

      // Verify email exists in admin profiles
      const adminProfile = await prisma.profiles.findFirst({
        where: {
          users: { email },
          role: 'admin'
        }
      })

      if (!adminProfile) {
        console.warn(`Admin token used with non-admin email: ${email} from ${clientIP}`)
        return NextResponse.json(
          { error: 'Admin access denied' },
          { status: 403 }
        )
      }

      // Create admin session
      const session = {
        id: adminProfile.id,
        email,
        role: 'admin' as const,
        permissions: [], // TODO: Load from database
        lastLogin: new Date().toISOString(),
        ipAddress: clientIP,
        userAgent,
      }

      console.log(`Admin token login successful: ${email} from ${clientIP}`)
      
      return NextResponse.json({
        user: session,
        requiresTwoFactor: false, // Token auth bypasses 2FA
        message: 'Admin authentication successful',
      })
    }

    // Method 2: Password Authentication with Database Verification
    if (password) {
      console.log(`Attempting admin auth for: ${email}`)
      
      // Verify credentials directly in database since server-side signInWithPassword doesn't work reliably
      const userVerification = await prisma.$queryRaw`
        SELECT 
          id,
          email,
          encrypted_password,
          email_confirmed_at IS NOT NULL as email_confirmed,
          crypt(${password}, encrypted_password) = encrypted_password as password_matches
        FROM auth.users 
        WHERE email = ${email}
      `
      
      const user = Array.isArray(userVerification) ? userVerification[0] : null
      
      console.log('Database auth verification:', { 
        found: !!user, 
        email_confirmed: user?.email_confirmed,
        password_matches: user?.password_matches 
      })

      if (!user || !user.password_matches || !user.email_confirmed) {
        console.warn(`Admin password verification failed: ${email} from ${clientIP}`)
        return NextResponse.json(
          { error: 'Invalid credentials' },
          { status: 401 }
        )
      }

      // Verify admin role
      console.log(`Looking up profile for user ID: ${user.id}`)
      const adminProfile = await prisma.profiles.findUnique({
        where: { id: user.id },
      })

      console.log('Profile lookup result:', { 
        found: !!adminProfile, 
        role: adminProfile?.role,
        userId: adminProfile?.id 
      })

      if (!adminProfile || adminProfile.role !== 'admin') {
        console.warn(`Non-admin attempted admin login: ${email} from ${clientIP}`)
        return NextResponse.json(
          { error: 'Admin access denied' },
          { status: 403 }
        )
      }

      console.log(`Admin password login successful: ${email} from ${clientIP}`)

      // Create a proper Supabase session for the admin user
      try {
        const supabase = await createClient()
        const { data: sessionData, error: sessionError } = await supabase.auth.signInWithPassword({
          email,
          password,
        })

        console.log('Creating Supabase session for admin:', { 
          success: !sessionError, 
          error: sessionError?.message 
        })

        // Even if session creation fails, we still allow admin access since we verified credentials
        return NextResponse.json({
          user: {
            id: adminProfile.id,
            email,
            role: 'admin',
            permissions: [], // TODO: Load from database
            lastLogin: new Date().toISOString(),
            ipAddress: clientIP,
            userAgent,
          },
          requiresTwoFactor: false,
          message: 'Admin authentication successful',
          session: sessionData?.session || null,
        })
      } catch (sessionCreationError) {
        console.warn('Failed to create Supabase session for admin, but allowing access:', sessionCreationError)
        
        return NextResponse.json({
          user: {
            id: adminProfile.id,
            email,
            role: 'admin',
            permissions: [], // TODO: Load from database
            lastLogin: new Date().toISOString(),
            ipAddress: clientIP,
            userAgent,
          },
          requiresTwoFactor: false,
          message: 'Admin authentication successful',
        })
      }
    }

    return NextResponse.json(
      { error: 'No authentication method provided' },
      { status: 400 }
    )

  } catch (error) {
    console.error('Admin login error:', error)
    
    // Security: Don't reveal internal errors to potential attackers
    return NextResponse.json(
      { error: 'Authentication failed' },
      { status: 401 }
    )
  }
}
