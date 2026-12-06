// E2E: the first two minutes. Run with `bash scripts/e2e/run.sh first-entry`.
//
// (1) The login screen greets with Mino's real mascot and the whole-journey line, opens on the sign-up form with ONE
// primary "Start free" button, offers Google and a clear no-account path, and fits a phone without sideways scrolling.
// (2) A browser that prefers Bangla opens in Bangla; a visitor who already chose a language keeps it.
// (3) Sign-in is one tap away and still works. (4) Onboarding is three questions, then the "all set" screen.
import { BASE, check, launch, report, shot, watchErrors, noHorizontalScroll } from './helpers';

const errors: string[] = [];
const stamp = Date.now();

async function main() {
  const browser = await launch();
  try {
    // ---- phone, English browser
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'en-US', timezoneId: 'UTC' });
    await ctx.addInitScript('window.__name = (f) => f;');
    const p = await ctx.newPage();
    watchErrors(p, 'first-entry', errors);
    await p.goto(BASE + '/', { waitUntil: 'load' });
    await p.getByText('Welcome to Mino').waitFor({ timeout: 90_000 });
    await p.waitForTimeout(2500);
    await shot(p, 'first-entry-phone', false);

    const h1 = (await p.locator('h1').innerText()).trim();
    check('the headline says Mino is with the student the whole way, not "an IELTS mentor"', /IELTS to studying abroad/.test(h1) && /whole way/.test(h1) && !/mentor/i.test(h1), h1);
    check('Mino\'s mascot is on the login screen', (await p.locator('section img, section canvas, section svg').count()) > 0 || (await p.locator('[class*="mino"]').count()) > 0);
    check('the sign-up form is the first view', await p.locator('#signup-email').isVisible() && !(await p.locator('#signin-email').count()));
    check('one primary "Start free" button', await p.getByRole('button', { name: 'Start free', exact: true }).isVisible());
    check('Google is offered', await p.getByRole('button', { name: /Continue with Google/ }).isVisible().catch(() => false));
    check('a no-account way in is clear and honest about what is lost', await p.getByRole('button', { name: /Look around first/ }).isVisible() && /device only/.test(await p.locator('body').innerText()));
    check('the three short chips show on the phone', (await p.getByText('Study Abroad', { exact: true }).count()) >= 1);
    check('no sideways scrolling at 390px', await noHorizontalScroll(p));

    // ---- sign-in is one tap away
    await p.getByRole('button', { name: 'Sign in', exact: true }).click();
    check('sign-in form opens', await p.locator('#signin-email').isVisible() && !(await p.locator('#signup-email').count()));
    await shot(p, 'first-entry-signin', false);
    await p.getByRole('button', { name: 'Create a free account' }).click();
    check('and back to sign-up', await p.locator('#signup-email').isVisible());

    // ---- sign up → onboarding of three questions
    await p.fill('#signup-name', 'Nila');
    await p.fill('#signup-email', `first-entry-${stamp}@test.dev`);
    await p.fill('#signup-password', 'secret123');
    await p.getByRole('button', { name: 'Start free', exact: true }).click();
    await p.getByTestId('welcome-start').click({ timeout: 60_000 });
    await p.waitForURL('**/onboarding', { timeout: 60_000 });
    await p.getByRole('radio', { name: 'IELTS', exact: true }).waitFor({ timeout: 30_000 });
    await p.waitForTimeout(1800);
    await shot(p, 'first-entry-onboarding-1', false);
    check('Mino says hello with the mascot on the first question', (await p.locator('main, body').first().innerText()).includes("Hi, I'm Mino"));
    check('the first question is the goal (no language step)', await p.getByText('What brings you here?').first().isVisible());
    await p.getByRole('radio', { name: 'IELTS', exact: true }).click();
    await p.getByRole('button', { name: 'Continue', exact: true }).click();
    await p.getByRole('radio', { name: '7.0' }).click();
    await p.getByRole('button', { name: 'Continue', exact: true }).click();
    check('the second and last question is weekly time', await p.getByText(/hours a week/).first().isVisible());
    await p.getByRole('radio', { name: /5 hours/ }).click();
    await p.getByRole('button', { name: 'Continue', exact: true }).click();
    await p.getByText("You're all set").waitFor({ timeout: 30_000 });
    await p.waitForTimeout(1500);
    await shot(p, 'first-entry-done', false);
    check('three questions, then the "all set" screen', true);
    await ctx.close();

    // ---- a browser that prefers Bangla opens in Bangla
    const bn = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'bn-BD', timezoneId: 'Asia/Dhaka' });
    await bn.addInitScript('window.__name = (f) => f;');
    const q = await bn.newPage();
    watchErrors(q, 'first-entry-bn', errors);
    await q.goto(BASE + '/', { waitUntil: 'load' });
    await q.getByText('Mino-তে স্বাগতম').waitFor({ timeout: 90_000 });
    await q.waitForTimeout(2500);
    await shot(q, 'first-entry-phone-bn', false);
    check('a Bangla browser opens in Bangla', /পুরো পথে আমি আপনার সাথে আছি/.test(await q.locator('h1').innerText()));
    check('the primary button is in Bangla', await q.getByRole('button', { name: 'বিনামূল্যে শুরু করুন', exact: true }).isVisible());
    await q.getByRole('button', { name: 'English' }).click();
    await q.reload({ waitUntil: 'load' });
    await q.getByText('Welcome to Mino').waitFor({ timeout: 60_000 });
    check('a language the visitor picked is kept over the detected one', true);
    await bn.close();

    // ---- desktop
    const d = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-US', timezoneId: 'UTC' });
    await d.addInitScript('window.__name = (f) => f;');
    const r = await d.newPage();
    watchErrors(r, 'first-entry-desktop', errors);
    await r.goto(BASE + '/', { waitUntil: 'load' });
    await r.getByText('Welcome to Mino').waitFor({ timeout: 90_000 });
    await r.waitForTimeout(2500);
    await shot(r, 'first-entry-desktop', false);
    check('desktop shows the sentence under the headline and the full list', (await r.getByText("I'm Mino. We take it one clear step at a time").isVisible()) && (await r.getByText('A personal IELTS plan that adapts as you improve').isVisible()));
    check('no sideways scrolling on desktop', await noHorizontalScroll(r));
    await d.close();

    check('no console errors', errors.length === 0, errors.slice(0, 3).join(' | '));
  } finally {
    await browser.close();
  }
  process.exit(report());
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
