/** Pie Chart Mastery Lesson 05 ("A School's Spending Over Twenty Years"):
 * dataset integrity against the Cambridge IELTS 8 Test 2 figures, lesson
 * structure, five-lesson Pie Charts course routing.
 * Run: npx tsx scripts/test-pie-chart-mastery-5.ts */
import assert from 'node:assert/strict';
import {
  CAMBRIDGE_8_T2_UK_SCHOOL_SPENDING,
  SS_FLUCTUATION_TASKS,
  SS_GUIDED_PRACTICE,
  SS_INTRO_TASKS,
  SS_PERCENTAGE_POINT_TASKS,
  SS_READ_CHART_TASKS,
  SS_WRITING_TASKS,
} from '../lib/writing-studio/pie-charts';
import { CHART_DATASETS } from '../lib/writing-studio/charts';
import { TASK1_VISUALS } from '../lib/writing-studio/content';
import { getLesson } from '../lib/writing-studio/lessons';
import { pieChartMasteryLesson5 as lesson } from '../lib/writing-studio/lessons/pie-chart-mastery-5';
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

const d = CAMBRIDGE_8_T2_UK_SCHOOL_SPENDING;
const years = ['1981', '1991', '2001'];
const series = (name: string) => d.series.find((s) => s.name === name)!;
const at = (name: string, cat: string) => series(name).values[d.categories.indexOf(cat)];

// ---------------------------------------------------------------- Part 2: exact dataset

test('dataset id, kind, three years and five categories match the canonical table exactly', () => {
  assert.equal(d.id, 'cambridge-8-t2-uk-school-spending');
  assert.equal(d.kind, 'pie');
  assert.deepEqual(d.categories, ['Teachers\' salaries', 'Other workers\' salaries', 'Resources (e.g. books)', 'Furniture and equipment', 'Insurance']);
  assert.equal(d.unit, '%');
  assert.deepEqual(d.series.map((s) => s.name), years);
});

test('every year\'s values match the supplied table exactly', () => {
  assert.deepEqual(series('1981').values, [40, 28, 15, 15, 2]);
  assert.deepEqual(series('1991').values, [50, 22, 20, 5, 3]);
  assert.deepEqual(series('2001').values, [45, 15, 9, 23, 8]);
});

test('every year sums to exactly 100%', () => {
  for (const y of years) assert.equal(series(y).values.reduce((a, b) => a + b, 0), 100, y);
});

test('dataset is registered in CHART_DATASETS for the final-task chart lookup', () => {
  assert.equal(CHART_DATASETS['cambridge-8-t2-uk-school-spending'], d);
});

// ---------------------------------------------------------------- data interpretation / trend validation

test('teachers\' salaries: increase then decrease (40 -> 50 -> 45), largest category throughout', () => {
  assert.deepEqual([at('1981', 'Teachers\' salaries'), at('1991', 'Teachers\' salaries'), at('2001', 'Teachers\' salaries')], [40, 50, 45]);
  for (const y of years) assert.equal(Math.max(...d.categories.map((c) => at(y, c))), at(y, 'Teachers\' salaries'), y);
});

test('other workers\' salaries: continuous decrease (28 -> 22 -> 15)', () => {
  const vals = [at('1981', 'Other workers\' salaries'), at('1991', 'Other workers\' salaries'), at('2001', 'Other workers\' salaries')];
  assert.deepEqual(vals, [28, 22, 15]);
  assert.ok(vals[0] > vals[1] && vals[1] > vals[2]);
});

test('resources: increase then decrease (15 -> 20 -> 9)', () => {
  assert.deepEqual([at('1981', 'Resources (e.g. books)'), at('1991', 'Resources (e.g. books)'), at('2001', 'Resources (e.g. books)')], [15, 20, 9]);
});

test('furniture and equipment: decrease then increase (15 -> 5 -> 23)', () => {
  assert.deepEqual([at('1981', 'Furniture and equipment'), at('1991', 'Furniture and equipment'), at('2001', 'Furniture and equipment')], [15, 5, 23]);
});

