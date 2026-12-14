/** Mixed Chart Mastery Lesson 02 ("Line Graph + Pie Chart"): dataset
 * integrity, lesson structure, Mixed Charts course registration,
 * non-regression of every other Writing Studio chart-type course.
 * Run: npx tsx scripts/test-mixed-chart-mastery-2.ts */
import assert from 'node:assert/strict';
import {
  MINO_MX02_DEVICE_BREAKDOWN_PIE,
  MINO_MX02_INTERNET_USE_LINE,
  MINO_MX02_INTERNET_USE_MIXED,
  MX2_LINE_TASKS,
  MX2_LINK_TASKS,
  MX2_PIE_TASKS,
  MX2_UNDERSTAND_TASKS,
  MX2_WRITING_TASKS,
} from '../lib/writing-studio/mixed-charts';
import { CHART_DATASETS, chartToTable } from '../lib/writing-studio/charts';
import { TASK1_VISUALS } from '../lib/writing-studio/content';
import { getLesson } from '../lib/writing-studio/lessons';
import { mixedChartMasteryLesson2 as lesson } from '../lib/writing-studio/lessons/mixed-chart-mastery-2';
import { chartTypeState } from '../lib/writing-studio/navigation';
import { type MaterialBlock } from '../lib/writing-studio/types';

let passed = 0;
const test = (name: string, fn: () => void) => {
  try {
    fn();
    passed++;
    console.log(`PASS ${name}`);
  } catch (e) {
    console.log(`FAIL ${name}\n  ${(e as Error).message}`);
    process.exitCode = 1;
  }
};

const d = MINO_MX02_INTERNET_USE_MIXED;

// ---------------------------------------------------------------- Part 1: dataset

test('mixed dataset id, kind and exactly two sub-charts (one line, one pie) are present', () => {
  assert.equal(d.id, 'mino-mx02-internet-use-mixed');
  assert.equal(d.kind, 'mixed');
  assert.equal(d.mixedCharts?.length, 2);
  assert.deepEqual(d.mixedCharts?.map((c) => c.dataset.kind), ['line', 'pie']);
});

test('the dataset is never attributed to a specific Cambridge test number (unverifiable from this session)', () => {
  const text = `${d.title} ${d.note ?? ''} ${MINO_MX02_INTERNET_USE_LINE.title} ${MINO_MX02_DEVICE_BREAKDOWN_PIE.title}`;
  assert.ok(!/cambridge\s*\d/i.test(text), `dataset text claims a specific Cambridge test: "${text}"`);
});

test('the line graph has five data points with a faster-then-slower growth period — the "turning point" task depends on this', () => {
  const values = MINO_MX02_INTERNET_USE_LINE.series[0].values;
  assert.equal(values.length, 5);
  const jumps = values.slice(1).map((v, i) => v - values[i]);
  const maxJumpIndex = jumps.indexOf(Math.max(...jumps));
  assert.notEqual(maxJumpIndex, jumps.length - 1, 'growth should not be fastest in the final period, for the "slowed after 2015" teaching point to hold');
});

test('the pie chart sums to 100 (a complete breakdown, not a partial one)', () => {
  const total = MINO_MX02_DEVICE_BREAKDOWN_PIE.series[0].values.reduce((a, b) => a + b, 0);
  assert.equal(total, 100);
});

test('chartToTable flattens both sub-charts into one table, each row tagged with its sub-chart label (never an empty table)', () => {
  const t = chartToTable(d);
  assert.equal(t.caption, d.title);
  assert.deepEqual(t.headers, ['Chart', 'Data']);
  assert.equal(t.rows.length, 5 + 4);
  assert.ok(t.rows.every((r) => r[1].length > 0), 'a flattened row has no data for the AI evaluator');
});

test('the dataset is registered under its own id in CHART_DATASETS', () => {
  assert.equal(CHART_DATASETS['mino-mx02-internet-use-mixed'], d);
});

// ---------------------------------------------------------------- Part 2: task banks

test('every task bank has unique, mx2-prefixed ids and sequential order within its own array', () => {
  const banks = [MX2_UNDERSTAND_TASKS, MX2_LINE_TASKS, MX2_PIE_TASKS, MX2_LINK_TASKS, MX2_WRITING_TASKS];
  const allIds = new Set<string>();
  for (const bank of banks) {
    bank.forEach((t, i) => {
      assert.ok(t.id.startsWith('mx2-'), `task id "${t.id}" missing the mx2- prefix`);
      assert.equal(t.order, i + 1, `task "${t.id}" has order ${t.order}, expected ${i + 1}`);
      assert.ok(!allIds.has(t.id), `duplicate task id "${t.id}"`);
      allIds.add(t.id);
    });
  }
});

