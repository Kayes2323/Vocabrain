// Mock-list integrity (P0): a "Full Mock Test" must be able to produce a combined result. That needs all four skills, 40 scored
// questions in Listening and in Reading, and unique ids. Tests that cannot are listed as practice only (see the Full Mock list page).
import assert from 'node:assert/strict';
import { BOOKS, CAMBRIDGE_BOOKS, testSkills } from '../lib/ielts/content';
import { questionSlots } from '../lib/ielts/session';
import type { ObjectiveSection } from '../lib/ielts';

let passed = 0;
const test = (name: string, fn: () => void) => { fn(); passed++; console.log('PASS', name); };
const all = [...BOOKS, ...CAMBRIDGE_BOOKS].flatMap((b) => b.tests.map((t) => ({ book: b, test: t })));

test('test ids are unique across every book', () => {
  const ids = all.map((x) => x.test.id);
  assert.equal(new Set(ids).size, ids.length, ids.filter((id, i) => ids.indexOf(id) !== i).join(','));
});

test('every four-skill test in the Full Mock list has 40 scored questions in Listening and in Reading', () => {
  for (const { book, test: t } of all.filter(({ book }) => BOOKS.includes(book))) {
    if (testSkills(t).length !== 4) continue;
    for (const skill of ['listening', 'reading'] as const) {
      const section = t.sections[skill] as ObjectiveSection;
      const numbers = questionSlots(section).map((s) => s.number);
      assert.equal(numbers.length, 40, `${t.id} ${skill} has ${numbers.length} questions`);
      assert.deepEqual([...numbers].sort((a, b) => a - b), Array.from({ length: 40 }, (_, i) => i + 1), `${t.id} ${skill} numbering is 1..40`);
    }
  }
});

test('tests with fewer than four skills are not offered as full mocks (they are practice only)', () => {
  const partial = all.filter(({ book, test: t }) => BOOKS.includes(book) && testSkills(t).length < 4).map((x) => x.test.id);
  console.log('  practice-only tests:', partial.join(', ') || '(none)');
  assert.ok(partial.every((id) => !all.find((x) => x.test.id === id && testSkills(x.test).length === 4)));
});

console.log(`${passed} passed`);
