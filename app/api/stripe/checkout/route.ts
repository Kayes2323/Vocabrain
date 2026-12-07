import { NextRequest, NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe-server';
import { getAdminAuth } from '@/lib/firebase-admin';
import { isPaymentsEnabled } from '@/lib/premium/payments-gate';
import { getPlan } from '@/lib/premium/pricing';
import { bodyUserIdMatchesToken, parseBearerToken } from '@/lib/premium/auth';

// This is an API route, not a page - don't try to generate static HTML
export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  // Trial gate (Master Spec §3): charging is disabled while
  // PAYMENTS_ENABLED is not 'true'. Refuse before doing anything — do not
  // merely hide the button. No Stripe call is made in this state.
  if (!isPaymentsEnabled()) {
    return NextResponse.json(
      { error: 'charging_disabled', trialMode: true, paymentsEnabled: false },
      { status: 503 },
    );
  }

  try {
    // Identity comes ONLY from the verified Firebase ID token — never from
    // the request body (Master Spec P0-02).
    const token = parseBearerToken(request.headers.get('authorization'));
    if (!token) {
      return NextResponse.json({ error: 'Missing ID token' }, { status: 401 });
    }

    let uid: string;
    let email: string;
    try {
      const decoded = await getAdminAuth().verifyIdToken(token);
      uid = decoded.uid;
      email = decoded.email ?? '';
    } catch {
      return NextResponse.json({ error: 'Invalid or expired ID token' }, { status: 401 });
    }

    const body = (await request.json().catch(() => null)) as { userId?: unknown; email?: unknown; plan?: unknown } | null;
    if (!body || !body.plan) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // A body userId that disagrees with the token is forgery, not a typo.
    if (!bodyUserIdMatchesToken(uid, body.userId)) {
      return NextResponse.json({ error: 'userId does not match the signed-in user' }, { status: 403 });
    }
    // Body email is ignored entirely: the token email is the source of truth.

    const priceInfo = getPlan(body.plan);
    if (!priceInfo) {
      return NextResponse.json({ error: 'Invalid plan' }, { status: 400 });
    }
    if (!email) {
      return NextResponse.json({ error: 'Signed-in user has no email' }, { status: 400 });
    }

    // Create or get Stripe customer
    let customer;
    const existingCustomers = await getStripe().customers.list({ email, limit: 1 });

    if (existingCustomers.data.length > 0) {
      customer = existingCustomers.data[0];
    } else {
      customer = await getStripe().customers.create({
        email,
        metadata: { firebaseUserId: uid },
      });
    }

    // Create checkout session
    const session = await getStripe().checkout.sessions.create({
      customer: customer.id,
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Mino Premium',
              description: `Premium access to all IELTS vocabulary lessons and features (${priceInfo.id})`,
              // The approved Mino logo, served from this app (omitted when the public app URL is not configured).
              ...(process.env.NEXT_PUBLIC_APP_URL ? { images: [`${process.env.NEXT_PUBLIC_APP_URL}/icon-512.png`] } : {}),
            },
            unit_amount: priceInfo.amountMinor,
            recurring: {
              interval: priceInfo.interval,
              interval_count: 1,
            },
          },
          quantity: 1,
        },
      ],
      mode: 'subscription',
      // Carry the Firebase identity onto the subscription itself, so
      // subscription.updated/deleted webhook events can find their owner
      // (checkout-session metadata does not propagate to the subscription).
      subscription_data: {
        metadata: { firebaseUserId: uid, firebaseUserEmail: email },
      },
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/?success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/?cancelled=true`,
      metadata: {
        firebaseUserId: uid,
        firebaseUserEmail: email,
        plan: priceInfo.id,
      },
    });

    return NextResponse.json({ sessionId: session.id, url: session.url });
  } catch (error) {
    console.error('[stripe-checkout] Checkout error:', error);
    return NextResponse.json({ error: 'Failed to create checkout session' }, { status: 500 });
  }
}
