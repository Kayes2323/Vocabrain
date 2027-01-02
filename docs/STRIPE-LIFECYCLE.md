# Stripe lifecycle checks

This release requires a paid subscription checkout and an active matching Stripe subscription before granting Premium. Cancellation only updates a Firestore subscription record if both IDs still match inside a transaction. It does not change pricing or create charges.

Local synthetic fixtures: `npx tsx scripts/test-subscription-events.ts`.

Remaining sandbox verification (use separate test Stripe keys, signing secret and isolated Firebase project):
- Successful card checkout -> verified webhook -> Premium.
- Declined/abandoned payment -> no upgrade.
- Duplicate and out-of-order events -> no access change from an old cancellation; verify old checkout replay and concurrent delivery.
- Cancellation -> matching plan becomes Free; new subscription stays Premium.
- Renewal, failed invoice, subscription update, retry, customer identity and duplicate checkout handling need a separate integration exercise.
- Verify endpoint configuration for checkout.session.completed, customer.subscription.deleted and (if delayed methods are enabled) checkout.session.async_payment_succeeded. Never use a live charge for tests.

Cambridge content audit: existing builder marks publisher content licensed. Owner has stated permission for content and audio; independent license documentation and scope/transfer terms are not verified in this review. Do not change existing mock materials; retain publisher permission documents for future diligence.
