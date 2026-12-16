// Home dashboard: screenshots of Home at the target sizes, in English and Bangla, guest and signed-in.
// Run with `E2E_SHOTS=<dir> bash scripts/e2e/run.sh home-shots`.
import { BASE, check, launch, report, signUp, watchErrors } from './helpers';
import type { Page } from 'playwright-core';

const errors: string[] = [];
const SIZES = [
  { name: '360', w: 360, h: 780 },
  { name: '390', w: 390, h: 844 },
  { name: '768', w: 768, h: 1024 },
  { name: '1024', w: 1024, h: 768 },
  { name: '1440', w: 1440, h: 900 },
];

async function settle(p: Page) {
  await p.waitForTimeout(1500);
}

async function main() {
  const prefix = process.env.HOME_SHOT_PREFIX ?? 'home';
  const browser = await launch();
  try {
    for (const lang of ['en', 'bn'] as const) {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'en-US', timezoneId: 'UTC' });
      await ctx.addInitScript('window.__name = (f) => f;');
      const p = await ctx.newPage();
      watchErrors(p, `home-shots-${lang}`, errors);
      await p.route('**/api/mino/**', (r) => r.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ ok: false, error: 'unavailable' }) }));
      try {
        await signUp(p, 'Kayes', `home-${lang}-${Date.now()}@test.dev`, lang);
      } catch (e) {
        console.log('BODY:', (await p.locator('body').innerText().catch(() => '?')).slice(0, 400));
        throw e;
      }
      await p.goto(BASE + (process.env.HOME_PREVIEW ? '/?homePreview=1' : '/'), { waitUntil: 'load' });
      await p.getByRole('heading', { level: 1 }).waitFor({ timeout: 60_000 });
      for (const s of SIZES) {
        await p.setViewportSize({ width: s.w, height: s.h });
        await settle(p);
        const dir = process.env.E2E_SHOTS ?? '.e2e-shots';
        await p.screenshot({ path: `${dir}/${prefix}-${lang}-${s.name}.png`, fullPage: true });
        const overflow = await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
        check(`${lang} ${s.name}px: no horizontal page scroll`, !overflow);
      }
      await ctx.close();
    }
  } finally {
    await browser.close();
  }
  process.exit(report());
}
main().catch((e) => { console.error(e); process.exit(1); });
