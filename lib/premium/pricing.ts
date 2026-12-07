// Pricing definitions — the single source of truth for plan prices.
//
// USD Stripe prices ($4.99/mo, $39.99/yr) are the Stripe TEST-MODE prices only.
// They are NOT the Bangladesh price and must not be presented as one.
//
// BDT prepaid prices (30-day / 365-day, via SSLCOMMERZ or aamarPay) are TBD:
// the user has not confirmed any BDT amount yet. amountBDT stays null until
// the user confirms a price — never invent a BDT price. The provider choice
// (SSLCOMMERZ first vs aamarPay) is also TBD until merchant quotes are in.
export type PlanId = 'monthly' | 'yearly';
export type BillingProvider = 'stripe' | 'sslcommerz' | 'aamarpay';

export interface PlanDefinition {
  id: PlanId;
  /** Stripe interval, for the Stripe checkout path only. */
  interval: 'month' | 'year';
  /** Length of one paid period, in days. */
  durationDays: number;
  currency: 'USD';
  /** Minor units (cents). */
  amountMinor: number;
  /** Human-readable price, for UI copy in payments mode only. */
  displayPrice: string;
}

/** Stripe test-mode prices, unchanged from before P0. */
export const STRIPE_PLANS: Record<PlanId, PlanDefinition> = {
  monthly: { id: 'monthly', interval: 'month', durationDays: 30, currency: 'USD', amountMinor: 499, displayPrice: '$4.99' },
  yearly: { id: 'yearly', interval: 'year', durationDays: 365, currency: 'USD', amountMinor: 3999, displayPrice: '$39.99' },
};

export interface PrepaidPlanDefinition {
  id: 'prepaid-30' | 'prepaid-365';
  durationDays: 30 | 365;
  currency: 'BDT';
  /** TODO (user to confirm): BDT price not decided yet — null until confirmed. */
  amountBDT: number | null;
  /** TODO (merchant quote pending): SSLCOMMERZ first vs aamarPay — confirm after quotes. */
  provider: BillingProvider;
}

/** BDT prepaid plans that will apply when charging is later enabled. */
export const PREPAID_PLANS: PrepaidPlanDefinition[] = [
  { id: 'prepaid-30', durationDays: 30, currency: 'BDT', amountBDT: null, provider: 'sslcommerz' },
  { id: 'prepaid-365', durationDays: 365, currency: 'BDT', amountBDT: null, provider: 'sslcommerz' },
];

export function isValidPlanId(value: unknown): value is PlanId {
  return value === 'monthly' || value === 'yearly';
}

/** Pure lookup: returns null for an unknown plan id (never throws). */
export function getPlan(planId: unknown): PlanDefinition | null {
  if (!isValidPlanId(planId)) return null;
  return STRIPE_PLANS[planId];
}
