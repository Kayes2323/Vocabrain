import assert from 'node:assert/strict';
import { createBrainWord, deriveStatus } from '../lib/engine';
import { brainMastery, journeyCounts, journeyStage, recallMinutes, sortForNotebook, wordMastery } from '../lib/engine/mastery';
import type { BrainWord, WordInfo } from '../lib/models';

let passed = 0;
function test(name: string, fn: () => void) {
  try { fn(); passed++; console.log('PASS', name); } catch (e) { console.error('FAIL', name, e); process.exitCode = 1; }
}
const info = (lemma: string): WordInfo => ({ word: lemma, lemma, meaning: 'm', partOfSpeech: 'verb', synonyms: [], antonyms: [], collocations: [], dictionarySource: 'glossary' });
const word = (lemma: string, p: Partial<BrainWord> = {}, due = true): BrainWord => {
  const w = createBrainWord(info(lemma), { type: 'manual', title: 'Saved by you' }, undefined, new Date('2026-01-01'));
  const merged = { ...w, ...p, nextReviewAt: due ? '2026-01-01T00:00:00.000Z' : '2099-01-01T00:00:00.000Z' } as BrainWord;
  return { ...merged, status: deriveStatus(merged) };
};

test('mastery is half memory, a quarter writing, a quarter speaking', () => {
  assert.equal(wordMastery(word('a')).percent, 0);
  assert.equal(wordMastery(word('a', { stage: 5 })).percent, 50);
  assert.equal(wordMastery(word('a', { stage: 5, writingUsageCount: 1 })).percent, 75);
  assert.equal(wordMastery(word('a', { stage: 5, writingUsageCount: 1, speakingUsageCount: 2 })).percent, 100);
  assert.equal(wordMastery(word('a', { stage: 6, writingUsageCount: 1, speakingUsageCount: 1 })).percent, 100, 'stage above 5 does not exceed 100');
});

test('100% mastery is exactly the mastered status (one rule, never two)', () => {
  for (const stage of [0, 2, 4, 5, 6]) for (const wr of [0, 1]) for (const sp of [0, 1]) {
    const w = word('x', { stage, writingUsageCount: wr, speakingUsageCount: sp });
    assert.equal(wordMastery(w).percent === 100, w.status === 'mastered', `stage ${stage} w${wr} s${sp}`);
  }
});

test('the next step: memory first, then writing, then speaking', () => {
  assert.equal(wordMastery(word('a', { stage: 0 })).next, 'recall');
  assert.equal(wordMastery(word('a', { stage: 2 })).next, 'writing');
  assert.equal(wordMastery(word('a', { stage: 3, writingUsageCount: 1 })).next, 'speaking');
  assert.equal(wordMastery(word('a', { stage: 3, writingUsageCount: 1, speakingUsageCount: 1 })).next, 'recall');
  assert.equal(wordMastery(word('a', { stage: 5, writingUsageCount: 1, speakingUsageCount: 1 })).next, null);
});

test('the six internal statuses show as four stages, and the counts add up to the total', () => {
  const words = [word('a'), word('b', { recallCount: 1 }), word('c', { stage: 2 }), word('d', { stage: 2, writingUsageCount: 1 }), word('e', { stage: 5, writingUsageCount: 1, speakingUsageCount: 1 })];
  assert.deepEqual(words.map(journeyStage), ['new', 'learning', 'learning', 'strong', 'mastered']);
  const c = journeyCounts(words);
  assert.equal(c.new + c.learning + c.strong + c.mastered, words.length);
  assert.equal(brainMastery([]), 0);
});

test('notebook order: missed words first, then due, then the rest; recall time is at least one minute', () => {
  const missed = word('missed', { consecutiveFailures: 1, recallCount: 1 });
  const due = word('due');
  const later = word('later', {}, false);
  assert.deepEqual(sortForNotebook([later, due, missed], new Date('2026-06-01')).map((w) => w.word), ['missed', 'due', 'later']);
  assert.equal(recallMinutes(1), 1);
  assert.equal(recallMinutes(12), 5);
});

console.log(`\n${passed} passed`);
