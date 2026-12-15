// Evidence linking: every mock's answer quotes are located in the transcript (Listening) or passage (Reading), or reported as unlocated.
import assert from 'node:assert/strict';
import { BOOKS } from '../lib/ielts/content';
import { errorCodeForResult, locateInPassage, locateInScript } from '../lib/ielts/evidence';
import type { QuestionResult } from '../lib/ielts/scoring';

let pass = 0;
const ok = (name: string, fn: () => void) => { fn(); pass++; console.log('PASS', name); };

const stats = { l: { total: 0, found: 0, missing: [] as string[] }, r: { total: 0, span: 0, para: 0, missing: [] as string[] } };
const ALL_TESTS = BOOKS.filter((b) => b.licenseStatus === 'original').flatMap((b) => b.tests);
for (const test of ALL_TESTS) {
  for (const sec of [test.sections.listening, test.sections.reading]) {
    if (!sec) continue;
    for (const part of sec.parts) for (const g of part.groups) for (const q of g.questions) {
      const ev = q.explanation?.evidence;
      if (!ev) continue;
      if (sec.skill === 'listening' && part.audio?.script) {
        stats.l.total++;
        const loc = locateInScript(part.audio.script, ev.quote);
        if (loc.kind === 'line') stats.l.found++; else stats.l.missing.push(`${test.id}:${q.id}`);
      }
      if (sec.skill === 'reading' && part.passage) {
        stats.r.total++;
        const loc = locateInPassage(part.passage.paragraphs, ev.quote, ev.paragraphId);
        if (loc.kind === 'span') stats.r.span++; else if (loc.kind === 'paragraph') stats.r.para++; else stats.r.missing.push(`${test.id}:${q.id}`);
      }
    }
  }
}
console.log(JSON.stringify({ l: { ...stats.l, missing: stats.l.missing.length }, r: { ...stats.r, missing: stats.r.missing.length } }));
if (stats.l.missing.length) console.log('listening unlocated:', stats.l.missing.slice(0, 10).join(', '));
if (stats.r.missing.length) console.log('reading unlocated:', stats.r.missing.slice(0, 10).join(', '));

ok('Listening: at least 90% of evidence quotes are located in the script', () => assert.ok(stats.l.found / stats.l.total >= 0.9, `${stats.l.found}/${stats.l.total}`));
ok('Reading: at least 90% of evidence quotes are located to the exact characters', () => assert.ok(stats.r.span / stats.r.total >= 0.9, `${stats.r.span}/${stats.r.total}`));
ok('an unrelated quote is unlocated, never guessed', () => {
  assert.equal(locateInScript([{ speaker: 'A', voice: 'female', text: 'Hello there, how are you today?' }], 'The mitochondria is the powerhouse').kind, 'unlocated');
  assert.equal(locateInPassage([{ id: 'A', text: 'Some text here.' }], 'nothing like it').kind, 'unlocated');
});
ok('a quote across punctuation and case still matches its line', () => {
  const r = locateInScript([{ speaker: 'A', voice: 'female', text: "It's Emma Collins." }, { speaker: 'B', voice: 'male', text: 'Thanks.' }], "IT'S emma, Collins!");
  assert.deepEqual(r, { kind: 'line', lineIndex: 0 });
});
const res = (o: Partial<QuestionResult>): QuestionResult => ({ questionId: 'q', number: 1, partId: 'p', groupId: 'g', type: 'sentence-completion', given: 'x', expected: ['y'], correct: false, unanswered: false, ...o });
ok('error codes appear only when the result shows them', () => {
  assert.equal(errorCodeForResult(res({ nearMiss: true }), 'listening'), 'L-SPELLING');
  assert.equal(errorCodeForResult(res({ overLimit: true }), 'reading'), 'R-WORD-LIMIT');
  assert.equal(errorCodeForResult(res({ type: 'true-false-not-given', given: 'TRUE', expected: ['NOT GIVEN'] }), 'reading'), 'R-NOT-GIVEN');
  assert.equal(errorCodeForResult(res({}), 'listening'), undefined);
  assert.equal(errorCodeForResult(res({ correct: true }), 'listening'), undefined);
  assert.equal(errorCodeForResult(res({ unanswered: true }), 'reading'), undefined);
});
console.log(`${pass} passed`);

// ---- estimated line starts for narrated recordings
import recordings from '../lib/ielts/content/vb-mock/listening-audio.json';
import { estimateLineStarts } from '../lib/ielts/evidence';
{
  let parts = 0;
  let estimated = 0;
  const bad: string[] = [];
  for (const test of ALL_TESTS) {
    for (const part of test.sections.listening?.parts ?? []) {
      const rec = (recordings as Record<string, { duration: number }>)[`${test.id}:${part.id}`];
      if (!part.audio?.script || !rec) continue;
      parts++;
      const starts = estimateLineStarts(part.audio, rec.duration);
      if (!starts) continue;
      estimated++;
      const mono = starts.every((v, i) => i === 0 || v >= starts[i - 1]);
      if (!mono || starts[starts.length - 1] > rec.duration || starts[0] < 0) bad.push(`${test.id}:${part.id}`);
    }
  }
  console.log(JSON.stringify({ parts, estimated, bad }));
  ok('line start estimates are ordered and inside the recording for every part that gets one', () => { assert.equal(bad.length, 0, bad.join(',')); assert.ok(estimated > 0); });
  ok('no estimate without cues, sets or a narrated recording', () => {
    assert.equal(estimateLineStarts({ script: [{ speaker: 'A', voice: 'female', text: 'hello there friend' }] }), undefined);
  });
  console.log(`${pass} passed`);
}
