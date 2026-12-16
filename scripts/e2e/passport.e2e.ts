// E2E: Study Profile Passport (Phase 3 of the Study Abroad OS brief). Run: pnpm test:e2e:passport
// Progressive questions, save/resume, completeness, per-tool readiness, "why we ask", export/delete, 390px, Bangla.
import type { Page } from 'playwright-core';
import { BASE, check, launch, noHorizontalScroll, report, shot, signUp, watchErrors } from './helpers';

const errors: string[] = [];
const percent = async (p: Page) => Number(await p.locator('[data-passport-percent]').getAttribute('data-passport-percent'));
const readiness = (p: Page, f: string) => p.locator(`[data-feature="${f}"]`).getAttribute('data-readiness');

async function main() {
  const browser = await launch();
  try {
    console.log('\n[Passport] mobile 390, English');
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, acceptDownloads: true });
    const p: Page = await ctx.newPage();
    watchErrors(p, 'EN', errors);
    await signUp(p, 'Nabila', `passport-en-${Date.now()}@test.dev`, 'en');
    await p.goto(`${BASE}/abroad/profile`, { waitUntil: 'load' });
    await p.locator('[data-passport-summary]').waitFor({ timeout: 60_000 });

    check('new profile: 0% and every tool "needs your answers" (nothing assumed)', (await percent(p)) === 0 && (await readiness(p, 'eligibility')) === 'not-ready' && (await readiness(p, 'cost')) === 'not-ready');
    check('the page never promises admission or shows a chance percentage', !/guarantee|\d+\s*%\s*(chance|probab)|admission probability/i.test(await p.locator('main').innerText()));
    check('mobile: no sideways scroll', await noHorizontalScroll(p));
    await shot(p, 'passport-01-mobile-empty');

    // Next question card: answer one, it saves, the next one appears, percent rises.
    const first = await p.locator('[data-passport-next]').getAttribute('data-passport-next');
    check('a next question is offered (a critical one first)', !!first, first);
    const nextCard = p.locator('[data-passport-next]');
    if ((await nextCard.locator('button[aria-pressed]').count()) > 0) await nextCard.locator('button[aria-pressed]').first().click();
    else {
      await nextCard.locator('input').first().fill('5000');
      await nextCard.locator('input').first().press('Enter');
    }
    await p.waitForTimeout(500);
    check('answering saves it and moves to a different next question', (await percent(p)) > 0 && (await p.locator('[data-passport-next]').getAttribute('data-passport-next')) !== first);

    // Skip never forces an answer: nothing is saved, the question leaves the queue.
    const beforeSkip = await percent(p);
    const q2 = await p.locator('[data-passport-next]').getAttribute('data-passport-next');
    await p.locator('[data-passport-next]').getByRole('button', { name: /Not now/ }).click();
    await p.waitForTimeout(300);
    check('"Not now" skips without saving anything', (await percent(p)) === beforeSkip && (await p.locator('[data-passport-next]').getAttribute('data-passport-next')) !== q2);

    // Persistence: reload keeps the answer.
    const saved = await percent(p);
    await p.reload({ waitUntil: 'load' });
    await p.locator('[data-passport-summary]').waitFor({ timeout: 60_000 });
    check('answers persist after a reload (save/resume)', (await percent(p)) === saved);

    // English test fields appear only when they apply.
    check('IELTS subscores hidden until the student says they took the test', (await p.locator('[data-profile-field="ieltsListening"]').count()) === 0 && (await p.locator('[data-profile-field="plannedIelts"]').count()) === 0);
    await p.locator('[data-profile-field="englishTestStatus"] button', { hasText: 'Edit' }).click();
    await p.locator('[data-profile-field="englishTestStatus"] [data-question] button', { hasText: 'I have taken IELTS' }).click();
    await p.waitForTimeout(400);
    check('after "taken": subscores + test month appear, planned fields stay hidden', (await p.locator('[data-profile-field="ieltsListening"]').count()) === 1 && (await p.locator('[data-profile-field="ieltsTestMonth"]').count()) === 1 && (await p.locator('[data-profile-field="plannedIelts"]').count()) === 0);

    // Edit a typed answer in place, invalid input is rejected (never "corrected").
    await p.locator('[data-profile-field="ieltsListening"] button', { hasText: 'Edit' }).click();
    const input = p.locator('[data-profile-field="ieltsListening"] input');
    await input.fill('9.7');
    await input.press('Enter');
    await p.waitForTimeout(300);
    check('IELTS band 9.7 is rejected, field stays "Not provided"', (await p.locator('[data-profile-field="ieltsListening"]').getAttribute('data-provided')) === 'false');
    await input.fill('7');
    await input.press('Enter');
    await p.waitForTimeout(400);
    check('IELTS Listening 7 saved', (await p.locator('[data-profile-field="ieltsListening"]').getAttribute('data-provided')) === 'true' && /7/.test(await p.locator('[data-profile-field="ieltsListening"]').innerText()));

    // Why we ask: each field says which tools use it.
    await p.locator('[data-profile-field="ieltsListening"] summary').click();
    check('"Why we ask" names the tools that use this answer', /Eligibility check/.test(await p.locator('[data-profile-field="ieltsListening"] details').innerText()));
    await p.locator('[data-profile-field="passport"] summary').click();
    check('passport readiness says it is used for no ranking', /Not used for any ranking/.test(await p.locator('[data-profile-field="passport"] details').innerText()));

    // Tap targets (readiness jump chips and row buttons are ≥ 44px).
    const smallest = await p.evaluate(() =>
      Math.min(...[...document.querySelectorAll('[data-passport-readiness] button, [data-profile-field] > div button')].map((b) => b.getBoundingClientRect().height)),
    );
    check('tap targets are at least 44px tall', smallest >= 43.5, String(smallest));

    // Readiness chip jumps to the question and opens it.
    await p.locator('[data-feature="cost"] button').first().click();
    await p.waitForTimeout(500);
    check('a readiness chip opens that question in place', (await p.locator('[data-profile-field] [data-question]').count()) >= 1);
    await shot(p, 'passport-02-mobile-progress');

    // Export + delete.
    const [dl] = await Promise.all([p.waitForEvent('download'), p.getByRole('button', { name: /Download my answers/ }).click()]);
    check('export downloads a JSON file', dl.suggestedFilename() === 'mino-study-profile.json');
    await p.getByRole('button', { name: /Delete my answers/ }).click();
    check('delete asks for confirmation first', (await percent(p)) > 0 && /Delete all your profile answers/.test(await p.locator('[data-passport-data]').innerText()));
    await p.getByRole('button', { name: /Keep them/ }).click();
    check('"Keep them" keeps the answers', (await percent(p)) > 0);
    await p.getByRole('button', { name: /Delete my answers/ }).click();
    await p.getByRole('button', { name: /Yes, delete/ }).click();
    await p.waitForTimeout(600);
    check('confirmed delete clears the answers (0%)', (await percent(p)) === 0);
    await p.reload({ waitUntil: 'load' });
    await p.locator('[data-passport-summary]').waitFor({ timeout: 60_000 });
    check('deleted answers stay deleted after reload', (await percent(p)) === 0);

    // Desktop.
    await p.setViewportSize({ width: 1280, height: 900 });
    await p.waitForTimeout(300);
    check('desktop: no sideways scroll', await noHorizontalScroll(p));
    await shot(p, 'passport-03-desktop');

    // Bangla, mobile.
    console.log('\n[Passport] mobile 390, Bangla');
    const bctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const q: Page = await bctx.newPage();
    watchErrors(q, 'BN', errors);
    await signUp(q, 'Rafi', `passport-bn-${Date.now()}@test.dev`, 'bn');
    await q.goto(`${BASE}/abroad/profile`, { waitUntil: 'load' });
    await q.locator('[data-passport-summary]').waitFor({ timeout: 60_000 });
    const bn = await q.locator('main').innerText();
    check('bn: copy is in Bangla and uses আপনি, never তুমি/তোমার', /সম্পূর্ণ/.test(bn) && /আপনার/.test(bn) && !/তুমি|তোমার/.test(bn));
    check('bn: no raw i18n keys leak', !/sa\.profileQ|\{percent\}|\{answered\}/.test(bn));
    check('bn mobile: no sideways scroll', await noHorizontalScroll(q));
    await shot(q, 'passport-04-mobile-bn');

    check('no page errors', errors.length === 0, errors.join(' | '));
  } catch (e) {
    check('EXCEPTION', false, (e as Error).stack ?? e);
  }
  await browser.close();
  process.exit(report());
}

void main();
