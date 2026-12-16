/** Study Profile Passport: new questions, completeness, readiness, export/delete. Run: pnpm test:passport */
import assert from 'node:assert/strict';
import { answerQuestion, clearAnswer, profileAnswer, PROFILE_QUESTION_IDS, PROFILE_QUESTIONS } from '../lib/abroad/profile-questions';
import { deleteAnswers, exportPassport, featuresFor, nextQuestions, PASSPORT_FIELDS, passportStatus } from '../lib/abroad/profile-passport';
import { studentProfileForMino } from '../lib/abroad/summary';
import type { StudyAbroadProfile } from '../lib/models';

const NOW = new Date('2026-12-16T00:00:00Z');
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
const feat = (a: StudyAbroadProfile, f: string) => passportStatus(a).features.find((x) => x.feature === f)!;

test('every question id has a definition, and every passport field is a goal field or a real question', () => {
  for (const id of PROFILE_QUESTION_IDS) assert.ok(PROFILE_QUESTIONS[id], id);
  const goal = ['degreeLevel', 'subject', 'targetIntake', 'dreamCountry'];
  for (const f of PASSPORT_FIELDS) assert.ok(goal.includes(f.id) || PROFILE_QUESTION_IDS.includes(f.id as never), f.id);
  assert.equal(new Set(PASSPORT_FIELDS.map((f) => f.id)).size, PASSPORT_FIELDS.length, 'no duplicated field');
});

test('an empty profile: 0 answered, every feature not ready, nothing is assumed', () => {
  const s = passportStatus({});
  assert.equal(s.answered, 0);
  assert.equal(s.percent, 0);
  for (const f of s.features) assert.equal(f.readiness, 'not-ready', f.feature);
  assert.ok(s.next, 'a next question is always offered');
});

test('IELTS subscores: half-band steps only; saved under english.subscores; other answers kept', () => {
  let a: StudyAbroadProfile = answerQuestion({}, 'ielts', 6.5, NOW);
  a = answerQuestion(a, 'ieltsListening', 7, NOW);
  a = answerQuestion(a, 'ieltsWriting', 6, NOW);
  assert.deepEqual(a.student?.english, { ielts: 6.5, subscores: { listening: 7, writing: 6 } });
  for (const bad of [9.5, -1, 6.7, 10]) assert.equal(answerQuestion(a, 'ieltsReading', bad, NOW), a, `band ${bad} rejected`);
  a = clearAnswer(a, 'ieltsListening', NOW);
  assert.equal(profileAnswer(a, 'ieltsListening'), undefined);
  assert.equal(profileAnswer(a, 'ieltsWriting'), 6, 'clearing one subscore keeps the rest');
});

test('test month and planned month must be YYYY-MM; study gap a whole number', () => {
  let a: StudyAbroadProfile = answerQuestion({}, 'ieltsTestMonth', '2026-09', NOW);
  assert.equal(profileAnswer(a, 'ieltsTestMonth'), '2026-09');
  for (const bad of ['2026-13', '09/2026', 'September', '2026-9']) assert.equal(answerQuestion(a, 'plannedTestMonth', bad, NOW), a, bad);
  a = answerQuestion(a, 'gapYears', 2, NOW);
  assert.equal(a.student?.education?.gapYears, 2);
  for (const bad of [-1, 1.5, 31]) assert.equal(answerQuestion(a, 'gapYears', bad, NOW), a);
});

test('a planned test is never shown as an achieved score: planned target lives apart from ielts', () => {
  const a = answerQuestion(answerQuestion({}, 'englishTestStatus', 'planned', NOW), 'plannedIelts', 7, NOW);
  assert.equal(profileAnswer(a, 'ielts'), undefined);
  assert.equal(a.student?.english?.plannedIelts, 7);
});

test('preferred subjects: comma list, at most 5, round-trips as text; clear removes it', () => {
  let a: StudyAbroadProfile = answerQuestion({}, 'preferredSubjects', 'Computer Science, Data Science ; Business Informatics', NOW);
  assert.deepEqual(a.student?.preferences?.subjects, ['Computer Science', 'Data Science', 'Business Informatics']);
  assert.equal(profileAnswer(a, 'preferredSubjects'), 'Computer Science, Data Science, Business Informatics');
  assert.equal(answerQuestion(a, 'preferredSubjects', 'a,b,c,d,e,f', NOW), a, 'more than 5 rejected');
  a = clearAnswer(a, 'preferredSubjects', NOW);
  assert.equal(profileAnswer(a, 'preferredSubjects'), undefined);
});

test('choices only accept their own options; consent stores a yes/no with a time', () => {
  const a: StudyAbroadProfile = {};
  assert.equal(answerQuestion(a, 'fundingNeed', 'free-money' as never, NOW), a);
  assert.equal(answerQuestion(a, 'passport', 'have', NOW).student?.passport, 'have');
  const c = answerQuestion(a, 'consent', 'no', NOW);
  assert.equal(c.student?.consent?.personalisation, false);
  assert.ok(c.student?.consent?.at);
  assert.equal(profileAnswer(c, 'consent'), 'no');
});

test('no field collects a passport number, bank detail or document', () => {
  const ids = JSON.stringify([...PROFILE_QUESTION_IDS]);
  assert.ok(!/number|bank|account|upload|file/i.test(ids), ids);
  assert.deepEqual(PROFILE_QUESTIONS.passport.options, ['have', 'applying', 'not-yet']);
});

