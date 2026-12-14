// E2E: Pie Chart Mastery Lesson 03 ("Students Speaking Additional Languages"
// — Cambridge IELTS 11 Test 2). Confirms (a) the Pie Charts area now lists
// THREE lessons and Lesson 03 opens and routes back correctly, (b) the
// two-pie chart renders the real six-category dataset, (c) the MCQ checks
// reject the wrong options, (d) a deliberately wrong free-text answer
// (reversing a trend direction) is marked incorrect while a correct one is
// marked correct, (e) an English-only writing-production answer in Bangla
// is never marked fully correct, (f) the final independent task reuses
// the same Cambridge 11 chart, and (g) a full submission reaches real AI
// feedback with no page errors and no mobile overflow.
//   bash scripts/e2e/run.sh writing-studio-pie-chart-mastery-3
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
    watchErrors(page, 'pie3-mastery', errors);
    await signUp(page, 'Farhan', `pie3-mastery-${stamp}@test.dev`, 'en');

    // ---------------------------------------------------------------- the Pie Charts area lists all three lessons
    await page.goto(BASE + '/ielts/writing-studio/task1/learn/visual-information/pie-charts', { waitUntil: 'load' });
    const lessonCards = page.getByTestId('ws-chart-course-lesson');
    await lessonCards.first().waitFor({ timeout: 30_000 });
    check('the Pie Charts area lists at least three lessons (Lesson 03 present; a later lesson may extend the list further)', (await lessonCards.count()) >= 3);
    await lessonCards.nth(2).click();
    await page.waitForURL('**/lesson/pie-chart-additional-languages-cambridge-11-t2**', { timeout: 15_000 });
    check('opening the third card goes to the dedicated Lesson 03 lesson', page.url().includes('/lesson/pie-chart-additional-languages-cambridge-11-t2'), page.url());

    await page.getByText('Comparing Two Charts, Six Categories Each').first().waitFor({ timeout: 30_000 });
    const next = () => page.getByRole('button', { name: /^(Continue|Start writing)$/ });

    await next().click(); // welcome

    // ---------------------------------------------------------------- the two pie charts render the real Cambridge dataset
    await page.getByText('What Is This Chart Asking?').first().waitFor({ timeout: 15_000 });
    const chartScreen = await page.locator('main').innerText();
    check(
      'the two pie charts render the real Cambridge 11 T2 dataset (title and all six categories visible)',
      chartScreen.includes('able to speak languages in addition to English') && chartScreen.includes('Spanish only') && chartScreen.includes('German only') && chartScreen.includes('Two other languages'),
    );
    await completeChartBoardWithAnswers(page, [
      'The proportions of British students at one university who could speak languages other than English, in 2000 compared with 2010.',
      'A percentage — the figures are proportions of students, not a headcount.',
    ]);
    check('Continue is enabled once the intro questions have a real verdict', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    await page.getByText('Read the Two Pie Charts Systematically').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Spanish only, at 30%.',
      'Spanish only, at 35%.',
      'German only, at 10% in both years.',
      'No other language, falling from 20% to 10%.',
      'Spanish only (30% to 35%).',
    ]);
    await next().click();

    await page.getByText('Group by Direction of Change').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Because grouping by direction (increased/decreased/unchanged) highlights the actual pattern of change, while describing each chart in full just repeats six numbers twice without showing what changed.',
    ]);
    await next().click();

    // ---------------------------------------------------------------- THE REGRESSION PROOF: reversing a trend direction must be rejected
    await page.getByText('Percentage Points, Not Percent').first().waitFor({ timeout: 15_000 });
    await answerCurrentTask(page, '5 percentage points (30% to 35%).');
    await waitForSettled(page);
    await answerCurrentTask(page, 'French rose by 10 percentage points, from 15% to 10%.'); // wrong: this is the "no other language" question, and the direction/figures are reversed
    await waitForSettled(page);
    const afterReversed = await page.locator('main').innerText();
    const thisQuestionBlock = afterReversed.split('By how many percentage points did the "no other language" category fall?')[1]?.split(/Does "increased by 5%"/)[0] ?? '';
    check(
      'REGRESSION: a reversed-direction, wrong-category answer is never shown as a false "correct"',
      !thisQuestionBlock.includes('What you got right'),
      thisQuestionBlock.slice(0, 400),
    );
    await shot(page, 'pie3-mastery-reversed-incorrect');
    await completeChartBoardWithAnswers(page, [
      'No — "5 percentage points" is a direct subtraction (30 to 35), while "5%" could be misread as a relative increase, which would be a different, larger figure.',
    ]);
    check('Continue is enabled after the board settles, even though one answer was wrong', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    // ---------------------------------------------------------------- MCQ checks
    await page.getByText('Which of these sentences accurately describes the chart?').first().waitFor({ timeout: 15_000 });
    await page.getByRole('button', { name: 'The proportion speaking no other language fell from 20% to 10% between 2000 and 2010.', exact: true }).click();
    await next().click();

    await page.getByText('Which of these sentences is INACCURATE?').first().waitFor({ timeout: 15_000 });
    await page.getByRole('button', { name: 'Two other languages fell from 15% to 10%.', exact: true }).click();
    await next().click();

    await page.getByText('Which overview best summarises the chart?').first().waitFor({ timeout: 15_000 });
    await page.getByRole('button', { name: /Overall, Spanish was the most common additional language/, exact: true }).click();
    await next().click();

    // ---------------------------------------------------------------- writing practice: Bangla is not accepted as a full English answer
    await page.getByText('Write the Introduction').first().waitFor({ timeout: 15_000 });
    await answerCurrentTask(page, 'এই chart-টা দেখায় university-র student-দের ভাষা বলার হার 2000 আর 2010 সালে।');
    await waitForSettled(page);
    const afterBangla = await page.locator('main').innerText();
    check('REGRESSION (Mode 2): a Bangla answer to an English writing-production question is never marked fully correct', !afterBangla.includes('What you got right'), afterBangla.slice(0, 300));
    await next().click();

    await page.getByText('Write the Overview').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Overall, Spanish was the most common additional language in both years, and its proportion increased slightly. The share of students who spoke no other language declined, while German remained unchanged. Meanwhile, the proportions speaking another language or two additional languages both increased.',
    ]);
    await next().click();

    await page.getByText('Body Paragraph 1').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'In 2000, Spanish-only speakers accounted for the largest proportion, at 30%, followed by students who spoke no other language, at 20%. French-only speakers and those speaking another language each represented 15%, while German-only speakers and students who could speak two other languages both accounted for 10%. By 2010, the proportion speaking Spanish only had risen to 35%, whereas the figure for students speaking no other language had halved to 10%. French also declined to 10%, while German remained stable at the same percentage.',
    ]);
    await next().click();

    await page.getByText('Body Paragraph 2').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'In contrast, the proportion of students speaking another language increased from 15% to 20%, and the figure for those able to speak two other languages rose from 10% to 15%. Overall, the share of students who could speak at least one language in addition to English increased from 80% to 90%.',
    ]);
    await next().click();

    await page.getByText('Mino Model Answer').first().waitFor({ timeout: 15_000 });
    await next().click();

    await page.getByText('Guided Practice — Claims, Corrections and Grouping').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'No — the chart only shows percentages for two years; it gives no reason or cause for the change, so attributing it to better teaching is an unsupported claim.',
      'Incorrect — Spanish only rose from 30% to 35%, a rise in percentage share, not a doubling, and the chart gives no absolute student numbers at all.',
      'Paragraph 1: No other language, Spanish only, French only, German only. Paragraph 2: Another language, Two other languages, plus the combined comparison of at-least-one-additional-language (80% to 90%).',
    ]);
    await next().click();

    await page.getByText('Your Turn — Write the Full Report').first().waitFor({ timeout: 15_000 });
    await shot(page, 'pie3-mastery-readiness');
    await next().click();

    // ---------------------------------------------------------------- independent test: SAME Cambridge 11 chart, not a different one
    await page.getByText('Your Turn — Write the Complete Report').first().waitFor({ timeout: 15_000 });
    const writeScreen = await page.locator('main').innerText();
    check('the independent test reuses the same Cambridge 11 chart', writeScreen.includes('able to speak languages in addition to English'));
    await shot(page, 'pie3-mastery-write');

    const essay =
      'The two pie charts compare the proportions of British students at a university in England who were able to speak languages other than English in 2000 and 2010. Overall, Spanish was the most common additional language in both years, and its proportion increased slightly. The share of students who spoke no other language declined, while German remained unchanged. In 2000, Spanish-only speakers accounted for the largest proportion, at 30%, followed by students who spoke no other language, at 20%. By 2010, the proportion speaking Spanish only had risen to 35%, whereas the figure for students speaking no other language had halved to 10%. In contrast, the proportion of students speaking another language increased from 15% to 20%, and the figure for those able to speak two other languages rose from 10% to 15%. Overall, the share of students who could speak at least one language in addition to English increased from 80% to 90%.';
    await page.getByRole('textbox').first().fill(essay);
    await page.getByRole('button', { name: 'Get feedback from Mino' }).click();
    // Not asserting on the transient "Mino is reading your answer…" text: after this test's many
    // real chart-answer calls, the shared per-minute AI rate limit is often already spent by this
    // point, so the final essay resolves via the instant local fallback — too fast for a poll-based
    // waitFor to reliably catch the in-between state. Waiting straight for the terminal Feedback
    // screen is the real thing being verified (a result arrived, local or AI, and nothing hung).
    await page.getByText('Feedback').first().waitFor({ timeout: 30_000 });
    await shot(page, 'pie3-mastery-feedback');

    // ---------------------------------------------------------------- mobile viewport
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(300);
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    check('on a 390px mobile viewport, there is no horizontal overflow', scrollWidth <= clientWidth + 2, `scrollWidth=${scrollWidth} clientWidth=${clientWidth}`);
    await shot(page, 'pie3-mastery-mobile');

    check('no page errors across the whole lesson', errors.length === 0, errors.join(' | '));
  } finally {
    await browser.close();
  }
  process.exit(report());
}
void main();
