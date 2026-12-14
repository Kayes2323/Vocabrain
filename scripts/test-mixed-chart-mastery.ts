/** Mixed Chart Mastery Lesson 01 ("Reading Two Charts Together"): dataset
 * integrity, lesson structure, Mixed Charts course registration,
 * non-regression of every other Writing Studio chart-type course.
 * Run: npx tsx scripts/test-mixed-chart-mastery.ts */
import assert from 'node:assert/strict';
import {
  MINO_MX01_SCHOOL_SPENDING_BAR,
  MINO_MX01_SCHOOL_SPENDING_MIXED,
  MINO_MX01_SCHOOL_SPENDING_PIE,
  MX_BAR_TASKS,
  MX_LINK_TASKS,
  MX_PIE_TASKS,
  MX_UNDERSTAND_TASKS,
  MX_WRITING_TASKS,
} from '../lib/writing-studio/mixed-charts';
import { CHART_DATASETS, chartToTable } from '../lib/writing-studio/charts';
import { TASK1_VISUALS } from '../lib/writing-studio/content';
import { getLesson } from '../lib/writing-studio/lessons';
import { mixedChartMasteryLesson as lesson } from '../lib/writing-studio/lessons/mixed-chart-mastery';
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

const d = MINO_MX01_SCHOOL_SPENDING_MIXED;

// ---------------------------------------------------------------- Part 1: dataset

test('mixed dataset id, kind and exactly two sub-charts (one bar, one pie) are present', () => {
  assert.equal(d.id, 'mino-mx01-school-spending-mixed');
  assert.equal(d.kind, 'mixed');
  assert.equal(d.mixedCharts?.length, 2);
  assert.deepEqual(d.mixedCharts?.map((c) => c.dataset.kind), ['bar', 'pie']);
});

test('the dataset is never attributed to a specific Cambridge test number (unverifiable from this session)', () => {
  const text = `${d.title} ${d.note ?? ''} ${MINO_MX01_SCHOOL_SPENDING_BAR.title} ${MINO_MX01_SCHOOL_SPENDING_PIE.title}`;
  assert.ok(!/cambridge\s*\d/i.test(text), `dataset text claims a specific Cambridge test: "${text}"`);
});

test('the pie chart figures are exactly the 2020 bar-chart figures, expressed as a share of a 100-unit total — the lesson\'s whole premise depends on this', () => {
  const bar2020 = MINO_MX01_SCHOOL_SPENDING_BAR.series.find((s) => s.name === '2020')!.values;
  const pieValues = MINO_MX01_SCHOOL_SPENDING_PIE.series[0].values;
  assert.deepEqual(pieValues, bar2020, 'pie percentages do not match the 2020 bar-chart figures');
  assert.equal(pieValues.reduce((a, b) => a + b, 0), 100, 'pie percentages do not sum to 100');
});

test('chartToTable flattens both sub-charts into one table, each row tagged with its sub-chart label (never an empty table)', () => {
  const t = chartToTable(d);
  assert.equal(t.caption, d.title);
  assert.deepEqual(t.headers, ['Chart', 'Data']);
  const barRows = t.rows.filter((r) => r[0] === "Spending by activity, 2010 and 2020 (£'000)");
  const pieRows = t.rows.filter((r) => r[0] === 'Breakdown of 2020 spending by activity');
  assert.equal(barRows.length, 4, 'expected one row per activity from the bar sub-chart');
  assert.equal(pieRows.length, 4, 'expected one row per activity from the pie sub-chart');
  assert.ok(t.rows.every((r) => r[1].length > 0), 'a flattened row has no data for the AI evaluator');
});

test('the dataset is registered under its own id in CHART_DATASETS', () => {
  assert.equal(CHART_DATASETS['mino-mx01-school-spending-mixed'], d);
});

// ---------------------------------------------------------------- Part 2: task banks

test('every task bank has unique, mx-prefixed ids and sequential order within its own array', () => {
  const banks = [MX_UNDERSTAND_TASKS, MX_BAR_TASKS, MX_PIE_TASKS, MX_LINK_TASKS, MX_WRITING_TASKS];
  const allIds = new Set<string>();
  for (const bank of banks) {
    bank.forEach((t, i) => {
      assert.ok(t.id.startsWith('mx-'), `task id "${t.id}" missing the mx- prefix`);
      assert.equal(t.order, i + 1, `task "${t.id}" has order ${t.order}, expected ${i + 1}`);
      assert.ok(!allIds.has(t.id), `duplicate task id "${t.id}"`);
      allIds.add(t.id);
    });
  }
});

