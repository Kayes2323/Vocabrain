// E2E: My Brain organised by a navigation bar (Review · Mission · Practice · Words) with a realistic set of 14 words.
// Run with `bash scripts/e2e/run.sh brain-ux`.
//
// Review is first, selected by default and highlighted; one set of numbers everywhere (nav badge, progress bar, filter chips and
// the list agree); words to review come first (missed ones at the very top); every word shows its three mastery pillars; the
// section lives in the address; the bar stays on screen while scrolling; Bangla and phone/desktop layouts hold.
import { createBrainWord } from '../../lib/engine';
import { deriveStatus, wordConfidence } from '../../lib/engine/brain';
import type { BrainWord, WordInfo } from '../../lib/models';
import { brainMastery, journeyCounts, recallMinutes } from '../../lib/engine';
import { BASE, check, launch, noHorizontalScroll, putDoc, report, shot, signUp, uidOf, watchErrors } from './helpers';
import type { Page } from 'playwright-core';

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

const errors: string[] = [];
const NB = BASE + '/ielts/vocabulary/notebook';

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

const tabIds = (p: Page) => p.locator('[data-testid="brain-nav"] [data-tab]').evaluateAll((els) => els.map((e) => e.getAttribute('data-tab')));
const selectedTab = (p: Page) => p.locator('[data-testid="brain-nav"] [data-tab][aria-selected="true"]').getAttribute('data-tab');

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
    await p.goto(NB, { waitUntil: 'load' });
    await p.getByTestId('my-brain').waitFor({ timeout: 60_000 });
    check('empty: honest empty state with a way to start (no navigation bar yet)', (await p.getByText('My Brain is empty for now.').isVisible()) && (await p.getByTestId('brain-nav').count()) === 0);

    // ---- 14 words
    const seeded = await seedWords(uid);
    const counts = journeyCounts(seeded);
    const mastery = brainMastery(seeded);
    const due = seeded.filter((w) => new Date(w.nextReviewAt).getTime() <= Date.now());
    const missed = due.filter((w) => w.consecutiveFailures > 0);

    await p.goto(NB, { waitUntil: 'load' });
    await p.getByTestId('today-recall').waitFor({ timeout: 60_000 });
    await p.waitForTimeout(2500);
    await shot(p, 'brain-nav-phone-review', false);

    check('the navigation bar: Review · Mission · Practice · Words, in that order', (await tabIds(p)).join('|') === 'review|mission|practice|words', (await tabIds(p)).join('|'));
    check('Review is selected by default (the daily habit comes first)', (await selectedTab(p)) === 'review');
    check(`the Review tab shows how many words are due (${due.length})`, (await p.getByTestId('nav-due').innerText()).trim() === String(due.length));
    const ready = await p.getByTestId('recall-ready').innerText();
    check(`Review: "${due.length} words to review · about ${recallMinutes(due.length)} min"`, ready.includes(`${due.length} words to review`) && ready.includes(`about ${recallMinutes(due.length)} min`), ready);
    check('Review: says how many were missed last time', ready.includes(`${missed.length} of them you missed last time`), ready);
    check('Review: one primary action to /review, with Mino', (await p.getByTestId('start-recall').getAttribute('href')) === '/review' && (await p.getByTestId('today-recall').locator('img, canvas, svg').count()) > 0);
    check('Review: "Up next" lists due words (at most six)', (await p.locator('[data-word-chip]').count()) === Math.min(6, due.length));
    check(`Review: the progress bar shows mastery ${mastery}% and the four stage counts`, (await p.getByTestId('brain-mastery').innerText()).includes(`${mastery}%`) && (await Promise.all(['new', 'learning', 'strong', 'mastered'].map((st) => p.locator(`[data-stage="${st}"]`).getAttribute('data-count')))).join(',') === [counts.new, counts.learning, counts.strong, counts.mastered].join(','));
    check('no sideways scrolling on Review', await noHorizontalScroll(p));

    // ---- tapping a stage opens the word library on that filter; the address holds it
    await p.locator('[data-stage="mastered"]').click();
    await p.getByTestId('notebook').waitFor({ timeout: 20_000 });
    check('tapping "Mastered" opens Words filtered to mastered words', (await selectedTab(p)) === 'words' && p.url().includes('tab=words') && p.url().includes('filter=mastered') && (await p.locator('[data-word]').count()) === counts.mastered && (await p.locator('[data-word] [data-mastery="100"]').count()) === counts.mastered);
    await p.reload({ waitUntil: 'load' });
    await p.getByTestId('notebook').waitFor({ timeout: 60_000 });
    check('the section and filter survive a reload (they live in the address)', (await selectedTab(p)) === 'words' && (await p.locator('[data-word]').count()) === counts.mastered);

    // ---- Words: one set of numbers, due first, missed on top, pillars on every row
    await p.locator('[data-tab="words"]').click();
    await p.locator('[data-filter="all"]').click();
    await p.waitForTimeout(500);
    const chip = (f: string) => p.locator(`[data-filter="${f}"]`).getAttribute('data-count');
    const chips = { all: await chip('all'), review: await chip('review'), new: await chip('new'), learning: await chip('learning'), strong: await chip('strong'), mastered: await chip('mastered') };
    check('Words: the chips agree with the engine and with the Review bar', chips.all === '14' && chips.review === String(due.length) && chips.new === String(counts.new) && chips.learning === String(counts.learning) && chips.strong === String(counts.strong) && chips.mastered === String(counts.mastered), JSON.stringify(chips));
    check('the word list is named "My Word Library"', await p.getByRole('heading', { name: 'My Word Library' }).isVisible());
    const rows = await p.locator('[data-word]').evaluateAll((els) => els.map((e) => ({ id: e.getAttribute('data-word'), due: e.getAttribute('data-due'), text: (e as HTMLElement).innerText })));
    const firstNotDue = rows.findIndex((r) => r.due === '0');
    check('Words: all 14, words to review first, then the rest', rows.length === 14 && rows.slice(0, firstNotDue).every((r) => r.due === '1') && rows.slice(firstNotDue).every((r) => r.due === '0'));
    check('Words: the ones missed last time are at the very top and say so', rows.slice(0, missed.length).every((r) => /Missed last time/.test(r.text)));
    check('Words: every row shows its three mastery pillars', (await p.locator('[data-word] [data-mastery]').count()) === 14 && (await p.locator('[data-word] [data-mastery]').first().getAttribute('aria-label'))!.split(', ').length === 3);
    await p.locator('[data-filter="review"]').click();
    await p.waitForFunction((n) => document.querySelectorAll('[data-word]').length === n, due.length, { timeout: 10_000 }).catch(() => undefined);
    check('Words: "Review today" lists exactly the due words', (await p.locator('[data-word]').count()) === due.length);
    await shot(p, 'brain-nav-phone-words', false);

    // ---- the bar stays on screen while scrolling
    await p.locator('[data-filter="all"]').click();
    await p.evaluate(() => window.scrollTo(0, 900));
    await p.waitForTimeout(400);
    const navTop = (await p.getByTestId('brain-nav').boundingBox())!.y;
    check('the navigation bar stays at the top while scrolling the list', navTop >= -1 && navTop < 12, `${navTop}`);
    await shot(p, 'brain-nav-phone-sticky', false);
    await p.evaluate(() => window.scrollTo(0, 0));
    check('no sideways scrolling on Words', await noHorizontalScroll(p));

    // ---- Mission
    await p.locator('[data-tab="mission"]').click();
    await p.getByTestId('mission-tab').waitFor({ timeout: 20_000 });
    check('Mission: two missions (Writing, Speaking) built from the student\'s own words', (await p.locator('[data-testid^="mission-card-"]').count()) === 2 && (await p.getByTestId('mission-tab').locator('li').count()) >= 5);
    check('Mission: each card opens straight into the task', (await p.locator('[data-testid^="mission-card-"]').evaluateAll((els) => els.map((e) => e.getAttribute('href')))).sort().join('|') === '/ielts/vocabulary/mission?skill=speaking|/ielts/vocabulary/mission?skill=writing');
    await shot(p, 'brain-nav-phone-mission', false);
    check('no sideways scrolling on Mission', await noHorizontalScroll(p));

    // ---- Practice (one word at a time)
    await p.locator('[data-tab="practice"]').click();
    await p.getByTestId('practice-tab').waitFor({ timeout: 20_000 });
    check('Practice: every word has Recall, Write and Speak', (await p.locator('[data-practice-word]').count()) === 14 && (await p.locator('[data-practice-word] [data-action]').count()) === 42);
    const first = (await p.locator('[data-practice-word]').first().getAttribute('data-practice-word'))!;
    const hrefs = await p.locator(`[data-practice-word="${first}"] [data-action]`).evaluateAll((els) => els.map((e) => e.getAttribute('href')));
    check('Practice: the actions open that one word', hrefs.join('|') === `/review?word=${first}|/practice/writing?word=${first}|/practice/speaking?word=${first}`, hrefs.join('|'));
    check('Practice: the next step for the word is highlighted', (await p.locator('[data-practice-word] a.bg-brand-soft').count()) > 0);
    await shot(p, 'brain-nav-phone-practice', false);
    check('no sideways scrolling on Practice', await noHorizontalScroll(p));

    // ---- review intro
    await p.goto(BASE + '/review', { waitUntil: 'load' });
    await p.getByTestId('recall-intro').waitFor({ timeout: 60_000 });
    const intro = await p.getByTestId('recall-intro').innerText();
    check('review intro: count, missed words, time, and Mino', intro.includes(`${due.length} words are ready`) && intro.includes(`About ${recallMinutes(due.length)} min`) && (await p.getByTestId('recall-intro').locator('img, canvas, svg').count()) > 0, intro.replace(/\n+/g, ' | '));

    // ---- desktop
    await p.setViewportSize({ width: 1440, height: 900 });
    await p.goto(NB, { waitUntil: 'load' });
    await p.getByTestId('today-recall').waitFor({ timeout: 60_000 });
    await p.waitForTimeout(2000);
    await shot(p, 'brain-nav-desktop-review', false);
    check('desktop: no sideways scrolling', await noHorizontalScroll(p));
    check('no console errors', errors.length === 0, errors.slice(0, 3).join(' | '));
    await ctx.close();

    // ---- Bangla (a second student who chose Bangla on the welcome card)
    const bnCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await bnCtx.addInitScript('window.__name = (f) => f;');
    const q = await bnCtx.newPage();
    watchErrors(q, 'brain-ux-bn', errors);
    await signUp(q, 'Nila', `bux-bn-${Date.now()}@test.dev`, 'bn');
    await seedWords((await uidOf(q))!);
    await q.goto(NB, { waitUntil: 'load' });
    await q.getByTestId('today-recall').waitFor({ timeout: 60_000 });
    await q.waitForTimeout(2500);
    await shot(q, 'brain-nav-phone-review-bn', false);
    const bnNames = await q.locator('[data-testid="brain-nav"] [data-tab]').evaluateAll((els) => els.map((e) => (e as HTMLElement).innerText.replace(/\d+|[০-৯]+/g, '').trim()));
    check('Bangla: the navigation bar is in Bangla', bnNames.join('|') === 'রিভিউ|মিশন|অনুশীলন|শব্দভাণ্ডার', bnNames.join('|'));
    check('Bangla: Review and progress are in Bangla', /শব্দ review করার আছে/.test(await q.getByTestId('recall-ready').innerText()) && /আয়ত্ত/.test(await q.getByTestId('brain-mastery').innerText()));
    check('Bangla: no sideways scrolling', await noHorizontalScroll(q));
    await q.locator('[data-tab="words"]').click();
    await q.getByTestId('notebook').waitFor({ timeout: 20_000 });
    check('Bangla: the library is named "আমার শব্দভাণ্ডার"', await q.getByRole('heading', { name: 'আমার শব্দভাণ্ডার' }).isVisible());
    await shot(q, 'brain-nav-phone-words-bn', false);
    await q.locator('[data-tab="practice"]').click();
    await q.getByTestId('practice-tab').waitFor({ timeout: 20_000 });
    await shot(q, 'brain-nav-phone-practice-bn', false);
    check('Bangla: no sideways scrolling on Practice', await noHorizontalScroll(q));
    await bnCtx.close();
    check('no console errors (Bangla)', errors.length === 0, errors.slice(0, 3).join(' | '));
  } finally {
    await browser.close();
  }
  process.exit(report());
}
main().catch((e) => { console.error(e); process.exit(1); });
