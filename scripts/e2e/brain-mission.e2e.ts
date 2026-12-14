// E2E: Word Mission. Run with `bash scripts/e2e/run.sh brain-mission`.
//
// From My Brain, the student does a Writing mission and a Speaking mission (a real Part 2 style flow with prep and speaking
// timers; the browser's speech recognition is replaced by a scripted one so the run is deterministic). Mino (a mock Gemini)
// sets the task and checks each word. Checks: the right words are picked; the task never names a word; a word the student did
// not use is "not used" whatever the AI says; used words are recorded in the Brain (writing / speaking counts → mastery);
// speaking shows pace and says plainly that pronunciation is not scored; when Mino is down the answer is kept and a retry works;
// when Mino cannot write the task a fixed exam-style task is used.
import { createBrainWord, wordMastery } from '../../lib/engine';
import { deriveStatus } from '../../lib/engine/brain';
import type { BrainWord, WordInfo } from '../../lib/models';
import { BASE, check, getDoc, launch, noHorizontalScroll, putDoc, report, shot, signUp, uidOf, watchErrors } from './helpers';

const errors: string[] = [];
const LEMMAS = ['mitigate', 'sustain', 'fluctuate', 'allocate', 'inevitable', 'scarce'];

async function seed(uid: string) {
  const now = Date.now();
  for (let i = 0; i < LEMMAS.length; i++) {
    const lemma = LEMMAS[i];
    const info: WordInfo = { word: lemma, lemma, meaning: `meaning of ${lemma}`, meaningBn: 'অর্থ', partOfSpeech: 'verb', synonyms: [], antonyms: [], collocations: [], dictionarySource: 'glossary' };
    const base = createBrainWord(info, { type: 'manual', title: 'Saved by you' }, undefined, new Date(now - (i + 1) * 86_400_000));
    // Recalled at least once, never used in Writing or Speaking: exactly the words a mission is for.
    const w = { ...base, stage: 2, recallCount: 2, successfulRecallCount: 2, nextReviewAt: new Date(now + 3 * 86_400_000).toISOString() } as BrainWord;
    w.status = deriveStatus(w);
    await putDoc(`users/${uid}/vocabulary/${w.id}`, w as unknown as object);
  }
}

const WRITING =
  'Last year our village faced a serious shortage of clean water and we had to find a way to mitigate the damage quickly. ' +
  'The council decided to allocate money for new wells, and people agreed that a sustain effort was needed from everyone. ' +
  'It was a hard time, but in the end the families worked together and the problem became much smaller than before.';
const SPOKEN =
  'I want to talk about a time when our town had a big problem with water. We had to mitigate the damage because the situation was getting worse every day. ' +
  'The mayor decided to allocate some money to build a new pipe, and many neighbours helped to sustain the work for several months. ' +
  'In the end I felt proud because everyone worked together and the problem was solved.';

const SPOKEN_END = 'And finally the whole town celebrated the new water supply together.';

