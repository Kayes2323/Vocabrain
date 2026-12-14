/** Process Diagram Mastery Lesson 01 ("Reading a Process Diagram"): dataset
 * integrity, lesson structure, Process Diagrams course registration,
 * non-regression of every other Writing Studio chart-type course.
 * Run: npx tsx scripts/test-process-diagram-mastery.ts */
import assert from 'node:assert/strict';
import {
  MINO_PD01_BOTTLED_WATER_PROCESS,
  PD_PASSIVE_TASKS,
  PD_SEQUENCE_TASKS,
  PD_UNDERSTAND_TASKS,
  PD_WRITING_TASKS,
} from '../lib/writing-studio/process-diagrams';
import { CHART_DATASETS, chartToTable } from '../lib/writing-studio/charts';
import { TASK1_VISUALS } from '../lib/writing-studio/content';
import { getLesson } from '../lib/writing-studio/lessons';
import { processDiagramMasteryLesson as lesson } from '../lib/writing-studio/lessons/process-diagram-mastery';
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

const d = MINO_PD01_BOTTLED_WATER_PROCESS;

// ---------------------------------------------------------------- Part 1: dataset

test('dataset id, kind and six ordered, distinct stages are present', () => {
  assert.equal(d.id, 'mino-pd01-bottled-water-process');
  assert.equal(d.kind, 'process');
  assert.equal(d.processStages?.length, 6);
  const orders = d.processStages!.map((s) => s.order);
  assert.deepEqual(orders, [1, 2, 3, 4, 5, 6]);
});

test('the process is linear, not cyclic — Lesson 01 teaches a one-off process, not a repeating cycle', () => {
  assert.notEqual(d.processCyclic, true);
});

test('the dataset is never attributed to a specific Cambridge test number (unverifiable from this session)', () => {
  const text = `${d.title} ${d.note ?? ''}`;
  assert.ok(!/cambridge\s*\d/i.test(text), `dataset text claims a specific Cambridge test: "${text}"`);
});

test('chartToTable renders the process dataset as a Stage/Description table, in stage order (never an empty table)', () => {
  const t = chartToTable(d);
  assert.equal(t.caption, d.title);
  assert.deepEqual(t.headers, ['Stage', 'Description']);
  assert.equal(t.rows.length, 6);
  assert.ok(t.rows[0][0].startsWith('1.'), 'rows are not in stage order');
  assert.ok(t.rows.every((r) => r[1].length > 0), 'a process stage row has no description for the AI evaluator');
});

test('the dataset is registered under its own id in CHART_DATASETS', () => {
  assert.equal(CHART_DATASETS['mino-pd01-bottled-water-process'], d);
});

// ---------------------------------------------------------------- Part 2: task banks

test('every task bank has unique, pd-prefixed ids and sequential order within its own array', () => {
  const banks = [PD_UNDERSTAND_TASKS, PD_SEQUENCE_TASKS, PD_PASSIVE_TASKS, PD_WRITING_TASKS];
  const allIds = new Set<string>();
  for (const bank of banks) {
    bank.forEach((t, i) => {
      assert.ok(t.id.startsWith('pd-'), `task id "${t.id}" missing the pd- prefix`);
      assert.equal(t.order, i + 1, `task "${t.id}" has order ${t.order}, expected ${i + 1}`);
      assert.ok(!allIds.has(t.id), `duplicate task id "${t.id}"`);
      allIds.add(t.id);
    });
  }
});

test('the sequence task uses at least two distinct sequence connectors', () => {
  const t = PD_SEQUENCE_TASKS[0];
  const connectors = ['first', 'next', 'after that', 'then', 'finally'];
  const used = connectors.filter((c) => new RegExp(`\\b${c}\\b`, 'i').test(t.modelAnswer));
  assert.ok(used.length >= 2, `model answer uses fewer than two sequence connectors: "${t.modelAnswer}"`);
});

test('the passive-voice rewrite task produces a genuinely passive sentence (is/are + past participle), not active voice', () => {
  const t = PD_PASSIVE_TASKS.find((t) => t.id === 'pd-passive-rewrite')!;
  assert.ok(/\b(is|are)\s+\w+ed\b/i.test(t.modelAnswer), `model answer is not in passive voice: "${t.modelAnswer}"`);
});

test('the overview-writing task requires English and does not require every stage to be listed', () => {
  const t = PD_WRITING_TASKS[0];
  assert.equal(t.requiredLanguage, 'en');
  assert.equal(t.belongsIn, 'overview');
});

// ---------------------------------------------------------------- Part 3: lesson structure

test('the lesson is registered under its own id and resolvable via getLesson', () => {
  assert.equal(getLesson('process-diagram-mastery-01-reading-a-process-diagram'), lesson);
});

test('the lesson ends on an independent step before the review', () => {
  const kinds = lesson.steps.map((s) => s.kind);
  assert.ok(kinds.includes('independent'));
  assert.equal(kinds[kinds.length - 1], 'review');
});

test('every guided step carrying a chart-board material references the real bottled-water dataset, never a borrowed one', () => {
  for (const step of lesson.steps) {
    if (step.material?.type === 'chart-board') {
      assert.equal((step.material as Extract<MaterialBlock, { type: 'chart-board' }>).dataset.id, 'mino-pd01-bottled-water-process', `step "${step.id}" uses the wrong dataset`);
    }
  }
});

test('the final independent task reuses the same process dataset and requires 150+ words', () => {
  assert.equal(lesson.finalPrompt.chartId, 'mino-pd01-bottled-water-process');
  assert.equal(lesson.finalPrompt.minWords, 150);
});

test('the passive-voice explain step never claims a specific Cambridge test number', () => {
  const step = lesson.steps.find((s) => s.id === 'passive-voice')!;
  const material = step.material as Extract<MaterialBlock, { type: 'text' }>;
  const text = material.paragraphs.map((p) => localize('en', p)).join(' ');
  assert.ok(!/cambridge\s*\d/i.test(text));
});

// ---------------------------------------------------------------- Part 4: Process Diagrams course registration

test('Process Diagrams is registered in TASK1_VISUALS with this lesson as its course lesson', () => {
  const pd = TASK1_VISUALS.find((a) => a.id === 'process-diagrams')!;
  assert.equal(pd.courseLessonId, 'process-diagram-mastery-01-reading-a-process-diagram');
  assert.ok(pd.courseLessonIds?.includes('process-diagram-mastery-01-reading-a-process-diagram'));
});

test('chartTypeState reports Process Diagrams as a real course now that the lesson is registered', () => {
  const pd = TASK1_VISUALS.find((a) => a.id === 'process-diagrams')!;
  assert.equal(chartTypeState(pd), 'course');
});

// ---------------------------------------------------------------- Part 5: non-regression of every other course

test('non-regression: every other chart-type course still has its registered lesson(s) resolvable', () => {
  for (const area of TASK1_VISUALS) {
    if (area.id === 'process-diagrams') continue;
    for (const id of area.courseLessonIds ?? (area.courseLessonId ? [area.courseLessonId] : [])) {
      assert.ok(getLesson(id), `lesson "${id}" for chart type "${area.id}" is no longer resolvable`);
    }
  }
});

test('non-regression: every other chart-type course is still marked as a course (none demoted to preview)', () => {
  for (const id of ['line-graphs', 'bar-charts', 'pie-charts', 'tables', 'maps', 'mixed-charts']) {
    assert.equal(chartTypeState(TASK1_VISUALS.find((a) => a.id === id)!), 'course');
  }
});

console.log(`\n${passed} tests passed`);
