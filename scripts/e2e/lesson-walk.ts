// Shared by the P0 specs: walks a Writing Studio lesson to its final writing task.
import type { Page } from 'playwright-core';
import { localize, type Lesson } from '../../lib/writing-studio/types';
import { BASE } from './helpers';

export const walkStats = { skippedTasks: 0 };

export async function walkToWriting(p: Page, lesson: Lesson) {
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
      const total = step.material.tasks.length;
      // Fill what is empty, ask Mino to check, and move past any task Mino could not check (never marked correct), until all are done.
      for (let guard = 0; guard < total * 4 + 4; guard++) {
        const done = /(\d+)\/(\d+) checked/.exec(await p.locator('main').innerText());
        if (done && Number(done[1]) >= Number(done[2])) break;
        const idx = await p.locator('textarea').evaluateAll((els) => els.findIndex((e) => !(e as HTMLTextAreaElement).disabled && (e as HTMLTextAreaElement).value === ''));
        if (idx >= 0) await p.locator('textarea').nth(idx).fill('My answer based on the chart.');
        const check = p.getByRole('button', { name: /Check my answer|আমার উত্তর চেক করো/ }).filter({ hasNot: p.locator('[disabled]') });
        const enabled = await p.locator('button:not([disabled])', { hasText: /Check my answer|আমার উত্তর চেক করো/ }).count();
        if (enabled > 0) await p.locator('button:not([disabled])', { hasText: /Check my answer|আমার উত্তর চেক করো/ }).first().click();
        void check;
        await p.waitForTimeout(450);
        const skip = p.getByTestId('board-skip');
        if (await skip.count()) {
          await skip.first().click();
          walkStats.skippedTasks++;
          await p.waitForTimeout(120);
        }
      }
    }
    await next().click();
    await p.waitForTimeout(150);
  }
  await p.locator('#ws-editor').waitFor({ timeout: 20_000 });
}

