// Local payment providers (Master Spec §3 + P0-08): SSLCOMMERZ first,
// aamarPay second. Stripe is NOT the main gateway for Bangladesh.
//
// SKELETON STATUS: these modules validate IPN/callback payloads and expose
// the config checks, but NO live transaction can run in Phase 1:
// - The whole charging path is behind the PAYMENTS_ENABLED gate (closed).
// - No merchant account exists yet — onboarding, fees and settlement must be
//   verified from the official source and approved by the user first.
// - Never use a borrowed or fake merchant account.
// - Field names and validation endpoints below follow each gateway's
//   published docs; confirm them against the merchant sandbox docs at
//   onboarding time — the live integration has NOT been tested against a
//   real merchant account (no credentials exist to test with).

export type LocalProviderId = 'sslcommerz' | 'aamarpay';

/** Thrown when a provider is called without merchant credentials configured. */
export class NotConfiguredError extends Error {
  readonly provider: LocalProviderId;
  constructor(provider: LocalProviderId, missing: string[]) {
    super(
      `Payment provider '${provider}' is not configured: missing ${missing.join(', ')}. ` +
        'Merchant onboarding is not complete — no merchant account, no live transaction. ' +
        'See docs/PAYMENT-TRIAL-MODE.md.',
    );
    this.name = 'NotConfiguredError';
    this.provider = provider;
  }
}

export type IpnOutcome = 'success' | 'failed' | 'refunded' | 'cancelled';

/** A validated IPN/callback: only ever produced after server-side verification. */
export interface VerifiedPayment {
  provider: LocalProviderId;
  /** Gateway transaction id (SSLCOMMERZ tran_id / aamarPay pg_txnid). */
  transactionId: string;
  /** Our order reference. Convention: `mino_<firebaseUid>_<unixMs>` — the uid is parsed from it. */
  orderId: string;
  /** Firebase uid parsed from orderId, or null when the reference is unparseable. */
  userId: string | null;
  amount: number;
  currency: string;
  status: IpnOutcome;
  /** 'monthly'|'yearly' when the order carried a plan, else null (defaults to 30 days). */
  plan: 'monthly' | 'yearly' | null;
}

export interface PaymentProvider {
  id: LocalProviderId;
  /** True when merchant credentials are present in the server environment. */
  isConfigured(): boolean;
  /** Throws NotConfiguredError naming the missing env vars. */
  assertConfigured(): void;
  /**
   * Validates an IPN/callback payload server-side against the gateway
   * (never trusts the payload alone). Throws NotConfiguredError when the
   * merchant account is not set up; returns null when the payload cannot
   * be verified (caller must reject it with 400 and write nothing).
   */
  verifyIpn(payload: Record<string, string>): Promise<VerifiedPayment | null>;
}

/** Pure helper (unit-testable): parse `mino_<uid>_<unixMs>` order references. */
export function parseOrderUserId(orderId: string): string | null {
  const match = /^mino_([A-Za-z0-9_-]+)_\d+$/.exec(orderId);
  return match ? match[1] : null;
}

/** Pure helper: build an order reference for a user (used at payment init). */
export function buildOrderId(userId: string, nowMs: number = Date.now()): string {
  return `mino_${userId}_${nowMs}`;
}
