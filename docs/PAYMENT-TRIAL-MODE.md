# Payment + FREE TRIAL mode

Phase 1 P0 (Master Spec §3, §4 P0-01–P0-08). The payment/premium system is
fully built in code, but **no real money is taken now**. The product runs in
FREE TRIAL mode.

## The trial gate — one flag

| Flag | Meaning |
|---|---|
| `PAYMENTS_ENABLED` (server) | `false` = charging OFF (default, every environment). `true` = charging allowed. |
| `NEXT_PUBLIC_PAYMENTS_ENABLED` (client) | Mirror for UI copy only. It never authorises anything. |

Every charging entry point — Stripe checkout (`/api/stripe/checkout`), the
local-gateway IPN route (`/api/payments/ipn/[provider]`) — checks
`PAYMENTS_ENABLED` on the server **before doing anything** and answers
`503 { error: 'charging_disabled', trialMode: true }` while the gate is
closed. Hiding the button is not the gate; the server check is.

## What a free trial is

- Visible to everyone: Premium and **"Start Free Trial"** are shown to all users.
- Any **signed-in** user can start one (POST `/api/premium/trial`, Firebase
  ID token required). Guests cannot — a trial is a real entitlement tied to
  an account.
- The grant goes through the **same** `upgradeToPremium` path as a paid
  grant (`lib/subscription-server.ts`), with `source: 'free_trial'` and an
  explicit `expiresAt`. Trial and paid entitlements are one system.
- Length: `MINO_TRIAL_DAYS` env, default **30 days**. **TBD — the user has
  not confirmed the trial length yet**; 30 is the current default, not a
  decided product promise.
- **Non-converting:** the trial never auto-charges and never converts to a
  paid plan on its own. When it expires the user is free again
  (expiry is enforced server-side by `hasPremiumAccessServer`).
- **One trial per user, ever.** A second trial is refused with
  `409 trial_already_used`. An already-premium user gets `alreadyPremium`.
- No auto-renewal is promised anywhere — not in copy, not in code.

## How charging is enabled later (separate, user-approved step)

1. User decides to go to payment.
2. P0 acceptance criteria pass on a preview deploy with **test-mode** payments.
3. The user explicitly approves the flip (never bundled into a code PR or deploy).
4. `PAYMENTS_ENABLED=true` is set **only in production**.
5. Trial-to-paid conversion terms, if any, are defined and approved by the
   user at that step — not in Phase 1.

## Prices

- **Stripe (test mode only):** monthly USD $4.99 (499¢), yearly USD $39.99
  (3999¢), card-only USD — unchanged from before P0. These are the Stripe
  test-mode prices, **not** the Bangladesh price.
- **BDT prepaid (30-day / 365-day):** amounts are **TBD — the user has not
  confirmed any BDT price**. `lib/premium/pricing.ts` keeps `amountBDT: null`
  until the user confirms a price. Never invent a BDT price.
- **Provider choice (BDT):** SSLCOMMERZ first vs aamarPay — TBD until
  merchant quotes are in. Stripe is not the main gateway for Bangladesh
  (a foreign Stripe account needs an entity, tax ID, location, phone and
  bank in a supported country). Never use a borrowed or fake account.

## Entitlements (server-side, Admin SDK)

- `lib/firebase-admin.ts` — Admin SDK bootstrap (server only). Credentials
  from `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`,
  `FIREBASE_PRIVATE_KEY` (one line, literal `\n`). No secret is ever in code.
- `lib/subscription-server.ts` — `upgradeToPremium` / `downgradeToFree` /
  `grantFreeTrial` / `markEventProcessed`. Writes `subscriptions/{uid}`
  (`plan`, `status`, `source`, `startedAt`, `expiresAt`, gateway refs,
  `trialGrantedAt`, `endedAt`/`endReason`). Stripe/customer fields are kept
  on downgrade for audit.
- Idempotency: `paymentEvents/{provider}:{eventId}` — a redelivered event
  returns `'duplicate'` and writes nothing twice. The event record and the
  entitlement write happen in one Firestore transaction.
- `lib/premium/access-server.ts` — `hasPremiumAccessServer`: plan premium +
  unexpired + status in (`active`, `trialing`, `cancelled`, `past_due`).
  `cancelled`/`past_due` keep premium **until the paid period ends** (grace);
  `expired`/`refunded` never count. Admin email is always premium.
