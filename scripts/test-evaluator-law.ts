// Evaluator law for the Writing Studio (P0): no band without evidence, empty never scores, unavailable is never success,
// ungraded work is labelled and not counted. Pure decision logic only; the screens are covered by scripts/e2e/p0-evaluator-matrix.e2e.ts.
import assert from 'node:assert/strict';
import { checkEssay, examOverall, fromAI, fromLocal, isGraded, isRetryableFailure, precheckSubmission, MIN_WORDS_FOR_BAND } from '../lib/writing-studio/feedback';
import { deriveAcademyStats, recordExam, recordLesson, recordSubmission, recurringErrorCodes, submissionsNewestFirst, updateSubmission } from '../lib/writing-studio/progress';
import { TASK1_MODULES } from '../lib/writing-studio/content';
import type { WritingStudioProgress } from '../lib/models';
import { writingOverall } from '../lib/ielts/feedback';
import { roundHalf } from '../lib/ielts/feedback';

import { FEEDBACK_QUALITY_RULES } from '../lib/ai/server/assess';
import { CHART_ANSWER_LIMITS, checkChartAnswerLimit, checkRateLimit } from '../lib/ai/server/rate-limit';

let passed = 0;
const test = (name: string, fn: () => void) => { fn(); passed++; console.log('PASS', name); };
const empty = (): WritingStudioProgress => ({ lessons: {}, practice: [], mistakes: [], exams: [] });
const essay = (words: number) => Array.from({ length: words }, (_, i) => `word${i}`).join(' ') + '.';
const aiTask = (band: number | null) => ({ band, criteria: [], strengths: [], mistakes: [], actions: [], vocabulary: [], betterSentences: [] }) as unknown as Parameters<typeof fromAI>[0];

test('precheck: empty, whitespace and newlines are empty; under the minimum is short; enough is ok', () => {
  assert.equal(precheckSubmission('', 150), 'empty');
  assert.equal(precheckSubmission('   \n\t ', 150), 'empty');
  assert.equal(precheckSubmission(essay(4), 150), 'short');
  assert.equal(precheckSubmission(essay(150), 150), 'ok');
});

test('the local checker never produces a band, for any length, language or scope', () => {
  for (const words of [0, 3, 14, 15, 60, 160, 300]) {
    for (const reason of [undefined, 'unauthenticated', 'timeout', 'unavailable'] as const) {
      const f = fromLocal(checkEssay(essay(words), 150, 'task1', 'full'), reason);
      assert.equal(f.band, null, `${words} words / ${reason}`);
      assert.equal(isGraded(f), false);
    }
  }
});

test('only Mino with a real band counts as graded; an AI answer with no band (too little writing) does not', () => {
  assert.equal(isGraded(fromAI(aiTask(6.5), 160, 150)), true);
  assert.equal(isGraded(fromAI(aiTask(null), 10, 150)), false);
});

test('which failures may be retried: busy/timeout/unavailable/rate limit yes; signed out, not configured, invalid no', () => {
  for (const r of ['timeout', 'provider_busy', 'unavailable', 'rate_limited']) assert.equal(isRetryableFailure(r), true, r);
  for (const r of ['unauthenticated', 'not_configured', 'invalid_request', undefined]) assert.equal(isRetryableFailure(r), false, String(r));
});

test('MIN_WORDS_FOR_BAND matches the server floor', () => {
  assert.equal(MIN_WORDS_FOR_BAND, 15);
});

test('full test overall needs BOTH tasks assessed; one task alone is not an overall; single-task modes use their own band', () => {
  assert.equal(examOverall('full', 6, null), null);
  assert.equal(examOverall('full', null, 6.5), null);
  assert.equal(examOverall('full', null, null), null);
  assert.equal(examOverall('full', 6, 7), writingOverall(6, 7));
  assert.equal(examOverall('full', 6.5, 5.5), roundHalf((6.5 + 2 * 5.5) / 3));
  assert.equal(examOverall('task1', 6, null), 6);
  assert.equal(examOverall('task2', null, 5.5), 5.5);
  assert.equal(examOverall('task1', null, null), null);
});

test('progress: an ungraded lesson attempt is recorded as ungraded; a later graded one upgrades it; a later failure never downgrades it', () => {
  let p = recordLesson(empty(), 'x', 1, null, false);
  assert.equal(p.lessons.x.graded, false);
  assert.equal(p.lessons.x.attempts, 1);
  p = recordLesson(p, 'x', 1, 6.5, true);
  assert.equal(p.lessons.x.graded, true);
  p = recordLesson(p, 'x', 1, null, false);
  assert.equal(p.lessons.x.graded, true, 'a graded result is not erased by a later failed assessment');
  assert.equal(p.lessons.x.bestBand, 6.5);
});

