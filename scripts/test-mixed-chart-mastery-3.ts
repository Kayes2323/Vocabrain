/** Mixed Chart Mastery Lesson 03 (capstone, "Mixed Charts Mastery
 * Challenge"): dataset integrity, no new teaching, lesson structure,
 * Mixed Charts course registration (now complete), non-regression of
 * every other Writing Studio chart-type course.
 * Run: npx tsx scripts/test-mixed-chart-mastery-3.ts */
import assert from 'node:assert/strict';
import {
  MINO_MX03_LIBRARY_VISITS_BAR,
  MINO_MX03_LIBRARY_VISITS_MIXED,
  MINO_MX03_LIBRARY_VISITS_PIE,
  MX3_CHALLENGE_TASKS,
  MX3_WRITING_TASKS,
} from '../lib/writing-studio/mixed-charts';
import { CHART_DATASETS, chartToTable } from '../lib/writing-studio/charts';
import { TASK1_VISUALS } from '../lib/writing-studio/content';
import { getLesson } from '../lib/writing-studio/lessons';
import { mixedChartMasteryLesson3 as lesson } from '../lib/writing-studio/lessons/mixed-chart-mastery-3';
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

const d = MINO_MX03_LIBRARY_VISITS_MIXED;

// ---------------------------------------------------------------- Part 1: dataset

test('mixed dataset id, kind and exactly two sub-charts (one bar, one pie) are present', () => {
  assert.equal(d.id, 'mino-mx03-library-visits-mixed');
  assert.equal(d.kind, 'mixed');
  assert.equal(d.mixedCharts?.length, 2);
  assert.deepEqual(d.mixedCharts?.map((c) => c.dataset.kind), ['bar', 'pie']);
});

test('the dataset is never attributed to a specific Cambridge test number (unverifiable from this session)', () => {
  const text = `${d.title} ${d.note ?? ''} ${MINO_MX03_LIBRARY_VISITS_BAR.title} ${MINO_MX03_LIBRARY_VISITS_PIE.title}`;
  assert.ok(!/cambridge\s*\d/i.test(text), `dataset text claims a specific Cambridge test: "${text}"`);
});

test('every year of the bar chart sums to 100%, and one category (Children) falls while another (Seniors) rises — the capstone\'s deliberate trap depends on this', () => {
  const bar = MINO_MX03_LIBRARY_VISITS_BAR;
  for (const s of bar.series) {
    assert.equal(s.values.reduce((a, b) => a + b, 0), 100, `series "${s.name}" does not sum to 100%`);
  }
  const childrenIdx = bar.categories.indexOf('Children');
  const seniorsIdx = bar.categories.indexOf('Seniors');
  const childrenValues = bar.series.map((s) => s.values[childrenIdx]);
  const seniorsValues = bar.series.map((s) => s.values[seniorsIdx]);
  assert.ok(childrenValues[0] > childrenValues[childrenValues.length - 1], 'Children\'s share should fall over time');
  assert.ok(seniorsValues[0] < seniorsValues[seniorsValues.length - 1], 'Seniors\' share should rise over time');
});

test('the pie chart figures exactly match the bar chart\'s 2020 series', () => {
  const bar2020 = MINO_MX03_LIBRARY_VISITS_BAR.series.find((s) => s.name === '2020')!.values;
  assert.deepEqual(MINO_MX03_LIBRARY_VISITS_PIE.series[0].values, bar2020);
});

test('chartToTable flattens both sub-charts into one table (never an empty table)', () => {
  const t = chartToTable(d);
  assert.equal(t.caption, d.title);
  assert.ok(t.rows.length > 0);
  assert.ok(t.rows.every((r) => r[1].length > 0), 'a flattened row has no data for the AI evaluator');
});

test('the dataset is registered under its own id in CHART_DATASETS', () => {
  assert.equal(CHART_DATASETS['mino-mx03-library-visits-mixed'], d);
});

// ---------------------------------------------------------------- Part 2: task banks

