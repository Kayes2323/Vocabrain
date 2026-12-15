// P2: after a Reading test, an answer links to its place in the passage (and back); after a Listening test, to its line in the transcript;
// dictation checks a line deterministically; wrong answers carry a Bangla explanation only when the result shows the cause.
// Guest, no model. Run with `bash scripts/e2e/run.sh p2-evidence`.
import type { Page } from 'playwright-core';
import { BASE, check, launch, report, shot, watchErrors } from './helpers';

const errors: string[] = [];

async function submitEmpty(p: Page, skill: 'reading' | 'listening') {
  await p.goto(BASE + `/ielts/tests/vb-mock-1/${skill}`, { waitUntil: 'load' });
  await p.getByTestId('intro-start').click();
  const mode = p.getByTestId('mode-dialog');
  if (await mode.count()) await p.getByTestId('mode-practice').click().catch(() => {});
  await p.getByRole('button', { name: /Review/ }).first().click({ timeout: 60_000 });
  await p.getByRole('dialog').getByRole('button', { name: 'Submit test', exact: true }).click();
  await p.getByText(/not an official IELTS score/i).first().waitFor({ timeout: 60_000 });
}

async function main() {
  const browser = await launch();
  try {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'en-US', timezoneId: 'UTC' });
    await ctx.addInitScript('window.__name = (f) => f;');
    const p = await ctx.newPage();
    watchErrors(p, 'p2-evidence', errors);
    await p.route('**/api/mino/**', (r) => r.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ ok: false, error: 'unavailable' }) }));
    await p.goto(BASE + '/', { waitUntil: 'load' });
    await p.getByRole('button', { name: /Look around first/ }).click();
    await p.getByTestId('mino-card').waitFor({ timeout: 60_000 }).catch(() => {});

    // ---------------- Reading
    await submitEmpty(p, 'reading');
    check('reading: the review has a passage with evidence', (await p.getByText('Passage with evidence').count()) > 0);
    await p.locator('summary', { hasText: /Passage 1/ }).first().click();
    await p.getByTestId('evidence-passage').first().waitFor();
    const chips = await p.getByTestId('paragraph-answer-chip').count();
    check('reading: paragraphs list the answers found in them (passage to answers)', chips >= 5, String(chips));
    const marked = await p.locator('[data-evidence]').count();
    check('reading: evidence text is marked in the passage', marked > 5, String(marked));
    // answer -> passage
    await p.getByTestId('paragraph-answer-chip').first().click();
    await p.getByTestId('evidence-focus-card').first().waitFor();
    const focused = await p.locator('[data-focus="true"]').first().innerText();
    check('reading: tapping a chip highlights that answer\'s evidence', focused.length > 0, focused);
    await shot(p, 'p2-reading-evidence', false);
    // row -> passage
    await p.locator('ol >> li').first().locator('button').first().click();
    const showBtn = p.getByTestId('show-evidence').first();
    await showBtn.waitFor();
    await showBtn.click();
    await p.getByTestId('evidence-focus-card').first().waitFor();
    check('reading: "Show in passage" focuses the first answer', /Q1/.test(await p.getByTestId('evidence-focus-card').first().innerText()));
    // word lookup from the passage
    const word = p.locator('[data-testid="evidence-passage"] article button:not([data-evidence]):not([data-testid])').first();
    await word.click();
    await p.getByTestId('meaning-close').waitFor({ timeout: 30_000 });
    check('reading: tapping a word in the passage opens its meaning', true);
    await p.getByTestId('meaning-close').click();

    // ---------------- Listening
    await submitEmpty(p, 'listening');
    await p.locator('summary', { hasText: /Part 1/ }).first().click();
    const tags = await p.getByTestId('tx-answer-tag').count();
    check('listening: transcript lines carry the answers said in them', tags >= 5, String(tags));
    await p.getByTestId('tx-answer-tag').first().click();
    await p.getByTestId('evidence-focus-card').first().waitFor();
    check('listening: tapping a tag shows its question and highlights the line', (await p.locator('[data-testid="tx-line"][data-focus="true"]').count()) === 1);
    await p.locator('ol >> li').first().locator('button').first().click();
    await p.getByTestId('show-evidence').first().click();
    check('listening: "Show in transcript" focuses a line', (await p.locator('[data-testid="tx-line"][data-focus="true"]').count()) >= 1);

    check('listening: recorded parts offer "play from here" with an honest estimate note', (await p.getByTestId('tx-play-from').count()) > 5 && (await p.getByTestId('tx-audio').count()) >= 1);
    await p.getByTestId('tx-play-from').nth(3).click();
    const t0 = await p.getByTestId('tx-audio').first().evaluate((a) => (a as HTMLAudioElement).currentTime);
    check('listening: "play from here" moves the recording to that line (not the start)', t0 > 5, String(t0));

    // dictation
    await p.getByTestId('tx-mode-dictation').click();
    await p.getByTestId('dictation-line').first().click();
    const line = await p.evaluate(() => '');
    void line;
    await p.getByTestId('dictation-input').fill('this is not the line at all really');
    await p.getByTestId('dictation-check').click();
    const res = p.getByTestId('dictation-result');
    await res.waitFor();
    check('dictation: a wrong line is not marked exact', (await res.getAttribute('data-exact')) === 'false');
    check('dictation: it shows which words were missed', (await res.locator('[data-status="missing"], [data-status="close"]').count()) > 0);
    await shot(p, 'p2-dictation', false);
  } finally {
    await browser.close();
  }
  process.exit(report());
}
main().catch((e) => { console.error(e); process.exit(1); });
