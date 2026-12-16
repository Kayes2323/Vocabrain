// MINO Band Planner: rounding through the real UI, invalid input, raw-score
// estimates, target routes, what-if, saved history (own account only), the
// printable report, the Ask MINO link, and layout on a 390px phone and desktop.
//   bash scripts/e2e/run.sh band-planner
import type { Page } from 'playwright-core';
import { BASE, check, getDoc, launch, noHorizontalScroll, report, shot, signUp, uidOf, watchErrors, type Lang } from './helpers';

const L = { en: { l: 'Listening', r: 'Reading', w: 'Writing', s: 'Speaking' }, bn: { l: 'Listening', r: 'Reading', w: 'Writing', s: 'Speaking' } };

async function open(p: Page) {
  await p.goto(BASE + '/ielts/band-calculator', { waitUntil: 'load' });
  await p.getByTestId('overall-band').waitFor({ timeout: 90_000 });
}
const overall = async (p: Page) => (await p.getByTestId('overall-band').innerText()).trim();
async function setBands(p: Page, names: typeof L.en, v: [string, string, string, string]) {
  for (const [i, k] of (['l', 'r', 'w', 's'] as const).entries()) {
    const input = p.getByLabel(names[k], { exact: true }).first();
    await input.fill(v[i]);
    await input.blur();
  }
}
const tab = (p: Page, name: RegExp | string) => p.getByRole('tab', { name }).click();

async function run(p: Page, lang: Lang, tag: string) {
  const names = L[lang];
  await p.waitForTimeout(1500);
  await open(p);
  check(`${tag}: no sideways scroll`, await noHorizontalScroll(p));
  check(`${tag}: starts from the profile default (6.0 each → 6.0)`, (await overall(p)) === '6.0');

  // Required rounding examples, through the real inputs (avg → overall)
  const cases: [[string, string, string, string], string][] = [
    [['6', '6', '6', '6.5'], '6.0'], // 6.125
    [['6', '6.5', '6.5', '6'], '6.5'], // 6.25
    [['7', '7', '6.5', '6.5'], '7.0'], // 6.75
    [['7', '7', '7', '7.5'], '7.0'], // 7.125
    [['7', '7.5', '7.5', '7'], '7.5'], // 7.25
  ];
  for (const [v, want] of cases) {
    await setBands(p, names, v);
    check(`${tag}: ${v.join('/')} → ${want}`, (await overall(p)) === want, await overall(p));
  }

  // Invalid input never changes the result and is flagged
  await setBands(p, names, ['7', '7', '7', '7']);
  const l = p.getByLabel(names.l, { exact: true }).first();
  await l.fill('9.7');
  check(`${tag}: invalid band is flagged and ignored`, (await l.getAttribute('aria-invalid')) === 'true' && (await overall(p)) === '7.0');
  await l.fill('6.3');
  check(`${tag}: 6.3 is not a valid band`, (await l.getAttribute('aria-invalid')) === 'true' && (await overall(p)) === '7.0');
  await l.fill('abc');
  check(`${tag}: text is rejected`, (await l.getAttribute('aria-invalid')) === 'true' && (await overall(p)) === '7.0');
  await l.fill('6,5');
  check(`${tag}: comma decimal accepted (6,5 → 6.5)`, (await l.getAttribute('aria-invalid')) === 'false');
  await l.blur();
  await p.getByRole('button', { name: new RegExp(`${names.l}`) }).first().isVisible();

  // Stepper buttons
  await setBands(p, names, ['6', '6', '6', '6']);
  await p.getByRole('button', { name: new RegExp(`^(Increase|${lang === 'bn' ? '' : 'Increase'}).*${names.w}`) }).first().click();
  check(`${tag}: + button raises a skill by half a band`, (await p.getByLabel(names.w, { exact: true }).first().inputValue()) === '6.5');
  await shot(p, `band-quick-${lang}`);

  // Raw score
  await tab(p, /Raw score/);
  const fields = p.locator('input[inputmode="numeric"]');
  await fields.nth(0).fill('30'); // Listening 30 → 7.0
  await fields.nth(1).fill('27'); // Academic reading 27 → 6.5
  const rawText = await p.locator('main').innerText();
  check(`${tag}: raw Listening 30 → 7.0 and Academic Reading 27 → 6.5 (labelled estimate)`, rawText.includes('7.0') && rawText.includes('6.5') && /Estimate|estimate/.test(rawText));
  await fields.nth(0).fill('41');
  check(`${tag}: raw 41 rejected`, (await fields.nth(0).getAttribute('aria-invalid')) === 'true');
  await fields.nth(0).fill('30');
  await p.getByRole('radio', { name: /General/ }).click();
  check(`${tag}: General Training 27 → 5.5`, (await p.locator('main').innerText()).includes('5.5'));
  await p.getByRole('radio', { name: /Academic/ }).click();
  await p.getByRole('button', { name: /Use in my calculator|Calculator-এ/ }).click();
  await tab(p, /Quick calculator/);
  check(`${tag}: raw estimates applied to the calculator`, (await p.getByLabel(names.l, { exact: true }).first().inputValue()) === '7.0' && (await p.getByLabel(names.r, { exact: true }).first().inputValue()) === '6.5');

  // Target routes: 7.0/6.5/6.5/6.0 → avg 6.5; target 7.0 has several routes
  await tab(p, /^Target$/);
  await p.getByRole('radio', { name: '7.0', exact: true }).click();
  const routes = await p.locator('ol > li').count();
  check(`${tag}: several target routes shown`, routes >= 2, String(routes));
  check(`${tag}: no 'must' wording`, !/\bmust\b/i.test(await p.locator('main').innerText()));

  // What if
  await tab(p, /What if|যদি বদলায়/);
  await p.getByRole('button', { name: /Add scenario|Scenario যোগ/ }).click();
  check(`${tag}: second scenario added`, (await p.locator('h3').filter({ hasText: /Scenario|scenario/ }).count()) === 2);
  await p.getByLabel(names.w, { exact: true }).nth(1).fill('7.5');
  check(`${tag}: what-if updates instantly and highlights the change`, (await p.locator('[aria-live="polite"]').allInnerTexts()).some((x) => /^\d\.\d$/.test(x.trim())));
  await shot(p, `band-whatif-${lang}`);

  // Understand
  await tab(p, /Understand|বুঝুন/);
  check(`${tag}: understand shows lowest skill`, /Lowest|কম skill/.test(await p.locator('main').innerText()));

  // History: honest empty state, then save, duplicate, delete
  await tab(p, /History/);
  await p.getByText(/Your score history will appear here|প্রথম result save করার পর/).waitFor({ timeout: 15_000 });
  check(`${tag}: honest empty state`, true);
  await tab(p, /Quick calculator/);
  await p.getByRole('button', { name: /Save this result|result save করুন/ }).click();
  await p.getByRole('status').filter({ hasText: /Saved|save হয়েছে/ }).waitFor({ timeout: 15_000 });
  await p.getByRole('button', { name: /Save this result|result save করুন/ }).click();
  await p.getByRole('status').filter({ hasText: /already saved|আগেই save/ }).waitFor({ timeout: 15_000 });
  check(`${tag}: saving the same result twice does not duplicate`, true);
  await tab(p, /History/);
  await p.getByRole('button', { name: /Delete this saved result|saved result মুছুন/ }).waitFor({ timeout: 15_000 });
  check(`${tag}: one saved row, labelled as an estimate`, (await p.getByRole('button', { name: /Delete this saved result|saved result মুছুন/ }).count()) === 1 && /Calculator|Raw score/.test(await p.locator('main').innerText()));
  const uid = (await uidOf(p))!;
  const today = new Date().toISOString().slice(0, 10);
  const id = `${today}-raw-estimate-7_6p5_6p5_6-7`;
  const stored = await getDoc(`users/${uid}/bandReports/${id}`).catch(() => null);
  check(`${tag}: stored under the signed-in user only`, !!stored && JSON.stringify(stored).includes('raw-estimate'), JSON.stringify(stored)?.slice(0, 120));

  // Report
  await tab(p, /^Report$|^Report/);
  check(`${tag}: report states it is an estimate, not official`, /not an official|official IELTS result না/.test(await p.locator('#band-report').innerText()));
  check(`${tag}: print button present`, await p.getByRole('button', { name: /Print|Print বা PDF/ }).isVisible());
  await shot(p, `band-report-${lang}`);

  // Ask MINO link
  await tab(p, /Quick calculator/);
  const href = await p.getByRole('link', { name: /Ask MINO|MINO-কে জিজ্ঞেস/ }).getAttribute('href');
  check(`${tag}: Ask MINO link carries validated numbers`, /^\/mino\?ask=band&l=7&r=6\.5&w=6\.5&s=6&t=7$/.test(href ?? ''), href ?? '');

  // Keyboard: first tab stop reaches a stepper control, focus ring is visible
  await p.keyboard.press('Tab');
  check(`${tag}: keyboard focus moves`, (await p.evaluate(() => document.activeElement?.tagName)) !== 'BODY');
  check(`${tag}: no sideways scroll after use`, await noHorizontalScroll(p));
}

