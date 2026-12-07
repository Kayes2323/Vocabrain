/** Tables Mastery Lesson 04 ("Three Tables, One Story"): dataset integrity
 * against the Cambridge IELTS 20 Test 1 figures (three real tables plus one
 * Mino-convenience combined view), arithmetic cross-checks, the central
 * share-vs-population divergence, lesson structure, Tables course
 * registration (now four lessons), non-regression of every other Writing
 * Studio chart-type course and of Tables Lessons 01/02/03.
 * Run: npx tsx scripts/test-table-mastery-4.ts */
import assert from 'node:assert/strict';
import {
  CAMBRIDGE_20_T1_NYC_MANHATTAN_POPULATION,
  CAMBRIDGE_20_T1_NYC_OTHER_DISTRICTS_POPULATION,
  CAMBRIDGE_20_T1_NYC_POPULATION_COMBINED,
  CAMBRIDGE_20_T1_NYC_TOTAL_POPULATION,
  TM4_BODY_PRACTICE_TASKS,
  TM4_CROSSCHECK_TASKS,
  TM4_EXPLORE_TABLE1_TASKS,
  TM4_EXPLORE_TABLE2_TASKS,
  TM4_EXPLORE_TABLE3_TASKS,
  TM4_REVERSAL_TASKS,
  TM4_SELECTION_TASKS,
  TM4_UNDERSTAND_TASKS,
  TM4_UNSUPPORTED_TASKS,
  TM4_WRITING_TASKS,
} from '../lib/writing-studio/tables';
import { CHART_DATASETS } from '../lib/writing-studio/charts';
import { TASK1_VISUALS } from '../lib/writing-studio/content';
import { getLesson } from '../lib/writing-studio/lessons';
import { tableMasteryLesson4 as lesson } from '../lib/writing-studio/lessons/table-mastery-4';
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

const total = CAMBRIDGE_20_T1_NYC_TOTAL_POPULATION;
const mh = CAMBRIDGE_20_T1_NYC_MANHATTAN_POPULATION;
const other = CAMBRIDGE_20_T1_NYC_OTHER_DISTRICTS_POPULATION;
const combined = CAMBRIDGE_20_T1_NYC_POPULATION_COMBINED;
const years = ['1800', '1900', '2000'];
const totalRow = (y: string) => total.series.find((s) => s.name === y)!;
const mhRow = (y: string) => mh.series.find((s) => s.name === y)!;
const otherRow = (y: string) => other.series.find((s) => s.name === y)!;
const combinedRow = (y: string) => combined.series.find((s) => s.name === y)!;

// ---------------------------------------------------------------- Part 1: exact dataset values

test('Table 1 (NYC total) ids, shape and three years match the canonical figures exactly', () => {
  assert.equal(total.id, 'cambridge-20-t1-nyc-total-population');
  assert.equal(total.kind, 'table');
  assert.deepEqual(total.categories, ['Population']);
  assert.equal(total.rowHeader, 'Year');
  assert.deepEqual(total.series.map((s) => s.name), years);
  assert.deepEqual(totalRow('1800').values, [79216]);
  assert.deepEqual(totalRow('1900').values, [3437202]);
  assert.deepEqual(totalRow('2000').values, [8009185]);
});

test('Table 2 (Manhattan) figures match the canonical population and percentage-share values exactly', () => {
  assert.equal(mh.id, 'cambridge-20-t1-nyc-manhattan-population');
  assert.deepEqual(mh.categories, ['Population', 'Percentage of NYC total']);
  assert.deepEqual(mh.columnUnits, ['', ' %']);
  assert.deepEqual(mhRow('1800').values, [60515, 76]);
  assert.deepEqual(mhRow('1900').values, [1850093, 54]);
  assert.deepEqual(mhRow('2000').values, [1538096, 19]);
});

test('Table 3 (other four districts combined) figures match the canonical values exactly', () => {
  assert.equal(other.id, 'cambridge-20-t1-nyc-other-districts-population');
  assert.deepEqual(other.categories, ['Population', 'Percentage of NYC total']);
  assert.deepEqual(otherRow('1800').values, [18701, 24]);
  assert.deepEqual(otherRow('1900').values, [1587109, 46]);
  assert.deepEqual(otherRow('2000').values, [6471089, 81]);
});

