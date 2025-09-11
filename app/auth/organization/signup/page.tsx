'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import { Brain, Building2, CreditCard, ArrowLeft, ArrowRight, Mail, User } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { OAuthButtons } from '@/features/auth/components/desktop/oauth-buttons'
import { z } from 'zod'

// Step-by-step schemas
const authStepSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
})

const companyStepSchema = z.object({
  companyName: z.string().min(2, 'Company name must be at least 2 characters'),
  website: z.string().url('Please enter a valid website URL').optional().or(z.literal('')),
  industry: z.string().min(1, 'Please select an industry'),
  companySize: z.enum(['1-10', '11-50', '51-200', '201-1000', '1000+'], {
    message: 'Please select company size'
  }),
  country: z.string().min(1, 'Please select a country'),
  city: z.string().optional(),
})

const personalStepSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
})

// const planStepSchema = z.object({
//   planType: z.enum(['free-trial', 'starter', 'professional', 'enterprise']),
//   billingInterval: z.enum(['monthly', 'yearly']),
// })

type AuthStepData = z.infer<typeof authStepSchema>
type CompanyStepData = z.infer<typeof companyStepSchema>
type PersonalStepData = z.infer<typeof personalStepSchema>
type PlanStepData = { planType: 'free-trial' | 'starter' | 'professional' | 'enterprise', billingInterval: 'monthly' | 'yearly' }

// Industries and countries (simplified for now)
const INDUSTRIES = [
  'Technology', 'Healthcare', 'Finance', 'Education', 'Manufacturing',
  'Retail', 'Consulting', 'Real Estate', 'Non-Profit', 'Other'
]

const COUNTRIES = [
  'United States', 'Canada', 'United Kingdom', 'Germany', 'France',
  'Australia', 'Japan', 'Singapore', 'India', 'Other'
]

const SUBSCRIPTION_PLANS = [
  {
    id: 'free-trial',
    name: 'Free Trial',
    price: 0,
    trialDays: 14,
    isFreeTrial: true,
    features: ['14-day free trial', 'Up to 25 employees', 'Basic mentorship matching', 'Goal tracking', 'Email support', 'No credit card required']
  },
  {
    id: 'starter',
    name: 'Starter',
    price: 29,
    features: ['Up to 50 employees', 'Basic mentorship matching', 'Goal tracking', 'Email support']
  },
  {
    id: 'professional',
    name: 'Professional', 
    price: 79,
    isPopular: true,
    features: ['Up to 200 employees', 'AI-powered matching', 'Advanced analytics', 'Priority support', 'Custom integrations']
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 199,
    features: ['Unlimited employees', 'White-label solution', 'Dedicated support', 'Custom development', 'SLA guarantee']
  }
]

