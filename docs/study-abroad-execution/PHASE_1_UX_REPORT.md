# Phase 1 — Design system + one-country Reading UX prototype (Germany)

Date: 2026-12-16. Scope: brief section 5 ("Reading UX redesign — প্রথম delivery
slice") and section 13 Phase 1, for Germany (`DE`) bachelor's/master's/PhD
degree pages only. Every other country keeps the existing `DegreeGuideView`
unchanged.

## What changed

- **New component**: `components/abroad/guide/ChapterGuideView.tsx`. A
  chapter-rail reading layout implementing the brief's 10-chapter structure
  ("Is this country right for me?" → "Sources & changes"), replacing the flat
  anchor-nav `DegreeGuideView` for Germany only.
- **Routing**: `app/(app)/abroad/countries/[code]/degree/[level]/page.tsx`
  renders `ChapterGuideView` when `country.code === 'DE'`, `DegreeGuideView`
  for every other country — a one-line conditional, no shared code forked.
- **i18n**: added `sa.book.chapter.*` keys (English and Bangla) in
  `lib/i18n/locales/sa.en.ts` / `sa.bn.ts` for the chapter titles, nav label,
  CTAs, key-fact labels and the honest "profile incomplete" copy.
- **No content changed.** `lib/content/de-*.ts` is untouched; every fact,
  source, status and Bengali translation is exactly as it was. This is a
  presentation/structure change only, per the brief's explicit instruction
  ("Keep the country facts/data unchanged; only improve presentation and safe
  content structure").
- **New test**: `scripts/e2e/germany-chapter.e2e.ts` (`pnpm test:e2e:germany-chapter`).

## Design system compliance

No new palette, font stack or component kit was introduced. The page binds to
the same semantic tokens and components already in use elsewhere in Study
Abroad: `bg-card`, `text-muted-foreground`, `bg-brand/10`, `text-brand`,
`rounded-2xl`/`rounded-3xl`, the existing pill-nav idiom (`-mx-4 overflow-x-auto
px-4 sm:mx-0 sm:px-0`, already used by `CountryGuideView`/`DegreeGuideView`'s
own anchor nav), the existing `GuideQA`, `CostBreakdown`, `GuideDocuments`,
`GuideUniversities`, `GuideScholarships`, `GuideSources`, `Discrepancy` and
`GuideStatusTag` components from `GuideParts.tsx` — none of these were
duplicated or reimplemented, only re-arranged into chapters.

## How the 10 chapters map onto Germany's existing data

The brief's chapter list is implemented as a lookup from the degree guide's
own section ids (`eligibility`, `language`, `costs`, `documents`, `apply`,
`scholarships`, `universities`, `work`, `visa`, `after`) to one of the 10
chapter ids. No section is dropped; an id this map doesn't recognise falls
back to the "How to apply" chapter rather than disappearing silently:

| Chapter | Germany's existing section(s) |
| --- | --- |
| 1. Is this country right for me? | `guide.overview` (country-level, unchanged) + the public-tuition factor as the "biggest thing to know" caveat |
| 2. Degree & qualification | `eligibility`, `language` |
| 3. Universities & programmes | `universities` |
| 4. Tuition & scholarships | `costs`, `scholarships` |
| 5. How to apply | `documents`, `apply` |
| 6. Visa & finances | `visa` |
| 7. Work & post-study | `work`, `after` |
| 8. Living & arrival | `guide.life` (country-level, unchanged) |
| 9. My checklist | the same `documentsFor()` list, shown as a compact action list that links to the one full explanation already rendered in "How to apply" (not duplicated) |
| 10. Sources & changes | the existing `GuideSources` (all answers + costs + registry sources), unchanged |

Key facts (chapter 1) and the above-the-fold trade-off are read from
`guide.factors` — the same `GuideFactor` records the country-comparison engine
already uses — so nothing is invented: the tuition figure, living estimate,
work-hours limit and post-study stay length shown are exactly the sourced
`public-tuition` / `living-cost` / `work-during-study` / `post-study-stay`
factors Germany's own content already carries.

**What brief section 5 asks for that this slice honestly does NOT do yet:**
there is no deterministic eligibility engine (`EligibilityTable` per the
brief's block-type list) — no Phase 6 work has started, so chapter 1 shows a
plain "Profile incomplete — add your academic and language details" callout
rather than a fabricated "Good fit / Possible / Not a fit yet" label. Several
of the brief's typed block types (`FundingCoverage`, `DeadlineTimeline`,
`Glossary`, `AskMino` as a contextual per-chapter tool call) are not built as
distinct components because Germany's current guide data has nothing to
populate them with yet (no structured deadline records, no glossary content) —
building them now would mean inventing data, which the brief and CLAUDE.md
both forbid. `ShortAnswer`, `KeyFacts`, `PlainExplanation` (via the existing
`GuideQA`/`AnswerBody`), `CostBreakdown`, `SourceLine`/`FactFreshness`
(`GuideSources`), `ExceptionCallout` (`Discrepancy`), and `Checklist` are the
ones actually populated today.

## Tests

- `npx tsc --noEmit`: clean (only the documented pre-existing `sharp` module
  error in `scripts/e2e/mino-rig.e2e.ts`, unrelated).
- `pnpm test:study-abroad`: 228/228 pass — confirms Germany's (and every other
  country's) content is byte-for-byte unchanged.
- `pnpm build`: clean, no `ignoreBuildErrors` used.
- `pnpm test:e2e:germany-chapter` (new spec): **26/26 checks pass**, desktop
  (1280×900) and mobile (390×844), English and Bangla:
  - the 10 chapters render in the brief's exact order as real `#hash` anchors;
  - the above-the-fold trade-off and key-facts strip show real sourced
    figures, never invented ones;
  - the "profile incomplete" fit callout is honest (no fake fit label);
  - documents/costs/universities/scholarships/discrepancies/sources are
    present exactly once each — the new checklist chapter links to, rather
    than duplicates, the existing document explanations;
  - deep-linking to `#funding` opens straight to that chapter; clicking a
    rail link updates the URL and scroll position predictably; browser back
    returns to the un-hashed URL — all native `#hash` behaviour, no custom
    router state;
  - desktop shows the left chapter rail + right "fit / next action" panel;
    mobile shows the sticky compact selector + progress bar instead, with no
    sideways scroll at 390px;
  - scroll-spy highlights the chapter currently in view;
  - Bangla: chapter titles render in Bangla, respectful আপনি (never তুমি/তোমার),
    and the conjunct-heavy Bangla chapter pills still don't overflow at
    mobile width.
- The full existing `pnpm test:e2e:abroad` suite was attempted but could not
  be run to completion: it aborts on a **pre-existing, already-documented**
  failure (`CLAUDE.md`'s "Known pre-existing failures on main: e2e abroad
  (hub-sections timeout)") on the Czech Republic country-hub page — this is
  earlier in the spec than any Germany-specific assertion and is unrelated to
  this change (confirmed: 89/90 checks passed before that unrelated timeout).
  That pre-existing bug was left untouched, per the brief's instruction not to
  make unrelated changes outside scope. The new `germany-chapter.e2e.ts` spec
  exists specifically to validate this slice without depending on that
  unrelated, already-broken part of the big `abroad` spec; a future phase
  should still fix the CZ hub-sections timeout and then retire the duplicate
  coverage between the two specs where it makes sense.

## Screenshots

Taken at `deviceScaleFactor: 2`, desktop (1280×900) and mobile (390×844,
English and Bangla) via `pnpm test:e2e:germany-chapter`, saved to
`.e2e-shots/de-chapter-0{1,2,3}-*.png` (this directory is gitignored, same as
every other E2E spec's screenshots in this repo — not committed, per existing
repository convention).

## Not done in this slice (left for later phases, per the brief's own order)

- No eligibility matching, no fit percentage, no profile-driven filtering —
  Phase 3 (profile) and Phase 6 (eligibility) have not started.
- No Save / Compare state persistence — the CTAs link to the existing
  `/abroad/compare` and `/abroad/profile` routes honestly, but nothing new
  was built there.
- Hungary (the brief's second, stress-test country) has not been touched —
  the owner asked to see Germany first before continuing.
