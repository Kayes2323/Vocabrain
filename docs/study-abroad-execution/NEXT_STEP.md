# Next step

**Owner's instruction (2026-12-16):** show Germany first, then continue
non-stop through the rest of the brief's phases without asking again
(destructive/pricing/legal/security/paid-credential/deployment decisions
still excepted, per brief section 14).

**Status:** Phase 1 is done for Germany only (see `PHASE_1_UX_REPORT.md`) and
pushed to `claude/busy-meitner-m8oi8v`. The owner has not yet looked at it.

## Immediate next step (once the owner has looked, or immediately if told to continue regardless)

1. Per the brief's Phase 1 instruction, stress-test the same `ChapterGuideView`
   on **Hungary** (`HU`) as the second validation country (chosen by the brief
   for "route complexity" after Germany). Hungary's guide/sources/registry
   files already exist (`lib/content/hu-*.ts`) — check its section-id
   vocabulary against `SECTION_TO_CHAPTER` in `ChapterGuideView.tsx` (it may
   not match Germany's `eligibility/language/costs/documents/apply/
   scholarships/universities/work/visa/after` convention exactly; extend the
   map rather than hardcoding Hungary-specific ids into Germany's component).
   Extend `app/(app)/abroad/countries/[code]/degree/[level]/page.tsx`'s
   conditional from `country.code === 'DE'` to `['DE', 'HU'].includes(...)`.
   Add a `hungary-chapter.e2e.ts` spec mirroring `germany-chapter.e2e.ts`.
2. **Phase 2** (real student usability test) cannot be done for real — no
   access to real Bangladeshi students from this environment. Per the
   brief's own rule ("don't invent test results if real users aren't
   available"), write the task script only (find first-year cost, check HSC
   eligibility, find application route, discover work restrictions, find
   scholarship caveat) and mark it explicitly pending in a
   `PHASE_2_TEST_PLAN.md`; do not fabricate usability findings.
3. **Phase 3 (Profile Passport) is done** (see `PHASE_3_REPORT.md`). Open follow-ups:
   the country-match engine and programme matcher do not read the new fields yet
   (subscores, test status, funding need, nationality, curriculum, gap, other subjects,
   ranking) — wire them in during Phases 5-7; `targetIntake` still has no inline question.
4. **Phase 4 (canonical data model) is done** (see `PHASE_4_REPORT.md`): `lib/abroad/catalog/`
   exposes `buildCatalog()`, `usableValue()`, `coverageByCountry()`, `validateCatalog()`. Phase 5 builds the
   finder UI/search on top of it; programme data for DE/HU is still `partly-verified`/`not-verified`
   (research could not read official pages) and must be re-read on each `officialSourceUrl` before
   promoting anything to `verified`.
5. Phases 5–10 follow the brief's own order (canonical data model → pilot
   programme search for 3–5 countries → eligibility/match → scholarships/cost
   → applications → Mino co-pilot → regression/security/launch review). Do
   not skip ahead to Phase 5 (programme search) before Phase 4 (canonical
   data model) — the brief and the Phase 0 audit both flag this as the
   project's real bottleneck (one deeply-modelled country, 28 with an empty
   or display-only programme layer).

## Standing rules for whoever (or whichever session) picks this up

- Never push to `main`, never open a PR unless explicitly asked, never
  deploy/promote a production alias.
- Never invent a fact, price, rank, deadline or eligibility rule. Mark
  unknown as unknown.
- Run `pnpm test:study-abroad` after any `lib/content/*.ts`-adjacent change
  (there shouldn't be any from this OS-rebuild work — it's presentation/data-
  model only) and `tsc --noEmit` + `pnpm build` after every phase.
- Read `WORKLOG.md` (this file's sibling) before starting, so as not to
  redo work or contradict an earlier decision.

## After Phase 5 + 6
1. Get official-source verification for the pilot programmes (needs host access or founder help) and add structured qualification, nationality and grade rules so "fit" becomes reachable.
2. Feed Profile Passport answers into the country match.
3. Phase 7: scholarships, free-tuition, cost planner (three-money model).
