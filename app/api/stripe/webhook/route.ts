import { NextRequest, NextResponse } from 'next/server';
import type Stripe from 'stripe';
import { getStripe } from '@/lib/stripe-server';
import { getPlan } from '@/lib/premium/pricing';
import {
  downgradeToFree,
  findUserIdByStripeCustomerId,
  upgradeToPremium,
} from '@/lib/subscription-server';

// This is an API route, not a page - don't try to generate static HTML
export const dynamic = 'force-dynamic';

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

/**
 * Entitlement rules for subscription changes (Master Spec P0-04):
 * - active / trialing  -> premium, extended to the new period end.
 * - canceled / past_due / unpaid -> GRACE: premium is KEPT until the paid
 *   period ends (expiresAt = current_period_end, status recorded). Access
 *   ends at expiry, not at the cancellation notice.
 * - deleted -> premium removed immediately (reason 'cancelled').
 * - charge.refunded -> premium removed immediately (reason 'refunded').
 * Every handled event is idempotent on the Stripe event id (recorded in
 * paymentEvents by upgradeToPremium / downgradeToFree): a redelivered event
 * is a no-op, never a second upgrade or downgrade.
 */

/** Stripe keeps the period end on the subscription ITEM, not the subscription. */
function periodEndOf(subscription: Stripe.Subscription): Date | undefined {
  const end = subscription.items?.data?.[0]?.current_period_end;
  return typeof end === 'number' ? new Date(end * 1000) : undefined;
}

/** Customer id, whether Stripe expanded the customer object or not. */
function customerIdOf(customer: string | Stripe.Customer | Stripe.DeletedCustomer | null): string | undefined {
  if (!customer) return undefined;
  return typeof customer === 'string' ? customer : customer.id;
}

async function handleSubscriptionEvent(subscription: Stripe.Subscription, eventId: string) {
  // Owner: subscription metadata first (written at checkout), else look the
  // user up by Stripe customer id (older subscriptions without metadata).
  let userId: string | undefined = subscription.metadata?.firebaseUserId;
  const stripeCustomerId = customerIdOf(subscription.customer);
  if (!userId && stripeCustomerId) {
    userId = (await findUserIdByStripeCustomerId(stripeCustomerId)) ?? undefined;
  }
  if (!userId) {
    console.error('[stripe-webhook] Subscription event with no identifiable owner:', subscription.id);
    return;
  }
  const email = subscription.metadata?.firebaseUserEmail ?? '';
  const currentPeriodEnd = periodEndOf(subscription);

  if (subscription.status === 'active' || subscription.status === 'trialing') {
    await upgradeToPremium({
      userId,
      email,
      source: 'stripe',
      status: subscription.status,
      stripeCustomerId,
      stripeSubscriptionId: subscription.id,
      currentPeriodEnd,
      providerEventId: eventId,
    });
    return;
  }

  if (subscription.status === 'canceled' || subscription.status === 'past_due' || subscription.status === 'unpaid') {
    // Grace: keep premium until the paid period ends (see the rules above).
    await upgradeToPremium({
      userId,
      email,
      source: 'stripe',
      status: subscription.status === 'past_due' ? 'past_due' : 'cancelled',
      stripeCustomerId,
      stripeSubscriptionId: subscription.id,
      currentPeriodEnd,
      providerEventId: eventId,
    });
    return;
  }

  console.log(`[stripe-webhook] Subscription status ${subscription.status} ignored for ${subscription.id}`);
}

async function handleSubscriptionDeleted(subscription: Stripe.Subscription, eventId: string) {
  let userId: string | undefined = subscription.metadata?.firebaseUserId;
  const stripeCustomerId = customerIdOf(subscription.customer);
  if (!userId && stripeCustomerId) {
    userId = (await findUserIdByStripeCustomerId(stripeCustomerId)) ?? undefined;
  }
  if (!userId) {
    console.error('[stripe-webhook] Deleted subscription with no identifiable owner:', subscription.id);
    return;
  }
  await downgradeToFree({ userId, reason: 'cancelled', providerEventId: eventId, provider: 'stripe' });
}

async function handleChargeRefunded(charge: Stripe.Charge, eventId: string) {
  const customerId = customerIdOf(charge.customer);
  if (!customerId) {
    console.error('[stripe-webhook] Refunded charge without a customer:', charge.id);
    return;
  }
  const userId = await findUserIdByStripeCustomerId(customerId);
  if (!userId) {
    console.log('[stripe-webhook] Refund for unknown Stripe customer, no user to downgrade:', customerId);
    return;
  }
  await downgradeToFree({ userId, reason: 'refunded', providerEventId: eventId, provider: 'stripe' });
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

  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err) {
    console.error('[stripe-webhook] Signature verification failed:', err instanceof Error ? err.message : err);
    return NextResponse.json({ error: 'Webhook error' }, { status: 400 });
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        const plan = getPlan(session.metadata?.plan);
        const userId = session.metadata?.firebaseUserId;
        const userEmail = session.customer_details?.email ?? session.customer_email ?? undefined;
        if (!userId || !userEmail) {
          console.error('[stripe-webhook] Missing firebaseUserId or email in checkout.session.completed');
          break;
        }
        const stripeSubscriptionId =
          typeof session.subscription === 'string' ? session.subscription : session.subscription?.id;
        // Prefer the subscription's real period end; fall back to the plan length.
        let currentPeriodEnd: Date | undefined;
        if (stripeSubscriptionId) {
          try {
            const sub = await getStripe().subscriptions.retrieve(stripeSubscriptionId);
            currentPeriodEnd = periodEndOf(sub);
          } catch (error) {
            console.error('[stripe-webhook] Could not retrieve subscription for period end:', error);
          }
        }
        await upgradeToPremium({
          userId,
          email: userEmail,
          source: 'stripe',
          stripeCustomerId: customerIdOf(session.customer),
          stripeSubscriptionId,
          currentPeriodEnd,
          durationDays: plan?.durationDays,
          providerEventId: event.id,
        });
        break;
      }
      case 'customer.subscription.updated':
        await handleSubscriptionEvent(event.data.object as Stripe.Subscription, event.id);
        break;
      case 'customer.subscription.deleted':
        await handleSubscriptionDeleted(event.data.object as Stripe.Subscription, event.id);
        break;
      case 'charge.refunded':
        await handleChargeRefunded(event.data.object as Stripe.Charge, event.id);
        break;
      default:
        console.log(`[stripe-webhook] Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('[stripe-webhook] Webhook processing error:', error);
    return NextResponse.json({ error: 'Processing error' }, { status: 500 });
  }
}
