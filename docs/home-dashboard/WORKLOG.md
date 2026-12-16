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

## 2026-12-16 Phase 3 (Video Library): done
- `/videos` (All, IELTS, Foundation, Study Abroad, Getting started, MINO features; search in either language; honest "No videos yet" state because none are published; no-match state) and `/videos/[id]` (thumbnail with a play button; the YouTube embed (youtube-nocookie) loads only after a tap, never autoplays; "Watch on YouTube" fallback; related videos in the category; not-found state).
- Safety: a video id is used in a URL only if it is exactly 11 URL-safe characters; slide and update links accept in-app paths and https only.
- Home: "Latest videos" is fed by the same data, hidden when empty, with "See all videos".
- Third-party requests to know about: thumbnails load from `i.ytimg.com` on the library, Home shelf and watch pages (a failed thumbnail falls back to the brand tile); the embed host is contacted only after the viewer taps play.
- Dev preview is now sticky for the tab (`?homePreview=1`, off with `=0`), development builds only.
- Checks: `test-home-content` 27/27, `home-videos` e2e 18/18.

## 2026-12-16 Phase 4 (Install UX): done
- Permanent Home Install card (built in Phase 1) now uses a pure, tested rule (`installMode`, `scripts/test-install-mode.ts` 7/7): standalone is installed; a real browser event is native; iPhone/iPad gets the Share, Add to Home Screen steps; any other browser gets honest instructions that name Chrome or Edge; nothing is ever shown as installed without evidence.
- The install popup no longer shows on Home (never two prompts); it keeps its frequency cap on `/ielts`, `/profile`, `/abroad`.
- No offline wording anywhere: the service worker has no fetch handler.
- Checks: `home-dashboard` e2e 38/38 (native event and tap, iOS guide, manual guide, standalone, installed), `qa-fixes` 15/15. `scripts/test-pwa-install.ts` still fails on the placeholder contact address (known, unchanged).

## 2026-12-16 Phase 5 (Notification inbox): done
- `/notifications`: a calm in-app list built from published updates and videos (`lib/home/notifications.ts`): newest first, an unread important (system) notice first, unread dots, mark one and mark all read, deep links to `/updates/[id]` and `/videos/[id]`, honest empty state.
- Read state is shared with the Updates pages (an update's id, a video's `video:<id>`), stored in `profile.updates`; no per-student write on publish.
- Choices: each kind except system notices can be switched off (`mutedKinds`); nothing is pushed to the phone and the app never asks for notification permission (a test watches `Notification.requestPermission`).
- Home bell now opens the inbox and shows the unread count across updates and videos.
- Checks: `test-home-content` 33/33, `home-notifications` e2e 19/19, `home-updates` e2e 25/25.
- Not built, by design: push notifications (a provider is a new vendor and cost) and per-student frequency caps (there is nothing to cap while nothing is pushed).

## 2026-12-16 Phase 6 (design only) and Phase 7 (QA): done
- Phase 6 stopped for approval: `PHASE_6_DESIGN.md`.
- Phase 7: keyboard, focus-indicator and accessible-name checks added to `home-dashboard` (45/45); final regression green (see FINAL_REPORT.md); final screenshots in `docs/home-dashboard/screens/final-*`.


## 2026-12-16: spotlight poster banners
Nine owner-supplied collage sheets were cut into 54 banners; 53 are in the spotlight data (one cut excluded for a misspelling) and 52 show today (the Video Library poster waits for real videos). Baked arrows and dots were removed, art exported as WebP, carousel reworked for finished art (16:5 desktop frame, taller phone frame, contain plus blurred backdrop, windowed images, counter for many slides, 5.5 s autoplay). Details, owner decisions and the admin data model: `docs/home-dashboard/BANNERS.md`. Checks: `test-home-content` 37/37, e2e `home-dashboard` 53/53, new e2e `home-banners` 16/16, `pnpm build` passes. Not pushed or deployed.

## 2026-12-16 (later): poster set replaced
On the owner's decision all earlier banners were removed. The spotlight now shows the eleven posters in `docs/home-dashboard/BANNERS.md`, one steady frame, no count or dots, 5 s autoplay.
