'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Brain, Shield, Lock, Key, AlertTriangle } from 'lucide-react'
import { 
  adminLoginSchema, 
  type AdminLoginFormData 
} from '@/features/admin/validations/admin-schemas'

export default function AdminLoginPage() {
  const [authMethod, setAuthMethod] = useState<'password' | 'token'>('password')
  const [showWarning, setShowWarning] = useState(true)
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AdminLoginFormData>({
    resolver: zodResolver(adminLoginSchema),
  })

  const onSubmit = async (data: AdminLoginFormData) => {
    try {
      const response = await fetch('/api/features/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Authentication failed')
      }

      const { requiresTwoFactor } = await response.json()

      if (requiresTwoFactor) {
        // Handle 2FA flow
        console.log('2FA required')
        // TODO: Implement 2FA flow
      } else {
        // Redirect to admin dashboard
        window.location.href = '/admin/dashboard'
      }

    } catch (error) {
      console.error('Admin login error:', error)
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
            onClick={() => setAuthMethod('password')}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              authMethod === 'password'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Lock className="h-4 w-4 inline mr-2" />
            Password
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

          {authMethod === 'password' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Admin Password *
              </label>
              <input
                {...register('password')}
                type="password"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Enter admin password"
              />
              {errors.password && (
                <p className="text-red-600 text-sm mt-1">{errors.password.message}</p>
              )}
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
