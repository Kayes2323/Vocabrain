/** Payment + Premium (P0) checks — no network, no Stripe, no Firebase, no secrets. Run: pnpm test:payment-premium */
import assert from 'node:assert/strict';
import { getTrialDays, isPaymentsEnabled, isPaymentsEnabledClient, trialExpiryDate } from '../lib/premium/payments-gate';
import { getPlan, PREPAID_PLANS, STRIPE_PLANS } from '../lib/premium/pricing';
import { bodyUserIdMatchesToken, parseBearerToken } from '../lib/premium/auth';
import { buildEventDocId, canGrantTrial, paidExpiryDate, type ServerSubscription } from '../lib/subscription-server';
import { hasPremiumAccessServer, isSubscriptionExpired } from '../lib/premium/access-server';
import { hasPremiumAccess, type UserSubscription } from '../lib/subscription-service';
import { criteriaBand, resolveSpeakingBand, type CriterionFeedback } from '../lib/ielts/feedback';
import { buildOrderId, parseOrderUserId } from '../lib/payments/types';

let passed = 0;
const test = (name: string, fn: () => void) => {
  try {
    fn();
    passed++;
    console.log(`PASS ${name}`);
  } catch (e) {
    console.log(`FAIL ${name}\n  ${(e as Error).message}`);
    process.exitCode = 1;
  }
};

const sub = (over: Partial<ServerSubscription> = {}): ServerSubscription => ({
  userId: 'u1',
  email: 'student@example.com',
  plan: 'premium',
  status: 'active',
  source: 'stripe',
  startedAt: new Date('2026-12-01T00:00:00Z'),
  expiresAt: new Date('2027-01-01T00:00:00Z'),
  trialGrantedAt: null,
  endedAt: null,
  endReason: null,
  ...over,
});
const NOW = new Date('2026-12-07T12:00:00Z');

