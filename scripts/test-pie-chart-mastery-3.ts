/** Pie Chart Mastery Lesson 03 ("Students Speaking Additional Languages"):
 * dataset integrity against the Cambridge IELTS 11 Test 2 figures, lesson
 * structure, three-lesson Pie Charts course routing.
 * Run: npx tsx scripts/test-pie-chart-mastery-3.ts */
import assert from 'node:assert/strict';
import {
  AL_GROUPING_TASKS,
  AL_INTRO_TASKS,
  AL_PERCENTAGE_POINT_TASKS,
  AL_READ_CHART_TASKS,
  AL_UNSUPPORTED_CLAIM_TASKS,
  AL_WRITING_TASKS,
  CAMBRIDGE_11_T2_ADDITIONAL_LANGUAGES,
} from '../lib/writing-studio/pie-charts';
import { CHART_DATASETS } from '../lib/writing-studio/charts';
import { TASK1_VISUALS } from '../lib/writing-studio/content';
import { getLesson } from '../lib/writing-studio/lessons';
import { pieChartMasteryLesson3 as lesson } from '../lib/writing-studio/lessons/pie-chart-mastery-3';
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

const d = CAMBRIDGE_11_T2_ADDITIONAL_LANGUAGES;
const y2000 = d.series.find((s) => s.name === '2000')!;
const y2010 = d.series.find((s) => s.name === '2010')!;
const at = (s: typeof y2000, cat: string) => s.values[d.categories.indexOf(cat)];

// ---------------------------------------------------------------- Part 2: exact dataset

test('dataset id, kind, two series and six categories match the canonical table exactly', () => {
  assert.equal(d.id, 'cambridge-11-t2-additional-languages');
  assert.equal(d.kind, 'pie');
  assert.deepEqual(d.categories, ['No other language', 'French only', 'German only', 'Spanish only', 'Another language', 'Two other languages']);
  assert.equal(d.unit, '%');
  assert.equal(d.series.length, 2);
});

test('every 2000 and 2010 value matches the supplied table exactly', () => {
  assert.deepEqual(y2000.values, [20, 15, 10, 30, 15, 10]);
  assert.deepEqual(y2010.values, [10, 10, 10, 35, 20, 15]);
});

test('both years sum to exactly 100%', () => {
  assert.equal(y2000.values.reduce((a, b) => a + b, 0), 100);
  assert.equal(y2010.values.reduce((a, b) => a + b, 0), 100);
});

test('dataset is registered in CHART_DATASETS for the final-task chart lookup', () => {
  assert.equal(CHART_DATASETS['cambridge-11-t2-additional-languages'], d);
});

// ---------------------------------------------------------------- data interpretation

test('Spanish only is the largest category in both years (30% -> 35%)', () => {
  assert.equal(at(y2000, 'Spanish only'), 30);
  assert.equal(at(y2010, 'Spanish only'), 35);
  assert.equal(Math.max(...y2000.values), 30);
  assert.equal(Math.max(...y2010.values), 35);
});

test('No other language is the largest decrease (20% -> 10%, 10 points)', () => {
  assert.equal(at(y2000, 'No other language') - at(y2010, 'No other language'), 10);
});

test('German only is exactly unchanged', () => {
  assert.equal(at(y2000, 'German only'), at(y2010, 'German only'));
  assert.equal(at(y2000, 'German only'), 10);
});

test('Spanish only, Another language and Two other languages each rose by exactly 5 percentage points', () => {
  assert.equal(at(y2010, 'Spanish only') - at(y2000, 'Spanish only'), 5);
  assert.equal(at(y2010, 'Another language') - at(y2000, 'Another language'), 5);
  assert.equal(at(y2010, 'Two other languages') - at(y2000, 'Two other languages'), 5);
});

test('French only decreased by 5 percentage points', () => {
  assert.equal(at(y2000, 'French only') - at(y2010, 'French only'), 5);
});

test('the combined "at least one additional language" figure rises from 80% to 90% (complement of "No other language")', () => {
  assert.equal(100 - at(y2000, 'No other language'), 80);
  assert.equal(100 - at(y2010, 'No other language'), 90);
});

// ---------------------------------------------------------------- guided task metadata

test('every guided/writing task has a unique id and a non-empty reference answer', () => {
  const allArrays = [AL_INTRO_TASKS, AL_READ_CHART_TASKS, AL_GROUPING_TASKS, AL_PERCENTAGE_POINT_TASKS, AL_UNSUPPORTED_CLAIM_TASKS, AL_WRITING_TASKS];
  const allIds = allArrays.flatMap((arr) => arr.map((t) => t.id));
  assert.equal(new Set(allIds).size, allIds.length, 'no task id is reused across any of the exercise sets');
  allArrays.flat().forEach((t) => assert.ok(t.modelAnswer.trim().length > 0, t.id));
});

test('no task id collides with Lessons 01/02, distinguished by the al- prefix', () => {
  const lesson3Ids = [...AL_INTRO_TASKS, ...AL_READ_CHART_TASKS, ...AL_GROUPING_TASKS, ...AL_PERCENTAGE_POINT_TASKS, ...AL_UNSUPPORTED_CLAIM_TASKS, ...AL_WRITING_TASKS].map((t) => t.id);
  assert.ok(lesson3Ids.every((id) => id.startsWith('al-')), 'every Lesson 03 task id uses the al- prefix, distinct from pie- (Lesson 01) and yi- (Lesson 02)');
});

