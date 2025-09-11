import { NextRequest, NextResponse } from 'next/server'
import { stripeService, STRIPE_PLANS } from '@/lib/integrations/stripe/client'
import { getAppUrl } from '@/lib/config'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { organizationId, planType, billingInterval, adminEmail, adminName } = body

    // Validate required fields
    if (!organizationId || !planType || !billingInterval || !adminEmail || !adminName) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Get the correct price ID
    const priceId = STRIPE_PLANS[planType as keyof typeof STRIPE_PLANS][billingInterval as 'monthly' | 'yearly']
    
    if (!priceId) {
      return NextResponse.json(
        { error: 'Invalid plan or billing interval' },
        { status: 400 }
      )
    }

    // Check if customer already exists
    let customer = await stripeService.getCustomerByOrganization(organizationId)
    
    if (!customer) {
      // Create new customer
      customer = await stripeService.createCustomer({
        email: adminEmail,
        name: adminName,
        organizationId,
        metadata: {
          planType,
          billingInterval,
        },
      })
    }

    // Create checkout session
    const appUrl = getAppUrl()
    const session = await stripeService.createCheckoutSession({
      customerId: customer.id,
      priceId,
      successUrl: `${appUrl}/organization/billing/success?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${appUrl}/auth/organization/signup?step=3`,
      organizationId,
    })

    return NextResponse.json({
      sessionId: session.id,
      url: session.url,
    })

  } catch (error) {
    console.error('Create checkout session error:', error)
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}
