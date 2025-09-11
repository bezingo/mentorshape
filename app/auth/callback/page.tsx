'use client'

import { useEffect, useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Brain } from 'lucide-react'

function CallbackContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')
  const [message, setMessage] = useState('')

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        const supabase = createClient()
        const { data, error } = await supabase.auth.getSession()

        if (error) {
          console.error('Auth callback error:', error)
          setStatus('error')
          setMessage(error.message)
          return
        }

        if (data.session) {
          // Get user type from URL params (set during OAuth flow)
          const userType = searchParams.get('user_type')
          
          // Check if user profile exists and get organization admin status
          const { data: profile } = await supabase
            .from('profiles')
            .select(`
              *,
              organization_users(role, organizations(name))
            `)
            .eq('id', data.session.user.id)
            .single()

          let currentProfile = profile

          if (!profile) {
            // Create profile with user type
            const profileData = {
              id: data.session.user.id,
              full_name: data.session.user.user_metadata.full_name || 
                        data.session.user.user_metadata.name ||
                        `${data.session.user.user_metadata.first_name || ''} ${data.session.user.user_metadata.last_name || ''}`.trim(),
              avatar_url: data.session.user.user_metadata.avatar_url || 
                         data.session.user.user_metadata.picture,
              user_type: userType as 'mentor' | 'mentee' | 'both' | null,
              role: 'user' as const,
              linkedin_url: data.session.user.user_metadata.provider === 'linkedin' 
                ? data.session.user.user_metadata.profile_url 
                : null,
            }

            const { data: newProfile, error: profileError } = await supabase
              .from('profiles')
              .insert([profileData])
              .select()
              .single()

            if (profileError) {
              console.error('Profile creation error:', profileError)
              // Continue anyway, profile might be created by trigger
            } else {
              currentProfile = newProfile
            }
          }

          setStatus('success')
          setMessage('Successfully signed in! Redirecting...')
          
          // Redirect based on user role/type - use currentProfile which is up to date
          setTimeout(() => {
            console.log('Redirecting user with profile:', currentProfile)
            
            // Check if user is platform admin
            if (currentProfile?.role === 'admin') {
              console.log('Platform admin detected, redirecting to admin dashboard')
              router.push('/admin/dashboard')
            } 
            // Check if user is organization admin
            else if (currentProfile?.organization_users?.some((ou: { role: string }) => ou.role === 'admin')) {
              console.log('Organization admin detected, redirecting to org dashboard')
              router.push('/organization/dashboard')
            } 
            // Regular user
            else {
              console.log('Regular user detected, redirecting to user dashboard')
              router.push('/dashboard')
            }
          }, 2000)
        } else {
          setStatus('error')
          setMessage('No session found')
        }
      } catch (error) {
        console.error('Callback handling error:', error)
        setStatus('error')
        setMessage('An unexpected error occurred')
      }
    }

    handleAuthCallback()
  }, [router, searchParams])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 text-center space-y-6">
        <div className="inline-flex items-center gap-2 mb-4">
          <div className="p-2 bg-blue-600 rounded-lg">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <span className="text-2xl font-bold text-gray-900">Mentorshape</span>
        </div>

        {status === 'loading' && (
          <>
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <h1 className="text-xl font-semibold text-gray-900">
              Completing sign in...
            </h1>
            <p className="text-gray-600">
              Please wait while we set up your account.
            </p>
          </>
        )}

        {status === 'success' && (
          <>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-xl font-semibold text-gray-900">
              Welcome to Mentorshape!
            </h1>
            <p className="text-gray-600">{message}</p>
          </>
        )}

        {status === 'error' && (
          <>
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto">
              <svg className="h-6 w-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h1 className="text-xl font-semibold text-gray-900">
              Sign in failed
            </h1>
            <p className="text-gray-600">{message}</p>
            <button
              onClick={() => router.push('/auth/login')}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors"
            >
              Try again
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default function AuthCallbackPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">Mentorshape</span>
          </div>
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <h1 className="text-xl font-semibold text-gray-900">Loading...</h1>
        </div>
      </div>
    }>
      <CallbackContent />
    </Suspense>
  )
}
