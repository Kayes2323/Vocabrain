/** Maps Mastery Lesson 04 (capstone, "Maps Mastery Challenge"): dataset
 * integrity, combined-skill correctness, lesson structure, Maps course
 * registration, non-regression of every other Writing Studio chart-type
 * course and of Lessons 01-03.
 * Run: npx tsx scripts/test-map-mastery-4.ts */
import assert from 'node:assert/strict';
import {
  MINO_M01_TOWN_MAP,
  MINO_M02_ELMBRIDGE_BEFORE_AFTER,
  MINO_M03_RIVERSIDE_PARK_PLAN,
  MINO_M04_ELMSWORTH_CAPSTONE,
  MM4_CHALLENGE_TASKS,
  MM4_WRITING_TASKS,
} from '../lib/writing-studio/maps';
import { CHART_DATASETS, chartToTable } from '../lib/writing-studio/charts';
import { TASK1_VISUALS } from '../lib/writing-studio/content';
import { getLesson } from '../lib/writing-studio/lessons';
import { mapMasteryLesson4 as lesson } from '../lib/writing-studio/lessons/map-mastery-4';
import { chartTypeState } from '../lib/writing-studio/navigation';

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

const d = MINO_M04_ELMSWORTH_CAPSTONE;

// ---------------------------------------------------------------- Part 1: dataset

test('dataset id, kind, now/proposed labels and both sites per panel are present', () => {
  assert.equal(d.id, 'mino-m04-elmsworth-capstone');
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

test('this capstone is a PROPOSAL (future tense required), testing against overgeneralising Lesson 02\'s simple-past rule', () => {
  for (const s of d.mapAfter!.sites ?? []) {
    assert.ok(/will be|is to be/i.test(s.description ?? ''), `site "${s.id}" description is not future-tense: "${s.description}"`);
  }
});

test('"Now" sites use compass-direction location language ("to the ... of"), reusing the Lesson 01 skill', () => {
  for (const s of d.mapSites ?? []) {
    assert.ok(/to the (north|south|east|west)/i.test(s.description ?? ''), `site "${s.id}" description has no compass location: "${s.description}"`);
  }
});

test('Main Street and the town centre are present and identical in both panels (genuinely unchanged, for the combined "stays the same" check)', () => {
  const streetBefore = d.mapFeatures!.find((f) => f.id === 'main-street-now')!;
  const streetAfter = d.mapAfter!.features!.find((f) => f.id === 'main-street-proposed')!;
  assert.deepEqual(streetBefore.points, streetAfter.points);
});

test('chartToTable renders both panels for the AI evaluator context, tagged Now/Proposed', () => {
  const t = chartToTable(d);
  assert.ok(t.rows.some((r) => r[1] === 'Now' && r[0] === 'Bus station'));
  assert.ok(t.rows.some((r) => r[1] === 'Proposed' && r[0] === 'Shopping mall'));
});

test('the dataset is registered under its own id in CHART_DATASETS', () => {
  assert.equal(CHART_DATASETS['mino-m04-elmsworth-capstone'], d);
});

// ---------------------------------------------------------------- Part 2: task banks

test('every task bank has unique, mm4-prefixed ids and sequential order within its own array', () => {
  const banks = [MM4_CHALLENGE_TASKS, MM4_WRITING_TASKS];
  const allIds = new Set<string>();
  for (const bank of banks) {
    bank.forEach((t, i) => {
      assert.ok(t.id.startsWith('mm4-'), `task id "${t.id}" missing the mm4- prefix`);
      assert.equal(t.order, i + 1, `task "${t.id}" has order ${t.order}, expected ${i + 1}`);
      assert.ok(!allIds.has(t.id), `duplicate task id "${t.id}"`);
      allIds.add(t.id);
    });
  }
});

test('the combined challenge includes both a location task (compass) and a tense-identification task (proposal -> future)', () => {
  const locationTask = MM4_CHALLENGE_TASKS.find((t) => t.id === 'mm4-challenge-location')!;
  assert.ok(/north-east/i.test(locationTask.modelAnswer));
  const tenseTask = MM4_CHALLENGE_TASKS.find((t) => t.id === 'mm4-challenge-tense')!;
  assert.ok(/proposal/i.test(tenseTask.modelAnswer) && /future/i.test(tenseTask.modelAnswer));
});

test('the combined overview task requires English, a compass direction, and never claims the plan already happened', () => {
  const t = MM4_WRITING_TASKS[0];
  assert.equal(t.requiredLanguage, 'en');
  assert.equal(t.belongsIn, 'overview');
  assert.ok(/south-west|north-east/i.test(t.modelAnswer));
  assert.ok(!/\bwas\b/i.test(t.modelAnswer), 'overview model answer uses the simple past for an unrealised proposal');
});

// ---------------------------------------------------------------- Part 3: lesson structure

test('the lesson is registered under its own id and resolvable via getLesson', () => {
  assert.equal(getLesson('map-mastery-04-challenge'), lesson);
});

test('the lesson has no "explain" teaching step — it is a capstone, reusing Lessons 01-03\'s teaching, not repeating it', () => {
  assert.ok(!lesson.steps.some((s) => s.kind === 'explain'), 'capstone lesson unexpectedly re-teaches a concept instead of only testing it');
});

test('every guided/independent step carrying a chart-board material references the real Elmsworth capstone dataset, never a borrowed one', () => {
  for (const step of lesson.steps) {
    if (step.material?.type === 'chart-board') {
      assert.equal(step.material.dataset.id, 'mino-m04-elmsworth-capstone', `step "${step.id}" uses the wrong dataset`);
    }
  }
});

test('the final independent task reuses the same capstone dataset and requires 150+ words', () => {
  assert.equal(lesson.finalPrompt.chartId, 'mino-m04-elmsworth-capstone');
  assert.equal(lesson.finalPrompt.minWords, 150);
});

// ---------------------------------------------------------------- Part 4: Maps course registration (complete)

test('Maps is registered in TASK1_VISUALS with all four lessons, in order, Lesson 01 as the default', () => {
  const maps = TASK1_VISUALS.find((a) => a.id === 'maps')!;
  assert.equal(maps.courseLessonId, 'map-mastery-01-reading-a-map');
  assert.deepEqual(maps.courseLessonIds, [
    'map-mastery-01-reading-a-map',
    'map-mastery-02-describing-change',
    'map-mastery-03-proposed-plan',
    'map-mastery-04-challenge',
  ]);
});

test('chartTypeState reports Maps as a real course', () => {
  const maps = TASK1_VISUALS.find((a) => a.id === 'maps')!;
  assert.equal(chartTypeState(maps), 'course');
});

// ---------------------------------------------------------------- Part 5: non-regression (Maps course complete)

test('non-regression: Lessons 01-03 are untouched — same datasets, same registration', () => {
  assert.ok(getLesson('map-mastery-01-reading-a-map'));
  assert.ok(getLesson('map-mastery-02-describing-change'));
  assert.ok(getLesson('map-mastery-03-proposed-plan'));
  assert.equal(CHART_DATASETS['mino-m01-hamley-town-map'], MINO_M01_TOWN_MAP);
  assert.equal(CHART_DATASETS['mino-m02-elmbridge-before-after'], MINO_M02_ELMBRIDGE_BEFORE_AFTER);
  assert.equal(CHART_DATASETS['mino-m03-riverside-park-plan'], MINO_M03_RIVERSIDE_PARK_PLAN);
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
