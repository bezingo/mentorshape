'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { CheckCircle, ArrowRight } from 'lucide-react'

function BillingSuccessContent() {
  const searchParams = useSearchParams()
  const [isVerifying, setIsVerifying] = useState(true)

  useEffect(() => {
    const sessionId = searchParams.get('session_id')
    
    if (sessionId) {
      // Verify the session and update organization status
      // For now, we'll just simulate verification
      setTimeout(() => {
        setIsVerifying(false)
      }, 2000)
    } else {
      setIsVerifying(false)
    }
  }, [searchParams])

  if (isVerifying) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 text-center space-y-6">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <h1 className="text-xl font-semibold text-gray-900">
            Verifying your payment...
          </h1>
          <p className="text-gray-600">
            Please wait while we set up your organization.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 text-center space-y-6">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>
        
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Welcome to Mentorshape! 🎉
          </h1>
          <p className="text-gray-600">
            Your organization has been successfully created and your subscription is now active.
          </p>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h2 className="text-sm font-semibold text-green-800 mb-2">What&apos;s Next?</h2>
          <ul className="text-sm text-green-700 space-y-1 text-left">
            <li>• Invite your team members</li>
            <li>• Set up organization goals</li>
            <li>• Configure mentorship programs</li>
            <li>• Explore AI-powered matching</li>
          </ul>
        </div>

        <div className="space-y-3">
          <Link
            href="/organization/dashboard"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
          >
            Go to Organization Dashboard
            <ArrowRight className="h-4 w-4" />
          </Link>
          
          <Link
            href="/organization/team/invite"
            className="w-full bg-white hover:bg-gray-50 text-gray-900 py-3 px-4 rounded-lg font-medium border border-gray-300 hover:border-gray-400 transition-colors flex items-center justify-center gap-2"
          >
            Invite Your Team
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="text-center pt-4">
          <p className="text-xs text-gray-500">
            Need help? <Link href="/support" className="text-blue-600 hover:text-blue-700">Contact our support team</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default function BillingSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 text-center space-y-6">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <h1 className="text-xl font-semibold text-gray-900">Loading...</h1>
        </div>
      </div>
    }>
      <BillingSuccessContent />
    </Suspense>
  )
}
