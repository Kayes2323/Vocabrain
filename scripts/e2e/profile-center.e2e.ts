// Profile Center: Profile Home, the nine section pages, real data, saving, guest and signed-in states.
// Run with `bash scripts/e2e/run.sh profile-center`.
import type { Page } from 'playwright-core';
import { BASE, check, launch, noHorizontalScroll, report, shot, signUp, watchErrors } from './helpers';

const errors: string[] = [];
const PAST = '2026-01-01T09:00:00.000Z';
const SECTIONS = [
  ['personal', 'Personal profile'],
  ['learning', 'Learning profile'],
  ['ielts', 'IELTS goals and progress'],
  ['study-abroad', 'Study Abroad profile'],
  ['activity', 'Learning activity'],
  ['membership', 'Membership'],
  ['preferences', 'Appearance and preferences'],
  ['security', 'Security and account'],
  ['legal', 'Privacy and legal'],
] as const;

async function enterGuest(p: Page) {
  await p.goto(BASE + '/', { waitUntil: 'load' });
  await p.getByRole('button', { name: /Look around first/ }).click();
  await p.getByTestId('spotlight').waitFor({ timeout: 60_000 }).catch(() => {});
}
const seedGuest = (p: Page, data: Record<string, unknown>) =>
  p.evaluate(({ data, past }) => {
    const key = 'vocabbrain:profile:guest';
    const prof = { userId: 'guest', ielts: { currentBands: {} }, abroad: {}, vocabulary: { savedWordIds: [], words: {} }, study: { completedTasks: {}, mockTestsCompleted: 0, days: {} }, foundation: { lessons: {}, errors: {}, concepts: {}, mistakes: [], days: {} }, vocabFoundation: { discovered: {}, days: {} }, writingStudio: { lessons: {}, practice: [], mistakes: [], exams: [] }, listening: { lessons: {}, skills: {}, errors: {}, days: {} }, updatedAt: past, onboardedAt: past, ...data };
    window.localStorage.setItem(key, JSON.stringify(prof));
  }, { data, past: PAST });

