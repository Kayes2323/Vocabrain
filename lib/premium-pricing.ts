export const PREMIUM_PLANS = {
  monthly: { amount: 499, interval: 'month' },
  yearly: { amount: 3999, interval: 'year' },
} as const;
export type PremiumPlan = keyof typeof PREMIUM_PLANS;
export const formatPremiumPrice = (plan: PremiumPlan) => '$' + (PREMIUM_PLANS[plan].amount / 100).toFixed(2);
export const annualSaving = Math.floor(100 * (1 - PREMIUM_PLANS.yearly.amount / (12 * PREMIUM_PLANS.monthly.amount)));
export function isPremiumPlan(value: unknown): value is PremiumPlan {
  return value === 'monthly' || value === 'yearly';
}
