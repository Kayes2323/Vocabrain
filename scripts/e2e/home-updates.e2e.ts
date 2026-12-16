// Home dashboard (Phase 2): Updates Center. Bell and unread count, list, filters, detail, read state, mark all read, ended items,
// language fallback, no videos in the feed. Guest profile (local). Run with `bash scripts/e2e/run.sh home-updates`.
import type { Page } from 'playwright-core';
import { BASE, check, launch, report, shot, watchErrors } from './helpers';

const errors: string[] = [];
const noScroll = (p: Page) => p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);
const badge = async (p: Page) => Number(await p.getByTestId('notification-bell').getAttribute('data-count'));

async function open(browser: Awaited<ReturnType<typeof launch>>, lang: 'en' | 'bn' = 'en', width = 390) {
  const ctx = await browser.newContext({ viewport: { width, height: 844 }, locale: 'en-US', timezoneId: 'UTC' });
  await ctx.addInitScript('window.__name = (f) => f;');
  const p = await ctx.newPage();
  watchErrors(p, 'home-updates', errors);
  await p.route('**/api/mino/**', (r) => r.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ ok: false, error: 'unavailable' }) }));
  await p.goto(BASE + '/', { waitUntil: 'load' });
  await p.getByRole('button', { name: /Look around first/ }).click();
  await p.getByTestId('notification-bell').waitFor({ timeout: 60_000 });
  if (lang === 'bn') {
    await p.evaluate(() => localStorage.setItem('vocabbrain:locale', 'bn'));
    await p.reload({ waitUntil: 'load' });
    await p.getByTestId('notification-bell').waitFor({ timeout: 60_000 });
  }
  return { ctx, p };
}

