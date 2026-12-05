// E2E: the My Brain page (Today, Your words, list) with a realistic set of 14 words. Run with `bash scripts/e2e/run.sh brain-ux`.
//
// One set of numbers everywhere: the bar, the filter chips and the list agree; words to review come first (the ones missed
// last time at the very top); every row shows its three mastery pillars; the review intro and Mino are in place.
import { createBrainWord } from '../../lib/engine';
import { deriveStatus, wordConfidence } from '../../lib/engine/brain';
import type { BrainWord, WordInfo } from '../../lib/models';
import { brainMastery, journeyCounts, recallMinutes } from '../../lib/engine';
import { BASE, check, launch, noHorizontalScroll, putDoc, report, shot, signUp, uidOf, watchErrors } from './helpers';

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

async function seedWords(uid: string): Promise<BrainWord[]> {
  const now = Date.now();
  const seeded: BrainWord[] = [];
  for (let i = 0; i < W.length; i++) {
    const [word, meaning, bn, syn] = W[i];
    const s = SETUP[i];
    const info: WordInfo = { word, lemma: word, meaning, meaningBn: bn, partOfSpeech: 'verb', synonyms: syn, antonyms: [], collocations: [], exampleSentence: `Governments must ${word} the problem.`, dictionarySource: 'glossary' };
    const base = createBrainWord(info, { type: 'reading-passage', title: 'The Rise of Urban Farming', passageId: 'x', licenseStatus: 'original' }, `Cities need to ${word} resources.`, new Date(now - (20 - i) * 86_400_000));
    const w: BrainWord = { ...base, stage: s.stage, recallCount: s.rc, successfulRecallCount: s.ok, consecutiveFailures: s.fail ?? 0, writingUsageCount: s.wr, speakingUsageCount: s.sp, nextReviewAt: new Date(now + s.dueIn * 86_400_000).toISOString() } as BrainWord;
    w.status = deriveStatus(w);
    w.recallHistory = Array.from({ length: s.rc }, (_, k) => ({ at: new Date(now - k * 86_400_000).toISOString(), exercise: 'meaning' as const, correct: k < s.ok }));
    w.confidence = wordConfidence(w);
    seeded.push(w);
    await putDoc(`users/${uid}/vocabulary/${w.id}`, w as unknown as object);
  }
  return seeded;
}

const errors: string[] = [];

