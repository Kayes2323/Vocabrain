// Server-side premium check (Master Spec P0-05). The ONLY premium decision
// the server trusts: read the subscription document server-side and enforce
// its expiry. Client-side gating (hiding a button) is not enforcement.
//
// Rules:
// - Admin (verified email) is always premium.
// - plan must be 'premium'.
// - status 'expired' / 'refunded' is never premium.
// - status 'cancelled' / 'past_due' keeps premium ONLY until expiresAt
//   (grace: the user paid for the period, so access runs to its end).
// - expiresAt in the past is not premium, whatever the status says.
// - A grant with no expiresAt (legacy paid grant) stays premium.
import type { ServerSubscription } from '@/lib/subscription-server';
import { isAdminUser } from '@/lib/subscription-service';

const GRACE_STATUSES = ['active', 'trialing', 'cancelled', 'past_due'] as const;

/** Pure, unit-testable: is this subscription premium right now? */
export function hasPremiumAccessServer(
  subscription: ServerSubscription | null,
  now: Date = new Date(),
): boolean {
  if (!subscription) return false;
  if (isAdminUser(subscription.email)) return true;
  if (subscription.plan !== 'premium') return false;
  if (!(GRACE_STATUSES as readonly string[]).includes(subscription.status)) return false;
  if (subscription.expiresAt && subscription.expiresAt <= now) return false;
  return true;
}

/** Pure helper: has this grant expired (for expiry sweeps / UI copy)? */
export function isSubscriptionExpired(subscription: ServerSubscription | null, now: Date = new Date()): boolean {
  if (!subscription || subscription.plan !== 'premium') return true;
  return Boolean(subscription.expiresAt && subscription.expiresAt <= now);
}
