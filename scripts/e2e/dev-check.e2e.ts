// E2E: the Developer check. Run with `bash scripts/e2e/run.sh dev-check`.
//
// Only the owner's verified account (DEV_CHECK_EMAILS, set by serve-and-test.sh to a fake address) can open it; everyone else
// gets "not available" and a plain 404 from the API. For the owner: one button runs every AI feature with a preset sample
// (nothing to type) and the page shows pass / check failed / error, what went in and what came out, the content inventory,
// the setup health (yes/no only), and a report that can be copied.
import { BASE, check, launch, noHorizontalScroll, report, shot, signUp, watchErrors } from './helpers';

const DEV_EMAIL = 'dev-check@example.test';
const errors: string[] = [];

async function main() {
  const browser = await launch();
  try {
    // ---- an ordinary student
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await ctx.addInitScript('window.__name = (f) => f;');
    const p = await ctx.newPage();
    watchErrors(p, 'dev-student', errors);
    await signUp(p, 'Rafi', `student-${Date.now()}@test.dev`, 'en');
    await p.goto(BASE + '/profile', { waitUntil: 'load' });
    await p.getByText('Membership', { exact: false }).first().waitFor({ timeout: 60_000 });
    await p.waitForTimeout(1500);
    check('an ordinary student sees no Developer check link on Profile', (await p.getByText('Developer check').count()) === 0);
    await p.goto(BASE + '/developer', { waitUntil: 'load' });
    await p.getByTestId('dev-denied').waitFor({ timeout: 30_000 });
    check('the page says "Not available" and shows nothing else', /Not available/.test(await p.getByTestId('dev-denied').innerText()) && (await p.getByTestId('dev-check').count()) === 0);
    const api = await p.evaluate(async () => {
      const raw = Object.keys(localStorage).find((k) => k.startsWith('firebase:authUser'))!;
      const token = JSON.parse(localStorage.getItem(raw)!).stsTokenManager.accessToken as string;
      const post = await fetch('/api/dev/check', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ id: 'setup-env' }) });
      const get = await fetch('/api/dev/check', { headers: { Authorization: `Bearer ${token}` } });
      const none = await fetch('/api/dev/check', { method: 'POST', body: '{}' });
      return { post: post.status, get: await get.json(), none: none.status };
    });
    check('the API gives a student a plain 404 (it does not advertise itself)', api.post === 404, JSON.stringify(api));
    check('and says only "allowed: false", with no reason', api.get.allowed === false && api.get.reason === undefined && api.get.scenarios === undefined, JSON.stringify(api.get));
    check('no token, no access', api.none === 404);
    await ctx.close();

    // ---- the owner
    const o = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await o.addInitScript('window.__name = (f) => f;');
    await o.grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => undefined);
    const q = await o.newPage();
    watchErrors(q, 'dev-owner', errors);
    await signUp(q, 'Owner', DEV_EMAIL, 'en');
    await q.goto(BASE + '/profile', { waitUntil: 'load' });
    await q.getByText('Developer check').first().waitFor({ timeout: 60_000 });
    check('the owner sees the Developer check on Profile', true);
    await q.getByText('Developer check').first().click();
    await q.getByTestId('dev-check').waitFor({ timeout: 30_000 });
    await q.waitForTimeout(800);
    await shot(q, 'dev-check-start', false);
    const total = await q.locator('[data-scenario]').count();
    check('every check is listed before anything runs', total >= 13, `${total}`);
    check('nothing runs by itself (no cost until the owner presses the button)', (await q.locator('[data-scenario][data-status="idle"]').count()) === total);
    check('the main screens are one tap away', (await q.getByTestId('dev-screens').locator('a').count()) >= 15);
    check('no sideways scrolling at 390px', await noHorizontalScroll(q));

    // ---- one press runs everything
    await q.getByTestId('dev-run-all').click();
    await q.waitForFunction((n) => document.querySelectorAll('[data-scenario][data-status="pass"], [data-scenario][data-status="fail"], [data-scenario][data-status="error"]').length >= n, total, { timeout: 150_000 });
    await q.waitForTimeout(800);
    const statuses = await q.locator('[data-scenario]').evaluateAll((els) => els.map((e) => [e.getAttribute('data-scenario'), e.getAttribute('data-status')] as [string, string]));
    const byStatus = (s: string) => statuses.filter(([, st]) => st === s).map(([id]) => id);
    console.log('  statuses:', JSON.stringify(statuses));
    check('all checks finished (none left running)', byStatus('running').length === 0 && byStatus('idle').length === 0);
    check('the content and setup checks pass', ['content-writing-studio', 'content-reading', 'content-vocabulary', 'content-foundation', 'content-abroad'].every((id) => byStatus('pass').includes(id)), JSON.stringify(statuses.filter(([id]) => id.startsWith('content-'))));
    check('the connection checks pass', byStatus('pass').includes('ping-fast') && byStatus('pass').includes('ping-smart'), JSON.stringify(statuses.slice(0, 2)));
    check('the Mission and Brain checks pass with the sample inputs', ['mission-task-writing', 'mission-task-speaking', 'mission-check-writing', 'mission-check-speaking', 'recall-judge'].every((id) => byStatus('pass').includes(id)), JSON.stringify(statuses.filter(([id]) => id.startsWith('mission') || id === 'recall-judge')));
    // The mock AI answers in English, so the Bangla check must NOT pass: the page reports a failed check, with the reason, instead of hiding it.
    check('a check whose expectation is not met shows "Check failed" (the mock does not answer in Bangla), not a silent pass', byStatus('fail').includes('mission-check-writing-bn'), JSON.stringify(statuses));
    check('the totals add up', (await q.getByTestId('dev-totals').innerText()).includes(`of ${total}`));
    await shot(q, 'dev-check-done', true);

    // ---- what the owner can see without answering anything
    await q.getByTestId('dev-run-mission-check-writing').scrollIntoViewIfNeeded();
    await q.locator('[data-scenario="mission-check-writing"] button[aria-expanded]').click();
    const detail = q.getByTestId('dev-detail-mission-check-writing');
    await detail.waitFor();
    check('a check shows its plain pass/fail lines', (await detail.locator('[data-check-ok]').count()) >= 5);
    check('and what went in (the sample answer) and what came out (the word-by-word result)', /Last year our village/.test(await detail.innerText()) && /verdict/.test(await q.getByTestId('dev-output-mission-check-writing').innerText()));
    await q.locator('[data-scenario="mission-check-writing-bn"] button[aria-expanded]').click();
    const bnDetail = await q.getByTestId('dev-detail-mission-check-writing-bn').innerText();
    check('the failed check says which expectation failed and shows what Mino returned', /comments are written in Bangla/.test(bnDetail) && (await q.getByTestId('dev-detail-mission-check-writing-bn').locator('[data-check-ok="0"]').count()) >= 1, bnDetail.slice(0, 200).replace(/\n/g, ' '));
    await q.locator('[data-scenario="content-writing-studio"] button[aria-expanded]').click();
    const ws = await q.getByTestId('dev-output-content-writing-studio').innerText();
    check('the content inventory lists every Writing Studio lesson with its steps', /"lessons":\s*\d+/.test(ws) && /"narrationClips"/.test(ws), ws.slice(0, 160).replace(/\n/g, ' '));
    await q.locator('[data-scenario="setup-env"] button[aria-expanded]').click();
    const env = await q.getByTestId('dev-output-setup-env').innerText();
    check('the setup check shows yes/no only, never a value', /true|false/.test(env) && !/e2e-dummy-not-a-real-key/.test(env) && !new RegExp(DEV_EMAIL).test(env), env.slice(0, 200).replace(/\n/g, ' '));
    await shot(q, 'dev-check-detail', false);

    // ---- the report can be copied
    await q.getByRole('button', { name: 'Copy report' }).click();
    const clip = await q.evaluate(() => navigator.clipboard.readText()).catch(() => '');
    check('"Copy report" puts a readable report on the clipboard', /# Developer check/.test(clip) && /Pass \d+/.test(clip), clip.slice(0, 100).replace(/\n/g, ' '));

    // ---- desktop
    await q.setViewportSize({ width: 1440, height: 900 });
    await q.waitForTimeout(500);
    check('desktop: no sideways scrolling', await noHorizontalScroll(q));
    await shot(q, 'dev-check-desktop', false);
    check('no console errors', errors.length === 0, errors.slice(0, 3).join(' | '));
    await o.close();
  } finally {
    await browser.close();
  }
  process.exit(report());
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
