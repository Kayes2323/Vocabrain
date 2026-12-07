// Server-side entitlement writes — Admin SDK ONLY (Master Spec P0-03).
//
// This module is server-only: it imports lib/firebase-admin, which reads the
// service-account credentials. Never import it from client code.
//
// NOTE on spec location: P0-03 names lib/subscription-service.ts for these
// functions, but that file is imported by the client AuthProvider — putting
// the Admin SDK there would pull server credentials into the browser bundle.
// The functions therefore live here; the client file keeps only its read-side
// helpers (getOrCreateSubscription / hasPremiumAccess) and the two modules
// share one document shape, documented below.
//
// Document shape — subscriptions/{uid}:
//   userId, email, plan ('free' | 'premium'),
//   status ('active' | 'trialing' | 'cancelled' | 'past_due' | 'expired' | 'refunded'),
//   source ('stripe' | 'sslcommerz' | 'aamarpay' | 'free_trial'),
//   startedAt, expiresAt (explicit expiry — an expired grant is NOT premium),
//   stripeCustomerId?, stripeSubscriptionId?, providerPaymentId? (gateway ref),
//   trialGrantedAt? (once a free trial was ever granted — one trial per user),
//   endedAt?, endReason? ('cancelled' | 'expired' | 'refunded' | 'payment_failed'),
//   createdAt, updatedAt.
//
// Idempotency — paymentEvents/{provider}:{eventId}: every gateway event is
// recorded once; a retried/delivered-twice event returns 'duplicate' and
// writes nothing a second time. The event check and the entitlement write run
// in the SAME Firestore transaction, so a crash between them cannot double-apply.
import { FieldValue, Timestamp, type DocumentData } from 'firebase-admin/firestore';
import { getAdminDb } from '@/lib/firebase-admin';
import { getTrialDays, trialExpiryDate } from './premium/payments-gate';

export type EntitlementSource = 'stripe' | 'sslcommerz' | 'aamarpay' | 'free_trial';
export type SubscriptionStatus = 'active' | 'trialing' | 'cancelled' | 'past_due' | 'expired' | 'refunded';
export type EndReason = 'cancelled' | 'expired' | 'refunded' | 'payment_failed';

export interface ServerSubscription {
  userId: string;
  email: string;
  plan: 'free' | 'premium';
  status: SubscriptionStatus;
  source: EntitlementSource | null;
  startedAt: Date | null;
  expiresAt: Date | null;
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
  providerPaymentId?: string;
  trialGrantedAt: Date | null;
  endedAt: Date | null;
  endReason: EndReason | null;
}

export type UpgradeResult = { status: 'upgraded' | 'duplicate'; expiresAt: Date | null };
export type DowngradeResult = { status: 'downgraded' | 'duplicate' | 'already_free' | 'no_subscription' };
export type TrialGrantResult =
  | { status: 'granted'; expiresAt: Date; trialDays: number }
  | { status: 'already_premium'; expiresAt: Date | null }
  | { status: 'trial_already_used' };

/** Pure helper (unit-testable): the paymentEvents document id for an event. */
export function buildEventDocId(provider: string, eventId: string): string {
  return `${provider}:${eventId}`;
}

/** Pure helper: expiry for a paid grant of `durationDays` from `from`. */
export function paidExpiryDate(from: Date, durationDays: number): Date {
  return new Date(from.getTime() + durationDays * 24 * 60 * 60 * 1000);
}

/**
 * Pure helper: may this user be granted a free trial?
 * One trial per user, ever: a previous trial (trialGrantedAt set) is never
 * re-granted, and a currently-premium user needs no trial.
 */
export function canGrantTrial(
  existing: ServerSubscription | null,
  now: Date = new Date(),
): 'grant' | 'already_premium' | 'trial_already_used' {
  if (existing && existing.plan === 'premium' && (!existing.expiresAt || existing.expiresAt > now)) {
    return 'already_premium';
  }
  if (existing && existing.trialGrantedAt) return 'trial_already_used';
  return 'grant';
}

function toDate(value: unknown): Date | null {
  if (value instanceof Timestamp) return value.toDate();
  if (value instanceof Date) return value;
  return null;
}

