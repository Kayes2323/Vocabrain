import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { cambridge17Book } from '../lib/ielts/content/cambridge-17';
import { validateBook } from '../lib/ielts/validate';
import { expandAccepted, scoreSection, type Answers } from '../lib/ielts/scoring';
import { getCambridgeBook, launchableTest } from '../lib/ielts/content/cambridge-catalog';

assert.equal(cambridge17Book.tests.length, 4);
assert.deepEqual(validateBook(cambridge17Book), []);
for (const test of cambridge17Book.tests) {
  for (const skill of ['listening', 'reading'] as const) {
    const section = test.sections[skill]!;
    assert.equal(section.parts.length, skill === 'listening' ? 4 : 3);
    const answers: Answers = {};
    for (const part of section.parts) {
      for (const src of part.passage?.sourcePages ?? []) assert.ok(existsSync('public' + src), src);
      for (const group of part.groups) {
        assert.ok(group.sourceScan && group.image && existsSync('public' + group.image.src), group.id);
        if (group.type === 'multiple-choice-multi') answers[group.id] = group.questions.map(q => q.answer.accepted[0]).reverse();
        else for (const q of group.questions) answers[q.id] = expandAccepted(q.answer.accepted[0])[0];
      }
    }
    const result = scoreSection(section, answers);
    assert.equal(result.total, 40);
    assert.equal(result.correct, 40, test.id + ' ' + skill + ' ' + JSON.stringify(result.questions.filter(q => !q.correct)));
    assert.equal(scoreSection(section, {}).correct, 0);
  }
  assert.equal(test.sections.writing!.tasks.length, 2);
  assert.ok(existsSync('public' + test.sections.writing!.tasks[0].image!.src));
  assert.equal(test.sections.speaking!.parts.length, 3);
  assert.equal(test.sections.speaking!.parts[2].questions.length, 6);
}
const catalog = getCambridgeBook('cambridge-17')!;
assert.equal(catalog.tests.filter(launchableTest).length, 4);
console.log('Cambridge 17: all 4 tests, 320 answers, 8 writing tasks, 12 speaking parts and image paths passed.');
