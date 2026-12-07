// aamarPay IPN / verification skeleton (Master Spec P0-08).
//
// Published merchant terms (verify before relying on them — see
// docs/PAYMENT-TRIAL-MODE.md): bKash/Nagad 2%, card 2.55%, setup fee on
// enquiry. Merchant onboarding is NOT complete: no store id / signature key
// exists, so every call below throws NotConfiguredError until onboarding
// is done.
//
// Validation discipline: an IPN POST alone is never trusted. The
// transaction is re-checked server-side via aamarPay's Search Transaction
// API (by pg_txnid / merchant transaction id), and the returned amount,
// currency and status must match our order before any entitlement is
// written. Field names follow aamarPay's published IPN docs — confirm them
// against the merchant sandbox docs at onboarding time.
import {
  NotConfiguredError,
  parseOrderUserId,
  type LocalProviderId,
  type PaymentProvider,
  type VerifiedPayment,
} from './types';

export const AAMARPAY_ID: LocalProviderId = 'aamarpay';

function config(): { storeId: string; signatureKey: string; sandbox: boolean; missing: string[] } {
  const storeId = process.env.AAMARPAY_STORE_ID ?? '';
  const signatureKey = process.env.AAMARPAY_SIGNATURE_KEY ?? '';
  const sandbox = process.env.AAMARPAY_SANDBOX !== 'false';
  const missing = [
    !storeId ? 'AAMARPAY_STORE_ID' : null,
    !signatureKey ? 'AAMARPAY_SIGNATURE_KEY' : null,
  ].filter((x): x is string => x !== null);
  return { storeId, signatureKey, sandbox, missing };
}

export function isAamarpayConfigured(): boolean {
  return config().missing.length === 0;
}

export function assertAamarpayConfigured(): void {
  const { missing } = config();
  if (missing.length > 0) throw new NotConfiguredError('aamarpay', missing);
}

function searchUrl(sandbox: boolean): string {
  return sandbox
    ? 'https://sandbox.aamarpay.com/api/v1/trxcheck/request.php'
    : 'https://secure.aamarpay.com/api/v1/trxcheck/request.php';
}

/**
 * Server-side verification of an aamarPay transaction via the Search
 * Transaction API. Returns null when the gateway does not confirm a
 * successful payment for this transaction id — the caller must reject the
 * IPN and write nothing.
 */
export async function verifyAamarpayTransaction(
  transactionId: string,
  expectedAmount?: number,
): Promise<VerifiedPayment | null> {
  assertAamarpayConfigured();
  const { storeId, signatureKey, sandbox } = config();
  const url = new URL(searchUrl(sandbox));
  url.searchParams.set('request_id', transactionId);
  url.searchParams.set('store_id', storeId);
  url.searchParams.set('signature_key', signatureKey);
  url.searchParams.set('type', 'json');
  const res = await fetch(url.toString(), { method: 'GET' });
  if (!res.ok) return null;
  const data = (await res.json()) as {
    status_code?: string;
    pay_status?: string;
    amount?: string;
    currency?: string;
    mer_txnid?: string;
    pg_txnid?: string;
    opt_a?: string;
  };
  const paid = data.pay_status === 'Successful' || data.status_code === '2';
  if (!paid) return null;
  const amount = Number.parseFloat(data.amount ?? '');
  if (!Number.isFinite(amount)) return null;
  if (expectedAmount !== undefined && amount !== expectedAmount) return null;
  const orderId = data.mer_txnid ?? transactionId;
  return {
    provider: 'aamarpay',
    transactionId: data.pg_txnid ?? transactionId,
    orderId,
    userId: parseOrderUserId(orderId),
    amount,
    currency: data.currency ?? 'BDT',
    status: 'success',
    plan: data.opt_a === 'yearly' ? 'yearly' : data.opt_a === 'monthly' ? 'monthly' : null,
  };
}

export const aamarpayProvider: PaymentProvider = {
  id: 'aamarpay',
  isConfigured: isAamarpayConfigured,
  assertConfigured: assertAamarpayConfigured,
  async verifyIpn(payload: Record<string, string>): Promise<VerifiedPayment | null> {
    const transactionId = payload.pg_txnid ?? payload.mer_txnid;
    if (!transactionId) return null;
    const expectedAmount = payload.amount ? Number.parseFloat(payload.amount) : undefined;
    return verifyAamarpayTransaction(
      transactionId,
      expectedAmount !== undefined && Number.isFinite(expectedAmount) ? expectedAmount : undefined,
    );
  },
};