async function main() {
  const browser = await launch();
  try {
    // ---------------- a guest with real saved data: every number on screen comes from it
    {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'en-US', timezoneId: 'UTC' });
      await ctx.addInitScript('window.__name = (f) => f;');
      const p = await ctx.newPage();
      watchErrors(p, 'profile-guest', errors);
      await enterGuest(p);
      await seedGuest(p, {
        displayName: 'Rafi',
        language: 'en',
        goal: 'ielts',
        ielts: { targetBand: 7.5, testDate: '2099-03-01', currentBands: { listening: 6, reading: 6.5, writing: 5.5, speaking: 6 }, weeklyStudyHours: 8, studyDays: [1, 3] },
        abroad: { degreeLevel: 'masters', subject: 'Computer Science', preferredCountryCodes: ['DE', 'CA'], savedScholarships: ['a', 'b'] },
        study: { completedTasks: { speaking: 2 }, mockTestsCompleted: 2, readPassages: ['p1', 'p2', 'p3'], days: { '2026-12-10': { mode: 'normal', done: ['reading', 'writing'] } }, lastActiveDate: '2026-12-10' },
        vocabulary: { savedWordIds: ['w1', 'w2', 'w3', 'w4'], words: {} },
        listening: { lessons: { l1: { stagesCompleted: [], attempts: 1, lastPracticedAt: PAST, completedAt: PAST } }, skills: {}, errors: {}, days: {} },
        revision: { schemaVersion: 1, items: { 'W-GRA-SVA': { code: 'W-GRA-SVA', skill: 'writing', firstSeenAt: PAST, lastSeenAt: PAST, occurrences: 4, step: 0, dueAt: PAST, consecutiveIndependent: 0, status: 'active' } } },
      });
      await p.goto(BASE + '/profile', { waitUntil: 'load' });
      await p.getByTestId('profile-header').waitFor({ timeout: 60_000 });
      const home = await p.getByTestId('profile-snapshot').innerText();
      check('Profile Home: the snapshot shows the real IELTS target and test date', /7\.5/.test(home) && /2099/.test(home), home);
      check('Profile Home: the starting point is the real estimate', /Estimated 6\.0/.test(home), home);
      check('Profile Home: Study Abroad and goal come from the profile', /Master/.test(home) && /Computer Science/.test(home) && /Prepare for IELTS/.test(home), home);
      check('Profile Home: nine sections, each a link', (await p.locator('a[href^="/profile/"]').count()) >= 9);
      check('Profile Home: name and plan are shown', /Rafi/.test(await p.getByTestId('profile-header').innerText()) && /Free/.test(await p.getByTestId('profile-header').innerText()));
      check('Profile Home: no horizontal scroll at 390px', await noHorizontalScroll(p));
      await shot(p, 'pc-home-light', true);

      // each section opens its own page with a way back
      for (const [slug, title] of SECTIONS) {
        await p.goto(BASE + '/profile', { waitUntil: 'load' });
        await p.getByTestId('profile-header').waitFor({ timeout: 30_000 });
        await p.locator(`a[href="/profile/${slug}"]`).first().click();
        await p.waitForURL(`**/profile/${slug}`, { timeout: 30_000 });
        await p.getByRole('heading', { level: 1, name: title }).waitFor({ timeout: 30_000 });
        check(`section "${title}" opens with its own title and a back link`, (await p.locator('a[href="/profile"]').count()) >= 1);
        check(`section "${title}": no horizontal scroll`, await noHorizontalScroll(p));
      }

      await p.goto(BASE + '/profile/ielts', { waitUntil: 'load' });
      await p.getByRole('heading', { level: 1, name: 'IELTS goals and progress' }).waitFor({ timeout: 30_000 });
      const ielts = await p.locator('body').innerText();
      check('IELTS page: target, date, mock count and skill estimates are the saved ones', /7\.5/.test(ielts) && /2099/.test(ielts) && /2 mock tests completed/.test(ielts) && /Estimate 6\.5/.test(ielts) && /Estimate 5\.5/.test(ielts), ielts.slice(0, 400));
      check('IELTS page: counts come from records (3 passages read, 2 speaking plan tasks)', /3 passages read/.test(ielts) && /2 plan tasks done/.test(ielts));
      check('IELTS page: a repeating mistake from the revision list is listed', /4 ?×|4 times|4×/.test(ielts) || /×/.test(ielts));
      await shot(p, 'pc-ielts', true);

      await p.goto(BASE + '/profile/activity', { waitUntil: 'load' });
      await p.getByRole('heading', { level: 1, name: 'Learning activity' }).waitFor({ timeout: 30_000 });
      const act = await p.locator('body').innerText();
      check('Activity page: totals are the stored ones (2 mock tests, 3 passages, 1 listening lesson)', /1\s+Listening lessons/.test(act.replace(/\n/g, ' ')) && /2\s+Mock tests/.test(act.replace(/\n/g, ' ')) && /3\s+Passages read/.test(act.replace(/\n/g, ' ')), act.slice(0, 300));
      check('Activity page: the recent study day is listed with its real task count', /10 Dec 2026/.test(act) && /2 plan tasks/.test(act));

      await p.goto(BASE + '/profile/study-abroad', { waitUntil: 'load' });
      await p.getByRole('heading', { level: 1, name: 'Study Abroad profile' }).waitFor({ timeout: 30_000 });
      const ab = await p.locator('body').innerText();
      check('Study Abroad page: level, subject, countries and saved scholarships come from the profile', /Master/.test(ab) && /Computer Science/.test(ab) && /Germany/.test(ab) && /Canada/.test(ab) && /\b2\b/.test(ab), ab.slice(0, 300));
      check('Study Abroad page: links to country match and universities', (await p.locator('a[href="/abroad/country-match"]').count()) === 1 && (await p.locator('a[href="/abroad/universities"]').count()) === 1);

      await p.goto(BASE + '/profile/learning', { waitUntil: 'load' });
      await p.getByRole('heading', { level: 1, name: 'Learning profile' }).waitFor({ timeout: 30_000 });
      const lr = await p.locator('body').innerText();
      check('Learning page: study time and starting level come from the profile', /8 hours a week/.test(lr) && /Mon, Wed/.test(lr) && /band 6/.test(lr), lr.slice(0, 300));
      // changing the goal changes only the goal
      const before = await p.evaluate(() => JSON.parse(localStorage.getItem('vocabbrain:profile:guest')!).ielts);
      await p.getByRole('radio', { name: /Study abroad/ }).click();
      await p.waitForTimeout(400);
      const after = await p.evaluate(() => JSON.parse(localStorage.getItem('vocabbrain:profile:guest')!));
      check('changing the goal saves the new goal', after.goal === 'abroad');
      check('and leaves every IELTS result and estimate untouched', JSON.stringify(after.ielts) === JSON.stringify(before));

      await p.goto(BASE + '/profile/membership', { waitUntil: 'load' });
      await p.getByRole('heading', { level: 1, name: 'Membership' }).waitFor({ timeout: 30_000 });
      check('Membership: a guest is told to sign in, and no upgrade is offered', /Sign in to see or upgrade your plan/.test(await p.locator('body').innerText()) && (await p.getByRole('button', { name: /Upgrade to Premium/ }).count()) === 0);
      await p.goto(BASE + '/profile/security', { waitUntil: 'load' });
      await p.getByRole('heading', { level: 1, name: 'Security and account' }).waitFor({ timeout: 30_000 });
      check('Security: a guest sees no password controls', (await p.getByRole('button', { name: /reset link/ }).count()) === 0);
      await p.goto(BASE + '/profile/legal', { waitUntil: 'load' });
      await p.getByRole('heading', { level: 1, name: 'Privacy and legal' }).waitFor({ timeout: 30_000 });
      check('Legal: links to the existing Privacy Policy and Terms pages', (await p.locator('a[href="/privacy"]').count()) === 1 && (await p.locator('a[href="/terms"]').count()) === 1);
      await ctx.close();
    }

    // ---------------- empty states for a brand-new student: nothing invented
    {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'en-US', timezoneId: 'UTC' });
      await ctx.addInitScript('window.__name = (f) => f;');
      const p = await ctx.newPage();
      watchErrors(p, 'profile-new', errors);
      await enterGuest(p);
      await p.goto(BASE + '/profile', { waitUntil: 'load' });
      await p.getByTestId('profile-header').waitFor({ timeout: 60_000 });
      const home = await p.getByTestId('profile-snapshot').innerText();
      check('new student: every snapshot value says "Not set yet" except language', (home.match(/Not set yet/g) ?? []).length >= 4, home);
      check('new student: a next setup step is offered', (await p.getByTestId('profile-header').innerText()).includes('→'));
      await p.goto(BASE + '/profile/activity', { waitUntil: 'load' });
      await p.getByText('Nothing to show yet').waitFor({ timeout: 30_000 });
      check('new student: Activity shows an honest empty state with a way to start', (await p.getByRole('link', { name: /Start with today/ }).count()) === 1);
      await p.goto(BASE + '/profile/study-abroad', { waitUntil: 'load' });
      await p.getByText(/not set a Study Abroad goal yet/).waitFor({ timeout: 30_000 });
      check('new student: Study Abroad offers setup, not made-up countries', (await p.getByRole('link', { name: /Set up your Study Abroad goal/ }).count()) === 1);
      await p.goto(BASE + '/profile/ielts', { waitUntil: 'load' });
      await p.getByRole('heading', { level: 1, name: 'IELTS goals and progress' }).waitFor({ timeout: 30_000 });
      const ielts = await p.locator('body').innerText();
      check('new student: IELTS shows no band, no progress and no weak areas', /No estimate yet/.test(ielts) && /No mock test completed yet/.test(ielts) && /No repeating mistakes logged yet/.test(ielts) && !/Estimate \d/.test(ielts));
      await ctx.close();
    }

    // ---------------- a signed-in student: save the name, plan, security
    {
      const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'en-US', timezoneId: 'UTC' });
      await ctx.addInitScript('window.__name = (f) => f;');
      const p = await ctx.newPage();
      watchErrors(p, 'profile-signed', errors);
      const email = `pc-${Date.now()}@test.dev`;
      await signUp(p, 'Rafi', email, 'en');
      await p.goto(BASE + '/profile/personal', { waitUntil: 'load' });
      await p.getByRole('heading', { level: 1, name: 'Personal profile' }).waitFor({ timeout: 60_000 });
      check('Personal: the email is shown and cannot be edited here', (await p.locator('body').innerText()).includes(email) && (await p.locator('input[type="email"]').count()) === 0);
      const save = p.getByRole('button', { name: 'Save changes' });
      check('Personal: Save is disabled until something changes', await save.isDisabled());
      await p.locator('#pc-name').fill('Rafi Ahmed');
      check('Personal: Save turns on after an edit', await save.isEnabled());
      await save.click();
      await p.getByText('Saved', { exact: true }).first().waitFor({ timeout: 10_000 });
      await p.reload({ waitUntil: 'load' });
      await p.locator('#pc-name').waitFor({ timeout: 30_000 });
      check('Personal: the name is still there after a reload', (await p.locator('#pc-name').inputValue()) === 'Rafi Ahmed');
      await p.goto(BASE + '/profile', { waitUntil: 'load' });
      await p.getByTestId('profile-header').waitFor({ timeout: 30_000 });
      check('Profile Home shows the saved name', /Rafi Ahmed/.test(await p.getByTestId('profile-header').innerText()));

      await p.goto(BASE + '/profile/membership', { waitUntil: 'load' });
      await p.getByRole('heading', { level: 1, name: 'Membership' }).waitFor({ timeout: 30_000 });
      const mem = await p.locator('body').innerText();
      check('Membership: a free student sees Free, not subscribed, and the Upgrade button', /Free/.test(mem) && /Not subscribed/.test(mem) && (await p.getByRole('button', { name: /Upgrade to Premium/ }).count()) === 1);
      check('Membership: it does not claim renewal dates or payment history it does not have', /not shown in the app yet/.test(mem));

      await p.goto(BASE + '/profile/security', { waitUntil: 'load' });
      await p.getByRole('heading', { level: 1, name: 'Security and account' }).waitFor({ timeout: 30_000 });
      check('Security: shows the account email and a reset-link button, and no password field', (await p.locator('body').innerText()).includes(email) && (await p.getByRole('button', { name: /reset link/ }).count()) === 1 && (await p.locator('input[type="password"]').count()) === 0);
      await p.getByRole('button', { name: /reset link/ }).click();
      await p.getByText(/Reset link sent|Could not send/).first().waitFor({ timeout: 15_000 });
      check('Security: asking for a reset gives clear feedback', true);
      await p.getByRole('button', { name: 'Sign out' }).click();
      await p.locator('#signin-email').waitFor({ timeout: 30_000 });
      check('Security: Sign out returns to the login screen', true);
      await ctx.close();
    }

    // ---------------- Bangla
    {
      const ctx = await browser.newContext({ viewport: { width: 360, height: 780 }, locale: 'en-US', timezoneId: 'UTC' });
      await ctx.addInitScript('window.__name = (f) => f;');
      const p = await ctx.newPage();
      watchErrors(p, 'profile-bn', errors);
      await signUp(p, 'Rafi', `pcbn-${Date.now()}@test.dev`, 'bn');
      await p.goto(BASE + '/profile', { waitUntil: 'load' });
      await p.getByTestId('profile-header').waitFor({ timeout: 60_000 });
      const t = await p.locator('body').innerText();
      check('Bangla: Profile Home and its sections are in Bangla', /ব্যক্তিগত প্রোফাইল/.test(t) && /শেখার প্রোফাইল/.test(t) && /এক নজরে আপনি/.test(t), t.slice(0, 200));
      check('Bangla at 360px: no horizontal scroll', await noHorizontalScroll(p));
      for (const [slug] of SECTIONS) {
        await p.goto(BASE + `/profile/${slug}`, { waitUntil: 'load' });
        await p.getByRole('heading', { level: 1 }).first().waitFor({ timeout: 30_000 });
        if (!(await noHorizontalScroll(p))) check(`Bangla ${slug}: no horizontal scroll`, false);
      }
      check('Bangla: every section page fits 360px', true);
      await ctx.close();
    }

    check('no console errors', errors.filter((e) => !/Failed to load resource|favicon|ERR_|403|net::/i.test(e)).length === 0, errors.slice(0, 3).join(' | '));
  } finally {
    await browser.close();
  }
  process.exit(report());
}
main().catch((e) => { console.error(e); process.exit(1); });