test('the turning-point task requires identifying a change in the RATE of growth, not just start/end values — the skill a two-point bar chart cannot test', () => {
  const t = MX2_LINE_TASKS.find((t) => t.id === 'mx2-line-turning-point')!;
  assert.ok(t.evaluationCriteria?.some((c) => /turning point/i.test(c)));
  assert.ok(/fastest|slowing/i.test(t.modelAnswer));
});

test('the pie-chart proportion task never uses change language in its model answer', () => {
  const t = MX2_PIE_TASKS.find((t) => t.id === 'mx2-pie-largest-share')!;
  assert.ok(!/\b(increased|rose|fell|decreased|grew)\b/i.test(t.modelAnswer), `pie task "${t.id}" uses change language: "${t.modelAnswer}"`);
});

test('the overview-writing task requires English and draws on both charts', () => {
  const t = MX2_WRITING_TASKS[0];
  assert.equal(t.requiredLanguage, 'en');
  assert.equal(t.belongsIn, 'overview');
  assert.ok(t.evaluationCriteria?.some((c) => /both charts/i.test(c)));
});

// ---------------------------------------------------------------- Part 3: lesson structure

test('the lesson is registered under its own id and resolvable via getLesson', () => {
  assert.equal(getLesson('mixed-chart-mastery-02-line-graph-and-pie-chart'), lesson);
});

test('the lesson ends on an independent step before the review', () => {
  const kinds = lesson.steps.map((s) => s.kind);
  assert.ok(kinds.includes('independent'));
  assert.equal(kinds[kinds.length - 1], 'review');
});

test('every guided step carrying a chart-board material references the real mixed dataset, never a borrowed one', () => {
  for (const step of lesson.steps) {
    if (step.material?.type === 'chart-board') {
      assert.equal((step.material as Extract<MaterialBlock, { type: 'chart-board' }>).dataset.id, 'mino-mx02-internet-use-mixed', `step "${step.id}" uses the wrong dataset`);
    }
  }
});

test('the final independent task reuses the same mixed dataset and requires 150+ words', () => {
  assert.equal(lesson.finalPrompt.chartId, 'mino-mx02-internet-use-mixed');
  assert.equal(lesson.finalPrompt.minWords, 150);
});

// ---------------------------------------------------------------- Part 4: Mixed Charts course registration

test('Mixed Charts\' courseLessonIds includes Lesson 02 right after Lesson 01', () => {
  const mixed = TASK1_VISUALS.find((a) => a.id === 'mixed-charts')!;
  const idx1 = mixed.courseLessonIds?.indexOf('mixed-chart-mastery-01-reading-two-charts-together') ?? -1;
  const idx2 = mixed.courseLessonIds?.indexOf('mixed-chart-mastery-02-line-graph-and-pie-chart') ?? -1;
  assert.ok(idx1 >= 0 && idx2 >= 0 && idx2 === idx1 + 1, 'Lesson 02 is not registered immediately after Lesson 01');
});

test('chartTypeState still reports Mixed Charts as a real course', () => {
  const mixed = TASK1_VISUALS.find((a) => a.id === 'mixed-charts')!;
  assert.equal(chartTypeState(mixed), 'course');
});

// ---------------------------------------------------------------- Part 5: non-regression of every other course

test('non-regression: every other chart-type course still has its registered lesson(s) resolvable', () => {
  for (const area of TASK1_VISUALS) {
    if (area.id === 'mixed-charts') continue;
    for (const id of area.courseLessonIds ?? (area.courseLessonId ? [area.courseLessonId] : [])) {
      assert.ok(getLesson(id), `lesson "${id}" for chart type "${area.id}" is no longer resolvable`);
    }
  }
});

test('non-regression: Mixed Charts Lesson 01 is still resolvable', () => {
  assert.ok(getLesson('mixed-chart-mastery-01-reading-two-charts-together'));
});

test('non-regression: Line Graphs, Bar Charts, Pie Charts, Tables and Maps are still marked as courses', () => {
  for (const id of ['line-graphs', 'bar-charts', 'pie-charts', 'tables', 'maps']) {
    assert.equal(chartTypeState(TASK1_VISUALS.find((a) => a.id === id)!), 'course');
  }
});

test('non-regression: Process Diagrams is now a real course too (no longer a preview)', () => {
  assert.equal(chartTypeState(TASK1_VISUALS.find((a) => a.id === 'process-diagrams')!), 'course');
});

console.log(`\n${passed} tests passed`);
