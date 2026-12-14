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