function main() {
  // 1. Trial gate: charging is OFF by default, on only with an explicit 'true'.
  test('gate: PAYMENTS_ENABLED defaults to closed (charging off)', () => {
    delete process.env.PAYMENTS_ENABLED;
    assert.equal(isPaymentsEnabled(), false);
    process.env.PAYMENTS_ENABLED = 'false';
    assert.equal(isPaymentsEnabled(), false);
    process.env.PAYMENTS_ENABLED = 'yes';
    assert.equal(isPaymentsEnabled(), false);
    process.env.PAYMENTS_ENABLED = 'true';
    assert.equal(isPaymentsEnabled(), true);
    delete process.env.PAYMENTS_ENABLED;
  });
  test('gate: client mirror NEXT_PUBLIC_PAYMENTS_ENABLED defaults to closed', () => {
    delete process.env.NEXT_PUBLIC_PAYMENTS_ENABLED;
    assert.equal(isPaymentsEnabledClient(), false);
    process.env.NEXT_PUBLIC_PAYMENTS_ENABLED = 'true';
    assert.equal(isPaymentsEnabledClient(), true);
    delete process.env.NEXT_PUBLIC_PAYMENTS_ENABLED;
  });

  // 2. Trial length: configurable, default 30, clamped 1..90, invalid -> 30.
  test('trial days: default 30, env override, invalid and out-of-range clamped', () => {
    delete process.env.MINO_TRIAL_DAYS;
    assert.equal(getTrialDays(), 30);
    process.env.MINO_TRIAL_DAYS = '14';
    assert.equal(getTrialDays(), 14);
    process.env.MINO_TRIAL_DAYS = 'abc';
    assert.equal(getTrialDays(), 30);
    process.env.MINO_TRIAL_DAYS = '0';
    assert.equal(getTrialDays(), 30);
    process.env.MINO_TRIAL_DAYS = '200';
    assert.equal(getTrialDays(), 90);
    delete process.env.MINO_TRIAL_DAYS;
    const from = new Date('2026-12-07T00:00:00Z');
    assert.equal(trialExpiryDate(from, 30).toISOString(), '2027-01-06T00:00:00.000Z');
  });

  // 3. Pricing: USD Stripe prices unchanged; BDT amounts are TBD (null, never invented).
  test('pricing: USD monthly $4.99 / yearly $39.99, unknown plan is null', () => {
    assert.equal(STRIPE_PLANS.monthly.amountMinor, 499);
    assert.equal(STRIPE_PLANS.yearly.amountMinor, 3999);
    assert.equal(getPlan('monthly')?.durationDays, 30);
    assert.equal(getPlan('yearly')?.durationDays, 365);
    assert.equal(getPlan('bogus'), null);
    assert.equal(getPlan(undefined), null);
  });
  test('pricing: BDT prepaid amounts are TBD (null) — no invented price', () => {
    assert.equal(PREPAID_PLANS.length, 2);
    for (const p of PREPAID_PLANS) assert.equal(p.amountBDT, null);
    assert.deepEqual(PREPAID_PLANS.map((p) => p.durationDays), [30, 365]);
  });

  // 4. Idempotency: event doc ids are provider-scoped and distinct per event.
  test('idempotency: buildEventDocId is provider-scoped and distinct', () => {
    assert.equal(buildEventDocId('stripe', 'evt_1'), 'stripe:evt_1');
    assert.notEqual(buildEventDocId('stripe', 'evt_1'), buildEventDocId('sslcommerz', 'evt_1'));
    assert.notEqual(buildEventDocId('stripe', 'evt_1'), buildEventDocId('stripe', 'evt_2'));
  });

  // 5. Trial grant rules: one trial per user, never re-granted; premium users need none.
  test('trial grant: new user can start; premium user already has it; used trial never repeats', () => {
    assert.equal(canGrantTrial(null, NOW), 'grant');
    assert.equal(canGrantTrial(sub({}), NOW), 'already_premium');
    assert.equal(canGrantTrial(sub({ plan: 'free', status: 'expired', trialGrantedAt: new Date('2026-11-01T00:00:00Z'), expiresAt: new Date('2026-12-01T00:00:00Z') }), NOW), 'trial_already_used');
    // Paid grant expired, never had a trial: still eligible for the one trial.
    assert.equal(canGrantTrial(sub({ plan: 'free', status: 'expired', source: 'stripe', expiresAt: new Date('2026-12-01T00:00:00Z') }), NOW), 'grant');
  });
  test('trial grant: paid expiry helper adds exact days', () => {
    assert.equal(paidExpiryDate(new Date('2026-12-07T00:00:00Z'), 30).toISOString(), '2027-01-06T00:00:00.000Z');
  });

  // 6. Server access: expiry is enforced; cancelled/past_due keep grace until expiry.
  test('server access: active premium ok; expired, refunded and free are not', () => {
    assert.equal(hasPremiumAccessServer(sub({}), NOW), true);
    assert.equal(hasPremiumAccessServer(null, NOW), false);
    assert.equal(hasPremiumAccessServer(sub({ plan: 'free' }), NOW), false);
    assert.equal(hasPremiumAccessServer(sub({ expiresAt: new Date('2026-12-01T00:00:00Z') }), NOW), false);
    assert.equal(hasPremiumAccessServer(sub({ status: 'expired' }), NOW), false);
    assert.equal(hasPremiumAccessServer(sub({ status: 'refunded' }), NOW), false);
    assert.equal(isSubscriptionExpired(sub({ expiresAt: new Date('2026-12-01T00:00:00Z') }), NOW), true);
    assert.equal(isSubscriptionExpired(sub({}), NOW), false);
  });
  test('server access: cancelled/past_due keep premium until period end (grace)', () => {
    assert.equal(hasPremiumAccessServer(sub({ status: 'cancelled' }), NOW), true);
    assert.equal(hasPremiumAccessServer(sub({ status: 'past_due' }), NOW), true);
    assert.equal(hasPremiumAccessServer(sub({ status: 'cancelled', expiresAt: new Date('2026-12-01T00:00:00Z') }), NOW), false);
  });
  test('server access: admin email is premium even on a free plan', () => {
    assert.equal(hasPremiumAccessServer(sub({ plan: 'free', email: 'aakayes99@gmail.com' }), NOW), true);
  });

  // 7. Client access mirrors the server rule (display gating only).
  test('client access: premium ok, expired premium and free are not, admin ok', () => {
    const clientSub = (over: Partial<UserSubscription> = {}): UserSubscription => ({
      userId: 'u1', email: 'student@example.com', plan: 'premium', isAdmin: false, ...over,
    });
    assert.equal(hasPremiumAccess(null), false);
    assert.equal(hasPremiumAccess(clientSub({})), true);
    assert.equal(hasPremiumAccess(clientSub({ plan: 'free' })), false);
    assert.equal(hasPremiumAccess(clientSub({ expiresAt: '2026-12-01T00:00:00Z' })), false);
    assert.equal(hasPremiumAccess(clientSub({ status: 'refunded' })), false);
    assert.equal(hasPremiumAccess(clientSub({ plan: 'free', isAdmin: true })), true);
    // A trial grant is a real entitlement: unexpired free_trial is premium.
    assert.equal(hasPremiumAccess(clientSub({ source: 'free_trial', expiresAt: '2027-01-06T00:00:00Z' })), true);
  });

  // 8. Speaking band: no overall band without Pronunciation; criteriaBand itself unchanged.
  test('speaking band: transcript-only (Pronunciation null) has NO overall band', () => {
    const criteria: CriterionFeedback[] = [
      { criterion: 'Fluency & Coherence', band: 6, comment: 'ok' },
      { criterion: 'Lexical Resource', band: 6.5, comment: 'ok' },
      { criterion: 'Grammatical Range & Accuracy', band: 6, comment: 'ok' },
      { criterion: 'Pronunciation', band: null, comment: 'cannot be judged from a transcript' },
    ];
    assert.equal(resolveSpeakingBand(criteria, false), null);
    // criteriaBand itself still averages the judged criteria (Writing behaviour unchanged).
    assert.equal(criteriaBand(criteria), 6);
  });
  test('speaking band: with a real pronunciation score the 4-criteria mean applies', () => {
    const criteria: CriterionFeedback[] = [
      { criterion: 'Fluency & Coherence', band: 6, comment: 'ok' },
      { criterion: 'Lexical Resource', band: 6.5, comment: 'ok' },
      { criterion: 'Grammatical Range & Accuracy', band: 6, comment: 'ok' },
      { criterion: 'Pronunciation', band: 7, comment: 'ok' },
    ];
    assert.equal(resolveSpeakingBand(criteria, true), 6.5);
  });

  // 9. Checkout auth: token is the identity; body userId must match, body email ignored.
  test('checkout auth: bearer parsing and body userId match rule', () => {
    assert.equal(parseBearerToken(null), null);
    assert.equal(parseBearerToken('Token abc'), null);
    assert.equal(parseBearerToken('Bearer '), null);
    assert.equal(parseBearerToken('Bearer abc123'), 'abc123');
    assert.equal(bodyUserIdMatchesToken('uid1', undefined), true);
    assert.equal(bodyUserIdMatchesToken('uid1', 'uid1'), true);
    assert.equal(bodyUserIdMatchesToken('uid1', 'uid2'), false);
  });

  // 10. Local-gateway order references carry the uid (IPN user lookup).
  test('local payments: order id round-trips the firebase uid', () => {
    const orderId = buildOrderId('uidABC123', 1796000000000);
    assert.equal(orderId, 'mino_uidABC123_1796000000000');
    assert.equal(parseOrderUserId(orderId), 'uidABC123');
    assert.equal(parseOrderUserId('random-string'), null);
    assert.equal(parseOrderUserId('mino__123'), null);
  });
}

main();
console.log(`\n${passed} payment-premium checks passed`);
