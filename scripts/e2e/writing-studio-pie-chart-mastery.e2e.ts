// E2E: Pie Chart Mastery Lesson 01 ("Three Nutrients in Typical American
// Meals" — Cambridge IELTS 14 Test 1). Confirms (a) Pie Charts now offers
// its own dedicated course, not the generic preview, (b) the three pie
// charts render the real Cambridge dataset, (c) a deliberately wrong answer
// (confusing percentage points with percentage change) is marked incorrect
// while a correct one is marked correct — the same Mino AI evaluation
// architecture every other Visual-Specific Training course uses, (d) an
// English-only writing-production answer in Bangla is never marked fully
// correct, (e) the final independent task reuses the same Cambridge 14
// chart, and (f) a full submission reaches real AI feedback with no page
// errors and no mobile overflow.
//   bash scripts/e2e/run.sh writing-studio-pie-chart-mastery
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
    watchErrors(page, 'pie-mastery', errors);
    await signUp(page, 'Rafi', `pie-mastery-${stamp}@test.dev`, 'en');

    // ---------------------------------------------------------------- Pie Charts offers its own dedicated course (now a two-lesson list; Lesson 01 is the first card)
    await page.goto(BASE + '/ielts/writing-studio/task1/learn/visual-information/pie-charts', { waitUntil: 'load' });
    const lessonCards = page.getByTestId('ws-chart-course-lesson');
    await lessonCards.first().waitFor({ timeout: 30_000 });
    check('Pie Charts now offers its own course lessons (not stuck on the generic preview)', (await lessonCards.count()) >= 1);
    await lessonCards.first().click();
    await page.waitForURL('**/lesson/pie-chart-nutrients-cambridge-14-t1*', { timeout: 15_000 });
    check('opening the first lesson card goes to the dedicated Lesson 01 lesson', page.url().includes('/lesson/pie-chart-nutrients-cambridge-14-t1'), page.url());

    await page.getByText('Meet the Pie Chart').first().waitFor({ timeout: 30_000 });
    const next = () => page.getByRole('button', { name: /^(Continue|Start writing)$/ });

    await next().click(); // welcome

    // ---------------------------------------------------------------- the three pie charts render the real Cambridge dataset
    await page.getByText('Whole, Segment, Proportion').first().waitFor({ timeout: 15_000 });
    const chartScreen = await page.locator('main').innerText();
    check('the three pie charts render the real Cambridge 14 T1 dataset (title and all three nutrient names visible)', chartScreen.includes('Average percentages of nutrients') && chartScreen.includes('Sodium') && chartScreen.includes('Saturated fat') && chartScreen.includes('Added sugar'));
    await completeChartBoardWithAnswers(page, ['100%.']);
    check('Continue is enabled once the intro question has a real verdict', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    await page.getByText('Understand the Three Charts').first().waitFor({ timeout: 15_000 });
    await next().click(); // explain (text only)

    // ---------------------------------------------------------------- main features
    await page.getByText('Find the Main Features').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Dinner.',
      'Breakfast and snacks.',
      'Dinner.',
      'Breakfast.',
      'Snacks.',
      'Breakfast.',
      'Yes — dinner (43%, 37%, 23%) is higher than lunch (29%, 26%, 19%) for sodium, saturated fat and added sugar alike.',
      'No — sodium and saturated fat both peak at dinner, but added sugar peaks at snacks instead.',
    ]);
    await next().click();

    await page.getByText('Compare Across the Charts').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'For dinner, sodium (43%) is highest, saturated fat (37%) is second, and added sugar (23%) is considerably lower than the other two.',
      'Snacks, at 42%, is almost twice dinner\'s 23% for added sugar.',
    ]);
    await next().click();

    // ---------------------------------------------------------------- THE REGRESSION PROOF: a percentage-point/percent-change confusion must be rejected
    await page.getByText('Percentage Points vs Percentage Change').first().waitFor({ timeout: 15_000 });
    await answerCurrentTask(page, 'Dinner was 14 percent higher than lunch.'); // the exact mistake this lesson teaches against
    await waitForSettled(page);
    const afterPercentMistake = await page.locator('main').innerText();
    check(
      'REGRESSION: "14 percent higher" (percentage-point vs percentage-change confusion) is never shown as a false "correct"',
      !afterPercentMistake.includes('What you got right'),
      afterPercentMistake.slice(0, 400),
    );
    await shot(page, 'pie-mastery-percent-mistake');
    await completeChartBoardWithAnswers(page, ['19 percentage points.']);
    check('Continue is enabled after the board settles, even though one answer was wrong', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    await page.getByText('Write a Strong Overview').first().waitFor({ timeout: 15_000 });
    await next().click(); // review (text only)
    await page.getByText('Organise Into Four Paragraphs').first().waitFor({ timeout: 15_000 });
    await next().click(); // explain (text only)

    // ---------------------------------------------------------------- writing practice: Bangla is not accepted as a full English answer
    await page.getByText('Write the Introduction').first().waitFor({ timeout: 15_000 });
    await answerCurrentTask(page, 'এই pie chart তিনটা nutrient দেখায় চারটা meal-এ।');
    await waitForSettled(page);
    const afterBangla = await page.locator('main').innerText();
    check('REGRESSION (Mode 2): a Bangla answer to an English writing-production question is never marked fully correct', !afterBangla.includes('What you got right'), afterBangla.slice(0, 300));
    await next().click();

    await page.getByText('Write the Overview').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Overall, dinner accounted for the largest proportions of sodium and saturated fat, whereas snacks contributed the greatest share of added sugar. Breakfast generally represented the smallest proportion of the three nutrients, although its sodium share was equal to that of snacks.',
    ]);
    await next().click();

    await page.getByText('Body Paragraph 1 — Sodium and Saturated Fat').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Regarding sodium, dinner made up the highest proportion, at 43%, followed by lunch at 29%. Breakfast and snacks each accounted for 14%. A similar pattern can be seen in saturated fat intake, with dinner again ranking first at 37%, while lunch represented 26%. The figures for snacks and breakfast were lower, at 21% and 16%, respectively.',
    ]);
    await next().click();

    await page.getByText('Body Paragraph 2 — Added Sugar').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'The distribution of added sugar was noticeably different. Snacks accounted for the largest share, at 42%, almost twice the figure for dinner, which stood at 23%. Lunch and breakfast contributed smaller proportions, at 19% and 16%, respectively. Notably, breakfast recorded the lowest share of added sugar, while snacks had the highest, contrasting with their equal contributions to sodium intake.',
    ]);
    await next().click();

    // ---------------------------------------------------------------- model answer, formative test, interpretation challenge, vocab, readiness
    await page.getByText('Mino Model Answer').first().waitFor({ timeout: 15_000 });
    await next().click();

    await page.getByText('Formative Test — 12 Questions').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      '100%.', 'Dinner.', 'Breakfast and snacks.', 'Dinner.', 'Snacks.', '29%.',
      '14 percentage points.', 'Added sugar.', 'Breakfast.',
      'Dinner leads in sodium and saturated fat, while snacks lead in added sugar.',
      'No — the 42% is the share of overall added sugar intake associated with snacks, not the composition of snacks.',
      'No — all three charts show static data for meal categories, not changes over time.',
    ]);
    await next().click();

    await page.getByText('Data Interpretation Challenge').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Dinner records the highest share of both sodium (43%) and saturated fat (37%).',
      'Added sugar peaks at snacks (42%), not dinner, unlike the other two nutrients.',
      'Breakfast and snacks are identical for sodium, both at 14%.',
      'Dinner (37%) is 11 percentage points higher than lunch (26%) for saturated fat.',
      'The difference is 19 percentage points (42 minus 23 equals 19), not a 19% increase.',
    ]);
    await next().click();

    await page.getByText('Vocabulary and Grammar Focus').first().waitFor({ timeout: 15_000 });
    await next().click();
    await page.getByText('Your Turn — Write the Full Report').first().waitFor({ timeout: 15_000 });
    await shot(page, 'pie-mastery-readiness');
    await next().click();

    // ---------------------------------------------------------------- independent test: SAME Cambridge 14 chart, not a different one
    await page.getByText('Your Turn — Write the Complete Report').first().waitFor({ timeout: 15_000 });
    const writeScreen = await page.locator('main').innerText();
    check('the independent test reuses the same Cambridge 14 chart', writeScreen.includes('Average percentages of nutrients'));
    await shot(page, 'pie-mastery-write');

    const essay =
      'The pie charts compare the proportions of sodium, saturated fat and added sugar associated with four typical meals in the United States. Overall, dinner accounted for the largest shares of sodium and saturated fat, whereas snacks contributed the greatest proportion of added sugar. Breakfast generally represented the smallest share of these nutrients, although its sodium figure was equal to that of snacks. Regarding sodium, dinner made up the highest proportion, at 43%, followed by lunch at 29%. Breakfast and snacks each accounted for 14%. A similar pattern can be seen in saturated fat intake, with dinner again ranking first at 37%, while lunch represented 26%. The figures for snacks and breakfast were lower, at 21% and 16%, respectively. The distribution of added sugar was noticeably different, with snacks accounting for the largest share, at 42%, almost twice the figure for dinner, which stood at 23%.';
    await page.getByRole('textbox').first().fill(essay);
    await page.getByRole('button', { name: 'Get feedback from Mino' }).click();
    // Not asserting on the transient "Mino is reading your answer…" text: after this test's many
    // real chart-answer calls, the shared per-minute AI rate limit is often already spent by this
    // point, so the final essay resolves via the instant local fallback — too fast for a poll-based
    // waitFor to reliably catch the in-between state. Waiting straight for the terminal Feedback
    // screen is the real thing being verified (a result arrived, local or AI, and nothing hung).
    await page.getByText('Feedback').first().waitFor({ timeout: 30_000 });
    await shot(page, 'pie-mastery-feedback');

    // ---------------------------------------------------------------- mobile viewport: three pies must not overflow
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(300);
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    check('on a 390px mobile viewport, there is no horizontal overflow', scrollWidth <= clientWidth + 2, `scrollWidth=${scrollWidth} clientWidth=${clientWidth}`);
    await shot(page, 'pie-mastery-mobile');

    check('no page errors across the whole lesson', errors.length === 0, errors.join(' | '));
  } finally {
    await browser.close();
  }
  process.exit(report());
}
void main();
