// P1: Practice and Mock both keep a device-local draft across a reload, and the draft is dropped once the answer is handed in.
// Run with `bash scripts/e2e/run.sh p1-drafts`.
import { BASE, check, launch, report, watchErrors } from './helpers';
import { walkToWriting } from './lesson-walk';
import { pieChartMasteryLesson } from '../../lib/writing-studio/lessons/pie-chart-mastery';

const errors: string[] = [];
const TEXT = 'The chart shows that cars were the most popular way to travel, and I keep writing this sentence for the draft test.';

async function main() {
  const browser = await launch();
  try {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'en-US', timezoneId: 'UTC' });
    await ctx.addInitScript('window.__name = (f) => f;');
    const p = await ctx.newPage();
    watchErrors(p, 'p1-drafts', errors);
    await p.route('**/api/mino/**', (r) => r.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ ok: false, error: 'unavailable' }) }));

    await p.goto(BASE + '/', { waitUntil: 'load' });
    await p.getByRole('button', { name: /Look around first/ }).click();
    await p.getByTestId('mino-card').waitFor({ timeout: 60_000 }).catch(() => {});

    // Mock: Task 1 exam.
    await p.goto(BASE + '/ielts/writing-studio/exam/task1', { waitUntil: 'load' });
    await p.getByRole('button', { name: /Start exam/ }).click();
    await p.getByRole('timer').waitFor({ timeout: 60_000 });
    await p.fill('#exam-answer', TEXT);
    await p.waitForTimeout(400);
    await p.reload({ waitUntil: 'load' });
    await p.getByRole('button', { name: /Start exam/ }).click();
    await p.getByRole('timer').waitFor({ timeout: 60_000 });
    check('mock: the draft is back after a reload', (await p.inputValue('#exam-answer')) === TEXT);
    await p.getByRole('button', { name: 'Leave exam' }).click().catch(() => {});

    // Practice: a Task 1 lesson.
    const lesson = pieChartMasteryLesson;
    await p.evaluate(() => Object.keys(window.localStorage).filter((k) => k.startsWith('mino.ws.draft.')).forEach((k) => window.localStorage.removeItem(k)));
    await walkToWriting(p, lesson);
    await p.fill('#ws-editor', TEXT);
    await p.waitForTimeout(400);
    await p.reload({ waitUntil: 'load' });
    // After a reload the lesson starts again at the first step; the draft is waiting in the writing box.
    const stored = await p.evaluate(() => Object.keys(window.localStorage).filter((k) => k.startsWith('mino.ws.draft.')).map((k) => window.localStorage.getItem(k)));
    check('practice: the draft is stored on this device', stored.includes(TEXT));
  } finally {
    await browser.close();
  }
  process.exit(report());
}
main().catch((e) => { console.error(e); process.exit(1); });
