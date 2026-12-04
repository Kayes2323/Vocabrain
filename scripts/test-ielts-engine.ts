/** IELTS engine checks (pure, no network). Run: pnpm test:ielts */
import assert from 'node:assert/strict';
import { isPractice } from '../lib/ielts/session';
import { describeBand, gapToTarget, standingForBand } from '../lib/ielts/band-descriptors';
import { bandLevel, cefrForBand } from '../lib/engine/ielts';
import { ALL_BOOKS, BOOKS, CAMBRIDGE_BOOKS, getTest } from '../lib/ielts/content/index';
import {
  analyseTests, answeredNumbers, countWords, createSession, expandAccepted, isPublishable, normalise, questionSlots, rawToBand,
  remainingSeconds, scoreSection, setAnswer, submit, tick, toggleFlag, validateBook, validateTest, withinLimit,
  type ObjectiveSection, type PracticeTest,
} from '../lib/ielts/index';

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

const t1 = getTest('vb-practice-1')!;
const reading = t1.sections.reading as ObjectiveSection;
const KEY: Record<string, string | string[]> = {
  'r1-q1': 'ii', 'r1-q2': 'iv', 'r1-q3': 'v', 'r1-q4': 'i', 'r1-q5': 'TRUE', 'r1-q6': 'TRUE', 'r1-q7': 'FALSE', 'r1-q8': 'NOT GIVEN',
  'r1-q9': 'insulation', 'r1-q10': 'rainwater', 'r1-q11': 'grants', 'r1-q12': 'education',
  'r2-q13': 'B', 'r2-q14': 'C', 'r2-q15': 'C', 'r2-g2': ['C', 'A'], 'r2-q18': 'Karl Drais', 'r2-q19': 'chain', 'r2-q20': 'rubber tyres',
  'r2-q21': '1817', 'r2-q22': 'front', 'r2-q23': '1885', 'r2-q24': '1890s',
};

test('all library content validates', () => {
  for (const book of [...ALL_BOOKS, ...CAMBRIDGE_BOOKS]) assert.deepEqual(validateBook(book), []);
});

test('validator catches broken content', () => {
  const broken = structuredClone(t1) as PracticeTest;
  const r = broken.sections.reading!;
  r.parts[0].groups[1].questions[0].answer.accepted = ['MAYBE'];
  r.parts[0].groups[1].questions[1].number = 5;
  r.parts[0].groups[2].template = 'only {{9}} here';
  const errors = validateTest(broken).join('\n');
  assert.match(errors, /"MAYBE" is not an option/);
  assert.match(errors, /numbers must run/);
  assert.match(errors, /gaps/);
});

test('unlicensed publisher content is never published', () => {
  assert.equal(isPublishable({ sourceType: 'licensed-publisher', licenseStatus: 'pending-review' }), false);
  assert.equal(isPublishable({ sourceType: 'licensed-publisher', licenseStatus: 'original' }), false);
  assert.equal(isPublishable({ sourceType: 'licensed-publisher', licenseStatus: 'licensed' }), true);
  assert.ok(BOOKS.every((b) => isPublishable(b) && b.tests.every(isPublishable)));
});

test('normalise and optional words', () => {
  assert.equal(normalise('  The   Library. '), 'the library');
  assert.equal(normalise('1,000'), '1000');
  assert.equal(normalise('air‑filled'), 'air-filled');
  assert.deepEqual(expandAccepted('(the) library').sort(), ['library', 'the library']);
});

test('word limits count hyphenated words once and numbers separately', () => {
  assert.deepEqual(countWords('air-filled rubber tyres'), { words: 3, numbers: 0 });
  assert.equal(withinLimit('rubber tyres', { words: 2, number: true }), true);
  assert.equal(withinLimit('air-filled rubber tyres', { words: 2, number: true }), false);
  assert.equal(withinLimit('2 bedrooms', { words: 1, number: true }), true);
  assert.equal(withinLimit('two bedrooms', { words: 1 }), false);
  assert.equal(withinLimit('07723 419 856', { words: 1, number: true }), true, 'spaced phone number is one number');
});

test('perfect answers score 24/24', () => {
  const r = scoreSection(reading, KEY);
  assert.equal(r.total, 24);
  assert.equal(r.correct, 24);
  assert.equal(r.estimatedBand, undefined, 'no band for a partial section');
  assert.deepEqual(r.byPart.map((p) => [p.number, p.correct, p.total]), [[1, 12, 12], [2, 12, 12]]);
});

test('mock test 1: full 40+40, every canonical answer scores, band 9', () => {
  const mock = getTest('vb-mock-1')!;
  for (const skill of ['listening', 'reading'] as const) {
    const section = mock.sections[skill]!;
    const key: Record<string, string> = {};
    for (const part of section.parts) for (const g of part.groups) for (const q of g.questions) {
      if (g.type === 'multiple-choice-multi') key[q.id] = q.answer.accepted[0];
      else key[q.id] = q.answer.accepted[0].replace(/[()]/g, '');
    }
    const r = scoreSection(section, key);
    assert.equal(r.total, 40, skill);
    assert.equal(r.correct, 40, skill);
    assert.equal(r.estimatedBand, 9, skill);
  }
});

