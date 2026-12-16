// E2E: Scholarship intelligence + three-money cost planner (Phase 7 of the Study Abroad OS brief). Run: pnpm test:e2e:funding
// Coverage taxonomy, Bangladesh evidence, honest fit rows, three kinds of money, user-entered exchange rates; 390px + desktop, English + Bangla.
import type { Page } from 'playwright-core';
import { BASE, check, launch, noHorizontalScroll, patchField, report, shot, signUp, uidOf, watchErrors } from './helpers';

const errors: string[] = [];
const BAD_WORDS = /guarantee|\d+\s*%\s*(chance|probab|match|fit)|admission probability|will be admitted|you are eligible/i;

async function seed(p: Page, over: object = {}) {
  const uid = await uidOf(p);
  if (!uid) throw new Error('no uid');
  await patchField(`users/${uid}`, 'app.abroad', {
    degreeLevel: 'masters',
    subject: 'Computer Science',
    preferredCountryCodes: ['DE'],
    student: { nationality: 'bangladesh', budget: { total: { amount: 100000, currency: 'EUR' } } },
    ...over,
  });
}

async function main() {
  const browser = await launch();
  try {
    console.log('\n[Funding] mobile 390, English');
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
    const p: Page = await ctx.newPage();
    watchErrors(p, 'EN', errors);
    await signUp(p, 'Nabila', `funding-en-${Date.now()}@test.dev`, 'en');
    await seed(p);

    await p.goto(`${BASE}/abroad/scholarships?country=tr`, { waitUntil: 'load' });
    await p.locator('[data-funding]').first().waitFor({ timeout: 60_000 });
    const tr = p.locator('[data-funding][data-coverage-class="fully-funded-confirmed"]');
    check('TR: a record naming all five parts is the only "fully funded (confirmed)" kind', (await tr.count()) >= 1 && /Fully funded \(all five parts named\)/.test(await tr.first().innerText()));
    check('TR: all five component chips are shown with their state', (await tr.first().locator('[data-component]').count()) === 5 && (await tr.first().locator('[data-component][data-state="covered"]').count()) === 5);
    check('explainer: tuition-free is not funded', /Tuition-free is not the same as funded/.test(await p.getByTestId('fund-explainer').innerText()));
    check('mobile: no sideways scroll', await noHorizontalScroll(p));
    await shot(p, 'funding-01-mobile-tr');

    await p.goto(`${BASE}/abroad/scholarships`, { waitUntil: 'load' });
    await p.locator('[data-funding]').first().waitFor({ timeout: 60_000 });
    const notFull = await p.locator('[data-funding]:not([data-coverage-class="fully-funded-confirmed"])').evaluateAll((els) => els.map((e) => (e.querySelector('div') as HTMLElement | null)?.innerText ?? ''));
    check('no other record is labelled "Fully funded" in its coverage chip', notFull.length > 3 && notFull.every((t) => !/Fully funded/i.test(t)), notFull.slice(0, 2).join('|'));
    check('every coverage chip row has five components', (await p.locator('[data-funding]').evaluateAll((els) => els.every((e) => e.querySelectorAll('[data-component]').length === 5))));

    await p.locator('[data-coverage-filter="fully-funded-confirmed"]').click();
    const onlyFull = await p.locator('[data-funding]').evaluateAll((els) => els.map((e) => e.getAttribute('data-coverage-class')));
    check('coverage filter "fully funded" keeps only confirmed records', onlyFull.length >= 1 && onlyFull.every((c) => c === 'fully-funded-confirmed'), onlyFull.join(','));
    await p.locator('[data-coverage-filter="any"]').click();

    await p.getByTestId('fund-bd-only').check();
    const bd = await p.locator('[data-funding]').evaluateAll((els) => els.map((e) => e.getAttribute('data-nationality')));
    check('"Bangladesh confirmed only" never lets an unverified record through', bd.length >= 1 && bd.every((x) => x === 'verified-eligible'), bd.join(','));
    await p.getByTestId('fund-bd-only').uncheck();

    await p.getByTestId('fund-timing').selectOption('open');
    const openStatuses = await p.locator('[data-scholarship]').evaluateAll((els) => els.map((e) => e.getAttribute('data-status')));
    check('timing "open now" lists only records whose dates make them open', openStatuses.every((s) => s === 'open'), openStatuses.join(','));
    await p.getByTestId('fund-timing').selectOption('any');

    // Fit rows: Spain (AECID) does not list Bangladesh.
    await p.goto(`${BASE}/abroad/scholarships?country=es`, { waitUntil: 'load' });
    await p.locator('[data-funding]').first().waitFor({ timeout: 60_000 });
    const es = p.locator('[data-funding="es-aecid-latam-africa-asia"]');
    if (await es.count()) {
      await es.getByTestId('fund-fit').locator('summary').click();
      check('ES AECID: Bangladesh not on the official list → "not eligible on the points MINO can check"', (await es.locator('[data-outcome]').getAttribute('data-outcome')) === 'not-eligible' && (await es.locator('[data-fit="nationality"]').getAttribute('data-fit-status')) === 'does-not-meet');
    } else check('ES AECID is listed for a master’s student', false);

    // A record that does not name Bangladesh is never "meets".
    await p.goto(`${BASE}/abroad/scholarships?country=de`, { waitUntil: 'load' });
    await p.locator('[data-funding]').first().waitFor({ timeout: 60_000 });
    const rows = await p.locator('[data-funding][data-nationality="not-verified"] [data-fit="nationality"]').evaluateAll((els) => els.map((e) => e.getAttribute('data-fit-status')));
    check('unverified nationality is never shown as "meets"', rows.every((s) => s !== 'meets'), rows.join(','));
    check('"other rules" row is always "check on the official page"', (await p.locator('[data-fit="other"]').evaluateAll((els) => els.every((e) => e.getAttribute('data-fit-status') === 'needs-verification'))));
    check('fit outcome is never plain "eligible"; no percentages or promises', (await p.locator('[data-outcome]').evaluateAll((els) => els.every((e) => !/^eligible/i.test((e as HTMLElement).innerText)))) && !BAD_WORDS.test(await p.locator('main').innerText()));

    // Regression: behaviour the older Study Abroad e2e pins for this page.
    await p.goto(`${BASE}/abroad/scholarships?country=ca`, { waitUntil: 'load' });
    await p.getByTestId('schol-empty').waitFor({ timeout: 60_000 });
    check('regression CA: still no invented scholarships', /No verified scholarships here yet/.test(await p.getByTestId('schol-empty').innerText()));
    await p.goto(`${BASE}/abroad/scholarships?country=kr`, { waitUntil: 'load' });
    await p.locator('[data-scholarship]').first().waitFor({ timeout: 60_000 });
    check('regression KR: GKS in the source’s words, no "Fully funded"/"Partly funded" on the card', /Airfare, Korean language training fees, tuition and monthly allowances/.test((await p.locator('[data-scholarship]').allInnerTexts()).join(' ')) && !/Fully funded|Partly funded/.test((await p.locator('[data-scholarship]').allInnerTexts()).join(' ')));

    console.log('\n[Funding] cost planner, mobile English');
    await p.goto(`${BASE}/abroad/cost?country=de`, { waitUntil: 'load' });
    await p.getByTestId('three-money').waitFor({ timeout: 60_000 });
    check('three kinds of money are separate panels', (await p.locator('[data-money]').evaluateAll((els) => els.map((e) => e.getAttribute('data-money')).join(','))) === 'proof-of-funds,mandatory,living');
    check('DE: the blocked-account figure sits under "money to show", not under fees', (await p.locator('[data-money="proof-of-funds"] [data-figure="guide-blocked-account"]').count()) === 1 && (await p.locator('[data-money="mandatory"] [data-figure="guide-blocked-account"]').count()) === 0);
    check('DE: university tuition examples are listed but flagged "not added"', (await p.locator('[data-money="mandatory"] [data-figure][data-period="unspecified"]').count()) >= 2);
    check('each figure shows a source', (await p.locator('[data-figure]').evaluateAll((els) => els.every((e) => /Source:/.test((e as HTMLElement).innerText)))));
    check('DE masters, tuition unknown → "not enough information" (never within budget)', (await p.getByTestId('three-money-result').getAttribute('data-status')) === 'not-enough-information' && /No tuition figure is verified/.test(await p.getByTestId('plan-reasons').innerText()));
    await p.getByTestId('plan-tuition-none').check();
    await p.getByTestId('plan-years').fill('2');
    check('with "no tuition charged" + years: EUR 100,000 budget → within budget', (await p.getByTestId('three-money-result').getAttribute('data-status')) === 'within-budget', await p.getByTestId('three-money-result').innerText());
    check('proof of funds is checked separately against the stated total', (await p.getByTestId('proof-check').getAttribute('data-status')) === 'covers');
    check('part-time income is stated as never used', /part-time/i.test(await p.getByTestId('three-money-result').innerText()));
    check('regression: the older cost view and its test ids remain', (await p.getByTestId('cost-groups').count()) === 1 && (await p.getByTestId('cost-plan').count()) === 1 && (await p.getByTestId('cost-available').count()) === 1);
    check('mobile cost planner: no sideways scroll', await noHorizontalScroll(p));
    await shot(p, 'funding-02-mobile-cost');

    // A scholarship is only subtracted where the source confirms the component.
    await p.getByTestId('plan-scholarship').selectOption({ index: 1 });
    check('a tested scholarship lists what is not subtracted and why', (await p.getByTestId('plan-not-applied').count()) + (await p.getByTestId('plan-offsets').count()) >= 1);

    // Exchange rates are only what the student types.
    await p.goto(`${BASE}/abroad/cost?country=kr`, { waitUntil: 'load' });
    await p.getByTestId('three-money').waitFor({ timeout: 60_000 });
    const krFigures = (await p.locator('[data-figure]').count()) + (await p.locator('[data-estimate]').count());
    check('KR figures are in KRW and are not converted on their own', krFigures >= 1 && (await p.getByTestId('three-money-result').getAttribute('data-status')) === 'not-enough-information');
    if ((await p.getByTestId('plan-unconverted').count()) > 0) {
      await p.getByTestId('rate-from').selectOption('KRW');
      await p.getByTestId('rate-value').fill('0.0007');
      await p.getByTestId('rate-add').click();
      check('after the student types a KRW→EUR rate, no line is left unconverted', (await p.getByTestId('plan-unconverted').count()) === 0 && (await p.locator('[data-rate="KRW-EUR"]').count()) === 1);
    } else check('KR: a KRW line is listed as unconverted before a rate is typed', false);

    console.log('\n[Funding] desktop English');
    await p.setViewportSize({ width: 1280, height: 900 });
    await p.goto(`${BASE}/abroad/scholarships?country=tr`, { waitUntil: 'load' });
    await p.locator('[data-funding]').first().waitFor({ timeout: 60_000 });
    check('desktop scholarships: no sideways scroll', await noHorizontalScroll(p));
    await shot(p, 'funding-03-desktop-tr');
    await ctx.close();

    console.log('\n[Funding] mobile 390, Bangla');
    const ctxBn = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
    const b: Page = await ctxBn.newPage();
    watchErrors(b, 'BN', errors);
    await signUp(b, 'নাবিলা', `funding-bn-${Date.now()}@test.dev`, 'bn');
    await seed(b);
    await b.goto(`${BASE}/abroad/scholarships?country=tr`, { waitUntil: 'load' });
    await b.locator('[data-funding]').first().waitFor({ timeout: 60_000 });
    const bnText = await b.locator('main').innerText();
    check('BN: coverage class and explainer are in Bangla', /পাঁচটি অংশের নামই আছে/.test(bnText) && /Tuition-free মানে funded নয়/.test(bnText));
    check('BN: component and nationality labels are in Bangla', /থাকার খরচ/.test(bnText) && /Bangladesh অন্তর্ভুক্ত/.test(bnText));
    await b.locator('[data-funding]').first().getByTestId('fund-fit').locator('summary').click();
    check('BN: fit rows are in Bangla', /আপনার সাথে কেমন মেলে/.test(await b.locator('main').innerText()) && /Official page-এ দেখুন/.test(await b.locator('main').innerText()));
    check('BN: no sideways scroll', await noHorizontalScroll(b));
    await shot(b, 'funding-04-mobile-bn');
    await b.goto(`${BASE}/abroad/cost?country=de`, { waitUntil: 'load' });
    await b.getByTestId('three-money').waitFor({ timeout: 60_000 });
    check('BN: three-money planner is in Bangla', /তিন রকমের টাকা/.test(await b.getByTestId('three-money').innerText()) && /দেখানোর টাকা/.test(await b.getByTestId('three-money').innerText()));
    await ctxBn.close();

    check('no page errors', errors.length === 0, errors.slice(0, 3).join(' | '));
  } finally {
    await browser.close();
  }
  process.exit(report());
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
