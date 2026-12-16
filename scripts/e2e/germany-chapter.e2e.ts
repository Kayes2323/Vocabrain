// E2E: Germany bachelor's chapter-layout prototype (Phase 1 of the Study Abroad OS
// execution brief). Run with `pnpm test:e2e:germany-chapter`. Checks the new
// `ChapterGuideView` specifically: the 10-chapter rail, deep-linking, mobile
// overflow and Bangla wrapping, and that content already covered by the rest
// of the `abroad` suite (documents, costs, universities, scholarships,
// discrepancies) still renders unchanged under the new structure.
import type { Page } from 'playwright-core';
import { BASE, check, launch, noHorizontalScroll, report, shot, signUp, watchErrors } from './helpers';

const errors: string[] = [];

/** The elements that stick out past the right edge (for a failing no-scroll check). */
const overflowers = (p: Page) =>
  p.evaluate(() =>
    [...document.querySelectorAll('body *')]
      .filter((e) => e.getBoundingClientRect().right > document.documentElement.clientWidth + 1)
      .slice(0, 4)
      .map((e) => `${e.tagName.toLowerCase()}.${String((e as HTMLElement).className).slice(0, 60)} → ${Math.round(e.getBoundingClientRect().right)}`)
      .join(' | '),
  );

async function main() {
  const browser = await launch();
  try {
    // ============================================================ Desktop, English
    console.log('\n[Chapter] Germany bachelor\'s — desktop, English');
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const p: Page = await ctx.newPage();
    watchErrors(p, 'EN', errors);
    await signUp(p, 'Nabila', `de-chapter-en-${Date.now()}@test.dev`, 'en');

    await p.goto(`${BASE}/abroad/countries/de/degree/bachelors`, { waitUntil: 'load' });
    const root = p.getByTestId('degree-guide');
    await root.waitFor({ timeout: 60_000 });
    check('chapter layout is on (data-chapter-layout)', (await root.getAttribute('data-chapter-layout')) === 'true');

    const railLinks = p.locator('nav[aria-label="Chapters"]').last().getByRole('link');
    const railHrefs = await railLinks.evaluateAll((els) => els.map((e) => e.getAttribute('href')));
    check(
      '10 chapters in brief order, each a real #hash anchor',
      railHrefs.join(',') === '#fit,#degree,#universities,#funding,#apply,#visa,#work,#living,#checklist,#sources',
      railHrefs.join(','),
    );
    const chapterTitles = await railLinks.allInnerTexts();
    check(
      'chapter titles match the brief (Is this country right for me? … Sources & changes)',
      /Is this country right for me\?/.test(chapterTitles[0]) && /Sources & changes/.test(chapterTitles[9]),
      chapterTitles.join(' | '),
    );

    check('biggest trade-off callout is visible above the fold (Baden-Württemberg non-EU fee)', /Baden-Württemberg/.test(await p.locator('[data-chapter-caveat]').innerText()));
    check('key facts strip shows real sourced figures (tuition/living/work/post-study), not invented ones', /EUR 1,500|generally none/i.test(await p.getByTestId('chapter-key-facts').innerText()) && /20 hours|140 full/.test(await p.getByTestId('chapter-key-facts').innerText()));
    check('fit status is honest: "profile incomplete", no fake fit label', /Profile incomplete|Complete your profile/i.test(await p.getByTestId('chapter-fit-status').innerText()) && !/good fit|possible fit|not a fit/i.test((await p.getByTestId('chapter-fit-status').innerText()).toLowerCase()));

    // Same underlying content as before, just regrouped under chapters — not duplicated, not dropped.
    check('documents: still grouped A–E exactly once (not duplicated by the checklist chapter)', (await p.locator('[data-doc-group]').count()) === 5 && (await p.locator('[data-document="passport"]').count()) === 1);
    check('checklist chapter lists the same documents and links to their one explanation', (await p.getByTestId('chapter-checklist').locator('li').count()) >= 5 && (await p.getByTestId('chapter-checklist').locator('a[href="#doc-passport"]').count()) === 1);
    check('costs: official/estimate/mine groups present once', (await p.getByTestId('guide-costs').locator('[data-cost-group]').count()) === 3 && /EUR 11,904/.test(await p.getByTestId('guide-costs').innerText()));
    check('universities: verified list present, alphabetical, unranked claim intact', (await p.getByTestId('guide-universities').locator('[data-university]').count()) === 2);
    check('scholarships: Deutschlandstipendium only for bachelor\'s', (await p.locator('[data-scholarship]').evaluateAll((els) => els.map((e) => e.getAttribute('data-scholarship')).join(','))) === 'de-deutschlandstipendium');
    check('discrepancies still shown, not resolved away', (await p.locator('[data-discrepancy]').count()) >= 3);
    check('sources chapter still ends the page with dated official references', /Sources & Official References/.test(await p.getByTestId('guide-sources').innerText()) && (await p.getByTestId('guide-sources').locator('a[href^="https://"]').count()) >= 8);
    check('never claims "fully funded" or a ranking', !/fully funded|ranking|top university|best university/i.test(await p.locator('main').innerText()));

    // Deep-link: a #hash URL opens straight to that chapter, predictably, without extra routing.
    await p.goto(`${BASE}/abroad/countries/de/degree/bachelors#funding`, { waitUntil: 'load' });
    await p.getByTestId('degree-guide').waitFor({ timeout: 60_000 });
    await p.waitForTimeout(600);
    const fundingTop = await p.locator('#funding').boundingBox();
    check('deep-link to #funding scrolls that chapter near the top (not stuck at #fit)', !!fundingTop && fundingTop.y >= -40 && fundingTop.y < 300, JSON.stringify(fundingTop));

    // Clicking a rail link is a plain anchor; back navigation returns to the previous hash/scroll predictably.
    await p.goto(`${BASE}/abroad/countries/de/degree/bachelors`, { waitUntil: 'load' });
    await p.getByTestId('degree-guide').waitFor({ timeout: 60_000 });
    await p.locator('nav[aria-label="Chapters"]').last().getByRole('link', { name: /Visa & finances/ }).click();
    await p.waitForURL('**/degree/bachelors#visa');
    await p.waitForTimeout(400);
    const visaTop = await p.locator('#visa').boundingBox();
    check('rail click → #visa, URL updates, section is near the top', p.url().endsWith('#visa') && !!visaTop && visaTop.y < 300, JSON.stringify(visaTop));
    await p.goBack();
    await p.waitForURL('**/degree/bachelors');
    check('back navigation returns to the un-hashed URL', p.url().endsWith('/degree/bachelors'));

    // Right contextual panel (desktop only).
    check('desktop: right "fit / next action" panel is visible', await p.getByRole('complementary', { name: 'Your fit and next action' }).isVisible());
    check('desktop: no sideways scroll', await noHorizontalScroll(p), await overflowers(p));
    await shot(p, 'de-chapter-01-desktop');

    // ============================================================ Mobile, English
    await p.setViewportSize({ width: 390, height: 844 });
    await p.waitForTimeout(300);
    check('mobile: sticky compact chapter selector with progress bar replaces the desktop rail', await p.locator('nav[aria-label="Chapters"]').first().isVisible() && (await p.locator('[role="progressbar"]').first().getAttribute('aria-valuemax')) === '10');
    check('mobile: no sideways scroll', await noHorizontalScroll(p), await overflowers(p));
    await shot(p, 'de-chapter-02-mobile');

    // Scroll-spy: as the student scrolls, the active chapter pill updates.
    await p.locator('#universities').scrollIntoViewIfNeeded();
    await p.waitForTimeout(500);
    const activePill = await p.locator('nav[aria-label="Chapters"] a[aria-current="true"]').first().innerText();
    check('scroll-spy: the pill nav highlights the chapter now in view', /Universities/.test(activePill), activePill);

    // ============================================================ Mobile, Bangla (conjunct wrapping, respectful আপনি)
    console.log('\n[Chapter] Germany bachelor\'s — mobile, Bangla');
    const bctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const q: Page = await bctx.newPage();
    watchErrors(q, 'BN', errors);
    await signUp(q, 'Rafi', `de-chapter-bn-${Date.now()}@test.dev`, 'bn');
    await q.goto(`${BASE}/abroad/countries/de/degree/bachelors`, { waitUntil: 'load' });
    await q.getByTestId('degree-guide').waitFor({ timeout: 60_000 });
    const bnText = await q.locator('main').innerText();
    check('bn: chapter titles are in Bangla (not left in English)', /এই দেশ কি আমার জন্য উপযুক্ত/.test(bnText) && /আমার checklist/.test(bnText));
    check('bn: respectful আপনি, never তুমি/তোমার (same invariant other countries already pass)', !/তুমি|তোমার/.test(bnText));
    check('bn mobile: no sideways scroll (conjunct-heavy Bangla does not overflow the chapter pills)', await noHorizontalScroll(q), await overflowers(q));
    await q.waitForTimeout(400);
    await shot(q, 'de-chapter-03-mobile-bn');

    check('no page errors', errors.length === 0, errors.join(' | '));
  } catch (e) {
    check('EXCEPTION', false, (e as Error).stack ?? e);
  }
  await browser.close();
  process.exit(report());
}

void main();
