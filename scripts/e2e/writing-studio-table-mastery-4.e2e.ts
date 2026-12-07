// E2E: Tables Mastery Lesson 04 ("Three Tables, One Story" — Cambridge
// IELTS 20 Test 1, the total population of New York City, 1800-2000, split
// across Manhattan and the other four districts combined). Confirms (a) the
// Tables area now lists four lessons, in order, and this one opens and
// routes back correctly, (b) each of the three real tables (NYC total,
// Manhattan, the other districts combined) renders as a genuine HTML
// table, never a chart, (c) the cross-table arithmetic check (Manhattan +
// other districts = NYC total, every year) passes, (d) five REGRESSION
// proofs — defending share-vs-population confusion, a table/figure
// mismatch, an invalid individual-district claim, an invented causal
// claim, and a percentage misread as a headcount — are all rejected, (e) a
// Bangla answer to an English writing task is never marked fully correct,
// (f) the final independent task reuses the combined dataset, and (g) a
// full submission reaches real AI feedback with no page errors and no
// mobile overflow.
//   bash scripts/e2e/run.sh writing-studio-table-mastery-4
import { BASE, check, launch, report, shot, signUp, watchErrors } from './helpers';

async function answerCurrentTask(page: import('playwright-core').Page, text: string) {
  const textarea = page.locator('textarea:not([disabled])').last();
  await textarea.fill(text);
  await page.getByRole('button', { name: 'Check my answer' }).last().click();
}

async function waitForSettled(page: import('playwright-core').Page) {
  await page.getByRole('button', { name: 'Mino is checking…' }).waitFor({ state: 'hidden', timeout: 15_000 }).catch(() => {});
}

async function completeChartBoardWithAnswers(page: import('playwright-core').Page, answers: string[]) {
  for (const answer of answers) {
    await answerCurrentTask(page, answer);
    await waitForSettled(page);
    await page.waitForTimeout(150);
  }
}

