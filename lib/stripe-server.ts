import Stripe from 'stripe';

let client: Stripe | null = null;

/**
 * Lazily creates the Stripe client so builds and routes that never touch
 * payments don't require STRIPE_SECRET_KEY at module load.
 */
export function getStripe(): Stripe {
  if (!client) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) throw new Error('STRIPE_SECRET_KEY is not configured');
    // Must match the API version actually configured on this Stripe account
    // (confirmed from a live 400 response's `stripe-version` header) — a
    // stale version string here makes every Stripe call fail with
    // "Invalid Stripe API version", which is what broke checkout in
    // production before this fix.
    client = new Stripe(key, { apiVersion: '2026-11-18.endive' as any });
  }
  return client;
}

// Types for Stripe integration
export interface CheckoutSessionData {
  userId: string;
  email: string;
  plan: 'monthly' | 'yearly';
}

export interface UpgradeResponse {
  sessionId: string;
  clientSecret?: string;
}
