'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Brain, ArrowLeft } from 'lucide-react'
import { OAuthButtons } from './oauth-buttons'
import { useAuth } from '@/providers/auth-provider'

interface SimpleSignupFormProps {
  initialIntent: 'mentee' | 'mentor' | 'both' | null
}

export function SimpleSignupForm({ initialIntent }: SimpleSignupFormProps) {
  const { loading, error } = useAuth()
  const [userType, setUserType] = useState<'mentee' | 'mentor' | 'both'>(initialIntent || 'mentee')

  const getRoleInfo = (type: 'mentee' | 'mentor' | 'both') => {
    switch (type) {
      case 'mentee':
        return { 
          title: 'Join as a Mentee', 
          subtitle: 'Get guidance to achieve your goals',
          description: 'Connect with experienced mentors who can guide you towards your career and personal development goals.'
        }
      case 'mentor':
        return { 
          title: 'Join as a Mentor', 
          subtitle: 'Share your expertise and earn',
          description: 'Help others grow while building your reputation and earning income from your expertise.'
        }
      case 'both':
        return { 
          title: 'Join as Both', 
          subtitle: 'Mentor and be mentored',
          description: 'Experience the full potential of mentorship by both giving and receiving guidance.'
        }
    }
  }

  const roleInfo = getRoleInfo(userType)

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 space-y-6">
      {/* Back to role selection */}
      {initialIntent && (
        <div className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors">
          <Link href="/auth/signup" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm">Back to role selection</span>
          </Link>
        </div>
      )}

      {/* Header */}
      <div className="text-center">
        <Link href="/" className="inline-flex items-center gap-2 mb-6">
          <div className="p-2 bg-blue-600 rounded-lg">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <span className="text-2xl font-bold text-gray-900">Mentorshape</span>
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {roleInfo.title}
        </h1>
        <p className="text-gray-600 mb-4">
          {roleInfo.subtitle}
        </p>
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-700">
            {roleInfo.description}
          </p>
        </div>
      </div>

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

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
          <p className="text-red-600 text-sm">{error}</p>
        </div>
      )}

      {/* Social Sign-up Only */}
      <OAuthButtons userType={userType} />

      {/* Info Message */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="text-center">
          <h3 className="text-sm font-semibold text-blue-800 mb-1">Quick & Secure Sign Up</h3>
          <p className="text-xs text-blue-700">
            Create your account instantly with Google or LinkedIn. Your profile information will be automatically imported.
          </p>
        </div>
      </div>

      {/* Login Link */}
      <div className="text-center">
        <p className="text-gray-600">
          Already have an account?{' '}
          <Link href="/auth/login" className="text-blue-600 hover:text-blue-700 font-medium">
            Sign in
          </Link>
        </p>
      </div>

      {/* Organization Link */}
      <div className="text-center pt-4 border-t border-gray-200">
        <p className="text-gray-600 text-sm">
          Looking for organization account?{' '}
          <Link href="/auth/organization/signup" className="text-blue-600 hover:text-blue-700 font-medium">
            Create organization
          </Link>
        </p>
      </div>
    </div>
  )
}
