import { NextRequest, NextResponse } from 'next/server'
import { headers } from 'next/headers'
import { stripe } from '@/lib/integrations/stripe/client'
import { prisma } from '@/lib/prisma'

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!

export async function POST(request: NextRequest) {
  try {
    const body = await request.text()
    const headersList = await headers()
    const signature = headersList.get('stripe-signature')!

    let event: any // eslint-disable-line @typescript-eslint/no-explicit-any

    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
    } catch (err) {
      console.error('Webhook signature verification failed:', err)
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 400 }
      )
    }

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed':
        await handleCheckoutCompleted(event.data.object)
        break

      case 'customer.subscription.created':
        await handleSubscriptionCreated(event.data.object)
        break

      case 'customer.subscription.updated':
        await handleSubscriptionUpdated(event.data.object)
        break

      case 'customer.subscription.deleted':
        await handleSubscriptionDeleted(event.data.object)
        break

      case 'invoice.payment_succeeded':
        await handlePaymentSucceeded(event.data.object)
        break

      case 'invoice.payment_failed':
        await handlePaymentFailed(event.data.object)
        break

      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true })

  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json(
      { error: 'Webhook handler failed' },
      { status: 500 }
    )
  }
}

async function handleCheckoutCompleted(session: any) { // eslint-disable-line @typescript-eslint/no-explicit-any
  try {
    const organizationId = parseInt(session.metadata?.organizationId)
    
    if (!organizationId) {
      console.error('No organization ID in checkout session metadata')
      return
    }

    // Update organization with Stripe customer ID
    await prisma.organizations.update({
      where: { id: organizationId },
      data: {
        // Note: You might need to add these fields to your schema
        // stripe_customer_id: session.customer,
        // subscription_status: 'active',
        updated_at: new Date(),
      },
    })

    console.log(`Checkout completed for organization ${organizationId}`)
  } catch (error) {
    console.error('Error handling checkout completion:', error)
  }
}

async function handleSubscriptionCreated(subscription: any) { // eslint-disable-line @typescript-eslint/no-explicit-any
  try {
    const organizationId = parseInt(subscription.metadata?.organizationId)
    
    if (!organizationId) {
      console.error('No organization ID in subscription metadata')
      return
    }

    // Update organization subscription status
    await prisma.organizations.update({
      where: { id: organizationId },
      data: {
        // Note: You might need to add these fields to your schema
        // stripe_subscription_id: subscription.id,
        // subscription_status: subscription.status,
        updated_at: new Date(),
      },
    })

    console.log(`Subscription created for organization ${organizationId}`)
  } catch (error) {
    console.error('Error handling subscription creation:', error)
  }
}

async function handleSubscriptionUpdated(subscription: any) { // eslint-disable-line @typescript-eslint/no-explicit-any
  try {
    const organizationId = parseInt(subscription.metadata?.organizationId)
    
    if (!organizationId) {
      console.error('No organization ID in subscription metadata')
      return
    }

    // Update subscription status
    await prisma.organizations.update({
      where: { id: organizationId },
      data: {
        // subscription_status: subscription.status,
        updated_at: new Date(),
      },
    })

    console.log(`Subscription updated for organization ${organizationId}`)
  } catch (error) {
    console.error('Error handling subscription update:', error)
  }
}

async function handleSubscriptionDeleted(subscription: any) { // eslint-disable-line @typescript-eslint/no-explicit-any
  try {
    const organizationId = parseInt(subscription.metadata?.organizationId)
    
    if (!organizationId) {
      console.error('No organization ID in subscription metadata')
      return
    }

    // Update subscription status to cancelled
    await prisma.organizations.update({
      where: { id: organizationId },
      data: {
        // subscription_status: 'cancelled',
        updated_at: new Date(),
      },
    })

    console.log(`Subscription cancelled for organization ${organizationId}`)
  } catch (error) {
    console.error('Error handling subscription deletion:', error)
  }
}

async function handlePaymentSucceeded(invoice: any) { // eslint-disable-line @typescript-eslint/no-explicit-any
  try {
    const subscriptionId = invoice.subscription
    const subscription = await stripe.subscriptions.retrieve(subscriptionId)
    const organizationId = parseInt(subscription.metadata?.organizationId)
    
    if (!organizationId) {
      console.error('No organization ID in subscription metadata')
      return
    }

    // Log successful payment
    console.log(`Payment succeeded for organization ${organizationId}, amount: ${invoice.amount_paid}`)
    
    // You could store payment records in a separate table if needed
  } catch (error) {
    console.error('Error handling payment success:', error)
  }
}

async function handlePaymentFailed(invoice: any) { // eslint-disable-line @typescript-eslint/no-explicit-any
  try {
    const subscriptionId = invoice.subscription
    const subscription = await stripe.subscriptions.retrieve(subscriptionId)
    const organizationId = parseInt(subscription.metadata?.organizationId)
    
    if (!organizationId) {
      console.error('No organization ID in subscription metadata')
      return
    }

    // Log failed payment and potentially send notification
    console.log(`Payment failed for organization ${organizationId}`)
    
    // You could implement email notifications here
  } catch (error) {
    console.error('Error handling payment failure:', error)
  }
}
