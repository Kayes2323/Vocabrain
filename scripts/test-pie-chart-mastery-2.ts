/** Pie Chart Mastery Lesson 02 ("Population Age Distribution — Yemen and
 * Italy"): dataset integrity against the Cambridge IELTS 9 Test 3 figures,
 * lesson structure, two-lesson Pie Charts course routing.
 * Run: npx tsx scripts/test-pie-chart-mastery-2.ts */
import assert from 'node:assert/strict';
import {
  CAMBRIDGE_9_T3_YEMEN_ITALY_POPULATION,
  YI_CROSS_COUNTRY_TASKS,
  YI_FORMATIVE_TEST,
  YI_INTERPRETATION_CHALLENGE,
  YI_INTRO_TASKS,
  YI_MAIN_FEATURE_TASKS,
  YI_PERCENTAGE_POINT_TASKS,
  YI_PROJECTION_LANGUAGE_TASKS,
  YI_READ_COUNTRY_TASKS,
  YI_WRITING_TASKS,
} from '../lib/writing-studio/pie-charts';
import { CHART_DATASETS } from '../lib/writing-studio/charts';
import { TASK1_VISUALS } from '../lib/writing-studio/content';
import { getLesson } from '../lib/writing-studio/lessons';
import { pieChartMasteryLesson2 as lesson } from '../lib/writing-studio/lessons/pie-chart-mastery-2';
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

const d = CAMBRIDGE_9_T3_YEMEN_ITALY_POPULATION;
const y2000 = d.series.find((s) => s.name === 'Yemen 2000')!;
const y2050 = d.series.find((s) => s.name === 'Yemen 2050 (projected)')!;
const i2000 = d.series.find((s) => s.name === 'Italy 2000')!;
const i2050 = d.series.find((s) => s.name === 'Italy 2050 (projected)')!;
const at = (s: typeof y2000, cat: string) => s.values[d.categories.indexOf(cat)];

// ---------------------------------------------------------------- Part 3: exact dataset

test('dataset id, kind, four series and three age-group categories match Part 3 exactly', () => {
  assert.equal(d.id, 'cambridge-9-t3-yemen-italy-population');
  assert.equal(d.kind, 'pie');
  assert.deepEqual(d.categories, ['0-14 years', '15-59 years', '60 years and over']);
  assert.equal(d.unit, '%');
  assert.equal(d.series.length, 4);
});

test('every value matches the supplied table exactly', () => {
  assert.deepEqual(y2000.values, [50.1, 46.3, 3.6]);
  assert.deepEqual(y2050.values, [37.0, 57.3, 5.7]);
  assert.deepEqual(i2000.values, [14.3, 61.6, 24.1]);
  assert.deepEqual(i2050.values, [11.5, 46.2, 42.3]);
});

test('each of the four pie charts sums to exactly 100% on its own (Part 3 validation)', () => {
  const close = (sum: number) => Math.abs(sum - 100) < 1e-9;
  assert.ok(close(y2000.values.reduce((a, b) => a + b, 0)));
  assert.ok(close(y2050.values.reduce((a, b) => a + b, 0)));
  assert.ok(close(i2000.values.reduce((a, b) => a + b, 0)));
  assert.ok(close(i2050.values.reduce((a, b) => a + b, 0)));
});

test('dataset is registered in CHART_DATASETS for the final-task chart lookup', () => {
  assert.equal(CHART_DATASETS['cambridge-9-t3-yemen-italy-population'], d);
});

// ---------------------------------------------------------------- Part 8 features

test('Yemen 2000: children (50.1%) is the largest group', () => {
  assert.equal(at(y2000, '0-14 years'), 50.1);
  assert.equal(Math.max(...y2000.values), 50.1);
});

test('Yemen 2050 (projected): working-age (57.3%) becomes the largest group', () => {
  assert.equal(at(y2050, '15-59 years'), 57.3);
  assert.equal(Math.max(...y2050.values), 57.3);
});

test('Italy 2000: working-age (61.6%) is the largest group', () => {
  assert.equal(at(i2000, '15-59 years'), 61.6);
  assert.equal(Math.max(...i2000.values), 61.6);
});

test('Yemen does NOT get younger in every respect: its elderly share also rises (3.6% -> 5.7%)', () => {
  assert.ok(at(y2050, '60 years and over') > at(y2000, '60 years and over'));
});

