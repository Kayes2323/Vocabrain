import { NextRequest, NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe-server';
import type Stripe from 'stripe';
import { paidCheckout, canGrantPaidSubscription, stripeId } from '@/lib/server/subscription-events';
import { cancelMatchingSubscription, upgradeToPremium } from '@/lib/server/subscription-admin';

// This is an API route, not a page - don't try to generate static HTML
export const dynamic = 'force-dynamic';

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

async function handleCheckoutComplete(session: Stripe.Checkout.Session) {
  const checkout = paidCheckout(session);
  if (!checkout) return;
  // A delayed/replayed checkout event must not grant access to a subscription
  // already ended at Stripe. Read the current status before granting.
  const subscription = await getStripe().subscriptions.retrieve(checkout.stripeSubscriptionId);
  if (!canGrantPaidSubscription(checkout, subscription)) return;
  const { uid, email, stripeCustomerId, stripeSubscriptionId } = checkout;
  await upgradeToPremium(uid, { email, stripeCustomerId, stripeSubscriptionId });
}

async function handleSubscriptionDeleted(subscription: Stripe.Subscription) {
  const customerId = stripeId(subscription.customer);
  if (!customerId || !subscription.id) return;
  await cancelMatchingSubscription(customerId, subscription.id);
}

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature');

  // Fail closed: with no signing secret configured the signature check would run against an empty key, which anyone can forge.
  if (!webhookSecret) {
    console.error('[stripe-webhook] STRIPE_WEBHOOK_SECRET is not set; refusing to process events');
    return NextResponse.json({ error: 'Webhook not configured' }, { status: 503 });
  }

  if (!signature) {
    return NextResponse.json({ error: 'No signature' }, { status: 400 });
  }

  let event;

  try {
    event = getStripe().webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err: any) {
    console.error('[stripe-webhook] Signature verification failed:', err.message);
    return NextResponse.json({ error: 'Webhook error' }, { status: 400 });
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed':
      case 'checkout.session.async_payment_succeeded':
        await handleCheckoutComplete(event.data.object);
        break;
      case 'customer.subscription.deleted':
        await handleSubscriptionDeleted(event.data.object);
        break;
      default:
        console.log(`[stripe-webhook] Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    // 500 so Stripe retries — e.g. if Firebase Admin credentials are misconfigured, the
    // user should not quietly stay on Free after paying.
    console.error('[stripe-webhook] Processing error:', error);
    return NextResponse.json({ error: 'Processing error' }, { status: 500 });
  }
}
