/** Tables Mastery Lesson 03 ("Three Measures, One Table"):
 * dataset integrity against the Cambridge IELTS 5 Test 4 figures, lesson
 * structure, Tables course registration (now three lessons), non-regression
 * of every other Writing Studio chart-type course and of Tables Lessons 01/02.
 * Run: npx tsx scripts/test-table-mastery-3.ts */
import assert from 'node:assert/strict';
import {
  CAMBRIDGE_5_T4_UNDERGROUND_RAILWAYS,
  TM3_BODY_PRACTICE_TASKS,
  TM3_COLUMN_TASKS,
  TM3_EXPLORE_TASKS,
  TM3_REVERSAL_TASKS,
  TM3_SELECTION_TASKS,
  TM3_UNDERSTAND_TASKS,
  TM3_UNSUPPORTED_TASKS,
  TM3_WRITING_TASKS,
} from '../lib/writing-studio/tables';
import { CHART_DATASETS, chartToTable } from '../lib/writing-studio/charts';
import { TASK1_VISUALS } from '../lib/writing-studio/content';
import { getLesson } from '../lib/writing-studio/lessons';
import { tableMasteryLesson3 as lesson } from '../lib/writing-studio/lessons/table-mastery-3';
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

const d = CAMBRIDGE_5_T4_UNDERGROUND_RAILWAYS;
const cities = ['London', 'Paris', 'Tokyo', 'Washington DC', 'Kyoto', 'Los Angeles'];
const row = (name: string) => d.series.find((s) => s.name === name)!;

// ---------------------------------------------------------------- Part 1: exact dataset

test('dataset id, kind, three columns and six cities match the canonical table exactly', () => {
  assert.equal(d.id, 'cambridge-5-t4-underground-railways');
  assert.equal(d.kind, 'table');
  assert.deepEqual(d.categories, ['Date opened', 'Kilometres of route', 'Passengers per year']);
  assert.deepEqual(d.columnUnits, ['', ' km', ' million']);
  assert.equal(d.rowHeader, 'City');
  assert.deepEqual(d.plainNumberColumns, [0]);
  assert.deepEqual(d.series.map((s) => s.name), cities);
});

test('every city\'s three figures match the Cambridge IELTS 5 source exactly (no rounding)', () => {
  assert.deepEqual(row('London').values, [1863, 394, 775]);
  assert.deepEqual(row('Paris').values, [1900, 199, 1191]);
  assert.deepEqual(row('Tokyo').values, [1927, 155, 1927]);
  assert.deepEqual(row('Washington DC').values, [1976, 126, 144]);
  assert.deepEqual(row('Kyoto').values, [1981, 11, 45]);
  assert.deepEqual(row('Los Angeles').values, [2001, 28, 50]);
});

test('London has the oldest date and the longest route, but is NOT the highest-passenger city (the central teaching point)', () => {
  const oldest = cities.reduce((best, c) => (row(c).values[0] < row(best).values[0] ? c : best));
  const longest = cities.reduce((best, c) => (row(c).values[1] > row(best).values[1] ? c : best));
  const mostPassengers = cities.reduce((best, c) => (row(c).values[2] > row(best).values[2] ? c : best));
  assert.equal(oldest, 'London');
  assert.equal(longest, 'London');
  assert.equal(mostPassengers, 'Tokyo');
  assert.notEqual(longest, mostPassengers);
});

test('Kyoto is the one city where the shortest route and the fewest passengers genuinely agree', () => {
  const shortest = cities.reduce((best, c) => (row(c).values[1] < row(best).values[1] ? c : best));
  const fewestPassengers = cities.reduce((best, c) => (row(c).values[2] < row(best).values[2] ? c : best));
  assert.equal(shortest, 'Kyoto');
  assert.equal(fewestPassengers, 'Kyoto');
});

test('Los Angeles has the newest system (the latest date)', () => {
  const newest = cities.reduce((best, c) => (row(c).values[0] > row(best).values[0] ? c : best));
  assert.equal(newest, 'Los Angeles');
});

test('Tokyo carries far more passengers than London despite a shorter route (ranking reversal)', () => {
  assert.ok(row('Tokyo').values[1] < row('London').values[1]);
  assert.ok(row('Tokyo').values[2] > row('London').values[2]);
});

test('chartToTable produces a correctly-labelled plain-table shape for the AI evaluator context', () => {
  const t = chartToTable(d);
  assert.equal(t.caption, d.title);
  assert.deepEqual(t.headers, ['', ...cities]);
  assert.equal(t.rows.length, 3);
  assert.equal(t.rows[0][0], 'Date opened');
});

