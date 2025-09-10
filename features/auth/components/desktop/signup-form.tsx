'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import { Brain, Mail, ArrowLeft } from 'lucide-react'
import { signupSchema, type SignupFormData } from '@/features/auth/validations/auth-schemas'
import { OAuthButtons } from './oauth-buttons'
import { useAuth } from '@/providers/auth-provider'

interface SignupFormProps {
  initialIntent: 'mentee' | 'mentor' | 'both' | null
}

export function SignupForm({ initialIntent }: SignupFormProps) {
  const { signUp, signInWithMagicLink, loading, error } = useAuth()
  const [authMethod, setAuthMethod] = useState<'oauth' | 'email' | 'magic-link'>('oauth')
  const [userType, setUserType] = useState<'mentee' | 'mentor' | 'both'>(initialIntent || 'mentee')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  })

  const onSubmit = async (data: SignupFormData) => {
    try {
      if (authMethod === 'magic-link') {
        await signInWithMagicLink(data.email)
        // Show success message
      } else {
        await signUp({
          email: data.email,
          password: data.password,
          fullName: data.fullName,
        })
      }
    } catch (error) {
      // Error handled by auth provider
    }
  }

  const getRoleInfo = (type: 'mentee' | 'mentor' | 'both') => {
    switch (type) {
      case 'mentee':
        return { title: 'Join as a Mentee', subtitle: 'Get guidance to achieve your goals' }
      case 'mentor':
        return { title: 'Join as a Mentor', subtitle: 'Share expertise and monetize your time' }
      case 'both':
        return { title: 'Join as Both', subtitle: 'Mentor others while getting mentorship' }
    }
  }

  const roleInfo = getRoleInfo(userType)

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 space-y-6">
      {/* Header */}
      <div className="text-center">
        <Link href="/" className="inline-flex items-center gap-2 mb-4">
          <div className="p-2 bg-blue-600 rounded-lg">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <span className="text-2xl font-bold text-gray-900">Mentorshape</span>
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {roleInfo.title}
        </h1>
        <p className="text-gray-600">{roleInfo.subtitle}</p>
      </div>

      {/* Back to role selection */}
      {!initialIntent && (
        <Link
          href="/auth/signup"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          Change selection
        </Link>
      )}

      {/* Role Selection Tabs (if not from initial intent) */}
      {!initialIntent && (
        <div className="flex rounded-lg bg-gray-100 p-1">
          {(['mentee', 'mentor', 'both'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setUserType(type)}
              className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                userType === type
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {type === 'mentee' ? 'Mentee' : type === 'mentor' ? 'Mentor' : 'Both'}
            </button>
          ))}
        </div>
      )}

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

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
          <p className="text-red-600 text-sm">{error}</p>
        </div>
      )}

      {/* OAuth Buttons */}
      {authMethod === 'oauth' && (
        <OAuthButtons userType={userType} />
      )}

      {/* Email Form */}
      {(authMethod === 'email' || authMethod === 'magic-link') && (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {authMethod === 'email' && (
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
                Full Name
              </label>
              <input
                {...register('fullName')}
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your full name"
              />
              {errors.fullName && (
                <p className="text-red-600 text-sm mt-1">{errors.fullName.message}</p>
              )}
            </div>
          )}

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              {...register('email')}
              type="email"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter your email"
            />
            {errors.email && (
              <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          {authMethod === 'email' && (
            <>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  {...register('password')}
                  type="password"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Create a strong password"
                />
                {errors.password && (
                  <p className="text-red-600 text-sm mt-1">{errors.password.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                  Confirm Password
                </label>
                <input
                  {...register('confirmPassword')}
                  type="password"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Confirm your password"
                />
                {errors.confirmPassword && (
                  <p className="text-red-600 text-sm mt-1">{errors.confirmPassword.message}</p>
                )}
              </div>

              <div className="flex items-start gap-2">
                <input
                  {...register('acceptTerms')}
                  type="checkbox"
                  className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label className="text-sm text-gray-600">
                  I agree to the{' '}
                  <Link href="/terms" className="text-blue-600 hover:text-blue-700">
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link href="/privacy" className="text-blue-600 hover:text-blue-700">
                    Privacy Policy
                  </Link>
                </label>
              </div>
              {errors.acceptTerms && (
                <p className="text-red-600 text-sm">{errors.acceptTerms.message}</p>
              )}
            </>
          )}

          <button
            type="submit"
            disabled={isSubmitting || loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
          >
            {(isSubmitting || loading) ? (
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            ) : authMethod === 'magic-link' ? (
              <>
                <Mail className="h-5 w-5" />
                Send Magic Link
              </>
            ) : (
              'Create Account'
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

      {/* Login Link */}
      <div className="text-center">
        <p className="text-gray-600">
          Already have an account?{' '}
          <Link href="/auth/login" className="text-blue-600 hover:text-blue-700 font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
