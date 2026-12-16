# Study Abroad OS — work log

Append-only. Newest entry on top. See `NEXT_STEP.md` for what to pick up next.

## 2026-12-16 — Phase 1: Germany reading-UX prototype

- Built `components/abroad/guide/ChapterGuideView.tsx` (10-chapter rail layout
  per brief section 5), wired for `DE` only in
  `app/(app)/abroad/countries/[code]/degree/[level]/page.tsx`.
- Added `sa.book.chapter.*` i18n keys (en + bn).
- Added `scripts/e2e/germany-chapter.e2e.ts` (`pnpm test:e2e:germany-chapter`):
  26/26 checks pass (desktop + mobile, English + Bangla, deep-links, scroll-spy,
  content-preservation, no invented data).
- Verified: `tsc --noEmit` clean, `pnpm test:study-abroad` 228/228 (content
  untouched), `pnpm build` clean.
- Could not run the full pre-existing `pnpm test:e2e:abroad` suite to
  completion — it aborts on the already-documented, unrelated CZ
  hub-sections timeout (see `PHASE_0_AUDIT.md` / `CLAUDE.md`), before
  reaching any Germany assertion. Not touched (out of scope for this phase).
- Full detail: `PHASE_1_UX_REPORT.md`.
- Committed and pushed to `claude/busy-meitner-m8oi8v` (see that commit's
  hash for the exact diff).

## 2026-12-15/16 — Phase 0: repository & product reconnaissance

- Produced `PHASE_0_AUDIT.md`, `FEATURE_TO_EXISTING_CODE_MAP.md`,
  `DATA_COVERAGE_MATRIX.md`, `DECISIONS_AND_BLOCKERS.md` (read-only, no code
  changed). Committed separately from the content update, per the owner's
  instruction.
- Separately: the 29-country `lib/content/*.ts` update (sources, costs,
  scholarships, FAQs) from the uploaded zip was reviewed test-by-test against
  `pnpm test:study-abroad` and committed as its own commit before this OS
  rebuild work started, per the owner's explicit instruction.

## 2026-12-16 — Phase 3: Study Profile Passport + progressive onboarding

- Reused the existing profile model (`StudyAbroadProfile` + `StudentStudyProfile`) and
  question engine (`lib/abroad/profile-questions.ts`); no field duplicated
  (`degreeLevel`, `subject`, `targetIntake`, `annualBudget`, tuition/living/total budget,
  `studyLanguage`, `result.scale`, `education.*`, `english.ielts` all stay where they were).
- Added 19 optional fields/questions: nationality, curriculum, board, study gap, English test
  status, IELTS L/R/W/S, test month, planned target band + month, funding need, other
  subjects, ranking preference, passport readiness (have / applying / not-yet only), consent.
- New pure helper `lib/abroad/profile-passport.ts`: field → group → features map,
  completeness, per-tool readiness (country match, programme search, eligibility, cost),
  next-question queue, export, delete. Readiness is "what the tool still needs", never an
  admission chance.
- Profile page (`/abroad/profile`) rebuilt as `components/abroad/ProfilePassport.tsx`:
  completeness bar, one "next question" card with "Not now", readiness per tool with jump chips,
  five groups, "Why we ask" per field, edit/remove in place, download my answers (JSON),
  delete my answers (with confirm). Goal fields link to the existing setup flow.
- Consent "No" now makes `studentProfileForMino` return "withheld by the student".
- No Firestore rules change needed: the abroad profile lives inside the `app` map, rules
  whitelist top-level keys only. `pnpm test:rules` not run (rules untouched).
- Tests: new `pnpm test:passport` (16), `pnpm test:e2e:passport` (25 checks, 390px + desktop + Bangla);
  `test:study-abroad` 228/228 (question-count pin now derived from `PROFILE_QUESTION_IDS`),
  `test:abroad` 5/5, `test:kr` 13/13, `test:mino-knowledge` 9/9, `tsc` clean (known `sharp`
  error only), `pnpm build` clean.
- Detail: `PHASE_3_REPORT.md`.

## 2026-12-16 — Phase 4: canonical institution/programme data model

- New canonical record graph in `lib/abroad/catalog/` (types, fact helpers, taxonomy, adapters,
  catalog builder + live coverage, validator). Read-only adapters over the existing data; no old
  file, route or test was changed.
- Every volatile value is a `Fact<T>`: value or explicit null + reason, with source, status, and
  verbatim `conflict` text (and `alternatives`) where researched sources disagree. `usableValue()`
  returns a value only when it is present, unconflicted, and verified/partly-verified.
- Adapters: registry `PROGRAMS` (KR), the nested university-layer programmes (17 countries'
  layers), and the Phase 5 research drafts (DE, HU). Research statuses carried over unchanged;
  nothing upgraded; conflicts kept, not resolved.
- App copies of the research JSON live in `lib/content/catalog/` (raw research log stays in
  `research/`). Taxonomy loaded as `draft`.
- New `pnpm test:catalog` (16 tests). Existing `test:study-abroad` 228, `test:kr` 13,
  `test:abroad` 5, `test:passport` 16 all pass; `tsc` clean (known `sharp` only); `pnpm build` clean.
- Detail and live coverage matrix: `PHASE_4_REPORT.md`.

## Phase 5 + 6: programme finder and eligibility
Engine, parser, filters, finder/detail/compare UI, `sa.finder.*` copy (EN+BN), tests (`test:eligibility`, `test:finder`, `test:e2e:finder` 34/34), report `PHASE_5_6_REPORT.md`. No programme reaches "fit" until structured entry rules are in the catalog.

## Phase 7: scholarship intelligence and three-money cost planner
`lib/abroad/funding/`, `lib/abroad/cost-planner/`, scholarships page + `ThreeMoneyPlanner` on the cost page, `sa.fund.*` copy (EN+BN), `test:funding` (14), `test:e2e:funding` (35/35). Fixed prose-deadline "open" bug in `scholarshipStatus`. Report: `PHASE_7_REPORT.md`.
