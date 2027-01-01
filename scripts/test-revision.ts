// Revision engine: schedule 1/3/7/14/30, mastery gate (two consecutive independent successes on different days), reopen, no credit without evidence.
import assert from 'node:assert/strict';
import { MASTERY_SUCCESSES, REVISION_INTERVALS_DAYS, dueItems, emptyRevision, noteErrors, recordRevision, revisionSummary } from '../lib/learning/revision';
import { withProfileDefaults } from '../lib/services/profile-repository';

let pass = 0;
const ok = (name: string, fn: () => void) => { fn(); pass++; console.log('PASS', name); };
const D = (day: number, hour = 9) => new Date(Date.UTC(2026, 0, day, hour)).toISOString();
const CODE = 'W-GRA-SVA';

ok('schedule is 1, 3, 7, 14, 30 days', () => assert.deepEqual([...REVISION_INTERVALS_DAYS], [1, 3, 7, 14, 30]));
ok('an error becomes an item due tomorrow; unknown codes are ignored', () => {
  const p = noteErrors(undefined, [CODE, 'NOT-A-CODE'], D(1));
  assert.deepEqual(Object.keys(p.items), [CODE]);
  assert.equal(p.items[CODE].dueAt, D(2));
  assert.equal(dueItems(p, D(1, 20)).length, 0);
  assert.equal(dueItems(p, D(2)).length, 1);
});
ok('the same error in another answer only counts the occurrence', () => {
  const p = noteErrors(noteErrors(undefined, [CODE], D(1)), [CODE, CODE], D(3));
  assert.equal(p.items[CODE].occurrences, 2);
  assert.equal(p.items[CODE].dueAt, D(2));
});
ok('one independent success moves to the next interval, not mastery', () => {
  let p = noteErrors(undefined, [CODE], D(1));
  p = recordRevision(p, CODE, 'success', true, D(2));
  assert.equal(p.items[CODE].status, 'active');
  assert.equal(p.items[CODE].consecutiveIndependent, 1);
  assert.equal(p.items[CODE].step, 1);
  assert.equal(p.items[CODE].dueAt, D(5));
});
ok('two consecutive independent successes on different days master it', () => {
  let p = noteErrors(undefined, [CODE], D(1));
  p = recordRevision(p, CODE, 'success', true, D(2));
  p = recordRevision(p, CODE, 'success', true, D(5));
  assert.equal(MASTERY_SUCCESSES, 2);
  assert.equal(p.items[CODE].status, 'mastered');
  assert.equal(dueItems(p, D(60)).length, 0);
});
ok('a second success on the same day does not count (no cramming)', () => {
  let p = noteErrors(undefined, [CODE], D(1));
  p = recordRevision(p, CODE, 'success', true, D(2, 9));
  p = recordRevision(p, CODE, 'success', true, D(2, 18));
  assert.equal(p.items[CODE].consecutiveIndependent, 1);
  assert.equal(p.items[CODE].status, 'active');
});
ok('success with help gives no credit', () => {
  let p = noteErrors(undefined, [CODE], D(1));
  p = recordRevision(p, CODE, 'success', false, D(2));
  assert.equal(p.items[CODE].consecutiveIndependent, 0);
  assert.equal(p.items[CODE].step, 0);
  assert.equal(p.items[CODE].dueAt, D(3));
});
ok('an unchecked answer (unsure) changes no score and no step', () => {
  let p = noteErrors(undefined, [CODE], D(1));
  p = recordRevision(p, CODE, 'success', true, D(2));
  const before = p.items[CODE];
  p = recordRevision(p, CODE, 'unsure', true, D(5));
  assert.equal(p.items[CODE].consecutiveIndependent, before.consecutiveIndependent);
  assert.equal(p.items[CODE].step, before.step);
  assert.equal(p.items[CODE].status, 'active');
});
ok('a failure breaks the streak and steps back', () => {
  let p = noteErrors(undefined, [CODE], D(1));
  p = recordRevision(p, CODE, 'success', true, D(2));
  p = recordRevision(p, CODE, 'fail', true, D(5));
  assert.equal(p.items[CODE].consecutiveIndependent, 0);
  assert.equal(p.items[CODE].step, 0);
  p = recordRevision(p, CODE, 'success', true, D(6));
  assert.equal(p.items[CODE].status, 'active', 'one success after a failure is not mastery');
});
ok('the error coming back reopens a mastered item', () => {
  let p = noteErrors(undefined, [CODE], D(1));
  p = recordRevision(p, CODE, 'success', true, D(2));
  p = recordRevision(p, CODE, 'success', true, D(5));
  p = noteErrors(p, [CODE], D(40));
  assert.equal(p.items[CODE].status, 'active');
  assert.equal(p.items[CODE].consecutiveIndependent, 0);
  assert.ok(p.items[CODE].reopenedAt);
});
ok('summary counts', () => {
  let p = noteErrors(undefined, [CODE, 'W-GRA-ARTICLE'], D(1));
  p = recordRevision(p, CODE, 'success', true, D(2));
  p = recordRevision(p, CODE, 'success', true, D(5));
  const s = revisionSummary(p, D(6));
  assert.equal(s.total, 2);
  assert.equal(s.mastered, 1);
});
ok('an old-shape profile (no revision field) loads and revision starts empty', () => {
  const old = { userId: 'u1', updatedAt: '2025-01-01T00:00:00.000Z', writingStudio: { lessons: {}, practice: [], mistakes: [], exams: [] } } as never;
  const prof = withProfileDefaults('u1', old);
  assert.equal(prof.revision, undefined);
  assert.equal(revisionSummary(prof.revision, D(1)).total, 0);
  const next = noteErrors(prof.revision, [CODE], D(1));
  assert.equal(Object.keys(next.items).length, 1);
  assert.ok(emptyRevision().schemaVersion === 1);
});
console.log(`${pass} passed`);

