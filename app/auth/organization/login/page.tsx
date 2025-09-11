'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import { Brain, Building2, Mail } from 'lucide-react'
import { 
  organizationLoginSchema, 
  type OrganizationLoginFormData 
} from '@/features/organizations/validations/org-schemas'
import { OAuthButtons } from '@/features/auth/components/desktop/oauth-buttons'
import { createClient } from '@/lib/supabase/client'

export default function OrganizationLoginPage() {
  const [authMethod, setAuthMethod] = useState<'oauth' | 'magic-link'>('magic-link')
  const [magicLinkSent, setMagicLinkSent] = useState(false)
  const [magicLinkToken, setMagicLinkToken] = useState('')
  const [sentToEmail, setSentToEmail] = useState('')
  const [notification, setNotification] = useState<{type: 'success' | 'error' | 'info', message: string} | null>(null)
  const [isVerifyingToken, setIsVerifyingToken] = useState(false)
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OrganizationLoginFormData>({
    resolver: zodResolver(organizationLoginSchema),
  })

  // Auto-dismiss notifications after 5 seconds
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null)
      }, 5000)
      return () => clearTimeout(timer)
    }
  }, [notification])

  const onSubmit = async (data: OrganizationLoginFormData) => {
    console.log('Organization form submitted with data:', data)
    console.log('Auth method:', authMethod)
    
    try {
      if (authMethod === 'magic-link') {
        console.log('Attempting to send organization magic link to:', data.email)
        
        // Handle magic link authentication using client-side Supabase (like admin auth)
        const supabase = createClient()
        console.log('Supabase client created')
        
        const { error } = await supabase.auth.signInWithOtp({
          email: data.email,
          options: {
            emailRedirectTo: `${window.location.origin}/organization/dashboard`,
          },
        })

        console.log('Organization magic link result:', { error: error?.message || 'success' })

        if (error) {
          console.error('Organization magic link error:', error)
          throw new Error(error.message || 'Failed to send magic link')
        }

        setMagicLinkSent(true)
        setSentToEmail(data.email)
        setNotification({
          type: 'success',
          message: 'Magic link sent! Check your email and click the link, or enter the token below.'
        })
        return
      }
    } catch (error) {
      console.error('Organization login error:', error)
      setNotification({
        type: 'error',
        message: error instanceof Error ? error.message : 'Authentication failed'
      })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 space-y-6">
        {/* Header */}
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">Mentorshape</span>
          </Link>
          <div className="mb-4">
            <Building2 className="h-12 w-12 text-blue-600 mx-auto mb-4" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Organization Sign In
          </h1>
          <p className="text-gray-600">
            Access your organization&apos;s mentorship dashboard
          </p>
        </div>

        {/* Auth Method Selection */}
        <div className="flex rounded-lg bg-gray-100 p-1">
          <button
            onClick={() => setAuthMethod('oauth')}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              authMethod === 'oauth'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Social Login
          </button>
          <button
            onClick={() => setAuthMethod('magic-link')}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              authMethod === 'magic-link'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Magic Link
          </button>
        </div>

        {/* Notification */}
        {notification && (
          <div className={`rounded-lg p-4 ${
            notification.type === 'success' ? 'bg-green-50 border border-green-200' :
            notification.type === 'error' ? 'bg-red-50 border border-red-200' :
            'bg-blue-50 border border-blue-200'
          }`}>
            <div className="flex items-start gap-3">
              <div className={`h-5 w-5 mt-0.5 flex-shrink-0 ${
                notification.type === 'success' ? 'text-green-600' :
                notification.type === 'error' ? 'text-red-600' :
                'text-blue-600'
              }`}>
                {notification.type === 'success' && (
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )}
                {notification.type === 'error' && (
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
                {notification.type === 'info' && (
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
              </div>
              <div className="flex-1">
                <p className={`text-sm font-medium ${
                  notification.type === 'success' ? 'text-green-800' :
                  notification.type === 'error' ? 'text-red-800' :
                  'text-blue-800'
                }`}>
                  {notification.message}
                </p>
              </div>
              <button
                onClick={() => setNotification(null)}
                className={`text-sm hover:opacity-75 ${
                  notification.type === 'success' ? 'text-green-600' :
                  notification.type === 'error' ? 'text-red-600' :
                  'text-blue-600'
                }`}
              >
                ×
              </button>
            </div>
          </div>
        )}

        {/* OAuth Buttons */}
        {authMethod === 'oauth' && (
          <div className="space-y-4">
            <OAuthButtons userType="org_admin" />
            <div className="text-center text-sm text-gray-500">
              OAuth will link to your organization automatically
            </div>
          </div>
        )}

        {/* Magic Link Form */}
        {authMethod === 'magic-link' && (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Admin Email Address
              </label>
              <input
                {...register('email')}
                type="email"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="admin@yourcompany.com"
              />
            {errors.email && (
              <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          {!magicLinkSent && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-blue-800">Magic Link Authentication</h3>
                  <p className="text-xs text-blue-700 mt-1">
                      We&apos;ll send a secure login link to your organization admin email address.
                  </p>
                </div>
              </div>
            </div>
          )}

          {magicLinkSent && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Or Enter Magic Link Token
              </label>
              <input
                type="text"
                value={magicLinkToken}
                onChange={(e) => setMagicLinkToken(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono"
                placeholder="Enter 6-digit token from email"
                maxLength={6}
              />
              <button
                onClick={async () => {
                  if (magicLinkToken.length === 6) {
                    setIsVerifyingToken(true)
                    setNotification(null)
                    
                    try {
                      const supabase = createClient()
                      const { error } = await supabase.auth.verifyOtp({
                        email: sentToEmail,
                        token: magicLinkToken,
                        type: 'email'
                      })
                      
                      if (error) {
                        setNotification({
                          type: 'error',
                          message: `Token verification failed: ${error.message}`
                        })
                      } else {
                        setNotification({
                          type: 'success',
                          message: 'Token verified successfully! Redirecting to organization dashboard...'
                        })
                        setTimeout(() => {
                          window.location.href = '/organization/dashboard'
                        }, 1500)
                      }
                    } catch (error) {
                      setNotification({
                        type: 'error',
                        message: `Token verification failed: ${error instanceof Error ? error.message : 'Unknown error'}`
                      })
                    } finally {
                      setIsVerifyingToken(false)
                    }
                  } else {
                    setNotification({
                      type: 'error',
                      message: 'Please enter a 6-digit token'
                    })
                  }
                }}
                disabled={magicLinkToken.length !== 6 || isVerifyingToken}
                className="w-full mt-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
              >
                {isVerifyingToken ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Verifying...
                  </>
                ) : (
                  'Verify Token'
                )}
              </button>
            </div>
          )}

          {!magicLinkSent && (
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                <>
                  <Mail className="h-5 w-5" />
                  Send Magic Link
                </>
              )}
            </button>
          )}
          
          {magicLinkSent && (
            <div className="text-center">
              <button
                onClick={() => {
                  setMagicLinkSent(false)
                  setMagicLinkToken('')
                  setSentToEmail('')
                  setNotification(null)
                }}
                className="text-sm text-blue-600 hover:text-blue-700"
              >
                Send to different email
              </button>
            </div>
          )}
        </form>
        )}

        {/* Divider */}
        {authMethod === 'oauth' && (
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">or</span>
            </div>
          </div>
        )}

        {/* Links */}
        <div className="space-y-4 text-center text-sm">
          <div>
            <p className="text-gray-600">
              Don&apos;t have an organization account?{' '}
              <Link href="/auth/organization/signup" className="text-blue-600 hover:text-blue-700 font-medium">
                Create organization
              </Link>
            </p>
          </div>
          <div>
            <p className="text-gray-600">
              Individual user?{' '}
              <Link href="/auth/login" className="text-blue-600 hover:text-blue-700 font-medium">
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
