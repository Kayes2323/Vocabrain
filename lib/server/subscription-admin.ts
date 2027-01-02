import { matchesCancellation } from './subscription-events';
import { FieldValue } from 'firebase-admin/firestore';
import { getAdminFirestore } from './firebase-admin';

/**
 * Server-only writes to subscriptions/{uid}. firestore.rules blocks every
 * client update/delete on this collection (`allow update, delete: if
 * false`), so premium can only ever change through here — called from the
 * Stripe webhook after its signature has been verified.
 */
export async function upgradeToPremium(
  uid: string,
  data: { email: string; stripeCustomerId: string; stripeSubscriptionId: string },
): Promise<void> {
  const db = getAdminFirestore();
  await db.collection('subscriptions').doc(uid).set(
    {
      userId: uid,
      email: data.email,
      plan: 'premium',
      stripeCustomerId: data.stripeCustomerId,
      stripeSubscriptionId: data.stripeSubscriptionId,
      updatedAt: FieldValue.serverTimestamp(),
    },
    { merge: true },
  );
}

export async function downgradeToFree(uid: string): Promise<void> {
  const db = getAdminFirestore();
  await db.collection('subscriptions').doc(uid).set(
    { plan: 'free', updatedAt: FieldValue.serverTimestamp() },
    { merge: true },
  );
}

/** Finds the uid a Stripe customer belongs to, by the subscription we wrote at upgrade time. */
export async function findUidByStripeCustomerId(stripeCustomerId: string): Promise<string | null> {
  const db = getAdminFirestore();
  const snapshot = await db.collection('subscriptions').where('stripeCustomerId', '==', stripeCustomerId).limit(1).get();
  if (snapshot.empty) return null;
  return snapshot.docs[0].id;
}

/** Only the currently stored subscription can end this account's paid access.
 * Re-check inside the transaction so a concurrent checkout cannot be revoked
 * by a stale cancellation.
 */
export async function cancelMatchingSubscription(customerId: string, subscriptionId: string): Promise<boolean> {
  const db = getAdminFirestore();
  const snapshot = await db.collection('subscriptions').where('stripeSubscriptionId', '==', subscriptionId).get();
  let changed = false;
  for (const doc of snapshot.docs) {
    const revoked = await db.runTransaction(async tx => {
      const current = await tx.get(doc.ref);
      if (!matchesCancellation(current.data(), customerId, subscriptionId)) return false;
      tx.update(doc.ref, { plan: 'free', updatedAt: FieldValue.serverTimestamp() });
      return true;
    });
    changed = changed || revoked;
  }
  return changed;
}
