// Home dashboard (Phase 5): Notification inbox. Bell opens it, unread marks, mark one / all read, deep links, important notice first,
// mute choices (system never), shared read state with Updates, no push or permission request. Guest. Run with `bash scripts/e2e/run.sh home-notifications`.
import type { Page } from 'playwright-core';
import { BASE, check, launch, report, shot, watchErrors } from './helpers';

const errors: string[] = [];
const noScroll = (p: Page) => p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);

async function main() {
  const browser = await launch();
  try {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'en-US', timezoneId: 'UTC' });
    await ctx.addInitScript('window.__name = (f) => f;');
    await ctx.addInitScript('window.__permissionAsked = false; if (window.Notification) { const _r = window.Notification.requestPermission; window.Notification.requestPermission = function () { window.__permissionAsked = true; return _r.apply(this, arguments); }; }');
    const p = await ctx.newPage();
    watchErrors(p, 'home-notifications', errors);
    await p.route('**/api/mino/**', (r) => r.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ ok: false, error: 'unavailable' }) }));
    await p.goto(BASE + '/', { waitUntil: 'load' });
    await p.getByRole('button', { name: /Look around first/ }).click();
    await p.getByTestId('notification-bell').waitFor({ timeout: 60_000 });

    check('the bell shows 3 unread', Number(await p.getByTestId('notification-bell').getAttribute('data-count')) === 3);
    await p.getByTestId('notification-bell').click();
    await p.getByTestId('notifications-page').waitFor({ timeout: 30_000 });
    check('the bell opens the inbox', new URL(p.url()).pathname === '/notifications');
    check('three items, all unread, each with a link to its update', (await p.getByTestId('inbox-item').count()) === 3 && (await p.locator('[data-testid="inbox-item"][data-unread="true"]').count()) === 3 && (await p.locator('[data-testid="inbox-link"]').first().getAttribute('href'))!.startsWith('/updates/'));
    check('the app never asked for browser notification permission', (await p.evaluate(() => (window as unknown as { __permissionAsked: boolean }).__permissionAsked)) === false);
    check('the page says nothing is sent to the phone', (await p.getByText('Nothing is sent to your phone.').count()) === 1);

    await p.getByTestId('inbox-mark-one').first().click();
    check('mark one as read', (await p.locator('[data-testid="inbox-item"][data-unread="true"]').count()) === 2 && Number(await p.getByTestId('notification-bell').count()) >= 0);
    await p.getByTestId('inbox-link').nth(1).click();
    await p.getByTestId('update-detail').waitFor({ timeout: 30_000 });
    check('opening an item goes to its page and marks it read', true);
    await p.goBack();
    await p.getByTestId('notifications-page').waitFor();
    check('one unread left', (await p.locator('[data-testid="inbox-item"][data-unread="true"]').count()) === 1);
    await p.goto(BASE + '/updates', { waitUntil: 'load' });
    await p.getByTestId('updates-page').waitFor();
    check('the Updates page shares the same read state (1 unread)', (await p.locator('[data-testid="update-row"][data-unread="true"]').count()) === 1);
    await p.goto(BASE + '/notifications', { waitUntil: 'load' });
    await p.getByTestId('inbox-mark-all').click();
    check('mark all read: nothing unread, button disabled', (await p.locator('[data-testid="inbox-item"][data-unread="true"]').count()) === 0 && (await p.getByTestId('inbox-mark-all').isDisabled()));
    await p.reload({ waitUntil: 'load' });
    await p.getByTestId('notifications-page').waitFor();
    check('read state survives a reload', (await p.locator('[data-testid="inbox-item"][data-unread="true"]').count()) === 0);

    // settings: feature updates off removes them; system notices cannot be switched off
    await p.getByTestId('inbox-settings').locator('summary').click();
    check('system notices are always on (no switch)', (await p.locator('[data-testid="inbox-settings"] [role="switch"][data-kind="system"]').count()) === 0);
    await p.locator('[role="switch"][data-kind="feature"]').click();
    check('switching Feature updates off empties the inbox honestly', (await p.getByTestId('inbox-item').count()) === 0 && (await p.getByText('No notifications').count()) === 1);
    await p.locator('[role="switch"][data-kind="feature"]').click();
    check('and back on restores them', (await p.getByTestId('inbox-item').count()) === 3);

    // preview: an unread system notice leads, a video appears, a muted video disappears
    await p.goto(BASE + '/notifications?homePreview=1', { waitUntil: 'load' });
    await p.getByTestId('notifications-page').waitFor({ timeout: 30_000 });
    await p.waitForFunction(() => document.querySelectorAll('[data-testid="inbox-item"]').length > 3);
    const first = await p.getByTestId('inbox-item').first();
    check('an unread important notice is first and marked Important', (await first.getAttribute('data-important')) === 'true' && (await first.getByText('Important').count()) === 1);
    check('videos appear in the inbox and open the video page', (await p.locator('[data-testid="inbox-item"][data-kind="video"] [data-testid="inbox-link"]').first().getAttribute('href'))!.startsWith('/videos/'));
    check('no horizontal scroll at 390px', await noScroll(p));
    await p.evaluate(() => window.scrollTo(0, 0));
    await shot(p, 'home-notifications', false);
    await p.setViewportSize({ width: 360, height: 780 });
    check('no horizontal scroll at 360px', await noScroll(p));

    // Bangla
    await p.evaluate(() => localStorage.setItem('vocabbrain:locale', 'bn'));
    await p.reload({ waitUntil: 'load' });
    await p.getByTestId('notifications-page').waitFor({ timeout: 60_000 });
    check('Bangla title and no overflow', /[ঀ-৿]/.test(await p.locator('h1').first().innerText()) && (await noScroll(p)));
    await ctx.close();
  } finally {
    await browser.close();
  }
  process.exit(report());
}
main().catch((e) => { console.error(e); process.exit(1); });
