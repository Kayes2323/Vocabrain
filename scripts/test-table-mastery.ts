/** Tables Mastery Lesson 01 ("Reading and Comparing Data in Tables"):
 * dataset integrity against the Cambridge IELTS 7 Test 1 figures, lesson
 * structure, Tables course registration, non-regression of every other
 * Writing Studio chart-type course.
 * Run: npx tsx scripts/test-table-mastery.ts */
import assert from 'node:assert/strict';
import {
  CAMBRIDGE_7_T1_CONSUMER_SPENDING,
  TM_BODY_PRACTICE_TASKS,
  TM_COLUMN_TASKS,
  TM_EXPLORE_TASKS,
  TM_ROW_TASKS,
  TM_SELECTION_TASKS,
  TM_UNDERSTAND_TASKS,
  TM_UNSUPPORTED_TASKS,
  TM_WRITING_TASKS,
} from '../lib/writing-studio/tables';
import { CHART_DATASETS, chartToTable } from '../lib/writing-studio/charts';
import { TASK1_VISUALS } from '../lib/writing-studio/content';
import { getLesson } from '../lib/writing-studio/lessons';
import { tableMasteryLesson as lesson } from '../lib/writing-studio/lessons/table-mastery';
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

const d = CAMBRIDGE_7_T1_CONSUMER_SPENDING;
const countries = ['Ireland', 'Italy', 'Spain', 'Sweden', 'Turkey'];
const row = (name: string) => d.series.find((s) => s.name === name)!;
const colIndex = (cat: string) => d.categories.indexOf(cat);

// ---------------------------------------------------------------- Part 1: exact dataset

test('dataset id, kind, three categories and five countries match the canonical table exactly', () => {
  assert.equal(d.id, 'cambridge-7-t1-consumer-spending');
  assert.equal(d.kind, 'table');
  assert.deepEqual(d.categories, ['Food/Drinks/Tobacco', 'Clothing/Footwear', 'Leisure/Education']);
  assert.equal(d.unit, '%');
  assert.deepEqual(d.series.map((s) => s.name), countries);
});

test('every country\'s values match the supplied table exactly (no rounding)', () => {
  assert.deepEqual(row('Ireland').values, [28.91, 6.43, 2.21]);
  assert.deepEqual(row('Italy').values, [16.36, 9.00, 3.20]);
  assert.deepEqual(row('Spain').values, [18.80, 6.51, 1.98]);
  assert.deepEqual(row('Sweden').values, [15.77, 5.40, 3.22]);
  assert.deepEqual(row('Turkey').values, [32.14, 6.63, 4.35]);
});

test('Food/Drinks/Tobacco is the largest category in every single country (real pattern, not asserted blindly)', () => {
  const i = colIndex('Food/Drinks/Tobacco');
  for (const c of countries) {
    const v = row(c).values;
    assert.ok(v[i] > v[(i + 1) % 3] && v[i] > v[(i + 2) % 3], `${c}: food/drinks/tobacco is not the largest of its own three figures`);
  }
});

test('Leisure/Education is the smallest category in every single country', () => {
  const i = colIndex('Leisure/Education');
  for (const c of countries) {
    const v = row(c).values;
    assert.ok(v[i] < v[(i + 1) % 3] && v[i] < v[(i + 2) % 3], `${c}: leisure/education is not the smallest of its own three figures`);
  }
});

test('column extremes match the real figures: Turkey highest food (32.14) and leisure (4.35); Italy highest clothing (9.00); Sweden lowest food (15.77) and clothing (5.40); Spain lowest leisure (1.98)', () => {
  const highest = (cat: string) => countries.reduce((best, c) => (row(c).values[colIndex(cat)] > row(best).values[colIndex(cat)] ? c : best));
  const lowest = (cat: string) => countries.reduce((best, c) => (row(c).values[colIndex(cat)] < row(best).values[colIndex(cat)] ? c : best));
  assert.equal(highest('Food/Drinks/Tobacco'), 'Turkey');
  assert.equal(lowest('Food/Drinks/Tobacco'), 'Sweden');
  assert.equal(highest('Clothing/Footwear'), 'Italy');
  assert.equal(lowest('Clothing/Footwear'), 'Sweden');
  assert.equal(highest('Leisure/Education'), 'Turkey');
  assert.equal(lowest('Leisure/Education'), 'Spain');
});

