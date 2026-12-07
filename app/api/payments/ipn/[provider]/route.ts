import { NextRequest, NextResponse } from 'next/server';
import { getPlan } from '@/lib/premium/pricing';
import { isPaymentsEnabled } from '@/lib/premium/payments-gate';
import { downgradeToFree, getSubscriptionDoc, upgradeToPremium } from '@/lib/subscription-server';
import {
  getLocalProvider,
  isLocalProviderId,
  NotConfiguredError,
} from '@/lib/payments';

// This is an API route, not a page - don't try to generate static HTML
export const dynamic = 'force-dynamic';

/**
 * POST /api/payments/ipn/[provider] — local-gateway IPN/callback skeleton
 * (Master Spec P0-08). SSLCOMMERZ first, aamarPay second.
 *
 * Discipline (same as the Stripe webhook):
 * - Behind the PAYMENTS_ENABLED gate: while charging is disabled this route
 *   refuses with 503 and runs nothing — the skeleton cannot transact.
 * - Provider not configured (no merchant credentials) -> 503, clear error.
 * - The IPN payload alone is never trusted: each provider re-validates
 *   server-side against the gateway before any entitlement is written.
 * - Entitlement writes go only through upgradeToPremium / downgradeToFree,
 *   idempotent on the gateway transaction id.
 * - The user is identified by the order reference (`mino_<uid>_<ts>`); an
 *   IPN whose order reference carries no usable uid is rejected with 400.
 * No live transaction, no live credential, no money spent in Phase 1.
 */
export async function POST(request: NextRequest, ctx: { params: Promise<{ provider: string }> }) {
  const { provider: providerParam } = await ctx.params;

  if (!isLocalProviderId(providerParam)) {
    return NextResponse.json({ error: 'Unknown payment provider' }, { status: 404 });
  }

  if (!isPaymentsEnabled()) {
    return NextResponse.json(
      { error: 'charging_disabled', trialMode: true, paymentsEnabled: false },
      { status: 503 },
    );
  }

  const provider = getLocalProvider(providerParam);
  if (!provider.isConfigured()) {
    return NextResponse.json(
      { error: 'provider_not_configured', provider: providerParam, message: 'Merchant onboarding is not complete for this provider.' },
      { status: 503 },
    );
  }

  try {
    const form = await request.formData();
    const payload: Record<string, string> = {};
    form.forEach((value, key) => {
      if (typeof value === 'string') payload[key] = value;
    });

    const verified = await provider.verifyIpn(payload);
    if (!verified) {
      console.error(`[payments-ipn:${providerParam}] IPN verification failed; no write`);
      return NextResponse.json({ error: 'IPN verification failed' }, { status: 400 });
    }
    if (!verified.userId) {
      console.error(`[payments-ipn:${providerParam}] Verified payment without a usable order reference:`, verified.orderId);
      return NextResponse.json({ error: 'Unknown order reference' }, { status: 400 });
    }

    const eventId = verified.transactionId;

    if (verified.status === 'success') {
      const plan = verified.plan ? getPlan(verified.plan) : null;
      const existing = await getSubscriptionDoc(verified.userId);
      await upgradeToPremium({
        userId: verified.userId,
        email: existing?.email ?? '',
        source: providerParam,
        providerPaymentId: verified.transactionId,
        durationDays: plan?.durationDays ?? 30,
        providerEventId: eventId,
      });
      return NextResponse.json({ received: true, status: 'success' });
    }

    if (verified.status === 'refunded') {
      await downgradeToFree({ userId: verified.userId, reason: 'refunded', providerEventId: eventId, provider: providerParam });
      return NextResponse.json({ received: true, status: 'refunded' });
    }

    // failed / cancelled: no entitlement change, but acknowledge receipt.
    console.log(`[payments-ipn:${providerParam}] Payment ${verified.status} for ${verified.transactionId}; no entitlement change`);
    return NextResponse.json({ received: true, status: verified.status });
  } catch (error) {
    if (error instanceof NotConfiguredError) {
      return NextResponse.json({ error: 'provider_not_configured', provider: providerParam }, { status: 503 });
    }
    console.error(`[payments-ipn:${providerParam}] IPN processing error:`, error);
    return NextResponse.json({ error: 'Processing error' }, { status: 500 });
  }
}