function toServerSubscription(userId: string, data: DocumentData): ServerSubscription {
  return {
    userId,
    email: typeof data.email === 'string' ? data.email : '',
    plan: data.plan === 'premium' ? 'premium' : 'free',
    status: (data.status as SubscriptionStatus) ?? (data.plan === 'premium' ? 'active' : 'expired'),
    source: (data.source as EntitlementSource) ?? null,
    startedAt: toDate(data.startedAt),
    expiresAt: toDate(data.expiresAt),
    stripeCustomerId: typeof data.stripeCustomerId === 'string' ? data.stripeCustomerId : undefined,
    stripeSubscriptionId: typeof data.stripeSubscriptionId === 'string' ? data.stripeSubscriptionId : undefined,
    providerPaymentId: typeof data.providerPaymentId === 'string' ? data.providerPaymentId : undefined,
    trialGrantedAt: toDate(data.trialGrantedAt),
    endedAt: toDate(data.endedAt),
    endReason: (data.endReason as EndReason) ?? null,
  };
}

/** Reads subscriptions/{uid} server-side; null when the user has no document. */
export async function getSubscriptionDoc(userId: string): Promise<ServerSubscription | null> {
  const snap = await getAdminDb().collection('subscriptions').doc(userId).get();
  if (!snap.exists) return null;
  return toServerSubscription(userId, snap.data() as DocumentData);
}

/** Finds the owner of a Stripe customer id (for refund events, which carry no uid). */
export async function findUserIdByStripeCustomerId(stripeCustomerId: string): Promise<string | null> {
  const snap = await getAdminDb()
    .collection('subscriptions')
    .where('stripeCustomerId', '==', stripeCustomerId)
    .limit(1)
    .get();
  if (snap.empty) return null;
  return snap.docs[0].id;
}

export interface UpgradeInput {
  userId: string;
  email: string;
  source: EntitlementSource;
  /** Defaults: 'trialing' for free_trial, 'active' otherwise. */
  status?: SubscriptionStatus;
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
  /** Gateway payment/transaction reference (SSLCOMMERZ tran_id, aamarPay txn id…). */
  providerPaymentId?: string;
  /** Exact period end from the gateway; preferred when known. */
  currentPeriodEnd?: Date;
  /** Fallback when the gateway gives no period end: grant lasts this many days. */
  durationDays?: number;
  /** Gateway event id for idempotency (e.g. Stripe event id, provider 'stripe'). */
  providerEventId?: string;
}

/**
 * Writes a premium entitlement. A second call with the same providerEventId is
 * a no-op returning { status: 'duplicate' } — it never creates a second grant.
 * Re-upgrading the same user overwrites the one subscriptions/{uid} document
 * (no duplicate subscription documents can exist for one user).
 */
export async function upgradeToPremium(input: UpgradeInput): Promise<UpgradeResult> {
  const db = getAdminDb();
  const now = new Date();
  const expiresAt =
    input.currentPeriodEnd ??
    (input.durationDays !== undefined
      ? paidExpiryDate(now, input.durationDays)
      : input.source === 'free_trial'
        ? trialExpiryDate(now, getTrialDays())
        : null);
  const status: SubscriptionStatus =
    input.status ?? (input.source === 'free_trial' ? 'trialing' : 'active');

  return db.runTransaction(async (tx) => {
    if (input.providerEventId) {
      const eventRef = db.collection('paymentEvents').doc(buildEventDocId(input.source, input.providerEventId));
      if ((await tx.get(eventRef)).exists) return { status: 'duplicate' as const, expiresAt };
      tx.set(eventRef, {
        provider: input.source,
        eventId: input.providerEventId,
        type: 'upgrade',
        userId: input.userId,
        processedAt: FieldValue.serverTimestamp(),
      });
    }

    const ref = db.collection('subscriptions').doc(input.userId);
    const existing = await tx.get(ref);
    const data: Record<string, unknown> = {
      userId: input.userId,
      email: input.email,
      plan: 'premium',
      status,
      source: input.source,
      startedAt: existing.exists ? (existing.data() as DocumentData).startedAt ?? Timestamp.fromDate(now) : Timestamp.fromDate(now),
      expiresAt: expiresAt ? Timestamp.fromDate(expiresAt) : null,
      updatedAt: FieldValue.serverTimestamp(),
      // A new grant clears any previous end record.
      endedAt: FieldValue.delete(),
      endReason: FieldValue.delete(),
    };
    if (input.stripeCustomerId) data.stripeCustomerId = input.stripeCustomerId;
    if (input.stripeSubscriptionId) data.stripeSubscriptionId = input.stripeSubscriptionId;
    if (input.providerPaymentId) data.providerPaymentId = input.providerPaymentId;
    if (input.source === 'free_trial') data.trialGrantedAt = Timestamp.fromDate(now);
    if (!existing.exists) data.createdAt = FieldValue.serverTimestamp();
    tx.set(ref, data, { merge: true });
    return { status: 'upgraded' as const, expiresAt };
  });
}

