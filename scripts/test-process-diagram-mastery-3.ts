/** Process Diagram Mastery Lesson 03 (capstone, "Process Diagrams Mastery
 * Challenge"): dataset integrity, no new teaching, lesson structure,
 * Process Diagrams course registration (now complete), non-regression of
 * every other Writing Studio chart-type course.
 * Run: npx tsx scripts/test-process-diagram-mastery-3.ts */
import assert from 'node:assert/strict';
import {
  MINO_PD03_GLASS_RECYCLING_PROCESS,
  PD3_CHALLENGE_TASKS,
  PD3_WRITING_TASKS,
} from '../lib/writing-studio/process-diagrams';
import { CHART_DATASETS, chartToTable } from '../lib/writing-studio/charts';
import { TASK1_VISUALS } from '../lib/writing-studio/content';
import { getLesson } from '../lib/writing-studio/lessons';
import { processDiagramMasteryLesson3 as lesson } from '../lib/writing-studio/lessons/process-diagram-mastery-3';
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

const d = MINO_PD03_GLASS_RECYCLING_PROCESS;

// ---------------------------------------------------------------- Part 1: dataset

test('dataset id, kind, six ordered stages, and the cyclic flag are present', () => {
  assert.equal(d.id, 'mino-pd03-glass-recycling-process');
  assert.equal(d.kind, 'process');
  assert.equal(d.processStages?.length, 6);
  assert.equal(d.processCyclic, true);
});

test('the dataset is never attributed to a specific Cambridge test number (unverifiable from this session)', () => {
  const text = `${d.title} ${d.note ?? ''}`;
  assert.ok(!/cambridge\s*\d/i.test(text), `dataset text claims a specific Cambridge test: "${text}"`);
});

test('chartToTable renders the process dataset as a Stage/Description table (never an empty table)', () => {
  const t = chartToTable(d);
  assert.equal(t.rows.length, 6);
  assert.ok(t.rows.every((r) => r[1].length > 0), 'a process stage row has no description for the AI evaluator');
});

test('the dataset is registered under its own id in CHART_DATASETS', () => {
  assert.equal(CHART_DATASETS['mino-pd03-glass-recycling-process'], d);
});

// ---------------------------------------------------------------- Part 2: task banks

test('every task bank has unique, pd3-prefixed ids and sequential order within its own array', () => {
  const banks = [PD3_CHALLENGE_TASKS, PD3_WRITING_TASKS];
  const allIds = new Set<string>();
  for (const bank of banks) {
    bank.forEach((t, i) => {
      assert.ok(t.id.startsWith('pd3-'), `task id "${t.id}" missing the pd3- prefix`);
      assert.equal(t.order, i + 1, `task "${t.id}" has order ${t.order}, expected ${i + 1}`);
      assert.ok(!allIds.has(t.id), `duplicate task id "${t.id}"`);
      allIds.add(t.id);
    });
  }
});

test('the capstone tests cyclic recognition, sequence connectors combined with passive voice, and avoiding ending language — all three earlier skills at once', () => {
  const cyclic = PD3_CHALLENGE_TASKS.find((t) => t.id === 'pd3-challenge-cyclic-or-linear')!;
  const sequence = PD3_CHALLENGE_TASKS.find((t) => t.id === 'pd3-challenge-sequence-with-passive')!;
  const noFinally = PD3_CHALLENGE_TASKS.find((t) => t.id === 'pd3-challenge-no-finally')!;
  assert.ok(/cyclic/i.test(cyclic.modelAnswer));
  assert.ok(sequence.evaluationCriteria?.some((c) => /sequence connector/i.test(c)));
  assert.ok(sequence.evaluationCriteria?.some((c) => /passive voice/i.test(c)));
  assert.ok(noFinally.evaluationCriteria?.some((c) => /ending language/i.test(c)));
});

test('the overview-writing task requires English, and explicitly requires marking the process as cyclic', () => {
  const t = PD3_WRITING_TASKS[0];
  assert.equal(t.requiredLanguage, 'en');
  assert.equal(t.belongsIn, 'overview');
  assert.ok(t.evaluationCriteria?.some((c) => /cyclic/i.test(c)));
});

// ---------------------------------------------------------------- Part 3: lesson structure (capstone = no new teaching)

test('the lesson is registered under its own id and resolvable via getLesson', () => {
  assert.equal(getLesson('process-diagram-mastery-03-challenge'), lesson);
});

test('the capstone lesson has NO "explain" step — it tests existing skills on an unseen diagram, it does not teach anything new', () => {
  assert.ok(!lesson.steps.some((s) => s.kind === 'explain'), 'the capstone should not introduce new explain-kind teaching content');
});

test('the lesson ends on an independent step before the review', () => {
  const kinds = lesson.steps.map((s) => s.kind);
  assert.ok(kinds.includes('independent'));
  assert.equal(kinds[kinds.length - 1], 'review');
});

test('every guided step carrying a chart-board material references the real glass-recycling dataset, never a borrowed one', () => {
  for (const step of lesson.steps) {
    if (step.material?.type === 'chart-board') {
      assert.equal((step.material as Extract<MaterialBlock, { type: 'chart-board' }>).dataset.id, 'mino-pd03-glass-recycling-process', `step "${step.id}" uses the wrong dataset`);
    }
  }
});

test('the final independent task reuses the same process dataset and requires 150+ words', () => {
  assert.equal(lesson.finalPrompt.chartId, 'mino-pd03-glass-recycling-process');
  assert.equal(lesson.finalPrompt.minWords, 150);
});

// ---------------------------------------------------------------- Part 4: Process Diagrams course registration (now complete)

test('Process Diagrams\' courseLessonIds is now the complete, exact three-lesson list, in order', () => {
  const pd = TASK1_VISUALS.find((a) => a.id === 'process-diagrams')!;
  assert.deepEqual(pd.courseLessonIds, [
    'process-diagram-mastery-01-reading-a-process-diagram',
    'process-diagram-mastery-02-a-cyclic-process',
    'process-diagram-mastery-03-challenge',
  ]);
});

test('chartTypeState still reports Process Diagrams as a real course', () => {
  const pd = TASK1_VISUALS.find((a) => a.id === 'process-diagrams')!;
  assert.equal(chartTypeState(pd), 'course');
});

// ---------------------------------------------------------------- Part 5: non-regression — every chart-type course is now a complete course

test('non-regression: every chart-type course now has its registered lesson(s) resolvable, and every one of the 7 visual-training areas is a real course', () => {
  for (const area of TASK1_VISUALS) {
    for (const id of area.courseLessonIds ?? (area.courseLessonId ? [area.courseLessonId] : [])) {
      assert.ok(getLesson(id), `lesson "${id}" for chart type "${area.id}" is no longer resolvable`);
    }
    assert.equal(chartTypeState(area), 'course', `chart type "${area.id}" is not marked as a course`);
  }
});

test('non-regression: Process Diagrams Lessons 01 and 02 are still resolvable', () => {
  assert.ok(getLesson('process-diagram-mastery-01-reading-a-process-diagram'));
  assert.ok(getLesson('process-diagram-mastery-02-a-cyclic-process'));
});

console.log(`\n${passed} tests passed`);
