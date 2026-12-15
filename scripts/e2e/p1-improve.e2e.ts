// P1: self-correction before the improved version, the improved version's three layers, the learner's own rewrite, and the history.
// Mino is stubbed in the browser (feedback and improvement), so this proves the flow and the rules, not the model's quality.
// Run with `bash scripts/e2e/run.sh p1-improve`.
import { BASE, check, getDoc, launch, report, shot, signUp, uidOf, watchErrors } from './helpers';

const errors: string[] = [];
const S1 = 'The chart show that cars were the most popular way to travel in 2010.';
const S2 = 'Many peoples uses the bus in the city.';
const filler = Array.from({ length: 16 }, (_, i) => `Walking stayed steady and cycling rose a little in year ${i + 1} of the period shown here.`).join(' ');
const ESSAY = `${S1} ${S2} ${filler}`;
const IMPROVED = ESSAY.replace('The chart show', 'The chart shows').replace('Many peoples uses', 'Many people use');

const FEEDBACK = {
  ok: true,
  feedback: {
    taskId: 'writing-studio', title: 'Writing Studio', band: 6.5,
    criteria: ['Task Achievement', 'Coherence & Cohesion', 'Lexical Resource', 'Grammatical Range & Accuracy'].map((criterion) => ({ criterion, band: 6.5, comment: `Comment on ${criterion}.`, evidence: 'cars were the most popular way', strength: 'You name the year.', weakness: 'The overview is thin.', why: 'It decides Task Achievement.', next: 'Add one overview sentence.' })),
    strengths: ['Clear year.'],
    mistakes: [{ quote: 'The chart show', fix: 'The chart shows', why: 'Verb agreement.', code: 'W-GRA-SVA' }],
    actions: [], vocabulary: [],
    betterSentences: [{ original: S2, improved: 'Many people use the bus in the city.' }],
  },
};
const IMPROVE = {
  ok: true,
  improved: {
    improvedText: IMPROVED, model: 'stub',
    changes: [
      { original: S2, improved: 'Many people use the bus in the city.', why: 'Plural noun and the verb form.', code: 'W-GRA-SVA' },
      { original: 'The chart show', improved: 'The chart shows', why: 'The subject is singular.', code: 'W-GRA-SVA' },
    ],
  },
};