test('answers are case/space tolerant; spelling and limits are strict', () => {
  const r = scoreSection(reading, { ...KEY, 'r1-q9': ' INSULATION ', 'r1-q10': 'rainwatter', 'r2-q20': 'air-filled rubber tyres', 'r2-q18': 'drais', 'r1-q5': 'true' });
  const q = (n: number) => r.questions.find((x) => x.number === n)!;
  assert.equal(q(9).correct, true);
  assert.equal(q(10).correct, false);
  assert.equal(q(10).nearMiss, true);
  assert.equal(q(20).correct, false);
  assert.equal(q(20).overLimit, true);
  assert.equal(q(18).correct, true);
  assert.equal(q(5).correct, true);
});

test('choose-TWO is order-free and pooled', () => {
  const one = scoreSection(reading, { 'r2-g2': ['A', 'D'] });
  const q = (n: number) => one.questions.find((x) => x.number === n)!;
  assert.equal([q(16), q(17)].filter((x) => x.correct).length, 1);
  const both = scoreSection(reading, { 'r2-g2': ['C', 'A', 'B'] });
  assert.equal(both.questions.filter((x) => x.number >= 16 && x.number <= 17 && x.correct).length, 2, 'extra letters beyond TWO are ignored');
});

test('breakdown by question type', () => {
  const r = scoreSection(reading, { ...KEY, 'r1-q1': 'iii', 'r1-q2': 'vi' });
  const mh = r.byType.find((t) => t.type === 'matching-headings')!;
  assert.deepEqual([mh.correct, mh.total], [2, 4]);
  assert.equal(r.questions.filter((x) => x.unanswered).length, 0);
  const empty = scoreSection(reading, {});
  assert.equal(empty.questions.filter((x) => x.unanswered).length, 24);
});

test('band conversion for 40-question sections', () => {
  assert.equal(rawToBand('listening', 40), 9);
  assert.equal(rawToBand('listening', 30), 7);
  assert.equal(rawToBand('reading', 30, 'academic'), 7);
  assert.equal(rawToBand('reading', 30, 'general'), 6);
  assert.equal(rawToBand('reading', 23), 6);
  assert.equal(rawToBand('reading', 0), 0);
});

test('session: answer, flag, time, submit', () => {
  let s = createSession(t1, 'reading', new Date('2026-09-26T10:00:00Z'));
  assert.equal(s.timeLimitSeconds, 40 * 60);
  s = setAnswer(s, 'r1-q1', 'ii');
  s = setAnswer(s, 'r2-g2', ['A']);
  s = setAnswer(s, 'r1-q2', 'iv');
  s = setAnswer(s, 'r1-q2', '  ');
  assert.deepEqual([...answeredNumbers(reading, s.answers)].sort((a, b) => a - b), [1, 16]);
  s = toggleFlag(toggleFlag(toggleFlag(s, 7), 3), 7);
  assert.deepEqual(s.flagged, [3]);
  s = tick(s, 100);
  assert.equal(remainingSeconds(s), 2300);
  s = tick(s, 99999);
  assert.equal(remainingSeconds(s), 0);
  s = submit(s, t1, { timedOut: true });
  assert.equal(s.status, 'submitted');
  assert.equal(s.result?.correct, 2);
  assert.equal(setAnswer(s, 'r1-q3', 'v'), s, 'submitted sessions are read-only');
  assert.deepEqual(JSON.parse(JSON.stringify(s)), s, 'sessions serialise cleanly for Firestore');
});

test('question slots cover 1..24 in order', () => {
  const slots = questionSlots(reading);
  assert.deepEqual(slots.map((s) => s.number), Array.from({ length: 24 }, (_, i) => i + 1));
  assert.equal(slots.find((s) => s.number === 17)?.answerKey, 'r2-g2');
});

