# Home dashboard, Phase 0: read-only audit

Date: 2026-12-16. Branch `claude/home-dashboard`, from `main` at `c1f7831` (P0 to P5 learning-process work, live). No application code was changed in this phase. The only files added are these docs and a screenshot spec (`scripts/e2e/home-shots.e2e.ts`).

Inputs read: the handoff prompt, the three reference images, the current Home code, the PWA code, navigation, Firestore rules, the admin check, tokens and the existing e2e specs that touch Home.

## 1. What Home is today
`app/(app)/page.tsx` renders: greeting, a guest banner, then `JourneyCard` and `QuickAccess` in the main column and `MinoCard` in a sticky right column on large screens. The shell (`components/shell/AppShell.tsx`) gives the content `max-w-2xl` on phones and `lg:max-w-5xl` on desktop, with `SideNav` (md and up) and `BottomNav` (below md). Before screenshots: `docs/home-dashboard/screens/before-{en,bn}-{360,390,768,1024,1440}.png`. All 10 captures have no horizontal scroll.

Current gaps against the brief: no poster/spotlight area, no Latest Videos, no What's New, no permanent install entry, no notification bell, and no `/updates`, `/videos` or `/notifications` routes.

## 2. Reuse (do not duplicate)
| Existing | Used for |
| --- | --- |
| `app/(app)/page.tsx` | Home entry; keep greeting logic (`greetingKey`, `firstName`), guest banner, profile loading skeleton |
| `components/home/JourneyCard.tsx` (`WelcomeCard`, no-goal card, `GoalJourney`, `useContinue`, `ieltsJourney`) | Goal and progress strip; the welcome/onboarding invitation stays as is |
| `components/home/QuickAccess.tsx` + `HOME_QUICK_ACCESS` in `lib/navigation.ts` | "Continue Learning" tiles; today's progress comes from `buildDailyPlan` and `dailyPlanState` |
| `components/home/TodayCard.tsx` | Stays on `/today`. Home reuses its logic (`buildDailyPlan`, `dailyPlanState`), not its markup |
| `components/home/MinoCard.tsx` | Mino insight, only when useful |
| `lib/learning/revision.ts` (`dueItems`, min 2 occurrences) and `/ielts/revision` | "Revision due" as the first priority of Today's Next Step |
| `components/ds` (`Panel`, `StatusChip`, `ProgressBar`, `EmptyState`, `PageHeader`) and `components/ui` | All new surfaces |
| `components/mino/MinoCoachMascot`, `MinoMark` | The one or two intentional mascot placements |
| `lib/pwa/install.ts`, `lib/pwa/native.ts`, `components/pwa/InstallPrompt.tsx`, `PwaBoot` | The single install state. A Home install card must read the same module state (`nativeInstallEvent`, `onInstallChange`, `readInstallState`, `runningStandalone`), never add a second `beforeinstallprompt` listener |
| Tokens in `app/globals.css` (`brand`, `brand-soft`, `tint-*`, radius scale, `bg-card`, `text-muted-foreground`) | All colour. No new purples |

## 3. Constraints found (these shape the design)
1. **No offline support.** `public/sw.js` has no `fetch` handler ("does not cache or intercept requests"). The references promise "even offline" and "Offline Study": **those lines must not be copied.** Install copy will say faster access and an app-like experience only.
2. **Install today is popup-only and Chromium-only.** `InstallPrompt` shows after 45 s on calm screens (`/`, `/ielts`, `/profile`, `/abroad`) only when `beforeinstallprompt` fired. iOS and unsupported browsers get nothing. There is no permanent entry point and no iOS "Add to Home Screen" guide. `scripts/test-pwa-install.ts`, `abroad.e2e` and `qa-fixes.e2e` depend on the popup (`data-testid="install-prompt"`).
3. **Admin is a client-side email constant** (`lib/subscription-service.ts`, `isAdminUser`). It is not a trusted permission. A publishing studio needs a server-verified admin (Firebase Admin SDK exists in `lib/server/firebase-admin.ts`; custom claims or a server allowlist), never this check.
4. **Firestore rules** close everything not listed (`match /{document=**}` denies). Public content collections need new rules. Per-user state under `users/{uid}/{collection}/{docId}` is already owner-only, so a notification read-state document needs no rules change. Any rules change is a deploy action that needs your approval.
5. **No video, update or notification infrastructure exists.** No `/videos`, `/updates`, `/notifications`, no collections, no assets. `public/` has icons, brand logos, country photos (`public/images/countries`), Mino art and listening audio only.
6. **Country photos have no licence or source metadata** (listed in `CLAUDE.md` launch blockers). They must not be used as poster art.
7. **Primary navigation is five items** (Home, IELTS, Mino, Abroad, Profile), the same in `BottomNav` and `SideNav`. The references show Updates and Videos in the nav; changing the nav is outside this task. Videos and Updates are reached from Home sections, "see all" links and the bell.
8. **Brand:** the live logo and mascot are the approved Mino artwork, not the graduation-cap logo drawn in the reference images. The references are layout direction only.
9. **Stripe is frozen**, and the Premium upsell card in the reference sidebar is not part of this work.
10. **Tests that must keep passing** (Home test ids): `progress-card`, `home-continue` (curriculum e2e checks it equals the curriculum next lesson), `quick-access`, `data-quick`, `quick-today-status`, `welcome-card`, `welcome-start`, `mino-card` (guest entry waits for it), `install-prompt`. `home.e2e` checks the order greeting, goal and progress, Quick access. Known failing before this work: e2e `home` (expects `/ielts/vocabulary/reading`).

