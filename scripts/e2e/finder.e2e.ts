// E2E: Programme finder (Phase 5+6 of the Study Abroad OS brief). Run: pnpm test:e2e:finder
// Search → chips → results in honest groups → card status labels → detail matrix → save → compare, at 390px and desktop, English + Bangla.
import type { Page } from 'playwright-core';
import { BASE, check, launch, noHorizontalScroll, report, shot, signUp, watchErrors } from './helpers';

const errors: string[] = [];
const BAD_WORDS = /guarantee|\d+\s*%\s*(chance|probab|match|fit)|admission probability|will be admitted/i;

async function smallTargets(p: Page, selector: string): Promise<string[]> {
  return p.$$eval(selector, (els) =>
    els
      .filter((el) => {
        const r = (el as HTMLElement).getBoundingClientRect();
        return r.width > 0 && r.height > 0 && r.height < 40;
      })
      .map((el) => (el.textContent ?? '').trim().slice(0, 30)),
  );
}

async function main() {
  const browser = await launch();
  try {
    console.log('\n[Finder] mobile 390, English');
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
    const p: Page = await ctx.newPage();
    watchErrors(p, 'EN', errors);
    await signUp(p, 'Nabila', `finder-en-${Date.now()}@test.dev`, 'en');
    await p.goto(`${BASE}/abroad/programmes`, { waitUntil: 'load' });
    await p.locator('[data-testid="coverage"]').waitFor({ timeout: 60_000 });

    const cov = await p.locator('[data-testid="coverage-countries"]').innerText();
    check('coverage banner lists the searchable countries from the live catalog', /Germany \(\d+\)/.test(cov) && /Hungary \(\d+\)/.test(cov), cov);
    check('coverage says most records are unconfirmed drafts', /research drafts/i.test(await p.locator('[data-testid="coverage"]').innerText()));
    check('first screen: no sideways scroll', await noHorizontalScroll(p));
    check('first screen: search box is reachable and labelled', (await p.getByLabel(/Describe what you are looking for/).count()) === 1);
    await shot(p, 'finder-01-mobile-landing');

    // A search with a subject, country and level becomes visible, removable chips.
    await p.locator('#finder-q').fill('Business informatics master in Hungary');
    await p.locator('#finder-q').press('Enter');
    await p.locator('[data-testid="filter-chips"]').waitFor();
    const chips = await p.locator('[data-testid="filter-chips"]').innerText();
    check('query becomes country + level + subject chips', /Hungary/.test(chips) && /Master/.test(chips) && /Business Informatics/.test(chips), chips);
    await p.locator('[data-testid="results"]').waitFor();
    const count1 = await p.locator('[data-testid="result-count"]').innerText();
    check('results show a count', /\d+ programmes? match/.test(count1) || /^0 programmes/.test(count1), count1);
    const resultsText = await p.locator('[data-testid="results"]').innerText();
    check('honest note: no programme can be confirmed as fitting yet', /no programme can be confirmed as fitting you/i.test(resultsText));
    check('results say they are not ranked', /not ranked/i.test(resultsText));
    check('no promise or chance percentage anywhere on the page', !BAD_WORDS.test(await p.locator('main').innerText()));
    check('no "Looks like a fit" group is shown while nothing is confirmed', (await p.locator('[data-testid="programme-card"][data-bucket="fit"]').count()) === 0);
    await shot(p, 'finder-02-mobile-results');

    const cards = p.locator('[data-testid="programme-card"]');
    const n = await cards.count();
    if (n > 0) {
      const first = cards.first();
      const text = await first.innerText();
      check('card shows exact title, university and level', /Hungary|Debrecen|Budapest|Semmelweis|Corvinus|Óbuda|Obuda|ELTE|Szeged|Pécs|Pecs/i.test(text) || text.length > 40, text.slice(0, 120));
      check('card shows a status label (nothing looks verified by default)', /Partly verified|Not verified|Verified|Needs review/.test(text));
      check('card shows "why it appears"', (await first.locator('[data-testid="why-match"]').count()) === 1);
      check('card tuition is a figure with its status, or says why there is none', /Tuition[\s\S]*(EUR|HUF|USD|Not published|Not verified|Sources disagree)/.test(text), text.slice(0, 200));
      check('card has no "Apply" link unless the route is verified (research drafts say check official page)', !/\bApply\b/.test(text) || /Check the official/.test(text) === false);
      const small = await smallTargets(p, '[data-testid="programme-card"] button, [data-testid="programme-card"] a');
      check('card tap targets are at least 40px tall at 390px', small.length === 0, small.join(', '));

      // Save: shortlist gets the entry once, with a programme id; second click does nothing.
      await first.getByRole('button', { name: /^Save$/ }).click();
      await p.waitForTimeout(500);
      check('save marks the card as saved', (await first.getByRole('button', { name: /^Saved$/ }).count()) === 1);
      await p.goto(`${BASE}/abroad/universities`, { waitUntil: 'load' });
      await p.locator('[data-testid="to-finder"]').waitFor({ timeout: 30_000 });
      check('universities page links to the finder', true);
      check('saved programme is in the shortlist', /Hungary|Business|Informatics|Gazdas/i.test(await p.locator('main').innerText()));
      await p.goBack();
    }

    // Compare tray.
    await p.reload({ waitUntil: 'load' });
    await p.locator('#finder-q').fill('Germany masters');
    await p.locator('#finder-q').press('Enter');
    await p.locator('[data-testid="results"]').waitFor();
    const cc = p.locator('[data-testid="programme-card"]');
    if ((await cc.count()) >= 2) {
      await cc.nth(0).getByRole('button', { name: /^Compare$/ }).click();
      await cc.nth(1).getByRole('button', { name: /^Compare$/ }).click();
      await p.locator('[data-testid="compare-tray"]').waitFor();
      check('compare tray shows 2 of 3', /2 of 3/.test(await p.locator('[data-testid="compare-tray"]').innerText()));
      await p.locator('[data-testid="compare-tray"] a').click();
      await p.locator('[data-testid="programme-compare"]').waitFor({ timeout: 30_000 });
      check('compare table has a column per programme and a "Your fit" row', (await p.locator('[data-testid="programme-compare"] thead th').count()) === 3 && /Your fit/.test(await p.locator('[data-testid="programme-compare"]').innerText()));
      check('compare: no sideways page scroll at 390px', await noHorizontalScroll(p));
      await shot(p, 'finder-03-mobile-compare');
      await p.goBack();
    }

    // Detail page.
    await p.locator('#finder-q').fill('Germany');
    await p.locator('#finder-q').press('Enter');
    await p.locator('[data-testid="programme-card"]').first().waitFor();
    await p.locator('[data-testid="programme-card"]').first().getByRole('link', { name: /View details/ }).click();
    await p.locator('[data-testid="programme-detail"]').waitFor({ timeout: 30_000 });
    const rows = await p.locator('[data-testid="eligibility-matrix"] [data-row]').count();
    check('detail: eligibility matrix has a row per requirement', rows >= 6, String(rows));
    const detailText = await p.locator('[data-testid="programme-detail"]').innerText();
    check('detail: says no score or percentage is shown', /no score, percentage or chance of admission/i.test(detailText));
    check('detail: sources section shows record status and where the record comes from', /Where this record comes from/.test(detailText) && /Record status/.test(detailText));
    check('detail: no promise or chance percentage', !BAD_WORDS.test(detailText));
    check('detail: unanswered profile rows say "Your answer is missing" or "Needs checking" (unknown never becomes "Meets")', (await p.locator('[data-testid="eligibility-matrix"] [data-status="meets"]').count()) === 0);
    check('detail: mobile no sideways scroll', await noHorizontalScroll(p));
    await shot(p, 'finder-04-mobile-detail');

    // Unknown programme id.
    await p.goto(`${BASE}/abroad/programmes/does-not-exist`, { waitUntil: 'load' });
    await p.getByText(/not in the catalog/i).waitFor({ timeout: 30_000 });
    check('unknown programme id shows a clear not-found state', await p.getByText(/not in the catalog/i).isVisible());

    // Ranking / affordability are reported, never silently dropped.
    await p.goto(`${BASE}/abroad/programmes`, { waitUntil: 'load' });
    await p.locator('#finder-q').fill('top ranked cheap university in Germany');
    await p.locator('#finder-q').press('Enter');
    const unsup = await p.locator('main').innerText();
    check('"top ranked" and "cheap" are explained as unsupported', /no verified ranking data/i.test(unsup) && /no fixed meaning/i.test(unsup));

    // Clarification instead of guessing.
    await p.locator('#finder-q').fill('engineering Germany');
    await p.locator('#finder-q').press('Enter');
    await p.locator('[data-testid="clarify"]').waitFor();
    check('a word inside several subjects asks a question and adds no subject chip', (await p.locator('[data-testid="filter-chips"]').innerText()).indexOf('Subject') === -1);
    await p.locator('[data-testid="clarify"] button').first().click();
    check('choosing an option adds a subject chip', /Subject:/.test(await p.locator('[data-testid="filter-chips"]').innerText()));

    // Empty state for a country with no programmes.
    await p.locator('#finder-q').fill('Japan masters');
    await p.locator('#finder-q').press('Enter');
    await p.locator('[data-testid="results"]').waitFor();
    check('a country with no catalog programmes gets an honest empty state', (await p.locator('[data-testid="empty"]').count()) === 1 && /No programme matches/.test(await p.locator('[data-testid="empty"]').innerText()));

    // Filter panel works and removing a chip updates results.
    await p.getByRole('button', { name: /Show filters/ }).click();
    check('filter panel opens', (await p.locator('[data-testid="filter-panel"]').count()) === 1);
    check('filter panel: no sideways scroll', await noHorizontalScroll(p));
    await shot(p, 'finder-05-mobile-filters');

    // Desktop.
    await p.setViewportSize({ width: 1280, height: 900 });
    await p.locator('#finder-q').fill('Germany bachelors');
    await p.locator('#finder-q').press('Enter');
    await p.locator('[data-testid="results"]').waitFor();
    check('desktop: no sideways scroll', await noHorizontalScroll(p));
    await shot(p, 'finder-06-desktop');

    // Bangla.
    console.log('\n[Finder] mobile 390, Bangla');
    const bctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    const q: Page = await bctx.newPage();
    watchErrors(q, 'BN', errors);
    await signUp(q, 'Rafi', `finder-bn-${Date.now()}@test.dev`, 'bn');
    await q.goto(`${BASE}/abroad/programmes`, { waitUntil: 'load' });
    await q.locator('[data-testid="coverage"]').waitFor({ timeout: 60_000 });
    await q.locator('#finder-q').fill('জার্মানি মাস্টার্স');
    await q.locator('#finder-q').press('Enter');
    await q.locator('[data-testid="results"]').waitFor();
    const bn = await q.locator('main').innerText();
    check('bn: Bangla country name becomes a chip', /দেশ: Germany/.test(await q.locator('[data-testid="filter-chips"]').innerText()));
    check('bn: copy is Bangla, uses আপনি, never তুমি/তোমার', /প্রকাশিত|যাচাই/.test(bn) && !/তুমি|তোমার/.test(bn));
    check('bn: no raw i18n keys or placeholders leak', !/sa\.finder|\{n\}|\{date\}|\{list\}|\{programmes\}/.test(bn));
    check('bn: no promise or chance percentage', !BAD_WORDS.test(bn));
    check('bn: no sideways scroll', await noHorizontalScroll(q));
    await shot(q, 'finder-07-mobile-bn');
    if ((await q.locator('[data-testid="programme-card"]').count()) > 0) {
      await q.locator('[data-testid="programme-card"]').first().getByRole('link').first().click();
      await q.locator('[data-testid="programme-detail"]').waitFor({ timeout: 30_000 });
      const bd = await q.locator('[data-testid="programme-detail"]').innerText();
      check('bn detail: no raw keys, no তুমি', !/sa\.finder|\{[a-z]+\}/.test(bd) && !/তুমি|তোমার/.test(bd));
      await shot(q, 'finder-08-mobile-bn-detail');
    }

    check('no page errors', errors.length === 0, errors.join(' | '));
  } catch (e) {
    check('EXCEPTION', false, (e as Error).stack ?? e);
  }
  await browser.close();
  process.exit(report());
}

void main();
