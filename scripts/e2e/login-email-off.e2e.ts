// E2E: when the Firebase project has email/password sign-in switched off (as production does today), the login screen must not
// leave the student stuck on a form that can only fail: the first failed try hides the email forms, says so plainly and makes
// Google the main button. Run with `bash scripts/e2e/run.sh login-email-off`.
import { BASE, check, launch, report, shot, watchErrors } from './helpers';

const errors: string[] = [];
async function main() {
  const browser = await launch();
  try {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'en-US', timezoneId: 'UTC' });
    await ctx.addInitScript('window.__name = (f) => f;');
    // Firebase answers email/password sign-up and sign-in with "operation not allowed" (the same answer a project with the method off gives).
    await ctx.route('**/identitytoolkit.googleapis.com/**/accounts:signUp**', (r) => r.fulfill({ status: 400, contentType: 'application/json', body: JSON.stringify({ error: { code: 400, message: 'OPERATION_NOT_ALLOWED' } }) }));
    await ctx.route('**/identitytoolkit.googleapis.com/**/accounts:signInWithPassword**', (r) => r.fulfill({ status: 400, contentType: 'application/json', body: JSON.stringify({ error: { code: 400, message: 'OPERATION_NOT_ALLOWED' } }) }));
    await ctx.route('**/accounts:signUp**', (r) => r.fulfill({ status: 400, contentType: 'application/json', body: JSON.stringify({ error: { code: 400, message: 'OPERATION_NOT_ALLOWED' } }) }));
    const p = await ctx.newPage();
    watchErrors(p, 'login-email-off', errors);
    await p.goto(BASE + '/', { waitUntil: 'load' });
    await p.getByText('Welcome to Mino').waitFor({ timeout: 90_000 });
    await p.waitForTimeout(1500);
    check('before any try, Google and the email form are both there', (await p.getByTestId('google-signin').isVisible()) && (await p.locator('#signup-email').isVisible()));
    await p.fill('#signup-name', 'Nila');
    await p.fill('#signup-email', `off-${Date.now()}@test.dev`);
    await p.fill('#signup-password', 'secret123');
    await p.getByRole('button', { name: 'Start free', exact: true }).click();
    await p.getByRole('alert').first().waitFor({ timeout: 30_000 });
    const msg = await p.getByRole('alert').first().innerText();
    check('the student is told plainly that email sign-in is off and to use Google', /Email sign-in is not available right now\. Please continue with Google\./.test(msg), msg);
    check('the email forms step aside (nothing left that can only fail)', (await p.locator('#signup-email').count()) === 0 && (await p.locator('#signin-email').count()) === 0);
    check('Google becomes the main button', (await p.getByTestId('google-signin').isVisible()) && /bg-primary/.test((await p.getByTestId('google-signin').getAttribute('class')) ?? ''));
    check('the no-account way in is still there', await p.getByRole('button', { name: /Look around first/ }).isVisible());
    await shot(p, 'login-email-off', false);
    check('no console errors', errors.filter((e) => !/identitytoolkit|400|OPERATION_NOT_ALLOWED|Failed to load resource/i.test(e)).length === 0, errors.slice(0, 3).join(' | '));
    await ctx.close();
  } finally {
    await browser.close();
  }
  process.exit(report());
}
main().catch((e) => { console.error(e); process.exit(1); });