test('working-age share moves in opposite directions: up in Yemen, down in Italy', () => {
  assert.ok(at(y2050, '15-59 years') > at(y2000, '15-59 years'));
  assert.ok(at(i2050, '15-59 years') < at(i2000, '15-59 years'));
});

test('the elderly percentage-point rise is far more pronounced in Italy (18.2) than Yemen (2.1)', () => {
  const italyRise = at(i2050, '60 years and over') - at(i2000, '60 years and over');
  const yemenRise = at(y2050, '60 years and over') - at(y2000, '60 years and over');
  assert.ok(Math.abs(italyRise - 18.2) < 1e-9);
  assert.ok(Math.abs(yemenRise - 2.1) < 1e-9);
  assert.ok(italyRise > yemenRise);
});

test('the child share declines in both countries', () => {
  assert.ok(at(y2050, '0-14 years') < at(y2000, '0-14 years'));
  assert.ok(at(i2050, '0-14 years') < at(i2000, '0-14 years'));
});

// ---------------------------------------------------------------- guided task metadata

test('every guided/formative/interpretation/writing task has a unique id and a non-empty reference answer', () => {
  const allArrays = [
    YI_INTRO_TASKS, YI_READ_COUNTRY_TASKS, YI_MAIN_FEATURE_TASKS, YI_CROSS_COUNTRY_TASKS,
    YI_PERCENTAGE_POINT_TASKS, YI_PROJECTION_LANGUAGE_TASKS, YI_FORMATIVE_TEST, YI_INTERPRETATION_CHALLENGE, YI_WRITING_TASKS,
  ];
  const allIds = allArrays.flatMap((arr) => arr.map((t) => t.id));
  assert.equal(new Set(allIds).size, allIds.length, 'no task id is reused across any of the exercise sets');
  allArrays.flat().forEach((t) => assert.ok(t.modelAnswer.trim().length > 0, t.id));
});

test('no task id collides with Lesson 01 (pie-), distinguished by the yi- prefix', () => {
  const lesson2Ids = [
    ...YI_INTRO_TASKS, ...YI_READ_COUNTRY_TASKS, ...YI_MAIN_FEATURE_TASKS, ...YI_CROSS_COUNTRY_TASKS,
    ...YI_PERCENTAGE_POINT_TASKS, ...YI_PROJECTION_LANGUAGE_TASKS, ...YI_FORMATIVE_TEST, ...YI_INTERPRETATION_CHALLENGE, ...YI_WRITING_TASKS,
  ].map((t) => t.id);
  assert.ok(lesson2Ids.every((id) => id.startsWith('yi-')), 'every Lesson 02 task id uses the yi- prefix, distinct from pie- (Lesson 01)');
});

test('the formative test has exactly 14 questions and the interpretation challenge has exactly 6 (Part 17/18)', () => {
  assert.equal(YI_FORMATIVE_TEST.length, 14);
  assert.equal(YI_INTERPRETATION_CHALLENGE.length, 6);
});

test('only the writing-practice tasks require English; every other task accepts Bangla or English', () => {
  for (const t of [...YI_INTRO_TASKS, ...YI_READ_COUNTRY_TASKS, ...YI_MAIN_FEATURE_TASKS, ...YI_CROSS_COUNTRY_TASKS, ...YI_PERCENTAGE_POINT_TASKS, ...YI_PROJECTION_LANGUAGE_TASKS, ...YI_FORMATIVE_TEST, ...YI_INTERPRETATION_CHALLENGE])
    assert.notEqual(t.requiredLanguage, 'en', t.id);
  for (const t of YI_WRITING_TASKS) assert.equal(t.requiredLanguage, 'en', t.id);
});

test('the percentage-point tasks guard against the "percent"/"million" framing mistakes', () => {
  const italyPoints = YI_PERCENTAGE_POINT_TASKS.find((t) => t.id === 'yi-s5-italy-elderly-points')!;
  assert.ok(italyPoints.evaluationCriteria?.some((c) => /percentage points/i.test(c)));
  const notMillions = YI_PERCENTAGE_POINT_TASKS.find((t) => t.id === 'yi-s5-not-millions')!;
  assert.match(notMillions.modelAnswer, /^No/);
});