test('the bar-chart task uses change language (doubled/rose) appropriate for a two-year comparison', () => {
  const t = MX_BAR_TASKS.find((t) => t.id === 'mx-bar-sports-change')!;
  assert.equal(t.requiredLanguage, 'en');
  assert.ok(/doubl|rose|rising|increas/i.test(t.modelAnswer));
});

test('the pie-chart proportion task never uses change language (increased/rose/fell) in its model answer', () => {
  const t = MX_PIE_TASKS.find((t) => t.id === 'mx-pie-largest-share')!;
  assert.ok(!/\b(increased|rose|fell|decreased)\b/i.test(t.modelAnswer), `pie task "${t.id}" uses change language: "${t.modelAnswer}"`);
});

test('the "pie chart trap" task explicitly explains why a single pie chart cannot show change over time', () => {
  const t = MX_PIE_TASKS.find((t) => t.id === 'mx-pie-no-change-language')!;
  assert.ok(/one point in time|no earlier figure|before-and-after/i.test(t.modelAnswer));
});

test('the link task combines a bar-chart change fact with a pie-chart proportion fact in one sentence', () => {
  const t = MX_LINK_TASKS[0];
  assert.ok(/doubled/i.test(t.modelAnswer), 'missing the bar-chart change fact');
  assert.ok(/50%|largest/i.test(t.modelAnswer), 'missing the pie-chart proportion fact');
});

test('the overview-writing task requires English and draws on both charts', () => {
  const t = MX_WRITING_TASKS[0];
  assert.equal(t.requiredLanguage, 'en');
  assert.equal(t.belongsIn, 'overview');
  assert.ok(t.evaluationCriteria?.some((c) => /both charts/i.test(c)));
});

// ---------------------------------------------------------------- Part 3: lesson structure

test('the lesson is registered under its own id and resolvable via getLesson', () => {
  assert.equal(getLesson('mixed-chart-mastery-01-reading-two-charts-together'), lesson);
});

test('the lesson ends on an independent step before the review', () => {
  const kinds = lesson.steps.map((s) => s.kind);
  assert.ok(kinds.includes('independent'));
  assert.equal(kinds[kinds.length - 1], 'review');
});

test('every guided step carrying a chart-board material references the real mixed dataset, never a borrowed one', () => {
  for (const step of lesson.steps) {
    if (step.material?.type === 'chart-board') {
      assert.equal((step.material as Extract<MaterialBlock, { type: 'chart-board' }>).dataset.id, 'mino-mx01-school-spending-mixed', `step "${step.id}" uses the wrong dataset`);
    }
  }
});

test('the final independent task reuses the same mixed dataset and requires 150+ words', () => {
  assert.equal(lesson.finalPrompt.chartId, 'mino-mx01-school-spending-mixed');
  assert.equal(lesson.finalPrompt.minWords, 150);
});

// ---------------------------------------------------------------- Part 4: Mixed Charts course registration

test('Mixed Charts is registered in TASK1_VISUALS with this lesson as its course lesson', () => {
  const mixed = TASK1_VISUALS.find((a) => a.id === 'mixed-charts')!;
  assert.equal(mixed.courseLessonId, 'mixed-chart-mastery-01-reading-two-charts-together');
  assert.ok(mixed.courseLessonIds?.includes('mixed-chart-mastery-01-reading-two-charts-together'));
});

test('chartTypeState reports Mixed Charts as a real course now that the lesson is registered', () => {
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

test('non-regression: Line Graphs, Bar Charts, Pie Charts, Tables and Maps are still marked as courses', () => {
  for (const id of ['line-graphs', 'bar-charts', 'pie-charts', 'tables', 'maps']) {
    assert.equal(chartTypeState(TASK1_VISUALS.find((a) => a.id === id)!), 'course');
  }
});

test('non-regression: Process Diagrams is now a real course too (no longer a preview)', () => {
  assert.equal(chartTypeState(TASK1_VISUALS.find((a) => a.id === 'process-diagrams')!), 'course');
});

console.log(`\n${passed} tests passed`);