test('the combined convenience dataset holds all five figures per year, matching Tables 1-3 exactly', () => {
  assert.equal(combined.id, 'cambridge-20-t1-nyc-population-combined');
  assert.deepEqual(combined.categories, ['NYC total', 'Manhattan population', 'Manhattan % of total', 'Other districts population', 'Other districts % of total']);
  assert.deepEqual(combinedRow('1800').values, [79216, 60515, 76, 18701, 24]);
  assert.deepEqual(combinedRow('1900').values, [3437202, 1850093, 54, 1587109, 46]);
  assert.deepEqual(combinedRow('2000').values, [8009185, 1538096, 19, 6471089, 81]);
});

test('all four Lesson 04 datasets are registered under their own ids in CHART_DATASETS', () => {
  assert.equal(CHART_DATASETS['cambridge-20-t1-nyc-total-population'], total);
  assert.equal(CHART_DATASETS['cambridge-20-t1-nyc-manhattan-population'], mh);
  assert.equal(CHART_DATASETS['cambridge-20-t1-nyc-other-districts-population'], other);
  assert.equal(CHART_DATASETS['cambridge-20-t1-nyc-population-combined'], combined);
});

// ---------------------------------------------------------------- Part 2: arithmetic cross-checks (the new central skill)

test('for every year, Manhattan plus the other districts exactly equals the NYC total', () => {
  for (const y of years) {
    assert.equal(mhRow(y).values[0] + otherRow(y).values[0], totalRow(y).values[0], `${y}: Manhattan + other districts does not equal the NYC total`);
  }
});

test('for every year, Manhattan\'s percentage plus the other districts\' percentage equals exactly 100', () => {
  for (const y of years) {
    assert.equal(mhRow(y).values[1] + otherRow(y).values[1], 100, `${y}: percentages do not sum to 100`);
  }
});

// ---------------------------------------------------------------- Part 3: the central share-vs-population divergence

test('Manhattan\'s percentage SHARE of the city falls in every period (the monotonic measure)', () => {
  assert.ok(mhRow('1800').values[1] > mhRow('1900').values[1]);
  assert.ok(mhRow('1900').values[1] > mhRow('2000').values[1]);
});

test('Manhattan\'s absolute POPULATION does NOT fall in every period — it rises 1800-1900, then falls 1900-2000 (the central teaching point)', () => {
  assert.ok(mhRow('1900').values[0] > mhRow('1800').values[0], 'Manhattan population should rise from 1800 to 1900');
  assert.ok(mhRow('2000').values[0] < mhRow('1900').values[0], 'Manhattan population should fall from 1900 to 2000');
});

test('the other four districts combined rise on BOTH measures in every period', () => {
  for (let i = 1; i < years.length; i++) {
    assert.ok(otherRow(years[i]).values[0] > otherRow(years[i - 1]).values[0], `other-districts population should rise ${years[i - 1]}->${years[i]}`);
    assert.ok(otherRow(years[i]).values[1] > otherRow(years[i - 1]).values[1], `other-districts share should rise ${years[i - 1]}->${years[i]}`);
  }
});

// ---------------------------------------------------------------- Part 4: task banks

test('every task bank has unique, tm4-prefixed ids and sequential order within its own array', () => {
  const banks = [TM4_UNDERSTAND_TASKS, TM4_EXPLORE_TABLE1_TASKS, TM4_EXPLORE_TABLE2_TASKS, TM4_EXPLORE_TABLE3_TASKS, TM4_CROSSCHECK_TASKS, TM4_REVERSAL_TASKS, TM4_SELECTION_TASKS, TM4_UNSUPPORTED_TASKS, TM4_WRITING_TASKS, TM4_BODY_PRACTICE_TASKS];
  const allIds = new Set<string>();
  for (const bank of banks) {
    bank.forEach((t, i) => {
      assert.ok(t.id.startsWith('tm4-'), `task id "${t.id}" missing the tm4- prefix`);
      assert.equal(t.order, i + 1, `task "${t.id}" has order ${t.order}, expected ${i + 1}`);
      assert.ok(!allIds.has(t.id), `duplicate task id "${t.id}"`);
      allIds.add(t.id);
    });
  }
});

