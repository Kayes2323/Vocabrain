// E2E: My Brain answer checking by Mino. Run with `bash scripts/e2e/run.sh brain-mino-check`.
//
// A due word, the meaning card. (1) A clear match is graded at once, with no waiting for Mino. (2) A paraphrase the app
// cannot match ("make bigger") is judged by Mino: correct, with Mino's sentence, the mascot, and the two-button
// "Was this hard?" question. (3) A wrong answer ("become smaller") is judged wrong, shows the right answer, and has no
// rating buttons. (4) A "close" answer says so. (5) Mino down: the student checks it herself as before.
import { createBrainWord, wordId } from '../../lib/engine';
import type { WordInfo } from '../../lib/models';
import { BASE, check, launch, putDoc, report, shot, signUp, uidOf, watchErrors } from './helpers';

const errors: string[] = [];
const stamp = Date.now();

const info = (lemma: string): WordInfo => ({
  word: lemma, lemma, meaning: 'become larger in size or amount', meaningBn: 'বৃদ্ধি পাওয়া', partOfSpeech: 'verb', synonyms: ['grow', 'rise'], antonyms: ['decrease'], collocations: [],
  exampleSentence: `Prices ${lemma} every year.`, dictionarySource: 'glossary',
});

async function seed(uid: string, lemma: string) {
  const w = createBrainWord(info(lemma), { type: 'reading-passage', title: 'Test', passageId: 'x', licenseStatus: 'original' }, undefined, new Date(Date.now() - 60_000));
  await putDoc(`users/${uid}/vocabulary/${w.id}`, w as unknown as object);
  return w.id;
}

async function main() {
  const browser = await launch();
  try {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const p = await ctx.newPage();
    watchErrors(p, 'brain-mino', errors);
    await signUp(p, 'Rafi', `brain-mino-${stamp}@test.dev`, 'en');
    const uid = (await uidOf(p))!;

    const open = async (id: string) => {
      await p.goto(`${BASE}/review?word=${id}&focus=meaning`, { waitUntil: 'load' });
      try {
        // A word written straight into Firestore by the test can miss the browser's first (cached) snapshot; one reload settles it.
        await p.getByTestId('recall-check').waitFor({ timeout: 12_000 }).catch(async () => {
          await p.reload({ waitUntil: 'load' });
          await p.getByTestId('recall-check').waitFor({ timeout: 30_000 });
        });
      } catch (err) {
        await shot(p, 'brain-mino-open-failed', false);
        throw new Error(`review did not open for ${id}: ${(await p.locator('body').innerText()).slice(0, 300).replace(/\n+/g, ' | ')}`);
      }
    };
    const meaningCard = async () => (await p.locator('[data-recall-format]').getAttribute('data-recall-format')) === 'meaning';

    // (1) A clear match: graded at once.
    const a = await seed(uid, 'increase');
    await open(a);
    check('the card asks for the meaning', await meaningCard(), await p.locator('[data-recall-format]').getAttribute('data-recall-format'));
    await p.locator('#recall-answer').fill('grow');
    const t0 = Date.now();
    await p.getByTestId('recall-check').click();
    await p.getByTestId('recall-ratings').waitFor({ timeout: 4000 });
    check('a clear match is graded on the spot (no waiting for Mino)', Date.now() - t0 < 2500, `${Date.now() - t0}ms`);
    check('two plain buttons after a right answer', (await p.getByTestId('recall-ratings').locator('button').count()) === 2 && /easy/i.test(await p.locator('[data-rating="good"]').innerText()) && /hard/i.test(await p.locator('[data-rating="hard"]').innerText()));
    check('Mino’s mascot is shown with the result', await p.getByTestId('recall-mino').isVisible());

    // (2) A paraphrase Mino has to judge: correct.
    const b = await seed(uid, 'rise');
    await open(b);
    await p.locator('#recall-answer').fill('make bigger');
    await p.getByTestId('recall-check').click();
    await p.getByTestId('recall-ratings').waitFor({ timeout: 9000 });
    const minoText = await p.getByTestId('recall-mino').innerText();
    check('Mino judged a paraphrase as correct, with its one sentence', /that means the same/i.test(minoText), minoText);
    check('the verdict line says Correct', /Correct/.test(await p.locator('[data-verdict]').innerText()));
    await shot(p, 'brain-mino-correct', false);

    // (3) A wrong answer: judged wrong, the answer is shown, no rating buttons.
    const c = await seed(uid, 'expand');
    await open(c);
    await p.locator('#recall-answer').fill('become smaller in size');
    await p.getByTestId('recall-check').click();
    await p.getByTestId('recall-next').waitFor({ timeout: 9000 });
    check('wrong answer: Mino says so, shows the right answer, no ratings', /Not quite/i.test(await p.getByTestId('recall-mino').innerText()) && (await p.getByTestId('recall-answer-block').innerText()).includes('become larger') && (await p.getByTestId('recall-ratings').count()) === 0);
    await shot(p, 'brain-mino-wrong', false);

    // (4) Close.
    const d = await seed(uid, 'extend');
    await open(d);
    await p.locator('#recall-answer').fill('something that goes up');
    await p.getByTestId('recall-check').click();
    await p.getByTestId('recall-ratings').waitFor({ timeout: 9000 });
    check('close answer is accepted with a spelling-style hint from Mino', /Nearly/i.test(await p.getByTestId('recall-mino').innerText()));

    // (5) Mino unavailable: the student checks it herself, as before.
    await p.route('**/api/mino/recall-check', (r) => r.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ ok: false, error: 'unavailable' }) }));
    const e = await seed(uid, 'enlarge');
    await open(e);
    await p.locator('#recall-answer').fill('to make it a lot more');
    await p.getByTestId('recall-check').click();
    await p.getByTestId('recall-ratings').waitFor({ timeout: 9000 });
    check('Mino down: falls back to the self-check with the four ratings', (await p.getByTestId('recall-ratings').locator('button').count()) === 4);
    check('wordId is stable', wordId('increase') === a);
  } finally {
    await browser.close();
  }
  if (errors.length) console.log('console errors:', errors.slice(0, 5));
  process.exit(report());
}
main().catch((e) => { console.error(e); process.exit(1); });