test('chartToTable produces a correctly-labelled plain-table shape for the AI evaluator context', () => {
  const t = chartToTable(d);
  assert.equal(t.caption, d.title);
  assert.deepEqual(t.headers, ['', ...countries]);
  assert.equal(t.rows.length, 3);
  assert.equal(t.rows[0][0], 'Food/Drinks/Tobacco');
});

test('the dataset is registered under its own id in CHART_DATASETS', () => {
  assert.equal(CHART_DATASETS['cambridge-7-t1-consumer-spending'], d);
});

// ---------------------------------------------------------------- Part 2: task banks

test('every task bank has unique, tm-prefixed ids and sequential order within its own array', () => {
  const banks = [TM_UNDERSTAND_TASKS, TM_EXPLORE_TASKS, TM_ROW_TASKS, TM_COLUMN_TASKS, TM_SELECTION_TASKS, TM_UNSUPPORTED_TASKS, TM_WRITING_TASKS, TM_BODY_PRACTICE_TASKS];
  const allIds = new Set<string>();
  for (const bank of banks) {
    bank.forEach((t, i) => {
      assert.ok(t.id.startsWith('tm-'), `task id "${t.id}" missing the tm- prefix`);
      assert.equal(t.order, i + 1, `task "${t.id}" has order ${t.order}, expected ${i + 1}`);
      assert.ok(!allIds.has(t.id), `duplicate task id "${t.id}"`);
      allIds.add(t.id);
    });
  }
});

test('writing tasks require English; every other task bank is left as the default (bn-or-en) chart-understanding check', () => {
  for (const t of TM_WRITING_TASKS) assert.equal(t.requiredLanguage, 'en');
  for (const t of [...TM_UNDERSTAND_TASKS, ...TM_EXPLORE_TASKS, ...TM_ROW_TASKS, ...TM_COLUMN_TASKS, ...TM_SELECTION_TASKS, ...TM_UNSUPPORTED_TASKS, ...TM_BODY_PRACTICE_TASKS]) {
    assert.ok(t.requiredLanguage === undefined, `task "${t.id}" unexpectedly sets requiredLanguage`);
  }
});

test('the money-unsupported-claim guard task has a correct answer that starts with "No"', () => {
  const t = TM_UNSUPPORTED_TASKS.find((t) => t.id === 'tm-unsupported-money')!;
  assert.ok(/^no\b/i.test(t.modelAnswer), `task "${t.id}" model answer does not start with "No": "${t.modelAnswer}"`);
});

test('the people-vs-money guard task correctly answers "money/expenditure", never "people"', () => {
  const t = TM_UNSUPPORTED_TASKS.find((t) => t.id === 'tm-unsupported-people')!;
  assert.ok(/money|expenditure/i.test(t.modelAnswer) && !/^the percentage of people/i.test(t.modelAnswer));
});

test('the money-vs-percentage and people-vs-money unsupported-claim tasks exist and target the real misconceptions', () => {
  assert.ok(TM_UNSUPPORTED_TASKS.some((t) => /actual amount of money/i.test(localize('en', t.prompt))));
  assert.ok(TM_UNSUPPORTED_TASKS.some((t) => /percentage of people/i.test(localize('en', t.prompt))));
});

test('the "not actual money" understanding check is present among the concept tasks', () => {
  assert.ok(TM_UNDERSTAND_TASKS.some((t) => /^false\b/i.test(t.modelAnswer)));
});

