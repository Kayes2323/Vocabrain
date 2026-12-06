/** Pie Chart Mastery Lesson 04 ("Water Use Across Six Regions"): dataset
 * integrity against the Cambridge IELTS 11 Test 1 figures, lesson
 * structure, four-lesson Pie Charts course routing.
 * Run: npx tsx scripts/test-pie-chart-mastery-4.ts */
import assert from 'node:assert/strict';
import {
  CAMBRIDGE_11_T1_WATER_USE_REGIONS,
  WU_DOMINANT_PATTERN_TASKS,
  WU_GUIDED_PRACTICE,
  WU_INTRO_TASKS,
  WU_OUTLIER_TASKS,
  WU_READ_CHART_TASKS,
  WU_WRITING_TASKS,
} from '../lib/writing-studio/pie-charts';
import { CHART_DATASETS } from '../lib/writing-studio/charts';
import { TASK1_VISUALS } from '../lib/writing-studio/content';
import { getLesson } from '../lib/writing-studio/lessons';
import { pieChartMasteryLesson4 as lesson } from '../lib/writing-studio/lessons/pie-chart-mastery-4';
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

const d = CAMBRIDGE_11_T1_WATER_USE_REGIONS;
const regions = ['North America', 'South America', 'Europe', 'Africa', 'Central Asia', 'South East Asia'];
const series = (name: string) => d.series.find((s) => s.name === name)!;
const at = (name: string, cat: string) => series(name).values[d.categories.indexOf(cat)];

// ---------------------------------------------------------------- Part 2: exact dataset

test('dataset id, kind, six regions and three categories match the canonical table exactly', () => {
  assert.equal(d.id, 'cambridge-11-t1-water-use-regions');
  assert.equal(d.kind, 'pie');
  assert.deepEqual(d.categories, ['Industrial use', 'Agricultural use', 'Domestic use']);
  assert.equal(d.unit, '%');
  assert.deepEqual(d.series.map((s) => s.name), regions);
});

test('every region\'s values match the supplied table exactly', () => {
  assert.deepEqual(series('North America').values, [48, 39, 13]);
  assert.deepEqual(series('South America').values, [10, 71, 19]);
  assert.deepEqual(series('Europe').values, [53, 32, 15]);
  assert.deepEqual(series('Africa').values, [7, 84, 9]);
  assert.deepEqual(series('Central Asia').values, [5, 88, 7]);
  assert.deepEqual(series('South East Asia').values, [12, 81, 7]);
});

test('every region sums to exactly 100%', () => {
  for (const r of regions) assert.equal(series(r).values.reduce((a, b) => a + b, 0), 100, r);
});

test('dataset is registered in CHART_DATASETS for the final-task chart lookup', () => {
  assert.equal(CHART_DATASETS['cambridge-11-t1-water-use-regions'], d);
});

// ---------------------------------------------------------------- data interpretation

test('Europe has the highest industrial share (53%); Central Asia has the lowest (5%)', () => {
  assert.equal(at('Europe', 'Industrial use'), 53);
  assert.equal(at('Central Asia', 'Industrial use'), 5);
  assert.equal(Math.max(...regions.map((r) => at(r, 'Industrial use'))), 53);
  assert.equal(Math.min(...regions.map((r) => at(r, 'Industrial use'))), 5);
});

test('Central Asia has the highest agricultural share (88%)', () => {
  assert.equal(at('Central Asia', 'Agricultural use'), 88);
  assert.equal(Math.max(...regions.map((r) => at(r, 'Agricultural use'))), 88);
});

test('South America has the highest domestic share (19%)', () => {
  assert.equal(at('South America', 'Domestic use'), 19);
  assert.equal(Math.max(...regions.map((r) => at(r, 'Domestic use'))), 19);
});

test('Central Asia and South East Asia share the lowest domestic percentage (7% each)', () => {
  assert.equal(at('Central Asia', 'Domestic use'), 7);
  assert.equal(at('South East Asia', 'Domestic use'), 7);
});

test('exactly four regions are agriculture-dominant and exactly two are industry-dominant', () => {
  const dominant = (r: string) => d.categories.reduce((best, c) => (at(r, c) > at(r, best) ? c : best), d.categories[0]);
  const agricultureDominant = regions.filter((r) => dominant(r) === 'Agricultural use');
  const industryDominant = regions.filter((r) => dominant(r) === 'Industrial use');
  assert.deepEqual(agricultureDominant.sort(), ['Africa', 'Central Asia', 'South America', 'South East Asia'].sort());
  assert.deepEqual(industryDominant.sort(), ['Europe', 'North America'].sort());
});

// ---------------------------------------------------------------- guided task metadata

test('every guided/writing task has a unique id and a non-empty reference answer', () => {
  const allArrays = [WU_INTRO_TASKS, WU_READ_CHART_TASKS, WU_DOMINANT_PATTERN_TASKS, WU_OUTLIER_TASKS, WU_GUIDED_PRACTICE, WU_WRITING_TASKS];
  const allIds = allArrays.flatMap((arr) => arr.map((t) => t.id));
  assert.equal(new Set(allIds).size, allIds.length, 'no task id is reused across any of the exercise sets');
  allArrays.flat().forEach((t) => assert.ok(t.modelAnswer.trim().length > 0, t.id));
});

test('no task id collides with Lessons 01-03, distinguished by the wu- prefix', () => {
  const lesson4Ids = [...WU_INTRO_TASKS, ...WU_READ_CHART_TASKS, ...WU_DOMINANT_PATTERN_TASKS, ...WU_OUTLIER_TASKS, ...WU_GUIDED_PRACTICE, ...WU_WRITING_TASKS].map((t) => t.id);
  assert.ok(lesson4Ids.every((id) => id.startsWith('wu-')), 'every Lesson 04 task id uses the wu- prefix');
});