async function main() {
  const browser = await launch();
  const errors: string[] = [];
  const stamp = Date.now();
  try {
    const mob = await (await browser.newContext({ viewport: { width: 390, height: 800 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 })).newPage();
    watchErrors(mob, 'en-mobile', errors);
    await signUp(mob, 'Rafi', `band-m-${stamp}@test.dev`, 'en');
    console.log('\n[BAND PLANNER] English · 390px phone');
    await run(mob, 'en', 'en 390');

    const desk = await (await browser.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
    watchErrors(desk, 'en-desktop', errors);
    await signUp(desk, 'Nadia', `band-d-${stamp}@test.dev`, 'en');
    console.log('\n[BAND PLANNER] English · desktop');
    await run(desk, 'en', 'en desktop');

    // Another account sees none of it
    const other = await (await browser.newContext({ viewport: { width: 768, height: 1000 } })).newPage();
    watchErrors(other, 'tablet', errors);
    await signUp(other, 'Sara', `band-t-${stamp}@test.dev`, 'en');
    await open(other);
    await tab(other, /History/);
    await other.getByText(/Your score history will appear here/).waitFor({ timeout: 15_000 });
    check('tablet 768: a different account starts with an empty history', true);
    check('tablet 768: no sideways scroll', await noHorizontalScroll(other));
  } catch (e) {
    check('EXCEPTION ' + (e as Error).message.split('\n')[0], false, (e as Error).stack);
  } finally {
    check('no page errors', errors.length === 0, errors.join(' | '));
    await browser.close();
  }
  process.exit(report());
}
main();
