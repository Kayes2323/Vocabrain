import assert from 'node:assert/strict';
import { devAccess, devEmails } from '../lib/ai/server/dev/access';
import { SCENARIOS, getScenario } from '../lib/ai/server/dev/scenarios';

let passed = 0;
async function test(name: string, fn: () => Promise<void> | void) {
  try { await fn(); passed++; console.log('PASS', name); } catch (e) { console.error('FAIL', name, e); process.exitCode = 1; }
}

(async () => {
  await test('only a listed AND verified email gets in (the list comes from the environment, never the code)', () => {
    const env = ' Owner@Example.com , second@example.com ';
    assert.deepEqual(devEmails(env), ['owner@example.com', 'second@example.com']);
    assert.deepEqual(devAccess({ email: 'OWNER@example.com', emailVerified: true }, env, false), { allowed: true });
    assert.deepEqual(devAccess({ email: 'owner@example.com', emailVerified: false }, env, false), { allowed: false, reason: 'not_verified' }, 'an unverified sign-up must not get in');
    assert.deepEqual(devAccess({ email: 'someone@example.com', emailVerified: true }, env, false), { allowed: false, reason: 'not_listed' });
    assert.deepEqual(devAccess({ emailVerified: true }, env, false), { allowed: false, reason: 'not_listed' }, 'no email, no access');
    assert.deepEqual(devAccess({ email: 'owner@example.com', emailVerified: true }, '', false), { allowed: false, reason: 'not_configured' }, 'nothing configured: closed for everyone');
    assert.deepEqual(devAccess({ email: 'owner@example.com', emailVerified: true }, undefined as unknown as string, false), { allowed: false, reason: 'not_configured' });
    assert.deepEqual(devAccess({ email: 'owner@example.com', emailVerified: false }, env, true), { allowed: true }, 'local emulator tokens are unsigned: verified flag not required there');
  });

  await test('the scenario list is complete, unique and honest about which ones use the AI', () => {
    const ids = SCENARIOS.map((s) => s.id);
    assert.equal(new Set(ids).size, ids.length);
    assert.ok(SCENARIOS.filter((s) => s.ai).length >= 8 && SCENARIOS.filter((s) => !s.ai).length >= 5);
    for (const need of ['mission-task-writing', 'mission-task-speaking', 'mission-check-writing', 'mission-check-writing-bn', 'mission-check-speaking', 'recall-judge', 'word-meaning', 'vocab-sentence', 'writing-studio-task2', 'content-writing-studio', 'setup-env']) assert.ok(getScenario(need), need);
    assert.equal(getScenario('nope'), undefined);
  });

  await test('the content checks run without the AI and pass on the shipped content', async () => {
    for (const s of SCENARIOS.filter((x) => !x.ai && x.id.startsWith('content-'))) {
      const r = await s.run(null);
      const failed = r.checks.filter((c) => !c.ok);
      assert.equal(failed.length, 0, `${s.id}: ${failed.map((c) => `${c.name} (${c.detail})`).join('; ')}`);
      assert.ok(r.output, s.id);
    }
  });

  await test('the setup check never shows a secret value, and says so when live payments are on', async () => {
    const saved = { ...process.env };
    process.env.GEMINI_API_KEY = 'AIza-SECRET-GEMINI-123';
    process.env.STRIPE_SECRET_KEY = 'sk_live_SECRET_STRIPE_456';
    process.env.STRIPE_WEBHOOK_SECRET = 'whsec_SECRET_789';
    process.env.DEV_CHECK_EMAILS = 'owner-secret@example.com';
    try {
      const r = await getScenario('setup-env')!.run(null);
      const dump = JSON.stringify(r);
      for (const secret of ['SECRET-GEMINI', 'SECRET_STRIPE', 'SECRET_789', 'owner-secret@example.com']) assert.ok(!dump.includes(secret), `leaked ${secret}`);
      assert.equal(r.checks.find((c) => c.name.startsWith('Stripe live payments'))!.ok, false, 'a set Stripe key is flagged while the webhook is unfinished');
    } finally {
      process.env = saved;
    }
  });

  await test('without an AI key, every AI check reports an honest error instead of crashing', async () => {
    for (const s of SCENARIOS.filter((x) => x.ai)) await assert.rejects(() => s.run(null), (e: unknown) => (e as { code?: string }).code === 'not_configured', s.id);
  });

  console.log(`\n${passed} passed`);
})();
