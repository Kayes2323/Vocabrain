// P0 evaluator matrix, lesson surfaces: the final writing task of a Pie lesson and a Tables lesson, signed in and as a guest.
// Cells: nothing/too little typed, Mino unavailable, retry the same answer, continue without a grade, guest (signed out).
// Run with `bash scripts/e2e/run.sh p0-lesson-matrix`. The AI route is stubbed in the browser.
import type { Page } from 'playwright-core';
import { pieChartMasteryLesson } from '../../lib/writing-studio/lessons/pie-chart-mastery';
import { getLesson } from '../../lib/writing-studio/lessons';
import { localize, type Lesson } from '../../lib/writing-studio/types';
import { BASE, check, getDoc, launch, report, shot, signUp, uidOf, watchErrors } from './helpers';

const errors: string[] = [];
const FEEDBACK = {
  ok: true,
  feedback: {
    taskId: 'writing-studio', title: 'Writing Studio', band: 6.5,
    criteria: ['Task Achievement', 'Coherence & Cohesion', 'Lexical Resource', 'Grammatical Range & Accuracy'].map((criterion) => ({ criterion, band: 6.5, comment: `Comment on ${criterion}.` })),
    strengths: ['A clear overview.'], mistakes: [], actions: ['Compare the two highest figures.'], vocabulary: [], betterSentences: [],
  },
};
const essay = (n: number) => Array.from({ length: n }, (_, i) => (i % 9 === 8 ? 'and.' : `word${i}`)).join(' ');

let skippedTasks = 0;
async function walkToWriting(p: Page, lesson: Lesson) {
  await p.goto(BASE + `/ielts/writing-studio/task1/lesson/${lesson.id}`, { waitUntil: 'load' });
  const next = () => p.getByRole('button', { name: /^(Continue|Start writing)$/ });
  await next().waitFor({ timeout: 60_000 });
  for (let walked = 0; walked < lesson.steps.length; walked++) {
    const step = lesson.steps[walked];
    if (step.check) {
      await p.getByRole('button', { name: step.check.options[step.check.correctIndex], exact: true }).click();
      await p.getByText(localize('en', step.check.explain).slice(0, 30), { exact: false }).first().waitFor({ timeout: 10_000 }).catch(() => {});
    }
    if (step.material?.type === 'chart-board') {
      for (let t = 0; t < step.material.tasks.length; t++) {
        // the first enabled textarea that is still empty (a skipped task keeps its own text)
        const idx = await p.locator('textarea').evaluateAll((els) => els.findIndex((e) => !(e as HTMLTextAreaElement).disabled && (e as HTMLTextAreaElement).value === ''));
        await p.locator('textarea').nth(idx).fill('My answer based on the chart.');
        await p.getByRole('button', { name: /Check my answer|আমার উত্তর চেক করো/ }).first().click({ timeout: 15_000 }).catch(async (e) => {
          throw new Error(`step ${step.id} task ${t}: ${(e as Error).message.split('\n')[0]} | ta=${JSON.stringify(await p.locator('textarea').evaluateAll((els) => els.map((x) => [(x as HTMLTextAreaElement).disabled, (x as HTMLTextAreaElement).value.length])))} | btn=${JSON.stringify(await p.getByRole('button').evaluateAll((els) => els.filter((x) => /Check|Edit|Retry|Skip|Checking/i.test(x.textContent ?? '')).map((x) => [x.textContent, (x as HTMLButtonElement).disabled])))}`);
        });
        // Settled (correct/partial/incorrect) or "Mino couldn't check": in the second case the learner skips the task (never marked correct).
        await p.waitForFunction((n) => {
          const m = /(\d+)\/(\d+) checked/.exec(document.querySelector('main')?.textContent ?? '');
          return (m && Number(m[1]) >= n + 1) || !!document.querySelector('[data-testid="board-skip"]');
        }, t, { timeout: 30_000 });
        if (await p.getByTestId('board-skip').count()) {
          await p.getByTestId('board-skip').first().click();
          skippedTasks++;
        }
      }
    }
    await next().click();
    await p.waitForTimeout(150);
  }
  await p.locator('#ws-editor').waitFor({ timeout: 20_000 });
}

async function lessonRecord(p: Page, id: string) {
  await p.waitForTimeout(1500);
  const uid = await uidOf(p);
  return (await getDoc(`users/${uid}`)).app.writingStudio.lessons[id];
}