test('only the writing-practice tasks require English; every other task accepts Bangla or English', () => {
  for (const t of [...AL_INTRO_TASKS, ...AL_READ_CHART_TASKS, ...AL_GROUPING_TASKS, ...AL_PERCENTAGE_POINT_TASKS, ...AL_UNSUPPORTED_CLAIM_TASKS]) assert.notEqual(t.requiredLanguage, 'en', t.id);
  for (const t of AL_WRITING_TASKS) assert.equal(t.requiredLanguage, 'en', t.id);
});

test('the percentage-point tasks guard against the "percent" framing mistake', () => {
  for (const t of AL_PERCENTAGE_POINT_TASKS.slice(0, 2)) assert.ok(t.evaluationCriteria?.some((c) => /percentage points/i.test(c)), t.id);
});

// ---------------------------------------------------------------- lesson structure & routing

test('lesson is registered under its own id and routes as task1', () => {
  assert.equal(lesson.id, 'pie-chart-additional-languages-cambridge-11-t2');
  assert.equal(lesson.task, 'task1');
  assert.equal(getLesson('pie-chart-additional-languages-cambridge-11-t2'), lesson);
});

test('every chart-board step in the lesson uses the one Cambridge 11 T2 dataset — no invented or borrowed chart', () => {
  const chartSteps = lesson.steps.filter((s) => s.material?.type === 'chart-board');
  assert.ok(chartSteps.length >= 8);
  for (const s of chartSteps) {
    const m = s.material as Extract<MaterialBlock, { type: 'chart-board' }>;
    assert.equal(m.dataset.id, 'cambridge-11-t2-additional-languages', s.id);
  }
});

test('the lesson includes at least 12 interactive items across chart-board tasks and MCQ checks (Part 5 Stage 9 requirement)', () => {
  const chartSteps = lesson.steps.filter((s) => s.material?.type === 'chart-board');
  const taskCount = chartSteps.reduce((n, s) => n + (s.material as Extract<MaterialBlock, { type: 'chart-board' }>).tasks.length, 0);
  const checkCount = lesson.steps.filter((s) => s.kind === 'check').length;
  assert.ok(taskCount + checkCount >= 12, `only ${taskCount + checkCount} interactive items`);
});

test('every writing-practice task appears exactly once across the lesson', () => {
  const chartSteps = lesson.steps.filter((s) => s.material?.type === 'chart-board');
  const allTaskIds = chartSteps.flatMap((s) => (s.material as Extract<MaterialBlock, { type: 'chart-board' }>).tasks.map((t) => t.id));
  assert.equal(new Set(allTaskIds).size, allTaskIds.length, 'no task id appears twice across steps');
  for (const id of AL_WRITING_TASKS.map((t) => t.id)) assert.ok(allTaskIds.includes(id), id);
});

test('final prompt reuses the same Cambridge 11 chart, is a full 150-word Task 1 report, and never embeds a model answer', () => {
  assert.equal(lesson.finalPrompt.chartId, 'cambridge-11-t2-additional-languages');
  assert.equal(lesson.finalPrompt.minWords, 150);
  assert.ok(!lesson.finalPrompt.skillFocus);
  assert.ok(!('modelAnswer' in lesson.finalPrompt));
});

test("lesson.title stays in English ('Students Speaking Additional Languages' is a lesson name, not translated)", () => {
  assert.equal(localize('en', lesson.title), 'Students Speaking Additional Languages');
  assert.equal(localize('bn', lesson.title), 'Students Speaking Additional Languages');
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

// ---------------------------------------------------------------- Pie Charts course routing (three lessons now)

test('the Pie Charts course lists this lesson third, after Lessons 01-02 (a later lesson may extend, not shrink, this list)', () => {
  const visual = TASK1_VISUALS.find((v) => v.id === 'pie-charts');
  const ids = visual?.courseLessonIds ?? [];
  assert.deepEqual(ids.slice(0, 3), ['pie-chart-nutrients-cambridge-14-t1', 'pie-chart-yemen-italy-cambridge-9-t3', 'pie-chart-additional-languages-cambridge-11-t2']);
  assert.equal(visual?.courseLessonId, 'pie-chart-nutrients-cambridge-14-t1', 'the legacy single-id field still points at Lesson 01, unchanged');
});

test('Lessons 01 and 02 are completely untouched by this addition', () => {
  const lesson1 = getLesson('pie-chart-nutrients-cambridge-14-t1')!;
  const lesson2 = getLesson('pie-chart-yemen-italy-cambridge-9-t3')!;
  assert.equal(lesson1.finalPrompt.chartId, 'cambridge-14-t1-three-nutrients');
  assert.equal(lesson1.steps.length, 17);
  assert.equal(lesson2.finalPrompt.chartId, 'cambridge-9-t3-yemen-italy-population');
  assert.equal(lesson2.steps.length, 18);
});

test('Bar Chart Mastery and Line Graph Mastery are completely untouched by this addition', () => {
  assert.equal(getLesson('bar-chart-mastery')!.finalPrompt.chartId, 'cambridge-12-t1-physical-activity');
  assert.equal(getLesson('line-graph-mastery')!.finalPrompt.chartId, 'lg-06-independent-test');
});

console.log(`\n${passed} passed`);
