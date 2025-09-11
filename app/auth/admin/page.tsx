'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Brain, Shield, Lock, Key, AlertTriangle, Mail } from 'lucide-react'
import { 
  adminLoginSchema, 
  type AdminLoginFormData 
} from '@/features/admin/validations/admin-schemas'
import { createClient } from '@/lib/supabase/client'

export default function AdminLoginPage() {
  const [authMethod, setAuthMethod] = useState<'magic-link' | 'token'>('magic-link')
  const [showWarning, setShowWarning] = useState(true)
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AdminLoginFormData>({
    resolver: zodResolver(adminLoginSchema),
  })

  const onSubmit = async (data: AdminLoginFormData) => {
    console.log('Form submitted with data:', data)
    console.log('Auth method:', authMethod)
    
    try {
      if (authMethod === 'magic-link') {
        console.log('Attempting to send magic link to:', data.email)
        
        // Handle magic link authentication using client-side Supabase (like regular auth)
        const supabase = createClient()
        console.log('Supabase client created')
        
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

        alert('Magic link sent! Check your email and click the link to access the admin portal.')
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
      // You can add user-friendly error display here
      alert(`Login failed: ${error.message}`)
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

          {authMethod === 'magic-link' && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-blue-800">Magic Link Authentication</h3>
                  <p className="text-xs text-blue-700 mt-1">
                    We'll send a secure login link to your admin email address.
                  </p>
                </div>
              </div>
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