- Firestore rules already block client self-upgrade
  (`firestore.rules`: `subscriptions/{uid}` create only `plan: 'free'`,
  update/delete `false`). Verified in P0 — no rule change was needed.

## Webhook / IPN behaviour

- Stripe webhook (`/api/stripe/webhook/route.ts`): signature verified on
  every request (no secret → 503, bad signature → 400). `checkout.session.completed`
  → upgrade (period end from the subscription, else plan length);
  `customer.subscription.updated` active/trialing → extend, canceled/
  past_due/unpaid → grace until period end; `customer.subscription.deleted`
  → downgrade (`cancelled`); `charge.refunded` → downgrade (`refunded`);
  unknown event → logged, 200, no write. Test mode only in Phase 1.
- Checkout (`/api/stripe/checkout/route.ts`): identity only from the
  verified Firebase ID token (`Authorization: Bearer`). Body `userId`
  mismatch → 403; body email ignored. Gate closed → 503, no Stripe call.
- Local gateways (`/api/payments/ipn/[provider]`, `lib/payments/`):
  skeleton only, behind the same gate. Each IPN is re-validated
  server-side against the gateway (SSLCOMMERZ: `val_id` validation API;
  aamarPay: Search Transaction API) — the POST alone is never trusted.
  Provider unconfigured → 503 `provider_not_configured`.

## Local gateway merchant onboarding (NOT done — verify first)

Recorded from published sources; **verify from the official source before
relying on any figure**, and bring the decision back to the user. If
onboarding costs money, it is not paid in Phase 1.

| | SSLCOMMERZ (first) | aamarPay |
|---|---|---|
| Published setup fee | ৳25,500 | On enquiry |
| Published transaction fee | 2.5% | bKash/Nagad 2%, card 2.55% |
| Settlement timing | Verify | Verify |
| Sandbox | Available | Available |
| Status | No merchant account; skeleton only | No merchant account; skeleton only |

## Speaking band fix (P1-01, landed with P0)

Pronunciation cannot be judged from a transcript, so a transcript-only
Speaking assessment now has **no overall Speaking Band** (`task.band` and
`overall` are `null`, notes include `transcript-only` + `no-overall-band`).
The UI shows the 3 assessable criteria only. `criteriaBand` is unchanged
(Writing still averages its judged criteria); the rule lives in
`resolveSpeakingBand` (`lib/ielts/feedback.ts`). All AI bands are
**AI estimates (±0.5)**, never official scores. (Note: the word-mission
assessor in `lib/ai/server/assess/mission.ts` already excludes Pronunciation
from its criteria and labels its score `transcript-only` /
`no-pronunciation`; its 3-criterion mission score is a different surface
from a full Speaking Band and was left unchanged — follow-up if the UI
presents it as a band.)

## Tests

- `pnpm test:payment-premium` — gate on/off, trial days, pricing (USD +
  BDT TBD), idempotency keys, trial-grant rules, server + client access
  (incl. grace + expiry), speaking-band null rule, checkout auth rule,
  order-id round-trip. No network, no Stripe, no Firebase, no secrets.
- `pnpm test:assess` — updated speaking test now asserts `overall: null`
  for transcript-only assessment.
- CI (`.github/workflows/ci.yml`): install, `tsc --noEmit`, `pnpm build`,
  `test-payment-premium` on PRs and pushes to `main`.

## What is still NOT done

- No merchant account (SSLCOMMERZ / aamarPay) — IPN live test impossible
  until onboarding is complete and approved.
- No live Stripe test-mode webhook run against a preview deploy (needs
  Stripe CLI + preview URL; do it before flipping the gate).
- `next.config.mjs` still has `typescript.ignoreBuildErrors: true` — see the
  P0 report: `tsc --noEmit` has 1 pre-existing error
  (`scripts/e2e/mino-rig.e2e.ts` cannot find module `sharp`), so the flag
  was kept per the brief's rule (remove only at 0 errors). Fix that error
  (or the missing `sharp` dev dependency) and remove the flag in a follow-up.
- Expired-trial/paid sweep: expiry is enforced on read; no scheduled job
  writes `downgradeToFree(reason: 'expired')` yet.
- Cambridge 19/20/21 are NOT part of premium anywhere (verbatim text, no
  licence proof, no listening audio) — never sell them as included content.
