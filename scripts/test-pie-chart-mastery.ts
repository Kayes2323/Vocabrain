/** Pie Chart Mastery Lesson 01 ("Three Nutrients in Typical American Meals"):
 * dataset integrity against the Cambridge IELTS 14 Test 1 figures, lesson
 * structure, pie-charts course routing.
 * Run: npx tsx scripts/test-pie-chart-mastery.ts */
import assert from 'node:assert/strict';
import {
  CAMBRIDGE_14_T1_THREE_NUTRIENTS,
  PIE_CROSS_CHART_TASKS,
  PIE_FORMATIVE_TEST,
  PIE_INTERPRETATION_CHALLENGE,
  PIE_INTRO_TASKS,
  PIE_MAIN_FEATURE_TASKS,
  PIE_PERCENTAGE_POINT_TASKS,
  PIE_WRITING_TASKS,
} from '../lib/writing-studio/pie-charts';
import { CHART_DATASETS } from '../lib/writing-studio/charts';
import { TASK1_VISUALS } from '../lib/writing-studio/content';
import { getLesson } from '../lib/writing-studio/lessons';
import { pieChartMasteryLesson as lesson } from '../lib/writing-studio/lessons/pie-chart-mastery';
import { localize, type MaterialBlock } from '../lib/writing-studio/types';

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

const d = CAMBRIDGE_14_T1_THREE_NUTRIENTS;
const sodium = d.series.find((s) => s.name === 'Sodium')!;
const fat = d.series.find((s) => s.name === 'Saturated fat')!;
const sugar = d.series.find((s) => s.name === 'Added sugar')!;
const at = (s: typeof sodium, cat: string) => s.values[d.categories.indexOf(cat)];

// ---------------------------------------------------------------- Part 3: exact dataset

test('dataset id, kind and four meal categories match Part 3 exactly', () => {
  assert.equal(d.id, 'cambridge-14-t1-three-nutrients');
  assert.equal(d.kind, 'pie');
  assert.deepEqual(d.categories, ['Breakfast', 'Lunch', 'Dinner', 'Snacks']);
  assert.equal(d.unit, '%');
  assert.equal(d.series.length, 3);
});

test('every Sodium, Saturated fat and Added sugar value matches the supplied table exactly', () => {
  assert.deepEqual(sodium.values, [14, 29, 43, 14]);
  assert.deepEqual(fat.values, [16, 26, 37, 21]);
  assert.deepEqual(sugar.values, [16, 19, 23, 42]);
});

test('each of the three pie charts sums to exactly 100% on its own (Part 3 validation)', () => {
  assert.equal(sodium.values.reduce((a, b) => a + b, 0), 100);
  assert.equal(fat.values.reduce((a, b) => a + b, 0), 100);
  assert.equal(sugar.values.reduce((a, b) => a + b, 0), 100);
});

test('dataset is registered in CHART_DATASETS for the final-task chart lookup', () => {
  assert.equal(CHART_DATASETS['cambridge-14-t1-three-nutrients'], d);
});

// ---------------------------------------------------------------- Part 6 stage 3: main features

test('Dinner is the largest share for both sodium and saturated fat', () => {
  assert.equal(at(sodium, 'Dinner'), 43);
  assert.equal(Math.max(...sodium.values), 43);
  assert.equal(at(fat, 'Dinner'), 37);
  assert.equal(Math.max(...fat.values), 37);
});

test('Snacks is the largest share for added sugar (the key contrast with sodium/fat)', () => {
  assert.equal(at(sugar, 'Snacks'), 42);
  assert.equal(Math.max(...sugar.values), 42);
});

test('Breakfast and Snacks are exactly equal for sodium (14% each)', () => {
  assert.equal(at(sodium, 'Breakfast'), at(sodium, 'Snacks'));
  assert.equal(at(sodium, 'Breakfast'), 14);
});

