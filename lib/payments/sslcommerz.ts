// SSLCOMMERZ IPN / validation skeleton (Master Spec P0-08).
//
// Published merchant terms (verify before relying on them — see
// docs/PAYMENT-TRIAL-MODE.md): setup ৳25,500 + 2.5% per transaction.
// Merchant onboarding is NOT complete: no store id / password exists, so
// every call below throws NotConfiguredError until onboarding is done.
//
// Validation discipline (per SSLCOMMERZ docs): an IPN POST alone is never
// trusted. The `val_id` from the IPN must be re-validated server-side
// against the validation API, and the returned amount / currency / tran_id
// must match our order before any entitlement is written.
import {
  NotConfiguredError,
  parseOrderUserId,
  type IpnOutcome,
  type LocalProviderId,
  type PaymentProvider,
  type VerifiedPayment,
} from './types';

export const SSLCOMMERZ_ID: LocalProviderId = 'sslcommerz';

function config(): { storeId: string; storePassword: string; sandbox: boolean; missing: string[] } {
  const storeId = process.env.SSLCOMMERZ_STORE_ID ?? '';
  const storePassword = process.env.SSLCOMMERZ_STORE_PASSWORD ?? '';
  const sandbox = process.env.SSLCOMMERZ_SANDBOX !== 'false';
  const missing = [
    !storeId ? 'SSLCOMMERZ_STORE_ID' : null,
    !storePassword ? 'SSLCOMMERZ_STORE_PASSWORD' : null,
  ].filter((x): x is string => x !== null);
  return { storeId, storePassword, sandbox, missing };
}

export function isSslcommerzConfigured(): boolean {
  return config().missing.length === 0;
}

export function assertSslcommerzConfigured(): void {
  const { missing } = config();
  if (missing.length > 0) throw new NotConfiguredError('sslcommerz', missing);
}

function validationUrl(sandbox: boolean): string {
  return sandbox
    ? 'https://sandbox.sslcommerz.com/validator/api/validationserverAPI.php'
    : 'https://securepay.sslcommerz.com/validator/api/validationserverAPI.php';
}

function mapStatus(status: string): IpnOutcome {
  if (status === 'VALID' || status === 'VALIDATED') return 'success';
  if (status === 'FAILED') return 'failed';
  if (status === 'CANCELLED') return 'cancelled';
  return 'failed';
}

/**
 * Server-side validation of an SSLCOMMERZ IPN: calls the validation API
 * with the IPN's val_id and checks the gateway's own answer. Returns null
 * when the gateway says the transaction is not valid (or unreachable) —
 * the caller must reject the IPN and write nothing.
 */
export async function validateSslcommerzTransaction(valId: string): Promise<VerifiedPayment | null> {
  assertSslcommerzConfigured();
  const { storeId, storePassword, sandbox } = config();
  const url = new URL(validationUrl(sandbox));
  url.searchParams.set('val_id', valId);
  url.searchParams.set('store_id', storeId);
  url.searchParams.set('store_passwd', storePassword);
  url.searchParams.set('v', '1');
  url.searchParams.set('format', 'json');
  const res = await fetch(url.toString(), { method: 'GET' });
  if (!res.ok) return null;
  const data = (await res.json()) as {
    status?: string;
    tran_id?: string;
    amount?: string;
    currency?: string;
    value_a?: string;
  };
  if (data.status !== 'VALID' && data.status !== 'VALIDATED') return null;
  if (!data.tran_id) return null;
  const amount = Number.parseFloat(data.amount ?? '');
  if (!Number.isFinite(amount)) return null;
  return {
    provider: 'sslcommerz',
    transactionId: data.tran_id,
    orderId: data.tran_id,
    userId: parseOrderUserId(data.tran_id),
    amount,
    currency: data.currency ?? 'BDT',
    status: mapStatus(data.status),
    plan: data.value_a === 'yearly' ? 'yearly' : data.value_a === 'monthly' ? 'monthly' : null,
  };
}

export const sslcommerzProvider: PaymentProvider = {
  id: 'sslcommerz',
  isConfigured: isSslcommerzConfigured,
  assertConfigured: assertSslcommerzConfigured,
  async verifyIpn(payload: Record<string, string>): Promise<VerifiedPayment | null> {
    const valId = payload.val_id;
    if (!valId) return null;
    const verified = await validateSslcommerzTransaction(valId);
    if (!verified) return null;
    // The IPN's own tran_id must match the validated one — never trust the POST alone.
    if (payload.tran_id && payload.tran_id !== verified.transactionId) return null;
    return verified;
  },
};
