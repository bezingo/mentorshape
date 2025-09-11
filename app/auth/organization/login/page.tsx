'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import { Brain, Building2, Mail } from 'lucide-react'
import { 
  organizationLoginSchema, 
  type OrganizationLoginFormData 
} from '@/features/organizations/validations/org-schemas'
import { OAuthButtons } from '@/features/auth/components/desktop/oauth-buttons'

export default function OrganizationLoginPage() {
  const [authMethod, setAuthMethod] = useState<'oauth' | 'email' | 'magic-link'>('email')
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OrganizationLoginFormData>({
    resolver: zodResolver(organizationLoginSchema),
  })

  const onSubmit = async (data: OrganizationLoginFormData) => {
    try {
      console.log('Organization login data:', data)
      // TODO: Implement organization login API call
    } catch (error) {
      console.error('Organization login error:', error)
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
            onClick={() => setAuthMethod('email')}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              authMethod === 'email'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Email & Password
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

        {/* OAuth Buttons */}
        {authMethod === 'oauth' && (
          <div className="space-y-4">
            <OAuthButtons userType="org_admin" />
            <div className="text-center text-sm text-gray-500">
              OAuth will link to your organization automatically
            </div>
          </div>
        )}

        {/* Email Form */}
        {(authMethod === 'email' || authMethod === 'magic-link') && (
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

            {authMethod === 'email' && (
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  {...register('password')}
                  type="password"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter your password"
                />
                {errors.password && (
                  <p className="text-red-600 text-sm mt-1">{errors.password.message}</p>
                )}
                <div className="text-right mt-2">
                  <Link href="/auth/reset-password" className="text-sm text-blue-600 hover:text-blue-700">
                    Forgot password?
                  </Link>
                </div>
              </div>
            )}

            {authMethod === 'email' && (
              <div className="flex items-center">
                <input
                  {...register('rememberMe')}
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label className="ml-2 text-sm text-gray-600">
                  Keep me signed in
                </label>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : authMethod === 'magic-link' ? (
                <>
                  <Mail className="h-5 w-5" />
                  Send Magic Link
                </>
              ) : (
                'Sign In to Organization'
              )}
            </button>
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
