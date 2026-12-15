// P0 evaluator matrix for the Writing Studio exams: guest and signed-in x Task 1 and Task 2 x empty / below-minimum / normal / AI-unavailable.
// Every cell records what the learner SEES, whether Mino was asked, and what progress reads back after a reload.
// Run with `bash scripts/e2e/run.sh p0-evaluator-matrix`. The AI route is stubbed in the browser, so this tests how the app behaves,
// not how good Mino's feedback is.
import type { Page } from 'playwright-core';
import { BASE, check, getDoc, launch, report, shot, signUp, uidOf, watchErrors } from './helpers';

const errors: string[] = [];
const WS = '/ielts/writing-studio';
const essay = (words: number) => Array.from({ length: words }, (_, i) => `The chart shows figure${i} and a clear trend.`.split(' ').slice(0, 1 + (i % 3)).join(' ')).join(' ').split(' ').slice(0, words).join(' ');
const FEEDBACK = {
  ok: true,
  feedback: {
    taskId: 'writing-studio', title: 'Writing Studio', band: 6.5,
    criteria: ['Task Achievement', 'Coherence & Cohesion', 'Lexical Resource', 'Grammatical Range & Accuracy'].map((criterion) => ({ criterion, band: 6.5, comment: `Comment on ${criterion}.` })),
    strengths: ['A clear overview.'], mistakes: [], actions: ['Compare the two highest figures.'], vocabulary: [], betterSentences: [],
  },
};

type Mode = 'ok' | 'down';
async function stubAi(p: Page, mode: () => Mode, hits: { n: number; texts: string[] }) {
  await p.route('**/api/mino/writing-studio-feedback', async (r) => {
    hits.n++;
    try { hits.texts.push(JSON.parse(r.request().postData() ?? '{}').text ?? ''); } catch { /* ignore */ }
    if (mode() === 'down') return r.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ ok: false, error: 'unavailable' }) });
    return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(FEEDBACK) });
  });
}

async function startExam(p: Page, mode: 'task1' | 'task2') {
  await p.goto(BASE + `${WS}/exam/${mode}`, { waitUntil: 'load' });
  await p.getByRole('button', { name: /Start exam/ }).click();
  await p.getByRole('timer').waitFor({ timeout: 60_000 });
}
async function examsTaken(p: Page, mode: 'task1' | 'task2') {
  await p.goto(BASE + `${WS}/${mode}`, { waitUntil: 'load' });
  await p.getByTestId('ws-sum-exams').waitFor({ timeout: 60_000 });
  await p.waitForTimeout(800);
  return Number(await p.getByTestId('ws-sum-exams').innerText());
}
const submit = (p: Page) => p.getByRole('button', { name: 'Submit', exact: true }).click();