test('writing tasks require English; every other task bank is left as the default (bn-or-en) chart-understanding check', () => {
  for (const t of TM4_WRITING_TASKS) assert.equal(t.requiredLanguage, 'en');
  for (const t of [...TM4_UNDERSTAND_TASKS, ...TM4_EXPLORE_TABLE1_TASKS, ...TM4_EXPLORE_TABLE2_TASKS, ...TM4_EXPLORE_TABLE3_TASKS, ...TM4_CROSSCHECK_TASKS, ...TM4_REVERSAL_TASKS, ...TM4_SELECTION_TASKS, ...TM4_UNSUPPORTED_TASKS, ...TM4_BODY_PRACTICE_TASKS]) {
    assert.ok(t.requiredLanguage === undefined, `task "${t.id}" unexpectedly sets requiredLanguage`);
  }
});

test('the "no individual boroughs" guards correctly answer "No"', () => {
  for (const id of ['tm4-understand-no-individual-boroughs', 'tm4-explore-table3-combined', 'tm4-sel-invalid-individual-borough']) {
    const t = [...TM4_UNDERSTAND_TASKS, ...TM4_EXPLORE_TABLE3_TASKS, ...TM4_SELECTION_TASKS].find((t) => t.id === id)!;
    assert.ok(/^no\b/i.test(t.modelAnswer), `task "${id}" model answer does not start with "No": "${t.modelAnswer}"`);
  }
});

test('the cross-check tasks correctly answer "Yes" (the arithmetic genuinely checks out)', () => {
  for (const t of TM4_CROSSCHECK_TASKS) {
    assert.ok(/^yes\b/i.test(t.modelAnswer), `task "${t.id}" model answer does not start with "Yes": "${t.modelAnswer}"`);
  }
});

test('the reversal tasks correctly answer share-falls=Yes, population-falls-every-period=No, other-districts-both-rise=Yes', () => {
  const byId = (id: string) => TM4_REVERSAL_TASKS.find((t) => t.id === id)!;
  assert.ok(/^yes\b/i.test(byId('tm4-reversal-share-every-period').modelAnswer));
  assert.ok(/^no\b/i.test(byId('tm4-reversal-population-not-every-period').modelAnswer));
  assert.ok(/^yes\b/i.test(byId('tm4-reversal-other-districts-both-rise').modelAnswer));
});

test('the causal-claim unsupported-claim guards correctly answer "No"', () => {
  for (const id of ['tm4-sel-invalid-causal', 'tm4-unsupported-cause-reversal', 'tm4-unsupported-individual-district-trend']) {
    const t = [...TM4_SELECTION_TASKS, ...TM4_UNSUPPORTED_TASKS].find((t) => t.id === id)!;
    assert.ok(/^no\b/i.test(t.modelAnswer), `task "${id}" model answer does not start with "No": "${t.modelAnswer}"`);
  }
});

test('the body-practice bank catches share-vs-population confusion, a table/figure mismatch, an invalid individual-district claim, an invented cause, and a percentage misread as a headcount', () => {
  const ids = TM4_BODY_PRACTICE_TASKS.map((t) => t.id);
  assert.deepEqual(ids, [
    'tm4-body-share-vs-population',
    'tm4-body-wrong-total',
    'tm4-body-individual-borough-claim',
    'tm4-body-causal-claim',
    'tm4-body-percentage-as-count',
  ]);
});

test('the two writing tasks (introduction, overview) belong in the right part of a response', () => {
  assert.equal(TM4_WRITING_TASKS[0].belongsIn, 'introduction');
  assert.equal(TM4_WRITING_TASKS[1].belongsIn, 'overview');
});

// ---------------------------------------------------------------- Part 5: lesson structure

test('the lesson is registered under its own id and resolvable via getLesson', () => {
  assert.equal(getLesson('table-nyc-population-cambridge-20-t1'), lesson);
});

test('the lesson has a sensible step count (16-18) and ends on an independent step', () => {
  assert.ok(lesson.steps.length >= 16 && lesson.steps.length <= 18, `expected 16-18 steps, got ${lesson.steps.length}`);
  assert.equal(lesson.steps[lesson.steps.length - 1].kind, 'independent');
});

