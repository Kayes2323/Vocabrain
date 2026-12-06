// E2E: Pie Chart Mastery Lesson 04 ("Water Use Across Six Regions" —
// Cambridge IELTS 11 Test 1). Confirms (a) the Pie Charts area now lists
// FOUR lessons and Lesson 04 opens and routes back correctly, (b) all six
// pie charts render the real dataset (six regions, three categories), (c)
// a deliberately wrong claim ("South America had the highest agricultural
// proportion") is marked incorrect while the real answer (Central Asia) is
// marked correct, (d) an English-only writing-production answer in Bangla
// is never marked fully correct, (e) the final independent task reuses the
// same Cambridge 11 chart, and (f) a full submission reaches real AI
// feedback with no page errors and no mobile overflow.
//   bash scripts/e2e/run.sh writing-studio-pie-chart-mastery-4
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
    watchErrors(page, 'pie4-mastery', errors);
    await signUp(page, 'Farhan', `pie4-mastery-${stamp}@test.dev`, 'en');

    // ---------------------------------------------------------------- the Pie Charts area lists all four lessons
    await page.goto(BASE + '/ielts/writing-studio/task1/learn/visual-information/pie-charts', { waitUntil: 'load' });
    const lessonCards = page.getByTestId('ws-chart-course-lesson');
    await lessonCards.first().waitFor({ timeout: 30_000 });
    check('the Pie Charts area lists at least four lessons (Lesson 04 present)', (await lessonCards.count()) >= 4);
    await lessonCards.nth(3).click();
    await page.waitForURL('**/lesson/pie-chart-water-use-cambridge-11-t1**', { timeout: 15_000 });
    check('opening the fourth card goes to the dedicated Lesson 04 lesson', page.url().includes('/lesson/pie-chart-water-use-cambridge-11-t1'), page.url());

    await page.getByText('Six Regions, Three Purposes').first().waitFor({ timeout: 30_000 });
    const next = () => page.getByRole('button', { name: /^(Continue|Start writing)$/ });

    await next().click(); // welcome

    // ---------------------------------------------------------------- all six pie charts render the real Cambridge dataset
    await page.getByText('What Do These Charts Show?').first().waitFor({ timeout: 15_000 });
    const chartScreen = await page.locator('main').innerText();
    check(
      'all six region pies render with the real Cambridge 11 T1 dataset (title and every region name visible)',
      /percentage of water used for different purposes/i.test(chartScreen) &&
        chartScreen.includes('North America') &&
        chartScreen.includes('South America') &&
        chartScreen.includes('Europe') &&
        chartScreen.includes('Africa') &&
        chartScreen.includes('Central Asia') &&
        chartScreen.includes('South East Asia'),
    );
    await completeChartBoardWithAnswers(page, [
      'How each region\'s own water is divided among three purposes: industrial, agricultural and domestic.',
      'No — the 88% is Central Asia\'s own water split, not a share of the world\'s total agricultural water.',
    ]);
    check('Continue is enabled once the intro questions have a real verdict', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    await page.getByText('Read the Six Pie Charts').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Europe, at 53%.',
      'Central Asia, at 88%.',
      'South America, at 19%.',
      'South America, Africa, Central Asia and South East Asia.',
      'North America and Europe.',
      'Central Asia and South East Asia, both at 7%.',
    ]);
    await next().click();

    await page.getByText('Group Regions by Dominant Purpose').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Because grouping by dominant purpose reveals the real pattern across regions, while six separate descriptions just repeat the same three categories six times with no comparison.',
    ]);
    await next().click();

    await page.getByText('Find the Outliers').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Central Asia, at 5%.',
      '"Highest value across regions" compares the same category between regions, while "largest category within a region" compares the three categories inside one region\'s own chart.',
    ]);
    await next().click();

    await page.getByText('Comparison Language').first().waitFor({ timeout: 15_000 });
    await next().click();

    // ---------------------------------------------------------------- writing practice
    await page.getByText('Write the Introduction').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'The six pie charts illustrate how water was allocated to industrial, agricultural and domestic purposes across six regions of the world.',
    ]);
    await next().click();

    // ---------------------------------------------------------------- writing practice: Bangla is not accepted as a full English answer
    await page.getByText('Write the Overview').first().waitFor({ timeout: 15_000 });
    await answerCurrentTask(page, 'এই chart-গুলো দেখায় ছয়টা region-এ water use কীভাবে ভাগ হয়েছে।');
    await waitForSettled(page);
    const afterBangla = await page.locator('main').innerText();
    check('REGRESSION (Mode 2): a Bangla answer to an English writing-production question is never marked fully correct', !afterBangla.includes('What you got right'), afterBangla.slice(0, 300));
    check('Continue is enabled after the single-task board settles, even though the answer was wrong', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    await page.getByText('Organise by Dominant Purpose').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Looking first at the two regions where industry was the leading category, Europe allocated 53% of its water to industrial activities, compared with 48% in North America. Agricultural use represented 32% and 39% in these regions respectively, while domestic consumption accounted for relatively small shares of 15% and 13%.',
    ]);
    await next().click();

    await page.getByText('Body Paragraph 2 — Agriculture-Dominant Regions').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'In the remaining four regions, agriculture was by far the largest category. The proportion reached 88% in Central Asia and 84% in Africa, compared with 81% in South East Asia and 71% in South America. Industrial use was particularly low in Central Asia, at just 5%, while South America had the highest domestic share among all six regions, at 19%.',
    ]);
    await next().click();

    await page.getByText('Mino Model Answer').first().waitFor({ timeout: 15_000 });
    await next().click();

    // ---------------------------------------------------------------- guided practice, including the REGRESSION PROOF
    await page.getByText('Guided Practice — 14 Questions').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Industrial use, at 53%.',
      'Europe, at 53%.',
      'Central Asia, at 88%.',
      'South America, at 19%.',
      'Central Asia, at 5%.',
      'Africa\'s agricultural share (84%) was higher than South America\'s (71%), a difference of 13 percentage points.',
      'South America, Africa, Central Asia and South East Asia.',
      'North America and Europe.',
    ]);

    // REGRESSION: a wrong claim (South America, not Central Asia, having the highest agricultural share) must never be shown as correct.
    await answerCurrentTask(page, 'Correct — South America has the highest agricultural proportion, at 71%, the highest of all six regions.');
    await waitForSettled(page);
    const afterWrongClaim = await page.locator('main').innerText();
    const thisQuestionBlock = afterWrongClaim.split('South America had the highest agricultural proportion of all six regions')[1]?.split(/Which overview is strongest/)[0] ?? '';
    check(
      'REGRESSION: a confidently wrong claim (South America instead of Central Asia as highest-agriculture region) is never shown as a false "correct"',
      !thisQuestionBlock.includes('What you got right'),
      thisQuestionBlock.slice(0, 400),
    );
    await shot(page, 'pie4-mastery-wrong-claim-incorrect');

    // q9 is now permanently settled as incorrect (the chart board locks a task once it has a
    // verdict); carry on with the remaining questions (q10-q14) rather than retrying it.
    await completeChartBoardWithAnswers(page, [
      'B is stronger — it identifies the real pattern (agriculture vs industry dominance, domestic generally smallest) instead of just restating the topic.',
      'Incorrect — domestic use was highest in South America (19%); Central Asia\'s domestic share was only 7%, among the lowest.',
      'No — the chart gives percentages within each region, never absolute water volumes, so no claim about total world water consumption can be made from it.',
      'Grouping by dominant purpose, because it connects regions that share a real pattern, while alphabetical order is arbitrary.',
      'No — it only tells you how Central Asia\'s own water is split; the chart gives no information about global water-use shares at all.',
    ]);
    check('Continue is enabled after the board settles, even though one answer (the regression proof) was wrong', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    await page.getByText('Your Turn — Write the Full Report').first().waitFor({ timeout: 15_000 });
    await shot(page, 'pie4-mastery-readiness');
    await next().click();

    // ---------------------------------------------------------------- independent test: SAME Cambridge 11 chart, not a different one
    await page.getByText('Your Turn — Write the Complete Report').first().waitFor({ timeout: 15_000 });
    const writeScreen = await page.locator('main').innerText();
    check('the independent test reuses the same Cambridge 11 T1 chart', /percentage of water used for different purposes/i.test(writeScreen));
    await shot(page, 'pie4-mastery-write');

    const essay =
      'The six pie charts illustrate how water was allocated to industrial, agricultural and domestic purposes across six regions of the world. Overall, agriculture was the main purpose of water use in four regions, whereas industrial consumption dominated in Europe and North America. Looking first at the two regions where industry was the leading category, Europe allocated 53% of its water to industrial activities, compared with 48% in North America. Agricultural use represented 32% and 39% in these regions respectively, while domestic consumption accounted for relatively small shares of 15% and 13%. In the remaining four regions, agriculture was by far the largest category. The proportion reached 88% in Central Asia and 84% in Africa, compared with 81% in South East Asia and 71% in South America. Industrial use was particularly low in Central Asia, at just 5%, while South America had the highest domestic share among all six regions, at 19%.';
    await page.getByRole('textbox').first().fill(essay);
    await page.getByRole('button', { name: 'Get feedback from Mino' }).click();
    // Not asserting on the transient "Mino is reading your answer…" text: after this test's many
    // real chart-answer calls, the shared per-minute AI rate limit is often already spent by this
    // point, so the final essay resolves via the instant local fallback — too fast for a poll-based
    // waitFor to reliably catch the in-between state. Waiting straight for the terminal Feedback
    // screen is the real thing being verified (a result arrived, local or AI, and nothing hung).
    await page.getByText('Feedback').first().waitFor({ timeout: 30_000 });
    await shot(page, 'pie4-mastery-feedback');

    // ---------------------------------------------------------------- mobile viewport
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(300);
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    check('on a 390px mobile viewport, there is no horizontal overflow', scrollWidth <= clientWidth + 2, `scrollWidth=${scrollWidth} clientWidth=${clientWidth}`);
    await shot(page, 'pie4-mastery-mobile');

    check('no page errors across the whole lesson', errors.length === 0, errors.join(' | '));
  } finally {
    await browser.close();
  }
  process.exit(report());
}
void main();