test('Breakfast is the smallest share for both saturated fat and added sugar', () => {
  assert.equal(at(fat, 'Breakfast'), 16);
  assert.equal(Math.min(...fat.values), 16);
  assert.equal(at(sugar, 'Breakfast'), 16);
  assert.equal(Math.min(...sugar.values), 16);
});

test('Dinner exceeds Lunch in all three nutrients (Part 6 stage 3 feature 6)', () => {
  assert.ok(at(sodium, 'Dinner') > at(sodium, 'Lunch'));
  assert.ok(at(fat, 'Dinner') > at(fat, 'Lunch'));
  assert.ok(at(sugar, 'Dinner') > at(sugar, 'Lunch'));
});

test('the dinner/lunch sodium gap is exactly 14 percentage points, and the snacks/dinner sugar gap is exactly 19', () => {
  assert.equal(at(sodium, 'Dinner') - at(sodium, 'Lunch'), 14);
  assert.equal(at(sugar, 'Snacks') - at(sugar, 'Dinner'), 19);
});

// ---------------------------------------------------------------- guided task metadata

test('every guided/formative/interpretation/writing task has a unique id and a non-empty reference answer', () => {
  const allArrays = [PIE_INTRO_TASKS, PIE_MAIN_FEATURE_TASKS, PIE_CROSS_CHART_TASKS, PIE_PERCENTAGE_POINT_TASKS, PIE_FORMATIVE_TEST, PIE_INTERPRETATION_CHALLENGE, PIE_WRITING_TASKS];
  const allIds = allArrays.flatMap((arr) => arr.map((t) => t.id));
  assert.equal(new Set(allIds).size, allIds.length, 'no task id is reused across any of the exercise sets');
  allArrays.flat().forEach((t) => assert.ok(t.modelAnswer.trim().length > 0, t.id));
});

test('the formative test has exactly 12 questions and the interpretation challenge has exactly 5 (Part 12/13)', () => {
  assert.equal(PIE_FORMATIVE_TEST.length, 12);
  assert.equal(PIE_INTERPRETATION_CHALLENGE.length, 5);
});

test('only the writing-practice tasks require English; every other task accepts Bangla or English', () => {
  for (const t of [...PIE_INTRO_TASKS, ...PIE_MAIN_FEATURE_TASKS, ...PIE_CROSS_CHART_TASKS, ...PIE_PERCENTAGE_POINT_TASKS, ...PIE_FORMATIVE_TEST, ...PIE_INTERPRETATION_CHALLENGE])
    assert.notEqual(t.requiredLanguage, 'en', t.id);
  for (const t of PIE_WRITING_TASKS) assert.equal(t.requiredLanguage, 'en', t.id);
});

test('the percentage-point tasks guard against the "percent increase" framing mistake (Part 6 stage 5 / Part 17 error library)', () => {
  for (const t of PIE_PERCENTAGE_POINT_TASKS) assert.ok(t.evaluationCriteria?.some((c) => /percentage points/i.test(c)), t.id);
});

test('formative question 11 (intake vs composition) and question 12 (static vs trend) both expect "No" and explain why', () => {
  const q11 = PIE_FORMATIVE_TEST.find((t) => t.id === 'pie-f-q11-not-by-weight')!;
  const q12 = PIE_FORMATIVE_TEST.find((t) => t.id === 'pie-f-q12-not-a-trend')!;
  assert.match(q11.modelAnswer, /^No/);
  assert.match(q11.modelAnswer, /intake|composition/i);
  assert.match(q12.modelAnswer, /^No/);
  assert.match(q12.modelAnswer, /static|time/i);
});

// ---------------------------------------------------------------- lesson structure & routing

test('lesson is registered under its own id and routes as task1', () => {
  assert.equal(lesson.id, 'pie-chart-nutrients-cambridge-14-t1');
  assert.equal(lesson.task, 'task1');
  assert.equal(getLesson('pie-chart-nutrients-cambridge-14-t1'), lesson);
});

