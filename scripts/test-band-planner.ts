/** Band planner checks (pure, no network). Run: pnpm test:band */
import assert from 'node:assert/strict';
import { IELTS_SKILLS } from '../lib/constants';
import { overallBand } from '../lib/engine/ielts';
import {
  bandLevel, estimateFromRaw, isValidBand, overallAfterChange, overallOf, parseBand, parseRaw, skillInsights, targetRoutes, type Scores,
} from '../lib/engine/band-planner';

let passed = 0;
const test = (name: string, fn: () => void) => {
  try { fn(); passed++; console.log(`PASS ${name}`); } catch (e) { console.log(`FAIL ${name}\n  ${(e as Error).message}`); process.exitCode = 1; }
};
const sc = (l: number, r: number, w: number, s: number): Scores => ({ listening: l, reading: r, writing: w, speaking: s });

test('IELTS rounding examples (average → overall)', () => {
  // Four skills summing to 4×average: .125 → down, .25 → up to .5, .75 → up to next whole.
  assert.equal(overallOf(sc(6, 6, 6.5, 6)), 6.0); // 6.125
  assert.equal(overallOf(sc(6, 6.5, 6.5, 6)), 6.5); // 6.25
  assert.equal(overallOf(sc(7, 7, 7, 6)), 7.0); // 6.75
  assert.equal(overallOf(sc(7, 7, 7.5, 7)), 7.0); // 7.125
  assert.equal(overallOf(sc(7, 7.5, 7.5, 7)), 7.5); // 7.25
  assert.equal(overallOf(sc(6, 6.5, 6.5, 6.5)), 6.5); // 6.375 → 6.5
  assert.equal(overallOf(sc(6.5, 6.5, 6.5, 6)), 6.5); // 6.375
  assert.equal(overallOf(sc(6, 6, 6.5, 7)), 6.5); // 6.375
  assert.equal(overallOf(sc(6, 6.5, 6.5, 7)), 6.5); // 6.5
  assert.equal(overallOf(sc(6.5, 6.5, 7, 7)), 7.0); // 6.75
  assert.equal(overallOf(sc(5.5, 6, 6, 6)), 6.0); // 5.875
  assert.equal(overallOf(sc(5.5, 5.5, 5.5, 5.5)), 5.5);
  assert.equal(overallOf(sc(9, 9, 9, 9)), 9);
  assert.equal(overallOf(sc(0, 0, 0, 0)), 0);
});

test('spec example scenarios', () => {
  assert.equal(overallOf(sc(7, 7, 6, 6.5)), 6.5); // A: 6.625 → 6.5
  assert.equal(overallOf(sc(7.5, 6.5, 6.5, 6.5)), 7.0); // B: 6.75 → 7.0
});

test('every valid band increments is accepted, others rejected', () => {
  for (let i = 0; i <= 18; i++) assert.ok(isValidBand(i / 2), String(i / 2));
  for (const bad of [-0.5, 9.5, 6.25, 6.1, NaN, Infinity, '6', null, undefined]) assert.equal(isValidBand(bad), false, String(bad));
  assert.equal(parseBand('6.5'), 6.5);
  assert.equal(parseBand('6,5'), 6.5);
  for (const bad of ['', ' ', 'abc', '6.3', '10', '-1']) assert.equal(parseBand(bad), undefined, bad);
});

test('overall equals the profile utility for all combinations of 4.5–8 (consistency)', () => {
  for (let a = 4.5; a <= 8; a += 0.5) for (let b = 4.5; b <= 8; b += 0.5) {
    const s = sc(a, b, 6, 6.5);
    assert.equal(overallOf(s), overallBand(s));
    const avg = (a + b + 12.5) / 4;
    const expected = Math.floor(avg * 2 + 0.5) / 2;
    assert.equal(overallOf(s), expected);
  }
});

test('raw input validation', () => {
  assert.equal(parseRaw('0'), 0);
  assert.equal(parseRaw('40'), 40);
  for (const bad of ['', '41', '-1', '3.5', 'x', '007x']) assert.equal(parseRaw(bad), undefined, bad);
});

