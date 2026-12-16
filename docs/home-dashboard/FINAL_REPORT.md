# Home dashboard redesign: final report (Phases 0 to 7)

Branch `claude/home-dashboard`, local commits only. **Nothing was pushed or deployed**, as instructed. Base: `main` at `c1f7831`.

## Completed
| Phase | Result |
| --- | --- |
| 0 Audit | `PHASE_0_AUDIT.md`: what exists, what to reuse, the constraints found, the plan. Before screenshots at 360, 390, 768, 1024, 1440 in English and Bangla |
| 1 Home redesign | Spotlight carousel, Today's Next Step, Continue Learning, Latest Videos (hidden when none), What's New, permanent Install card, Mino insight; new layout for phone and desktop |
| 2 Updates Center | `/updates` and `/updates/[id]`: filters, pinned, newest first, load more, ended items apart, mark all read, language fallback note, not-found state; bell with unread count |
| 3 Video Library | `/videos` and `/videos/[id]`: filters, search, honest empty state, tap-to-play privacy-enhanced embed that never autoplays, validated YouTube ids |
| 4 Install UX | Install card for native prompt, iPhone/iPad guide, honest manual guide, hidden when installed; the popup no longer shows on Home; no offline claims |
| 5 Notification inbox | `/notifications`: in-app list, unread, mark one and all, deep links, important notice first, mute choices (never system notices), no push and no permission request |
| 6 Admin studio | **Design only** (`PHASE_6_DESIGN.md`), stopped for your approval (rules, server-verified admin, poster storage cost) |
| 7 QA | Below |

## What Home looks like now (phone order, 390px)
Greeting with a quiet bell, Spotlight (one poster at a time, 4 real slides, 5 s, arrows, dots, swipe, pause on hover, keyboard focus, hidden tab and reduced motion), Today's Next Step (revision due first, else the curriculum step, one primary button), goal strip, Continue Learning tiles, Latest Videos (only when videos exist), What's New (3 real, dated updates), Install MINO, Mino insight. Desktop: full-width spotlight, then a learning column and a right rail. Final screenshots: `docs/home-dashboard/screens/final-*` (en and bn at 360, 390, 768, 1024, 1440) and `p1-*`, `home-updates-bn.png`, `home-videos-library.png`, `home-notifications.png`.

## Kept intact
Learning logic (`useContinue`, daily plan, revision engine), welcome and no-goal cards, Mino card and mascot, navigation (still five items), PWA manifest, service worker and install state (one shared listener). `home-continue`, `progress-card`, `quick-access`, `mino-card` and the other test ids still exist.

## Honest content rules followed
No fake metrics, view counts, dates, prices, rankings or offers. Default content is only real, shipped features with real routes and their real ship date (2026-12-15). No country photos (unlicensed) and no stock art: posters are drawn from brand tokens and the approved Mino artwork. Sample videos and notices exist only behind `?homePreview=1` in development builds, marked "PREVIEW", and can never reach production.

## Test commands and results
| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | clean except the old `sharp` error |
| `pnpm build` | passes |
| `scripts/test-home-content.ts` (selection, carousel rules, updates, read state, videos, safe links and ids, inbox) | 33/33 |
| `scripts/test-install-mode.ts` | 7/7 |
| e2e `home-dashboard` (order, carousel with a fake clock, hover and focus pause, keyboard, reduced motion, next-step priority, install states, Bangla, 360 to 1440) | 45/45 |
| e2e `home-updates` | 25/25 |
| e2e `home-videos` | 18/18 |
| e2e `home-notifications` | 19/19 |
| Regression `first-entry` 20/20, `qa-fixes` 15/15, `plan` 70/70, `mino-living` 21/21, `p3-revision` 12/12, `p2-evidence` 13/13, `home-shots` 10/10 | pass |
| All other unit scripts | only the five failures that already failed on `main` (`test-study-plan`, `test-task1-complete-writing`, `test-pwa-install`, `test-vocab-foundation`, `test-mino-rig-assets`) |
| e2e that fail on `main` before this work and still fail at the same step | `home` (10/11), `abroad` (`hub-sections`), `brain` and `curriculum` (`#hub-practice`, the IELTS hub page, confirmed on `main`) |

Existing tests I changed on purpose: `abroad.e2e` and `qa-fixes.e2e` (the install popup moved off Home), `curriculum.e2e` and `test-curriculum.ts` (the next-step code moved into `TodayNextStep`).

## Data, rules and migration
- No Firestore rules change, no migration, no production write. New optional fields in the existing profile (`updates` with `readIds`, `allReadAt`, `mutedKinds`), additive and absent on old profiles.
- Publishing never writes per-student data.

## Not completed or limited
1. **Admin Content Studio (Phase 6) is not built.** Until you approve it, every poster, update and video is edited in code. This is the main gap against the goal "admin-publishable".
2. **No real videos exist**, so the library is honestly empty and Home hides the shelf.
3. **No push notifications** (a provider is a new vendor and cost). The inbox is in-app only.
4. **Poster art** is brand-drawn; photo posters need licensed art or an upload path (Phase 6 option).
5. Native install prompt, iOS Safari behaviour and real YouTube playback could not be tested on real devices here: tested with a faked install event, an iPhone user agent, a faked standalone mode, and an unloaded embed.
6. Screen reader and real-device checks were not done; keyboard, focus indicator and accessible-name checks were automated.
7. Thumbnails load from `i.ytimg.com` on pages that show videos (a third-party request); the embed host is contacted only after a tap.
8. The primary navigation still has five items; Updates and Videos are reached from Home, the bell and "see all" links. Adding nav items is a separate decision.

## Deployment risks
- The installed Android app and the browser tab share the new Home; nothing in the manifest or service worker changed.
- Bangla copy for the new strings was written by me and has not been reviewed by a native editor.
- Before deploying, review the four default slides and three updates, and decide who maintains them until the studio exists.

## What I need from you
1. Review the screenshots and tell me what to change visually.
2. Approve (or change) `PHASE_6_DESIGN.md`: collections and rules, admin check, poster option, first real content.
3. Tell me when you want this pushed and deployed. I will not do either without your say.