test('formative question 13 (2050 not historical) and question 14 (percentage vs absolute count) both expect "No" and explain why', () => {
  const q13 = YI_FORMATIVE_TEST.find((t) => t.id === 'yi-f-q13-2050-historical')!;
  const q14 = YI_FORMATIVE_TEST.find((t) => t.id === 'yi-f-q14-higher-percent-proves-count')!;
  assert.match(q13.modelAnswer, /^No/);
  assert.match(q13.modelAnswer, /projection/i);
  assert.match(q14.modelAnswer, /^No/);
  assert.match(q14.modelAnswer, /percentage|absolute/i);
});

// ---------------------------------------------------------------- lesson structure & routing

test('lesson is registered under its own id and routes as task1', () => {
  assert.equal(lesson.id, 'pie-chart-yemen-italy-cambridge-9-t3');
  assert.equal(lesson.task, 'task1');
  assert.equal(getLesson('pie-chart-yemen-italy-cambridge-9-t3'), lesson);
});

test('every chart-board step in the lesson uses the one Cambridge 9 T3 dataset — no invented or borrowed chart', () => {
  const chartSteps = lesson.steps.filter((s) => s.material?.type === 'chart-board');
  assert.ok(chartSteps.length >= 10);
  for (const s of chartSteps) {
    const m = s.material as Extract<MaterialBlock, { type: 'chart-board' }>;
    assert.equal(m.dataset.id, 'cambridge-9-t3-yemen-italy-population', s.id);
  }
});

test('every writing-practice and formative-test task appears exactly once across the lesson', () => {
  const chartSteps = lesson.steps.filter((s) => s.material?.type === 'chart-board');
  const allTaskIds = chartSteps.flatMap((s) => (s.material as Extract<MaterialBlock, { type: 'chart-board' }>).tasks.map((t) => t.id));
  assert.equal(new Set(allTaskIds).size, allTaskIds.length, 'no task id appears twice across steps');
  for (const id of YI_WRITING_TASKS.map((t) => t.id)) assert.ok(allTaskIds.includes(id), id);
  for (const id of YI_FORMATIVE_TEST.map((t) => t.id)) assert.ok(allTaskIds.includes(id), id);
});

test('final prompt reuses the same Cambridge 9 chart, is a full 150-word Task 1 report, and never embeds a model answer', () => {
  assert.equal(lesson.finalPrompt.chartId, 'cambridge-9-t3-yemen-italy-population');
  assert.equal(lesson.finalPrompt.minWords, 150);
  assert.ok(!lesson.finalPrompt.skillFocus);
  assert.ok(!('modelAnswer' in lesson.finalPrompt));
});

test("lesson.title stays in English ('Population Age Distribution — Yemen and Italy' is a lesson name, not translated)", () => {
  assert.equal(localize('en', lesson.title), 'Population Age Distribution — Yemen and Italy');
  assert.equal(localize('bn', lesson.title), 'Population Age Distribution — Yemen and Italy');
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

// ---------------------------------------------------------------- Pie Charts course routing (two lessons now)

test('the Pie Charts course lists this lesson in its courseLessonIds, second, after Lesson 01 (a later lesson may extend, not shrink, this list)', () => {
  const visual = TASK1_VISUALS.find((v) => v.id === 'pie-charts');
  assert.equal(visual?.courseLessonIds?.indexOf('pie-chart-nutrients-cambridge-14-t1'), 0);
  assert.equal(visual?.courseLessonIds?.indexOf('pie-chart-yemen-italy-cambridge-9-t3'), 1);
  assert.equal(visual?.courseLessonId, 'pie-chart-nutrients-cambridge-14-t1', 'the legacy single-id field still points at Lesson 01, unchanged');
});

test('Lesson 01 (pie-chart-nutrients-cambridge-14-t1) is completely untouched by this addition', () => {
  const lesson1 = getLesson('pie-chart-nutrients-cambridge-14-t1')!;
  assert.equal(lesson1.finalPrompt.chartId, 'cambridge-14-t1-three-nutrients');
  assert.equal(lesson1.steps.length, 17);
});

test('Bar Chart Mastery and Line Graph Mastery are completely untouched by this addition', () => {
  assert.equal(getLesson('bar-chart-mastery')!.finalPrompt.chartId, 'cambridge-12-t1-physical-activity');
  assert.equal(getLesson('line-graph-mastery')!.finalPrompt.chartId, 'lg-06-independent-test');
});

console.log(`\n${passed} passed`);