async function main() {
  const lessons = [pieChartMasteryLesson, getLesson('table-consumer-spending-cambridge-7-t1')!];
  const browser = await launch();
  try {
    // ------------------------------------------------ signed in
    for (const lesson of lessons) {
      const tag = `signed-in ${lesson.id.split('-')[0]}`;
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'en-US', timezoneId: 'UTC' });
      await ctx.addInitScript('window.__name = (f) => f;');
      const p = await ctx.newPage();
      watchErrors(p, tag, errors);
      let down = true;
      const sent: string[] = [];
      await p.route('**/api/mino/writing-studio-feedback', async (r) => {
        try { sent.push(JSON.parse(r.request().postData() ?? '{}').text ?? ''); } catch { /* ignore */ }
        if (down) return r.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ ok: false, error: 'unavailable' }) });
        return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(FEEDBACK) });
      });
      await signUp(p, 'Rafi', `p0l-${Date.now()}-${Math.floor(Math.random() * 1e4)}@test.dev`, 'en');
      await walkToWriting(p, lesson);

      // nothing / too little typed
      const submit = p.getByRole('button', { name: 'Get feedback from Mino' });
      check(`${tag} / empty editor: Get feedback is off`, await submit.isDisabled());
      await p.fill('#ws-editor', '   \n ');
      check(`${tag} / whitespace only: still off`, await submit.isDisabled());
      await p.fill('#ws-editor', 'too few words');
      check(`${tag} / three words: still off, nothing sent`, (await submit.isDisabled()) && sent.length === 0);

      // Mino unavailable
      const typed = essay(160);
      await p.fill('#ws-editor', typed);
      await submit.click();
      await p.getByTestId('feedback-unavailable').waitFor({ timeout: 60_000 });
      check(`${tag} / unavailable: says so, no band`, (await p.getByTestId('feedback-unavailable').getAttribute('data-reason')) === 'unavailable' && (await p.getByTestId('feedback-band').innerText()) === 'Not assessed');
      check(`${tag} / unavailable: offers to ask again`, (await p.getByTestId('retry-assessment').count()) === 1);
      check(`${tag} / unavailable: nothing recorded yet`, (await lessonRecord(p, lesson.id)) === undefined);

      // retry the same answer
      down = false;
      const sentBefore = sent.length;
      await p.getByTestId('retry-assessment').click();
      await p.waitForFunction(() => document.querySelector('[data-testid="feedback-band"]')?.textContent === '6.5', null, { timeout: 60_000 });
      check(`${tag} / retry: the same answer is re-sent and graded`, sent.length === sentBefore + 1 && sent[sent.length - 1] === typed);
      let rec = await lessonRecord(p, lesson.id);
      check(`${tag} / retry: recorded once, graded, band 6.5`, rec?.attempts === 1 && rec?.graded === true && rec?.bestBand === 6.5, JSON.stringify(rec));
      await shot(p, `p0-lesson-${tag.replace(/\s/g, '-')}`, false);

      // second attempt: unavailable again, continue without a grade
      await p.getByRole('button', { name: /Rewrite and try again/ }).first().click();
      await p.locator('#ws-editor').waitFor({ timeout: 15_000 });
      check(`${tag} / the typed answer is still there after Try again`, (await p.inputValue('#ws-editor')) === typed);
      down = true;
      await submit.click();
      await p.getByTestId('feedback-unavailable').waitFor({ timeout: 60_000 });
      await p.getByRole('button', { name: /^Continue/ }).first().click();
      rec = await lessonRecord(p, lesson.id);
      check(`${tag} / continue without a grade: attempt counted, earlier graded result not erased`, rec?.attempts === 2 && rec?.graded === true && rec?.bestBand === 6.5, JSON.stringify(rec));
      await ctx.close();
    }

    // ------------------------------------------------ guest
    {
      const lesson = pieChartMasteryLesson;
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'en-US', timezoneId: 'UTC' });
      await ctx.addInitScript('window.__name = (f) => f;');
      const p = await ctx.newPage();
      watchErrors(p, 'guest', errors);
      let hits = 0;
      await p.route('**/api/mino/writing-studio-feedback', (r) => { hits++; return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(FEEDBACK) }); });
      await p.goto(BASE + '/', { waitUntil: 'load' });
      await p.getByRole('button', { name: /Look around first/ }).click();
      await p.waitForTimeout(2500);
      await walkToWriting(p, lesson);
      await p.fill('#ws-editor', essay(160));
      await p.getByRole('button', { name: /Get feedback from Mino|Mino-র/ }).click();
      await p.getByTestId('feedback-unavailable').waitFor({ timeout: 60_000 });
      check('guest / signed out: no band, told why, no retry button', (await p.getByTestId('feedback-unavailable').getAttribute('data-reason')) === 'unauthenticated' && (await p.getByTestId('feedback-band').innerText()) === 'Not assessed' && (await p.getByTestId('retry-assessment').count()) === 0);
      check('guest / Mino was never asked', hits === 0);
      await p.getByRole('button', { name: /^Continue/ }).first().click();
      await p.getByText('Lesson complete').waitFor({ timeout: 15_000 });
      await p.goto(BASE + '/ielts/writing-studio/task1', { waitUntil: 'load' });
      await p.getByTestId('ws-sum-extra').waitFor({ timeout: 60_000 });
      await p.waitForTimeout(800);
      check('guest / after reload the finished lesson reads back (ungraded work still counts as a finished lesson)', (await p.getByTestId('ws-sum-extra').innerText()) === '1', await p.getByTestId('ws-sum-extra').innerText());
      await ctx.close();
    }
    console.log(`  (board tasks Mino could not check in the mock, skipped by the learner: ${skippedTasks})`);
    check('no console errors', errors.filter((e) => !/Failed to load resource|favicon|503/i.test(e)).length === 0, errors.slice(0, 3).join(' | '));
  } finally {
    await browser.close();
  }
  process.exit(report());
}
main().catch((e) => { console.error(e); process.exit(1); });
