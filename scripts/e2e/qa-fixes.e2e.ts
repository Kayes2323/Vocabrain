// E2E for the final-QA fixes: students never see developer notes in Listening, and the Writing exam never scores an empty page,
// asks before submitting a short answer, and does not start its clock until Start is tapped.
// Run with `bash scripts/e2e/run.sh qa-fixes`.
import { BASE, check, launch, report, shot, signUp, watchErrors } from './helpers';

const errors: string[] = [];
async function main() {
  const browser = await launch();
  try {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'en-US', timezoneId: 'UTC' });
    await ctx.addInitScript('window.__name = (f) => f;');
    const p = await ctx.newPage();
    watchErrors(p, 'qa-fixes', errors);
    await signUp(p, 'Rafi', `qa-${Date.now()}@test.dev`, 'en');

    // Listening: no developer wording, and the student is told what to do next.
    await p.goto(BASE + '/ielts/listening/lesson/sg-01', { waitUntil: 'load' });
    await p.getByRole('heading', { name: /SG-01/ }).first().waitFor({ timeout: 60_000 });
    const body = await p.locator('main').innerText();
    check('Sound Gym shows no developer notes', !/docs\/|LISTENING_ARCHITECTURE|aurally|content package|answer key|asset SG/i.test(body), body.slice(0, 200));
    check('Sound Gym tells the student what is missing and what to do next', /coming soon|Next stage/i.test(body));
    await shot(p, 'qa-sg01', false);

    // Writing exam: start screen, then the empty-submit guard.
    await p.goto(BASE + '/ielts/writing-studio/exam/task1', { waitUntil: 'load' });
    await p.getByRole('button', { name: /Start exam/ }).waitFor({ timeout: 60_000 });
    check('the clock has not started before Start', (await p.getByRole('timer').count()) === 0);
    await p.getByRole('button', { name: /Start exam/ }).click();
    await p.getByRole('timer').waitFor({ timeout: 30_000 });
    await p.getByRole('button', { name: 'Submit', exact: true }).click();
    check('submitting an empty page is refused with a plain message', await p.getByText(/not written anything yet/i).isVisible());
    check('no assessment started and no band shown', (await p.getByText(/Mino is assessing/).count()) === 0 && (await p.getByText(/Indicative estimate/).count()) === 0);
    await p.getByRole('button', { name: 'Keep writing' }).click();
    await p.fill('#exam-answer', 'The chart shows spending.');
    await p.getByRole('button', { name: 'Submit', exact: true }).click();
    check('a very short answer asks for confirmation first', await p.getByText(/4 of 150 words/i).isVisible());
    await p.getByRole('button', { name: 'Submit anyway' }).click();
    await p.getByText(/Indicative estimate/).waitFor({ timeout: 90_000 });
    const head = await p.locator('h1').first().innerText();
    check('a 4-word answer gets no band number', /Indicative estimate: —/.test(head), head);
    await shot(p, 'qa-exam-short', false);

    // Leave button.
    await p.goto(BASE + '/ielts/writing-studio/exam/task2', { waitUntil: 'load' });
    await p.getByRole('button', { name: /Start exam/ }).click();
    await p.getByRole('button', { name: 'Leave' }).click();
    check('leaving asks first', await p.getByText(/Leave the exam\?/).isVisible());
    await p.getByRole('button', { name: 'Leave exam' }).click();
    await p.waitForURL('**/ielts/writing-studio', { timeout: 30_000 });
    check('Leave exam goes back to the Writing Studio', true);

    // Install card must not cover the Mino chat composer.
    await p.evaluate(() => localStorage.setItem('mino.installDelayMs', '1000'));
    await p.goto(BASE + '/mino', { waitUntil: 'load' });
    await p.evaluate(() => {
      const e = new Event('beforeinstallprompt', { cancelable: true }) as Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string; platform: string }> };
      e.prompt = async () => {};
      e.userChoice = Promise.resolve({ outcome: 'dismissed', platform: 'web' });
      window.dispatchEvent(e);
    });
    await p.waitForTimeout(3000);
    check('the Install card never appears over the Mino chat', (await p.getByTestId('install-prompt').count()) === 0);
    await p.goto(BASE + '/', { waitUntil: 'load' });
    await p.evaluate(() => {
      const e = new Event('beforeinstallprompt', { cancelable: true }) as Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string; platform: string }> };
      e.prompt = async () => {};
      e.userChoice = Promise.resolve({ outcome: 'dismissed', platform: 'web' });
      window.dispatchEvent(e);
    });
    await p.getByTestId('install-card').waitFor({ timeout: 15_000 });
    await p.waitForTimeout(1500);
    check('on Home the permanent Install card is shown and the popup is not (never two install prompts)', (await p.getByTestId('install-prompt').count()) === 0);
    await p.goto(BASE + '/ielts', { waitUntil: 'load' });
    await p.evaluate(() => {
      const e = new Event('beforeinstallprompt', { cancelable: true }) as Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string; platform: string }> };
      e.prompt = async () => {};
      e.userChoice = Promise.resolve({ outcome: 'dismissed', platform: 'web' });
      window.dispatchEvent(e);
    });
    await p.getByTestId('install-prompt').waitFor({ timeout: 15_000 });
    check('... and the popup still appears on the IELTS hub', true);

    // Logout: opens on Sign in (not Sign up) and does not leave /profile in the address bar.
    await p.goto(BASE + '/profile', { waitUntil: 'load' });
    await p.getByText('Sign out', { exact: true }).first().click();
    await p.locator('#signin-email').waitFor({ timeout: 30_000 });
    check('after logout the login screen opens on Sign in', (await p.locator('#signup-email').count()) === 0);
    check('after logout the address is the home address, not /profile', new URL(p.url()).pathname === '/', p.url());

    check('no console errors', errors.filter((e) => !/Failed to load resource|favicon/i.test(e)).length === 0, errors.slice(0, 3).join(' | '));
    await ctx.close();
  } finally {
    await browser.close();
  }
  process.exit(report());
}
main().catch((e) => { console.error(e); process.exit(1); });
