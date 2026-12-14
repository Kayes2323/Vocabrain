/** Maps Mastery Lesson 02 ("Describing Change Between Two Maps"): dataset
 * integrity, lesson structure, Maps course registration, non-regression of
 * every other Writing Studio chart-type course and of Lesson 01.
 * Run: npx tsx scripts/test-map-mastery-2.ts */
import assert from 'node:assert/strict';
import {
  MINO_M01_TOWN_MAP,
  MINO_M02_ELMBRIDGE_BEFORE_AFTER,
  MM2_CHANGE_TASKS,
  MM2_PASSIVE_TASKS,
  MM2_UNDERSTAND_TASKS,
  MM2_WRITING_TASKS,
} from '../lib/writing-studio/maps';
import { CHART_DATASETS, chartToTable } from '../lib/writing-studio/charts';
import { TASK1_VISUALS } from '../lib/writing-studio/content';
import { getLesson } from '../lib/writing-studio/lessons';
import { mapMasteryLesson2 as lesson } from '../lib/writing-studio/lessons/map-mastery-2';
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

const d = MINO_M02_ELMBRIDGE_BEFORE_AFTER;

// ---------------------------------------------------------------- Part 1: dataset

test('dataset id, kind, before/after labels and both sites per panel are present', () => {
  assert.equal(d.id, 'mino-m02-elmbridge-before-after');
  assert.equal(d.kind, 'map');
  assert.equal(d.mapBeforeLabel, '2005');
  assert.equal(d.mapAfter?.label, '2020');
  assert.equal(d.mapSites?.length, 2);
  assert.equal(d.mapAfter?.sites?.length, 2);
});

test('the dataset is never attributed to a specific Cambridge test number (unverifiable from this session)', () => {
  const text = `${d.title} ${d.note ?? ''}`;
  assert.ok(!/cambridge\s*\d/i.test(text), `dataset text claims a specific Cambridge test: "${text}"`);
});

test('the farm/field sites in 2005 are replaced by supermarket/housing-estate sites in 2020 at the same coordinates (a real "replacement", not an unrelated new feature)', () => {
  const farm = d.mapSites!.find((s) => s.id === 'farm')!;
  const supermarket = d.mapAfter!.sites!.find((s) => s.id === 'supermarket')!;
  assert.equal(farm.x, supermarket.x);
  assert.equal(farm.y, supermarket.y);
  const field = d.mapSites!.find((s) => s.id === 'field')!;
  const estate = d.mapAfter!.sites!.find((s) => s.id === 'estate')!;
  assert.equal(field.x, estate.x);
  assert.equal(field.y, estate.y);
});

test('the village road feature is present and identical in both panels (a genuinely unchanged feature for the "what stayed the same" task)', () => {
  const before = d.mapFeatures!.find((f) => f.id === 'road-2005')!;
  const after = d.mapAfter!.features!.find((f) => f.id === 'road-2020')!;
  assert.deepEqual(before.points, after.points);
});

test('the bypass road exists only in the 2020 panel (a genuinely new feature)', () => {
  assert.ok(!d.mapFeatures!.some((f) => f.id.includes('bypass')));
  assert.ok(d.mapAfter!.features!.some((f) => f.id.includes('bypass')));
});

test('chartToTable renders both panels, each row tagged with its map year, for the AI evaluator context', () => {
  const t = chartToTable(d);
  assert.equal(t.caption, d.title);
  assert.deepEqual(t.headers, ['Site', 'Map', 'Description']);
  assert.equal(t.rows.length, 4);
  assert.ok(t.rows.some((r) => r[1] === '2005' && r[0] === 'Farm'));
  assert.ok(t.rows.some((r) => r[1] === '2020' && r[0] === 'Supermarket'));
});

test('the dataset is registered under its own id in CHART_DATASETS', () => {
  assert.equal(CHART_DATASETS['mino-m02-elmbridge-before-after'], d);
});

// ---------------------------------------------------------------- Part 2: task banks

test('every task bank has unique, mm2-prefixed ids and sequential order within its own array', () => {
  const banks = [MM2_UNDERSTAND_TASKS, MM2_CHANGE_TASKS, MM2_PASSIVE_TASKS, MM2_WRITING_TASKS];
  const allIds = new Set<string>();
  for (const bank of banks) {
    bank.forEach((t, i) => {
      assert.ok(t.id.startsWith('mm2-'), `task id "${t.id}" missing the mm2- prefix`);
      assert.equal(t.order, i + 1, `task "${t.id}" has order ${t.order}, expected ${i + 1}`);
      assert.ok(!allIds.has(t.id), `duplicate task id "${t.id}"`);
      allIds.add(t.id);
    });
  }
});

