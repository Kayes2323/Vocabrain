import { NextRequest, NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe-server';
import { authenticate } from '@/lib/ai/server/auth';
import { MinoError } from '@/lib/ai/server/errors';

// This is an API route, not a page - don't try to generate static HTML
export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    // The uid and email come only from the verified Firebase ID token, never
    // from the request body — a client could otherwise start a subscription
    // for a Firestore user id it does not own.
    const student = await authenticate(request.headers.get('authorization'));
    if (!student.email) {
      return NextResponse.json({ error: 'Your account has no email address on file' }, { status: 400 });
    }
    const userId = student.uid;
    const email = student.email;

    const { plan } = await request.json();

    // Pricing
    const prices: Record<string, { amount: number; interval: string }> = {
      monthly: { amount: 499, interval: 'month' }, // $4.99
      yearly: { amount: 3999, interval: 'year' },   // $39.99
    };

    const priceInfo = prices[plan];
    if (!priceInfo) {
      return NextResponse.json(
        { error: 'Invalid plan' },
        { status: 400 }
      );
    }

    // Create or get Stripe customer
    let customer;
    const existingCustomers = await getStripe().customers.list({
      email: email,
      limit: 1,
    });

    if (existingCustomers.data.length > 0) {
      customer = existingCustomers.data[0];
    } else {
      customer = await getStripe().customers.create({
        email: email,
        metadata: {
          firebaseUserId: userId,
        },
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
              description: `Premium access to all IELTS vocabulary lessons and features (${plan})`,
              // The approved Mino logo, served from this app (omitted when the public app URL is not configured).
              ...(process.env.NEXT_PUBLIC_APP_URL ? { images: [`${process.env.NEXT_PUBLIC_APP_URL}/icon-512.png`] } : {}),
            },
            unit_amount: priceInfo.amount,
            recurring: {
              interval: priceInfo.interval as 'month' | 'year',
              interval_count: 1,
            },
          },
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/?success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/?cancelled=true`,
      metadata: {
        firebaseUserId: userId,
        plan: plan,
      },
    });

    return NextResponse.json({ sessionId: session.id, url: session.url });
  } catch (error) {
    if (error instanceof MinoError && error.code === 'unauthenticated') {
      return NextResponse.json({ error: 'Please sign in again' }, { status: 401 });
    }
    console.error('[stripe-checkout] Checkout error:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
