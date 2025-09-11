import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { stripeService } from '@/lib/integrations/stripe/client'
import { getAppUrl } from '@/lib/config'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { organizationId } = body

    if (!organizationId) {
      return NextResponse.json(
        { error: 'Organization ID required' },
        { status: 400 }
      )
    }

    // Get Stripe customer for this organization
    const customer = await stripeService.getCustomerByOrganization(organizationId)
    
    if (!customer) {
      return NextResponse.json(
        { error: 'No billing account found for this organization' },
        { status: 404 }
      )
    }

    // Create billing portal session
    const appUrl = getAppUrl()
    const session = await stripeService.createBillingPortalSession(
      customer.id,
      `${appUrl}/organization/billing`
    )

    return NextResponse.json({
      url: session.url,
    })

  } catch (error) {
    console.error('Billing portal error:', error)
    return NextResponse.json(
      { error: 'Failed to create billing portal session' },
      { status: 500 }
    )
  }
}