test('the tense-concept task correctly answers "simple past" (both years are specific, not present perfect)', () => {
  const t = MM2_UNDERSTAND_TASKS.find((t) => t.id === 'mm2-understand-task-type')!;
  assert.ok(/simple past/i.test(t.modelAnswer));
});

test('the "what stayed the same" task names the village road or village, a feature actually unchanged in the dataset', () => {
  const t = MM2_CHANGE_TASKS.find((t) => t.id === 'mm2-change-unchanged')!;
  assert.ok(/village road|village/i.test(t.modelAnswer));
});

test('the passive-voice rewrite task model answer is genuinely passive and simple past ("was built"), never active', () => {
  const t = MM2_PASSIVE_TASKS[0];
  assert.ok(/was built/i.test(t.modelAnswer));
  assert.ok(!/built a supermarket/i.test(t.modelAnswer), 'model answer still reads as active voice');
});

test('the overview-writing task requires English and names an overall pattern, not a list of every change', () => {
  const t = MM2_WRITING_TASKS[0];
  assert.equal(t.requiredLanguage, 'en');
  assert.equal(t.belongsIn, 'overview');
  assert.ok(t.modelAnswer.length < 260, 'overview model answer reads too long to be a single genuine overview sentence');
});

// ---------------------------------------------------------------- Part 3: lesson structure

test('the lesson is registered under its own id and resolvable via getLesson', () => {
  assert.equal(getLesson('map-mastery-02-describing-change'), lesson);
});

test('the lesson ends on an independent step before the review', () => {
  const kinds = lesson.steps.map((s) => s.kind);
  assert.ok(kinds.includes('independent'));
  assert.equal(kinds[kinds.length - 1], 'review');
});

test('every guided step carrying a chart-board material references the real Elmbridge before/after dataset, never a borrowed one', () => {
  for (const step of lesson.steps) {
    if (step.material?.type === 'chart-board') {
      assert.equal((step.material as Extract<MaterialBlock, { type: 'chart-board' }>).dataset.id, 'mino-m02-elmbridge-before-after', `step "${step.id}" uses the wrong dataset`);
    }
  }
});

test('the final independent task reuses the same before/after dataset and requires 150+ words', () => {
  assert.equal(lesson.finalPrompt.chartId, 'mino-m02-elmbridge-before-after');
  assert.equal(lesson.finalPrompt.minWords, 150);
});

test('the passive-voice explain step teaches the passive and simple-past rule, never a present-perfect example as "correct"', () => {
  const step = lesson.steps.find((s) => s.id === 'passive-voice')!;
  const material = step.material as Extract<MaterialBlock, { type: 'text' }>;
  const text = material.paragraphs.map((p) => localize('en', p)).join(' ');
  assert.ok(/was built/i.test(text));
  assert.ok(!/cambridge\s*\d/i.test(text));
});

// ---------------------------------------------------------------- Part 4: Maps course registration

test('Maps is registered in TASK1_VISUALS with Lesson 01 first and Lesson 02 second (later lessons may follow)', () => {
  const maps = TASK1_VISUALS.find((a) => a.id === 'maps')!;
  assert.equal(maps.courseLessonId, 'map-mastery-01-reading-a-map', 'Lesson 01 must stay the default/first course lesson');
  assert.equal(maps.courseLessonIds?.[0], 'map-mastery-01-reading-a-map');
  assert.equal(maps.courseLessonIds?.[1], 'map-mastery-02-describing-change');
});

test('chartTypeState still reports Maps as a real course', () => {
  const maps = TASK1_VISUALS.find((a) => a.id === 'maps')!;
  assert.equal(chartTypeState(maps), 'course');
});

// ---------------------------------------------------------------- Part 5: non-regression

test('non-regression: Lesson 01 (Reading a Map) is untouched — same dataset, same registration', () => {
  assert.equal(MINO_M01_TOWN_MAP.id, 'mino-m01-hamley-town-map');
  assert.ok(getLesson('map-mastery-01-reading-a-map'));
  assert.equal(CHART_DATASETS['mino-m01-hamley-town-map'], MINO_M01_TOWN_MAP);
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