test('at least one column task exists for every (category, extreme) pair the course teaches', () => {
  const prompts = TM_COLUMN_TASKS.map((t) => localize('en', t.prompt));
  for (const cat of d.categories) {
    for (const extreme of ['highest', 'lowest']) {
      assert.ok(prompts.some((p) => p.includes(cat.split('/')[0]) && p.toLowerCase().includes(extreme)), `missing a ${extreme} task for ${cat}`);
    }
  }
});

test('the two writing tasks (introduction, overview) belong in the right part of a response', () => {
  assert.equal(TM_WRITING_TASKS[0].belongsIn, 'introduction');
  assert.equal(TM_WRITING_TASKS[1].belongsIn, 'overview');
});

// ---------------------------------------------------------------- Part 3: lesson structure

test('the lesson is registered under its own id and resolvable via getLesson', () => {
  assert.equal(getLesson('table-consumer-spending-cambridge-7-t1'), lesson);
});

test('the lesson has a sensible step count (14-16) and ends on an independent step', () => {
  assert.ok(lesson.steps.length >= 14 && lesson.steps.length <= 16, `expected 14-16 steps, got ${lesson.steps.length}`);
  assert.equal(lesson.steps[lesson.steps.length - 1].kind, 'independent');
});

test('every guided step carrying a chart-board material references the real Cambridge 7 dataset, never a borrowed one', () => {
  for (const step of lesson.steps) {
    if (step.material?.type === 'chart-board') {
      assert.equal((step.material as Extract<MaterialBlock, { type: 'chart-board' }>).dataset.id, 'cambridge-7-t1-consumer-spending', `step "${step.id}" uses the wrong dataset`);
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

test('the model answer never claims an actual amount of money and never says "graph"', () => {
  const step = lesson.steps.find((s) => s.id === 'model-answer')!;
  const material = step.material as Extract<MaterialBlock, { type: 'text' }>;
  const text = material.paragraphs.filter((p) => typeof p === 'string').join(' ');
  assert.ok(!/\$|graph/i.test(text), `model answer text unexpectedly contains a money sign or "graph": "${text}"`);
});

test('the final independent task reuses the same Cambridge 7 table, requires 150+ words, and the real instructions wording', () => {
  assert.equal(lesson.finalPrompt.chartId, 'cambridge-7-t1-consumer-spending');
  assert.equal(lesson.finalPrompt.minWords, 150);
  assert.ok(/consumer spending on different items in five different countries in 2002/.test(localize('en', lesson.finalPrompt.instructions)));
});

test('the vocab step lists real comparison expressions used correctly in context', () => {
  const step = lesson.steps.find((s) => s.id === 'comparison-language')!;
  const material = step.material as Extract<MaterialBlock, { type: 'vocab' }>;
  assert.ok(material.items.length >= 5);
  assert.ok(material.items.some((i) => /respectively/.test(i.phrase)));
});

// ---------------------------------------------------------------- Part 4: Tables course registration

test('Tables is registered in TASK1_VISUALS with this lesson as its first/default course lesson', () => {
  const tables = TASK1_VISUALS.find((a) => a.id === 'tables')!;
  assert.equal(tables.courseLessonId, 'table-consumer-spending-cambridge-7-t1');
  assert.ok(tables.courseLessonIds?.includes('table-consumer-spending-cambridge-7-t1'));
  assert.equal(tables.courseLessonIds?.[0], 'table-consumer-spending-cambridge-7-t1', 'Lesson 01 must stay first in the list');
});

test('chartTypeState reports Tables as a real course now that the lesson is registered', () => {
  const tables = TASK1_VISUALS.find((a) => a.id === 'tables')!;
  assert.equal(chartTypeState(tables), 'course');
});

// ---------------------------------------------------------------- Part 5: non-regression of every other course

test('non-regression: every other chart-type course still has its registered lesson(s) resolvable', () => {
  for (const area of TASK1_VISUALS) {
    if (area.id === 'tables') continue;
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
