'use client'

import Link from 'next/link'
import { Brain } from 'lucide-react'
import { OAuthButtons } from '@/features/auth/components/desktop/oauth-buttons'
import { useAuth } from '@/providers/auth-provider'

export default function LoginPage() {
  const { loading, error } = useAuth()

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
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome back
          </h1>
          <p className="text-gray-600">
            Sign in to continue your mentorship journey
          </p>
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        )}

        {/* Social Login Only */}
        <OAuthButtons userType="mentee" />

        {/* Info Message */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="text-center">
            <h3 className="text-sm font-semibold text-blue-800 mb-1">Quick & Secure Sign In</h3>
            <p className="text-xs text-blue-700">
              Sign in with your Google or LinkedIn account for instant access. No passwords to remember!
            </p>
          </div>
        </div>

        {/* Links */}
        <div className="space-y-4 text-center">
          <div>
            <p className="text-gray-600">
              Don&apos;t have an account?{' '}
              <Link href="/auth/signup" className="text-blue-600 hover:text-blue-700 font-medium">
                Sign up
              </Link>
            </p>
          </div>
          <div className="pt-4 border-t border-gray-200">
            <p className="text-gray-600 text-sm">
              Organization account?{' '}
              <Link href="/auth/organization/login" className="text-blue-600 hover:text-blue-700 font-medium">
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