test('every guided step carrying a chart-board material references one of the four real Lesson 04 datasets, never a borrowed one', () => {
  const validIds = new Set([total.id, mh.id, other.id, combined.id]);
  for (const step of lesson.steps) {
    if (step.material?.type === 'chart-board') {
      const usedId = (step.material as Extract<MaterialBlock, { type: 'chart-board' }>).dataset.id;
      assert.ok(validIds.has(usedId), `step "${step.id}" uses unexpected dataset "${usedId}"`);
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
  assert.equal(words, 240, `expected the verified 240-word model answer, got ${words}`);
});

test('the model answer never says "graph" and never invents a cause', () => {
  const step = lesson.steps.find((s) => s.id === 'model-answer')!;
  const material = step.material as Extract<MaterialBlock, { type: 'text' }>;
  const text = material.paragraphs.filter((p) => typeof p === 'string').join(' ');
  assert.ok(!/graph/i.test(text), `model answer text unexpectedly contains "graph": "${text}"`);
  assert.ok(!/\bbecause\b|\bdue to\b|\bcaused by\b/i.test(text), `model answer unexpectedly states a cause: "${text}"`);
});

test('the model answer may name the four outer districts together (in the intro), but never attaches a figure to any one of them individually', () => {
  const step = lesson.steps.find((s) => s.id === 'model-answer')!;
  const material = step.material as Extract<MaterialBlock, { type: 'text' }>;
  const text = material.paragraphs.filter((p) => typeof p === 'string').join(' ');
  for (const borough of ['Brooklyn', 'Bronx', 'Queens', 'Staten Island']) {
    assert.ok(!new RegExp(`${borough}('s)?\\s+(population|percentage|share|figure|total)`, 'i').test(text), `model answer unexpectedly attaches an individual figure to "${borough}"`);
  }
});

test('the model answer reports every year\'s NYC total, Manhattan figure and other-districts figure correctly', () => {
  const step = lesson.steps.find((s) => s.id === 'model-answer')!;
  const material = step.material as Extract<MaterialBlock, { type: 'text' }>;
  const text = material.paragraphs.filter((p) => typeof p === 'string').join(' ');
  for (const n of ['79,216', '60,515', '18,701', '3,437,202', '1,850,093', '1,587,109', '8,009,185', '1,538,096', '6,471,089']) {
    assert.ok(text.includes(n), `model answer is missing the figure "${n}"`);
  }
});

test('the final independent task uses the combined dataset, requires 150+ words, and names all five NYC districts', () => {
  assert.equal(lesson.finalPrompt.chartId, 'cambridge-20-t1-nyc-population-combined');
  assert.equal(lesson.finalPrompt.minWords, 150);
  const instructions = localize('en', lesson.finalPrompt.instructions);
  for (const name of ['Manhattan', 'Brooklyn', 'Bronx', 'Queens', 'Staten Island']) {
    assert.ok(instructions.includes(name), `final prompt instructions missing "${name}"`);
  }
});

test('the vocab step lists real comparison expressions used correctly in context', () => {
  const step = lesson.steps.find((s) => s.id === 'comparison-language')!;
  const material = step.material as Extract<MaterialBlock, { type: 'vocab' }>;
  assert.ok(material.items.length >= 5);
  assert.ok(material.items.some((i) => /reversal in the balance/.test(i.phrase)));
});

// ---------------------------------------------------------------- Part 6: Tables course registration

test('Tables lists this lesson as the fourth of its courseLessonIds', () => {
  const tables = TASK1_VISUALS.find((a) => a.id === 'tables')!;
  assert.equal(tables.courseLessonId, 'table-consumer-spending-cambridge-7-t1', 'Lesson 01 must remain first/default');
  assert.equal(tables.courseLessonIds?.length, 4);
  assert.equal(tables.courseLessonIds?.[3], 'table-nyc-population-cambridge-20-t1', 'Lesson 04 must be fourth in the list');
});

test('chartTypeState still reports Tables as a real course', () => {
  const tables = TASK1_VISUALS.find((a) => a.id === 'tables')!;
  assert.equal(chartTypeState(tables), 'course');
});

// ---------------------------------------------------------------- Part 7: non-regression

test('non-regression: Tables Lessons 01, 02 and 03 are completely untouched by this addition', () => {
  const l1 = getLesson('table-consumer-spending-cambridge-7-t1')!;
  assert.equal(l1.steps.length, 15);
  assert.equal(l1.finalPrompt.chartId, 'cambridge-7-t1-consumer-spending');
  const l2 = getLesson('table-family-poverty-cambridge-4-t1')!;
  assert.equal(l2.finalPrompt.chartId, 'cambridge-4-t1-family-poverty');
  const l3 = getLesson('table-underground-railways-cambridge-5-t4')!;
  assert.equal(l3.finalPrompt.chartId, 'cambridge-5-t4-underground-railways');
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
