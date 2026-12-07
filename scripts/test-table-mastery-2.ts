/** Tables Mastery Lesson 02 ("Rates and Headcounts in the Same Table"):
 * dataset integrity against the Cambridge IELTS 4 Test 1 figures, lesson
 * structure, Tables course registration (now two lessons), non-regression
 * of every other Writing Studio chart-type course and of Tables Lesson 01.
 * Run: npx tsx scripts/test-table-mastery-2.ts */
import assert from 'node:assert/strict';
import {
  CAMBRIDGE_4_T1_FAMILY_POVERTY,
  TM2_BODY_PRACTICE_TASKS,
  TM2_COLUMN_TASKS,
  TM2_EXPLORE_TASKS,
  TM2_ROW_TASKS,
  TM2_SELECTION_TASKS,
  TM2_UNDERSTAND_TASKS,
  TM2_UNSUPPORTED_TASKS,
  TM2_WRITING_TASKS,
} from '../lib/writing-studio/tables';
import { CHART_DATASETS, chartToTable } from '../lib/writing-studio/charts';
import { TASK1_VISUALS } from '../lib/writing-studio/content';
import { getLesson } from '../lib/writing-studio/lessons';
import { tableMasteryLesson2 as lesson } from '../lib/writing-studio/lessons/table-mastery-2';
import { chartTypeState } from '../lib/writing-studio/navigation';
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

const d = CAMBRIDGE_4_T1_FAMILY_POVERTY;
const households = ['Single aged person', 'Aged couple', 'Single, no children', 'Couple, no children', 'Sole parent', 'Couple with children', 'All households'];
const row = (name: string) => d.series.find((s) => s.name === name)!;

// ---------------------------------------------------------------- Part 1: exact dataset

test('dataset id, kind, two columns and seven rows (six household types + all households) match the canonical table exactly', () => {
  assert.equal(d.id, 'cambridge-4-t1-family-poverty');
  assert.equal(d.kind, 'table');
  assert.deepEqual(d.categories, ['Poverty rate', 'People in poverty']);
  assert.deepEqual(d.columnUnits, ['%', '']);
  assert.equal(d.rowHeader, 'Family type');
  assert.deepEqual(d.series.map((s) => s.name), households);
});

test('every household\'s rate and headcount match the Cambridge IELTS 4 source exactly (no rounding)', () => {
  assert.deepEqual(row('Single aged person').values, [6, 54000]);
  assert.deepEqual(row('Aged couple').values, [4, 48000]);
  assert.deepEqual(row('Single, no children').values, [19, 359000]);
  assert.deepEqual(row('Couple, no children').values, [7, 211000]);
  assert.deepEqual(row('Sole parent').values, [21, 232000]);
  assert.deepEqual(row('Couple with children').values, [12, 933000]);
  assert.deepEqual(row('All households').values, [11, 1837000]);
});

test('the six household headcounts sum exactly to the "All households" headcount (proves the counts are people, mutually exclusive and exhaustive)', () => {
  const six = households.filter((h) => h !== 'All households');
  const sum = six.reduce((total, h) => total + row(h).values[1], 0);
  assert.equal(sum, row('All households').values[1]);
});

test('the six household rates do NOT sum to 100% or to the "All households" rate (proves the rate is each group\'s own, not a share of the poor population)', () => {
  const six = households.filter((h) => h !== 'All households');
  const sum = six.reduce((total, h) => total + row(h).values[0], 0);
  assert.notEqual(sum, 100);
  assert.notEqual(sum, row('All households').values[0]);
});

test('the rate leader and the count leader are different household types (the central teaching point)', () => {
  const six = households.filter((h) => h !== 'All households');
  const highestRate = six.reduce((best, h) => (row(h).values[0] > row(best).values[0] ? h : best));
  const highestCount = six.reduce((best, h) => (row(h).values[1] > row(best).values[1] ? h : best));
  assert.equal(highestRate, 'Sole parent');
  assert.equal(highestCount, 'Couple with children');
  assert.notEqual(highestRate, highestCount);
});

test('the two aged household types hold the two lowest figures on both measures', () => {
  const six = households.filter((h) => h !== 'All households');
  const lowestRate = six.reduce((best, h) => (row(h).values[0] < row(best).values[0] ? h : best));
  const lowestCount = six.reduce((best, h) => (row(h).values[1] < row(best).values[1] ? h : best));
  assert.equal(lowestRate, 'Aged couple');
  assert.equal(lowestCount, 'Aged couple');
});

test('chartToTable produces a correctly-labelled plain-table shape for the AI evaluator context', () => {
  const t = chartToTable(d);
  assert.equal(t.caption, d.title);
  assert.deepEqual(t.headers, ['', ...households]);
  assert.equal(t.rows.length, 2);
  assert.equal(t.rows[0][0], 'Poverty rate');
});

