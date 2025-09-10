import { createClient } from '@/lib/supabase/middleware'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(req: NextRequest) {
  const { supabase, response } = createClient(req)

  const {
    data: { session },
  } = await supabase.auth.getSession()

  // Auth required routes
  const authRequiredPaths = [
    '/dashboard',
    '/profile',
    '/goals',
    '/collaborations',
    '/organization',
  ]

  // Admin required routes
  const adminRequiredPaths = [
    '/admin',
  ]

  const { pathname } = req.nextUrl

  // Check if route requires authentication
  const requiresAuth = authRequiredPaths.some(path => 
    pathname.startsWith(path)
  )

  // Check if route requires admin access
  const requiresAdmin = adminRequiredPaths.some(path => 
    pathname.startsWith(path)
  )

  // Redirect to login if auth required but no session
  if (requiresAuth && !session) {
    const redirectUrl = req.nextUrl.clone()
    redirectUrl.pathname = '/auth/login'
    redirectUrl.searchParams.set('redirectTo', pathname)
    return NextResponse.redirect(redirectUrl)
  }

  // Check admin access
  if (requiresAdmin && session) {
    // Fetch user profile to check admin role
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', session.user.id)
      .single()

    if (!profile || profile.role !== 'admin') {
      const redirectUrl = req.nextUrl.clone()
      redirectUrl.pathname = '/dashboard'
      return NextResponse.redirect(redirectUrl)
    }
  }

  // Redirect authenticated users away from auth pages
  if (session && pathname.startsWith('/auth/')) {
    const redirectUrl = req.nextUrl.clone()
    redirectUrl.pathname = '/dashboard'
    return NextResponse.redirect(redirectUrl)
  }

  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!api|_next/static|_next/image|favicon.ico|public/).*)',
  ],
}
