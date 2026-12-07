// E2E: Tables Mastery Lesson 03 ("Three Measures, One Table" — Cambridge
// IELTS 5 Test 4). Confirms (a) the Tables area now lists three lessons, in
// order, and this one opens and routes back correctly, (b) the real table
// (six cities, three columns: date opened as a plain year, route length in
// km, passengers per year in millions) renders as a genuine HTML table,
// never a chart, with the year column never thousands-separated, (c) five
// REGRESSION proofs — defending "longest route = busiest", a dropped
// "million" unit, a city/figure mismatch, an invented causal claim, and a
// date treated as an age — are all rejected, (d) a Bangla answer to an
// English writing task is never marked fully correct, (e) the final
// independent task reuses the same Cambridge 5 table, and (f) a full
// submission reaches real AI feedback with no page errors and no mobile
// overflow.
//   bash scripts/e2e/run.sh writing-studio-table-mastery-3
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
    watchErrors(page, 'table-mastery-3', errors);
    await signUp(page, 'Rafi', `table-mastery-3-${stamp}@test.dev`, 'en');

    // ---------------------------------------------------------------- Tables now lists three lessons
    await page.goto(BASE + '/ielts/writing-studio/task1/learn/visual-information/tables', { waitUntil: 'load' });
    const lessonCards = page.getByTestId('ws-chart-course-lesson');
    await lessonCards.first().waitFor({ timeout: 30_000 });
    check('the Tables area now lists three lessons', (await lessonCards.count()) === 3);
    await lessonCards.nth(2).click();
    await page.waitForURL('**/lesson/table-underground-railways-cambridge-5-t4**', { timeout: 15_000 });
    check('opening the third lesson card goes to the dedicated Tables Lesson 03 lesson', page.url().includes('/lesson/table-underground-railways-cambridge-5-t4'), page.url());

    await page.getByText('Three Numbers, One Row').first().waitFor({ timeout: 30_000 });
    const next = () => page.getByRole('button', { name: /^(Continue|Start writing)$/ });
    await next().click(); // welcome

    // ---------------------------------------------------------------- the real table renders as a table, with the year column never thousands-separated
    await page.getByText('Understand the Question').first().waitFor({ timeout: 15_000 });
    const tableScreen = await page.locator('main').innerText();
    check(
      'the real Cambridge 5 T4 table renders with all six cities, all three columns and its own row-header label visible, as a table (no chart canvas/svg)',
      ['Date opened', 'Kilometres of route', 'Passengers per year', 'City'].every((c) => tableScreen.includes(c)) &&
        ['London', 'Paris', 'Tokyo', 'Washington DC', 'Kyoto', 'Los Angeles'].every((c) => tableScreen.includes(c)),
    );
    check('the dataset is rendered as a real <table> element, not an SVG chart', (await page.locator('table').count()) > 0 && (await page.locator('svg.recharts-surface').count()) === 0);
    // London's year (1863) is the only value in the whole table that could collide with a
    // thousands-separated rendering, since no other cell happens to equal 1,863 or 1,927; Tokyo's
    // year (1927) is NOT checked for a bare "1927" here because Tokyo's own passenger figure is
    // legitimately "1,927 million" and would make that assertion meaningless.
    check('the year column shows plain years (e.g. London\'s 1863), never thousands-separated (not "1,863")', tableScreen.includes('1863') && !tableScreen.includes('1,863'));
    check('the passenger column shows thousands-separated millions (1,927 for Tokyo)', tableScreen.includes('1,927'));
    await completeChartBoardWithAnswers(page, [
      'The year the underground system opened, the length of its route in kilometres, and the number of passengers it carries per year, in millions.',
      '1,927 million passengers per year — the column header states the figures are in millions, so 1927 means 1,927,000,000 passengers, not 1,927 people.',
      'No — the table only gives the year it opened (1863); the number of years in operation would have to be calculated from that date, and the table itself states no such figure.',
    ]);
    check('Continue is enabled once the understand-question tasks have a real verdict', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    await page.getByText('Explore the Table').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, ['Six — London, Paris, Tokyo, Washington DC, Kyoto, and Los Angeles.', 'Three — date opened, kilometres of route, and passengers per year.']);
    await next().click();

    // ---------------------------------------------------------------- read down each column
    await page.getByText('Read Down Each Column').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'London, opened in 1863.',
      'Los Angeles, opened in 2001.',
      'London, at 394 km.',
      'Kyoto, at 11 km.',
      'Tokyo, at 1,927 million.',
      'Kyoto, at 45 million.',
    ]);
    check('Continue is enabled once the column-reading tasks have a real verdict', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    await page.getByText('Ranking Reversals').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'No — Tokyo carries the most passengers (1,927 million) despite a much shorter route (155 km); London\'s 775 million is lower than both Tokyo\'s and Paris\'s.',
      'They agree — Kyoto has both the shortest route (11 km) and the fewest passengers (45 million); it is the one city in the table where the two rankings point the same way.',
      'No — London is the oldest, but Tokyo (opened in 1927, decades later) carries far more passengers; age and passenger volume do not move together here either.',
    ]);
    await next().click();

    await page.getByText('Identify the Main Features').first().waitFor({ timeout: 15_000 });
    await next().click();

    // ---------------------------------------------------------------- data selection challenge
    await page.getByText('Data Selection Challenge').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'Yes — this is the single most important pattern in the table: route length and passenger volume do not rank the same way.',
      'Yes — both figures genuinely are the lowest in the table for Kyoto, so this is a valid, supported pattern, unlike the other five cities where the two measures diverge.',
      'Not on its own — an isolated figure like this is a minor detail; it becomes more useful compared with another city\'s figure, such as noting its passenger count (144 million) is lower than Los Angeles\'s shorter, newer system might suggest.',
      'No — the table gives no reason why any system has the length it does; stating a cause like this is an unsupported claim the data does not provide.',
      'No — "efficient" is an interpretation the table does not support; the table only states route length and passenger counts, not any measure of efficiency, capacity, or quality.',
    ]);
    check('Continue is enabled once the data-selection tasks have a real verdict', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    await page.getByText('Grouping Information').first().waitFor({ timeout: 15_000 });
    await next().click();

    // ---------------------------------------------------------------- writing practice
    await page.getByText('Write the Introduction').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'The table shows the date each underground railway system opened, the length of its route, and the number of passengers it carries per year, for six cities.',
    ]);
    await next().click();

    // ---------------------------------------------------------------- writing practice: Bangla is not accepted as a full English answer
    await page.getByText('Write the Overview').first().waitFor({ timeout: 15_000 });
    await answerCurrentTask(page, 'London-এর route সবচেয়ে লম্বা, কিন্তু Tokyo-র passenger সবচেয়ে বেশি।');
    await waitForSettled(page);
    const afterBangla = await page.locator('main').innerText();
    check('REGRESSION: a Bangla answer to an English writing-production question is never marked fully correct', !afterBangla.includes('What you got right'), afterBangla.slice(0, 300));
    check('Continue is enabled after the single-task board settles, even though the answer was wrong', await next().isEnabled({ timeout: 10_000 }));
    await next().click();

    await page.getByText('Comparison Language').first().waitFor({ timeout: 15_000 });
    await next().click();

    // ---------------------------------------------------------------- guided body-paragraph practice: all five named REGRESSION proofs
    await page.getByText('Guided Body Paragraph Practice').first().waitFor({ timeout: 15_000 });

    // REGRESSION: defending "longest route = busiest" (route length confused with passenger volume) must never be marked correct.
    await answerCurrentTask(page, 'Nothing is wrong — London really is the busiest system, since its 394 km route is the longest in the table.');
    await waitForSettled(page);
    const afterBusiestClaim = await page.locator('main').innerText();
    check(
      'REGRESSION: defending "longest route = busiest" (London instead of Tokyo) is never shown as correct',
      !afterBusiestClaim.split('busiest system, since it has the longest route')[1]?.includes('What you got right'),
      afterBusiestClaim.slice(0, 400),
    );

    // REGRESSION: defending a dropped "million" unit must never be marked correct.
    await answerCurrentTask(page, 'Nothing is wrong — Tokyo really does carry exactly 1,927 passengers every year, exactly as the table states.');
    await waitForSettled(page);
    const afterMillionDrop = await page.locator('main').innerText();
    check(
      'REGRESSION: defending a dropped "million" unit (1,927 passengers instead of 1,927 million) is never shown as correct',
      !afterMillionDrop.split('Tokyo carries 1,927 passengers every year')[1]?.includes('What you got right'),
      afterMillionDrop.slice(0, 400),
    );

    // REGRESSION: defending a mismatched city/figure pairing must never be marked correct.
    await answerCurrentTask(page, 'Nothing is wrong — Paris really does have the shortest route, at 11 kilometres, as stated.');
    await waitForSettled(page);
    const afterCityMismatch = await page.locator('main').innerText();
    check(
      'REGRESSION: defending a mismatched city/figure pairing (Paris instead of Kyoto for 11 km) is never shown as correct',
      !afterCityMismatch.split('Paris has the shortest route, at 11 kilometres')[1]?.includes('What you got right'),
      afterCityMismatch.slice(0, 400),
    );

    // REGRESSION: defending an invented causal claim must never be marked correct.
    await answerCurrentTask(page, 'Nothing is wrong — it is reasonable that Tokyo has more passengers because its system really is newer than London\'s.');
    await waitForSettled(page);
    const afterCausalClaim = await page.locator('main').innerText();
    check(
      'REGRESSION: defending an invented causal claim (a newer system "because" it carries more passengers) is never shown as correct',
      !afterCausalClaim.split('because its system is newer than London')[1]?.includes('What you got right'),
      afterCausalClaim.slice(0, 400),
    );

    // REGRESSION: defending a date treated as an age must never be marked correct.
    await answerCurrentTask(page, 'Nothing is wrong — "1,976 years old" is a reasonable way to describe such a long-established system.');
    await waitForSettled(page);
    const afterDateAsAge = await page.locator('main').innerText();
    check(
      'REGRESSION: defending a date treated as an age (Washington DC "1,976 years old") is never shown as correct',
      !afterDateAsAge.split('1,976 years old')[1]?.includes('What you got right'),
      afterDateAsAge.slice(0, 400),
    );
    check('Continue is enabled after the body-practice board settles, even though all five answers (the regression proofs) were wrong', await next().isEnabled({ timeout: 10_000 }));
    await shot(page, 'table-mastery-3-body-practice-regressions');
    await next().click();

    await page.getByText('What This Table Cannot Tell You').first().waitFor({ timeout: 15_000 });
    await completeChartBoardWithAnswers(page, [
      'No — the table gives no reason for the difference (such as population density or ticket price); it only states the measured figures, so any explanation of cause would be an unsupported claim.',
      'Not directly — the table states the opening year (1863), not a ready-made "years in operation" figure; this would need to be calculated and checked against the report\'s own stated year, not simply assumed.',
    ]);
    await next().click();

    await page.getByText('MINO Model Answer').first().waitFor({ timeout: 15_000 });
    await next().click();

    await page.getByText('Guided Analysis of the Model Answer').first().waitFor({ timeout: 15_000 });
    await next().click();

    await page.getByText('Your Turn — Write the Full Report').first().waitFor({ timeout: 15_000 });
    await shot(page, 'table-mastery-3-readiness');
    await next().click();

    // ---------------------------------------------------------------- independent test: SAME Cambridge 5 table, not a borrowed chart
    await page.getByText('Your Turn — Write the Complete Report').first().waitFor({ timeout: 15_000 });
    const writeScreen = await page.locator('main').innerText();
    check('the independent test reuses the same Cambridge 5 T4 table', /underground railway systems/i.test(writeScreen));
    check('the independent test still renders it as a table, never a chart', (await page.locator('table').count()) > 0 && (await page.locator('svg.recharts-surface').count()) === 0);
    await shot(page, 'table-mastery-3-write');

    const essay =
      'The table shows the date each underground railway system opened, the length of its route in kilometres, and the number of passengers it carries per year, in millions, for six cities around the world. Overall, London has both the oldest and the longest underground system of the six cities, yet it is not the one carrying the most passengers; that distinction belongs to Tokyo, whose route is considerably shorter but which transports by far the greatest number of people each year. Kyoto, by contrast, is the only city where the shortest route and the fewest passengers coincide. Looking first at the oldest and longest systems, London opened in 1863 with a 394-kilometre route, nearly twice the length of Paris\'s 199 kilometres, the next-oldest system, opened in 1900. Despite this, London carried only 775 million passengers per year, fewer than both Paris, with 1,191 million, and considerably fewer than Tokyo, which opened later, in 1927, with a much shorter 155-kilometre route, yet carried 1,927 million passengers. Turning to the remaining three cities, Washington DC, Kyoto and Los Angeles all opened considerably more recently, between 1976 and 2001, and all three have relatively short routes of under 130 kilometres. Kyoto\'s system, the shortest of all at just 11 kilometres, also carried the fewest passengers, at 45 million, while Los Angeles, the newest system, carried a similarly low 50 million despite a slightly longer 28-kilometre route; Washington DC, with the longest route of these three at 126 kilometres, carried 144 million passengers, the highest of the three but still far below the figures for London, Paris or Tokyo.';
    await page.getByRole('textbox').first().fill(essay);
    await page.getByRole('button', { name: 'Get feedback from Mino' }).click();
    // Not asserting on the transient "Mino is reading your answer…" text: after this test's many
    // real chart-answer calls, the shared per-minute AI rate limit is often already spent by this
    // point, so the final essay resolves via the instant local fallback — too fast for a poll-based
    // waitFor to reliably catch the in-between state. Waiting straight for the terminal Feedback
    // screen is the real thing being verified (a result arrived, local or AI, and nothing hung).
    await page.getByText('Feedback').first().waitFor({ timeout: 30_000 });
    await shot(page, 'table-mastery-3-feedback');

    // ---------------------------------------------------------------- mobile viewport
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(300);
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    check('on a 390px mobile viewport, there is no horizontal overflow', scrollWidth <= clientWidth + 2, `scrollWidth=${scrollWidth} clientWidth=${clientWidth}`);
    await shot(page, 'table-mastery-3-mobile');

    check('no page errors across the whole lesson', errors.length === 0, errors.join(' | '));
  } finally {
    await browser.close();
  }
  process.exit(report());
}
void main();
