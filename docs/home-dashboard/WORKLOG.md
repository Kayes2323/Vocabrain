# WORKLOG

## 2026-12-16 Phase 0 (audit): done
- Read the handoff prompt and the three reference images; branch `claude/home-dashboard` from `main` c1f7831.
- Read Home, shell, nav, PWA, tokens, rules, admin check, existing tests.
- Captured before screenshots: `docs/home-dashboard/screens/before-*` (en and bn at 360, 390, 768, 1024, 1440; no horizontal scroll).
- Wrote PHASE_0_AUDIT.md and NEXT_STEP.md. No app code changed.
- Findings that change the design: no offline support (no copy about it), install is popup-only and Chromium-only, admin check is client-side, no content or notification infrastructure, country photos unlicensed (not used as posters).

## 2026-12-16 Phase 1 (Home redesign): implemented, under regression
Built (all local, nothing pushed):
- `lib/home/`: content types (slide, update, video, separate), selection rules (published, window, in-app links only, max 5), carousel state machine (5 s, manual pause 10 s, hover, keyboard focus, hidden tab, reduced motion, swipe), default content (real features and the real ship date only), dev-only preview fixtures, route flags.
- `components/home/`: `SpotlightCarousel`, `TodayNextStep` (revision due, else the curriculum step; `home-continue` kept), `LatestVideos` (hidden when empty), `WhatsNew` (3 real updates, no video items), `InstallCard` (native, iOS guide, manual guide, hidden when installed), `lib/pwa/useInstall.ts` over the one shared install state.
- Home re-laid (`app/(app)/page.tsx`): greeting, spotlight, next step, goal, continue learning; right rail: videos, what's new, install, Mino. Phone order matches the brief.
- The install popup no longer shows on Home (two install prompts must never appear together); it still shows on `/ielts`, `/profile`, `/abroad`. `abroad.e2e` and `qa-fixes.e2e` updated for that.
- JourneyCard's "Continue learning" row moved into Today's Next Step (no duplicate next action).
- Poster art: drawn from brand tokens and the approved Mino artwork; no country photos (unlicensed).
Checks so far: `scripts/test-home-content.ts` 14/14; `home-dashboard` e2e 38/38 (order, carousel with a fake clock, hover pause, reduced motion, revision-first next step, install card in native, iOS, manual and installed states, Bangla, 360 to 1440 no overflow). Screenshots: `docs/home-dashboard/screens/p1-*`.
Still to do before calling Phase 1 done: existing Home-related e2e regression (running), final screenshot review at 360 and 390.

### Phase 1 regression (existing specs, 2026-12-16)
- Pass: `first-entry` 20/20, `qa-fixes` 15/15 (updated for the Home install card), `plan` 70/70, `mino-living` 21/21, `home-dashboard` 38/38, `test-home-content` 14/14.
- `home` 10/11, `abroad` 89/90 (hub-sections), `brain` and `curriculum` (`#hub-practice`): each fails at the same step on `main` before this work (checked `brain` and `curriculum` on c1f7831). The Home parts of `brain` and `curriculum` pass; `curriculum` was updated to read the next-step title from `next-step-title`.
- Phase 1 accepted. Moving to Phase 2.

## 2026-12-16 Phase 2 (Updates Center): done
- `/updates` (filters: All, Announcements, Feature updates, System notices, Events, Offers; pinned first; newest first; load more at 10; Ended section for finished items; empty states; Mark all as read; Bangla with an honest English fallback note) and `/updates/[id]` (plain-text body, published and updated dates, safe CTA, ended warning, not-found state; opening marks it read).
- Videos are not an update category and never appear in the feed.
- Read state: `profile.updates` (`readIds` plus `allReadAt`), additive and optional, stored in the existing profile (device-local for guests, Firestore for signed-in). Publishing never writes per-student data; no Firestore rules change.
- Home: a quiet bell next to the greeting with an unread count (no popup, no permission request), What's New now uses the same rows and unread dots, "See all updates" link on.
- Checks: `test-home-content` 23/23 (adds filter, ended, read state, detail lookup), `home-updates` e2e 26/26, `home-dashboard` e2e 38/38 (updated for the new link). Screenshot: `docs/home-dashboard/screens/home-updates-bn.png`.
- Content is still the in-code default (real shipped features only). Admin-published content is Phase 6.
