// Home dashboard (Phase 3): Video library. Honest empty state, Home shelf hidden when empty, filters, search, tap-to-play embed,
// no autoplay, YouTube ids validated. Guest. Run with `bash scripts/e2e/run.sh home-videos`.
import type { Page } from 'playwright-core';
import { BASE, check, launch, report, shot, watchErrors } from './helpers';

const errors: string[] = [];
const noScroll = (p: Page) => p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);

async function open(browser: Awaited<ReturnType<typeof launch>>, width = 390) {
  const ctx = await browser.newContext({ viewport: { width, height: 844 }, locale: 'en-US', timezoneId: 'UTC' });
  await ctx.addInitScript('window.__name = (f) => f;');
  const p = await ctx.newPage();
  watchErrors(p, 'home-videos', errors);
  await p.route('**/api/mino/**', (r) => r.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ ok: false, error: 'unavailable' }) }));
  await p.route('**/i.ytimg.com/**', (r) => r.abort());
  await p.goto(BASE + '/', { waitUntil: 'load' });
  await p.getByRole('button', { name: /Look around first/ }).click();
  await p.getByTestId('notification-bell').waitFor({ timeout: 60_000 });
  return { ctx, p };
}

async function main() {
  const browser = await launch();
  try {
    {
      const { ctx, p } = await open(browser);
      check('Home has no video shelf when nothing is published', (await p.getByTestId('latest-videos').count()) === 0);
      await p.goto(BASE + '/videos', { waitUntil: 'load' });
      await p.getByTestId('videos-page').waitFor({ timeout: 30_000 });
      check('the library says honestly that there are no videos yet', (await p.getByText('No videos yet').count()) === 1 && (await p.getByTestId('video-card').count()) === 0);
      check('no search box or filters over an empty library', (await p.getByTestId('videos-search').count()) === 0);
      await p.goto(BASE + '/videos/nope', { waitUntil: 'load' });
      await p.getByTestId('video-not-found').waitFor({ timeout: 30_000 });
      check('an unknown video id shows a not-found state', true);
      await ctx.close();
    }
    {
      const { ctx, p } = await open(browser);
      await p.goto(BASE + '/?homePreview=1', { waitUntil: 'load' });
      await p.getByTestId('latest-videos').waitFor({ timeout: 60_000 });
      check('Home shelf (preview): at most 3 video cards and a "See all videos" link', (await p.getByTestId('video-card').count()) <= 3 && (await p.getByTestId('videos-all').count()) === 1);
      await p.getByTestId('videos-all').click();
      await p.getByTestId('videos-page').waitFor({ timeout: 30_000 });
      await p.waitForFunction(() => document.querySelectorAll('[data-testid="video-card"]').length > 0);
      const chips = await p.locator('[data-filter]').evaluateAll((els) => els.map((e) => e.getAttribute('data-filter')));
      check('filters: All, IELTS, Foundation, Study Abroad, Getting started, MINO features', chips.join(',') === 'all,ielts,foundation,abroad,getting-started,features', chips.join(','));
      const all = await p.getByTestId('video-card').count();
      await p.locator('[data-filter="abroad"]').click();
      check('a category filter narrows the list', (await p.getByTestId('video-card').count()) === 1 && all > 1);
      await p.locator('[data-filter="features"]').click();
      check('an empty category says so', (await p.getByText('No videos match').count()) === 1);
      await p.locator('[data-filter="all"]').click();
      await p.getByTestId('videos-search').fill('walkthrough');
      check('search by title', (await p.getByTestId('video-card').count()) === 1);
      await p.getByTestId('videos-search').fill('zzzz');
      check('search with no match says so', (await p.getByText('No videos match').count()) === 1);
      await p.getByTestId('videos-search').fill('');
      check('no horizontal scroll on the library at 390px', await noScroll(p));
      await shot(p, 'home-videos-library', false);

      // watch page: nothing from YouTube until play
      await p.goto(BASE + '/videos/preview-4?homePreview=1', { waitUntil: 'load' });
      await p.getByTestId('video-detail').waitFor({ timeout: 30_000 });
      check('before play: no YouTube iframe is loaded and nothing autoplays', (await p.getByTestId('video-iframe').count()) === 0 && (await p.locator('iframe').count()) === 0);
      await p.getByTestId('video-play').click();
      const src = await p.getByTestId('video-iframe').getAttribute('src');
      check('after play: the privacy-enhanced embed (youtube-nocookie) with the validated id', !!src && src.startsWith('https://www.youtube-nocookie.com/embed/AAAAAAAAAAA'), String(src));
      check('"Watch on YouTube" opens in a new tab safely', (await p.getByTestId('video-youtube').getAttribute('rel')) === 'noopener noreferrer' && (await p.getByTestId('video-youtube').getAttribute('target')) === '_blank');
      await p.goto(BASE + '/videos/preview-1?homePreview=1', { waitUntil: 'load' });
      await p.getByTestId('video-detail').waitFor({ timeout: 30_000 });
      check('a sample with a malformed id cannot be played and says it is a sample', (await p.getByTestId('video-play').isDisabled()) && (await p.getByText('This is a development sample, not a real video.').count()) === 1 && (await p.getByTestId('video-youtube').count()) === 0);
      check('no horizontal scroll on the watch page at 390px', await noScroll(p));
      await ctx.close();
    }
    {
      const { ctx, p } = await open(browser, 360);
      await p.evaluate(() => localStorage.setItem('vocabbrain:locale', 'bn'));
      await p.goto(BASE + '/videos?homePreview=1', { waitUntil: 'load' });
      await p.getByTestId('videos-page').waitFor({ timeout: 60_000 });
      check('Bangla library title', /[ঀ-৿]/.test(await p.locator('h1').first().innerText()));
      check('360px: no horizontal scroll', await noScroll(p));
      await ctx.close();
    }
  } finally {
    await browser.close();
  }
  process.exit(report());
}
main().catch((e) => { console.error(e); process.exit(1); });
