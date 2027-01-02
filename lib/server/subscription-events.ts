/** Pure checks for verified Stripe events. No Stripe or Firestore calls here. */
export function stripeId(value: unknown): string | undefined {
  if (typeof value === 'string' && value.length) return value;
  if (value && typeof value === 'object' && 'id' in value && typeof value.id === 'string' && value.id.length) return value.id;
  return undefined;
}

export function paidCheckout(session: {
  mode?: unknown; payment_status?: unknown; metadata?: { firebaseUserId?: unknown } | null;
  customer_details?: { email?: unknown } | null; customer?: unknown; subscription?: unknown;
}) {
  const uid = session.metadata?.firebaseUserId;
  const email = session.customer_details?.email;
  const stripeCustomerId = stripeId(session.customer);
  const stripeSubscriptionId = stripeId(session.subscription);
  // Current plans are paid card subscriptions; no free trials or zero-dollar plans.
  if (session.mode !== 'subscription' || session.payment_status !== 'paid' ||
      typeof uid !== 'string' || !uid || uid.includes('/') ||
      typeof email !== 'string' || !email || !stripeCustomerId || !stripeSubscriptionId) return null;
  return { uid, email, stripeCustomerId, stripeSubscriptionId };
}

export function canGrantPaidSubscription(checkout: NonNullable<ReturnType<typeof paidCheckout>>, subscription: { id: unknown; customer: unknown; status: unknown }): boolean {
  return subscription.id === checkout.stripeSubscriptionId &&
    stripeId(subscription.customer) === checkout.stripeCustomerId &&
    subscription.status === 'active';
}

export function matchesCancellation(current: { plan?: unknown; stripeCustomerId?: unknown; stripeSubscriptionId?: unknown } | undefined, customerId: string, subscriptionId: string): boolean {
  return current?.plan === 'premium' && current.stripeCustomerId === customerId &&
    current.stripeSubscriptionId === subscriptionId;
}
