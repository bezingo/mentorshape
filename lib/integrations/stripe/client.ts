import Stripe from 'stripe'

// Server-side Stripe client
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-08-27.basil',
  typescript: true,
})

// Subscription plan configurations that match Stripe
export const STRIPE_PLANS = {
  starter: {
    monthly: 'price_starter_monthly', // Replace with actual Stripe price IDs
    yearly: 'price_starter_yearly',
  },
  professional: {
    monthly: 'price_professional_monthly',
    yearly: 'price_professional_yearly',
  },
  enterprise: {
    monthly: 'price_enterprise_monthly',
    yearly: 'price_enterprise_yearly',
  },
} as const

export interface CreateCustomerParams {
  email: string
  name: string
  organizationId: number
  metadata?: Record<string, string>
}

export interface CreateSubscriptionParams {
  customerId: string
  priceId: string
  organizationId: number
  metadata?: Record<string, string>
}

export class StripeService {
  // Create Stripe customer for organization
  async createCustomer({ email, name, organizationId, metadata = {} }: CreateCustomerParams) {
    try {
      const customer = await stripe.customers.create({
        email,
        name,
        metadata: {
          organizationId: organizationId.toString(),
          ...metadata,
        },
      })

      return customer
    } catch (error) {
      console.error('Error creating Stripe customer:', error)
      throw new Error('Failed to create customer')
    }
  }

  // Create subscription for organization
  async createSubscription({ customerId, priceId, organizationId, metadata = {} }: CreateSubscriptionParams) {
    try {
      const subscription = await stripe.subscriptions.create({
        customer: customerId,
        items: [{ price: priceId }],
        payment_behavior: 'default_incomplete',
        payment_settings: { save_default_payment_method: 'on_subscription' },
        expand: ['latest_invoice.payment_intent'],
        metadata: {
          organizationId: organizationId.toString(),
          ...metadata,
        },
      })

      return subscription
    } catch (error) {
      console.error('Error creating subscription:', error)
      throw new Error('Failed to create subscription')
    }
  }

  // Get customer by organization ID
  async getCustomerByOrganization(organizationId: number) {
    try {
      // Search for customers with matching organization metadata
      const customers = await stripe.customers.search({
        query: `metadata['organizationId']:'${organizationId}'`,
        limit: 1,
      })

      return customers.data[0] || null
    } catch (error) {
      console.error('Error fetching customer:', error)
      return null
    }
  }

  // Get active subscription for customer
  async getActiveSubscription(customerId: string) {
    try {
      const subscriptions = await stripe.subscriptions.list({
        customer: customerId,
        status: 'active',
        limit: 1,
      })

      return subscriptions.data[0] || null
    } catch (error) {
      console.error('Error fetching subscription:', error)
      return null
    }
  }

  // Create billing portal session
  async createBillingPortalSession(customerId: string, returnUrl: string) {
    try {
      const session = await stripe.billingPortal.sessions.create({
        customer: customerId,
        return_url: returnUrl,
      })

      return session
    } catch (error) {
      console.error('Error creating billing portal session:', error)
      throw new Error('Failed to create billing portal session')
    }
  }

  // Update subscription
  async updateSubscription(subscriptionId: string, priceId: string) {
    try {
      const subscription = await stripe.subscriptions.retrieve(subscriptionId)
      
      const updatedSubscription = await stripe.subscriptions.update(subscriptionId, {
        items: [
          {
            id: subscription.items.data[0].id,
            price: priceId,
          },
        ],
        proration_behavior: 'create_prorations',
      })

      return updatedSubscription
    } catch (error) {
      console.error('Error updating subscription:', error)
      throw new Error('Failed to update subscription')
    }
  }

  // Cancel subscription
  async cancelSubscription(subscriptionId: string) {
    try {
      const subscription = await stripe.subscriptions.update(subscriptionId, {
        cancel_at_period_end: true,
      })

      return subscription
    } catch (error) {
      console.error('Error canceling subscription:', error)
      throw new Error('Failed to cancel subscription')
    }
  }

  // Get price details
  async getPrice(priceId: string) {
    try {
      return await stripe.prices.retrieve(priceId, {
        expand: ['product'],
      })
    } catch (error) {
      console.error('Error fetching price:', error)
      throw new Error('Failed to fetch price details')
    }
  }

  // Create checkout session
  async createCheckoutSession({
    customerId,
    priceId,
    successUrl,
    cancelUrl,
    organizationId,
  }: {
    customerId?: string
    priceId: string
    successUrl: string
    cancelUrl: string
    organizationId: number
  }) {
    try {
      const sessionParams: Stripe.Checkout.SessionCreateParams = {
        mode: 'subscription',
        payment_method_types: ['card'],
        line_items: [
          {
            price: priceId,
            quantity: 1,
          },
        ],
        success_url: successUrl,
        cancel_url: cancelUrl,
        metadata: {
          organizationId: organizationId.toString(),
        },
      }

      if (customerId) {
        sessionParams.customer = customerId
      } else {
        sessionParams.customer_creation = 'always'
      }

      const session = await stripe.checkout.sessions.create(sessionParams)
      return session
    } catch (error) {
      console.error('Error creating checkout session:', error)
      throw new Error('Failed to create checkout session')
    }
  }
}

export const stripeService = new StripeService()