test('Listening raw → band boundaries', () => {
  const cases: [number, number][] = [[40, 9], [39, 9], [38, 8.5], [37, 8.5], [36, 8], [35, 8], [34, 7.5], [32, 7.5], [31, 7], [30, 7], [29, 6.5], [26, 6.5], [25, 6], [23, 6], [22, 5.5], [18, 5.5], [17, 5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [3, 0], [0, 0]];
  for (const [raw, band] of cases) assert.equal(estimateFromRaw('listening', raw), band, `listening ${raw}`);
});

test('Academic Reading raw → band boundaries', () => {
  const cases: [number, number][] = [[40, 9], [39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [0, 0]];
  for (const [raw, band] of cases) assert.equal(estimateFromRaw('academic-reading', raw), band, `academic ${raw}`);
});

test('General Training Reading raw → band boundaries', () => {
  const cases: [number, number][] = [[40, 9], [39, 8.5], [37, 8], [36, 7.5], [34, 7], [32, 6.5], [30, 6], [27, 5.5], [23, 5], [19, 4.5], [15, 4], [12, 3.5], [9, 3], [6, 2.5], [0, 0]];
  for (const [raw, band] of cases) assert.equal(estimateFromRaw('general-reading', raw), band, `general ${raw}`);
});

test('raw → band is monotonic and in range for all tables', () => {
  for (const kind of ['listening', 'academic-reading', 'general-reading'] as const) {
    let prev = -1;
    for (let raw = 0; raw <= 40; raw++) {
      const band = estimateFromRaw(kind, raw);
      assert.ok(isValidBand(band) && band >= prev, `${kind} ${raw}`);
      prev = band;
    }
  }
});

test('band level names', () => {
  assert.equal(bandLevel(9), 'expert');
  assert.equal(bandLevel(6.5), 'competent');
  assert.equal(bandLevel(0), 'notAttempted');
});

test('target routes: spec example (6.5, 6, 5.5, 6 → 7.0) offers several valid options', () => {
  const current = sc(6.5, 6, 5.5, 6);
  assert.equal(overallOf(current), 6.0);
  const routes = targetRoutes(current, 7);
  assert.ok(routes.length >= 3, `only ${routes.length} routes`);
  for (const route of routes) {
    assert.ok(route.overall >= 7);
    for (const k of IELTS_SKILLS) assert.ok(route.raises[k] >= 0 && route.scores[k] <= 9);
    // every raise is necessary
    for (const k of IELTS_SKILLS) if (route.raises[k] > 0) assert.ok(overallOf({ ...route.scores, [k]: route.scores[k] - 0.5 }) < 7);
  }
  // not all routes depend on the same skill: a "must improve X" claim would be false
  const touched = routes.map((r) => IELTS_SKILLS.filter((k) => r.raises[k] > 0).join(','));
  assert.ok(new Set(touched).size >= 2);
});

test('target routes: already reached → none; unreachable → none', () => {
  assert.deepEqual(targetRoutes(sc(7, 7, 7, 7), 7), []);
  assert.deepEqual(targetRoutes(sc(7, 7, 7, 7), 6.5), []);
  assert.deepEqual(targetRoutes(sc(4, 4, 4, 4), 9), []);
});

test('target routes: cap 9 and +2 per skill', () => {
  for (const route of targetRoutes(sc(8, 8, 8, 8), 8.5)) for (const k of IELTS_SKILLS) assert.ok(route.scores[k] <= 9);
});

test('insights: lowest/highest and target gaps are deterministic', () => {
  const ins = skillInsights(sc(6.5, 6, 5.5, 6), 7);
  const writing = ins.find((i) => i.skill === 'writing')!;
  assert.ok(writing.isLowest && writing.belowTarget && writing.gapToTarget === 1.5);
  assert.ok(ins.find((i) => i.skill === 'listening')!.isHighest);
  const flat = skillInsights(sc(6, 6, 6, 6), 7);
  assert.ok(flat.every((i) => !i.isLowest && !i.isHighest));
  assert.equal(skillInsights(sc(6, 6, 6, 6))[0].gapToTarget, undefined);
});

test('what-if reports before/after/delta', () => {
  const r = overallAfterChange(sc(6.5, 6, 5.5, 6), 'writing', 6.5);
  assert.equal(r.before, 6.0);
  assert.equal(r.after, 6.5);
  assert.equal(r.delta, 0.5);
});

console.log(`\n${passed} passed`);

// ---------- history ----------
import { buildHistory, isValidReport, latestFromAttempts, reportId, type BandReport } from '../lib/engine/band-history';
import type { TestSession } from '../lib/ielts';

const session = (over: Partial<TestSession>): TestSession => ({ id: 's', testId: 't', bookId: 'b', skill: 'listening', status: 'submitted', startedAt: '2026-01-01T00:00:00Z', updatedAt: '2026-01-01T00:10:00Z', submittedAt: '2026-01-01T00:10:00Z', timeLimitSeconds: 1800, elapsedSeconds: 600, answers: {}, flagged: [], currentNumber: 1, ...over });

test('history labels sources and never marks estimates verified', () => {
  const report: BandReport = { id: 'r1', createdAt: '2026-03-01T10:00:00Z', source: 'calculator', bands: sc(6, 6, 6, 6), overall: 6 };
  const h = buildHistory({
    sessions: [
      session({ id: 'a', skill: 'listening', result: { correct: 30, total: 40, estimatedBand: 7 } as TestSession['result'] }),
      session({ id: 'b', skill: 'reading', status: 'in-progress', result: { correct: 30, total: 40, estimatedBand: 7 } as TestSession['result'] }),
      session({ id: 'c', skill: 'writing', submittedAt: '2026-02-01T00:00:00Z', feedback: { skill: 'writing', generatedAt: 'x', model: 'm', overall: 6.5, tasks: [], notes: [] } }),
    ],
    diagnostic: { completedAt: '2026-01-15T00:00:00Z', method: 'self-assessment', bands: sc(5.5, 5.5, 5.5, 5.5) },
    reports: [report],
  });
  assert.deepEqual(h.map((e) => e.source), ['calculator', 'mino-feedback', 'diagnostic', 'mock-test']);
  assert.equal(h.filter((e) => e.verified).length, 1);
  assert.ok(h.find((e) => e.source === 'mock-test')!.overall === undefined);
  assert.equal(h.find((e) => e.source === 'diagnostic')!.overall, 5.5);
});

test('history is empty without data; latestFromAttempts picks newest per skill', () => {
  assert.deepEqual(buildHistory({ sessions: [], reports: [] }), []);
  const latest = latestFromAttempts([
    session({ id: 'old', skill: 'reading', submittedAt: '2026-01-01T00:00:00Z', result: { correct: 20, total: 40, estimatedBand: 5.5 } as TestSession['result'] }),
    session({ id: 'new', skill: 'reading', submittedAt: '2026-02-01T00:00:00Z', result: { correct: 30, total: 40, estimatedBand: 7 } as TestSession['result'] }),
  ]);
  assert.equal(latest.reading?.band, 7);
  assert.equal(latest.listening, undefined);
});

test('report ids are stable (no duplicates for the same result on one day) and validated', () => {
  const a = reportId('calculator', sc(6.5, 6, 5.5, 6), 7, '2026-03-01T10:00:00Z');
  const b = reportId('calculator', sc(6.5, 6, 5.5, 6), 7, '2026-03-01T18:30:00Z');
  assert.equal(a, b);
  assert.notEqual(a, reportId('calculator', sc(6.5, 6, 5.5, 6.5), 7, '2026-03-01T10:00:00Z'));
  assert.ok(isValidReport({ id: a, createdAt: 'x', source: 'calculator', bands: sc(6.5, 6, 5.5, 6), overall: 6 }));
  assert.equal(isValidReport({ id: a, createdAt: 'x', source: 'calculator', bands: sc(6.3, 6, 5.5, 6), overall: 6 }), false);
  assert.equal(isValidReport({ id: a, createdAt: 'x', source: 'mock-test', bands: sc(6, 6, 6, 6), overall: 6 }), false);
});

console.log(`${passed} passed (incl. history)`);
