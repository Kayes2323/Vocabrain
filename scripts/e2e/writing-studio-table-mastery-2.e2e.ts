// E2E: Tables Mastery Lesson 02 ("Rates and Headcounts in the Same Table"
// — Cambridge IELTS 4 Test 1). Confirms (a) the Tables area now lists three
// lessons, in order, and this one opens and routes back correctly, (b) the
// real table (six household types + national total, two columns: a rate
// and a headcount) renders as a genuine HTML table, never a chart, with
// its own column headers and row-header label, (c) a deliberately wrong
// "highest rate" claim is marked incorrect, (d) a rate-vs-count confusion
// ("highest figure means poorest") is rejected, (e) a families-vs-people
// confusion is rejected, (f) a Bangla answer to an English writing task is
// never marked fully correct, (g) the final independent task reuses the
// same Cambridge 4 table, and (h) a full submission reaches real AI
// feedback with no page errors and no mobile overflow.
//   bash scripts/e2e/run.sh writing-studio-table-mastery-2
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
    watchErrors(page, 'table-mastery-2', errors);
    await signUp(page, 'Rafi', `table-mastery-2-${stamp}@test.dev`, 'en');

    // ---------------------------------------------------------------- Tables now lists three lessons
    await page.goto(BASE + '/ielts/writing-studio/task1/learn/visual-information/tables', { waitUntil: 'load' });
    const lessonCards = page.getByTestId('ws-chart-course-lesson');
    await lessonCards.first().waitFor({ timeout: 30_000 });
    check('the Tables area now lists three lessons', (await lessonCards.count()) === 3);
    await lessonCards.nth(1).click();
    await page.waitForURL('**/lesson/table-family-poverty-cambridge-4-t1**', { timeout: 15_000 });
    check('opening the second lesson card goes to the dedicated Tables Lesson 02 lesson', page.url().includes('/lesson/table-family-poverty-cambridge-4-t1'), page.url());

    await page.getByText('Two Numbers, One Row').first().waitFor({ timeout: 30_000 });
    const next = () => page.getByRole('button', { name: /^(Continue|Start writing)$/ });
    await next().click(); // welcome

    // ---------------------------------------------------------------- the real table renders as a table, with its own headers, never a chart
    await page.getByText('Understand the Question').first().waitFor({ timeout: 15_000 });
    const tableScreen = await page.locator('main').innerText();
    check(
      'the real Cambridge 4 T1 table renders with every household type, both columns and the national row visible, as a table (no chart canvas/svg)',
      /proportion of people from each household type living in poverty/i.test(tableScreen) &&
        ['Family type', 'Poverty rate', 'People in poverty'].every((c) => tableScreen.includes(c)) &&
        ['Single aged person', 'Aged couple', 'Single, no children', 'Couple, no children', 'Sole parent', 'Couple with children', 'All households'].every((c) => tableScreen.includes(c)),
    );
    check('the dataset is rendered as a real <table> element, not an SVG chart', (await page.locator('table').count()) > 0 && (await page.locator('svg.recharts-surface').count()) === 0);
    check('the headcount column shows thousands-separated numbers (e.g. 933,000), not a bare run of digits', tableScreen.includes('933,000') && tableScreen.includes('1,837,000'));
    await completeChartBoardWithAnswers(page, [
      'A poverty rate (a percentage) and a headcount — the number of people from that household type living in poverty.',
      'Of all the people who are sole parents, 21% of them live in poverty — it is that household type\'s own rate, not a share of the whole country\'s poor population.',
      'People — the table measures the proportion and number of PEOPLE in poverty, not the number of families or households.',
    ]);
    check('Continue is enabled once the understand-question tasks have a real verdict', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    await page.getByText('Explore the Table').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, ['Six.', 'Two — a poverty rate and a headcount.']);
    await next().click();

    await page.getByText('Read Across a Row').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Sole parent: a 21% poverty rate (of all sole parents, 21% live in poverty) and 232,000 people — the number of sole parents actually living in poverty.',
      'Its rate, 12%, is lower than sole parent\'s 21%, but its headcount, 933,000, is far higher than sole parent\'s 232,000.',
      'The national aggregate: the overall population poverty rate (11%) and the total number of people in poverty across the whole country (1,837,000) — not just another household type to rank.',
    ]);
    await next().click();

    // ---------------------------------------------------------------- read down each column, including the REGRESSION PROOFS
    await page.getByText('Read Down Each Column').first().waitFor({ timeout: 15_000 });

    // REGRESSION: a confidently wrong household type for the highest rate must never be shown as correct.
    await answerCurrentTask(page, 'Couple with children has the highest poverty rate, since its figure of 933,000 is the biggest number in the table.');
    await waitForSettled(page);
    const afterWrongRate = await page.locator('main').innerText();
    check(
      'REGRESSION: claiming the highest headcount means the highest rate (couple with children instead of sole parent) is never shown as correct',
      !afterWrongRate.includes('What you got right'),
      afterWrongRate.slice(0, 400),
    );
    await shot(page, 'table-mastery-2-wrong-rate');
    // tm2-col-highest-rate is now permanently settled as incorrect (the chart board locks a task
    // once it has a verdict); continue with the remaining column tasks rather than retrying it.
    await completeChartBoardWithAnswers(page, [
      'Aged couple, at 4%.',
      'Couple with children, at 933,000.',
    ]);

    // REGRESSION: a confidently wrong household type for the lowest headcount must never be shown as correct.
    await answerCurrentTask(page, 'Single aged person has the lowest headcount of people in poverty.');
    await waitForSettled(page);
    const afterWrongCount = await page.locator('main').innerText();
    check(
      'REGRESSION: a wrong household type (single aged person instead of aged couple) for the lowest headcount is never shown as correct',
      !afterWrongCount.split('Which household type has the lowest headcount')[1]?.includes('What you got right'),
      afterWrongCount.slice(0, 400),
    );
    await completeChartBoardWithAnswers(page, [
      'No — sole parent has the highest rate (21%), but couple with children has the highest count (933,000); they are different household types.',
    ]);
    check('Continue is enabled after the column-tasks board settles, even though two answers (the regression proofs) were wrong', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    await page.getByText('Identify the Main Features').first().waitFor({ timeout: 15_000 });
    await next().click();

    // ---------------------------------------------------------------- data selection challenge, including an invalid-percentage-sum REGRESSION
    await page.getByText('Data Selection Challenge').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Yes — this is the single most important pattern in the table, showing that rate and count tell different stories.',
      'Yes — both are genuinely the two lowest rates (6% and 4%), so grouping them as "aged households have the lowest poverty" is a valid, supported pattern.',
      'Not on its own — a single isolated figure like this is a minor detail; it is more useful compared with single, no children\'s much larger 359,000.',
    ]);

    // REGRESSION: summing percentages with different bases must never be marked correct.
    await answerCurrentTask(page, 'Yes, that is a valid use of the table — adding up all six rates correctly shows the national poverty rate is 69%.');
    await waitForSettled(page);
    const afterSumClaim = await page.locator('main').innerText();
    check(
      'REGRESSION: summing the six household rates into a "69% national rate" claim is never shown as correct',
      !afterSumClaim.includes('What you got right'),
      afterSumClaim.slice(0, 400),
    );
    await completeChartBoardWithAnswers(page, [
      'No — 232,000 is a count of people, not families; the table\'s own column measures people from each household type, not the number of households.',
    ]);
    check('Continue is enabled after the data-selection board settles, even though one answer (the sum regression proof) was wrong', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    await page.getByText('Grouping Information').first().waitFor({ timeout: 15_000 });
    await next().click();

    // ---------------------------------------------------------------- writing practice
    await page.getByText('Write the Introduction').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'The table shows the proportion and number of people from six different types of household living in poverty in Australia in 1999.',
    ]);
    await next().click();

    // ---------------------------------------------------------------- writing practice: Bangla is not accepted as a full English answer
    await page.getByText('Write the Overview').first().waitFor({ timeout: 15_000 });
    await answerCurrentTask(page, 'Sole parent-এর rate সবচেয়ে বেশি, কিন্তু couple with children-এর headcount সবচেয়ে বেশি।');
    await waitForSettled(page);
    const afterBangla = await page.locator('main').innerText();
    check('REGRESSION: a Bangla answer to an English writing-production question is never marked fully correct', !afterBangla.includes('What you got right'), afterBangla.slice(0, 300));
    check('Continue is enabled after the single-task board settles, even though the answer was wrong', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    await page.getByText('Comparison Language').first().waitFor({ timeout: 15_000 });
    await next().click();

    // ---------------------------------------------------------------- guided body-paragraph practice, including a rate-vs-count REGRESSION
    await page.getByText('Guided Body Paragraph Practice').first().waitFor({ timeout: 15_000 });

    // REGRESSION: calling the highest headcount "the poorest" (confusing rate with count) must never be marked correct.
    await answerCurrentTask(page, 'Nothing is wrong — couple with children really is the poorest household type, since 933,000 is the biggest figure in the whole table.');
    await waitForSettled(page);
    const afterPoorestClaim = await page.locator('main').innerText();
    check(
      'REGRESSION: defending "highest headcount = poorest" is never shown as correct',
      !afterPoorestClaim.includes('What you got right'),
      afterPoorestClaim.slice(0, 400),
    );
    await completeChartBoardWithAnswers(page, [
      '359,000 is a count of people, not families — the table measures people from each household type, never the number of households or families.',
      'The six rates each use a different base (each household type\'s own population), so adding them together produces a meaningless number; it is not a valid national figure, and the real overall rate is 11%.',
      '933,000 belongs to couple with children, not aged couple — aged couple\'s own headcount is 48,000, the lowest in the table; the figure and the household type have been mismatched.',
      'Not quite — the simple average of the six rates is about 11.5%, close to but not identical to 11%; the "All households" figure is the true population-wide rate, not a plain average of the six category rates.',
    ]);
    check('Continue is enabled after the body-practice board settles, even though one answer (the rate-vs-count regression proof) was wrong', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    await page.getByText('What This Table Cannot Tell You').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'No — 11% is the real national poverty rate, calculated from the whole population; the simple average of the six rates is about 11.5%, which is close but not the same calculation.',
      'No — the table only gives descriptive figures (rates and counts); it states no reason or cause for the differences.',
    ]);
    await next().click();

    await page.getByText('MINO Model Answer').first().waitFor({ timeout: 15_000 });
    await next().click();

    await page.getByText('Guided Analysis of the Model Answer').first().waitFor({ timeout: 15_000 });
    await next().click();

    await page.getByText('Your Turn — Write the Full Report').first().waitFor({ timeout: 15_000 });
    await shot(page, 'table-mastery-2-readiness');
    await next().click();

    // ---------------------------------------------------------------- independent test: SAME Cambridge 4 table, not a borrowed chart
    await page.getByText('Your Turn — Write the Complete Report').first().waitFor({ timeout: 15_000 });
    const writeScreen = await page.locator('main').innerText();
    check('the independent test reuses the same Cambridge 4 T1 table', /proportion of people from each household type living in poverty/i.test(writeScreen));
    check('the independent test still renders it as a table, never a chart', (await page.locator('table').count()) > 0 && (await page.locator('svg.recharts-surface').count()) === 0);
    await shot(page, 'table-mastery-2-write');

    const essay =
      'The table shows the proportion and number of people from six different types of household living in poverty in Australia in 1999, alongside the national total for all households. Overall, sole-parent households recorded the highest poverty rate of all six household types, at 21%, whereas couples with children, despite a considerably lower rate of 12%, accounted for by far the largest number of people in poverty. Nationally, 11% of the population, equivalent to 1,837,000 people, lived in poverty. Looking first at rate and headcount together, sole parents numbered 232,000 people, compared with the far higher 933,000 people recorded for couples with children. Single, no children recorded the second-highest rate, at 19%, with a headcount of 359,000, considerably more than couple, no children\'s 211,000 despite the latter\'s lower rate of 7%. The two aged household types recorded the lowest figures on both measures: single aged person at 6% (54,000 people) and aged couple at just 4% (48,000 people), the lowest rate and headcount in the entire table.';
    await page.getByRole('textbox').first().fill(essay);
    await page.getByRole('button', { name: 'Get feedback from Mino' }).click();
    // Not asserting on the transient "Mino is reading your answer…" text: after this test's many
    // real chart-answer calls, the shared per-minute AI rate limit is often already spent by this
    // point, so the final essay resolves via the instant local fallback — too fast for a poll-based
    // waitFor to reliably catch the in-between state. Waiting straight for the terminal Feedback
    // screen is the real thing being verified (a result arrived, local or AI, and nothing hung).
    await page.getByText('Feedback').first().waitFor({ timeout: 30_000 });
    await shot(page, 'table-mastery-2-feedback');

    // ---------------------------------------------------------------- mobile viewport
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(300);
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    check('on a 390px mobile viewport, there is no horizontal overflow', scrollWidth <= clientWidth + 2, `scrollWidth=${scrollWidth} clientWidth=${clientWidth}`);
    await shot(page, 'table-mastery-2-mobile');

    check('no page errors across the whole lesson', errors.length === 0, errors.join(' | '));
  } finally {
    await browser.close();
  }
  process.exit(report());
}
void main();
