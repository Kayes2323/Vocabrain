// Screenshots of My Brain with a realistic, varied set of words (analysis tool, not a pass/fail spec).
import { createBrainWord } from '../../lib/engine';
import { deriveStatus, wordConfidence } from '../../lib/engine/brain';
import type { BrainWord, WordInfo } from '../../lib/models';
import { BASE, launch, putDoc, shot, signUp, uidOf } from './helpers';

const W: [string, string, string, string[]][] = [
  ['mitigate', 'make something less severe', 'কমানো, প্রশমিত করা', ['alleviate', 'reduce']],
  ['sustain', 'keep something going over time', 'টিকিয়ে রাখা', ['maintain']],
  ['fluctuate', 'change often, up and down', 'ওঠানামা করা', ['vary']],
  ['substantial', 'large in amount or importance', 'যথেষ্ট, বিশাল', ['considerable']],
  ['allocate', 'give out for a particular purpose', 'বরাদ্দ করা', ['assign']],
  ['inevitable', 'certain to happen', 'অনিবার্য', ['unavoidable']],
  ['comprehensive', 'including everything needed', 'ব্যাপক', ['thorough']],
  ['deteriorate', 'become worse', 'অবনতি হওয়া', ['decline']],
  ['reluctant', 'not willing to do something', 'অনিচ্ছুক', ['unwilling']],
  ['scarce', 'not enough in supply', 'দুষ্প্রাপ্য', ['rare']],
  ['advocate', 'publicly support an idea', 'সমর্থন করা', ['support']],
  ['ambiguous', 'having more than one meaning', 'অস্পষ্ট', ['unclear']],
  ['coherent', 'logical and consistent', 'সুসংগত', ['logical']],
  ['plausible', 'seems likely to be true', 'বিশ্বাসযোগ্য', ['credible']],
];
const SETUP: { stage: number; rc: number; ok: number; wr: number; sp: number; dueIn: number; fail?: number; src?: boolean }[] = [
  { stage: 0, rc: 0, ok: 0, wr: 0, sp: 0, dueIn: -1, src: true }, { stage: 0, rc: 0, ok: 0, wr: 0, sp: 0, dueIn: -1, src: true }, { stage: 0, rc: 0, ok: 0, wr: 0, sp: 0, dueIn: -1 },
  { stage: 1, rc: 2, ok: 1, wr: 0, sp: 0, dueIn: -1, fail: 1 }, { stage: 1, rc: 1, ok: 1, wr: 0, sp: 0, dueIn: 1 }, { stage: 2, rc: 3, ok: 2, wr: 0, sp: 0, dueIn: 2 },
  { stage: 2, rc: 3, ok: 3, wr: 1, sp: 0, dueIn: 3 }, { stage: 3, rc: 4, ok: 3, wr: 1, sp: 0, dueIn: 5 }, { stage: 4, rc: 5, ok: 5, wr: 2, sp: 1, dueIn: 8 },
  { stage: 4, rc: 5, ok: 4, wr: 1, sp: 1, dueIn: 9 }, { stage: 5, rc: 7, ok: 7, wr: 2, sp: 2, dueIn: 20 }, { stage: 6, rc: 9, ok: 9, wr: 3, sp: 2, dueIn: 40 },
  { stage: 5, rc: 8, ok: 8, wr: 2, sp: 1, dueIn: 25 }, { stage: 1, rc: 1, ok: 0, wr: 0, sp: 0, dueIn: -1, fail: 1 },
];

async function main() {
  const browser = await launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await ctx.addInitScript('window.__name = (f) => f;');
  const p = await ctx.newPage();
  await signUp(p, 'Rafi', `bshots-${Date.now()}@test.dev`, 'en');
  const uid = (await uidOf(p))!;
  const now = Date.now();
  let firstId = '';
  for (let i = 0; i < W.length; i++) {
    const [word, meaning, bn, syn] = W[i];
    const s = SETUP[i];
    const info: WordInfo = { word, lemma: word, meaning, meaningBn: bn, partOfSpeech: i % 3 === 0 ? 'verb' : i % 3 === 1 ? 'adjective' : 'noun', synonyms: syn, antonyms: [], collocations: i % 2 ? [`${word} the issue`] : [], exampleSentence: `Governments must ${word} the problem.`, dictionarySource: 'glossary' };
    const base = createBrainWord(info, s.src === false || i % 4 === 3 ? { type: 'manual' } as never : { type: 'reading-passage', title: 'The Rise of Urban Farming', passageId: 'x', licenseStatus: 'original' }, i % 4 === 3 ? undefined : `Cities need to ${word} resources as populations grow.`, new Date(now - (20 - i) * 86_400_000));
    const w: BrainWord = { ...base, stage: s.stage, recallCount: s.rc, successfulRecallCount: s.ok, consecutiveFailures: s.fail ?? 0, writingUsageCount: s.wr, speakingUsageCount: s.sp, nextReviewAt: new Date(now + s.dueIn * 86_400_000).toISOString() } as BrainWord;
    w.status = deriveStatus(w);
    w.recallHistory = Array.from({ length: s.rc }, (_, k) => ({ at: new Date(now - k * 86_400_000).toISOString(), exercise: 'meaning' as const, correct: k < s.ok }));
    w.confidence = wordConfidence(w);
    if (i === 3) firstId = w.id;
    await putDoc(`users/${uid}/vocabulary/${w.id}`, w as unknown as object);
  }
  for (const [name, url, full] of [
    ['hub', '/ielts/vocabulary', true], ['notebook', '/ielts/vocabulary/notebook', true], ['word', `/ielts/vocabulary/notebook/${firstId}`, true], ['review', '/review', false],
  ] as const) {
    await p.goto(BASE + url, { waitUntil: 'load' });
    await p.waitForTimeout(3500);
    await shot(p, `bux-phone-${name}`, full);
  }
  await p.setViewportSize({ width: 1440, height: 900 });
  for (const [name, url] of [['hub', '/ielts/vocabulary'], ['notebook', '/ielts/vocabulary/notebook'], ['word', `/ielts/vocabulary/notebook/${firstId}`], ['review', '/review']] as const) {
    await p.goto(BASE + url, { waitUntil: 'load' });
    await p.waitForTimeout(3000);
    await shot(p, `bux-desk-${name}`, true);
  }
  await browser.close();
}
main().catch((e) => { console.error(e); process.exit(1); });