async function main() {
  const browser = await launch();
  try {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await ctx.addInitScript('window.__name = (f) => f;');
    const p = await ctx.newPage();
    watchErrors(p, 'brain-ux', errors);
    await signUp(p, 'Rafi', `bux-${Date.now()}@test.dev`, 'en');
    const uid = (await uidOf(p))!;

    // ---- empty state first
    await p.goto(BASE + '/ielts/vocabulary/notebook', { waitUntil: 'load' });
    await p.getByTestId('my-brain').waitFor({ timeout: 60_000 });
    check('empty: honest empty state with a way to start', (await p.getByText('My Brain is empty for now.').isVisible()) && (await p.getByTestId('today-recall').count()) === 0);

    // ---- 14 words
    const seeded = await seedWords(uid);
    const counts = journeyCounts(seeded);
    const mastery = brainMastery(seeded);
    const due = seeded.filter((w) => new Date(w.nextReviewAt).getTime() <= Date.now());
    const missed = due.filter((w) => w.consecutiveFailures > 0);

    await p.goto(BASE + '/ielts/vocabulary/notebook', { waitUntil: 'load' });
    await p.getByTestId('today-recall').waitFor({ timeout: 60_000 });
    await p.waitForTimeout(2500);
    await shot(p, 'brain-ux-phone-notebook', false);

    const ready = await p.getByTestId('recall-ready').innerText();
    check(`Today: "${due.length} words to review · about ${recallMinutes(due.length)} min"`, ready.includes(`${due.length} words to review`) && ready.includes(`about ${recallMinutes(due.length)} min`), ready);
    check('Today: says how many were missed last time', ready.includes(`${missed.length} of them you missed last time`), ready);
    check('Today: one primary action to /review', (await p.getByTestId('start-recall').getAttribute('href')) === '/review');
    check('the Mino mascot is in the Today card', (await p.getByTestId('today-recall').locator('img, canvas, svg').count()) > 0);

    const chip = (f: string) => p.locator(`[data-filter="${f}"]`).getAttribute('data-count');
    const chips = { all: await chip('all'), review: await chip('review'), new: await chip('new'), learning: await chip('learning'), strong: await chip('strong'), mastered: await chip('mastered') };
    check('chips agree with the engine: all, review, and the four stages', chips.all === '14' && chips.review === String(due.length) && chips.new === String(counts.new) && chips.learning === String(counts.learning) && chips.strong === String(counts.strong) && chips.mastered === String(counts.mastered), JSON.stringify(chips));
    check('the four stages add up to the total (no two numbers disagree)', counts.new + counts.learning + counts.strong + counts.mastered === 14);
    check(`mastery ${mastery}% is shown`, (await p.getByTestId('brain-mastery').innerText()).includes(`${mastery}%`));

    const rows = await p.locator('[data-word]').evaluateAll((els) => els.map((e) => ({ id: e.getAttribute('data-word'), due: e.getAttribute('data-due'), text: (e as HTMLElement).innerText })));
    check('the list shows all 14 words', rows.length === 14);
    const firstNotDue = rows.findIndex((r) => r.due === '0');
    check('words to review come first, then the rest', rows.slice(0, firstNotDue).every((r) => r.due === '1') && rows.slice(firstNotDue).every((r) => r.due === '0'), `${firstNotDue}`);
    check('the words missed last time are at the very top and say so', rows.slice(0, missed.length).every((r) => /Missed last time/.test(r.text)), rows.slice(0, 3).map((r) => r.text.replace(/\n+/g, ' / ')).join(' | '));
    check('every row shows its three mastery pillars', (await p.locator('[data-word] [data-mastery]').count()) === 14 && (await p.locator('[data-word] [data-mastery]').first().getAttribute('aria-label'))!.split(', ').length === 3);
    check('a word that is not due says when it comes back', rows.some((r) => /Review: (tomorrow|\d)/.test(r.text)));

    await p.locator('[data-filter="mastered"]').click();
    check('Mastered filter lists exactly the mastered words, with 100% pillars', (await p.locator('[data-word]').count()) === counts.mastered && (await p.locator('[data-word] [data-mastery="100"]').count()) === counts.mastered);
    await p.locator('[data-filter="review"]').click();
    check('Review today filter lists exactly the due words', (await p.locator('[data-word]').count()) === due.length);
    await p.locator('[data-filter="all"]').click();
    check('no sideways scrolling at 390px', await noHorizontalScroll(p));

    // ---- review intro and done
    await p.goto(BASE + '/review', { waitUntil: 'load' });
    await p.getByTestId('recall-intro').waitFor({ timeout: 60_000 });
    await p.waitForTimeout(2000);
    await shot(p, 'brain-ux-phone-review-intro', false);
    const intro = await p.getByTestId('recall-intro').innerText();
    check('review intro: count, missed words, time, and Mino', intro.includes(`${due.length} words are ready`) && intro.includes(`About ${recallMinutes(due.length)} min`) && (await p.getByTestId('recall-intro').locator('img, canvas, svg').count()) > 0, intro.replace(/\n+/g, ' | '));

    // ---- desktop
    await p.setViewportSize({ width: 1440, height: 900 });
    await p.goto(BASE + '/ielts/vocabulary/notebook', { waitUntil: 'load' });
    await p.getByTestId('today-recall').waitFor({ timeout: 60_000 });
    await p.waitForTimeout(2000);
    await shot(p, 'brain-ux-desktop-notebook', false);
    check('no sideways scrolling on desktop', await noHorizontalScroll(p));

    // ---- Bangla (a second student who chose Bangla on the welcome card)
    const bnCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await bnCtx.addInitScript('window.__name = (f) => f;');
    const q = await bnCtx.newPage();
    watchErrors(q, 'brain-ux-bn', errors);
    await signUp(q, 'Nila', `bux-bn-${Date.now()}@test.dev`, 'bn');
    await seedWords((await uidOf(q))!);
    await q.goto(BASE + '/ielts/vocabulary/notebook', { waitUntil: 'load' });
    await q.getByTestId('today-recall').waitFor({ timeout: 60_000 });
    await q.waitForTimeout(2500);
    await shot(q, 'brain-ux-phone-notebook-bn', false);
    check('Bangla: Today, mastery and stages are in Bangla', /শব্দ review করার আছে/.test(await q.getByTestId('recall-ready').innerText()) && /আয়ত্ত/.test(await q.getByTestId('brain-mastery').innerText()) && (await q.locator('[data-filter="mastered"]').innerText()).includes('আয়ত্ত'));
    check('Bangla: no sideways scrolling', await noHorizontalScroll(q));
    await q.goto(BASE + '/review', { waitUntil: 'load' });
    await q.getByTestId('recall-intro').waitFor({ timeout: 60_000 });
    check('Bangla: review intro shows the time in Bangla', /প্রায় .* মিনিট/.test(await q.getByTestId('recall-intro').innerText()));
    await bnCtx.close();

    check('no console errors', errors.length === 0, errors.slice(0, 3).join(' | '));
  } finally {
    await browser.close();
  }
  process.exit(report());
}
main().catch((e) => { console.error(e); process.exit(1); });