test('every chart-board step in the lesson uses the one Cambridge 14 T1 dataset — no invented or borrowed chart', () => {
  const chartSteps = lesson.steps.filter((s) => s.material?.type === 'chart-board');
  assert.ok(chartSteps.length >= 9);
  for (const s of chartSteps) {
    const m = s.material as Extract<MaterialBlock, { type: 'chart-board' }>;
    assert.equal(m.dataset.id, 'cambridge-14-t1-three-nutrients', s.id);
  }
});

test('every writing-practice task appears exactly once across the lesson', () => {
  const chartSteps = lesson.steps.filter((s) => s.material?.type === 'chart-board');
  const allTaskIds = chartSteps.flatMap((s) => (s.material as Extract<MaterialBlock, { type: 'chart-board' }>).tasks.map((t) => t.id));
  assert.equal(new Set(allTaskIds).size, allTaskIds.length, 'no task id appears twice across steps');
  for (const id of PIE_WRITING_TASKS.map((t) => t.id)) assert.ok(allTaskIds.includes(id), id);
  for (const id of PIE_FORMATIVE_TEST.map((t) => t.id)) assert.ok(allTaskIds.includes(id), id);
});

test('final prompt reuses the same Cambridge 14 chart, is a full 150-word Task 1 report, and never embeds a model answer', () => {
  assert.equal(lesson.finalPrompt.chartId, 'cambridge-14-t1-three-nutrients');
  assert.equal(lesson.finalPrompt.minWords, 150);
  assert.ok(!lesson.finalPrompt.skillFocus);
  assert.ok(!('modelAnswer' in lesson.finalPrompt));
});

test("lesson.title stays in English ('Three Nutrients in Typical American Meals' is a lesson name, not translated)", () => {
  assert.equal(localize('en', lesson.title), 'Three Nutrients in Typical American Meals');
  assert.equal(localize('bn', lesson.title), 'Three Nutrients in Typical American Meals');
});

test('the model answer step quotes the real, byte-accurate word count rather than a hard-coded approximation', () => {
  const step = lesson.steps.find((s) => s.id === 'model-answer')!;
  const m = step.material as Extract<MaterialBlock, { type: 'text' }>;
  const modelAnswerText = m.paragraphs.slice(0, 4).map((p) => (typeof p === 'string' ? p : p.en)).join(' ');
  const realCount = modelAnswerText.trim().split(/\s+/).length;
  const claimed = m.paragraphs.map((p) => (typeof p === 'string' ? '' : p.en)).join(' ').match(/Word count: (\d+) words/);
  assert.ok(claimed, 'word count line present');
  assert.equal(Number(claimed![1]), realCount, `claimed ${claimed![1]} vs actual ${realCount}`);
});

// ---------------------------------------------------------------- Pie Charts course routing (Part 19)

test('Pie Charts lists this lesson in its courseLessonIds (a later lesson may extend, not shrink, this list)', () => {
  const visual = TASK1_VISUALS.find((v) => v.id === 'pie-charts');
  assert.equal(visual?.courseLessonId, 'pie-chart-nutrients-cambridge-14-t1');
  assert.ok(visual?.courseLessonIds?.includes('pie-chart-nutrients-cambridge-14-t1'));
  assert.equal(visual?.courseLessonIds?.indexOf('pie-chart-nutrients-cambridge-14-t1'), 0, 'Lesson 01 stays first');
});

test('Bar Chart Mastery and Line Graph Mastery are completely untouched by this addition', () => {
  assert.equal(getLesson('bar-chart-mastery')!.finalPrompt.chartId, 'cambridge-12-t1-physical-activity');
  assert.equal(getLesson('bar-chart-mastery-2')!.finalPrompt.chartId, 'cambridge-13-t2-owned-rented-accommodation');
  assert.equal(getLesson('bar-chart-family-expenditure-cambridge-17-t3')!.finalPrompt.chartId, 'cambridge-17-t3-family-expenditure');
  assert.equal(getLesson('line-graph-mastery')!.finalPrompt.chartId, 'lg-06-independent-test');
});

console.log(`\n${passed} passed`);