test('insurance: continuous increase (2 -> 3 -> 8), smallest category throughout', () => {
  const vals = [at('1981', 'Insurance'), at('1991', 'Insurance'), at('2001', 'Insurance')];
  assert.deepEqual(vals, [2, 3, 8]);
  assert.ok(vals[0] < vals[1] && vals[1] < vals[2]);
  for (const y of years) assert.equal(Math.min(...d.categories.map((c) => at(y, c))), at(y, 'Insurance'), y);
});

test('overall percentage-point changes match the spec exactly', () => {
  assert.equal(at('2001', 'Teachers\' salaries') - at('1981', 'Teachers\' salaries'), 5);
  assert.equal(at('1981', 'Other workers\' salaries') - at('2001', 'Other workers\' salaries'), 13);
  assert.equal(at('2001', 'Insurance') - at('1981', 'Insurance'), 6);
  assert.equal(at('2001', 'Furniture and equipment') - at('1981', 'Furniture and equipment'), 8);
});

test('furniture and equipment has the largest overall increase; other workers\' salaries has the largest overall decrease', () => {
  const overallChange = (cat: string) => at('2001', cat) - at('1981', cat);
  const increases = d.categories.filter((c) => overallChange(c) > 0);
  const decreases = d.categories.filter((c) => overallChange(c) < 0);
  assert.equal(increases.reduce((best, c) => (overallChange(c) > overallChange(best) ? c : best), increases[0]), 'Furniture and equipment');
  assert.equal(decreases.reduce((best, c) => (overallChange(c) < overallChange(best) ? c : best), decreases[0]), 'Other workers\' salaries');
});

// ---------------------------------------------------------------- guided task metadata

test('every guided/writing task has a unique id and a non-empty reference answer', () => {
  const allArrays = [SS_INTRO_TASKS, SS_READ_CHART_TASKS, SS_FLUCTUATION_TASKS, SS_PERCENTAGE_POINT_TASKS, SS_GUIDED_PRACTICE, SS_WRITING_TASKS];
  const allIds = allArrays.flatMap((arr) => arr.map((t) => t.id));
  assert.equal(new Set(allIds).size, allIds.length, 'no task id is reused across any of the exercise sets');
  allArrays.flat().forEach((t) => assert.ok(t.modelAnswer.trim().length > 0, t.id));
});

test('no task id collides with Lessons 01-04, distinguished by the ss- prefix', () => {
  const lesson5Ids = [...SS_INTRO_TASKS, ...SS_READ_CHART_TASKS, ...SS_FLUCTUATION_TASKS, ...SS_PERCENTAGE_POINT_TASKS, ...SS_GUIDED_PRACTICE, ...SS_WRITING_TASKS].map((t) => t.id);
  assert.ok(lesson5Ids.every((id) => id.startsWith('ss-')), 'every Lesson 05 task id uses the ss- prefix');
});

test('the guided practice has at least 15 questions (Part 5 Stage 11 requirement)', () => {
  assert.ok(SS_GUIDED_PRACTICE.length >= 15, `only ${SS_GUIDED_PRACTICE.length} questions`);
});

test('only the writing-practice tasks require English; every other task accepts Bangla or English', () => {
  for (const t of [...SS_INTRO_TASKS, ...SS_READ_CHART_TASKS, ...SS_FLUCTUATION_TASKS, ...SS_PERCENTAGE_POINT_TASKS, ...SS_GUIDED_PRACTICE]) assert.notEqual(t.requiredLanguage, 'en', t.id);
  for (const t of SS_WRITING_TASKS) assert.equal(t.requiredLanguage, 'en', t.id);
});

test('the percentage-point tasks guard against the "percent" framing mistake', () => {
  for (const t of SS_PERCENTAGE_POINT_TASKS.slice(0, 4)) assert.ok(t.evaluationCriteria?.some((c) => /percentage points/i.test(c)), t.id);
});

test('the unsupported-money-claim question is present and rejects the claim', () => {
  const t = SS_GUIDED_PRACTICE.find((x) => x.id === 'ss-gp-q14-unsupported-money')!;
  assert.match(t.modelAnswer, /^No/);
});

// ---------------------------------------------------------------- lesson structure & routing

test('lesson is registered under its own id and routes as task1', () => {
  assert.equal(lesson.id, 'pie-chart-school-spending-cambridge-8-t2');
  assert.equal(lesson.task, 'task1');
  assert.equal(getLesson('pie-chart-school-spending-cambridge-8-t2'), lesson);
});

