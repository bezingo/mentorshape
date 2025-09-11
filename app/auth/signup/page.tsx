'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { RoleSelection } from '@/features/auth/components/desktop/role-selection'
import { SimpleSignupForm } from '@/features/auth/components/desktop/simple-signup-form'

function SignupContent() {
  const searchParams = useSearchParams()
  const intent = searchParams.get('intent') // mentee, mentor, both
  const step = searchParams.get('step') || 'role-selection'

  if (step === 'role-selection' && !intent) {
    return <RoleSelection />
  }

  return <SimpleSignupForm initialIntent={intent as 'mentee' | 'mentor' | 'both' | null} />
}

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <Suspense fallback={
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading...</p>
          </div>
        }>
          <SignupContent />
        </Suspense>
      </div>
    </div>
  )
}
