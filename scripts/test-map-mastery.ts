/** Maps Mastery Lesson 01 ("Reading a Map"): dataset integrity, lesson
 * structure, Maps course registration, non-regression of every other
 * Writing Studio chart-type course.
 * Run: npx tsx scripts/test-map-mastery.ts */
import assert from 'node:assert/strict';
import {
  MINO_M01_TOWN_MAP,
  MM_ACCESS_TASKS,
  MM_LOCATION_TASKS,
  MM_UNDERSTAND_TASKS,
  MM_WRITING_TASKS,
} from '../lib/writing-studio/maps';
import { CHART_DATASETS, chartToTable } from '../lib/writing-studio/charts';
import { TASK1_VISUALS } from '../lib/writing-studio/content';
import { getLesson } from '../lib/writing-studio/lessons';
import { mapMasteryLesson as lesson } from '../lib/writing-studio/lessons/map-mastery';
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

const d = MINO_M01_TOWN_MAP;

// ---------------------------------------------------------------- Part 1: dataset

test('dataset id, kind and both sites are present and distinct', () => {
  assert.equal(d.id, 'mino-m01-hamley-town-map');
  assert.equal(d.kind, 'map');
  assert.equal(d.mapSites?.length, 2);
  assert.deepEqual(d.mapSites?.map((s) => s.id), ['S1', 'S2']);
});

test('the dataset is never attributed to a specific Cambridge test number (unverifiable from this session)', () => {
  const text = `${d.title} ${d.note ?? ''}`;
  assert.ok(!/cambridge\s*\d/i.test(text), `dataset text claims a specific Cambridge test: "${text}"`);
});

test('S1 is outside the town (countryside) and S2 is inside the town (town centre) — the lesson\'s preposition contrast depends on this', () => {
  const s1 = d.mapSites!.find((s) => s.id === 'S1')!;
  const s2 = d.mapSites!.find((s) => s.id === 'S2')!;
  assert.ok(/countryside/i.test(s1.description ?? ''));
  assert.ok(/town centre/i.test(s2.description ?? ''));
});

test('chartToTable renders the map dataset as a Site/Description table for the AI evaluator context (never an empty table)', () => {
  const t = chartToTable(d);
  assert.equal(t.caption, d.title);
  assert.deepEqual(t.headers, ['Site', 'Description']);
  assert.equal(t.rows.length, 2);
  assert.ok(t.rows.every((r) => r[1].length > 0), 'a map site row has no description for the AI evaluator');
});

test('the dataset is registered under its own id in CHART_DATASETS', () => {
  assert.equal(CHART_DATASETS['mino-m01-hamley-town-map'], d);
});

// ---------------------------------------------------------------- Part 2: task banks

test('every task bank has unique, mm-prefixed ids and sequential order within its own array', () => {
  const banks = [MM_UNDERSTAND_TASKS, MM_LOCATION_TASKS, MM_ACCESS_TASKS, MM_WRITING_TASKS];
  const allIds = new Set<string>();
  for (const bank of banks) {
    bank.forEach((t, i) => {
      assert.ok(t.id.startsWith('mm-'), `task id "${t.id}" missing the mm- prefix`);
      assert.equal(t.order, i + 1, `task "${t.id}" has order ${t.order}, expected ${i + 1}`);
      assert.ok(!allIds.has(t.id), `duplicate task id "${t.id}"`);
      allIds.add(t.id);
    });
  }
});

test('the preposition-contrast task explains "in the X of" vs "to the X of" correctly', () => {
  const t = MM_LOCATION_TASKS.find((t) => t.id === 'mm-location-preposition-check')!;
  assert.ok(/inside the town/i.test(t.modelAnswer));
  assert.ok(/outside the town/i.test(t.modelAnswer));
});

test('the S1 and S2 location tasks require a compass direction and the matching preposition as evaluation criteria', () => {
  const s1 = MM_LOCATION_TASKS.find((t) => t.id === 'mm-location-s1')!;
  const s2 = MM_LOCATION_TASKS.find((t) => t.id === 'mm-location-s2')!;
  assert.ok(s1.evaluationCriteria?.some((c) => /to the north-west of/i.test(c)));
  assert.ok(s2.evaluationCriteria?.some((c) => /in the south of/i.test(c)));
});

test('the overview-writing task requires English and a genuine contrast sentence', () => {
  const t = MM_WRITING_TASKS[0];
  assert.equal(t.requiredLanguage, 'en');
  assert.equal(t.belongsIn, 'overview');
  assert.ok(/while|whereas/i.test(t.modelAnswer));
});

// ---------------------------------------------------------------- Part 3: lesson structure

test('the lesson is registered under its own id and resolvable via getLesson', () => {
  assert.equal(getLesson('map-mastery-01-reading-a-map'), lesson);
});

test('the lesson ends on an independent step before the review', () => {
  const kinds = lesson.steps.map((s) => s.kind);
  assert.ok(kinds.includes('independent'));
  assert.equal(kinds[kinds.length - 1], 'review');
});

test('every guided step carrying a chart-board material references the real Hamley map dataset, never a borrowed one', () => {
  for (const step of lesson.steps) {
    if (step.material?.type === 'chart-board') {
      assert.equal((step.material as Extract<MaterialBlock, { type: 'chart-board' }>).dataset.id, 'mino-m01-hamley-town-map', `step "${step.id}" uses the wrong dataset`);
    }
  }
});

test('the final independent task reuses the same map dataset and requires 150+ words', () => {
  assert.equal(lesson.finalPrompt.chartId, 'mino-m01-hamley-town-map');
  assert.equal(lesson.finalPrompt.minWords, 150);
});

test('the compass-language explain step never claims a specific Cambridge test number', () => {
  const step = lesson.steps.find((s) => s.id === 'compass-language')!;
  const material = step.material as Extract<MaterialBlock, { type: 'text' }>;
  const text = material.paragraphs.map((p) => localize('en', p)).join(' ');
  assert.ok(!/cambridge\s*\d/i.test(text));
});

// ---------------------------------------------------------------- Part 4: Maps course registration

test('Maps is registered in TASK1_VISUALS with this lesson as its course lesson', () => {
  const maps = TASK1_VISUALS.find((a) => a.id === 'maps')!;
  assert.equal(maps.courseLessonId, 'map-mastery-01-reading-a-map');
  assert.ok(maps.courseLessonIds?.includes('map-mastery-01-reading-a-map'));
});

test('chartTypeState reports Maps as a real course now that the lesson is registered', () => {
  const maps = TASK1_VISUALS.find((a) => a.id === 'maps')!;
  assert.equal(chartTypeState(maps), 'course');
});

// ---------------------------------------------------------------- Part 5: non-regression of every other course

test('non-regression: every other chart-type course still has its registered lesson(s) resolvable', () => {
  for (const area of TASK1_VISUALS) {
    if (area.id === 'maps') continue;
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
