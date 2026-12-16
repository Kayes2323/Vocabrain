# Phase 0 — Study Abroad OS: read-only audit

Date: 2026-12-15. Scope: this file is read-only reconnaissance per the founder's
execution brief (`CLAUDE_EXECUTION_PROMPT_BN.md`, section 13, Phase 0). No
application code was changed to produce it.

## Repo state at audit time

- Branch: `claude/busy-meitner-m8oi8v`. HEAD: `007e650` ("Fix Stripe checkout:
  stale hardcoded API version was rejecting every call").
- Working tree: clean (no uncommitted changes).
- `origin/main` has advanced past this branch's last merge: `origin/main` HEAD is
  `0625366` ("Merge pull request #42 from Kayes2323/claude/mino-learning-process-p0-p5"),
  which this branch has not yet pulled in. Not a blocker for Study Abroad work
  (unrelated feature), but worth a `git fetch` + merge before this branch is
  eventually opened as a PR, to avoid an avoidable conflict.
- `lib/content/` (the 29-country content refresh from `mino-study-abroad-29-desh-updated-2026-12-15.zip`,
  reviewed separately in this conversation) is **not yet applied** to this repo
  checkout — it still lives only in the uploaded zip. That is a separate,
  already-reviewed, content-only change, independent of this OS rebuild.

## What the founder's research pack got right vs. stale

The uploaded pack includes its own prior repo audit (`_repo-audit.md`), dated
2026-12-15, written against a different local checkout (`~/workspace/vocabrain`,
`main` branch, HEAD `bf4b39c`, dirty working tree). Its structural claims were
spot-checked against *this* session's actual repo (branch `claude/busy-meitner-m8oi8v`,
HEAD `007e650`) and hold up:

- 21 `abroad/**` page routes — confirmed, exact match (see
  `FEATURE_TO_EXISTING_CODE_MAP.md` for the list).
- `PROGRAMS` registry (`lib/content/universities.ts:41`) is `[...KR_PROGRAMS]`
  only — confirmed, 2 programmes, both Korea bachelor's, both in
  `lib/content/kr-programs.ts`.
- University-layer (`lib/abroad/university-layer.ts`) covers 17 countries —
  confirmed: `at, ch, cz, de, dk, es, fr, hu, ie, kr, lt, lv, mt, my, nl, pl, si`
  all have a `*-unis.ts` file (`ls lib/content/*-unis.ts` → 17 files). Of those,
  3 (`lv`, `mt`, `si`) carry 0 nested programmes — only `de` carries more than 1
  (6, the deepest country in the whole repo).
- `lib/content/countries.ts` lists **31** countries, not 29 — `CY` (Cyprus) and
  `RO` (Romania) have no guide/sources/registry/unis file and fall back to the
  older `CountryHub` view instead of `CountryGuideView`. Confirmed.
- `StudyAbroadProfile.targetIntake` exists in the model
  (`lib/models/profile.ts:128`) and is set by `AbroadSetupFlow`, contradicting
  the founder's own earlier research report that claimed it was missing — the
  real gap is narrower: it's not in `lib/abroad/profile-questions.ts` (the 14
  progressive questions) and the matcher never reads it.
- 4 separate, loosely-synced data models for "country" and "university" data
  exist (country guide Q&A, country hub sections, the global registry, and the
  per-country university layer), as the pack describes — this is the single
  biggest structural problem blocking a real Programme Finder (see below).

**Conclusion: treat `_repo-audit.md` (in the uploaded pack) as reliable**
background reading for Phase 1+, but always re-grep the live repo before
changing anything — it was written against a different, uncommitted snapshot,
not this branch.

## The core gap: reading layer is strong, programme/matching layer is nearly empty

- **Country guides**: real and reasonably strong. 29/29 countries have a guide,
  sources file and registry; bilingual Q&A, `factors`, `documents`, `life`
  sections exist on 28/29 (Korea's guide uses an older, different shape).
- **University registry**: 146 university *example* records across 29
  countries (not an exhaustive catalogue — several files say so in their own
  comments), ~32-39 scholarship records (counting differs by method; both this
  audit and the pack agree scholarships exist for roughly 20 of 29 countries,
  9 have none).
- **Programme-level data — the actual thing a "Programme Finder" needs** is
  almost nonexistent: the global `PROGRAMS` registry has exactly 2 entries,
  both Korea bachelor's. The per-country university-layer has 19 nested
  programme profiles across 74 university profiles (55 of those 74 have
  `programs: []`), and **no search, filter, match, or compare code reads that
  layer at all** — only two display components (`CountryGuideView`,
  the university detail page) read it.
- **Programme matcher** (`lib/abroad/programs.ts`) therefore only ever
  produces results for Korea; for the other 28 countries it is permanently
  empty. Subject matching is a plain substring match (no taxonomy/alias),
  IELTS matching only checks overall score (no subscores), currency mismatches
  resolve to `unknown`/`check` rather than converting, and academic
  eligibility collapses to `check`/`no-data` — it never asserts eligible or
  ineligible. There is no cross-country search; the finder takes one country
  at a time.
- **Deadlines and visa data are Korea-only, structured**; the other 28
  countries' deadline/visa information exists only as prose inside the guide
  text, not as data the app can query or alert on.
- **Country-match engine** (`lib/abroad/countries.ts`'s `matchCountries`) has
  criteria for only 3 of 7 priority factors; `scholarship`, `academicFit`,
  `lifestyle`, `safety` always resolve to "unknown" regardless of what the
  student picks, and the underlying metrics exist for only 4 countries
  (GB/CA/AU/DE), dated ~Sep 2026 — older than the Dec 2026 guide refresh.

## Honest overall assessment

The founder's north-star vision (Profile → Discover → Match → Verify → Fund →
Apply → Track → Prepare to travel) is **not a UI problem first** — the routes,
chapter-style pages, profile model, and shortlist/document/journey tracking
scaffolding described in the brief mostly already exist in some form (see the
feature map). The real gap is **data depth and data-model unification**:
there is essentially one deeply-modelled country (Korea) and 28 countries
whose "programme" layer is either empty or display-only. Rebuilding the
reading UX (Phase 1 of the brief) is safe and valuable on its own, but it will
not move the founder's actual goal (reduce agency dependency via real
programme search) unless Phase 4 (canonical data model) and Phase 5 (pilot
programme data for 3-5 countries) follow. The brief's own recommended MVP
order (unify data model → reading UX prototype → profile expansion → pilot
programme search → eligibility/match → scholarships/cost → applications →
document vault) matches this reality and should be followed in that order,
not reading-UX-first-and-done.

## Build/test/lint commands confirmed from CLAUDE.md (unchanged)

`pnpm dev`, `pnpm build`, `pnpm lint` (currently has no ESLint config — does
not actually run; a known pre-existing issue, not introduced by this work),
`pnpm test:ielts` / `test:answers` / `test:curriculum` / `test:mino-knowledge` /
`test:plan`, `pnpm test:rules` (Firestore), `pnpm test:mino`, Playwright
`pnpm test:e2e:<area>` / `pnpm test:e2e`.