test('the dataset is registered under its own id in CHART_DATASETS', () => {
  assert.equal(CHART_DATASETS['cambridge-5-t4-underground-railways'], d);
});

// ---------------------------------------------------------------- Part 2: task banks

test('every task bank has unique, tm3-prefixed ids and sequential order within its own array', () => {
  const banks = [TM3_UNDERSTAND_TASKS, TM3_EXPLORE_TASKS, TM3_COLUMN_TASKS, TM3_REVERSAL_TASKS, TM3_SELECTION_TASKS, TM3_UNSUPPORTED_TASKS, TM3_WRITING_TASKS, TM3_BODY_PRACTICE_TASKS];
  const allIds = new Set<string>();
  for (const bank of banks) {
    bank.forEach((t, i) => {
      assert.ok(t.id.startsWith('tm3-'), `task id "${t.id}" missing the tm3- prefix`);
      assert.equal(t.order, i + 1, `task "${t.id}" has order ${t.order}, expected ${i + 1}`);
      assert.ok(!allIds.has(t.id), `duplicate task id "${t.id}"`);
      allIds.add(t.id);
    });
  }
});

test('writing tasks require English; every other task bank is left as the default (bn-or-en) chart-understanding check', () => {
  for (const t of TM3_WRITING_TASKS) assert.equal(t.requiredLanguage, 'en');
  for (const t of [...TM3_UNDERSTAND_TASKS, ...TM3_EXPLORE_TASKS, ...TM3_COLUMN_TASKS, ...TM3_REVERSAL_TASKS, ...TM3_SELECTION_TASKS, ...TM3_UNSUPPORTED_TASKS, ...TM3_BODY_PRACTICE_TASKS]) {
    assert.ok(t.requiredLanguage === undefined, `task "${t.id}" unexpectedly sets requiredLanguage`);
  }
});

test('the "million unit" guard correctly states 1,927 million, not 1,927 people', () => {
  const t = TM3_UNDERSTAND_TASKS.find((t) => t.id === 'tm3-understand-units')!;
  assert.ok(/1927 million|1,927 million/i.test(t.modelAnswer));
});

test('the "date is not an age" guard correctly answers "No"', () => {
  const t = TM3_UNDERSTAND_TASKS.find((t) => t.id === 'tm3-understand-date-not-age')!;
  assert.ok(/^no\b/i.test(t.modelAnswer));
});

test('the London-vs-Tokyo ranking-reversal guard correctly answers "No"', () => {
  const t = TM3_REVERSAL_TASKS.find((t) => t.id === 'tm3-reversal-london-tokyo')!;
  assert.ok(/^no\b/i.test(t.modelAnswer));
});

test('the causal-claim unsupported-claim guards correctly answer "No"', () => {
  for (const id of ['tm3-sel-invalid-causal', 'tm3-sel-invalid-efficiency', 'tm3-unsupported-cause-passengers']) {
    const t = [...TM3_SELECTION_TASKS, ...TM3_UNSUPPORTED_TASKS].find((t) => t.id === id)!;
    assert.ok(/^no\b/i.test(t.modelAnswer), `task "${id}" model answer does not start with "No": "${t.modelAnswer}"`);
  }
});

test('the body-practice bank catches longest-route-called-busiest, dropped "million" unit, city/figure mismatch, invented cause, and date-as-age', () => {
  const ids = TM3_BODY_PRACTICE_TASKS.map((t) => t.id);
  assert.deepEqual(ids, [
    'tm3-body-longest-is-busiest',
    'tm3-body-millions-as-units',
    'tm3-body-wrong-city-figure',
    'tm3-body-causal-claim',
    'tm3-body-date-as-age',
  ]);
});

test('at least one column task exists for the oldest/newest and the longest/shortest route and the most/fewest passengers', () => {
  const prompts = TM3_COLUMN_TASKS.map((t) => localize('en', t.prompt).toUpperCase());
  assert.ok(prompts.some((p) => p.includes('OLDEST')));
  assert.ok(prompts.some((p) => p.includes('NEWEST')));
  assert.ok(prompts.some((p) => p.includes('LONGEST')));
  assert.ok(prompts.some((p) => p.includes('SHORTEST')));
  assert.ok(prompts.some((p) => p.includes('MOST')));
  assert.ok(prompts.some((p) => p.includes('FEWEST')));
});

test('the two writing tasks (introduction, overview) belong in the right part of a response', () => {
  assert.equal(TM3_WRITING_TASKS[0].belongsIn, 'introduction');
  assert.equal(TM3_WRITING_TASKS[1].belongsIn, 'overview');
});

// ---------------------------------------------------------------- Part 3: lesson structure