test('progress: an old lesson record with no graded field is read as graded (backward compatible)', () => {
  const old: WritingStudioProgress = { ...empty(), lessons: { y: { task: 1, completedAt: '2026-01-01T00:00:00.000Z', attempts: 1, lastBand: 6, bestBand: 6 } } };
  const next = recordLesson(old, 'y', 1, null, false);
  assert.equal(next.lessons.y.graded, true);
});

test('progress: ungraded exams are kept in the history but not counted as exams taken; old exam records count', () => {
  let p = recordExam(empty(), 'task1', null, null, null, false);
  assert.equal(p.exams.length, 1);
  assert.equal(p.exams[0].graded, false);
  assert.equal(deriveAcademyStats(p, 'task1', TASK1_MODULES).mockTestsTaken, 0);
  p = recordExam(p, 'task1', 6, null, 6, true);
  assert.equal(deriveAcademyStats(p, 'task1', TASK1_MODULES).mockTestsTaken, 1);
  const old: WritingStudioProgress = { ...empty(), exams: [{ at: '2026-01-01T00:00:00.000Z', mode: 'task1', task1Band: 6, task2Band: null, overallBand: 6 }] };
  assert.equal(deriveAcademyStats(old, 'task1', TASK1_MODULES).mockTestsTaken, 1);
});

test('the assessment prompt carries the feedback-quality rules (swap test, no invented data, no templates, indicative band)', () => {
  for (const needle of ['swap test', 'Never invent data', 'memorised sentence templates', 'never an official score', 'THIS answer']) {
    assert.ok(FEEDBACK_QUALITY_RULES.includes(needle), needle);
  }
});

test('board checks have their own limit: many of them never use up the chat/essay allowance, and the limit is honest when reached', () => {
  const now = Date.now();
  const uid = `limit-test-${now}`;
  for (let i = 0; i < CHART_ANSWER_LIMITS.perMinute; i++) checkChartAnswerLimit(uid, now + i);
  assert.throws(() => checkChartAnswerLimit(uid, now + 1000), (e: unknown) => (e as { code?: string; detail?: string }).code === 'rate_limited' && /chart-answer per-minute/.test((e as { detail?: string }).detail ?? ''));
  // the chat/essay allowance for the same student is untouched
  assert.doesNotThrow(() => checkRateLimit(uid, now + 1000));
  // a minute later the board limit has recovered
  assert.doesNotThrow(() => checkChartAnswerLimit(uid, now + 61_000));
});

const sub = (id: string, codes: string[] = []) => ({ id, at: '2026-12-15T00:00:00.000Z', task: 1 as const, source: 'lesson:x', title: 'T', originalText: 'a b c', wordCount: 3, band: null, graded: false, errorCodes: codes });
test('submission history: newest first, capped, a repeated id replaces (no duplicate), old profiles without the list work', () => {
  let p = empty();
  assert.deepEqual(submissionsNewestFirst(p), []);
  for (let i = 0; i < 25; i++) p = recordSubmission(p, sub(`s${i}`));
  assert.equal(p.submissions!.length, 20);
  assert.equal(submissionsNewestFirst(p)[0].id, 's24');
  p = recordSubmission(p, { ...sub('s24'), band: 6.5, graded: true });
  assert.equal(p.submissions!.filter((s) => s.id === 's24').length, 1);
  assert.equal(p.submissions!.find((s) => s.id === 's24')!.graded, true);
});
test('submission history: self-corrections and the improved version are stored on the same record; unknown id changes nothing', () => {
  let p = recordSubmission(empty(), sub('a'));
  p = updateSubmission(p, 'a', { corrections: [{ original: 'x', fixed: 'y' }] });
  p = updateSubmission(p, 'a', { improvedText: 'better', ownRewrite: { improved: 'b', mine: 'c' } });
  const r = p.submissions![0];
  assert.deepEqual(r.corrections, [{ original: 'x', fixed: 'y' }]);
  assert.equal(r.improvedText, 'better');
  assert.deepEqual(updateSubmission(p, 'nope', { band: 9 }), p);
});
test('recurring errors: a code is recurring only when it appears in 3 separate answers (twice in one answer counts once)', () => {
  let p = empty();
  p = recordSubmission(p, sub('1', ['W-GRA-SVA', 'W-GRA-SVA']));
  p = recordSubmission(p, sub('2', ['W-GRA-SVA']));
  assert.deepEqual(recurringErrorCodes(p), []);
  p = recordSubmission(p, sub('3', ['W-GRA-SVA', 'W-CC-LINKER']));
  assert.deepEqual(recurringErrorCodes(p), [{ code: 'W-GRA-SVA', answers: 3 }]);
});

console.log(`${passed} passed`);
