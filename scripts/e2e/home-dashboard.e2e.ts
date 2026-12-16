// Home dashboard (Phase 1): section order, spotlight carousel rules, next-step priority, install card states, no overflow.
// Run with `bash scripts/e2e/run.sh home-dashboard`.
import type { Browser, Page } from 'playwright-core';
import { DEFAULT_SLIDES } from '../../lib/home/default-content';
import { BASE, check, launch, report, shot, signUp, watchErrors } from './helpers';

const errors: string[] = [];
const y = (p: Page, sel: string) => p.locator(sel).first().evaluate((el) => el.getBoundingClientRect().top + window.scrollY).catch(() => -1);
const idx = async (p: Page) => Number(await p.getByTestId('spotlight').getAttribute('data-index'));
const PAST = '2026-01-01T09:00:00.000Z';

async function guest(browser: Browser, opts: { reducedMotion?: 'reduce'; userAgent?: string; standalone?: boolean; width?: number; hasTouch?: boolean } = {}) {
  const ctx = await browser.newContext({ viewport: { width: opts.width ?? 390, height: 844 }, locale: 'en-US', timezoneId: 'UTC', reducedMotion: opts.reducedMotion, userAgent: opts.userAgent, hasTouch: opts.hasTouch });
  await ctx.addInitScript('window.__name = (f) => f;');
  if (opts.standalone) {
    await ctx.addInitScript(`const _mm = window.matchMedia.bind(window); window.matchMedia = (q) => /display-mode: (standalone|minimal-ui)/.test(q) ? { matches: true, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} } : _mm(q);`);
  }
  const p = await ctx.newPage();
  await p.route('**/api/mino/**', (r) => r.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ ok: false, error: 'unavailable' }) }));
  watchErrors(p, 'home-dashboard', errors);
  return { ctx, p };
}

async function enterGuest(p: Page) {
  await p.goto(BASE + '/', { waitUntil: 'load' });
  await p.getByRole('button', { name: /Look around first/ }).click();
  await p.getByTestId('spotlight').waitFor({ timeout: 60_000 });
}

