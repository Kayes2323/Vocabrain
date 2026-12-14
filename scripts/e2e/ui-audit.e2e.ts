// UI/UX audit: opens the main screens at phone / tablet / desktop widths as a signed-in student,
// takes a screenshot of each and measures common layout and accessibility faults.
// Runs on the local emulators like every E2E spec; nothing touches production.
//   E2E_SHOTS=<dir> bash scripts/e2e/run.sh ui-audit
import fs from 'node:fs';
import path from 'node:path';
import type { Page } from 'playwright-core';
import { BASE, launch, SHOTS, shot, signIn, signUp, watchErrors } from './helpers';

const ALL_ROUTES = [
  '/', '/today', '/review', '/mino', '/profile',
  '/ielts', '/ielts/plan', '/ielts/progress', '/ielts/foundation', '/ielts/vocabulary', '/ielts/vocabulary/notebook',
  '/ielts/writing-studio', '/ielts/writing-studio/task1', '/ielts/writing-studio/task2',
  '/ielts/listening', '/ielts/reading', '/ielts/tests', '/ielts/full-mock-test', '/ielts/band-calculator', '/ielts/diagnostic',
  '/practice/speaking', '/practice/writing',
  '/abroad', '/abroad/countries', '/abroad/universities', '/abroad/scholarships', '/abroad/visa', '/abroad/cost', '/abroad/journey',
];
const ROUTES = process.env.AUDIT_ROUTES ? process.env.AUDIT_ROUTES.split(',') : ALL_ROUTES;
const ALL_VIEWS = [
  { name: 'phone', width: 390, height: 844, mobile: true, scale: 2 },
  { name: 'tablet', width: 768, height: 1024, mobile: false, scale: 1 },
  { name: 'desktop', width: 1440, height: 900, mobile: false, scale: 1 },
] as const;
const VIEWS = process.env.AUDIT_VIEWS ? ALL_VIEWS.filter((v) => process.env.AUDIT_VIEWS!.split(',').includes(v.name)) : ALL_VIEWS;

const EMAIL = 'audit@example.com';

/** Measured inside the page. Returns plain, serialisable facts. */
function measure() {
  const vw = document.documentElement.clientWidth;
  const visible = (el: Element) => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && Number(s.opacity) > 0;
  };
  const name = (el: Element) => ((el.getAttribute('aria-label') || (el as HTMLElement).innerText || el.getAttribute('title') || el.tagName) + '').trim().replace(/\s+/g, ' ').slice(0, 38);
  const where = (el: Element) => `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}.${String((el as HTMLElement).className || '').split(/\s+/).slice(0, 3).join('.')}`;

  const all = [...document.querySelectorAll('body *')].filter(visible);
  const overflowing = all
    .filter((el) => el.getBoundingClientRect().right > vw + 1 && !el.closest('[class*="overflow-x"],[class*="overflow-auto"],[class*="snap-x"]'))
    .slice(0, 6)
    .map((el) => `${where(el)} right=${Math.round(el.getBoundingClientRect().right)}`);

  const controls = [...document.querySelectorAll('button,[role=button],[role=tab],[role=radio],[role=switch],[role=checkbox],input:not([type=hidden]),select,textarea,a[href]')]
    .filter(visible)
    .filter((el) => !(el.tagName === 'A' && getComputedStyle(el).display === 'inline'));
  const smallTargets = controls.filter((el) => { const r = el.getBoundingClientRect(); return r.height < 40 || r.width < 40; });
  const unnamed = controls.filter((el) => el.tagName !== 'INPUT' && el.tagName !== 'SELECT' && el.tagName !== 'TEXTAREA' && !name(el).replace(el.tagName, '').trim() && !el.querySelector('img[alt]:not([alt=""])') && !el.getAttribute('aria-labelledby'));

  const tiny = all.filter((el) => {
    const own = [...el.childNodes].some((n) => n.nodeType === 3 && (n.textContent || '').trim().length > 2);
    return own && parseFloat(getComputedStyle(el).fontSize) < 12;
  });
  const imgNoAlt = [...document.images].filter((i) => visible(i) && !i.hasAttribute('alt'));
  const main = document.querySelector('main');
  const mainBox = main?.getBoundingClientRect();
  const text = document.body.innerText || '';

  return {
    docOverflow: document.documentElement.scrollWidth > vw + 1,
    overflowing,
    smallTargets: smallTargets.length,
    smallSamples: smallTargets.slice(0, 5).map((el) => `${name(el)} ${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)}`),
    unnamed: unnamed.length,
    unnamedSamples: unnamed.slice(0, 4).map(where),
    tinyText: tiny.length,
    tinySamples: tiny.slice(0, 4).map((el) => `${name(el)} ${getComputedStyle(el).fontSize}`),
    imgNoAlt: imgNoAlt.length,
    h1: document.querySelectorAll('h1').length,
    skeletons: document.querySelectorAll('[class*="animate-pulse"]').length,
    errorText: /Application error|Something went wrong|Unhandled|404|This page could not be found/i.test(text),
    mainWidth: mainBox ? Math.round(mainBox.width) : null,
    scrollHeight: document.documentElement.scrollHeight,
    textLen: text.length,
    title: document.title,
  };
}