test('every chart-board step in the lesson uses the one Cambridge 8 T2 dataset — no invented or borrowed chart', () => {
  const chartSteps = lesson.steps.filter((s) => s.material?.type === 'chart-board');
  assert.ok(chartSteps.length >= 8);
  for (const s of chartSteps) {
    const m = s.material as Extract<MaterialBlock, { type: 'chart-board' }>;
    assert.equal(m.dataset.id, 'cambridge-8-t2-uk-school-spending', s.id);
  }
});

test('every writing-practice and guided-practice task appears exactly once across the lesson', () => {
  const chartSteps = lesson.steps.filter((s) => s.material?.type === 'chart-board');
  const allTaskIds = chartSteps.flatMap((s) => (s.material as Extract<MaterialBlock, { type: 'chart-board' }>).tasks.map((t) => t.id));
  assert.equal(new Set(allTaskIds).size, allTaskIds.length, 'no task id appears twice across steps');
  for (const id of SS_WRITING_TASKS.map((t) => t.id)) assert.ok(allTaskIds.includes(id), id);
  for (const id of SS_GUIDED_PRACTICE.map((t) => t.id)) assert.ok(allTaskIds.includes(id), id);
});

test('final prompt reuses the same Cambridge 8 T2 chart, is a full 150-word Task 1 report, and never embeds a model answer', () => {
  assert.equal(lesson.finalPrompt.chartId, 'cambridge-8-t2-uk-school-spending');
  assert.equal(lesson.finalPrompt.minWords, 150);
  assert.ok(!lesson.finalPrompt.skillFocus);
  assert.ok(!('modelAnswer' in lesson.finalPrompt));
});

test("lesson.title stays in English ('A School's Spending Over Twenty Years' is a lesson name, not translated)", () => {
  assert.equal(localize('en', lesson.title), 'A School\'s Spending Over Twenty Years');
  assert.equal(localize('bn', lesson.title), 'A School\'s Spending Over Twenty Years');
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

// ---------------------------------------------------------------- Pie Charts course routing (five lessons now)

test('the Pie Charts course now lists all five lessons, in order, via courseLessonIds', () => {
  const visual = TASK1_VISUALS.find((v) => v.id === 'pie-charts');
  assert.deepEqual(visual?.courseLessonIds, [
    'pie-chart-nutrients-cambridge-14-t1',
    'pie-chart-yemen-italy-cambridge-9-t3',
    'pie-chart-additional-languages-cambridge-11-t2',
    'pie-chart-water-use-cambridge-11-t1',
    'pie-chart-school-spending-cambridge-8-t2',
  ]);
  assert.equal(visual?.courseLessonId, 'pie-chart-nutrients-cambridge-14-t1', 'the legacy single-id field still points at Lesson 01, unchanged');
});

test('Lessons 01, 02, 03 and 04 are completely untouched by this addition', () => {
  const lesson1 = getLesson('pie-chart-nutrients-cambridge-14-t1')!;
  const lesson2 = getLesson('pie-chart-yemen-italy-cambridge-9-t3')!;
  const lesson3 = getLesson('pie-chart-additional-languages-cambridge-11-t2')!;
  const lesson4 = getLesson('pie-chart-water-use-cambridge-11-t1')!;
  assert.equal(lesson1.finalPrompt.chartId, 'cambridge-14-t1-three-nutrients');
  assert.equal(lesson1.steps.length, 17);
  assert.equal(lesson2.finalPrompt.chartId, 'cambridge-9-t3-yemen-italy-population');
  assert.equal(lesson2.steps.length, 18);
  assert.equal(lesson3.finalPrompt.chartId, 'cambridge-11-t2-additional-languages');
  assert.equal(lesson3.steps.length, 15);
  assert.equal(lesson4.finalPrompt.chartId, 'cambridge-11-t1-water-use-regions');
  assert.equal(lesson4.steps.length, 13);
});

test('Bar Chart Mastery and Line Graph Mastery are completely untouched by this addition', () => {
  assert.equal(getLesson('bar-chart-mastery')!.finalPrompt.chartId, 'cambridge-12-t1-physical-activity');
  assert.equal(getLesson('line-graph-mastery')!.finalPrompt.chartId, 'lg-06-independent-test');
});

console.log(`\n${passed} passed`);