export default function OrganizationSignupPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [authMethod, setAuthMethod] = useState<'oauth' | 'magic-link'>('magic-link')
  // const [isAuthenticated, setIsAuthenticated] = useState(false)
  // const [userSession, setUserSession] = useState<unknown>(null)
  
  // Magic link states
  const [magicLinkSent, setMagicLinkSent] = useState(false)
  const [magicLinkToken, setMagicLinkToken] = useState('')
  const [sentToEmail, setSentToEmail] = useState('')
  const [isVerifyingToken, setIsVerifyingToken] = useState(false)
  
  // Notification state
  const [notification, setNotification] = useState<{type: 'success' | 'error' | 'info', message: string} | null>(null)
  
  // Form data for each step
  const [authData, setAuthData] = useState<AuthStepData | null>(null)
  const [companyData, setCompanyData] = useState<CompanyStepData | null>(null)
  const [personalData, setPersonalData] = useState<PersonalStepData | null>(null)
  const [planData, setPlanData] = useState<PlanStepData>({ planType: 'free-trial', billingInterval: 'monthly' })

  // Form hooks for each step
  const authForm = useForm<AuthStepData>({
    resolver: zodResolver(authStepSchema),
  })

  const companyForm = useForm<CompanyStepData>({
    resolver: zodResolver(companyStepSchema),
    defaultValues: { country: 'United States' }
  })

  const personalForm = useForm<PersonalStepData>({
    resolver: zodResolver(personalStepSchema),
  })

  // const planForm = useForm<PlanStepData>({
  //   resolver: zodResolver(planStepSchema),
  //   defaultValues: planData
  // })

  // Auto-dismiss notifications
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 5000)
      return () => clearTimeout(timer)
    }
  }, [notification])

  // Handle authentication step
  const handleAuthSubmit = async (data: AuthStepData) => {
    try {
      if (authMethod === 'magic-link') {
        const supabase = createClient()
        const { error } = await supabase.auth.signInWithOtp({
          email: data.email,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/organization/signup?step=2`,
          },
        })

        if (error) {
          throw new Error(error.message || 'Failed to send magic link')
        }

        setMagicLinkSent(true)
        setSentToEmail(data.email)
        setNotification({
          type: 'success',
          message: 'Magic link sent! Check your email and click the link, or enter the token below.'
        })
      }
    } catch (error) {
      setNotification({
        type: 'error',
        message: error instanceof Error ? error.message : 'Authentication failed'
      })
    }
  }

  // Handle token verification
  const verifyToken = async () => {
    if (magicLinkToken.length === 6) {
      setIsVerifyingToken(true)
      setNotification(null)
      
      try {
        const supabase = createClient()
        const { data: session, error } = await supabase.auth.verifyOtp({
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
            message: 'Authentication successful! Continue with company setup...'
          })
          // setIsAuthenticated(true)
          // setUserSession(session)
          setAuthData({ email: sentToEmail })
          setTimeout(() => {
            setCurrentStep(2)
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
  }

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 4))
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1))

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">Mentorshape</span>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Create Your Organization Account
          </h1>
          <p className="text-gray-600">
            Transform your team with AI-powered mentorship
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step <= currentStep 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {step}
                </div>
                {step < 4 && (
                  <div className={`w-12 h-1 mx-2 ${
                    step < currentStep ? 'bg-blue-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-4">
            <div className="text-sm text-gray-500">
              Step {currentStep} of 4: {
                currentStep === 1 ? 'Authentication' :
                currentStep === 2 ? 'Company Information' :
                currentStep === 3 ? 'Personal Information' :
                'Choose Plan'
              }
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          {/* Notification */}
          {notification && (
            <div className={`rounded-lg p-4 mb-6 ${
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

          {/* Step 1: Authentication */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <Mail className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900">Verify Your Email</h2>
                <p className="text-gray-600">Choose how you&apos;d like to authenticate your organization admin account</p>
              </div>

              {/* Auth Method Selection */}
              <div className="flex rounded-lg bg-gray-100 p-1 mb-6">
                <button
                  type="button"
                  onClick={() => setAuthMethod('oauth')}
                  className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                    authMethod === 'oauth'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Social Signup
                </button>
                <button
                  type="button"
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
                    OAuth will create your account and link to your organization
                  </div>
                </div>
              )}

              {/* Magic Link Form */}
              {authMethod === 'magic-link' && (
                <form onSubmit={authForm.handleSubmit(handleAuthSubmit)} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Admin Email Address *
                    </label>
                    <input
                      {...authForm.register('email')}
                      type="email"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="admin@yourcompany.com"
                    />
                    {authForm.formState.errors.email && (
                      <p className="text-red-600 text-sm mt-1">{authForm.formState.errors.email.message}</p>
                    )}
                  </div>

                  {!magicLinkSent && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <Mail className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                        <div className="flex-1">
                          <h3 className="text-sm font-semibold text-blue-800">Magic Link Authentication</h3>
                          <p className="text-xs text-blue-700 mt-1">
                            We&apos;ll send a secure verification link to create your organization account.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {magicLinkSent && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Enter Verification Token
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
                        type="button"
                        onClick={verifyToken}
                        disabled={magicLinkToken.length !== 6 || isVerifyingToken}
                        className="w-full mt-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                      >
                        {isVerifyingToken ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                            Verifying...
                          </>
                        ) : (
                          'Verify & Continue'
                        )}
                      </button>
                    </div>
                  )}

                  {!magicLinkSent && (
                    <button
                      type="submit"
                      disabled={authForm.formState.isSubmitting}
                      className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                    >
                      {authForm.formState.isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Mail className="h-5 w-5" />
                          Send Verification Link
                        </>
                      )}
                    </button>
                  )}

                  {magicLinkSent && (
                    <div className="text-center">
                      <button
                        type="button"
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
            </div>
          )}

          {/* Step 2: Company Information */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <Building2 className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900">Tell us about your company</h2>
                <p className="text-gray-600">We&apos;ll use this information to customize your experience</p>
              </div>

              <form onSubmit={companyForm.handleSubmit((data) => {
                setCompanyData(data)
                nextStep()
              })} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Company Name *
                    </label>
                    <input
                      {...companyForm.register('companyName')}
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your company name"
                    />
                    {companyForm.formState.errors.companyName && (
                      <p className="text-red-600 text-sm mt-1">{companyForm.formState.errors.companyName.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Website
                    </label>
                    <input
                      {...companyForm.register('website')}
                      type="url"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="https://yourcompany.com"
                    />
                    {companyForm.formState.errors.website && (
                      <p className="text-red-600 text-sm mt-1">{companyForm.formState.errors.website.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Industry *
                    </label>
                    <select
                      {...companyForm.register('industry')}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select industry</option>
                      {INDUSTRIES.map((industry) => (
                        <option key={industry} value={industry}>{industry}</option>
                      ))}
                    </select>
                    {companyForm.formState.errors.industry && (
                      <p className="text-red-600 text-sm mt-1">{companyForm.formState.errors.industry.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Company Size *
                    </label>
                    <select
                      {...companyForm.register('companySize')}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select company size</option>
                      <option value="1-10">1-10 employees</option>
                      <option value="11-50">11-50 employees</option>
                      <option value="51-200">51-200 employees</option>
                      <option value="201-1000">201-1000 employees</option>
                      <option value="1000+">1000+ employees</option>
                    </select>
                    {companyForm.formState.errors.companySize && (
                      <p className="text-red-600 text-sm mt-1">{companyForm.formState.errors.companySize.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Country *
                    </label>
                    <select
                      {...companyForm.register('country')}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {COUNTRIES.map((country) => (
                        <option key={country} value={country}>{country}</option>
                      ))}
                    </select>
                    {companyForm.formState.errors.country && (
                      <p className="text-red-600 text-sm mt-1">{companyForm.formState.errors.country.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      City
                    </label>
                    <input
                      {...companyForm.register('city')}
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter city"
                    />
                  </div>
                </div>

                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
                  >
                    Next: Personal Info
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Step 3: Personal Information */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <User className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900">Personal Information</h2>
                <p className="text-gray-600">Tell us about yourself as the organization admin</p>
              </div>

              <form onSubmit={personalForm.handleSubmit((data) => {
                setPersonalData(data)
                nextStep()
              })} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    {...personalForm.register('fullName')}
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your full name"
                  />
                  {personalForm.formState.errors.fullName && (
                    <p className="text-red-600 text-sm mt-1">{personalForm.formState.errors.fullName.message}</p>
                  )}
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <User className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <h3 className="text-sm font-semibold text-blue-800">Admin Account Setup</h3>
                      <p className="text-xs text-blue-700 mt-1">
                        Your email ({authData?.email}) will be used as the admin account for your organization.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
                  >
                    Next: Choose Plan
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Step 4: Plan Selection */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <CreditCard className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900">Choose your plan</h2>
                <p className="text-gray-600">Start with a free trial or select a plan that fits your organization&apos;s needs</p>
              </div>

              {/* Free Trial Callout */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4 mb-6">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="h-4 w-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-green-800 mb-1">Try Mentorshape Risk-Free</h3>
                    <p className="text-xs text-green-700">
                      Start with our 14-day free trial. No credit card required. Cancel anytime. 
                      Experience the full power of AI-powered mentorship for your team.
                    </p>
                  </div>
                </div>
              </div>

              {/* Billing Toggle - Hide for free trial */}
              {planData.planType !== 'free-trial' && (
                <div className="flex justify-center mb-8">
                  <div className="bg-gray-100 p-1 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setPlanData(prev => ({ ...prev, billingInterval: 'monthly' }))}
                      className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                        planData.billingInterval === 'monthly'
                          ? 'bg-white text-gray-900 shadow-sm'
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      Monthly
                    </button>
                    <button
                      type="button"
                      onClick={() => setPlanData(prev => ({ ...prev, billingInterval: 'yearly' }))}
                      className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                        planData.billingInterval === 'yearly'
                          ? 'bg-white text-gray-900 shadow-sm'
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      Yearly (Save 20%)
                    </button>
                  </div>
                </div>
              )}

              {/* Plan Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {SUBSCRIPTION_PLANS.map((plan) => {
                  const isSelected = planData.planType === plan.id
                  const price = plan.isFreeTrial ? 0 : (
                    planData.billingInterval === 'yearly' 
                      ? Math.round(plan.price * 0.8) 
                      : plan.price
                  )
                  
                  return (
                    <div
                      key={plan.id}
                      onClick={() => setPlanData(prev => ({ ...prev, planType: plan.id as 'free-trial' | 'starter' | 'professional' | 'enterprise' }))}
                      className={`relative p-6 rounded-xl border-2 cursor-pointer transition-all ${
                        isSelected
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      } ${plan.isPopular ? 'ring-2 ring-blue-200' : ''} ${plan.isFreeTrial ? 'ring-2 ring-green-200 border-green-300' : ''}`}
                    >
                      {plan.isFreeTrial && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                          <span className="bg-green-600 text-white text-xs px-3 py-1 rounded-full">
                            Start Free
                          </span>
                        </div>
                      )}
                      {plan.isPopular && !plan.isFreeTrial && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                          <span className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
                            Most Popular
                          </span>
                        </div>
                      )}
                      
                      <div className="text-center mb-4">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                        <div className="text-3xl font-bold text-gray-900">
                          {plan.isFreeTrial ? (
                            <>
                              Free
                              <span className="text-sm font-normal text-gray-500">
                                for {plan.trialDays} days
                              </span>
                            </>
                          ) : (
                            <>
                              ${price}
                              <span className="text-sm font-normal text-gray-500">
                                /month
                              </span>
                            </>
                          )}
                        </div>
                        {!plan.isFreeTrial && planData.billingInterval === 'yearly' && (
                          <div className="text-sm text-green-600">
                            Save ${plan.price * 12 - price * 12}/year
                          </div>
                        )}
                        {plan.isFreeTrial && (
                          <div className="text-sm text-green-600">
                            No credit card required
                          </div>
                        )}
                      </div>

                      <ul className="space-y-2 mb-6">
                        {plan.features.map((feature, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                            <svg className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            {feature}
                          </li>
                        ))}
                      </ul>

                      {isSelected && (
                        <div className="absolute inset-0 bg-blue-500 bg-opacity-10 rounded-xl pointer-events-none" />
                      )}
                    </div>
                  )
                })}
              </div>

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={prevStep}
                  className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    // Handle final submission
                    try {
                      const finalData = {
                        ...authData,
                        ...companyData,
                        ...personalData,
                        ...planData,
                      }

                      console.log('Final organization data:', finalData)
                      
                      setNotification({
                        type: 'success',
                        message: 'Creating your organization account...'
                      })
                      
                      // Submit to organization signup API
                      const response = await fetch('/api/features/organizations/signup', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          // Map our data to the expected API format
                          companyName: finalData.companyName,
                          website: finalData.website,
                          industry: finalData.industry,
                          companySize: finalData.companySize,
                          country: finalData.country,
                          city: finalData.city,
                          adminName: finalData.fullName,
                          adminEmail: finalData.email,
                          adminPassword: 'temp-password', // Not used since user is already authenticated
                          confirmPassword: 'temp-password',
                          planType: finalData.planType,
                          billingInterval: finalData.billingInterval,
                          acceptTerms: true,
                          acceptPrivacy: true,
                        }),
                      })

                      if (!response.ok) {
                        const errorData = await response.json()
                        throw new Error(errorData.error || 'Failed to create organization')
                      }

                      await response.json() // Organization creation result
                      
                      setNotification({
                        type: 'success',
                        message: 'Organization created successfully! Redirecting...'
                      })

                      // Redirect to organization dashboard
                      setTimeout(() => {
                        window.location.href = '/organization/dashboard'
                      }, 2000)
                      
                    } catch {
                      setNotification({
                        type: 'error',
                        message: 'Failed to create organization account'
                      })
                    }
                  }}
                   className={`${
                     planData.planType === 'free-trial' 
                       ? 'bg-green-600 hover:bg-green-700' 
                       : 'bg-blue-600 hover:bg-blue-700'
                   } text-white px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition-colors`}
                 >
                   {planData.planType === 'free-trial' ? 'Start Free Trial' : 'Create Organization'}
                   <ArrowRight className="h-4 w-4" />
                 </button>
              </div>
            </div>
          )}
        </div>

        {/* Login Link */}
        <div className="text-center mt-6">
          <p className="text-gray-600">
            Already have an organization account?{' '}
            <Link href="/auth/organization/login" className="text-blue-600 hover:text-blue-700 font-medium">
              Sign in to your organization
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
