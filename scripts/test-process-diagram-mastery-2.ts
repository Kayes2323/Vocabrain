/** Process Diagram Mastery Lesson 02 ("A Cyclic Process"): dataset
 * integrity, lesson structure, Process Diagrams course registration,
 * non-regression of every other Writing Studio chart-type course.
 * Run: npx tsx scripts/test-process-diagram-mastery-2.ts */
import assert from 'node:assert/strict';
import {
  MINO_PD02_PAPER_RECYCLING_PROCESS,
  PD2_CYCLIC_TASKS,
  PD2_PASSIVE_TASKS,
  PD2_UNDERSTAND_TASKS,
  PD2_WRITING_TASKS,
} from '../lib/writing-studio/process-diagrams';
import { CHART_DATASETS, chartToTable } from '../lib/writing-studio/charts';
import { TASK1_VISUALS } from '../lib/writing-studio/content';
import { getLesson } from '../lib/writing-studio/lessons';
import { processDiagramMasteryLesson2 as lesson } from '../lib/writing-studio/lessons/process-diagram-mastery-2';
import { chartTypeState } from '../lib/writing-studio/navigation';
import { type MaterialBlock } from '../lib/writing-studio/types';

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

const d = MINO_PD02_PAPER_RECYCLING_PROCESS;

// ---------------------------------------------------------------- Part 1: dataset

test('dataset id, kind, six ordered stages, and the cyclic flag are present', () => {
  assert.equal(d.id, 'mino-pd02-paper-recycling-process');
  assert.equal(d.kind, 'process');
  assert.equal(d.processStages?.length, 6);
  assert.equal(d.processCyclic, true, 'Lesson 02 must be cyclic — the whole lesson premise depends on this');
});

test('the dataset is never attributed to a specific Cambridge test number (unverifiable from this session)', () => {
  const text = `${d.title} ${d.note ?? ''}`;
  assert.ok(!/cambridge\s*\d/i.test(text), `dataset text claims a specific Cambridge test: "${text}"`);
});

test('chartToTable renders the process dataset as a Stage/Description table, in stage order (never an empty table)', () => {
  const t = chartToTable(d);
  assert.equal(t.rows.length, 6);
  assert.ok(t.rows.every((r) => r[1].length > 0), 'a process stage row has no description for the AI evaluator');
});

test('the dataset is registered under its own id in CHART_DATASETS', () => {
  assert.equal(CHART_DATASETS['mino-pd02-paper-recycling-process'], d);
});

// ---------------------------------------------------------------- Part 2: task banks

test('every task bank has unique, pd2-prefixed ids and sequential order within its own array', () => {
  const banks = [PD2_UNDERSTAND_TASKS, PD2_CYCLIC_TASKS, PD2_PASSIVE_TASKS, PD2_WRITING_TASKS];
  const allIds = new Set<string>();
  for (const bank of banks) {
    bank.forEach((t, i) => {
      assert.ok(t.id.startsWith('pd2-'), `task id "${t.id}" missing the pd2- prefix`);
      assert.equal(t.order, i + 1, `task "${t.id}" has order ${t.order}, expected ${i + 1}`);
      assert.ok(!allIds.has(t.id), `duplicate task id "${t.id}"`);
      allIds.add(t.id);
    });
  }
});

test('the "understand cyclic" task correctly identifies the process as cyclic, not linear', () => {
  const t = PD2_UNDERSTAND_TASKS.find((t) => t.id === 'pd2-understand-cyclic')!;
  assert.ok(/loop|cycle|back to the start|back into collection/i.test(t.modelAnswer));
});

test('the cyclic-language tasks never use linear "ends"/"finally the process ends" phrasing in their model answers', () => {
  for (const t of PD2_CYCLIC_TASKS) {
    assert.ok(!/the process ends|finally, the process ends/i.test(t.modelAnswer), `task "${t.id}" uses ending language: "${t.modelAnswer}"`);
  }
});

test('the describe-loop task uses cyclic language (repeats/begins again)', () => {
  const t = PD2_CYCLIC_TASKS.find((t) => t.id === 'pd2-cyclic-describe-loop')!;
  assert.ok(/repeat|begins again|starts over/i.test(t.modelAnswer));
});

test('the overview-writing task requires English and explicitly requires marking the process as cyclic', () => {
  const t = PD2_WRITING_TASKS[0];
  assert.equal(t.requiredLanguage, 'en');
  assert.equal(t.belongsIn, 'overview');
  assert.ok(t.evaluationCriteria?.some((c) => /cyclic/i.test(c)));
});

// ---------------------------------------------------------------- Part 3: lesson structure

test('the lesson is registered under its own id and resolvable via getLesson', () => {
  assert.equal(getLesson('process-diagram-mastery-02-a-cyclic-process'), lesson);
});

test('the lesson ends on an independent step before the review', () => {
  const kinds = lesson.steps.map((s) => s.kind);
  assert.ok(kinds.includes('independent'));
  assert.equal(kinds[kinds.length - 1], 'review');
});

test('every guided step carrying a chart-board material references the real paper-recycling dataset, never a borrowed one', () => {
  for (const step of lesson.steps) {
    if (step.material?.type === 'chart-board') {
      assert.equal((step.material as Extract<MaterialBlock, { type: 'chart-board' }>).dataset.id, 'mino-pd02-paper-recycling-process', `step "${step.id}" uses the wrong dataset`);
    }
  }
});

test('the final independent task reuses the same process dataset and requires 150+ words', () => {
  assert.equal(lesson.finalPrompt.chartId, 'mino-pd02-paper-recycling-process');
  assert.equal(lesson.finalPrompt.minWords, 150);
});

// ---------------------------------------------------------------- Part 4: Process Diagrams course registration

test('Process Diagrams\' courseLessonIds includes Lesson 02 right after Lesson 01', () => {
  const pd = TASK1_VISUALS.find((a) => a.id === 'process-diagrams')!;
  const idx1 = pd.courseLessonIds?.indexOf('process-diagram-mastery-01-reading-a-process-diagram') ?? -1;
  const idx2 = pd.courseLessonIds?.indexOf('process-diagram-mastery-02-a-cyclic-process') ?? -1;
  assert.ok(idx1 >= 0 && idx2 >= 0 && idx2 === idx1 + 1, 'Lesson 02 is not registered immediately after Lesson 01');
});

test('chartTypeState still reports Process Diagrams as a real course', () => {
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

test('non-regression: Process Diagrams Lesson 01 is still resolvable', () => {
  assert.ok(getLesson('process-diagram-mastery-01-reading-a-process-diagram'));
});

test('non-regression: every other chart-type course is still marked as a course', () => {
  for (const id of ['line-graphs', 'bar-charts', 'pie-charts', 'tables', 'maps', 'mixed-charts']) {
    assert.equal(chartTypeState(TASK1_VISUALS.find((a) => a.id === id)!), 'course');
  }
});

console.log(`\n${passed} tests passed`);