async function main() {
  const browser = await launch();
  try {
    {
      const { ctx, p } = await open(browser);
      check('Home bell shows 3 unread (the three real updates)', (await badge(p)) === 3 && /3 unread/.test((await p.getByTestId('notification-bell').getAttribute('aria-label')) ?? ''));
      check('the bell is small: a count badge, no popup', (await p.getByRole('dialog').count()) === 0);
      await p.getByTestId('notification-bell').click();
      await p.getByTestId('updates-page').waitFor({ timeout: 30_000 });
      check('the bell opens the Updates page', new URL(p.url()).pathname === '/updates');
      check('three updates, all unread, newest first', (await p.getByTestId('update-row').count()) === 3 && (await p.locator('[data-testid="update-row"][data-unread="true"]').count()) === 3);
      check('"3 unread" and Mark all as read are shown', /3 unread/.test(await p.getByTestId('updates-unread').innerText()) && (await p.getByTestId('mark-all-read').isEnabled()));
      const chips = await p.locator('[data-filter]').evaluateAll((els) => els.map((e) => e.getAttribute('data-filter')));
      check('filters: All, Announcements, Feature updates, System notices, Events, Offers (no Videos)', chips.join(',') === 'all,announcement,feature,system,event,offer', chips.join(','));
      await p.locator('[data-filter="announcement"]').click();
      check('an empty category says so honestly', (await p.getByTestId('update-row').count()) === 0 && (await p.getByText('No updates in this category right now.').count()) === 1);
      await p.locator('[data-filter="feature"]').click();
      check('the Feature filter shows the three feature updates', (await p.getByTestId('update-row').count()) === 3);
      check('no video items in the updates feed', (await p.getByText(/video/i).count()) === 1, 'only the sentence pointing to the video library');
      check('no horizontal scroll on the Updates page at 390px', await noScroll(p));

      await p.getByTestId('update-row').first().click();
      await p.getByTestId('update-detail').waitFor({ timeout: 30_000 });
      check('detail: title, date and a button to the real page', (await p.locator('h1').count()) === 1 && (await p.getByTestId('update-cta').count()) === 1);
      await p.goto(BASE + '/updates', { waitUntil: 'load' });
      await p.getByTestId('updates-page').waitFor();
      check('opening one marks it read (2 unread left)', (await p.locator('[data-testid="update-row"][data-unread="true"]').count()) === 2);
      await p.goto(BASE + '/', { waitUntil: 'load' });
      await p.getByTestId('notification-bell').waitFor({ timeout: 60_000 });
      check('and the Home bell counts 2', (await badge(p)) === 2);

      await p.goto(BASE + '/updates', { waitUntil: 'load' });
      await p.getByTestId('mark-all-read').click();
      check('Mark all as read clears every unread mark', (await p.locator('[data-testid="update-row"][data-unread="true"]').count()) === 0 && (await p.getByTestId('mark-all-read').isDisabled()));
      await p.reload({ waitUntil: 'load' });
      await p.getByTestId('updates-page').waitFor();
      check('read state survives a reload', (await p.locator('[data-testid="update-row"][data-unread="true"]').count()) === 0);
      await p.goto(BASE + '/', { waitUntil: 'load' });
      await p.getByTestId('notification-bell').waitFor({ timeout: 60_000 });
      check('the bell badge is gone when everything is read', (await p.getByTestId('bell-badge').count()) === 0);

      await p.goto(BASE + '/updates/does-not-exist', { waitUntil: 'load' });
      await p.getByTestId('update-not-found').waitFor({ timeout: 30_000 });
      check('an unknown update id shows a clear not-found state', true);
      await ctx.close();
    }

    // preview samples: pinned, ended, long body, English-only fallback in Bangla
    {
      const { ctx, p } = await open(browser, 'bn');
      await p.goto(BASE + '/updates?homePreview=1', { waitUntil: 'load' });
      await p.getByTestId('updates-page').waitFor({ timeout: 60_000 });
      const first = await p.getByTestId('update-row').first().getAttribute('data-id');
      check('a pinned update is on top', first === 'preview-u1' && (await p.getByTestId('update-pinned').count()) === 1, String(first));
      check('an ended offer is not in the active list', (await p.locator('[data-testid="updates-list"] [data-id="preview-u4"]').count()) === 0);
      await p.getByTestId('updates-ended').locator('summary').click();
      check('it is in the Ended section, marked ended', (await p.locator('[data-testid="updates-ended"] [data-id="preview-u4"]').count()) === 1);
      check('Bangla page title', /[ঀ-৿]/.test(await p.locator('h1').first().innerText()));
      await p.evaluate(() => window.scrollTo(0, 0));
      await shot(p, 'home-updates-bn', false);
      await p.goto(BASE + '/updates/preview-u3?homePreview=1', { waitUntil: 'load' });
      await p.getByTestId('update-detail').waitFor({ timeout: 30_000 });
      check('English-only content in Bangla says it is shown in English', (await p.getByText('এই আপডেটের বাংলা এখনও নেই, তাই ইংরেজিতে দেখানো হচ্ছে।').count()) === 1);
      await p.goto(BASE + '/updates/preview-u2?homePreview=1', { waitUntil: 'load' });
      await p.getByTestId('update-detail').waitFor({ timeout: 30_000 });
      check('a revised update shows its updated date and its two paragraphs', (await p.getByTestId('update-updated').count()) === 1 && (await p.locator('article p').count()) === 2);
      await p.goto(BASE + '/updates/preview-u4?homePreview=1', { waitUntil: 'load' });
      await p.getByTestId('update-detail').waitFor({ timeout: 30_000 });
      check('an ended offer opens as ended: warning shown, no button', (await p.getByTestId('update-cta').count()) === 0 && (await p.getByText('এটা শেষ হয়ে গেছে, আর চালু নেই।').count()) === 1);
      await ctx.close();
    }
    {
      const { ctx, p } = await open(browser, 'en', 360);
      await p.goto(BASE + '/updates?homePreview=1', { waitUntil: 'load' });
      await p.getByTestId('updates-page').waitFor({ timeout: 60_000 });
      check('360px: no horizontal scroll on the list (filters scroll inside their row)', await noScroll(p));
      await p.goto(BASE + '/updates/preview-u2?homePreview=1', { waitUntil: 'load' });
      await p.getByTestId('update-detail').waitFor({ timeout: 30_000 });
      check('360px: no horizontal scroll on the detail page', await noScroll(p));
      await ctx.close();
    }
  } finally {
    await browser.close();
  }
  process.exit(report());
}
main().catch((e) => { console.error(e); process.exit(1); });