import { deriveFourMetrics } from '../lib/learning/metrics';
import { emptyProfile } from '../lib/models/profile';
{
  const sub = (id: string, band: number | null, graded: boolean, codes: string[], corrected: boolean) => ({ id, at: D(1), task: 1 as const, source: 'exam:task1', title: 't', originalText: 'x', wordCount: 150, band, graded, errorCodes: codes, ...(corrected ? { corrections: [{ original: 'a', fixed: 'b' }] } : {}) });
  ok('four metrics: a new learner has no evidence, not zeros', () => {
    const m = deriveFourMetrics(emptyProfile('u'), D(1));
    assert.equal(m.accuracy.writingBand, null);
    assert.equal(m.independence.selfCorrectedShare, null);
    assert.equal(m.independence.revisionIndependentShare, null);
    assert.equal(m.retention.masteredShare, null);
    assert.equal(m.completion.submissions, 0);
  });
  ok('four metrics: ungraded answers never feed accuracy', () => {
    const p = emptyProfile('u');
    p.writingStudio.submissions = [sub('1', 6.5, true, [CODE], true), sub('2', null, false, [], false), sub('3', 7, true, [], false)];
    const m = deriveFourMetrics(p, D(1));
    assert.equal(m.accuracy.writingBand, 6.8);
    assert.equal(m.accuracy.writingSamples, 2);
    assert.equal(m.completion.submissions, 3);
    assert.equal(m.independence.selfCorrectedShare, 100);
    assert.equal(m.independence.selfCorrectedOf, 1);
  });
  ok('four metrics: retention and independence come from revision', () => {
    const p = emptyProfile('u');
    let r = noteErrors(undefined, [CODE, 'W-GRA-ARTICLE'], D(1));
    r = recordRevision(r, CODE, 'success', true, D(2));
    r = recordRevision(r, CODE, 'success', true, D(5));
    r = recordRevision(r, 'W-GRA-ARTICLE', 'fail', true, D(2));
    p.revision = r;
    const m = deriveFourMetrics(p, D(6));
    assert.equal(m.retention.mastered, 1);
    assert.equal(m.retention.tracked, 2);
    assert.equal(m.retention.masteredShare, 50);
    assert.equal(m.independence.revisionAttempts, 2);
    assert.equal(m.independence.revisionIndependentShare, 50);
  });
  console.log(`${pass} passed`);
}

import { checkRevisionAnswer, exercisesFor } from '../lib/learning/revision';
ok('revision answers: a match succeeds, anything else is unsure (never wrong)', () => {
  assert.equal(checkRevisionAnswer('The chart shows', 'the chart shows.'), 'success');
  assert.equal(checkRevisionAnswer('The chart shows', 'The chart is showing'), 'unsure');
  assert.equal(checkRevisionAnswer('The chart shows', '   '), 'unsure');
  assert.equal(checkRevisionAnswer('an apple', 'I do not want an apple'), 'unsure');
  assert.equal(checkRevisionAnswer('is', 'this'), 'unsure');
  assert.equal(checkRevisionAnswer('The chart shows', '  THE   chart shows! '), 'success');
  assert.equal(checkRevisionAnswer('!!!', '!!!'), 'unsure');
});
ok('exercises come only from the learner\'s own mistakes with that code, newest first, no duplicates', () => {
  const ms = [
    { quote: 'a', fix: 'A', code: CODE },
    { quote: 'b', fix: 'B', code: 'W-GRA-ARTICLE' },
    { quote: 'c', fix: 'C', code: CODE },
    { quote: 'c', fix: 'C2', code: CODE },
    { quote: '', fix: 'x', code: CODE },
  ];
  assert.deepEqual(exercisesFor(CODE, ms).map((e) => e.quote), ['c', 'a']);
  assert.deepEqual(exercisesFor('L-SPELLING', ms), []);
});
console.log(`${pass} passed`);

import { noteAttemptOnce } from '../lib/learning/revision';
ok('a finished attempt is counted once; reopening it changes nothing; its phrases become exercises', () => {
  const ms = [{ quote: 'it are big', fix: 'it is big', code: 'S-GRA-TENSE' }, { quote: 'x', fix: 'y' }];
  const a = noteAttemptOnce(undefined, 'sess-1', ms, D(1));
  assert.equal(a.items['S-GRA-TENSE'].occurrences, 1);
  assert.equal(a.phrases?.length, 1);
  const b = noteAttemptOnce(a, 'sess-1', ms, D(2));
  assert.deepEqual(b, a);
  const c = noteAttemptOnce(a, 'sess-2', ms, D(3));
  assert.equal(c.items['S-GRA-TENSE'].occurrences, 2);
  assert.equal(c.phrases?.length, 1, 'the same phrase is not stored twice');
});
console.log(`${pass} passed`);
