// The test library. Add a book by importing it here; the engine and pages need
// no changes. Publisher content (e.g. Cambridge IELTS 11–21) may only be added
// with `sourceType: 'licensed-publisher'` and `licenseStatus: 'licensed'`.
import type { IELTSSkillId, ObjectiveSkill, PracticeTest, TestBook } from '../model';
import { isPublishable } from '../validate';
import { cambridge15Book } from './cambridge-15';
import { cambridge16Book } from './cambridge-16';
import { cambridge17Book } from './cambridge-17';
import { cambridge18Book } from './cambridge-18';
import { cambridge19Book } from './cambridge-19';
import { cambridge20Book } from './cambridge-20';
import { cambridge21Book } from './cambridge-21';
import { practiceTest1 } from './demo/practice-test-1';
import { mockTest1, mockTest2, mockTest3, mockTest4, mockTest5, mockTest6, mockTest7, mockTest8, mockTest9, mockTest10, mockTest11, mockTest12, mockTest13, mockTest14, mockTest15, mockTest16, mockTest17, mockTest18, mockTest19, mockTest20, mockTest21, mockTest22 } from './vb-mock';

const ALL_BOOKS: TestBook[] = [
  {
    id: 'vb-practice',
    series: 'vocab-brain',
    title: 'Mino Practice Tests',
    order: 0,
    source: 'Mino',
    sourceType: 'vocab-brain-original',
    licenseStatus: 'original',
    dateAdded: '2026-09-26',
    tests: [practiceTest1],
  },
  {
    id: 'vb-mock',
    series: 'vocab-brain',
    title: 'Mino Academic Mock Tests',
    order: 1,
    source: 'Mino',
    sourceType: 'vocab-brain-original',
    licenseStatus: 'original',
    dateAdded: '2026-09-26',
    tests: [mockTest1, mockTest2, mockTest3, mockTest4, mockTest5, mockTest6, mockTest7, mockTest8, mockTest9, mockTest10, mockTest11, mockTest12, mockTest13, mockTest14, mockTest15, mockTest16, mockTest17, mockTest18, mockTest19, mockTest20, mockTest21, mockTest22],
  },
];

/** Books students can see: publishable only, newest edition first. */
export const BOOKS: TestBook[] = ALL_BOOKS.filter(isPublishable)
  .map((b) => ({ ...b, tests: b.tests.filter(isPublishable) }))
  .sort((a, b) => b.order - a.order);

/** Licensed Cambridge IELTS editions wired into the Cambridge Test Library. */
export const CAMBRIDGE_BOOKS: TestBook[] = [cambridge15Book, cambridge16Book, cambridge17Book, cambridge18Book, cambridge19Book, cambridge20Book, cambridge21Book]
  .filter(isPublishable)
  .map((b) => ({ ...b, tests: b.tests.filter(isPublishable) }))
  .sort((a, b) => b.order - a.order);

export function getBook(id: string): TestBook | undefined {
  return [...BOOKS, ...CAMBRIDGE_BOOKS].find((b) => b.id === id);
}

export function getTest(id: string): PracticeTest | undefined {
  return [...BOOKS, ...CAMBRIDGE_BOOKS].flatMap((b) => b.tests).find((t) => t.id === id);
}

/** Skills a test can run in the engine today (objective sections). */
export function objectiveSkills(test: PracticeTest): ObjectiveSkill[] {
  return (['listening', 'reading'] as const).filter((s) => test.sections[s]);
}

export { ALL_BOOKS };

/** Every skill a test has, in test order. */
export function testSkills(test: PracticeTest): IELTSSkillId[] {
  return (['listening', 'reading', 'writing', 'speaking'] as const).filter((s) => test.sections[s]);
}
