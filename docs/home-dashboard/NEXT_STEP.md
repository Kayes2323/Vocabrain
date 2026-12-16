# NEXT_STEP

**Now:** Phase 1, Home redesign (see PHASE_0_AUDIT.md section 4.8).

Order inside Phase 1:
1. `lib/home/` content types, default content (real features only), slide selection and the carousel state machine, with unit tests.
2. `SpotlightCarousel` component.
3. `TodayNextStep` (revision due, else curriculum next step, else daily plan).
4. Re-lay `page.tsx`: header, carousel, Next Step, goal strip, Continue Learning, then Latest Videos, What's New and Install placeholders that stay hidden when empty; dev-only `?homePreview=1` sample content.
5. Screenshots at 360, 390, 768, 1024, 1440 in English and Bangla; Home e2e; regression of Home-related specs.

**After Phase 1:** Phase 2 Updates Center, 3 Video Library, 4 Install UX, 5 Notification Inbox, 6 Admin Studio (stops for approval), 7 QA and handoff.

**Boundaries:** no push, no deploy, no Stripe, no production data, no new paid service.
