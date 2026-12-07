import { doc, getDoc, serverTimestamp, setDoc, type Firestore } from 'firebase/firestore';
import { FREE_LESSON_LIMIT } from './constants';

const ADMIN_EMAIL = 'aakayes99@gmail.com';

export interface UserSubscription {
  userId: string;
  email: string;
  plan: 'free' | 'premium';
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
  /** Server-written status (see lib/subscription-server.ts). */
  status?: string;
  /** Where the grant came from: 'stripe' | 'sslcommerz' | 'aamarpay' | 'free_trial'. */
  source?: string;
  /** ISO expiry of the current grant, or null for a legacy grant with no expiry. */
  expiresAt?: string | null;
  /** Derived from the signed-in email; never stored or trusted from Firestore. */
  isAdmin: boolean;
}

export const isAdminUser = (email: string | null | undefined): boolean => email === ADMIN_EMAIL;

/**
 * Reads subscriptions/{uid}, creating a free one on first sign-in. Clients may
 * only ever create `plan: 'free'` (enforced by firestore.rules); upgrades are
 * written server-side by the Stripe webhook.
 */
export async function getOrCreateSubscription(db: Firestore, userId: string, email: string): Promise<UserSubscription> {
  const ref = doc(db, 'subscriptions', userId);
  const snapshot = await getDoc(ref);
  const isAdmin = isAdminUser(email);

  if (snapshot.exists()) {
    const data = snapshot.data();
    const expiresAt = data.expiresAt?.toDate?.() instanceof Date ? (data.expiresAt.toDate() as Date).toISOString() : null;
    return {
      userId,
      email,
      plan: data.plan === 'premium' ? 'premium' : 'free',
      stripeCustomerId: data.stripeCustomerId,
      stripeSubscriptionId: data.stripeSubscriptionId,
      status: typeof data.status === 'string' ? data.status : undefined,
      source: typeof data.source === 'string' ? data.source : undefined,
      expiresAt,
      isAdmin,
    };
  }

  await setDoc(ref, { userId, email, plan: 'free', createdAt: serverTimestamp() });
  return { userId, email, plan: 'free', isAdmin };
}

/**
 * Client-side premium check (display gating only — the server re-checks on
 * every premium API route). Mirrors lib/premium/access-server.ts:
 * admin is premium; plan must be 'premium'; an expired grant (expiresAt in
 * the past, or status expired/refunded) is NOT premium. A trial is a real
 * entitlement: only a signed-in user who was granted one (source
 * 'free_trial', unexpired) is premium — trial mode does NOT open premium to
 * everyone, and guests are never premium here.
 */
export const hasPremiumAccess = (subscription: UserSubscription | null): boolean => {
  if (!subscription) return false;
  if (subscription.isAdmin) return true;
  if (subscription.plan !== 'premium') return false;
  if (subscription.status === 'expired' || subscription.status === 'refunded') return false;
  if (subscription.expiresAt && new Date(subscription.expiresAt).getTime() <= Date.now()) return false;
  return true;
};

/** How many topic lessons the student can open. */
export const getMaxLessonAccess = (subscription: UserSubscription | null): number =>
  hasPremiumAccess(subscription) ? 999 : FREE_LESSON_LIMIT;