async function main() {
  const browser = await launch();
  try {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    // A scripted speech recogniser: after start() it "hears" the scripted answer.
    await ctx.addInitScript(`
      window.__name = (f) => f;
      window.__SPOKEN = ${JSON.stringify(SPOKEN)};
      window.__SPOKEN_END = ${JSON.stringify(SPOKEN_END)};
      window.__MODE = 'full';
      class FakeRecognition {
        constructor() { this.lang = ''; this.continuous = false; this.interimResults = false; this.onresult = null; this.onerror = null; this.onend = null; }
        emit(text) { this.onresult && this.onresult({ resultIndex: this.idx || 0, results: Object.assign([], { [this.idx || 0]: { isFinal: true, 0: { transcript: text } }, length: (this.idx || 0) + 1 }) }); this.idx = (this.idx || 0) + 1; }
        start() { this.idx = 0; setTimeout(() => this.emit(window.__MODE === 'short' ? 'the item is about the significant many' : window.__SPOKEN), 400); }
        // Real speech services deliver the last words a moment AFTER stop(), then end.
        stop() { setTimeout(() => { if (window.__MODE !== 'short') this.emit(window.__SPOKEN_END); this.onend && this.onend(); }, 350); }
      }
      window.SpeechRecognition = FakeRecognition; window.webkitSpeechRecognition = FakeRecognition;
    `);
    const p = await ctx.newPage();
    watchErrors(p, 'brain-mission', errors);
    await signUp(p, 'Rafi', `mission-${Date.now()}@test.dev`, 'en');
    const uid = (await uidOf(p))!;

    // ---- not enough words yet
    await p.goto(BASE + '/ielts/vocabulary/mission', { waitUntil: 'load' });
    await p.getByText('Save at least 3 words first').waitFor({ timeout: 60_000 });
    check('with fewer than 3 words: an honest message and a way to save words', true);

    await seed(uid);
    await p.goto(BASE + '/ielts/vocabulary/notebook?tab=mission', { waitUntil: 'load' });
    await p.getByTestId('mission-tab').waitFor({ timeout: 60_000 });
    check('My Brain has a Mission section with a Writing and a Speaking mission', (await p.getByTestId('mission-card-writing').isVisible()) && (await p.getByTestId('mission-card-speaking').isVisible()));
    check('the cards open straight into the task (?skill=)', (await p.getByTestId('mission-card-writing').getAttribute('href')) === '/ielts/vocabulary/mission?skill=writing');
    await p.getByTestId('mission-card-speaking').click();
    await p.getByTestId('mission-do').waitFor({ timeout: 45_000 });
    check('the Speaking card opens the Speaking mission directly', (await p.getByTestId('mission-do').getAttribute('data-skill')) === 'speaking');
    await p.goto(BASE + '/ielts/vocabulary/mission', { waitUntil: 'load' });
    await p.getByTestId('mission-choose').waitFor({ timeout: 30_000 });
    await p.waitForTimeout(1500);
    await shot(p, 'brain-mission-choose', false);
    check('the choose screen shows five words and two missions, one recommended', (await p.locator('[data-testid="mission-choose"] ul li').count()) >= 5 && (await p.getByTestId('mission-start-writing').isVisible()) && (await p.getByTestId('mission-start-speaking').isVisible()) && (await p.getByText('Recommended').count()) === 1);

    // ---- Mino down for the task → fixed exam-style task (the student is never stuck)
    await p.route('**/api/mino/word-mission', (route) => {
      const body = route.request().postDataJSON() as { kind: string };
      return body.kind === 'task' ? route.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ ok: false, error: 'unavailable' }) }) : route.continue();
    });
    await p.getByTestId('mission-start-writing').click();
    await p.getByTestId('mission-do').waitFor({ timeout: 30_000 });
    const fallbackText = await p.getByTestId('mission-task').innerText();
    check('Mino cannot write the task → a fixed exam-style task is shown', /about 80 words/.test(fallbackText), fallbackText.replace(/\n+/g, ' | '));
    await p.unroute('**/api/mino/word-mission');

    // ---- Writing mission with Mino
    await p.getByRole('button', { name: 'Back' }).click();
    await p.getByTestId('mission-start-writing').click();
    await p.getByTestId('mission-do').waitFor({ timeout: 30_000 });
    const taskText = await p.getByTestId('mission-task').innerText();
    check('Mino sets a story task that does not name any target word', /Write a short story/.test(taskText) && !LEMMAS.some((l) => taskText.toLowerCase().includes(l)), taskText.replace(/\n+/g, ' | '));
    const chips = await p.locator('[data-testid="mission-words"] li').count();
    check('five target words are shown as chips', chips === 5, `${chips}`);
    check('Submit is disabled until there is enough to check', await p.getByTestId('mission-submit').isDisabled());
    await p.getByTestId('mission-text').fill('mitigate');
    check('a few words are not enough', await p.getByTestId('mission-submit').isDisabled());
    await p.getByTestId('mission-text').fill(WRITING);
    await p.waitForTimeout(300);
    const usedChips = await p.locator('[data-testid="mission-words"] li[data-used="1"]').count();
    check('words used are ticked live (by rules)', usedChips >= 2 && usedChips < 5, `${usedChips}`);
    await shot(p, 'brain-mission-writing', false);

    // Mino down for the check → the answer is kept, a retry works
    await p.route('**/api/mino/word-mission', (route) => route.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ ok: false, error: 'unavailable' }) }));
    await p.getByTestId('mission-submit').click();
    await p.getByTestId('mission-error').waitFor({ timeout: 30_000 });
    check('Mino down: honest message, and the written answer is kept', /Your answer is kept/.test(await p.getByTestId('mission-error').innerText()) && (await p.getByTestId('mission-text').inputValue()) === WRITING);
    await p.unroute('**/api/mino/word-mission');
    await p.getByTestId('mission-submit').click();
    await p.getByTestId('mission-result').waitFor({ timeout: 60_000 });
    await p.waitForTimeout(1500);
    await shot(p, 'brain-mission-result-writing', true);

    const verdict = async (lemma: string) => p.locator(`[data-testid="mission-word-results"] [data-word="${lemma}"]`).getAttribute('data-verdict');
    const resultWords = await p.locator('[data-testid="mission-word-results"] [data-word]').evaluateAll((els) => els.map((e) => [e.getAttribute('data-word'), e.getAttribute('data-verdict')]));
    const usedByText = LEMMAS.filter((l) => WRITING.toLowerCase().includes(l.slice(0, 5)));
    check('the result shows a band and one line per word', /^\d\.\d$/.test((await p.getByTestId('mission-band').innerText()).trim()) && resultWords.length === 5, JSON.stringify(resultWords));
    check('a word the student did not use is "Not used", whatever the AI says', resultWords.filter(([l]) => !usedByText.includes(l as string)).every(([, v]) => v === 'missing') && resultWords.some(([, v]) => v === 'missing'), JSON.stringify(resultWords));
    check('words used are "Natural"', resultWords.filter(([l]) => usedByText.includes(l as string)).every(([, v]) => v === 'natural'));
    check('the limits are said plainly (estimate, not official)', /not an official IELTS score/.test(await p.getByTestId('mission-limits').innerText()));
    const naturalLemmas = resultWords.filter(([, v]) => v === 'natural').map(([l]) => l as string);
    await p.waitForTimeout(1500);
    const docs = await Promise.all(naturalLemmas.map((l) => getDoc(`users/${uid}/vocabulary/${l}`)));
    check('every natural word was recorded in the Brain as used in Writing (mastery moves)', docs.length > 0 && docs.every((d) => d.writingUsageCount === 1 && d.speakingUsageCount === 0), JSON.stringify(docs.map((d) => d?.writingUsageCount)));
    check('the mastery rises by a quarter (stage 2: 20% + 25% = 45%)', docs.length > 0 && wordMastery(docs[0]).percent === 45);
    check('the Brain update is stated', /words counted towards mastery/.test(await p.getByTestId('mission-saved').innerText()));
    check('no sideways scrolling at 390px', await noHorizontalScroll(p));
    check('unused word has no usage recorded', (await getDoc(`users/${uid}/vocabulary/${(resultWords.find(([, v]) => v === 'missing')![0] as string)}`)).writingUsageCount === 0);

    // ---- Speaking mission (prep timer, speaking timer, scripted speech)
    await p.getByTestId('mission-other').click();
    await p.getByTestId('mission-do').waitFor({ timeout: 30_000 });
    check('Speaking: a Part 2 cue card with four "You should say" points', (await p.getByTestId('mission-task').locator('li').count()) === 4 && /You should say/.test(await p.getByTestId('mission-task').innerText()));
    await p.getByTestId('mission-prep-start').click();
    await p.getByTestId('mission-prep').waitFor();
    check('a one-minute preparation timer runs', /^[01]:\d\d$/.test((await p.getByRole('timer').innerText()).trim()) && (await p.getByRole('timer').innerText()).trim() !== '0:00');
    await shot(p, 'brain-mission-speaking-prep', false);
    await p.getByTestId('mission-speak-now').click();
    await p.getByTestId('mission-speaking').waitFor();
    await p.waitForTimeout(2600);
    await shot(p, 'brain-mission-speaking-live', false);
    await p.waitForTimeout(9500); // long enough that a pace can be measured (10 s)
    await p.getByTestId('mission-stop').click();
    await p.getByTestId('mission-finishing').waitFor({ timeout: 5000 });
    check('after "finish", Mino listens for the last words and then checks by itself (no review step)', true);
    await p.getByTestId('mission-result').waitFor({ timeout: 60_000 });
    check('there is no "fix before checking" step any more', (await p.getByTestId('mission-review').count()) === 0 && (await p.getByTestId('mission-edit').count()) === 0);
    const heard = await p.getByTestId('mission-heard-text').innerText();
    check('the words that arrive late (after Finish) are kept, not lost', /celebrated the new water supply/.test(heard), heard);
    check('after the result: "What Mino heard", with a note that Mino can mishear, and a way to fix it', /Mino can mishear you/.test(await p.getByTestId('mission-heard').innerText()) && (await p.getByTestId('mission-fix-check').isVisible()));
    await p.waitForTimeout(1500);
    await shot(p, 'brain-mission-result-speaking', true);
    const crit = await p.locator('[data-testid="mission-result"] h2:has-text("How you did") + ul > li').count();
    check('Speaking is judged on three criteria; pronunciation is not scored and Mino says so', crit === 3 && /Pronunciation is not scored/.test(await p.getByTestId('mission-limits').innerText()));
    const pace = await p.getByTestId('mission-pace').innerText();
    const wpm = Number((pace.match(/(\d[\d,]*) words per minute/) ?? [])[1]?.replace(',', ''));
    check('speaking pace (words per minute) is measured once there is enough speech to measure', wpm > 0, pace.replace(/\n+/g, ' | '));
    check('hesitation sounds are not over-trusted (browser transcript note)', /hides “um”/.test(await p.getByTestId('mission-limits').innerText()));
    const spokenDocs = await Promise.all(['mitigate', 'allocate', 'sustain'].map((l) => getDoc(`users/${uid}/vocabulary/${l}`)));
    check('used words are recorded as used in Speaking too', spokenDocs.every((d) => d.speakingUsageCount === 1), JSON.stringify(spokenDocs.map((d) => d.speakingUsageCount)));
    check('a word used in both skills reaches 70% (stage 2: 20% + 25% + 25%)', wordMastery(spokenDocs[0]).percent === 70);

    // ---- Fix what Mino heard and check again: the result updates, a word is never counted twice
    await p.getByTestId('mission-fix-check').click();
    await p.getByTestId('mission-edit').waitFor({ timeout: 10_000 });
    const edited = (await p.getByTestId('mission-text').inputValue()) + ' I also had to fluctuate between many options and that was hard.';
    await p.getByTestId('mission-text').fill(edited);
    await p.getByTestId('mission-submit').click();
    await p.getByTestId('mission-result').waitFor({ timeout: 60_000 });
    check('after fixing, Mino checks again and shows what it checked', /fluctuate between many options/.test(await p.getByTestId('mission-heard-text').innerText()));
    await p.waitForTimeout(1200);
    const afterFix = await Promise.all(['mitigate', 'allocate', 'sustain', 'fluctuate'].map((l) => getDoc(`users/${uid}/vocabulary/${l}`)));
    check('a word already counted is not counted twice (still 1)', afterFix.slice(0, 3).every((d) => d.speakingUsageCount === 1), JSON.stringify(afterFix.map((d) => d.speakingUsageCount)));
    check('a word that became natural after the fix is counted once', afterFix[3].speakingUsageCount === 1, `${afterFix[3].speakingUsageCount}`);

    // ---- Mino caught only a few words: no silent dead end, and it never blames the student
    await p.evaluate(() => { (window as unknown as { __MODE: string }).__MODE = 'short'; });
    await p.getByRole('button', { name: /Record again/ }).first().click();
    await p.getByTestId('mission-prep').waitFor({ timeout: 10_000 });
    await p.getByTestId('mission-speak-now').click();
    await p.getByTestId('mission-speaking').waitFor();
    await p.waitForTimeout(1200);
    await p.getByTestId('mission-stop').click();
    await p.getByTestId('mission-little').waitFor({ timeout: 10_000 });
    const little = await p.getByTestId('mission-little').innerText();
    await shot(p, 'brain-mission-heard-little', false);
    check('too few words heard: Mino says how many and that it may have missed the voice (not that the student spoke too little)', /heard only \d+ words/.test(little) && /may not have caught your voice/.test(little) && /does not mean you spoke too little/.test(little), little.replace(/\n+/g, ' | '));
    check('and offers to record again or to fix what Mino heard', (await p.getByTestId('mission-record-again').isVisible()) && (await p.getByTestId('mission-fix').isVisible()));
    await p.getByTestId('mission-fix').click();
    await p.getByTestId('mission-edit').waitFor();
    check('the check button waits until there is enough to check', await p.getByTestId('mission-submit').isDisabled());
    await p.getByTestId('mission-text').fill(SPOKEN);
    await p.getByTestId('mission-submit').click();
    // This is the fourth check within a minute: the server's per-minute limit (3) answers honestly and the text is kept.
    await p.getByTestId('mission-error').waitFor({ timeout: 30_000 });
    check('a fourth check within a minute is limited with an honest message, and the answer is kept', /a lot of missions/.test(await p.getByTestId('mission-error').innerText()) && (await p.getByTestId('mission-text').inputValue()) === SPOKEN);
    await p.waitForTimeout(62_000);
    await p.getByTestId('mission-submit').click();
    await p.getByTestId('mission-result').waitFor({ timeout: 60_000 });
    check('after the limit passes, the retry works and the result comes', /^\d\.\d$/.test((await p.getByTestId('mission-band').innerText()).trim()));
    await p.evaluate(() => { (window as unknown as { __MODE: string }).__MODE = 'full'; });

    // ---- My Brain shows the mastery pillars moving
    await p.goto(BASE + '/ielts/vocabulary/notebook?tab=words', { waitUntil: 'load' });
    await p.getByTestId('notebook').waitFor({ timeout: 60_000 });
    const pillars = await p.locator('[data-word="mitigate"] [data-mastery]').getAttribute('aria-label');
    check('the word list now shows Writing and Speaking as done for a mission word', /Writing: done/.test(pillars ?? '') && /Speaking: done/.test(pillars ?? ''), pillars);

    // ---- Bangla
    await p.setViewportSize({ width: 390, height: 844 });
    check('no console errors', errors.length === 0, errors.slice(0, 3).join(' | '));
    await ctx.close();

    const bn = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await bn.addInitScript('window.__name = (f) => f;');
    const q = await bn.newPage();
    watchErrors(q, 'brain-mission-bn', errors);
    await signUp(q, 'Nila', `mission-bn-${Date.now()}@test.dev`, 'bn');
    await seed((await uidOf(q))!);
    await q.goto(BASE + '/ielts/vocabulary/mission', { waitUntil: 'load' });
    await q.getByTestId('mission-choose').waitFor({ timeout: 60_000 });
    await q.waitForTimeout(1500);
    await shot(q, 'brain-mission-choose-bn', false);
    check('Bangla: the choose screen is in Bangla', /Writing mission/.test(await q.getByTestId('mission-start-writing').innerText()) && /প্রায় ৫ মিনিট/.test(await q.getByTestId('mission-choose').innerText()));
    await q.getByTestId('mission-start-writing').click();
    await q.getByTestId('mission-do').waitFor({ timeout: 30_000 });
    await q.getByTestId('mission-text').fill(WRITING);
    await q.getByTestId('mission-submit').click();
    await q.getByTestId('mission-result').waitFor({ timeout: 60_000 });
    await q.waitForTimeout(1200);
    await shot(q, 'brain-mission-result-bn', true);
    check('Bangla: the result and the honest limit are in Bangla', /Mino-র যাচাই/.test(await q.getByTestId('mission-result').innerText()) && /আসল IELTS score নয়/.test(await q.getByTestId('mission-limits').innerText()));
    check('Bangla: no sideways scrolling', await noHorizontalScroll(q));
    await bn.close();
  } finally {
    await browser.close();
  }
  process.exit(report());
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