## 4. Answers to the eight questions in the handoff
**1. Reuse:** everything in section 2.

**2. New components and routes:**
- `components/home/`: `HomeHeader` (greeting and bell), `SpotlightCarousel`, `TodayNextStep`, `LatestVideos`, `WhatsNew`, `InstallCard`.
- `lib/home/`: content types, default content, and a pure carousel state machine (rotation, pause rules) so it is unit-tested without a browser.
- `lib/pwa/useInstall.ts`: one hook over the existing install state, used by both the card and the popup.
- Routes by phase: `/updates` and `/updates/[id]` (Phase 2), `/videos` and `/videos/[id]` (Phase 3), `/notifications` (Phase 5), an admin studio (Phase 6).

**3. Proposed Home, section by section (390px reading order):**
1. Greeting (existing logic). Bell appears when `/updates` exists (Phase 2); until then it is not rendered, so nothing dead is shown.
2. Spotlight carousel: one poster at a time, 3 to 5 slides, 5 s rotation, arrows and dots, pause on hover, focus and manual use, off for reduced motion and hidden tabs.
3. Today's Next Step: one primary action, chosen in this order: revision due, else the curriculum next step (`useContinue`, keeps `home-continue`), else the daily-plan task. Today's progress as one small line (from `buildDailyPlan`).
4. Goal strip (existing `GoalJourney`, compact), welcome card for new students (unchanged).
5. Continue Learning: the existing Quick Access tiles, tidied.
6. Latest Videos: 2 to 3 compact cards, only when videos exist. Hidden when there are none (no empty module).
7. What's New: 2 to 3 update previews, no video items.
8. Install MINO: compact card, always discoverable until installed.
9. Mino insight (existing, only when useful).

Desktop (1440): full-width spotlight, then two columns: main (Next Step, goal, Continue Learning) and a right rail (Latest Videos, What's New, Install, Mino). One emphasis only: the poster and the next action are large; the rest is secondary.

**4. Carousel and content model.**
`HomeSlide`: `id, titleBn, titleEn, subtitleBn, subtitleEn, category, ctaLabelBn, ctaLabelEn, ctaHref, imageUrl?, imageAlt?, imagePosition?, startsAt?, endsAt?, status ('draft'|'scheduled'|'published'|'archived'), sortOrder, audience?`. Selection is a pure function: published, inside its window, locale text with a stated fallback, at most 5, sorted.
Poster art: there is no licensed photography in the repo, so posters are drawn from the brand (violet tokens, the Mino mascot, an icon) with the headline and CTA as real HTML text (readable on mobile, localisable, accessible). `imageUrl` is optional for art an admin supplies later; a failed image falls back to the brand poster.
Default content in Phase 1 is only real, verifiable things: features that exist, each with a real route (for example Writing feedback with evidence, Revise today, Explore countries, Install MINO). No invented offers, counts or dates. Remote, admin-published content replaces the default when Phase 6 exists.

**5. Updates and Videos stay separate.** Different types (`HomeUpdate` has no video category; `HomeVideo` has no update fields), different default-content files, different routes and different Home sections. An update may carry an optional link to a video; the Updates feed never lists videos.

**6. Install and browser limits.**
- Chromium with the native event: the card's button calls `prompt()` from the click, then records the outcome in the existing install state.
- iOS Safari (and iPadOS): no native prompt exists, so the card opens a step-by-step Share, then Add to Home Screen guide.
- Other browsers or no event yet: short manual instructions; never "installed" without evidence.
- Installed or standalone: the card hides (or shows a small "installed" line).
- The existing popup is suppressed on Home while the card is shown, and keeps its frequency cap elsewhere, so two prompts never appear together.
- No offline wording (see constraint 1).

**7. Tests and screenshots, per phase.** Unit: carousel state machine, slide selection (window, status, locale, cap), next-step priority, install state. E2E: Home sections and order, carousel (rotation with a fake clock, arrows, dots, pause, reduced motion), CTA routes resolve, install card per state (native event faked, iOS user agent, standalone), guest and new user, English and Bangla. Screenshots at 360, 390, 768, 1024 and 1440 after each phase, plus a no-horizontal-scroll check. Regression: the existing Home, curriculum, first-entry, plan, brain and install specs.

**8. Phase 1 (next):** the Home redesign in place, using only real default content: header, spotlight carousel (state machine plus component), Today's Next Step, tidied Continue Learning, and the Home layout for Latest Videos, What's New and Install MINO (video and update sections render from the content model and stay hidden when empty; a development-only `?homePreview=1` switch shows clearly marked sample items so the layout can be reviewed). Updates and Videos pages, the working install card and the notification inbox are Phases 2 to 5.

## 5. Risks and decisions I will not take alone
- **Fake data on production:** sample videos and updates exist only behind the dev-only preview switch.
- **Content storage and admin (Phase 6):** needs new Firestore rules, a server-verified admin and possibly asset hosting. That touches rules deploys and possibly cost, so it stops for your approval. Phases 2 to 5 use in-code default content and need no database change.
- **Push and Git:** nothing is pushed or deployed. All work stays on the local branch `claude/home-dashboard` until you say so.
- Stripe, new paid services and production data stay off limits.
