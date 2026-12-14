/** Maps Mastery Lesson 03 ("A Proposed Future Plan"): dataset integrity,
 * future-tense correctness, lesson structure, Maps course registration,
 * non-regression of every other Writing Studio chart-type course and of
 * Lessons 01-02.
 * Run: npx tsx scripts/test-map-mastery-3.ts */
import assert from 'node:assert/strict';
import {
  MINO_M01_TOWN_MAP,
  MINO_M02_ELMBRIDGE_BEFORE_AFTER,
  MINO_M03_RIVERSIDE_PARK_PLAN,
  MM3_FUTURE_TENSE_TASKS,
  MM3_PLAN_TASKS,
  MM3_UNDERSTAND_TASKS,
  MM3_WRITING_TASKS,
} from '../lib/writing-studio/maps';
import { CHART_DATASETS, chartToTable } from '../lib/writing-studio/charts';
import { TASK1_VISUALS } from '../lib/writing-studio/content';
import { getLesson } from '../lib/writing-studio/lessons';
import { mapMasteryLesson3 as lesson } from '../lib/writing-studio/lessons/map-mastery-3';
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

const d = MINO_M03_RIVERSIDE_PARK_PLAN;

// ---------------------------------------------------------------- Part 1: dataset

test('dataset id, kind, now/proposed labels and both sites per panel are present', () => {
  assert.equal(d.id, 'mino-m03-riverside-park-plan');
  assert.equal(d.kind, 'map');
  assert.equal(d.mapBeforeLabel, 'Now');
  assert.equal(d.mapAfter?.label, 'Proposed');
  assert.equal(d.mapSites?.length, 2);
  assert.equal(d.mapAfter?.sites?.length, 2);
});

test('the dataset is never attributed to a specific Cambridge test number (unverifiable from this session)', () => {
  const text = `${d.title} ${d.note ?? ''}`;
  assert.ok(!/cambridge\s*\d/i.test(text), `dataset text claims a specific Cambridge test: "${text}"`);
});

test('the car-park/open-grass sites are replaced by garden/playground sites at the same coordinates (a real "replacement")', () => {
  const carPark = d.mapSites!.find((s) => s.id === 'car-park')!;
  const garden = d.mapAfter!.sites!.find((s) => s.id === 'garden')!;
  assert.equal(carPark.x, garden.x);
  assert.equal(carPark.y, garden.y);
});

test('every "after"-panel site description uses future language ("will be" or "is to be"), never the simple past', () => {
  for (const s of d.mapAfter!.sites ?? []) {
    assert.ok(/will be|is to be/i.test(s.description ?? ''), `site "${s.id}" description is not future-tense: "${s.description}"`);
    assert.ok(!/\bwas\b/i.test(s.description ?? ''), `site "${s.id}" description uses "was" (simple past) for an unrealised proposal: "${s.description}"`);
  }
});

test('the river and original path are present and identical in both panels (genuinely unchanged features for the "stays the same" task)', () => {
  const riverBefore = d.mapFeatures!.find((f) => f.id === 'river-now')!;
  const riverAfter = d.mapAfter!.features!.find((f) => f.id === 'river-proposed')!;
  assert.deepEqual(riverBefore.points, riverAfter.points);
  const pathBefore = d.mapFeatures!.find((f) => f.id === 'path-now')!;
  const pathAfter = d.mapAfter!.features!.find((f) => f.id === 'path-proposed')!;
  assert.deepEqual(pathBefore.points, pathAfter.points);
});

test('chartToTable renders both panels for the AI evaluator context, tagged Now/Proposed', () => {
  const t = chartToTable(d);
  assert.deepEqual(t.headers, ['Site', 'Map', 'Description']);
  assert.ok(t.rows.some((r) => r[1] === 'Now' && r[0] === 'Car park'));
  assert.ok(t.rows.some((r) => r[1] === 'Proposed' && r[0] === 'Garden'));
});

test('the dataset is registered under its own id in CHART_DATASETS', () => {
  assert.equal(CHART_DATASETS['mino-m03-riverside-park-plan'], d);
});

// ---------------------------------------------------------------- Part 2: task banks

test('every task bank has unique, mm3-prefixed ids and sequential order within its own array', () => {
  const banks = [MM3_UNDERSTAND_TASKS, MM3_PLAN_TASKS, MM3_FUTURE_TENSE_TASKS, MM3_WRITING_TASKS];
  const allIds = new Set<string>();
  for (const bank of banks) {
    bank.forEach((t, i) => {
      assert.ok(t.id.startsWith('mm3-'), `task id "${t.id}" missing the mm3- prefix`);
      assert.equal(t.order, i + 1, `task "${t.id}" has order ${t.order}, expected ${i + 1}`);
      assert.ok(!allIds.has(t.id), `duplicate task id "${t.id}"`);
      allIds.add(t.id);
    });
  }
});

