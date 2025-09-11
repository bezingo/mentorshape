'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Brain, Shield, Key, AlertTriangle, Mail } from 'lucide-react'
import { 
  adminLoginSchema, 
  type AdminLoginFormData 
} from '@/features/admin/validations/admin-schemas'
import { createClient } from '@/lib/supabase/client'

export default function AdminLoginPage() {
  const [authMethod, setAuthMethod] = useState<'magic-link' | 'token'>('magic-link')
  const [showWarning, setShowWarning] = useState(true)
  const [magicLinkSent, setMagicLinkSent] = useState(false)
  const [magicLinkToken, setMagicLinkToken] = useState('')
  const [sentToEmail, setSentToEmail] = useState('')
  const [notification, setNotification] = useState<{type: 'success' | 'error' | 'info', message: string} | null>(null)
  const [isVerifyingToken, setIsVerifyingToken] = useState(false)
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AdminLoginFormData>({
    resolver: zodResolver(adminLoginSchema),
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

  const onSubmit = async (data: AdminLoginFormData) => {
    console.log('Form submitted with data:', data)
    console.log('Auth method:', authMethod)
    
    try {
      if (authMethod === 'magic-link') {
        console.log('Attempting to send magic link to:', data.email)
        
        // Handle magic link authentication using client-side Supabase (like regular auth)
        const supabase = createClient()
        console.log('Supabase client created, URL:', process.env.NEXT_PUBLIC_SUPABASE_URL)
        
        // Test basic connection first
        console.log('Testing Supabase connection...')
        try {
          const { data: session } = await supabase.auth.getSession()
          console.log('Current session:', session)
        } catch (testError) {
          console.error('Supabase connection test failed:', testError)
        }
        
        console.log('Sending magic link...')
        const { error } = await supabase.auth.signInWithOtp({
          email: data.email,
          options: {
            emailRedirectTo: `${window.location.origin}/admin/dashboard`,
          },
        })

        console.log('Magic link result:', { error: error?.message || 'success' })

        if (error) {
          console.error('Magic link error:', error)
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

      // Handle token authentication
      const response = await fetch('/api/features/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        let errorMessage = 'Authentication failed'
        try {
          const errorData = await response.json()
          errorMessage = errorData.error || errorMessage
        } catch (parseError) {
          console.error('Failed to parse error response:', parseError)
          errorMessage = `HTTP ${response.status}: ${response.statusText}`
        }
        throw new Error(errorMessage)
      }

      const { requiresTwoFactor } = await response.json()

      if (requiresTwoFactor) {
        // Handle 2FA flow
        console.log('2FA required')
        // TODO: Implement 2FA flow
      } else {
        // Store admin session in localStorage temporarily
        const adminSession = await response.json()
        localStorage.setItem('admin_session', JSON.stringify(adminSession))
        
        // Redirect to admin dashboard
        window.location.href = '/admin/dashboard'
      }

    } catch (error) {
      console.error('Admin login error:', error)
      setNotification({
        type: 'error',
        message: error instanceof Error ? error.message : 'Authentication failed'
      })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg border-2 border-red-200 p-8 space-y-6">
        {/* Security Warning */}
        {showWarning && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-red-800">Restricted Access</h3>
                <p className="text-xs text-red-700 mt-1">
                  This is a secure admin portal. Unauthorized access attempts are logged and monitored.
                </p>
                <button
                  onClick={() => setShowWarning(false)}
                  className="text-xs text-red-600 hover:text-red-700 mt-2"
                >
                  I understand
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="p-2 bg-red-600 rounded-lg">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">Mentorshape</span>
          </div>
          
          <div className="mb-4">
            <Shield className="h-12 w-12 text-red-600 mx-auto mb-4" />
          </div>
          
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Admin Portal Access
          </h1>
          <p className="text-gray-600">
            Platform administration and system management
          </p>
        </div>

        {/* Auth Method Selection */}
        <div className="flex rounded-lg bg-gray-100 p-1">
          <button
            onClick={() => setAuthMethod('magic-link')}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              authMethod === 'magic-link'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Mail className="h-4 w-4 inline mr-2" />
            Magic Link
          </button>
          <button
            onClick={() => setAuthMethod('token')}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              authMethod === 'token'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Key className="h-4 w-4 inline mr-2" />
            Admin Token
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

        {/* Login Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Admin Email Address *
            </label>
            <input
              {...register('email')}
              type="email"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              placeholder="admin@mentorshape.com"
            />
            {errors.email && (
              <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          {authMethod === 'magic-link' && !magicLinkSent && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-blue-800">Magic Link Authentication</h3>
                  <p className="text-xs text-blue-700 mt-1">
                      We&apos;ll send a secure login link to your admin email address.
                  </p>
                </div>
              </div>
            </div>
          )}

          {authMethod === 'magic-link' && magicLinkSent && (
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Or Enter Magic Link Token
                </label>
                <input
                  type="text"
                  value={magicLinkToken}
                  onChange={(e) => setMagicLinkToken(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent font-mono"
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
                          message: `Token verification failed: ${error instanceof Error ? error.message : 'Unknown error'}`
                        })
                        } else {
                          setNotification({
                            type: 'success',
                            message: 'Token verified successfully! Redirecting to admin dashboard...'
                          })
                          setTimeout(() => {
                            window.location.href = '/admin/dashboard'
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
                  className="w-full mt-2 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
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

          {authMethod === 'token' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Admin Token *
              </label>
              <input
                {...register('adminToken')}
                type="password"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent font-mono"
                placeholder="Enter admin access token"
              />
              {errors.adminToken && (
                <p className="text-red-600 text-sm mt-1">{errors.adminToken.message}</p>
              )}
              <p className="text-xs text-gray-500 mt-1">
                Admin tokens are provided by the system administrator
              </p>
            </div>
          )}

          {!magicLinkSent && (
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
            >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                Authenticating...
              </>
            ) : authMethod === 'magic-link' ? (
              <>
                <Mail className="h-5 w-5" />
                Send Magic Link
              </>
            ) : (
              <>
                <Shield className="h-5 w-5" />
                Access Admin Portal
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
                }}
                className="text-sm text-red-600 hover:text-red-700"
              >
                Send to different email
              </button>
            </div>
          )}
        </form>

        {/* Security Notice */}
        <div className="bg-gray-50 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-gray-900 mb-2">Security Notice</h3>
          <ul className="text-xs text-gray-600 space-y-1">
            <li>• All admin access is logged and monitored</li>
            <li>• Failed attempts trigger security alerts</li>
            <li>• Sessions expire after 30 minutes of inactivity</li>
            <li>• IP addresses are tracked and verified</li>
          </ul>
        </div>

        {/* Emergency Contact */}
        <div className="text-center">
          <p className="text-xs text-gray-500">
            Lost access? Contact{' '}
            <a href="mailto:security@mentorshape.com" className="text-red-600 hover:text-red-700">
              security@mentorshape.com
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