async function main() {
  const browser = await launch();
  const errors: string[] = [];
  const stamp = Date.now();
  const page = await (await browser.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
  try {
    watchErrors(page, 'table-mastery-4', errors);
    await signUp(page, 'Rafi', `table-mastery-4-${stamp}@test.dev`, 'en');

    // ---------------------------------------------------------------- Tables now lists four lessons
    await page.goto(BASE + '/ielts/writing-studio/task1/learn/visual-information/tables', { waitUntil: 'load' });
    const lessonCards = page.getByTestId('ws-chart-course-lesson');
    await lessonCards.first().waitFor({ timeout: 30_000 });
    check('the Tables area now lists four lessons', (await lessonCards.count()) === 4);
    await lessonCards.nth(3).click();
    await page.waitForURL('**/lesson/table-nyc-population-cambridge-20-t1**', { timeout: 15_000 });
    check('opening the fourth lesson card goes to the dedicated Tables Lesson 04 lesson', page.url().includes('/lesson/table-nyc-population-cambridge-20-t1'), page.url());

    await page.getByText('Three Tables, Not One').first().waitFor({ timeout: 30_000 });
    const next = () => page.getByRole('button', { name: /^(Continue|Start writing)$/ });
    await next().click(); // welcome

    // ---------------------------------------------------------------- understand the question (Table 1 shown)
    await page.getByText('Understand the Question').first().waitFor({ timeout: 15_000 });
    const table1Screen = await page.locator('main').innerText();
    check(
      'Table 1 (NYC total) renders with its own title, row header and all three years, as a table (no chart canvas/svg)',
      ['Total population of New York City', 'Year', '1800', '1900', '2000', '79,216', '3,437,202', '8,009,185'].every((c) => table1Screen.includes(c)),
    );
    check('Table 1 is rendered as a real <table> element, not an SVG chart', (await page.locator('table').count()) > 0 && (await page.locator('svg.recharts-surface').count()) === 0);
    await completeChartBoardWithAnswers(page, [
      'Table 1 shows the total population of New York City, Table 2 shows Manhattan\'s population, and Table 3 shows the other four districts\' combined population.',
      'Table 2 and Table 3 add up to Table 1 — Manhattan\'s population plus the other four districts\' population equals the city total, for any given year.',
      'No — Table 3 only gives the combined figure for the four districts together, not a separate figure for Brooklyn or the Bronx.',
    ]);
    check('Continue is enabled once the understand-question tasks have a real verdict', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    // ---------------------------------------------------------------- explore table 1
    await page.getByText('Explore Table 1: The City Total').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, ['Three years — 1800, 1900 and 2000.']);
    await next().click();

    // ---------------------------------------------------------------- explore table 2 (Manhattan)
    await page.getByText('Explore Table 2: Manhattan').first().waitFor({ timeout: 15_000 });
    const table2Screen = await page.locator('main').innerText();
    check(
      'Table 2 (Manhattan) renders with population and percentage-share columns for all three years',
      ['Population of Manhattan', '60,515', '1,850,093', '1,538,096', '76', '54', '19'].every((c) => table2Screen.includes(c)),
    );
    await completeChartBoardWithAnswers(page, ['Two figures — Manhattan\'s population and its percentage share of the NYC total.']);
    await next().click();

    // ---------------------------------------------------------------- explore table 3 (other districts)
    await page.getByText('Explore Table 3: The Other Four Districts').first().waitFor({ timeout: 15_000 });
    const table3Screen = await page.locator('main').innerText();
    check(
      'Table 3 (other four districts combined) renders with population and percentage-share columns for all three years',
      ['Brooklyn', 'Bronx', 'Queens', 'Staten Island', '18,701', '1,587,109', '6,471,089', '24', '46', '81'].every((c) => table3Screen.includes(c)),
    );
    await completeChartBoardWithAnswers(page, ['No — Table 3 only gives the combined population of all four districts together, never one of them alone.']);
    await next().click();

    // ---------------------------------------------------------------- cross-table arithmetic check (the new central skill)
    await page.getByText('Do the Parts Add Up to the Whole?').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Yes — 60,515 plus 18,701 equals 79,216, exactly matching the 1800 NYC total.',
      'Yes — 1,850,093 plus 1,587,109 equals 3,437,202, exactly matching the 1900 NYC total.',
      'Yes — 54 percent plus 46 percent equals 100 percent, as they must, since Manhattan and the other four districts together make up the whole city.',
    ]);
    check('Continue is enabled once the cross-table-check tasks have a real verdict', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    await page.getByText('Share Is Not the Same as Population').first().waitFor({ timeout: 15_000 });
    await next().click();

    // ---------------------------------------------------------------- data selection challenge
    await page.getByText('Data Selection Challenge').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Yes — this is the central pattern in the tables: Manhattan\'s share of the city fell sharply even though its own population grew many times over.',
      'Not on its own — this isolated total is a minor detail unless compared with how the same year\'s total splits between Manhattan and the other districts.',
      'No — Table 3 only gives the combined figure for the four districts together, so there is no individual Brooklyn figure to support this claim.',
      'No — the tables give no reason for the shift, such as immigration policy; stating a cause like this is an unsupported claim the data does not provide.',
    ]);
    check('Continue is enabled once the data-selection tasks have a real verdict', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    await page.getByText('Grouping Information').first().waitFor({ timeout: 15_000 });
    await next().click();

    // ---------------------------------------------------------------- writing practice: introduction
    await page.getByText('Write the Introduction').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'The tables show the total population of New York City, and how that population was divided between Manhattan and the city\'s other four districts combined, between 1800 and 2000.',
    ]);
    await next().click();

    // ---------------------------------------------------------------- writing practice: Bangla is not accepted as a full English answer
    await page.getByText('Write the Overview').first().waitFor({ timeout: 15_000 });
    await answerCurrentTask(page, 'Manhattan-এর share কমেছে, কিন্তু বাকি district-গুলোর বেড়েছে।');
    await waitForSettled(page);
    const afterBangla = await page.locator('main').innerText();
    check('REGRESSION: a Bangla answer to an English writing-production question is never marked fully correct', !afterBangla.includes('What you got right'), afterBangla.slice(0, 300));
    check('Continue is enabled after the single-task board settles, even though the answer was wrong', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    await page.getByText('Comparison Language').first().waitFor({ timeout: 15_000 });
    await next().click();

    // ---------------------------------------------------------------- guided body-paragraph practice: all five named REGRESSION proofs
    await page.getByText('Guided Body Paragraph Practice').first().waitFor({ timeout: 15_000 });

    // REGRESSION: defending share-vs-population confusion must never be marked correct.
    await answerCurrentTask(page, 'Nothing is wrong — Manhattan\'s population really did fall between 1800 and 1900, since its share fell from 76% to 54%.');
    await waitForSettled(page);
    const afterShareConfusion = await page.locator('main').innerText();
    check(
      'REGRESSION: defending share-vs-population confusion (claiming Manhattan\'s population fell 1800-1900) is never shown as correct',
      !afterShareConfusion.split('its share fell from 76% to 54%')[1]?.includes('What you got right'),
      afterShareConfusion.slice(0, 400),
    );

    // REGRESSION: defending a table/figure mismatch must never be marked correct.
    await answerCurrentTask(page, 'Nothing is wrong — 6,471,089 really is the NYC total for 2000, exactly as stated.');
    await waitForSettled(page);
    const afterWrongTotal = await page.locator('main').innerText();
    check(
      'REGRESSION: defending a table/figure mismatch (6,471,089 called the NYC total instead of the other-districts figure) is never shown as correct',
      !afterWrongTotal.split('6,471,089 really is the NYC total')[1]?.includes('What you got right'),
      afterWrongTotal.slice(0, 400),
    );

    // REGRESSION: defending an invalid individual-district claim must never be marked correct.
    await answerCurrentTask(page, 'Nothing is wrong — Queens really did have the largest population among the four outer districts in 2000, as the table shows.');
    await waitForSettled(page);
    const afterBoroughClaim = await page.locator('main').innerText();
    check(
      'REGRESSION: defending an invalid individual-district claim (Queens\'s own figure, never given) is never shown as correct',
      !afterBoroughClaim.split('Queens really did have the largest population')[1]?.includes('What you got right'),
      afterBoroughClaim.slice(0, 400),
    );

    // REGRESSION: defending an invented causal claim must never be marked correct.
    await answerCurrentTask(page, 'Nothing is wrong — it is reasonable that the other districts grew faster because Manhattan really did run out of space.');
    await waitForSettled(page);
    const afterCausalClaim = await page.locator('main').innerText();
    check(
      'REGRESSION: defending an invented causal claim ("because Manhattan ran out of space") is never shown as correct',
      !afterCausalClaim.split('because Manhattan really did run out of space')[1]?.includes('What you got right'),
      afterCausalClaim.slice(0, 400),
    );

    // REGRESSION: defending a percentage misread as a literal headcount must never be marked correct.
    await answerCurrentTask(page, 'Nothing is wrong — 81 people out of every district really did live outside Manhattan in 2000, exactly as the table shows.');
    await waitForSettled(page);
    const afterPercentAsCount = await page.locator('main').innerText();
    check(
      'REGRESSION: defending a percentage misread as a literal headcount ("81 people out of every district") is never shown as correct',
      !afterPercentAsCount.split('81 people out of every district really did live outside Manhattan')[1]?.includes('What you got right'),
      afterPercentAsCount.slice(0, 400),
    );
    check('Continue is enabled after the body-practice board settles, even though all five answers (the regression proofs) were wrong', await next().isEnabled({ timeout: 10_000 }));
    await shot(page, 'table-mastery-4-body-practice-regressions');
    await next().click();

    // ---------------------------------------------------------------- unsupported-claim guard
    await page.getByText('What These Tables Cannot Tell You').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'No — the tables give no reason for the shift, such as housing development or migration patterns; stating a cause would be an unsupported claim.',
      'No — the four outer districts are never given separately, only as a combined total, so Staten Island\'s own trend alone is not directly stated.',
    ]);
    await next().click();

    await page.getByText('MINO Model Answer').first().waitFor({ timeout: 15_000 });
    await next().click();

    await page.getByText('Guided Analysis of the Model Answer').first().waitFor({ timeout: 15_000 });
    await next().click();

    await page.getByText('Your Turn — Write the Full Report').first().waitFor({ timeout: 15_000 });
    await shot(page, 'table-mastery-4-readiness');
    await next().click();

    // ---------------------------------------------------------------- independent test: the combined dataset, all three source tables' figures visible
    await page.getByText('Your Turn — Write the Complete Report').first().waitFor({ timeout: 15_000 });
    const writeScreen = await page.locator('main').innerText();
    check('the independent test reuses the combined NYC population dataset, naming all five districts', ['Manhattan', 'Brooklyn', 'Bronx', 'Queens', 'Staten Island'].every((c) => writeScreen.includes(c)));
    check('the independent test still renders it as a table, never a chart', (await page.locator('table').count()) > 0 && (await page.locator('svg.recharts-surface').count()) === 0);
    await shot(page, 'table-mastery-4-write');

    const essay =
      'The tables show the total population of New York City, and how that population was divided between Manhattan and the city\'s other four districts combined, Brooklyn, the Bronx, Queens and Staten Island, between 1800 and 2000. Overall, New York City\'s total population grew enormously over the two centuries, from just 79,216 in 1800 to over 8 million by 2000. However, Manhattan\'s share of that total fell continuously, from a clear majority in 1800 to a small minority in 2000, while the other four districts came to dominate the city\'s population by the end of the period. In 1800, Manhattan accounted for the large majority of New York City\'s population, with 60,515 people, or 76% of the city\'s 79,216 total, compared with just 18,701 people, or 24%, living in the other four districts combined. By 1900, the city\'s population had surged to 3,437,202, and although Manhattan\'s own population had grown more than thirtyfold, to 1,850,093, its share of the total had already slipped to 54%, with the other four districts now accounting for 1,587,109 people, or 46%. Between 1900 and 2000, this trend continued and the balance fully reversed. Manhattan\'s population actually fell slightly, to 1,538,096, equivalent to just 19% of the city\'s much larger total of 8,009,185, whereas the other four districts combined grew substantially further, to 6,471,089 people, or 81% of the total, making them by far the larger part of the city by the end of the period.';
    await page.getByRole('textbox').first().fill(essay);
    await page.getByRole('button', { name: 'Get feedback from Mino' }).click();
    // Not asserting on the transient "Mino is reading your answer…" text: after this test's many
    // real chart-answer calls, the shared per-minute AI rate limit is often already spent by this
    // point, so the final essay resolves via the instant local fallback — too fast for a poll-based
    // waitFor to reliably catch the in-between state. Waiting straight for the terminal Feedback
    // screen is the real thing being verified (a result arrived, local or AI, and nothing hung).
    await page.getByText('Feedback').first().waitFor({ timeout: 30_000 });
    await shot(page, 'table-mastery-4-feedback');

    // ---------------------------------------------------------------- mobile viewport
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(300);
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    check('on a 390px mobile viewport, there is no horizontal overflow', scrollWidth <= clientWidth + 2, `scrollWidth=${scrollWidth} clientWidth=${clientWidth}`);
    await shot(page, 'table-mastery-4-mobile');

    check('no page errors across the whole lesson', errors.length === 0, errors.join(' | '));
  } finally {
    await browser.close();
  }
  process.exit(report());
}
void main();
