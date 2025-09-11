import { loadStripe, Stripe } from '@stripe/stripe-js'

// Client-side Stripe instance
let stripePromise: Promise<Stripe | null>

export const getStripe = () => {
  if (!stripePromise) {
    stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)
  }
  return stripePromise
}

export interface CheckoutSessionData {
  organizationId: number
  planType: 'starter' | 'professional' | 'enterprise'
  billingInterval: 'monthly' | 'yearly'
  adminEmail: string
  adminName: string
}

export const redirectToCheckout = async (sessionId: string) => {
  const stripe = await getStripe()
  
  if (!stripe) {
    throw new Error('Stripe failed to load')
  }

  const { error } = await stripe.redirectToCheckout({
    sessionId,
  })

  if (error) {
    throw new Error(error.message)
  }
}

export const createCheckoutSession = async (data: CheckoutSessionData) => {
  try {
    const response = await fetch('/api/features/organizations/create-checkout', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.error || 'Failed to create checkout session')
    }

    const { sessionId } = await response.json()
    return sessionId
  } catch (error) {
    console.error('Error creating checkout session:', error)
    throw error
  }
}