test('the guided practice has at least 14 questions (Part 5 Stage 10 requirement)', () => {
  assert.ok(WU_GUIDED_PRACTICE.length >= 14, `only ${WU_GUIDED_PRACTICE.length} questions`);
});

test('only the writing-practice tasks require English; every other task accepts Bangla or English', () => {
  for (const t of [...WU_INTRO_TASKS, ...WU_READ_CHART_TASKS, ...WU_DOMINANT_PATTERN_TASKS, ...WU_OUTLIER_TASKS, ...WU_GUIDED_PRACTICE]) assert.notEqual(t.requiredLanguage, 'en', t.id);
  for (const t of WU_WRITING_TASKS) assert.equal(t.requiredLanguage, 'en', t.id);
});

test('the regional-vs-global interpretation rule is tested explicitly in Stage 1 and the guided practice', () => {
  const s1 = WU_INTRO_TASKS.find((t) => t.id === 'wu-s1-not-global-share')!;
  const gp = WU_GUIDED_PRACTICE.find((t) => t.id === 'wu-gp-q14-regional-vs-global')!;
  assert.match(s1.modelAnswer, /^No/);
  assert.match(gp.modelAnswer, /^No/);
});

// ---------------------------------------------------------------- lesson structure & routing

test('lesson is registered under its own id and routes as task1', () => {
  assert.equal(lesson.id, 'pie-chart-water-use-cambridge-11-t1');
  assert.equal(lesson.task, 'task1');
  assert.equal(getLesson('pie-chart-water-use-cambridge-11-t1'), lesson);
});

test('every chart-board step in the lesson uses the one Cambridge 11 T1 dataset — no invented or borrowed chart', () => {
  const chartSteps = lesson.steps.filter((s) => s.material?.type === 'chart-board');
  assert.ok(chartSteps.length >= 7);
  for (const s of chartSteps) {
    const m = s.material as Extract<MaterialBlock, { type: 'chart-board' }>;
    assert.equal(m.dataset.id, 'cambridge-11-t1-water-use-regions', s.id);
  }
});

test('every writing-practice and guided-practice task appears exactly once across the lesson', () => {
  const chartSteps = lesson.steps.filter((s) => s.material?.type === 'chart-board');
  const allTaskIds = chartSteps.flatMap((s) => (s.material as Extract<MaterialBlock, { type: 'chart-board' }>).tasks.map((t) => t.id));
  assert.equal(new Set(allTaskIds).size, allTaskIds.length, 'no task id appears twice across steps');
  for (const id of WU_WRITING_TASKS.map((t) => t.id)) assert.ok(allTaskIds.includes(id), id);
  for (const id of WU_GUIDED_PRACTICE.map((t) => t.id)) assert.ok(allTaskIds.includes(id), id);
});

test('final prompt reuses the same Cambridge 11 T1 chart, is a full 150-word Task 1 report, and never embeds a model answer', () => {
  assert.equal(lesson.finalPrompt.chartId, 'cambridge-11-t1-water-use-regions');
  assert.equal(lesson.finalPrompt.minWords, 150);
  assert.ok(!lesson.finalPrompt.skillFocus);
  assert.ok(!('modelAnswer' in lesson.finalPrompt));
});

test("lesson.title stays in English ('Water Use Across Six Regions' is a lesson name, not translated)", () => {
  assert.equal(localize('en', lesson.title), 'Water Use Across Six Regions');
  assert.equal(localize('bn', lesson.title), 'Water Use Across Six Regions');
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

// ---------------------------------------------------------------- Pie Charts course routing (four lessons now)

test('the Pie Charts course lists this lesson fourth, after Lessons 01-03 (a later lesson may extend, not shrink, this list)', () => {
  const visual = TASK1_VISUALS.find((v) => v.id === 'pie-charts');
  const ids = visual?.courseLessonIds ?? [];
  assert.deepEqual(ids.slice(0, 4), [
    'pie-chart-nutrients-cambridge-14-t1',
    'pie-chart-yemen-italy-cambridge-9-t3',
    'pie-chart-additional-languages-cambridge-11-t2',
    'pie-chart-water-use-cambridge-11-t1',
  ]);
  assert.equal(visual?.courseLessonId, 'pie-chart-nutrients-cambridge-14-t1', 'the legacy single-id field still points at Lesson 01, unchanged');
});

test('Lessons 01, 02 and 03 are completely untouched by this addition', () => {
  const lesson1 = getLesson('pie-chart-nutrients-cambridge-14-t1')!;
  const lesson2 = getLesson('pie-chart-yemen-italy-cambridge-9-t3')!;
  const lesson3 = getLesson('pie-chart-additional-languages-cambridge-11-t2')!;
  assert.equal(lesson1.finalPrompt.chartId, 'cambridge-14-t1-three-nutrients');
  assert.equal(lesson1.steps.length, 17);
  assert.equal(lesson2.finalPrompt.chartId, 'cambridge-9-t3-yemen-italy-population');
  assert.equal(lesson2.steps.length, 18);
  assert.equal(lesson3.finalPrompt.chartId, 'cambridge-11-t2-additional-languages');
  assert.equal(lesson3.steps.length, 15);
});

test('Bar Chart Mastery and Line Graph Mastery are completely untouched by this addition', () => {
  assert.equal(getLesson('bar-chart-mastery')!.finalPrompt.chartId, 'cambridge-12-t1-physical-activity');
  assert.equal(getLesson('line-graph-mastery')!.finalPrompt.chartId, 'lg-06-independent-test');
});

console.log(`\n${passed} passed`);