test('analysis: history, weak areas and evidence-based patterns', () => {
  const run = (answers: Record<string, string | string[]>, at: string, opts: { timedOut?: boolean } = {}) => {
    let s = createSession(t1, 'reading', new Date(at));
    for (const [k, v] of Object.entries(answers)) s = setAnswer(s, k, v);
    return submit(s, t1, opts);
  };
  const weakHeadings = { ...KEY, 'r1-q1': 'iii', 'r1-q2': 'vi', 'r1-q3': 'vii', 'r1-q8': 'TRUE', 'r1-q10': 'rainwatter', 'r2-q13': 'A' };
  delete (weakHeadings as Record<string, unknown>)['r2-q24'];
  const first = run(weakHeadings, '2026-09-20T10:00:00Z', { timedOut: true });
  const second = run({ ...KEY, 'r1-q1': 'iii', 'r1-q3': 'vi' }, '2026-09-22T10:00:00Z');
  const a = analyseTests([second, first, createSession(t1, 'reading')], getTest);

  assert.equal(a.attempts.length, 2, 'in-progress sessions are ignored');
  assert.equal(a.attempts[0].sessionId, second.id, 'newest first');
  const mh = a.byType.find((x) => x.type === 'matching-headings')!;
  assert.deepEqual([mh.correct, mh.total, mh.tests], [3, 8, 2]);
  assert.deepEqual([mh.latest.correct, mh.latest.total], [2, 4]);
  assert.equal(a.weakAreas[0].type, 'matching-headings');
  assert.equal(a.weakAreas[0].guideTopic, 'matching-headings');
  assert.equal(a.weakAreas[0].confidence, 'medium');

  const p = (id: string) => a.patterns.find((x) => x.id === id);
  assert.equal(p('spelling')?.count, 1);
  assert.match(p('spelling')!.evidence[0], /Q10: wrote "rainwatter" \(answer: rainwater\)/);
  assert.equal(p('not-given-confusion')?.count, 1);
  assert.equal(p('distractor')?.count, 2, 'Q8 TRUE and Q13 A are content-marked traps');
  assert.equal(p('ran-out-of-time')?.count, 1);
  assert.equal(p('unanswered'), undefined);
  assert.match(a.dataNote, /2 submitted tests, 48 questions/);
});

test('analysis with no data says so', () => {
  const a = analyseTests([], getTest);
  assert.equal(a.weakAreas.length, 0);
  assert.match(a.dataNote, /No submitted practice tests yet/);
});

test('CEFR levels follow the published IELTS equivalents, and the level of a band is its whole number', () => {
  const expected: [number, string | undefined][] = [[9, 'C2'], [8.5, 'C2'], [8, 'C1'], [7, 'C1'], [6.5, 'B2'], [5.5, 'B2'], [5, 'B1'], [4, 'B1'], [3.5, 'A2'], [3, 'A2'], [2.5, 'A1'], [1, 'A1'], [0.5, undefined], [0, undefined]];
  for (const [band, cefr] of expected) assert.equal(cefrForBand(band), cefr, `band ${band}`);
  assert.equal(cefrForBand(undefined), undefined);
  assert.equal(bandLevel(6.5), 6);
  assert.equal(bandLevel(9), 9);
  assert.equal(bandLevel(0), 0);
});

test('every skill explains every band from 2 to 9 in English and Bangla', () => {
  for (const skill of ['listening', 'reading', 'writing', 'speaking'] as const) {
    for (const band of [9, 8.5, 8, 7, 6.5, 6, 5.5, 5, 4, 3.5, 3, 2.5, 2, 1]) {
      const en = describeBand(skill, band, 'en');
      const bn = describeBand(skill, band, 'bn');
      assert.ok(en && en.length > 20 && /^You /.test(en), `${skill} ${band} en`);
      assert.ok(bn && /[\u0980-\u09FF]/.test(bn), `${skill} ${band} bn`);
    }
    assert.match(describeBand(skill, 0, 'en')!, /nothing to describe/);
    assert.match(describeBand(skill, 0.5, 'bn')!, /[\u0980-\u09FF]/);
    assert.equal(describeBand(skill, undefined, 'bn'), undefined);
    assert.notEqual(describeBand(skill, 7, 'en'), describeBand(skill, 6, 'en'), `${skill}: neighbouring bands read differently`);
  }
});

test('where a score puts the student, and how far the target is', () => {
  const expected: [number, string][] = [[0, 'none'], [3.5, 'starting'], [4, 'building'], [5, 'building'], [5.5, 'developing'], [6, 'solid'], [6.5, 'solid'], [7, 'strong'], [9, 'strong']];
  for (const [band, standing] of expected) assert.equal(standingForBand(band), standing, `band ${band}`);
  assert.equal(gapToTarget(6, 7), 1);
  assert.equal(gapToTarget(6.5, 7), 0.5);
  assert.equal(gapToTarget(7.5, 7), 0);
  assert.equal(gapToTarget(6, undefined), undefined);
});

test('practice mode: no exam clock, marked without a new stored field, and never counted as a Full Mock attempt', () => {
  const full = createSession(t1, 'reading');
  const practice = createSession(t1, 'reading', new Date(), 'practice');
  assert.equal(isPractice(full), false);
  assert.equal(isPractice(practice), true);
  assert.equal(full.timeLimitSeconds, reading.timeLimitMinutes * 60);
  assert.ok(practice.timeLimitSeconds >= 12 * 3600, 'a practice attempt never runs out of time');
  assert.equal(remainingSeconds(tick(practice, 7200)) > 0, true);
  // Stored attempts keep exactly the same fields, which the database rules require.
  assert.deepEqual(Object.keys(practice).sort(), Object.keys(full).sort());
  assert.ok(practice.elapsedSeconds <= practice.timeLimitSeconds);
});

console.log(`\n${passed} passed`);