async function main() {
  fs.mkdirSync(SHOTS, { recursive: true });
  const browser = await launch();
  const results: Record<string, unknown>[] = [];

  // One account, created on the phone; the other widths sign in as the same student.
  const first = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const fp = await first.newPage();
  await signUp(fp, 'Audit', EMAIL, 'en');
  await first.close();

  for (const v of VIEWS) {
    const ctx = await browser.newContext({ viewport: { width: v.width, height: v.height }, deviceScaleFactor: v.scale, isMobile: v.mobile, hasTouch: v.mobile });
    await ctx.addInitScript('window.__name = (f) => f;'); // tsx wraps named functions; the page has no such helper
    const p: Page = await ctx.newPage();
    const errors: string[] = [];
    watchErrors(p, v.name, errors);
    await signIn(p, EMAIL);
    // signIn() returns as soon as the form is submitted (the URL is already '/'): wait until the app actually replaces the login screen.
    await p.getByText('Welcome to Mino').waitFor({ state: 'detached', timeout: 60_000 });
    await p.waitForTimeout(2500);
    for (const route of ROUTES) {
      const tag = `${v.name}${route === '/' ? '-home' : route.replace(/\//g, '-')}`;
      const before = errors.length;
      try {
        await p.goto(BASE + route, { waitUntil: 'load', timeout: 90_000 });
        await p.waitForTimeout(1600);
        const m = await p.evaluate(measure);
        await shot(p, tag, false);
        // Phone only: scroll to the very end and check the fixed bottom navigation does not cover the last content.
        let navCoversBy: number | null = null;
        if (v.name === 'phone') {
          await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
          await p.waitForTimeout(400);
          navCoversBy = await p.evaluate(() => {
            const nav = document.querySelector('[data-testid="bottom-nav"]');
            const last = [...document.querySelectorAll('main *')].filter((e) => { const r = e.getBoundingClientRect(); return e.children.length === 0 && r.height > 0 && r.width > 0; }).reduce((a, e) => Math.max(a, e.getBoundingClientRect().bottom), 0);
            return nav ? Math.round(Math.max(0, last - nav.getBoundingClientRect().top)) : null;
          });
          await shot(p, `${tag}-bottom`, false);
        }
        results.push({ view: v.name, route, ...m, navCoversBy, consoleErrors: errors.slice(before) });
        console.log('OK  ', v.name, route);
      } catch (e) {
        results.push({ view: v.name, route, failed: (e as Error).message.split('\n')[0] });
        console.log('FAIL', v.name, route, (e as Error).message.split('\n')[0]);
      }
      fs.writeFileSync(path.join(SHOTS, 'audit.json'), JSON.stringify(results, null, 1));
    }
    await ctx.close();
  }
  await browser.close();
}

main().catch((e) => { console.error(e); process.exit(1); });