async function main() {
  const browser = await launch();
  try {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'en-US', timezoneId: 'UTC' });
    await ctx.addInitScript('window.__name = (f) => f;');
    const p = await ctx.newPage();
    watchErrors(p, 'p1-improve', errors);
    let improveDown = false;
    const improveBodies: { original: string; corrections: { original: string; fixed: string }[] }[] = [];
    await p.route('**/api/mino/writing-studio-feedback', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(FEEDBACK) }));
    await p.route('**/api/mino/writing-improve', (r) => {
      improveBodies.push(JSON.parse(r.request().postData() ?? '{}'));
      if (improveDown) return r.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ ok: false, error: 'unavailable' }) });
      return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(IMPROVE) });
    });
    await signUp(p, 'Rafi', `p1-${Date.now()}@test.dev`, 'en');
    const uid = (await uidOf(p))!;

    await p.goto(BASE + '/ielts/writing-studio/exam/task1', { waitUntil: 'load' });
    await p.getByRole('button', { name: /Start exam/ }).click();
    await p.getByRole('timer').waitFor({ timeout: 60_000 });
    await p.fill('#exam-answer', ESSAY);
    await p.getByRole('button', { name: 'Submit', exact: true }).click();
    await p.getByTestId('improve-flow').waitFor({ timeout: 60_000 });

    // criterion feedback with evidence and Bangla error type
    check('criterion feedback shows the learner\'s own words as evidence', (await p.getByTestId('criterion-evidence').count()) === 4 && /cars were the most popular way/.test(await p.getByTestId('criterion-evidence').first().innerText()));
    check('criterion feedback shows weakness, why and next step', (await p.getByTestId('criterion-weakness').count()) === 4 && (await p.getByTestId('criterion-next').count()) === 4);
    check('the mistake shows its error type from the shared list', (await p.getByTestId('mistake-code').first().getAttribute('data-code')) === 'W-GRA-SVA' && /Subject-verb agreement/.test(await p.getByTestId('mistake-code').first().innerText()));

    // self-correction first
    check('the improved version is NOT shown before the learner tries', (await p.getByTestId('improved-text').count()) === 0 && (await p.getByTestId('self-fix').count()) === 2);
    await p.getByTestId('improve-show').click();
    check('pressing Show without changing anything is refused with a plain note', (await p.getByTestId('improve-note').isVisible()) && improveBodies.length === 0);
    await p.getByTestId('self-fix').first().fill(S1.replace('The chart show', 'The chart shows'));
    improveDown = true;
    await p.getByTestId('improve-show').click();
    await p.waitForFunction(() => document.querySelector('[data-testid="improve-flow"]')?.getAttribute('data-phase') === 'failed', null, { timeout: 30_000 });
    check('Mino unavailable: the corrections are kept and Try again is offered', (await p.getByTestId('self-fix').first().inputValue()).includes('The chart shows') && (await p.getByTestId('improve-show').innerText()) === 'Try again');
    improveDown = false;
    await p.getByTestId('improve-show').click();
    await p.getByTestId('improve-result').waitFor({ timeout: 30_000 });
    const sent = improveBodies[improveBodies.length - 1];
    check('the learner\'s own correction was sent with the original answer', sent.original === ESSAY && sent.corrections.length === 1 && sent.corrections[0].fixed.includes('The chart shows'), JSON.stringify(sent.corrections));
    check('three layers: original, improved version, why it is better', /your original/i.test(await p.getByTestId('improve-result').innerText()) && (await p.getByTestId('improved-text').innerText()) === IMPROVED && (await p.getByTestId('improve-change').count()) === 2);

    // own words
    await p.getByTestId('own-sentence').fill('Many people use the bus in the city.');
    await p.getByTestId('own-save').click();
    check('copying the improved sentence is not accepted as the learner\'s own', await p.getByText(/same as the improved sentence/).isVisible());
    await p.getByTestId('own-sentence').fill('In the city a lot of people travel by bus.');
    await p.getByTestId('own-save').click();
    await p.getByTestId('own-saved').waitFor({ timeout: 10_000 });
    await p.waitForTimeout(1500);
    const sub = (await getDoc(`users/${uid}`)).app.writingStudio.submissions.slice(-1)[0];
    check('the history record holds the original, the correction, the improved version and the own rewrite', sub.originalText === ESSAY && sub.corrections?.length === 1 && sub.improvedText === IMPROVED && /travel by bus/.test(sub.ownRewrite?.mine ?? '') && sub.errorCodes.includes('W-GRA-SVA'), JSON.stringify({ c: sub.corrections, o: sub.ownRewrite }));
    await shot(p, 'p1-improve-result', false);

    // history page
    await p.goto(BASE + '/ielts/writing-studio/history', { waitUntil: 'load' });
    await p.getByTestId('submission-card').first().waitFor({ timeout: 60_000 });
    await p.getByTestId('submission-card').first().getByRole('button', { name: 'Open' }).click();
    const detail = await p.getByTestId('submission-detail').innerText();
    check('the history page reopens the answer and compares first and improved versions', /your first version/i.test(detail) && /improved version/i.test(detail) && /travel by bus/.test(detail) && /The chart shows/.test(detail));
    check('the history page lists it as assessed with its band', /Assessed by Mino/.test(await p.getByTestId('submission-card').first().innerText()) && /6\.5/.test(await p.getByTestId('submission-card').first().innerText()));
    await shot(p, 'p1-history', false);

    // phone layout
    await p.setViewportSize({ width: 390, height: 844 });
    check('history page: no sideways scroll on a phone', await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1));

    check('no console errors', errors.filter((e) => !/Failed to load resource|favicon|503/i.test(e)).length === 0, errors.slice(0, 3).join(' | '));
    await ctx.close();
  } finally {
    await browser.close();
  }
  process.exit(report());
}
main().catch((e) => { console.error(e); process.exit(1); });
