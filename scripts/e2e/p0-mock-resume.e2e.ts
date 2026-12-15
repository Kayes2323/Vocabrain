// P0: a Full-test Writing attempt keeps its clock across a reload, a submitted attempt is final, and starting a new attempt
// never overwrites a finished one. Signed in (attempts live in Firestore). Run with `bash scripts/e2e/run.sh p0-mock-resume`.
import type { Page } from 'playwright-core';
import { BASE, check, launch, report, signUp, uidOf, watchErrors } from './helpers';

const errors: string[] = [];
const FS = 'http://127.0.0.1:8080/v1/projects/demo-mino/databases/(default)/documents';
const secs = (t: string) => { const m = /(\d+):(\d+)/.exec(t); return m ? Number(m[1]) * 60 + Number(m[2]) : -1; };
const timer = async (p: Page) => secs(await p.getByRole('timer').innerText());

async function sessions(uid: string): Promise<{ id: string; status: string; elapsed: number }[]> {
  const j = await (await fetch(`${FS}/users/${uid}/testSessions`, { headers: { Authorization: 'Bearer owner' } })).json();
  return (j.documents ?? []).map((d: { name: string; fields: Record<string, { stringValue?: string; integerValue?: string }> }) => ({
    id: d.name.split('/').pop() as string, status: d.fields.status?.stringValue ?? '', elapsed: Number(d.fields.elapsedSeconds?.integerValue ?? 0),
  }));
}

async function main() {
  const browser = await launch();
  try {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'en-US', timezoneId: 'UTC' });
    await ctx.addInitScript('window.__name = (f) => f;');
    const p = await ctx.newPage();
    watchErrors(p, 'p0-mock-resume', errors);
    // Mino's assessment is not what is under test here.
    await p.route('**/api/mino/**', (r) => r.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ ok: false, error: 'unavailable' }) }));
    await signUp(p, 'Rafi', `p0m-${Date.now()}@test.dev`, 'en');
    const uid = (await uidOf(p))!;

    await p.goto(BASE + '/ielts/tests/vb-mock-1/writing', { waitUntil: 'load' });
    await p.getByTestId('intro-start').click();
    await p.getByRole('timer').waitFor({ timeout: 60_000 });
    const start = await timer(p);
    check('a new Writing attempt starts with the full hour', start >= 3590 && start <= 3600, String(start));
    await p.locator('textarea').first().fill('The chart shows how many people used the library over six years and the trend is clear.');
    await p.waitForTimeout(6000);
    const before = await timer(p);
    check('the clock runs while the learner writes', before < start - 4, `${start} -> ${before}`);

    // Reload mid-attempt (the address keeps the attempt id, so the attempt reopens straight away).
    await p.reload({ waitUntil: 'load' });
    await p.getByRole('timer').waitFor({ timeout: 60_000 });
    const after = await timer(p);
    check('after a reload the clock continues from where it was (no extra time)', after <= before && after >= before - 25, `before=${before} after=${after}`);
    check('the typed answer survived the reload', (await p.locator('textarea').first().inputValue()).includes('library over six years'));

    // Come back later through the test page: it offers to continue with the remaining time.
    await p.goto(BASE + '/ielts/tests/vb-mock-1/writing', { waitUntil: 'load' });
    await p.getByRole('button', { name: /Continue \(/ }).waitFor({ timeout: 60_000 });
    const label = await p.getByRole('button', { name: /Continue \(/ }).innerText();
    const shown = secs(label);
    check('the test page offers the remaining time, not a fresh hour', shown > 0 && shown <= after && shown >= after - 40, `${label} (after reload ${after}s)`);
    await p.getByRole('button', { name: /Continue \(/ }).click();
    await p.getByRole('timer').waitFor({ timeout: 30_000 });
    const all1 = await sessions(uid);
    check('exactly one attempt exists so far (resuming does not create another)', all1.length === 1 && all1[0].status === 'in-progress', JSON.stringify(all1));

    // Submit it.
    await p.getByRole('button', { name: 'Submit test', exact: true }).first().click();
    await p.getByRole('dialog').getByRole('button', { name: 'Submit test', exact: true }).click();
    await p.waitForFunction(() => !document.querySelector('[role=timer]'), null, { timeout: 60_000 });
    await p.waitForTimeout(2500);
    const done = await sessions(uid);
    check('the attempt is stored as submitted', done.length === 1 && done[0].status === 'submitted', JSON.stringify(done));
    const firstId = done[0].id;

    // Open the same skill again: a new attempt is a NEW record; the finished one is untouched.
    await p.goto(BASE + '/ielts/tests/vb-mock-1/writing', { waitUntil: 'load' });
    await p.getByTestId('intro-start').waitFor({ timeout: 60_000 });
    await p.getByTestId('intro-start').click();
    await p.getByRole('timer').waitFor({ timeout: 60_000 });
    await p.waitForTimeout(2500);
    const both = await sessions(uid);
    const old = both.find((s) => s.id === firstId);
    check('starting again makes a second attempt and leaves the finished one submitted', both.length === 2 && old?.status === 'submitted', JSON.stringify(both));
    check('the new attempt starts with a fresh clock', (await timer(p)) >= 3590);

    check('no console errors', errors.filter((e) => !/Failed to load resource|favicon|503/i.test(e)).length === 0, errors.slice(0, 3).join(' | '));
    await ctx.close();
  } finally {
    await browser.close();
  }
  process.exit(report());
}
main().catch((e) => { console.error(e); process.exit(1); });