export interface DowngradeInput {
  userId: string;
  reason: EndReason;
  providerEventId?: string;
  /** Provider of the event, for the idempotency record (default 'stripe'). */
  provider?: EntitlementSource;
}

/**
 * Returns a user to free. Stripe/customer fields are KEPT for audit — only
 * the plan/status change. Downgrading a free user, or a user with no document,
 * is a no-op, not an error. Same-event redelivery returns 'duplicate'.
 */
export async function downgradeToFree(input: DowngradeInput): Promise<DowngradeResult> {
  const db = getAdminDb();
  const provider = input.provider ?? 'stripe';
  const status: SubscriptionStatus =
    input.reason === 'refunded' ? 'refunded' : input.reason === 'expired' ? 'expired' : 'cancelled';

  return db.runTransaction(async (tx) => {
    if (input.providerEventId) {
      const eventRef = db.collection('paymentEvents').doc(buildEventDocId(provider, input.providerEventId));
      if ((await tx.get(eventRef)).exists) return { status: 'duplicate' as const };
      tx.set(eventRef, {
        provider,
        eventId: input.providerEventId,
        type: 'downgrade',
        userId: input.userId,
        reason: input.reason,
        processedAt: FieldValue.serverTimestamp(),
      });
    }

    const ref = db.collection('subscriptions').doc(input.userId);
    const existing = await tx.get(ref);
    if (!existing.exists) return { status: 'no_subscription' as const };
    if ((existing.data() as DocumentData).plan !== 'premium') return { status: 'already_free' as const };
    tx.set(
      ref,
      {
        plan: 'free',
        status,
        endedAt: Timestamp.fromDate(new Date()),
        endReason: input.reason,
        updatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true },
    );
    return { status: 'downgraded' as const };
  });
}

/**
 * Grants a fixed-length, NON-CONVERTING free trial through the same
 * upgradeToPremium path as a paid grant (source 'free_trial', explicit expiry).
 * One trial per user, ever. The trial never auto-charges and never converts
 * to a paid plan on its own — when it expires the user is free again.
 */
export async function grantFreeTrial(input: { userId: string; email: string }): Promise<TrialGrantResult> {
  const db = getAdminDb();
  const now = new Date();
  const trialDays = getTrialDays();
  const expiresAt = trialExpiryDate(now, trialDays);

  return db.runTransaction(async (tx) => {
    const ref = db.collection('subscriptions').doc(input.userId);
    const existing = await tx.get(ref);
    const current = existing.exists ? toServerSubscription(input.userId, existing.data() as DocumentData) : null;
    const decision = canGrantTrial(current, now);
    if (decision === 'already_premium') return { status: 'already_premium' as const, expiresAt: current?.expiresAt ?? null };
    if (decision === 'trial_already_used') return { status: 'trial_already_used' as const };
    tx.set(
      ref,
      {
        userId: input.userId,
        email: input.email,
        plan: 'premium',
        status: 'trialing' as SubscriptionStatus,
        source: 'free_trial' as EntitlementSource,
        startedAt: Timestamp.fromDate(now),
        expiresAt: Timestamp.fromDate(expiresAt),
        trialGrantedAt: Timestamp.fromDate(now),
        createdAt: existing.exists ? (existing.data() as DocumentData).createdAt ?? FieldValue.serverTimestamp() : FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
        endedAt: FieldValue.delete(),
        endReason: FieldValue.delete(),
      },
      { merge: true },
    );
    return { status: 'granted' as const, expiresAt, trialDays };
  });
}

/**
 * Records a processed gateway event. Returns 'duplicate' when the same
 * provider+event id was already recorded — the caller must then do nothing.
 */
export async function markEventProcessed(
  provider: string,
  eventId: string,
  type: string,
): Promise<'processed' | 'duplicate'> {
  const db = getAdminDb();
  return db.runTransaction(async (tx) => {
    const ref = db.collection('paymentEvents').doc(buildEventDocId(provider, eventId));
    if ((await tx.get(ref)).exists) return 'duplicate' as const;
    tx.set(ref, { provider, eventId, type, processedAt: FieldValue.serverTimestamp() });
    return 'processed' as const;
  });
}