test('English-test fields count only when they apply; an old IELTS score counts as "taken"', () => {
  const none = passportStatus({}).groups.find((g) => g.group === 'language')!;
  assert.ok(!none.missing.includes('ieltsListening') && !none.missing.includes('plannedIelts'), 'subscores/planned hidden until status known');
  const taken = passportStatus(answerQuestion({}, 'englishTestStatus', 'taken', NOW)).groups.find((g) => g.group === 'language')!;
  assert.ok(taken.missing.includes('ieltsListening') && !taken.missing.includes('plannedIelts'));
  const planned = passportStatus(answerQuestion({}, 'englishTestStatus', 'planned', NOW)).groups.find((g) => g.group === 'language')!;
  assert.ok(planned.missing.includes('plannedIelts') && !planned.missing.includes('ieltsListening'));
  const legacy = answerQuestion({}, 'ielts', 6.5, NOW);
  assert.ok(!passportStatus(legacy).features.find((f) => f.feature === 'eligibility')!.missingCritical.includes('englishTestStatus'));
});

test('readiness: missing critical answers are named; ready only when all critical are given; never a probability', () => {
  let a: StudyAbroadProfile = { degreeLevel: 'bachelors', subject: 'Business Informatics' };
  assert.equal(feat(a, 'programmeSearch').readiness, 'partial');
  assert.deepEqual(feat(a, 'programmeSearch').missingCritical.sort(), ['studyLanguage', 'tuitionBudget']);
  a = answerQuestion(answerQuestion(a, 'studyLanguage', 'en', NOW), 'tuitionBudget', { amount: 5000, currency: 'EUR' }, NOW);
  assert.equal(feat(a, 'programmeSearch').readiness, 'ready');
  assert.equal(feat(a, 'eligibility').readiness, 'partial', 'eligibility still needs education, result, nationality, test status');
  assert.ok(feat(a, 'programmeSearch').using.includes('subject'));
  const s = JSON.stringify(passportStatus(a));
  assert.ok(!/probab|chance|admission/i.test(s), 'no admission wording');
});

test('percent counts only applicable fields and rises as answers are given', () => {
  const a0 = passportStatus({});
  const a1 = passportStatus(answerQuestion({ degreeLevel: 'masters' }, 'nationality', 'bangladesh', NOW));
  assert.ok(a1.answered === 2 && a1.percent > a0.percent);
  assert.ok(a1.percent <= 100);
});

test('the next question is a critical one first', () => {
  const s = passportStatus({});
  const critical = PASSPORT_FIELDS.filter((f) => f.critical).map((f) => f.id);
  assert.ok(critical.includes(s.next as never));
});

test('every answer says which features use it; passport and consent feed no ranking', () => {
  assert.deepEqual(featuresFor('subject'), ['programmeSearch', 'eligibility']);
  assert.deepEqual(featuresFor('passport'), []);
  assert.deepEqual(featuresFor('consent'), []);
});

test('export holds only what the student entered; delete removes answers but keeps goal, shortlist, journey', () => {
  let a: StudyAbroadProfile = { degreeLevel: 'bachelors', dreamCountryCode: 'DE', preferredCountryCodes: ['DE', 'HU'], journey: { marks: { x: { done: true } as never } } };
  a = answerQuestion(a, 'nationality', 'bangladesh', NOW);
  const out = exportPassport(a, NOW);
  assert.equal(out.exportedAt, NOW.toISOString());
  assert.deepEqual(out.answers, a.student);
  assert.equal(out.goal.dreamCountryCode, 'DE');
  const d = deleteAnswers(a);
  assert.equal(d.student, undefined);
  assert.equal(d.degreeLevel, 'bachelors');
  assert.deepEqual(d.preferredCountryCodes, ['DE', 'HU']);
  assert.ok(d.journey);
  assert.ok(passportStatus(d).features.find((f) => f.feature === 'eligibility')!.missingCritical.includes('nationality'), 'answers are gone, the goal remains');
});

test('nextQuestions: critical first, skipped ones leave the queue, goal fields are never asked inline', () => {
  const q = nextQuestions({});
  assert.ok(q.length > 10);
  assert.ok(!(q as string[]).includes('degreeLevel') && !(q as string[]).includes('subject'), 'goal is set in setup');
  const critical = PASSPORT_FIELDS.filter((f) => f.critical && f.editIn === 'profile').map((f) => f.id);
  assert.ok(critical.includes(q[0] as never));
  const after = nextQuestions({}, [q[0]]);
  assert.ok(!after.includes(q[0]) && after.length === q.length - 1);
  assert.deepEqual(nextQuestions({}, q), [], 'skipping everything empties the queue (nothing is forced)');
});

test('consent "no": Mino is given nothing from the profile answers; "yes" or no answer shares as before', () => {
  let a = answerQuestion({}, 'ielts', 6.5, NOW);
  assert.equal(studentProfileForMino(a).ielts, '6.5');
  a = answerQuestion(a, 'consent', 'no', NOW);
  const m = studentProfileForMino(a);
  assert.equal(m.ielts, 'withheld by the student');
  assert.equal(m.consent, 'no');
  assert.equal(studentProfileForMino(answerQuestion(a, 'consent', 'yes', NOW)).ielts, '6.5');
});

console.log(`\n${passed} passed${process.exitCode ? ', with failures' : ''}`);
