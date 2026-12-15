// P4: Mock Speaking feedback shows evidence/strength/weakness/why/next per criterion and the Bangla error type; Pronunciation is honestly
// "not assessed" from a transcript; each better sentence is a say-it-again rehearsal (own version first, no score); an empty Speaking
// attempt is skipped honestly. Mino is stubbed in the browser. Run with `bash scripts/e2e/run.sh p4-speaking`.
import { BASE, check, getDoc, launch, report, shot, signUp, uidOf, watchErrors } from './helpers';

const errors: string[] = [];
const FEEDBACK = {
  ok: true,
  feedback: {
    skill: 'speaking', generatedAt: '2026-01-01T00:00:00.000Z', model: 'stub', overall: 6,
    notes: ['estimate', 'transcript-only'],
    tasks: [{
      taskId: 'speaking', title: 'Speaking', band: 6, wordCount: 40,
      criteria: [
        { criterion: 'Fluency & Coherence', band: 6, comment: 'Mostly steady.', evidence: 'I like my city because it is big', strength: 'You give a reason.', weakness: 'Answers stay short.', why: 'Extended answers raise this criterion.', next: 'Add one example to each answer.' },
        { criterion: 'Lexical Resource', band: 6, comment: 'Adequate range.' },
        { criterion: 'Grammatical Range & Accuracy', band: 6, comment: 'Some errors.' },
        { criterion: 'Pronunciation', band: null, comment: 'Pronunciation cannot be judged from a transcript.' },
      ],
      strengths: ['Clear reasons.'],
      mistakes: [{ quote: 'it are big', fix: 'it is big', why: 'Subject-verb agreement.', code: 'S-GRA-TENSE' }],
      actions: [], vocabulary: [],
      betterSentences: [{ original: 'I like my city because it are big.', improved: 'I like my city because it is large and lively.' }],
    }],
  },
};

async function main() {
  const browser = await launch();
  try {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'en-US', timezoneId: 'UTC' });
    await ctx.addInitScript('window.__name = (f) => f;');
    await ctx.addInitScript("try { localStorage.setItem('vocabbrain:speakingMode', 'practice'); } catch {}");
    const p = await ctx.newPage();
    watchErrors(p, 'p4-speaking', errors);
    await p.route('**/api/mino/assess', (r) => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(FEEDBACK) }));
    await signUp(p, 'Rafi', `p4-${Date.now()}@test.dev`, 'en');

    await p.goto(BASE + '/ielts/tests/vb-mock-1/speaking', { waitUntil: 'load' });
    await p.getByTestId('intro-start').click();
    await p.getByTestId('speaking-type-only').waitFor({ timeout: 60_000 });

    // Question 1: say something; the rest are skipped honestly until the last one.
    await p.getByTestId('speaking-type-only').click();
    await p.locator('textarea').first().fill('I like my city because it are big and there is always something to do on the weekend with my friends.');
    let guard = 0;
    for (;;) {
      guard++;
      if (guard > 40) throw new Error('could not finish the speaking test');
      const finish = p.getByRole('button', { name: /^(Next question|Finish and get feedback|Skip this question)/ }).last();
      await finish.click();
      await p.waitForTimeout(150);
      if (await p.getByText(/not an official IELTS/i).count()) break;
      const typeOnly = p.getByTestId('speaking-type-only');
      if (await typeOnly.count()) await typeOnly.click();
      await p.waitForTimeout(100);
    }
    await p.getByTestId('criterion-detail').first().waitFor({ timeout: 60_000 });
    const detail = await p.getByTestId('criterion-detail').first().innerText();
    check('speaking feedback shows evidence, strength, weakness, why and next step', /evidence/i.test(detail) && /Strength/i.test(detail) && /Weakness/i.test(detail) && /Why it matters/i.test(detail) && /Next step/i.test(detail), detail);
    check('the evidence is the learner\'s own words', detail.includes('I like my city because it is big'));
    check('Pronunciation is honestly not assessed from a transcript', (await p.getByText(/Pronunciation cannot be judged from a transcript/).count()) === 1);
    const code = p.getByTestId('mistake-code').first();
    check('a mistake shows its error type', (await code.getAttribute('data-code')) === 'S-GRA-TENSE');

    // say it again
    const again = p.getByTestId('say-again').first();
    await again.waitFor();
    check('the improved sentence is hidden until the learner tries first', (await again.innerText()).includes('large and lively') === false);
    await again.getByTestId('say-again-input').fill('I like my city because it is huge.');
    await again.getByTestId('say-again-compare').click();
    const res = await again.getByTestId('say-again-result').innerText();
    check('then both versions are shown side by side, unscored', res.includes('huge') && res.includes('large and lively') && /not scored/i.test(res), res);
    await shot(p, 'p4-speaking-feedback', false);

    // The assessed attempt feeds revision exactly once, even when the result is opened again.
    const uid = (await uidOf(p))!;
    const rev = async () => {
      for (let i = 0; i < 20; i++) {
        const d = await getDoc(`users/${uid}`);
        const r = d?.app?.revision;
        if (r?.items?.['S-GRA-TENSE']) return r;
        await p.waitForTimeout(500);
      }
      return null;
    };
    const r1 = await rev();
    check('the assessed attempt feeds revision (error code and own phrase)', r1?.items?.['S-GRA-TENSE']?.occurrences === 1 && r1?.phrases?.[0]?.quote === 'it are big', JSON.stringify(r1));
    await p.reload({ waitUntil: 'load' });
    await p.getByTestId('say-again').first().waitFor({ timeout: 60_000 }).catch(() => {});
    await p.waitForTimeout(2000);
    const r2 = await rev();
    check('opening the result again does not count it twice', r2?.items?.['S-GRA-TENSE']?.occurrences === 1, JSON.stringify(r2?.items?.['S-GRA-TENSE']));
  } finally {
    await browser.close();
  }
  process.exit(report());
}
main().catch((e) => { console.error(e); process.exit(1); });