async function runCells(p: Page, who: 'guest' | 'signed-in', mode: 'task1' | 'task2', minWords: number, hits: { n: number; texts: string[] }, state: { ai: Mode }) {
  const tag = `${who} ${mode}`;
  let base = await examsTaken(p, mode);

  // 1. empty
  await startExam(p, mode);
  const before = hits.n;
  await submit(p);
  check(`${tag} / empty: refused with a plain message`, await p.getByText(/not written anything yet/i).isVisible());
  await p.getByRole('button', { name: 'Keep writing' }).click();
  await p.fill('#exam-answer', '   \n  ');
  await submit(p);
  check(`${tag} / whitespace only: refused too`, await p.getByText(/not written anything yet/i).isVisible());
  check(`${tag} / empty: Mino was never asked and no band shown`, hits.n === before && (await p.getByTestId('feedback-band').count()) === 0);
  await p.getByRole('button', { name: 'Leave' }).click();
  await p.getByRole('button', { name: 'Leave exam' }).click();
  check(`${tag} / empty: nothing was recorded (exams taken still ${base})`, (await examsTaken(p, mode)) === base);

  // 2. below minimum
  await startExam(p, mode);
  await p.fill('#exam-answer', 'The chart shows spending.');
  await submit(p);
  const warn = await p.getByTestId('short-warning').innerText();
  check(`${tag} / below minimum: asks first and names the count`, new RegExp(`4 of ${minWords} words`).test(warn), warn);
  const hitsShort = hits.n;
  await p.getByRole('button', { name: 'Submit anyway' }).click();
  await p.getByTestId('feedback-band').waitFor({ timeout: 60_000 });
  check(`${tag} / below minimum: no band and Mino not asked`, (await p.getByTestId('feedback-band').first().innerText()) === 'Not assessed' && hits.n === hitsShort);
  base = await examsTaken(p, mode); // the confirmed short attempt is a real, ungraded-by-length attempt
  void base;

  // 3. normal essay
  const taken = await examsTaken(p, mode);
  await startExam(p, mode);
  await p.fill('#exam-answer', essay(minWords + 10));
  await submit(p);
  await p.getByTestId('feedback-band').first().waitFor({ timeout: 90_000 });
  const bandText = await p.getByTestId('feedback-band').first().innerText();
  if (who === 'signed-in') {
    check(`${tag} / normal: Mino's band is shown (indicative)`, bandText === '6.5', bandText);
    check(`${tag} / normal: counted as an exam taken after reload`, (await examsTaken(p, mode)) === taken + 1);
  } else {
    check(`${tag} / normal: guest gets no band`, bandText === 'Not assessed', bandText);
    check(`${tag} / normal: guest sees why (signed out) and no retry button`, (await p.getByTestId('feedback-unavailable').first().getAttribute('data-reason')) === 'unauthenticated' && (await p.getByTestId('retry-assessment').count()) === 0);
    check(`${tag} / normal: not counted as an exam taken`, (await examsTaken(p, mode)) === taken);
  }
  await shot(p, `p0-${who}-${mode}-normal`, false);

  if (who !== 'signed-in') return;

  // 4. Mino unavailable, then retry
  state.ai = 'down';
  const takenA = await examsTaken(p, mode);
  const typed = essay(minWords + 20);
  await startExam(p, mode);
  await p.fill('#exam-answer', typed);
  await submit(p);
  await p.getByTestId('feedback-unavailable').first().waitFor({ timeout: 90_000 });
  check(`${tag} / unavailable: says so, shows no band`, (await p.getByTestId('feedback-unavailable').first().getAttribute('data-reason')) === 'unavailable' && (await p.getByTestId('feedback-band').first().innerText()) === 'Not assessed');
  check(`${tag} / unavailable: offers to ask again and to finish without a grade`, (await p.getByTestId('retry-assessment').count()) === 1 && (await p.getByTestId('finish-ungraded').count()) === 1);
  state.ai = 'ok';
  const hitsBefore = hits.n;
  await p.getByTestId('retry-assessment').click();
  await p.getByTestId('feedback-band').first().waitFor({ timeout: 60_000 });
  await p.waitForFunction(() => document.querySelector('[data-testid="feedback-band"]')?.textContent === '6.5', null, { timeout: 60_000 });
  check(`${tag} / retry: the SAME answer is sent again and now graded`, hits.n === hitsBefore + 1 && hits.texts[hits.texts.length - 1] === typed);
  check(`${tag} / retry: exactly one exam counted (not two)`, (await examsTaken(p, mode)) === takenA + 1);

  // 5. unavailable, finish without a grade
  state.ai = 'down';
  const takenB = await examsTaken(p, mode);
  const ungradedIn = async () => (await getDoc(`users/${await uidOf(p)}`)).app.writingStudio.exams.filter((e: { graded?: boolean }) => e.graded === false).length;
  const ungradedBefore = await ungradedIn();
  await startExam(p, mode);
  await p.fill('#exam-answer', typed);
  await submit(p);
  await p.getByTestId('finish-ungraded').waitFor({ timeout: 90_000 });
  check(`${tag} / unavailable: nothing recorded until the learner decides`, (await ungradedIn()) === ungradedBefore);
  await p.getByTestId('finish-ungraded').click();
  await p.waitForTimeout(1500);
  const exams = (await getDoc(`users/${await uidOf(p)}`)).app.writingStudio.exams;
  check(`${tag} / finish without a grade: kept in history as ungraded`, exams[exams.length - 1]?.graded === false && exams[exams.length - 1]?.overallBand === null, JSON.stringify(exams[exams.length - 1]));
  check(`${tag} / finish without a grade: not counted as an exam taken`, (await examsTaken(p, mode)) === takenB);
  state.ai = 'ok';
}

async function main() {
  const browser = await launch();
  try {
    // ---------------- signed in
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'en-US', timezoneId: 'UTC' });
      await ctx.addInitScript('window.__name = (f) => f;');
      const p = await ctx.newPage();
      watchErrors(p, 'p0-signed-in', errors);
      const hits = { n: 0, texts: [] as string[] };
      const state = { ai: 'ok' as Mode };
      await stubAi(p, () => state.ai, hits);
      await signUp(p, 'Rafi', `p0-${Date.now()}@test.dev`, 'en');
      await runCells(p, 'signed-in', 'task1', 150, hits, state);
      await runCells(p, 'signed-in', 'task2', 250, hits, state);
      await ctx.close();
    }
    // ---------------- guest
    {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'en-US', timezoneId: 'UTC' });
      await ctx.addInitScript('window.__name = (f) => f;');
      const p = await ctx.newPage();
      watchErrors(p, 'p0-guest', errors);
      const hits = { n: 0, texts: [] as string[] };
      await stubAi(p, () => 'ok', hits);
      await p.goto(BASE + '/', { waitUntil: 'load' });
      await p.getByRole('button', { name: /Look around first/ }).click();
      await p.getByTestId('mino-card').waitFor({ timeout: 60_000 }).catch(() => {});
      await runCells(p, 'guest', 'task1', 150, hits, { ai: 'ok' });
      await runCells(p, 'guest', 'task2', 250, hits, { ai: 'ok' });
      check('guest: Mino was never asked (guests are not graded)', hits.n === 0, String(hits.n));
      await ctx.close();
    }
    check('no console errors', errors.filter((e) => !/Failed to load resource|favicon|503/i.test(e)).length === 0, errors.slice(0, 3).join(' | '));
  } finally {
    await browser.close();
  }
  process.exit(report());
}
main().catch((e) => { console.error(e); process.exit(1); });
