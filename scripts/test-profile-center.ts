// Profile Center: every figure comes from stored records; nothing is invented.
import assert from 'node:assert/strict';
import { activityTotals, daysUntilTest, hasNoActivity, profileCompletion, skillActivity, weakAreas } from '../lib/profile-center/summary';
import { emptyProfile } from '../lib/models';

let pass = 0;
const ok = (name: string, fn: () => void) => { fn(); pass++; console.log('PASS', name); };

ok('a brand-new profile has nothing done and no activity', () => {
  const p = emptyProfile('u1');
  const c = profileCompletion(p, false);
  assert.deepEqual([c.done, c.total], [0, 5]);
  assert.equal(c.missing.length, 5);
  assert.equal(hasNoActivity(activityTotals(p)), true);
  assert.deepEqual(weakAreas(p), []);
  for (const s of skillActivity(p)) { assert.equal(s.done, 0); assert.equal(s.estimate, undefined); }
});
ok('completion counts only real, filled fields', () => {
  const p = emptyProfile('u1');
  p.displayName = '  Rafi ';
  p.language = 'bn';
  p.ielts.targetBand = 7;
  p.ielts.currentBands = { reading: 6 };
  p.abroad.subject = 'CS';
  const c = profileCompletion(p, false);
  assert.equal(c.done, 5);
  assert.deepEqual(c.missing, []);
  p.displayName = '   ';
  assert.deepEqual(profileCompletion(p, false).missing, ['name']);
  assert.equal(profileCompletion(p, true).done, 5, 'an account name counts as a name');
  p.ielts.targetBand = undefined; p.ielts.targetUnsure = true;
  assert.equal(profileCompletion(p, true).missing.includes('ieltsGoal'), false, '"not sure" is an answer');
});
ok('days until the test: future, today, past, none', () => {
  const now = new Date(2026, 11, 16, 15, 0);
  assert.equal(daysUntilTest('2026-12-26', now), 10);
  assert.equal(daysUntilTest('2026-12-16T00:00:00.000Z', now), 0);
  assert.equal(daysUntilTest('2026-12-10', now), -6);
  assert.equal(daysUntilTest(undefined, now), undefined);
  assert.equal(daysUntilTest('nonsense', now), undefined);
});
ok('skill activity counts stored records only', () => {
  const p = emptyProfile('u1');
  p.listening.lessons['l1'] = { stagesCompleted: [], attempts: 1, lastPracticedAt: 'x', completedAt: '2026-12-01' };
  p.listening.lessons['l2'] = { stagesCompleted: [], attempts: 1, lastPracticedAt: 'x' };
  p.study.readPassages = ['a', 'b', 'c'];
  p.study.completedTasks = { speaking: 2 };
  p.ielts.currentBands = { writing: 5.5 };
  const by = Object.fromEntries(skillActivity(p).map((s) => [s.skill, s]));
  assert.deepEqual([by.listening.done, by.listening.unit], [1, 'lessons']);
  assert.deepEqual([by.reading.done, by.reading.unit], [3, 'passages']);
  assert.deepEqual([by.speaking.done, by.speaking.unit], [2, 'tasks']);
  assert.equal(by.writing.estimate, 5.5);
});
ok('weak areas: active revision items only, most frequent first, capped', () => {
  const p = emptyProfile('u1');
  const item = (code: string, occurrences: number, status: 'active' | 'mastered') => ({ code, skill: 'writing' as const, firstSeenAt: 'a', lastSeenAt: 'a', occurrences, step: 0, dueAt: 'a', consecutiveIndependent: 0, status });
  p.revision = { items: { 'W-GRA-SVA': item('W-GRA-SVA', 3, 'active'), 'W-X': item('W-X', 9, 'mastered'), 'W-Y': item('W-Y', 5, 'active') } };
  const w = weakAreas(p, 2);
  assert.deepEqual(w.map((x) => x.code), ['W-Y', 'W-GRA-SVA']);
  assert.ok(w.every((x) => x.label.length > 0));
});
ok('activity totals and recent days are real, newest first', () => {
  const p = emptyProfile('u1');
  p.study.mockTestsCompleted = 2;
  p.vocabulary.savedWordIds = ['w1', 'w2'];
  p.study.days = { '2026-12-10': { mode: 'normal', done: ['reading'] }, '2026-12-12': { mode: 'normal', done: ['reading', 'writing'] }, '2026-12-11': { mode: 'normal', done: [] } };
  const a = activityTotals(p);
  assert.equal(a.mockTests, 2); assert.equal(a.wordsSaved, 2);
  assert.deepEqual(a.recentDays, [{ date: '2026-12-12', tasks: 2 }, { date: '2026-12-10', tasks: 1 }]);
  assert.equal(hasNoActivity(a), false);
});
console.log(`${pass} passed`);
