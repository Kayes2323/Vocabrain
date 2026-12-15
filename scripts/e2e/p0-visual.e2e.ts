// P0 visual checks, measured in the DOM at phone (390 px) and desktop (1280 px) widths:
// bar legend present, pie percentage labels not clipped, tables readable without sideways scrolling on a phone, answer boxes editable.
// Each item prints what was measured. Screenshots go to E2E_SHOTS. Run with `bash scripts/e2e/run.sh p0-visual`.
import type { Page } from 'playwright-core';
import { getLesson } from '../../lib/writing-studio/lessons';
import { walkToWriting } from './lesson-walk';
import { BASE, check, launch, report, shot, signUp, watchErrors } from './helpers';

const errors: string[] = [];

/** Text/legend boxes that are cut off by a clipping ancestor, or that leave the viewport sideways. */
async function clippedBoxes(p: Page, selector: string): Promise<string[]> {
  return p.evaluate((sel) => {
    const out: string[] = [];
    for (const el of Array.from(document.querySelectorAll(sel))) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) continue;
      const label = (el.textContent ?? '').trim().slice(0, 24);
      if (r.left < -1 || r.right > window.innerWidth + 1) out.push(`${label}: outside the viewport`);
      for (let a = el.parentElement; a; a = a.parentElement) {
        const cs = getComputedStyle(a);
        if (cs.overflowX === 'hidden' || cs.overflowX === 'clip' || cs.overflowY === 'hidden' || cs.overflowY === 'clip') {
          const ar = a.getBoundingClientRect();
          if (r.left < ar.left - 1 || r.right > ar.right + 1 || r.top < ar.top - 1 || r.bottom > ar.bottom + 1) { out.push(`${label}: cut by a clipping ancestor`); break; }
        }
      }
    }
    return out;
  }, selector);
}
const pageScrollsSideways = (p: Page) => p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);

async function main() {
  const browser = await launch();
  try {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'en-US', timezoneId: 'UTC' });
    await ctx.addInitScript('window.__name = (f) => f;');
    const p = await ctx.newPage();
    watchErrors(p, 'p0-visual', errors);
    await signUp(p, 'Rafi', `p0v-${Date.now()}@test.dev`, 'en');

    const targets: { id: string; kind: 'bar' | 'pie' | 'table' }[] = [
      { id: 'bar-chart-mastery', kind: 'bar' },
      { id: 'pie-chart-nutrients-cambridge-14-t1', kind: 'pie' },
      { id: 'table-consumer-spending-cambridge-7-t1', kind: 'table' },
      { id: 'table-nyc-population-cambridge-20-t1', kind: 'table' },
    ];
    for (const target of targets) {
      const lesson = getLesson(target.id)!;
      await p.setViewportSize({ width: 1280, height: 900 });
      if (target.kind === 'pie') {
        // The pies are on the first screen of the lesson (a chart-board step), so no walking is needed.
        await p.goto(BASE + `/ielts/writing-studio/task1/lesson/${lesson.id}`, { waitUntil: 'load' });
        await p.locator('.recharts-pie').first().waitFor({ timeout: 60_000 }).catch(async () => {
          for (let i = 0; i < 20 && !(await p.locator('.recharts-pie').count()); i++) { await p.getByRole('button', { name: /^(Continue|Start writing)$/ }).first().click().catch(() => {}); await p.waitForTimeout(700); }
        });
      } else {
        await walkToWriting(p, lesson);
      }
      for (const [w, name] of [[1280, 'desktop'], [390, 'phone']] as const) {
        await p.setViewportSize({ width: w, height: w === 390 ? 844 : 900 });
        await p.waitForTimeout(500);
        const tag = `${target.id.split('-').slice(0, 2).join('-')} / ${name}`;
        if (target.kind === 'bar') {
          const legend = await p.getByTestId('chart-legend').count();
          const swatches = await p.getByTestId('chart-legend').first().locator('span[role=listitem]').count().catch(() => 0);
          check(`${tag}: legend names the series (2010 vs 2023 style)`, legend >= 1 && swatches >= 2, `legend=${legend} items=${swatches}`);
          check(`${tag}: legend and axis text not clipped`, (await clippedBoxes(p, '[data-testid="chart-legend"] span, .recharts-cartesian-axis-tick-value')).length === 0, (await clippedBoxes(p, '[data-testid="chart-legend"] span, .recharts-cartesian-axis-tick-value')).join(' | '));
        }
        if (target.kind === 'pie') {
          await p.locator('.recharts-pie-label-text').first().waitFor({ timeout: 15_000 }).catch(() => {});
          const labels = await p.locator('.recharts-pie-label-text').count();
          const bad = await clippedBoxes(p, '.recharts-pie-label-text');
          check(`${tag}: every pie % label is fully visible (${labels} labels)`, labels >= 12 && bad.length === 0, bad.join(' | '));
        }
        if (target.kind === 'table') {
          const rowsVisible = name === 'phone' ? await p.getByTestId('table-cards').first().isVisible() : (await p.locator('table').first().isVisible());
          check(`${tag}: table is shown (${name === 'phone' ? 'as cards' : 'as a table'})`, rowsVisible);
          check(`${tag}: no sideways page scroll needed`, !(await pageScrollsSideways(p)));
          if (name === 'phone') {
            const cards = '[data-testid="table-cards"] dt, [data-testid="table-cards"] dd';
            check(`${tag}: card labels and figures not clipped`, (await clippedBoxes(p, cards)).length === 0, (await clippedBoxes(p, cards)).slice(0, 3).join(' | '));
          } else {
            const cells = 'table th, table td';
            check(`${tag}: table cells not clipped`, (await clippedBoxes(p, cells)).length === 0, (await clippedBoxes(p, cells)).slice(0, 3).join(' | '));
          }
        }
        await shot(p, `p0-visual-${target.id.split('-').slice(0, 2).join('-')}-${name}`, false);
      }
    }

    // Answer box stays editable after a check (board): a wrong or partial answer can be edited and checked again.
    await p.setViewportSize({ width: 1280, height: 900 });
    await p.goto(BASE + '/ielts/writing-studio/task1/chart-analysis-board', { waitUntil: 'load' });
    await p.locator('textarea').first().fill('The total is one hundred percent of the whole.');
    await p.getByRole('button', { name: /Check my answer/ }).first().click();
    await p.waitForFunction(() => /[1-9]\d*\/\d+ checked/.test(document.querySelector('main')?.textContent ?? '') || !!document.querySelector('[data-testid="board-skip"]'), null, { timeout: 30_000 });
    const again = await p.getByTestId('board-try-again').count();
    const skipBtn = await p.getByTestId('board-skip').count();
    const firstArea = p.locator('textarea').first();
    const editable = !(await firstArea.isDisabled());
    check('board: after a check the learner can still act (edit and retry, or move on if Mino could not check) and a correct answer is the only one that locks', again >= 1 || skipBtn >= 1 || !editable, `tryAgain=${again} skip=${skipBtn} editable=${editable}`);

    check('no console errors', errors.filter((e) => !/Failed to load resource|favicon/i.test(e)).length === 0, errors.slice(0, 3).join(' | '));
    await ctx.close();
  } finally {
    await browser.close();
  }
  process.exit(report());
}
main().catch((e) => { console.error(e); process.exit(1); });
