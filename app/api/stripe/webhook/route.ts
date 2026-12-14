import { NextRequest, NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe-server';
import { downgradeToFree, findUidByStripeCustomerId, upgradeToPremium } from '@/lib/server/subscription-admin';

// This is an API route, not a page - don't try to generate static HTML
export const dynamic = 'force-dynamic';

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

async function handleCheckoutComplete(session: any) {
  const userId = session.metadata?.firebaseUserId;
  const userEmail = session.customer_details?.email;

  if (!userId || !userEmail) {
    console.error('[stripe-webhook] Missing firebaseUserId or email on checkout session', session.id);
    return;
  }

  const stripeCustomerId = session.customer;
  const stripeSubscriptionId = session.subscription;

  await upgradeToPremium(userId, { email: userEmail, stripeCustomerId, stripeSubscriptionId });
  console.log('[stripe-webhook] Upgraded to premium:', userId, stripeSubscriptionId);
}

async function handleSubscriptionDeleted(subscription: any) {
  const stripeCustomerId = subscription.customer as string;
  const uid = await findUidByStripeCustomerId(stripeCustomerId);
  if (!uid) {
    console.error('[stripe-webhook] No subscription doc found for Stripe customer', stripeCustomerId);
    return;
  }
  await downgradeToFree(uid);
  console.log('[stripe-webhook] Downgraded to free:', uid, subscription.id);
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
