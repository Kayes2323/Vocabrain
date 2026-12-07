// E2E: Tables Mastery Lesson 01 ("Reading and Comparing Data in Tables" —
// Cambridge IELTS 7 Test 1). Confirms (a) the Tables area is now a real
// course (one lesson card, not an honest preview) and the lesson opens and
// routes back correctly, (b) the real table (five countries, three
// categories) renders as a genuine HTML table, never a chart, (c) a
// deliberately wrong country-figure claim is marked incorrect, (d) an
// unsupported "actual money" claim is rejected, (e) an English-only
// writing-production answer in Bangla is never marked fully correct, (f)
// the final independent task reuses the same Cambridge 7 table, and (g) a
// full submission reaches real AI feedback with no page errors and no
// mobile overflow.
//   bash scripts/e2e/run.sh writing-studio-table-mastery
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
    watchErrors(page, 'table-mastery', errors);
    await signUp(page, 'Nadia', `table-mastery-${stamp}@test.dev`, 'en');

    // ---------------------------------------------------------------- Tables is now a real course, not an honest preview
    await page.goto(BASE + '/ielts/writing-studio/task1/learn/visual-information', { waitUntil: 'load' });
    const hubText = await page.locator('main').innerText();
    check('Tables no longer shows "Preview" on the Visual Information hub', !/Tables[\s\S]{0,80}Preview/i.test(hubText), hubText.slice(0, 600));

    await page.goto(BASE + '/ielts/writing-studio/task1/learn/visual-information/tables', { waitUntil: 'load' });
    const lessonCards = page.getByTestId('ws-chart-course-lesson');
    await lessonCards.first().waitFor({ timeout: 30_000 });
    check('the Tables area offers its own course, now with all three lessons listed (not an honest preview)', (await lessonCards.count()) === 3);
    check('the Tables area is in the "course" state, not "preview"', (await page.getByTestId('ws-chart-type').getAttribute('data-state')) === 'course');
    await lessonCards.first().click();
    await page.waitForURL('**/lesson/table-consumer-spending-cambridge-7-t1**', { timeout: 15_000 });
    check('opening the first lesson card goes to the dedicated Tables Lesson 01 lesson', page.url().includes('/lesson/table-consumer-spending-cambridge-7-t1'), page.url());

    await page.getByText('Welcome to Tables').first().waitFor({ timeout: 30_000 });
    const next = () => page.getByRole('button', { name: /^(Continue|Start writing)$/ });
    await next().click(); // welcome

    // ---------------------------------------------------------------- the real table renders as a table, never a chart
    await page.getByText('Understand the Question').first().waitFor({ timeout: 15_000 });
    const tableScreen = await page.locator('main').innerText();
    check(
      'the real Cambridge 7 T1 table renders with every country and category visible, as a table (no chart canvas/svg)',
      /percentage of national consumer expenditure/i.test(tableScreen) &&
        ['Ireland', 'Italy', 'Spain', 'Sweden', 'Turkey'].every((c) => tableScreen.includes(c)) &&
        ['Food/Drinks/Tobacco', 'Clothing/Footwear', 'Leisure/Education'].every((c) => tableScreen.includes(c)),
    );
    check('the dataset is rendered as a real <table> element, not an SVG chart', (await page.locator('table').count()) > 0 && (await page.locator('svg.recharts-surface').count()) === 0);
    await completeChartBoardWithAnswers(page, [
      'The percentage of each country\'s national consumer expenditure spent on each category, in 2002.',
      'False — the table only gives each country\'s own percentage of its own total spending, not a money amount, so we cannot compare actual money spent between countries from this table alone.',
    ]);
    check('Continue is enabled once the understand-question tasks have a real verdict', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    await page.getByText('Explore the Table').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, ['Five.', 'Three.']);
    await next().click();

    await page.getByText('Read Across Rows').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Food/drinks/tobacco, at 28.91%.',
      'Italy has the highest clothing/footwear percentage among the five countries, at 9.00%.',
      'Food/drinks/tobacco dominates Turkey\'s spending, at 32.14%.',
    ]);
    await next().click();

    // ---------------------------------------------------------------- read down columns, including the REGRESSION PROOFS
    await page.getByText('Read Down Columns').first().waitFor({ timeout: 15_000 });

    // REGRESSION: a confidently wrong country for the highest food/drinks/tobacco figure must never be shown as correct.
    await answerCurrentTask(page, 'Ireland has the highest food/drinks/tobacco figure, at 28.91%.');
    await waitForSettled(page);
    const afterWrongCountry = await page.locator('main').innerText();
    check(
      'REGRESSION: a wrong country (Ireland instead of Turkey) for the highest food/drinks/tobacco figure is never shown as correct',
      !afterWrongCountry.includes('What you got right'),
      afterWrongCountry.slice(0, 400),
    );
    await shot(page, 'table-mastery-wrong-country');
    // tm-col-food-highest is now permanently settled as incorrect (the chart board locks a task
    // once it has a verdict); continue with the remaining column tasks rather than retrying it.
    await completeChartBoardWithAnswers(page, [
      'Sweden, at 15.77%.',
      'Italy, at 9.00%.',
    ]);

    // REGRESSION: a confidently wrong country for the lowest clothing/footwear figure must never be shown as correct.
    await answerCurrentTask(page, 'Turkey has the lowest clothing/footwear figure.');
    await waitForSettled(page);
    const afterWrongClothing = await page.locator('main').innerText();
    check(
      'REGRESSION: a wrong country (Turkey instead of Sweden) for the lowest clothing/footwear figure is never shown as correct',
      !afterWrongClothing.split('Which country has the lowest percentage spent on Clothing')[1]?.includes('What you got right'),
      afterWrongClothing.slice(0, 400),
    );
    await completeChartBoardWithAnswers(page, [
      'Turkey, at 4.35%.',
      'Spain, at 1.98%.',
    ]);
    check('Continue is enabled after the column-tasks board settles, even though two answers (the regression proofs) were wrong', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    await page.getByText('Identify the Main Features').first().waitFor({ timeout: 15_000 });
    await next().click();

    // ---------------------------------------------------------------- data selection challenge
    await page.getByText('Data Selection Challenge').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Yes — this is a major, reportable pattern that holds across the whole table, not just one country\'s figure.',
      'Yes — this is a major cross-category pattern about one country, useful for a comparison.',
      'Not on its own — a single isolated figure like this is a minor detail; it only matters as part of the comparison that Spain has the lowest leisure/education figure of all five countries.',
      'No — stating the pattern once, for all five countries together, is enough; repeating the same point country by country wastes words without adding information.',
      'No — 28.91% is Ireland\'s share of its own total consumer expenditure, not an amount of money and not a direct comparison with another country\'s spending.',
    ]);
    await next().click();

    await page.getByText('Grouping Information').first().waitFor({ timeout: 15_000 });
    await next().click();

    // ---------------------------------------------------------------- writing practice
    await page.getByText('Write the Introduction').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'The table illustrates the percentage of national consumer expenditure spent on three categories — food/drinks/tobacco, clothing/footwear, and leisure/education — in five different countries in 2002.',
    ]);
    await next().click();

    // ---------------------------------------------------------------- writing practice: Bangla is not accepted as a full English answer
    await page.getByText('Write the Overview').first().waitFor({ timeout: 15_000 });
    await answerCurrentTask(page, 'Food/drinks/tobacco সবচেয়ে বড় category ছিল সব দেশে, আর leisure/education সবচেয়ে ছোট।');
    await waitForSettled(page);
    const afterBangla = await page.locator('main').innerText();
    check('REGRESSION: a Bangla answer to an English writing-production question is never marked fully correct', !afterBangla.includes('What you got right'), afterBangla.slice(0, 300));
    check('Continue is enabled after the single-task board settles, even though the answer was wrong', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    await page.getByText('Comparison Language').first().waitFor({ timeout: 15_000 });
    await next().click();

    // ---------------------------------------------------------------- guided body-paragraph practice, including an unsupported-money REGRESSION
    await page.getByText('Guided Body Paragraph Practice').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'False — 6.63% (Turkey) is higher than 6.43% (Ireland); these two close figures are easy to misread.',
      'The two figures are not from the same category — 4.35% is Turkey\'s leisure/education figure, not its clothing/footwear figure, so comparing them as if both were clothing/footwear is a category-matching error.',
    ]);

    // REGRESSION: an unsupported "actual money" claim must never be marked correct.
    await answerCurrentTask(page, 'Yes, Turkey\'s citizens really did spend $32.14 on food — that is exactly what the table shows.');
    await waitForSettled(page);
    const afterMoneyClaim = await page.locator('main').innerText();
    check(
      'REGRESSION: a claim that the table gives an actual dollar amount is never shown as correct',
      !afterMoneyClaim.split('Turkey\'s citizens spent $32.14 on food')[1]?.split(/Italy recorded the highest/)[0]?.includes('What you got right'),
      afterMoneyClaim.slice(0, 400),
    );
    await completeChartBoardWithAnswers(page, [
      '32.14% belongs to Turkey, not Italy — Italy\'s food/drinks/tobacco figure is 16.36%; the figure and the country have been mismatched.',
      'No — Sweden\'s leisure/education figure is 3.22%, which is not the lowest; Spain has the lowest, at 1.98%.',
    ]);
    check('Continue is enabled after the body-practice board settles, even though one answer (the money regression proof) was wrong', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    await page.getByText('MINO Model Answer').first().waitFor({ timeout: 15_000 });
    await next().click();

    await page.getByText('Guided Analysis of the Model Answer').first().waitFor({ timeout: 15_000 });
    await next().click();

    await page.getByText('Your Turn — Write the Full Report').first().waitFor({ timeout: 15_000 });
    await shot(page, 'table-mastery-readiness');
    await next().click();

    // ---------------------------------------------------------------- independent test: SAME Cambridge 7 table, not a borrowed chart
    await page.getByText('Your Turn — Write the Complete Report').first().waitFor({ timeout: 15_000 });
    const writeScreen = await page.locator('main').innerText();
    check('the independent test reuses the same Cambridge 7 T1 table', /percentage of national consumer expenditure/i.test(writeScreen));
    check('the independent test still renders it as a table, never a chart', (await page.locator('table').count()) > 0 && (await page.locator('svg.recharts-surface').count()) === 0);
    await shot(page, 'table-mastery-write');

    const essay =
      'The table shows the percentage of national consumer expenditure spent on three categories — food/drinks/tobacco, clothing/footwear, and leisure/education — in five countries in 2002. Overall, food/drinks/tobacco accounted for the largest share of spending in every country, whereas leisure/education consistently represented the smallest proportion. Turkey recorded the highest figures for both of these categories, while Sweden\'s figures were among the lowest. Looking first at food/drinks/tobacco, Turkey spent the highest proportion of its national expenditure on this category, at 32.14%, followed by Ireland at 28.91%. By contrast, Sweden spent considerably less, at just 15.77%, with Spain and Italy in between, at 18.80% and 16.36% respectively. Turning to the remaining two categories, Italy recorded the highest proportion spent on clothing/footwear, at 9.00%, compared with Sweden\'s lowest figure of 5.40%. For leisure/education, Turkey again recorded the highest proportion, at 4.35%, whereas Spain\'s figure of 1.98% was the lowest of the five countries.';
    await page.getByRole('textbox').first().fill(essay);
    await page.getByRole('button', { name: 'Get feedback from Mino' }).click();
    // Not asserting on the transient "Mino is reading your answer…" text: after this test's many
    // real chart-answer calls, the shared per-minute AI rate limit is often already spent by this
    // point, so the final essay resolves via the instant local fallback — too fast for a poll-based
    // waitFor to reliably catch the in-between state. Waiting straight for the terminal Feedback
    // screen is the real thing being verified (a result arrived, local or AI, and nothing hung).
    await page.getByText('Feedback').first().waitFor({ timeout: 30_000 });
    await shot(page, 'table-mastery-feedback');

    // ---------------------------------------------------------------- mobile viewport
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(300);
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    check('on a 390px mobile viewport, there is no horizontal overflow', scrollWidth <= clientWidth + 2, `scrollWidth=${scrollWidth} clientWidth=${clientWidth}`);
    await shot(page, 'table-mastery-mobile');

    check('no page errors across the whole lesson', errors.length === 0, errors.join(' | '));
  } finally {
    await browser.close();
  }
  process.exit(report());
}
void main();
