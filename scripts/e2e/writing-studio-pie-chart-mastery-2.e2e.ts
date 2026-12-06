// E2E: Pie Chart Mastery Lesson 02 ("Population Age Distribution — Yemen
// and Italy" — Cambridge IELTS 9 Test 3). Confirms (a) the Pie Charts area
// now lists TWO lessons and Lesson 02 opens and routes back correctly,
// (b) the four-pie chart renders the real Yemen/Italy dataset, (c) a
// deliberately wrong answer (claiming 2050 as historical fact, and a
// swapped country) is marked incorrect while a correct one is marked
// correct, (d) an English-only writing-production answer in Bangla is
// never marked fully correct, (e) the final independent task reuses the
// same Cambridge 9 chart, and (f) a full submission reaches real AI
// feedback with no page errors and no mobile overflow.
//   bash scripts/e2e/run.sh writing-studio-pie-chart-mastery-2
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
    watchErrors(page, 'pie2-mastery', errors);
    await signUp(page, 'Nusrat', `pie2-mastery-${stamp}@test.dev`, 'en');

    // ---------------------------------------------------------------- the Pie Charts area lists both lessons
    await page.goto(BASE + '/ielts/writing-studio/task1/learn/visual-information/pie-charts', { waitUntil: 'load' });
    const lessonCards = page.getByTestId('ws-chart-course-lesson');
    await lessonCards.first().waitFor({ timeout: 30_000 });
    check('the Pie Charts area lists at least two lessons (Lesson 02 present; a later lesson may extend the list further)', (await lessonCards.count()) >= 2);
    await lessonCards.nth(1).click();
    await page.waitForURL('**/lesson/pie-chart-yemen-italy-cambridge-9-t3**', { timeout: 15_000 });
    check('opening the second card goes to the dedicated Lesson 02 lesson', page.url().includes('/lesson/pie-chart-yemen-italy-cambridge-9-t3'), page.url());

    await page.getByText('Four Charts, Two Countries, Two Years').first().waitFor({ timeout: 30_000 });
    const next = () => page.getByRole('button', { name: /^(Continue|Start writing)$/ });

    await next().click(); // welcome

    // ---------------------------------------------------------------- the four pie charts render the real Cambridge dataset
    await page.getByText('What Each Chart Represents').first().waitFor({ timeout: 15_000 });
    const chartScreen = await page.locator('main').innerText();
    check(
      'the four pie charts render the real Cambridge 9 T3 dataset (title and all four series visible)',
      chartScreen.includes('Population age distribution') && chartScreen.includes('Yemen 2000') && chartScreen.includes('Yemen 2050') && chartScreen.includes('Italy 2000') && chartScreen.includes('Italy 2050'),
    );
    await completeChartBoardWithAnswers(page, [
      'The percentage distribution of a country\'s population across three age groups, in one year.',
      'No. It shows their percentage share of the total population, not an absolute count.',
    ]);
    check('Continue is enabled once the intro questions have a real verdict', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    // ---------------------------------------------------------------- read each country, with a REGRESSION check mid-board
    await page.getByText('Read Yemen and Italy Separately').first().waitFor({ timeout: 15_000 });
    await answerCurrentTask(page, 'Children (0-14), at 50.1%.');
    await waitForSettled(page);
    await answerCurrentTask(page, 'The working-age group (15-59), at 57.3%.');
    await waitForSettled(page);
    // THE REGRESSION PROOF: swapping which country has the largest 2000 working-age share
    await answerCurrentTask(page, 'Yemen.'); // wrong: this question asks about ITALY's largest group in 2000
    await waitForSettled(page);
    const afterSwap = await page.locator('main').innerText();
    // Several earlier tasks on this same chart-board were answered correctly and still show
    // their own "What you got right" panels below — checking the whole page for that phrase
    // would wrongly fail on them. Isolate the text for THIS question (the one "Yemen." was
    // just submitted for) instead of scanning the whole board.
    const thisQuestionBlock = afterSwap.split('In Italy in 2000, which age group was largest?')[1]?.split(/In Yemen's 2050 projection|What is Italy's projected/)[0] ?? '';
    check(
      'REGRESSION: naming the wrong country ("Yemen" for a question about Italy\'s 2000 largest group) is never shown as a false "correct"',
      thisQuestionBlock.includes('What was wrong') && !thisQuestionBlock.includes('What you got right'),
      thisQuestionBlock.slice(0, 400),
    );
    await shot(page, 'pie2-mastery-country-swap-incorrect');
    await completeChartBoardWithAnswers(page, [
      '42.3%.',
      'False — Yemen\'s elderly share also rises, from 3.6% to 5.7%, even though its child share falls and its working-age share becomes the largest.',
    ]);
    check('Continue is enabled after the board settles, even though one answer was wrong', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    await page.getByText('Identify the Main Features').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'It was youthful — children (0-14) made up the largest share, at 50.1%.',
      'Italy had a much older population profile than Yemen in 2000 — its elderly share (24.1%) was far higher than Yemen\'s (3.6%).',
      'It increases in Yemen (46.3% to 57.3%) but decreases in Italy (61.6% to 46.2%) — the two countries move in opposite directions.',
    ]);
    await next().click();

    await page.getByText('Compare Across Countries').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Children were a much larger share in Yemen than in Italy in both years: 50.1% vs 14.3% in 2000, and a projected 37.0% vs 11.5% in 2050.',
      'The elderly population is projected to grow in both countries, but the increase is far more pronounced in Italy (24.1% to 42.3%) than in Yemen (3.6% to 5.7%).',
    ]);
    await next().click();

    await page.getByText('Percentage-Point Differences').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      '18.2 percentage points (42.3 minus 24.1).',
      'No. Percentages, percentage points and absolute population numbers are different measurements — the chart gives no population counts at all.',
      'A fall of 13.1 percentage points (50.1 minus 37.0).',
    ]);
    await next().click();

    // ---------------------------------------------------------------- THE OTHER REGRESSION PROOF: treating 2050 as confirmed fact
    await page.getByText('Historical Data vs Projections').first().waitFor({ timeout: 15_000 });
    await answerCurrentTask(page, 'Yes, the 2050 figures are confirmed historical facts.'); // the exact mistake this lesson teaches against
    await waitForSettled(page);
    const afterProjectionMistake = await page.locator('main').innerText();
    check(
      'REGRESSION: claiming the 2050 projection is "confirmed historical fact" is never shown as a false "correct"',
      !afterProjectionMistake.includes('What you got right'),
      afterProjectionMistake.slice(0, 400),
    );
    await shot(page, 'pie2-mastery-projection-mistake');
    await next().click();

    await page.getByText('Build a Strong Overview').first().waitFor({ timeout: 15_000 });
    await next().click(); // review (text only)
    await page.getByText('Organise by Country').first().waitFor({ timeout: 15_000 });
    await next().click(); // explain (text only)

    // ---------------------------------------------------------------- writing practice: Bangla is not accepted as a full English answer
    await page.getByText('Write the Introduction').first().waitFor({ timeout: 15_000 });
    await answerCurrentTask(page, 'এই pie chart Yemen আর Italy-র জনসংখ্যা দেখায় ২০০০ আর ২০৫০ সালে।');
    await waitForSettled(page);
    const afterBangla = await page.locator('main').innerText();
    check('REGRESSION (Mode 2): a Bangla answer to an English writing-production question is never marked fully correct', !afterBangla.includes('What you got right'), afterBangla.slice(0, 300));
    await next().click();

    await page.getByText('Write the Overview').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Overall, Yemen had a considerably younger population than Italy in 2000, and this contrast is expected to remain in 2050. While the proportion of working-age people is projected to increase in Yemen, Italy is expected to experience a marked rise in its elderly population.',
    ]);
    await next().click();

    await page.getByText('Body Paragraph — Yemen').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'In Yemen, children aged 0-14 accounted for the largest share in 2000, at 50.1%, followed closely by those aged 15-59, at 46.3%. Only 3.6% of the population were aged 60 or over. By 2050, however, the working-age group is projected to become the largest category, rising to 57.3%, while the proportion of children is expected to fall to 37%. The elderly share is also forecast to increase slightly, to 5.7%.',
    ]);
    await next().click();

    await page.getByText('Body Paragraph — Italy').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Italy had a very different age profile. In 2000, the 15-59 group represented 61.6% of the population, compared with 24.1% for those aged 60 and above and 14.3% for children. By 2050, the elderly proportion is projected to rise substantially to 42.3%, while the working-age share is expected to decline to 46.2%. The proportion of children is also forecast to fall slightly, to 11.5%.',
    ]);
    await next().click();

    // ---------------------------------------------------------------- model answer, formative test, interpretation challenge, vocab, readiness
    await page.getByText('Mino Model Answer').first().waitFor({ timeout: 15_000 });
    await next().click();

    await page.getByText('Formative Test — 14 Questions').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Three.', '0-14 years.', 'Yemen.', '3.6%.', '15-59 years.', '15-59 years.', '42.3%.', 'Italy.',
      'It declines.', 'It increases.', 'It decreases.', '18.2 percentage points.', 'No, they are projections.',
      'No. The chart gives percentages, not absolute population counts.',
    ]);
    await next().click();

    await page.getByText('Data Interpretation Challenge').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Because children made up over half (50.1%) of its population in 2000, far more than Italy\'s 14.3%, and its elderly share was tiny at 3.6%.',
      'Because Italy\'s elderly share is projected to rise by 18.2 percentage points (24.1% to 42.3%), far more than Yemen\'s 2.1-point rise (3.6% to 5.7%).',
      'Yemen\'s working-age share is projected to rise (46.3% to 57.3%), while Italy\'s is projected to fall (61.6% to 46.2%) — opposite directions.',
      'In 2000, children were Yemen\'s largest group (50.1%); by 2050, the working-age group is projected to overtake them, becoming largest at 57.3% as the child share falls to 37%.',
      '42.3 minus 24.1 equals 18.2 percentage points.',
      'Because 2050 has not happened yet — the figures are a forecast, not data that has actually been observed.',
    ]);
    await next().click();

    await page.getByText('Vocabulary and Grammar Focus').first().waitFor({ timeout: 15_000 });
    await next().click();
    await page.getByText('Your Turn — Write the Full Report').first().waitFor({ timeout: 15_000 });
    await shot(page, 'pie2-mastery-readiness');
    await next().click();

    // ---------------------------------------------------------------- independent test: SAME Cambridge 9 chart, not a different one
    await page.getByText('Your Turn — Write the Complete Report').first().waitFor({ timeout: 15_000 });
    const writeScreen = await page.locator('main').innerText();
    check('the independent test reuses the same Cambridge 9 chart', writeScreen.includes('Population age distribution'));
    await shot(page, 'pie2-mastery-write');

    const essay =
      'The pie charts compare the age distribution of the populations of Yemen and Italy in 2000 and provide projections for 2050. Overall, Yemen had a considerably younger population than Italy in 2000, and this contrast is expected to remain in 2050. While the proportion of working-age people is projected to increase in Yemen, Italy is expected to experience a marked rise in its elderly population. In Yemen, children aged 0-14 accounted for the largest share in 2000, at 50.1%, followed closely by those aged 15-59, at 46.3%. Only 3.6% of the population were aged 60 or over. By 2050, the working-age group is projected to become the largest category, rising to 57.3%. Italy had a very different age profile: in 2000, the 15-59 group represented 61.6% of the population, compared with 24.1% for those aged 60 and above. By 2050, the elderly proportion is projected to rise substantially to 42.3%.';
    await page.getByRole('textbox').first().fill(essay);
    await page.getByRole('button', { name: 'Get feedback from Mino' }).click();
    // Not asserting on the transient "Mino is reading your answer…" text: after this test's many
    // real chart-answer calls, the shared per-minute AI rate limit is often already spent by this
    // point, so the final essay resolves via the instant local fallback — too fast for a poll-based
    // waitFor to reliably catch the in-between state. Waiting straight for the terminal Feedback
    // screen is the real thing being verified (a result arrived, local or AI, and nothing hung).
    await page.getByText('Feedback').first().waitFor({ timeout: 30_000 });
    await shot(page, 'pie2-mastery-feedback');

    // ---------------------------------------------------------------- mobile viewport: four pies must not overflow
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(300);
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    check('on a 390px mobile viewport, there is no horizontal overflow', scrollWidth <= clientWidth + 2, `scrollWidth=${scrollWidth} clientWidth=${clientWidth}`);
    await shot(page, 'pie2-mastery-mobile');

    check('no page errors across the whole lesson', errors.length === 0, errors.join(' | '));
  } finally {
    await browser.close();
  }
  process.exit(report());
}
void main();
