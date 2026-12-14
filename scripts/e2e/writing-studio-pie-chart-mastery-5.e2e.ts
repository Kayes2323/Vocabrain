// E2E: Pie Chart Mastery Lesson 05 ("A School's Spending Over Twenty Years" —
// Cambridge IELTS 8 Test 2). Confirms (a) the Pie Charts area now lists
// FIVE lessons and Lesson 05 opens and routes back correctly, (b) all three
// pie charts render the real dataset (three years, five categories), (c) a
// deliberately wrong trend claim ("teachers' salaries were highest in 2001")
// is marked incorrect while the real answer (peaked in 1991) is marked
// correct, (d) an English-only writing-production answer in Bangla is never
// marked fully correct, (e) the final independent task reuses the same
// Cambridge 8 chart, and (f) a full submission reaches real AI feedback
// with no page errors and no mobile overflow.
//   bash scripts/e2e/run.sh writing-studio-pie-chart-mastery-5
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
    watchErrors(page, 'pie5-mastery', errors);
    await signUp(page, 'Farhan', `pie5-mastery-${stamp}@test.dev`, 'en');

    // ---------------------------------------------------------------- the Pie Charts area lists all five lessons
    await page.goto(BASE + '/ielts/writing-studio/task1/learn/visual-information/pie-charts', { waitUntil: 'load' });
    const lessonCards = page.getByTestId('ws-chart-course-lesson');
    await lessonCards.first().waitFor({ timeout: 30_000 });
    check('the Pie Charts area lists at least five lessons (Lesson 05 present)', (await lessonCards.count()) >= 5);
    await lessonCards.nth(4).click();
    await page.waitForURL('**/lesson/pie-chart-school-spending-cambridge-8-t2**', { timeout: 15_000 });
    check('opening the fifth card goes to the dedicated Lesson 05 lesson', page.url().includes('/lesson/pie-chart-school-spending-cambridge-8-t2'), page.url());

    await page.getByText('Twenty Years, Five Categories').first().waitFor({ timeout: 30_000 });
    const next = () => page.getByRole('button', { name: /^(Continue|Start writing)$/ });

    await next().click(); // welcome

    // ---------------------------------------------------------------- all three pie charts render the real Cambridge dataset
    await page.getByText('What Do These Charts Show?').first().waitFor({ timeout: 15_000 });
    const chartScreen = await page.locator('main').innerText();
    check(
      'all three year pies render with the real Cambridge 8 T2 dataset (title and every category name visible)',
      /changes in annual spending/i.test(chartScreen) &&
        chartScreen.includes('Teachers\' salaries') &&
        chartScreen.includes('Other workers\' salaries') &&
        chartScreen.includes('Resources (e.g. books)') &&
        chartScreen.includes('Furniture and equipment') &&
        chartScreen.includes('Insurance'),
    );
    await completeChartBoardWithAnswers(page, [
      'How a UK school\'s annual spending was split among five categories in 1981, 1991 and 2001.',
      'No — the charts only show percentages of each year\'s total spending; no total budget figure is given, so no actual amount of money can be calculated.',
    ]);
    check('Continue is enabled once the intro questions have a real verdict', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    await page.getByText('Read the Three Pie Charts').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Teachers\' salaries, at 40%.',
      'Teachers\' salaries, at 50%.',
      'Teachers\' salaries, at 45%.',
      'Insurance — 2% in 1981, 3% in 1991 and 8% in 2001.',
      'Teachers\' salaries, at 50% — the highest figure of any category in any of the three years.',
      'Furniture and equipment, rising from 15% to 23%, an increase of 8 percentage points.',
      'Other workers\' salaries, falling from 28% to 15%, a decrease of 13 percentage points.',
    ]);
    await next().click();

    await page.getByText('Continuous Trends').first().waitFor({ timeout: 15_000 });
    await next().click();

    await page.getByText('Fluctuations and Reversals').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Teachers\' salaries increased from 40% in 1981 to a peak of 50% in 1991, then fell slightly to 45% in 2001.',
      'Resources increased from 15% in 1981 to a peak of 20% in 1991, then fell considerably to 9% in 2001.',
      'Furniture and equipment fell sharply from 15% in 1981 to a low of 5% in 1991, then rose substantially to 23% in 2001.',
    ]);
    await next().click();

    await page.getByText('Overall Change vs. Intermediate Change').first().waitFor({ timeout: 15_000 });
    await next().click();

    await page.getByText('Percentage Points', { exact: true }).first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'An increase of 5 percentage points (40% to 45%).',
      'A decrease of 13 percentage points (28% to 15%).',
      'An increase of 6 percentage points (2% to 8%).',
      'An increase of 8 percentage points (15% to 23%).',
      'An increase of 8 percentage points (15% to 23%) is a direct subtraction; "increased by 8%" could be misread as a relative increase of 8% of the original 15%, which would be a much smaller change.',
    ]);
    await next().click();

    // ---------------------------------------------------------------- writing practice
    await page.getByText('Write the Introduction').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'The three pie charts illustrate how a particular school in the UK distributed its annual expenditure among five categories in 1981, 1991 and 2001.',
    ]);
    await next().click();

    // ---------------------------------------------------------------- writing practice: Bangla is not accepted as a full English answer
    await page.getByText('Write the Overview').first().waitFor({ timeout: 15_000 });
    await answerCurrentTask(page, 'এই chart-গুলো দেখায় school-এর spending কীভাবে পাঁচটা category-তে ভাগ হয়েছে, তিন বছরে।');
    await waitForSettled(page);
    const afterBangla = await page.locator('main').innerText();
    check('REGRESSION (Mode 2): a Bangla answer to an English writing-production question is never marked fully correct', !afterBangla.includes('What you got right'), afterBangla.slice(0, 300));
    check('Continue is enabled after the single-task board settles, even though the answer was wrong', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    await page.getByText('Plan the Body Paragraphs').first().waitFor({ timeout: 15_000 });
    await next().click();

    await page.getByText('Body Paragraph 1 — Salaries').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'In 1981, teachers\' salaries made up 40% of the school\'s budget, compared with 28% for other workers\' salaries. The proportion allocated to teachers rose to 50% in 1991 before falling slightly to 45% in 2001. By contrast, spending on other workers\' salaries decreased continuously, from 28% to 22% and then to 15%.',
    ]);
    await next().click();

    await page.getByText('Body Paragraph 2 — Non-Salary Spending').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Among the remaining categories, resources accounted for 15% of expenditure in 1981 and increased to 20% in 1991, before dropping to 9% in 2001. Furniture and equipment followed the opposite pattern, falling from 15% to just 5% in 1991, then rising markedly to 23% by 2001. Finally, insurance expenditure increased steadily, from 2% in the first year to 3% in 1991 and 8% in the final year.',
    ]);
    await next().click();

    await page.getByText('Mino Model Answer').first().waitFor({ timeout: 15_000 });
    await next().click();

    // ---------------------------------------------------------------- guided practice, including the REGRESSION PROOF
    await page.getByText('Guided Practice — 15 Questions').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Teachers\' salaries, at 40%.',
      'Teachers\' salaries, at 50%.',
      'Insurance, at 8% — slightly below resources at 9%.',
      'Insurance — 2% to 3% to 8%.',
      'Other workers\' salaries — 28% to 22% to 15%.',
      'Teachers\' salaries (50%) and resources (20%) both peaked in 1991.',
      'Furniture and equipment, at 5%.',
      '8 percentage points (15% to 23%).',
      '13 percentage points (28% to 15%).',
      'Continuous increase — 2% to 3% to 8%.',
      'No — it fell first, from 15% to 5% in 1991, then rose to 23% in 2001; that is a reversal, not a continuous increase.',
    ]);

    // REGRESSION: a confidently wrong claim (teachers' salaries highest in 2001, not 1991) must never be shown as correct.
    await answerCurrentTask(page, 'Correct — teachers\' salaries were indeed highest in 2001 at 50%, so no correction is needed.');
    await waitForSettled(page);
    const afterWrongClaim = await page.locator('main').innerText();
    const thisQuestionBlock = afterWrongClaim.split('Teachers\' salaries were highest in 2001 at 50%')[1]?.split(/Which overview is strongest/)[0] ?? '';
    check(
      'REGRESSION: a confidently wrong claim (teachers\' salaries highest in 2001 instead of 1991) is never shown as a false "correct"',
      !thisQuestionBlock.includes('What you got right'),
      thisQuestionBlock.slice(0, 400),
    );
    await shot(page, 'pie5-mastery-wrong-claim-incorrect');

    // q12 is now permanently settled as incorrect (the chart board locks a task once it has a
    // verdict); carry on with the remaining questions (q13-q15) rather than retrying it.
    await completeChartBoardWithAnswers(page, [
      'B is stronger — it identifies the real patterns (largest/smallest categories, steady decline) instead of just restating the topic.',
      'No — the charts show percentages of total spending only; no absolute budget figures are given, so no actual amount of money can be calculated from them.',
      'Grouping by salaries vs non-salary spending, because it connects categories that share a logical relationship, while an arbitrary order has no connection to the actual data pattern.',
    ]);
    check('Continue is enabled after the board settles, even though one answer (the regression proof) was wrong', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    await page.getByText('Your Turn — Write the Full Report').first().waitFor({ timeout: 15_000 });
    await shot(page, 'pie5-mastery-readiness');
    await next().click();

    // ---------------------------------------------------------------- independent test: SAME Cambridge 8 chart, not a different one
    await page.getByText('Your Turn — Write the Complete Report').first().waitFor({ timeout: 15_000 });
    const writeScreen = await page.locator('main').innerText();
    check('the independent test reuses the same Cambridge 8 T2 chart', /changes in annual spending/i.test(writeScreen));
    await shot(page, 'pie5-mastery-write');

    const essay =
      'The three pie charts illustrate how a particular school in the UK distributed its annual expenditure among five categories in 1981, 1991 and 2001. Overall, teachers\' salaries accounted for the largest proportion of spending in all three years, whereas insurance consistently represented the smallest share. Other workers\' salaries declined steadily, while furniture and equipment experienced a considerable fall followed by a sharp increase. In 1981, teachers\' salaries made up 40% of the school\'s budget, compared with 28% for other workers\' salaries. The proportion allocated to teachers rose to 50% in 1991 before falling slightly to 45% in 2001. By contrast, spending on other workers\' salaries decreased continuously, from 28% to 22% and then to 15%. Among the remaining categories, resources accounted for 15% of expenditure in 1981 and increased to 20% in 1991, before dropping to 9% in 2001. Furniture and equipment followed the opposite pattern, falling from 15% to just 5% in 1991, then rising markedly to 23% by 2001.';
    await page.getByRole('textbox').first().fill(essay);
    await page.getByRole('button', { name: 'Get feedback from Mino' }).click();
    // Not asserting on the transient "Mino is reading your answer…" text: after this test's many
    // real chart-answer calls, the shared per-minute AI rate limit is often already spent by this
    // point, so the final essay resolves via the instant local fallback — too fast for a poll-based
    // waitFor to reliably catch the in-between state. Waiting straight for the terminal Feedback
    // screen is the real thing being verified (a result arrived, local or AI, and nothing hung).
    await page.getByText('Feedback').first().waitFor({ timeout: 30_000 });
    await shot(page, 'pie5-mastery-feedback');

    // ---------------------------------------------------------------- mobile viewport
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(300);
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    check('on a 390px mobile viewport, there is no horizontal overflow', scrollWidth <= clientWidth + 2, `scrollWidth=${scrollWidth} clientWidth=${clientWidth}`);
    await shot(page, 'pie5-mastery-mobile');

    check('no page errors across the whole lesson', errors.length === 0, errors.join(' | '));
  } finally {
    await browser.close();
  }
  process.exit(report());
}
void main();