test('every task bank has unique, mx3-prefixed ids and sequential order within its own array', () => {
  const banks = [MX3_CHALLENGE_TASKS, MX3_WRITING_TASKS];
  const allIds = new Set<string>();
  for (const bank of banks) {
    bank.forEach((t, i) => {
      assert.ok(t.id.startsWith('mx3-'), `task id "${t.id}" missing the mx3- prefix`);
      assert.equal(t.order, i + 1, `task "${t.id}" has order ${t.order}, expected ${i + 1}`);
      assert.ok(!allIds.has(t.id), `duplicate task id "${t.id}"`);
      allIds.add(t.id);
    });
  }
});

test('the capstone tests both a rising and a falling trend', () => {
  const rising = MX3_CHALLENGE_TASKS.find((t) => t.id === 'mx3-challenge-seniors-trend')!;
  const falling = MX3_CHALLENGE_TASKS.find((t) => t.id === 'mx3-challenge-children-trend')!;
  assert.ok(/doubl|ros/i.test(rising.modelAnswer));
  assert.ok(/fell/i.test(falling.modelAnswer));
});

test('the capstone\'s pie-chart task combines both earlier lessons\' rules (largest share AND no change language) in its evaluation criteria', () => {
  const t = MX3_CHALLENGE_TASKS.find((t) => t.id === 'mx3-challenge-pie-no-change')!;
  assert.ok(t.evaluationCriteria?.some((c) => /combining both earlier lessons/i.test(c)));
});

test('the overview-writing task requires English, draws on both charts, and explicitly requires both a rising and a falling category', () => {
  const t = MX3_WRITING_TASKS[0];
  assert.equal(t.requiredLanguage, 'en');
  assert.equal(t.belongsIn, 'overview');
  assert.ok(t.evaluationCriteria?.some((c) => /rising AND a falling/i.test(c)));
});

// ---------------------------------------------------------------- Part 3: lesson structure (capstone = no new teaching)

test('the lesson is registered under its own id and resolvable via getLesson', () => {
  assert.equal(getLesson('mixed-chart-mastery-03-challenge'), lesson);
});

test('the capstone lesson has NO "explain" step — it tests existing skills on an unseen chart pair, it does not teach anything new', () => {
  assert.ok(!lesson.steps.some((s) => s.kind === 'explain'), 'the capstone should not introduce new explain-kind teaching content');
});

test('the lesson ends on an independent step before the review', () => {
  const kinds = lesson.steps.map((s) => s.kind);
  assert.ok(kinds.includes('independent'));
  assert.equal(kinds[kinds.length - 1], 'review');
});

test('every guided step carrying a chart-board material references the real mixed dataset, never a borrowed one', () => {
  for (const step of lesson.steps) {
    if (step.material?.type === 'chart-board') {
      assert.equal((step.material as Extract<MaterialBlock, { type: 'chart-board' }>).dataset.id, 'mino-mx03-library-visits-mixed', `step "${step.id}" uses the wrong dataset`);
    }
  }
});

test('the final independent task reuses the same mixed dataset and requires 150+ words', () => {
  assert.equal(lesson.finalPrompt.chartId, 'mino-mx03-library-visits-mixed');
  assert.equal(lesson.finalPrompt.minWords, 150);
});

// ---------------------------------------------------------------- Part 4: Mixed Charts course registration (now complete)

test('Mixed Charts\' courseLessonIds is now the complete, exact three-lesson list, in order', () => {
  const mixed = TASK1_VISUALS.find((a) => a.id === 'mixed-charts')!;
  assert.deepEqual(mixed.courseLessonIds, [
    'mixed-chart-mastery-01-reading-two-charts-together',
    'mixed-chart-mastery-02-line-graph-and-pie-chart',
    'mixed-chart-mastery-03-challenge',
  ]);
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

test('non-regression: Mixed Charts Lessons 01 and 02 are still resolvable', () => {
  assert.ok(getLesson('mixed-chart-mastery-01-reading-two-charts-together'));
  assert.ok(getLesson('mixed-chart-mastery-02-line-graph-and-pie-chart'));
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