async function main() {
  const browser = await launch();
  try {
    // ---------------- signed-in new student: order, carousel, links
    {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'en-US', timezoneId: 'UTC' });
      await ctx.addInitScript('window.__name = (f) => f;');
      const p = await ctx.newPage();
      watchErrors(p, 'home-signed-in', errors);
      await p.route('**/api/mino/**', (r) => r.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ ok: false, error: 'unavailable' }) }));
      await signUp(p, 'Rafi', `hd-${Date.now()}@test.dev`, 'en');
      await p.getByTestId('spotlight').waitFor({ timeout: 60_000 });

      const order = [await y(p, 'h1'), await y(p, '[data-testid="spotlight"]'), await y(p, '[data-testid="next-step"]'), await y(p, '[data-testid="progress-card"]'), await y(p, '[data-testid="quick-access"]'), await y(p, '[data-testid="whats-new"]'), await y(p, '[data-testid="install-card"]')];
      check('phone order: greeting, spotlight, next step, goal, continue learning, what\'s new, install', order.every((v, i) => v >= 0 && (i === 0 || v > order[i - 1])), JSON.stringify(order));
      check('no videos section when there are no published videos', (await p.getByTestId('latest-videos').count()) === 0);
      check('what\'s new shows only real, dated updates (no video items, 3 at most)', (await p.getByTestId('whats-new-item').count()) === 3);
      check('"see all updates" is on Home; "see all videos" waits for the video library', (await p.getByTestId('whats-new-all').count()) === 1 && (await p.getByTestId('videos-all').count()) === 0);
      check('the install card is on Home for a browser that has not installed MINO', (await p.getByTestId('install-card').count()) === 1);
      check('the first viewport is not crowded: poster and next step are both visible at 390x844', (await y(p, '[data-testid="next-step"]')) < 844);

      // carousel manual controls. The Video Library poster waits for real videos, so it is not a slide yet.
      // The pointer rests on the carousel so the 2 second autoplay cannot race these manual-control checks.
      await p.getByTestId('spotlight').hover();
      const total = await p.getByTestId('spotlight-slide').count();
      check('every default poster is a slide except the one that waits for videos (' + total + ' of ' + DEFAULT_SLIDES.length + ')', total === DEFAULT_SLIDES.length - 1, String(total));
      check('starts on slide 1; no dots, no counter, no "n / total" anywhere', (await idx(p)) === 0 && (await p.getByTestId('spotlight-dot').count()) === 0 && (await p.getByTestId('spotlight-window').count()) === 0 && !/\d+\s*\/\s*\d+/.test(await p.getByTestId('spotlight').innerText()));
      check('the app opens on the IELTS to your dream country poster, the Europe universities one is next', (await p.getByTestId('spotlight-slide').first().getAttribute('data-slide')) === 'banner-ielts-to-dream-country' && (await p.getByTestId('spotlight-slide').nth(1).getAttribute('data-slide')) === 'banner-explore-universities-europe');
      const focusCurrent = () => p.locator('[data-testid="spotlight-slide"]:not([aria-hidden="true"]) a').first().focus();
      await focusCurrent();
      await p.keyboard.press('ArrowRight');
      await p.keyboard.press('ArrowRight');
      check('the right arrow key moves on a slide at a time', (await idx(p)) === 2);
      await p.keyboard.press('ArrowLeft');
      check('and the left key goes back', (await idx(p)) === 1);
      // art: shown whole (contain), never cropped, only the current slide and its neighbours are loaded
      const art = await p.evaluate(() => {
        const frame = document.querySelector<HTMLElement>('[data-testid="spotlight-slide"] [data-testid="spotlight-cta"]');
        const imgs = [...document.querySelectorAll<HTMLImageElement>('[data-testid="spotlight-art"]')];
        return { loaded: imgs.length, fit: imgs[0] ? getComputedStyle(imgs[0]).objectFit : '', ratio: frame ? frame.getBoundingClientRect().width / frame.getBoundingClientRect().height : 0 };
      });
      check('only the current poster and its two neighbours load their picture', art.loaded === 3, JSON.stringify(art));
      check('the poster is fitted whole (contain), not cropped', art.fit === 'contain');
      check('phone frame is 2:1 and steady (about 180px tall at 390px)', art.ratio > 1.9 && art.ratio < 2.1, String(art.ratio));
      await p.setViewportSize({ width: 1280, height: 900 });
      await p.waitForTimeout(150);
      const wide = await p.evaluate(() => { const f = document.querySelector<HTMLElement>('[data-testid="spotlight-slide"] [data-testid="spotlight-cta"]')!; const r = f.getBoundingClientRect(); return { ratio: r.width / r.height, h: r.height }; });
      check('desktop frame is about 21:8 and never taller than 360px', wide.ratio >= 2.4 && wide.h <= 361, JSON.stringify(wide));
      const current = await p.evaluate(async () => { const el = document.querySelector<HTMLImageElement>('[data-testid="spotlight-slide"]:not([aria-hidden="true"]) [data-testid="spotlight-art"]'); if (!el) return false; if (!el.complete) await new Promise((r) => { el.onload = r; el.onerror = r; setTimeout(r, 4000); }); return el.naturalWidth > 0; });
      check('the current poster picture loads', current);
      await p.getByTestId('spotlight').hover();
      await p.getByTestId('spotlight-next').click();
      check('the next arrow moves on', (await idx(p)) === 2);
      await p.getByTestId('spotlight-prev').click();
      await p.getByTestId('spotlight-prev').click();
      await p.getByTestId('spotlight-prev').click();
      check('the previous arrow wraps back to the last slide', (await idx(p)) === total - 1);
      await p.getByTestId('spotlight-next').click();
      check('and the next arrow wraps to the first', (await idx(p)) === 0);
      const exposed = await p.locator('[data-testid="spotlight-slide"]:not([aria-hidden="true"])').count();
      check('only the visible slide is exposed to screen readers', exposed === 1);
      // every poster's link is a real in-app route
      let allOk = true;
      for (const s of DEFAULT_SLIDES) {
        const r = await p.request.get(BASE + s.ctaHref);
        if (r.status() >= 400) { allOk = false; console.log('  bad route', s.ctaHref); }
      }
      check('every poster link opens a real page', allOk);
      const hrefs = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-testid="spotlight-slide"]')].map((li) => [li.getAttribute('data-slide'), li.querySelector('a')?.getAttribute('href') ?? null])));
      check('a poster goes to its own page', hrefs['banner-explore-universities-europe'] === '/abroad/universities' && hrefs['banner-ielts-to-dream-country'] === '/ielts' && hrefs['banner-listening-practice'] === '/ielts/practice/listening' && hrefs['banner-writing-studio'] === '/ielts/writing-studio' && hrefs['banner-ielts-band-calculator'] === '/ielts/band-calculator' && hrefs['banner-speaking-practice'] === '/ielts/practice/speaking');
      check('the video poster is not offered while there are no videos', !('banner-video-library' in hrefs));
      await ctx.close();
    }

    // ---------------- autoplay (fake clock), pause on hover, reduced motion
    {
      const { ctx, p } = await guest(browser);
      await p.clock.install({ time: new Date('2026-12-16T10:00:00Z') });
      await enterGuest(p);
      await p.clock.runFor(2300);
      check('autoplay moves to slide 2 after about 2 seconds', (await idx(p)) === 1, String(await idx(p)));
      await p.setViewportSize({ width: 1280, height: 900 });
      await p.getByTestId('spotlight').hover();
      await p.clock.runFor(12_000);
      check('autoplay pauses while the pointer is over the carousel', (await idx(p)) === 1, String(await idx(p)));
      await p.mouse.move(5, 5);
      await p.clock.runFor(2300);
      check('and resumes after the pointer leaves', (await idx(p)) === 2, String(await idx(p)));
      await p.getByTestId('spotlight').hover();
      await p.getByTestId('spotlight-prev').click();
      await p.mouse.move(5, 5);
      await p.clock.runFor(6000);
      check('a manual move pauses autoplay for a while', (await idx(p)) === 1, String(await idx(p)));
      await p.clock.runFor(10_000);
      check('then autoplay continues', (await idx(p)) >= 2);
      await ctx.close();
    }
    // ---------------- keyboard: reachable, arrows work, keyboard focus pauses autoplay
    {
      const { ctx, p } = await guest(browser);
      await p.clock.install({ time: new Date('2026-12-16T10:00:00Z') });
      await enterGuest(p);
      let inside = false;
      for (let i = 0; i < 25 && !inside; i++) {
        await p.keyboard.press('Tab');
        inside = await p.evaluate(() => Boolean(document.activeElement?.closest('[data-testid="spotlight"]')));
      }
      check('the carousel controls are reachable with the Tab key', inside);
      const focusRing = await p.evaluate(() => { const el = document.activeElement as HTMLElement | null; return el ? getComputedStyle(el).outlineStyle !== 'none' || getComputedStyle(el).boxShadow !== 'none' : false; });
      check('the focused control shows a visible focus indicator', focusRing);
      await p.clock.runFor(12_000);
      check('keyboard focus inside the carousel pauses autoplay', (await idx(p)) === 0, String(await idx(p)));
      await p.keyboard.press('ArrowRight');
      check('the right arrow key moves to the next slide', (await idx(p)) === 1);
      await p.keyboard.press('ArrowLeft');
      check('the left arrow key moves back', (await idx(p)) === 0);
      const hasHeading = await p.evaluate(() => document.querySelectorAll('h1').length === 1);
      check('the page has exactly one h1', hasHeading);
      const unnamed = await p.evaluate(() => [...document.querySelectorAll('button, a')].filter((el) => !(el.textContent ?? '').trim() && !el.getAttribute('aria-label') && !el.querySelector('img[alt]:not([alt=""])')).length);
      check('every button and link has an accessible name', unnamed === 0, String(unnamed));
      await ctx.close();
    }
    {
      const { ctx, p } = await guest(browser, { reducedMotion: 'reduce' });
      await p.clock.install({ time: new Date('2026-12-16T10:00:00Z') });
      await enterGuest(p);
      await p.clock.runFor(20_000);
      check('reduced motion: the carousel never moves by itself', (await idx(p)) === 0);
      await p.locator('[data-testid="spotlight-slide"]:not([aria-hidden="true"]) a').first().focus();
      await p.keyboard.press('ArrowRight');
      check('reduced motion: manual controls still work', (await idx(p)) === 1);
      await ctx.close();
    }

    // ---------------- next step: revision due beats the curriculum step, which stays one tap away
    {
      const { ctx, p } = await guest(browser);
      await enterGuest(p);
      // a guest has no goal yet: the welcome card is the one primary action and there is no next-step card
      check('a student without a goal sees the welcome card, not a next step', (await p.getByTestId('welcome-card').count()) === 1 && (await p.getByTestId('next-step').count()) === 0);
      await p.evaluate((past) => {
        const key = 'vocabbrain:profile:guest';
        const prof = JSON.parse(window.localStorage.getItem(key) ?? '{}');
        prof.userId = 'guest';
        prof.onboardedAt = past;
        prof.ielts = { currentBands: {}, targetBand: 7 };
        prof.revision = { schemaVersion: 1, items: { 'W-GRA-SVA': { code: 'W-GRA-SVA', skill: 'writing', firstSeenAt: past, lastSeenAt: past, occurrences: 3, step: 0, dueAt: past, consecutiveIndependent: 0, status: 'active' } } };
        window.localStorage.setItem(key, JSON.stringify(prof));
      }, PAST);
      await p.reload({ waitUntil: 'load' });
      await p.getByTestId('next-step').waitFor({ timeout: 60_000 });
      check('with revision due, the next step is revision', (await p.getByTestId('next-step').getAttribute('data-kind')) === 'revision' && (await p.getByTestId('next-step-cta').getAttribute('href')) === '/ielts/revision');
      check('the curriculum next step is still one tap away', (await p.getByTestId('home-continue').count()) === 1);
      await shot(p, 'home-next-step-revision', false);
      await ctx.close();
    }

    // ---------------- install card states
    {
      const { ctx, p } = await guest(browser);
      await enterGuest(p);
      check('no install event: honest manual instructions, never "installed"', (await p.getByTestId('install-card').getAttribute('data-mode')) === 'manual');
      await p.getByTestId('install-card-cta').click();
      check('manual: the guide names the browser menu', /Install app|Add to Home screen/.test(await p.getByTestId('install-guide').innerText()));
      // the browser offers its prompt
      await p.evaluate(() => {
        const ev = Object.assign(new Event('beforeinstallprompt'), { prompt: async () => { (window as unknown as { __prompted: boolean }).__prompted = true; }, userChoice: Promise.resolve({ outcome: 'accepted' as const }) });
        window.dispatchEvent(ev);
      });
      await p.waitForFunction(() => document.querySelector('[data-testid="install-card"]')?.getAttribute('data-mode') === 'native');
      check('with the browser event, the card switches to the native prompt', true);
      await p.getByTestId('install-card-cta').click();
      await p.waitForFunction(() => (window as unknown as { __prompted?: boolean }).__prompted === true);
      check('the button opens the browser\'s own prompt from the tap', true);
      await p.waitForFunction(() => !document.querySelector('[data-testid="install-card"]'), undefined, { timeout: 10_000 });
      check('once installed, the card goes away', (await p.getByTestId('install-card').count()) === 0);
      await ctx.close();
    }
    {
      const { ctx, p } = await guest(browser, { userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1', hasTouch: true });
      await enterGuest(p);
      check('iPhone: the card is shown in iOS mode', (await p.getByTestId('install-card').getAttribute('data-mode')) === 'ios');
      await p.getByTestId('install-card-cta').click();
      const steps = await p.getByTestId('install-guide').innerText();
      check('iPhone: step-by-step Share, then Add to Home Screen', /Share/.test(steps) && /Add to Home Screen/.test(steps));
      await ctx.close();
    }
    {
      const { ctx, p } = await guest(browser, { standalone: true });
      await enterGuest(p);
      check('running as the installed app: no install card', (await p.getByTestId('install-card').count()) === 0);
      await ctx.close();
    }

    // ---------------- Bangla and sizes
    {
      const ctx = await browser.newContext({ viewport: { width: 360, height: 780 }, locale: 'en-US', timezoneId: 'UTC' });
      await ctx.addInitScript('window.__name = (f) => f;');
      const p = await ctx.newPage();
      watchErrors(p, 'home-bn', errors);
      await p.route('**/api/mino/**', (r) => r.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ ok: false, error: 'unavailable' }) }));
      await signUp(p, 'Rafi', `hdbn-${Date.now()}@test.dev`, 'bn');
      await p.getByTestId('spotlight').waitFor({ timeout: 60_000 });
      check('Bangla: the first poster\'s link name is in Bangla', /[ঀ-৿]/.test((await p.locator('[data-testid="spotlight-slide"]').first().locator('a').getAttribute('aria-label')) ?? ''));
      check('Bangla at 360px: no horizontal scroll', await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
      for (const w of [390, 768, 1024, 1440]) {
        await p.setViewportSize({ width: w, height: 900 });
        await p.waitForTimeout(150);
        check(`${w}px: no horizontal scroll`, await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
      }
      await ctx.close();
    }
  } finally {
    await browser.close();
  }
  process.exit(report());
}
main().catch((e) => { console.error(e); process.exit(1); });
