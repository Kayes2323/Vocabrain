// Home spotlight poster banners: every poster loads whole, links to its own page, and rotates one at a time, again and again.
// Also takes a screenshot of each poster at phone and desktop width for visual review (E2E_SHOTS).
// Run with `bash scripts/e2e/run.sh home-banners`.
import type { Page } from 'playwright-core';
import { DEFAULT_SLIDES } from '../../lib/home/default-content';
import { BASE, check, launch, report, shot, watchErrors } from './helpers';

const errors: string[] = [];
const idx = async (p: Page) => Number(await p.getByTestId('spotlight').getAttribute('data-index'));

async function enter(browser: Awaited<ReturnType<typeof launch>>, width: number, opts: { clock?: boolean; hasTouch?: boolean } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, locale: 'en-US', timezoneId: 'UTC', hasTouch: opts.hasTouch });
  await ctx.addInitScript('window.__name = (f) => f;');
  const p = await ctx.newPage();
  await p.route('**/api/mino/**', (r) => r.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ ok: false, error: 'unavailable' }) }));
  watchErrors(p, 'home-banners', errors);
  if (opts.clock) await p.clock.install({ time: new Date('2026-12-16T10:00:00Z') });
  await p.goto(BASE + '/', { waitUntil: 'load' });
  await p.getByRole('button', { name: /Look around first/ }).click();
  await p.getByTestId('spotlight').waitFor({ timeout: 60_000 });
  return { ctx, p };
}

const current = (p: Page) => p.locator('[data-testid="spotlight-slide"]:not([aria-hidden="true"])');

async function main() {
  const browser = await launch();
  try {
    // ---- walk every poster at phone and desktop width: loads, is whole, has its link; screenshot each
    for (const width of [390, 1280]) {
      const { ctx, p } = await enter(browser, width);
      const total = await p.getByTestId('spotlight-slide').count();
      let broken = 0;
      let wrongLink = 0;
      let cropped = 0;
      const seen: string[] = [];
      const next = p.getByTestId(width >= 768 ? 'spotlight-next' : 'spotlight-next-compact');
      for (let i = 0; i < total; i++) {
        const li = current(p);
        const id = (await li.getAttribute('data-slide')) ?? '';
        seen.push(id);
        const info = await li.evaluate(async (el) => {
          const img = el.querySelector<HTMLImageElement>('[data-testid="spotlight-art"]');
          if (img && !img.complete) await new Promise((r) => { img.onload = r; img.onerror = r; setTimeout(r, 5000); });
          const a = el.querySelector('a, button');
          const fr = (a as HTMLElement | null)?.getBoundingClientRect();
          const ir = img?.getBoundingClientRect();
          // object-fit: contain never crops, but also make sure the picture box is inside the frame.
          const inside = !!fr && !!ir && ir.left >= fr.left - 1 && ir.right <= fr.right + 1 && ir.top >= fr.top - 1 && ir.bottom <= fr.bottom + 1;
          return { ok: !!img && img.naturalWidth > 0, href: a?.getAttribute('href') ?? null, inside, fit: img ? getComputedStyle(img).objectFit : '' };
        });
        if (!info.ok) { broken++; console.log('  broken art', id); }
        const slide = DEFAULT_SLIDES.find((s) => s.id === id);
        if (!slide || (slide.action !== 'install' && info.href !== slide.ctaHref)) { wrongLink++; console.log('  wrong link', id, info.href); }
        if (!info.inside || info.fit !== 'contain') cropped++;
        await li.locator('a, button').first().evaluate((el) => (el.parentElement as HTMLElement).scrollIntoView({ block: 'nearest' }));
        await p.getByTestId('spotlight').screenshot({ path: `${process.env.E2E_SHOTS ?? '/tmp'}/banner-${width}-${String(i + 1).padStart(2, '0')}-${id.replace('banner-', '')}.png` });
        if (i < total - 1) { await next.click(); await p.waitForTimeout(650); await p.mouse.move(2, 2); }
      }
      check(`${width}px: every poster picture loads (${total} posters)`, broken === 0 && total >= 40, `broken ${broken}, total ${total}`);
      check(`${width}px: every poster links to its own route`, wrongLink === 0);
      check(`${width}px: every poster is fitted whole inside its frame`, cropped === 0, String(cropped));
      check(`${width}px: no poster appears twice`, new Set(seen).size === seen.length);
      check(`${width}px: no horizontal scroll`, await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
      await ctx.close();
    }

    // ---- autoplay goes through every poster, one at a time, in order, and starts over
    {
      const { ctx, p } = await enter(browser, 1280, { clock: true });
      const total = await p.getByTestId('spotlight-slide').count();
      await p.mouse.move(2, 2);
      const order: number[] = [];
      for (let i = 0; i < total * 2 + 1; i++) {
        order.push(await idx(p));
        await p.clock.runFor(2900);
        await p.waitForTimeout(20);
      }
      // Sampling a little faster than the timer can see the same poster twice, never a poster skipped: collapse repeats, then compare.
      const seq = order.filter((v, i) => i === 0 || v !== order[i - 1]);
      const expected = Array.from({ length: seq.length }, (_, i) => i % total);
      check('autoplay shows each poster in turn and wraps around, more than once', seq.length > total + 5 && JSON.stringify(seq) === JSON.stringify(expected), JSON.stringify(seq));
      await ctx.close();
    }

    // ---- swipe on a touch phone moves one poster; a link still opens by tap
    {
      const { ctx, p } = await enter(browser, 390, { hasTouch: true });
      const box = (await p.getByTestId('spotlight').boundingBox())!;
      const cdp = await ctx.newCDPSession(p);
      const swipe = async (dx: number) => {
        const y0 = box.y + box.height / 2;
        const x0 = box.x + box.width / 2;
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x0, y: y0 }] });
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x0 + dx / 2, y: y0 }] });
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x0 + dx, y: y0 }] });
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        await p.waitForTimeout(300);
      };
      await swipe(-140);
      check('swiping left moves to the next poster', (await idx(p)) === 1, String(await idx(p)));
      await swipe(140);
      check('swiping right moves back', (await idx(p)) === 0, String(await idx(p)));
      await swipe(-140); await swipe(140); await swipe(140);
      const total = await p.getByTestId('spotlight-slide').count();
      check('swiping right from the first poster wraps to the last', (await idx(p)) === total - 1, String(await idx(p)));
      await ctx.close();
    }

    // ---- the install poster opens the install steps where the browser has no prompt
    {
      const { ctx, p } = await enter(browser, 390);
      const total = await p.getByTestId('spotlight-slide').count();
      let found = false;
      for (let i = 0; i < total && !found; i++) {
        const id = await current(p).getAttribute('data-slide');
        if (id === 'banner-get-mino-app') { found = true; break; }
        await p.getByTestId('spotlight-next-compact').click();
      }
      check('the install poster is offered on a browser that can install', found);
      if (found) {
        await current(p).locator('button').click();
        await p.getByTestId('install-guide').waitFor({ timeout: 5000 }).catch(() => {});
        check('tapping it shows the install steps (no promise of a prompt the browser cannot give)', (await p.getByTestId('install-guide').count()) === 1);
      }
      await ctx.close();
    }
  } finally {
    await browser.close();
  }
  void shot;
  process.exit(report());
}
main().catch((e) => { console.error(e); process.exit(1); });