test('the dataset is registered under its own id in CHART_DATASETS', () => {
  assert.equal(CHART_DATASETS['cambridge-4-t1-family-poverty'], d);
});

// ---------------------------------------------------------------- Part 2: task banks

test('every task bank has unique, tm2-prefixed ids and sequential order within its own array', () => {
  const banks = [TM2_UNDERSTAND_TASKS, TM2_EXPLORE_TASKS, TM2_ROW_TASKS, TM2_COLUMN_TASKS, TM2_SELECTION_TASKS, TM2_UNSUPPORTED_TASKS, TM2_WRITING_TASKS, TM2_BODY_PRACTICE_TASKS];
  const allIds = new Set<string>();
  for (const bank of banks) {
    bank.forEach((t, i) => {
      assert.ok(t.id.startsWith('tm2-'), `task id "${t.id}" missing the tm2- prefix`);
      assert.equal(t.order, i + 1, `task "${t.id}" has order ${t.order}, expected ${i + 1}`);
      assert.ok(!allIds.has(t.id), `duplicate task id "${t.id}"`);
      allIds.add(t.id);
    });
  }
});

test('writing tasks require English; every other task bank is left as the default (bn-or-en) chart-understanding check', () => {
  for (const t of TM2_WRITING_TASKS) assert.equal(t.requiredLanguage, 'en');
  for (const t of [...TM2_UNDERSTAND_TASKS, ...TM2_EXPLORE_TASKS, ...TM2_ROW_TASKS, ...TM2_COLUMN_TASKS, ...TM2_SELECTION_TASKS, ...TM2_UNSUPPORTED_TASKS, ...TM2_BODY_PRACTICE_TASKS]) {
    assert.ok(t.requiredLanguage === undefined, `task "${t.id}" unexpectedly sets requiredLanguage`);
  }
});

test('the "people, not families" guard task correctly answers "people", never "families"', () => {
  const t = TM2_UNDERSTAND_TASKS.find((t) => t.id === 'tm2-understand-people-not-families')!;
  assert.ok(/^people\b/i.test(t.modelAnswer), `task "${t.id}" model answer does not start with "People": "${t.modelAnswer}"`);
});

test('the "not the average" unsupported-claim guard correctly answers "No"', () => {
  const t = TM2_UNSUPPORTED_TASKS.find((t) => t.id === 'tm2-unsupported-average')!;
  assert.ok(/^no\b/i.test(t.modelAnswer), `task "${t.id}" model answer does not start with "No": "${t.modelAnswer}"`);
});

test('the causal-claim unsupported-claim guard correctly answers "No"', () => {
  const t = TM2_UNSUPPORTED_TASKS.find((t) => t.id === 'tm2-unsupported-cause')!;
  assert.ok(/^no\b/i.test(t.modelAnswer));
});

test('at least one column task exists for the highest and lowest of both the rate and the count', () => {
  const prompts = TM2_COLUMN_TASKS.map((t) => localize('en', t.prompt).toLowerCase());
  assert.ok(prompts.some((p) => p.includes('rate') && p.includes('highest')));
  assert.ok(prompts.some((p) => p.includes('rate') && p.includes('lowest')));
  assert.ok(prompts.some((p) => p.includes('headcount') && p.includes('highest')));
  assert.ok(prompts.some((p) => p.includes('headcount') && p.includes('lowest')));
});

test('the two writing tasks (introduction, overview) belong in the right part of a response', () => {
  assert.equal(TM2_WRITING_TASKS[0].belongsIn, 'introduction');
  assert.equal(TM2_WRITING_TASKS[1].belongsIn, 'overview');
});

// ---------------------------------------------------------------- Part 3: lesson structure

test('the lesson is registered under its own id and resolvable via getLesson', () => {
  assert.equal(getLesson('table-family-poverty-cambridge-4-t1'), lesson);
});

test('the lesson has a sensible step count (14-16) and ends on an independent step', () => {
  assert.ok(lesson.steps.length >= 14 && lesson.steps.length <= 16, `expected 14-16 steps, got ${lesson.steps.length}`);
  assert.equal(lesson.steps[lesson.steps.length - 1].kind, 'independent');
});

test('every guided step carrying a chart-board material references the real Cambridge 4 dataset, never a borrowed one', () => {
  for (const step of lesson.steps) {
    if (step.material?.type === 'chart-board') {
      assert.equal((step.material as Extract<MaterialBlock, { type: 'chart-board' }>).dataset.id, 'cambridge-4-t1-family-poverty', `step "${step.id}" uses the wrong dataset`);
    }
  }
});