test('the lesson is registered under its own id and resolvable via getLesson', () => {
  assert.equal(getLesson('table-underground-railways-cambridge-5-t4'), lesson);
});

test('the lesson has a sensible step count (14-16) and ends on an independent step', () => {
  assert.ok(lesson.steps.length >= 14 && lesson.steps.length <= 16, `expected 14-16 steps, got ${lesson.steps.length}`);
  assert.equal(lesson.steps[lesson.steps.length - 1].kind, 'independent');
});

test('every guided step carrying a chart-board material references the real Cambridge 5 dataset, never a borrowed one', () => {
  for (const step of lesson.steps) {
    if (step.material?.type === 'chart-board') {
      assert.equal((step.material as Extract<MaterialBlock, { type: 'chart-board' }>).dataset.id, 'cambridge-5-t4-underground-railways', `step "${step.id}" uses the wrong dataset`);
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

test('the model answer never says "graph" and never drops the "million" unit on a passenger figure', () => {
  const step = lesson.steps.find((s) => s.id === 'model-answer')!;
  const material = step.material as Extract<MaterialBlock, { type: 'text' }>;
  const text = material.paragraphs.filter((p) => typeof p === 'string').join(' ');
  assert.ok(!/graph/i.test(text), `model answer text unexpectedly contains "graph": "${text}"`);
  assert.ok(/1,927 million|1927 million/.test(text), 'model answer does not keep the "million" unit on Tokyo\'s passenger figure');
});

test('the model answer states the central London-vs-Tokyo reversal and the Kyoto agreement explicitly', () => {
  const step = lesson.steps.find((s) => s.id === 'model-answer')!;
  const material = step.material as Extract<MaterialBlock, { type: 'text' }>;
  const text = material.paragraphs.filter((p) => typeof p === 'string').join(' ');
  assert.ok(/London has both the oldest and the longest/i.test(text));
  assert.ok(/Kyoto.*shortest route and the fewest passengers coincide/i.test(text));
});

test('the model answer never invents a cause for any figure (no "because"/"due to"/"caused by" tied to a difference)', () => {
  const step = lesson.steps.find((s) => s.id === 'model-answer')!;
  const material = step.material as Extract<MaterialBlock, { type: 'text' }>;
  const text = material.paragraphs.filter((p) => typeof p === 'string').join(' ');
  assert.ok(!/\bbecause\b|\bdue to\b|\bcaused by\b/i.test(text), `model answer unexpectedly states a cause: "${text}"`);
});

test('the final independent task reuses the same Cambridge 5 table, requires 150+ words, and the real instructions wording', () => {
  assert.equal(lesson.finalPrompt.chartId, 'cambridge-5-t4-underground-railways');
  assert.equal(lesson.finalPrompt.minWords, 150);
  assert.ok(/underground railway systems in six cities/i.test(localize('en', lesson.finalPrompt.instructions)));
});

test('the vocab step lists real comparison expressions used correctly in context', () => {
  const step = lesson.steps.find((s) => s.id === 'comparison-language')!;
  const material = step.material as Extract<MaterialBlock, { type: 'vocab' }>;
  assert.ok(material.items.length >= 5);
  assert.ok(material.items.some((i) => /despite having a shorter route/.test(i.phrase)));
});

// ---------------------------------------------------------------- Part 4: Tables course registration

test('Tables lists this lesson as the third of its courseLessonIds', () => {
  const tables = TASK1_VISUALS.find((a) => a.id === 'tables')!;
  assert.equal(tables.courseLessonId, 'table-consumer-spending-cambridge-7-t1', 'Lesson 01 must remain first/default');
  assert.ok(tables.courseLessonIds?.includes('table-underground-railways-cambridge-5-t4'));
  assert.equal(tables.courseLessonIds?.[2], 'table-underground-railways-cambridge-5-t4', 'Lesson 03 must be third in the list');
});

test('chartTypeState still reports Tables as a real course', () => {
  const tables = TASK1_VISUALS.find((a) => a.id === 'tables')!;
  assert.equal(chartTypeState(tables), 'course');
});

// ---------------------------------------------------------------- Part 5: non-regression

test('non-regression: Tables Lessons 01 and 02 are completely untouched by this addition', () => {
  const l1 = getLesson('table-consumer-spending-cambridge-7-t1')!;
  assert.equal(l1.steps.length, 15);
  assert.equal(l1.finalPrompt.chartId, 'cambridge-7-t1-consumer-spending');
  const l2 = getLesson('table-family-poverty-cambridge-4-t1')!;
  assert.equal(l2.finalPrompt.chartId, 'cambridge-4-t1-family-poverty');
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