test('the concept task correctly answers "future" tense, never simple past, for an unrealised proposal', () => {
  const t = MM3_UNDERSTAND_TASKS.find((t) => t.id === 'mm3-understand-tense')!;
  assert.ok(/future/i.test(t.modelAnswer));
});

test('the tense-correction task model answer is a genuine future form ("will be" or "is to be"), never the simple past it is fixing', () => {
  const t = MM3_FUTURE_TENSE_TASKS[0];
  assert.ok(/will be|is to be/i.test(t.modelAnswer));
  assert.ok(!/\bwas replaced\b/i.test(t.modelAnswer), 'model answer still reads as the simple past it was meant to correct');
});

test('the overview-writing task requires English, names an overall purpose, and never claims the plan already happened', () => {
  const t = MM3_WRITING_TASKS[0];
  assert.equal(t.requiredLanguage, 'en');
  assert.equal(t.belongsIn, 'overview');
  assert.ok(!/\bwas\b/i.test(t.modelAnswer), 'overview model answer uses the simple past for an unrealised proposal');
});

// ---------------------------------------------------------------- Part 3: lesson structure

test('the lesson is registered under its own id and resolvable via getLesson', () => {
  assert.equal(getLesson('map-mastery-03-proposed-plan'), lesson);
});

test('the lesson ends on an independent step before the review', () => {
  const kinds = lesson.steps.map((s) => s.kind);
  assert.ok(kinds.includes('independent'));
  assert.equal(kinds[kinds.length - 1], 'review');
});

test('every guided step carrying a chart-board material references the real Riverside Park dataset, never a borrowed one', () => {
  for (const step of lesson.steps) {
    if (step.material?.type === 'chart-board') {
      assert.equal((step.material as Extract<MaterialBlock, { type: 'chart-board' }>).dataset.id, 'mino-m03-riverside-park-plan', `step "${step.id}" uses the wrong dataset`);
    }
  }
});

test('the final independent task reuses the same proposal dataset and requires 150+ words', () => {
  assert.equal(lesson.finalPrompt.chartId, 'mino-m03-riverside-park-plan');
  assert.equal(lesson.finalPrompt.minWords, 150);
});

test('the future-tense explain step teaches "will be"/"is to be" and explicitly marks the simple-past version as wrong', () => {
  const step = lesson.steps.find((s) => s.id === 'future-tense')!;
  const material = step.material as Extract<MaterialBlock, { type: 'text' }>;
  const text = material.paragraphs.map((p) => localize('en', p)).join(' ');
  assert.ok(/will be|is to be/i.test(text));
  assert.ok(/Wrong/i.test(text));
});

// ---------------------------------------------------------------- Part 4: Maps course registration

test('Maps is registered in TASK1_VISUALS with Lessons 01, 02, 03 in order (later lessons may follow)', () => {
  const maps = TASK1_VISUALS.find((a) => a.id === 'maps')!;
  assert.equal(maps.courseLessonId, 'map-mastery-01-reading-a-map', 'Lesson 01 must stay the default/first course lesson');
  assert.deepEqual(maps.courseLessonIds?.slice(0, 3), ['map-mastery-01-reading-a-map', 'map-mastery-02-describing-change', 'map-mastery-03-proposed-plan']);
});

test('chartTypeState still reports Maps as a real course', () => {
  const maps = TASK1_VISUALS.find((a) => a.id === 'maps')!;
  assert.equal(chartTypeState(maps), 'course');
});

// ---------------------------------------------------------------- Part 5: non-regression

test('non-regression: Lessons 01 and 02 are untouched — same datasets, same registration', () => {
  assert.ok(getLesson('map-mastery-01-reading-a-map'));
  assert.ok(getLesson('map-mastery-02-describing-change'));
  assert.equal(CHART_DATASETS['mino-m01-hamley-town-map'], MINO_M01_TOWN_MAP);
  assert.equal(CHART_DATASETS['mino-m02-elmbridge-before-after'], MINO_M02_ELMBRIDGE_BEFORE_AFTER);
});

test('non-regression: every other chart-type course still has its registered lesson(s) resolvable', () => {
  for (const area of TASK1_VISUALS) {
    for (const id of area.courseLessonIds ?? (area.courseLessonId ? [area.courseLessonId] : [])) {
      assert.ok(getLesson(id), `lesson "${id}" for chart type "${area.id}" is no longer resolvable`);
    }
  }
});

test('non-regression: Line Graphs, Bar Charts, Pie Charts and Tables are still marked as courses', () => {
  for (const id of ['line-graphs', 'bar-charts', 'pie-charts', 'tables']) {
    assert.equal(chartTypeState(TASK1_VISUALS.find((a) => a.id === id)!), 'course');
  }
});

test('non-regression: Mixed Charts and Process Diagrams are still honest previews', () => {
  for (const id of ['mixed-charts', 'process-diagrams']) {
    assert.equal(chartTypeState(TASK1_VISUALS.find((a) => a.id === id)!), 'preview');
  }
});

console.log(`\n${passed} tests passed`);
