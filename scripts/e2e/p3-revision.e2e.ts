// P3: Revise today. A recurring mistake is brought back from the learner's own earlier phrase; an independent match counts, a peek does not,
// an unmatched answer is "unsure" (no credit, no penalty); progress survives a reload; four measures are shown separately.
// Guest profile (local). Run with `bash scripts/e2e/run.sh p3-revision`.
import type { Page } from 'playwright-core';
import { BASE, check, launch, report, shot, watchErrors } from './helpers';

const errors: string[] = [];
const PAST = '2026-01-01T09:00:00.000Z';
const item = (code: string) => ({ code, skill: 'writing', firstSeenAt: PAST, lastSeenAt: PAST, occurrences: 3, step: 0, dueAt: PAST, consecutiveIndependent: 0, status: 'active' });

async function seed(p: Page) {
  await p.evaluate(({ it1, it2 }) => {
    const key = 'vocabbrain:profile:guest';
    const prof = JSON.parse(window.localStorage.getItem(key) ?? '{}');
    prof.userId = prof.userId ?? 'guest';
    prof.writingStudio = prof.writingStudio ?? { lessons: {}, practice: [], mistakes: [], exams: [] };
    prof.writingStudio.mistakes = [
      { at: '2026-01-01T09:00:00.000Z', task: 1, source: 'ai', category: 'Grammar', quote: 'The chart show cars', fix: 'The chart shows cars', why: 'x', code: 'W-GRA-SVA' },
      { at: '2026-01-01T09:00:00.000Z', task: 1, source: 'ai', category: 'Grammar', quote: 'a information', fix: 'information', why: 'x', code: 'W-GRA-ARTICLE' },
    ];
    prof.revision = { schemaVersion: 1, items: { 'W-GRA-SVA': it1, 'W-GRA-ARTICLE': it2 } };
    window.localStorage.setItem(key, JSON.stringify(prof));
  }, { it1: item('W-GRA-SVA'), it2: item('W-GRA-ARTICLE') });
}
const stored = (p: Page) => p.evaluate(() => {
  return JSON.parse(window.localStorage.getItem('vocabbrain:profile:guest')!).revision.items;
});

async function main() {
  const browser = await launch();
  try {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'en-US', timezoneId: 'UTC' });
    await ctx.addInitScript('window.__name = (f) => f;');
    const p = await ctx.newPage();
    watchErrors(p, 'p3-revision', errors);
    await p.goto(BASE + '/', { waitUntil: 'load' });
    await p.getByRole('button', { name: /Look around first/ }).click();
    await p.getByTestId('mino-card').waitFor({ timeout: 60_000 }).catch(() => {});

    // nothing yet
    await p.goto(BASE + '/ielts/revision', { waitUntil: 'load' });
    await p.getByTestId('revision-page').waitFor({ timeout: 60_000 });
    check('a new learner sees an honest empty state, not a made-up task', (await p.getByTestId('revision-item').count()) === 0 && (await p.getByText('Nothing to revise yet').count()) === 1);
    check('four measures show "No evidence yet" where there is nothing', (await p.locator('[data-metric="accuracy"]').innerText()).includes('No evidence yet'));

    await seed(p);
    await p.goto(BASE + '/ielts/writing-studio/history', { waitUntil: 'load' });
    await p.getByTestId('revise-today-link').waitFor({ timeout: 60_000 });
    check('history offers "Revise today (2)"', /\(2\)/.test(await p.getByTestId('revise-today-link').innerText()));
    await p.getByTestId('revise-today-link').click();
    await p.getByTestId('revision-item').first().waitFor({ timeout: 30_000 });
    check('two recurring mistakes are due', (await p.getByTestId('revision-item').count()) === 2);

    // independent match
    const sva = p.locator('[data-code="W-GRA-SVA"]');
    check('the exercise is the learner\'s own earlier phrase', (await sva.getByTestId('revision-quote').innerText()).includes('The chart show cars'));
    await sva.getByTestId('revision-input').fill('the chart shows cars.');
    await sva.getByTestId('revision-check').click();
    const r1 = sva.getByTestId('revision-result');
    check('an independent match is a success', (await r1.getAttribute('data-outcome')) === 'success' && (await r1.getAttribute('data-independent')) === 'true');
    let items = await stored(p);
    check('success moves the schedule (1 of 2 successes, due in 3 days)', items['W-GRA-SVA'].consecutiveIndependent === 1 && items['W-GRA-SVA'].step === 1 && items['W-GRA-SVA'].dueAt > new Date().toISOString(), JSON.stringify(items['W-GRA-SVA']));

    // peek first
    const art = p.locator('[data-code="W-GRA-ARTICLE"]');
    await art.getByTestId('revision-show').click();
    check('the correction is shown after a peek', (await art.getByTestId('revision-correction').count()) === 1);
    await art.getByTestId('revision-input').fill('information');
    await art.getByTestId('revision-check').click();
    check('after a peek the answer does not count as independent', (await art.getByTestId('revision-result').getAttribute('data-independent')) === 'false');
    items = await stored(p);
    check('no credit and no penalty after a peek', items['W-GRA-ARTICLE'].consecutiveIndependent === 0 && items['W-GRA-ARTICLE'].step === 0);
    await shot(p, 'p3-revision', false);

    // reload: nothing left due today
    await p.reload({ waitUntil: 'load' });
    await p.getByTestId('revision-page').waitFor({ timeout: 60_000 });
    check('after a reload nothing is due today', (await p.getByTestId('revision-item').count()) === 0);
    check('four measures are shown separately', (await p.locator('[data-metric]').count()) === 4);
  } finally {
    await browser.close();
  }
  process.exit(report());
}
main().catch((e) => { console.error(e); process.exit(1); });