test('the model answer step quotes an honest, machine-counted word count', () => {
  const step = lesson.steps.find((s) => s.id === 'model-answer')!;
  assert.equal(step.kind, 'review');
  const material = step.material as Extract<MaterialBlock, { type: 'text' }>;
  const answerParagraphs = material.paragraphs.filter((p) => typeof p === 'string') as string[];
  const words = answerParagraphs.join(' ').trim().split(/\s+/).length;
  const claimed = material.paragraphs.map((p) => localize('en', p)).join(' ').match(/Word count:\s*(\d+)/);
  assert.ok(claimed, 'model-answer step does not quote a word count');
  assert.equal(Number(claimed![1]), words, `claimed word count ${claimed![1]} does not match the real count ${words}`);
});

test('the model answer never says "graph" and never calls a headcount a count of families/households', () => {
  const step = lesson.steps.find((s) => s.id === 'model-answer')!;
  const material = step.material as Extract<MaterialBlock, { type: 'text' }>;
  const text = material.paragraphs.filter((p) => typeof p === 'string').join(' ');
  assert.ok(!/graph/i.test(text), `model answer text unexpectedly contains "graph": "${text}"`);
  assert.ok(!/\d[\d,]*\s*(families|households)\b/i.test(text), `model answer text attaches a count to "families"/"households": "${text}"`);
});

test('the model answer states the central rate-vs-count contrast explicitly', () => {
  const step = lesson.steps.find((s) => s.id === 'model-answer')!;
  const material = step.material as Extract<MaterialBlock, { type: 'text' }>;
  const text = material.paragraphs.filter((p) => typeof p === 'string').join(' ');
  assert.ok(/sole[- ]parent households recorded the highest poverty rate/i.test(text));
  assert.ok(/couples with children.*largest number of people/i.test(text));
});

test('the final independent task reuses the same Cambridge 4 table, requires 150+ words, and the real instructions wording', () => {
  assert.equal(lesson.finalPrompt.chartId, 'cambridge-4-t1-family-poverty');
  assert.equal(lesson.finalPrompt.minWords, 150);
  assert.ok(/proportion of different categories of families living in poverty in Australia in 1999/.test(localize('en', lesson.finalPrompt.instructions)));
});

test('the vocab step lists real comparison expressions used correctly in context', () => {
  const step = lesson.steps.find((s) => s.id === 'comparison-language')!;
  const material = step.material as Extract<MaterialBlock, { type: 'vocab' }>;
  assert.ok(material.items.length >= 5);
  assert.ok(material.items.some((i) => /despite a lower rate/.test(i.phrase)));
});

// ---------------------------------------------------------------- Part 4: Tables course registration

test('Tables lists this lesson as the second of its courseLessonIds', () => {
  const tables = TASK1_VISUALS.find((a) => a.id === 'tables')!;
  assert.equal(tables.courseLessonId, 'table-consumer-spending-cambridge-7-t1', 'Lesson 01 must remain first/default');
  assert.ok(tables.courseLessonIds?.includes('table-family-poverty-cambridge-4-t1'));
  assert.equal(tables.courseLessonIds?.[1], 'table-family-poverty-cambridge-4-t1', 'Lesson 02 must stay second in the list');
});

test('chartTypeState still reports Tables as a real course', () => {
  const tables = TASK1_VISUALS.find((a) => a.id === 'tables')!;
  assert.equal(chartTypeState(tables), 'course');
});

// ---------------------------------------------------------------- Part 5: non-regression

test('non-regression: Tables Lesson 01 is completely untouched by this addition', () => {
  const l1 = getLesson('table-consumer-spending-cambridge-7-t1')!;
  assert.equal(l1.steps.length, 15);
  assert.equal(l1.finalPrompt.chartId, 'cambridge-7-t1-consumer-spending');
});

test('non-regression: every other chart-type course still has its registered lesson(s) resolvable', () => {
  for (const area of TASK1_VISUALS) {
    for (const id of area.courseLessonIds ?? (area.courseLessonId ? [area.courseLessonId] : [])) {
      assert.ok(getLesson(id), `lesson "${id}" for chart type "${area.id}" is no longer resolvable`);
    }
  }
});

test('non-regression: Line Graphs, Bar Charts and Pie Charts are still marked as courses', () => {
  for (const id of ['line-graphs', 'bar-charts', 'pie-charts']) {
    assert.equal(chartTypeState(TASK1_VISUALS.find((a) => a.id === id)!), 'course');
  }
});

test('non-regression: Mixed Charts, Maps and Process Diagrams are still honest previews', () => {
  for (const id of ['mixed-charts', 'maps', 'process-diagrams']) {
    assert.equal(chartTypeState(TASK1_VISUALS.find((a) => a.id === id)!), 'preview');
  }
});

console.log(`\n${passed} tests passed`);
