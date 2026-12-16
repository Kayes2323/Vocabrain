// Global theme: Light / Dark / System, persistence, no flash, and a dark-mode audit of the main screens.
// Run with `bash scripts/e2e/run.sh theme`. Screenshots go to E2E_SHOTS.
import type { Page } from 'playwright-core';
import { BASE, check, launch, report, shot, signUp, watchErrors } from './helpers';

const errors: string[] = [];
const isDark = (p: Page) => p.evaluate(() => document.documentElement.classList.contains('dark'));
const bg = (p: Page) =>
  p.evaluate(() => {
    const c = document.createElement('canvas'); c.width = c.height = 1;
    const x = c.getContext('2d', { willReadFrequently: true })!;
    x.fillStyle = '#000'; x.fillStyle = getComputedStyle(document.body).backgroundColor; x.fillRect(0, 0, 1, 1);
    const d = x.getImageData(0, 0, 1, 1).data;
    return `rgb(${d[0]}, ${d[1]}, ${d[2]})`;
  });
const lum = (rgb: string) => {
  const m = rgb.match(/\d+(\.\d+)?/g)?.map(Number) ?? [255, 255, 255];
  const c = m.slice(0, 3).map((v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};

async function enterGuest(p: Page) {
  await p.goto(BASE + '/', { waitUntil: 'load' });
  await p.getByRole('button', { name: /Look around first/ }).click();
  await p.getByTestId('spotlight').waitFor({ timeout: 60_000 }).catch(() => {});
}

/** Flags big light surfaces and unreadable text on one screen in dark mode. Images, video, canvas and svg art are ignored. */
async function audit(p: Page) {
  return p.evaluate(() => {
    const cv = document.createElement('canvas'); cv.width = cv.height = 1;
    const cx = cv.getContext('2d', { willReadFrequently: true })!;
    const cache = new Map<string, number[]>();
    // Browsers report oklch() colours as written, so every colour is first turned into plain RGBA through a canvas.
    const parse = (s: string): number[] => {
      let v = cache.get(s);
      if (!v) {
        cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillStyle = s; cx.fillRect(0, 0, 1, 1);
        const d = cx.getImageData(0, 0, 1, 1).data;
        v = [d[0], d[1], d[2], d[3] / 255];
        if (s === 'rgba(0, 0, 0, 0)' || s === 'transparent') v = [0, 0, 0, 0];
        cache.set(s, v);
      }
      return v;
    };
    const L = (c: number[]) => { const k = c.slice(0, 3).map((v) => { const x = v / 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * k[0] + 0.7152 * k[1] + 0.0722 * k[2]; };
    const effectiveBg = (el: Element | null): number[] => {
      for (let e: Element | null = el; e; e = e.parentElement) {
        const c = parse(getComputedStyle(e).backgroundColor);
        if (c.length >= 3 && (c[3] === undefined || c[3] > 0.6)) return c;
      }
      return [8, 14, 32];
    };
    const light: string[] = [];
    const lowText: string[] = [];
    const seen = new Set<string>();
    for (const el of Array.from(document.querySelectorAll('body *'))) {
      const tag = el.tagName.toLowerCase();
      if (['img', 'video', 'canvas', 'svg', 'path', 'picture', 'source', 'script', 'style'].includes(tag) || el.closest('svg, [data-keep-colors]')) continue;
      // The primary colour is a light fill on purpose in dark mode (a strong button on navy); it is not a stray light surface.
      const isPrimary = (el.getAttribute('class') ?? '').split(/\s+/).some((c) => c === 'bg-primary' || c === 'bg-foreground' || c.startsWith('bg-primary/') || c.startsWith('data-[state=checked]:bg-primary'));
      const cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) continue;
      const bgc = parse(cs.backgroundColor);
      if (bgc.length >= 3 && (bgc[3] === undefined || bgc[3] > 0.8) && r.width >= 48 && r.height >= 24 && L(bgc) > 0.72 && !isPrimary && !el.querySelector('img')) {
        const k = `${tag}.${(el.getAttribute('class') ?? '').slice(0, 50)}`;
        if (!seen.has(k)) { seen.add(k); light.push(`${k} ${cs.backgroundColor}`); }
      }
      const own = Array.from(el.childNodes).some((n) => n.nodeType === 3 && (n.textContent ?? '').trim().length > 1);
      if (own && parseFloat(cs.fontSize) >= 11) {
        const fg = parse(cs.color);
        const b = effectiveBg(el);
        const l1 = L(fg), l2 = L(b);
        const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
        if (ratio < 3) {
          const k = `${tag}.${(el.getAttribute('class') ?? '').slice(0, 50)} ${ratio.toFixed(1)}`;
          if (!seen.has(k)) { seen.add(k); lowText.push(`${k} "${(el.textContent ?? '').trim().slice(0, 30)}"`); }
        }
      }
    }
    return { light: light.slice(0, 8), lowText: lowText.slice(0, 8), scroll: document.documentElement.scrollWidth <= document.documentElement.clientWidth };
  });
}

async function main() {
  const browser = await launch();
  try {
    // ---------------- choosing a theme: applied, saved, restored with no flash, and System follows the device
    {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'en-US', timezoneId: 'UTC', colorScheme: 'light' });
      await ctx.addInitScript('window.__name = (f) => f;');
      const p = await ctx.newPage();
      watchErrors(p, 'theme', errors);
      await enterGuest(p);
      check('first visit on a light device: light theme (System is the default)', !(await isDark(p)) && lum(await bg(p)) > 0.8);
      await p.goto(BASE + '/profile/preferences', { waitUntil: 'load' });
      await p.getByTestId('theme-dark').waitFor({ timeout: 60_000 });
      check('Appearance: System is selected until the student chooses', (await p.getByTestId('theme-system').getAttribute('aria-checked')) === 'true');
      await p.getByTestId('theme-dark').click();
      await p.waitForTimeout(400);
      check('choosing Dark switches the whole page to dark', (await isDark(p)) && lum(await bg(p)) < 0.02);
      check('the choice is saved on this device (mino-theme = dark)', (await p.evaluate(() => localStorage.getItem('mino-theme'))) === 'dark');
      check('Dark is shown as selected', (await p.getByTestId('theme-dark').getAttribute('aria-checked')) === 'true');
      await shot(p, 'theme-preferences-dark', true);

      // restored before first paint: look at the very first frame of the next page load
      await p.goto(BASE + '/profile', { waitUntil: 'commit' });
      const early = await p.evaluate(() => document.documentElement.classList.contains('dark')).catch(() => false);
      await p.waitForLoadState('load');
      check('on the next visit the dark class is there from the first moment (no flash of the wrong theme)', early);
      check('and it is still dark after the app has loaded', await isDark(p));

      await p.goto(BASE + '/profile/preferences', { waitUntil: 'load' });
      await p.getByTestId('theme-light').click();
      await p.waitForTimeout(400);
      check('choosing Light switches back to light', !(await isDark(p)) && lum(await bg(p)) > 0.8);
      await p.getByTestId('theme-system').click();
      await p.waitForTimeout(300);
      check('System with a light device is light', !(await isDark(p)));
      await p.emulateMedia({ colorScheme: 'dark' });
      await p.waitForTimeout(400);
      check('System follows the device when it turns dark, live', await isDark(p));
      await p.emulateMedia({ colorScheme: 'light' });
      await p.waitForTimeout(400);
      check('and follows it back to light', !(await isDark(p)));
      await ctx.close();
    }

    // ---------------- the dark audit of the main screens (the theme must hold everywhere, not only in Profile)
    {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'en-US', timezoneId: 'UTC', colorScheme: 'dark' });
      await ctx.addInitScript('window.__name = (f) => f; try { localStorage.setItem("mino-theme", "dark"); } catch (e) {}');
      const p = await ctx.newPage();
      watchErrors(p, 'theme-audit', errors);
      await enterGuest(p);
      const ROUTES = ['/', '/ielts', '/ielts/listening', '/ielts/reading', '/ielts/writing-studio', '/ielts/practice/speaking', '/ielts/vocabulary/notebook', '/mino', '/abroad', '/abroad/countries', '/abroad/country-match', '/abroad/universities', '/ielts/band-calculator', '/videos', '/updates', '/notifications', '/profile', '/profile/ielts', '/profile/preferences', '/ielts/tests', '/ielts/foundation', '/today', '/review'];
      let flagged = 0;
      for (const r of ROUTES) {
        await p.goto(BASE + r, { waitUntil: 'load' });
        await p.waitForTimeout(1200);
        const dark = await isDark(p);
        const a = await audit(p);
        const bad = a.light.length + a.lowText.length;
        if (bad > 0 || !dark || !a.scroll) flagged++;
        console.log(`  ${r.padEnd(34)} dark=${dark} bg=${lum(await bg(p)).toFixed(3)} light=${a.light.length} lowText=${a.lowText.length} scrollOk=${a.scroll}`);
        for (const l of a.light) console.log(`      LIGHT ${l}`);
        for (const l of a.lowText) console.log(`      LOWTEXT ${l}`);
        await shot(p, `dark-${r.replace(/\//g, '_') || 'home'}`, false);
      }
      check(`dark audit: ${ROUTES.length} screens render dark with no big light surfaces or unreadable text`, flagged === 0, `${flagged} screens flagged`);
      await ctx.close();
    }
    // ---------------- dialogs and test screens in dark: the Premium dialog, a test list and a test runner
    {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'en-US', timezoneId: 'UTC', colorScheme: 'dark' });
      await ctx.addInitScript('window.__name = (f) => f; try { localStorage.setItem("mino-theme", "dark"); } catch (e) {}');
      const p = await ctx.newPage();
      watchErrors(p, 'theme-dialogs', errors);
      await signUp(p, 'Rafi', `th-${Date.now()}@test.dev`, 'en');
      await p.goto(BASE + '/profile/membership', { waitUntil: 'load' });
      await p.getByRole('button', { name: /Upgrade to Premium/ }).click();
      await p.getByText('Unlock Premium').waitFor({ timeout: 15_000 });
      await p.waitForTimeout(500);
      const a = await audit(p);
      console.log(`  premium dialog light=${a.light.length} lowText=${a.lowText.length}`);
      for (const l of [...a.light, ...a.lowText]) console.log(`      ${l}`);
      check('Premium dialog in dark: no stray light surface or unreadable text', a.light.length + a.lowText.length === 0);
      await shot(p, 'dark-premium-dialog', false);
      await p.goto(BASE + '/ielts/tests', { waitUntil: 'load' });
      await p.waitForTimeout(1000);
      const link = p.locator('a[href^="/ielts/tests/"]').first();
      if (await link.count()) {
        await link.click();
        await p.waitForTimeout(1500);
        const b = await audit(p);
        console.log(`  test screen ${new URL(p.url()).pathname} light=${b.light.length} lowText=${b.lowText.length}`);
        for (const l of [...b.light, ...b.lowText]) console.log(`      ${l}`);
        check('a test screen in dark: dark page, no unreadable text', (await isDark(p)) && b.lowText.length === 0);
        await shot(p, 'dark-test-screen', false);
      }
      await ctx.close();
    }
    check('no console errors', errors.filter((e) => !/Failed to load resource|favicon|ERR_|403|net::/i.test(e)).length === 0, errors.slice(0, 3).join(' | '));
  } finally {
    await browser.close();
  }
  process.exit(report());
}
main().catch((e) => { console.error(e); process.exit(1); });
