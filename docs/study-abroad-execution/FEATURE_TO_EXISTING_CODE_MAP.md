# Feature → existing code map

Status legend: **exists** (production-ready as-is or near it) · **partial**
(route/component/model exists but data or logic behind it is thin/missing) ·
**missing** (no equivalent in the repo today).

## Top-level navigation (brief section 3)

| Brief feature | Existing route(s) | Status | Note |
|---|---|---|---|
| For You / tomar jonno dashboard | — | **missing** | No personalised dashboard route exists. `/abroad` (`app/(app)/abroad/page.tsx`) is a destination list (`StudyDestinations`), not a "for you" feed. |
| Discover / khuje dekho | `/abroad`, `/abroad/countries` | **partial** | Both render the same `StudyDestinations` component — near-duplicate, not a distinct natural-language/guided search home. |
| Compare | `/abroad/compare`, `/abroad/universities/compare` | **partial** | Country compare (max 3, `lib/abroad/compare.ts:10`) uses hub-section facts, which are stale/sparse (4 countries have real metrics). University/shortlist compare exists but only for saved items with reviewed records. |
| Scholarships | `/abroad/scholarships` | **partial** | Registry scholarships (~32-39 records, 20/29 countries) + hub section. No nationality-aware eligibility engine, no nomination-route modelling. |
| My Applications | `/abroad/documents`, `/abroad/deadlines`, shortlist status on `/abroad/universities` | **partial** | Shortlist status field exists (`interested…applied/offer`, `lib/models/profile.ts:176`) and a document checklist exists, but there is no route-aware task list, no official-portal handoff flow, no application-per-programme-per-intake record. |
| My Profile | `/abroad/profile` | **partial** | 14 progressive questions exist (`lib/abroad/profile-questions.ts:18-33`) and cover goal/academic/language/finance reasonably well, but several fields that exist in the model (`targetIntake`, document status, scholarship-type preference) are not asked here and not read by any matcher. |

## Reading UX (brief section 5 — the founder's stated top pain point)

| Brief feature | Existing code | Status | Note |
|---|---|---|---|
| Country Overview / Decision Guide, chapter navigation | `components/abroad/guide/CountryGuideView.tsx`, `components/abroad/guide/GuideParts.tsx` | **partial** | A guide reading pattern already exists (hero → intro → anchor chips → overview/degrees/universities(if layer)/Q&A/visa(if KR)/life(if present)) with `AnswerBody` text at 16px/28px line-height — i.e. the "quiet editorial" instinct is already partly there. It is not yet the 10-chapter structure (Is this country right for me? / Degree & qualification / Universities & programmes / Tuition & scholarships / How to apply / Visa & finances / Work & post-study / Living & arrival / My checklist / Sources & changes) the brief specifies, and there's no fit-label, no right-rail "Your fit / next action" panel, no deep-linkable chapter URLs. |
| Typed content block system (`ShortAnswer`, `KeyFacts`, `EligibilityTable`, `CostBreakdown`, `DeadlineTimeline`, `SourceLine`, etc.) | `components/abroad/guide/GuideParts.tsx` (`GuideQA`, `AnswerBody`, documents/costs embeds) | **missing** | The current renderer is Q&A-shaped (question + prose answer + embed), not a library of typed, reusable block components as specified. This is the Phase 1 build target, essentially from scratch, reusing existing design tokens/components where the shapes overlap (e.g. an existing cost-breakdown embed could become the seed of a `CostBreakdown` block). |
| Country/university/programme page CTAs (Save, Compare, Check my fit, Build my plan, Ask Mino) | Save/shortlist exists on university pages; `Ask Mino` exists as a general chat entry point (`lib/abroad/mino.ts`) | **partial** | "Check my fit" / "Build my plan" as explicit CTAs tied to the eligibility engine do not exist; the eligibility engine itself is thin (see below), so building the CTA before the engine would be premature. |

## Discover home + search (brief section 6)

| Brief feature | Existing code | Status | Note |
|---|---|---|---|
| Natural-language search with editable extracted filters | — | **missing** | No NL→filter extraction exists for study-abroad search today (Gemini/Mino is used for guided chat, not structured filter extraction here). |
| Guided search (subject → degree → country → language → intake → …) | `components/abroad/ProgramFinder.tsx` | **partial** | `ProgramFinder` takes one country at a time and filters only by studyLanguage/ownership/city/scholarship checkbox — no degree-level, intake, nationality, or subject filter in the UI, and subject matching is substring-only. |
| Subject taxonomy + reviewed aliases | — | **missing** | No taxonomy file exists; `programs.ts:66-69` does a plain `.includes()` substring match on `subject + title`. |

## Programme catalogue + cards + detail (brief section 7)

| Brief feature | Existing code | Status | Note |
|---|---|---|---|
| Exact-programme search result cards with tuition/intake/deadline/IELTS/scholarship/ranking/freshness | `components/abroad/ProgramFinder.tsx`, `lib/abroad/programs.ts` | **partial, Korea-only in practice** | The card shape and dimension-based verdict system (`fits`/`check`/`no-data`/`no-profile`, no single score — matches the brief's "no fake percent" instruction already) exists and is reasonably well designed. But `programRows(countryCode)` (`programs.ts:105-112`) reads the global `PROGRAMS` registry, which has only the 2 Korea programmes — so for the other 28 countries this UI always renders empty. |
| Programme detail page (overview, eligibility, cost, funding, intake/deadlines, how to apply, ranking, sources) | `app/(app)/abroad/countries/[code]/universities/[uni]/page.tsx`, `components/abroad/uni/UniParts.tsx` | **partial** | Exists for the 17 university-layer countries' 74 profiles, but is display-only (no eligibility table, no linked-scholarship section, no apply-route section) and is a *university* profile page, not an *exact programme* detail page — the 19 nested programmes it contains are shown, not matched/filtered. |

## Recommendation / matching rules (brief section 8)

| Brief feature | Existing code | Status | Note |
|---|---|---|---|
| Deterministic hard filters → explainable ordering → LLM explanation | `lib/abroad/programs.ts` (`explainMatch`) | **partial, narrow** | The three-bucket idea (fits/check/no-data) already exists per-dimension, which is a good foundation — but it only ever runs against Korea's 2 programmes, has no nationality/prior-qualification/required-subject hard filters, and IELTS/academic-eligibility logic is shallow (overall-only, admission-text-only). |
| Country-level "Requirements appear to fit / Possible — check needed / Not a fit yet" buckets | `lib/engine/country-match.ts` (`matchCountries`) | **partial** | The route and 7-factor priority model exist, but only 3 of 7 factors (`affordability` as work-hours proxy, `career` as post-study-work-months, and one other) have real criteria; the rest always return "unknown". Real per-country metrics exist for only 4 countries. |
| No single admission-probability score | Confirmed already the case | **exists (as a constraint already honored)** | `programs.ts` has no ranking/score logic by design (header comment says so) — this existing constraint should be preserved, not relaxed, in any rebuild. |

## Scholarships / cost planner (brief section 9)

| Brief feature | Existing code | Status | Note |
|---|---|---|---|
| Free-tuition vs waived vs full-scholarship vs fully-funded distinction | `lib/content/*-sources.ts` / scholarship records (free text fields) | **missing as structured data** | Scholarship records exist but not as a typed enum distinguishing these cases; it's prose. |
| Three-money cost planner (proof-of-funds / payable fees / living estimate, kept separate) | `/abroad/cost` page, `lib/abroad/costs.ts` | **partial** | A cost breakdown page exists; whether it already keeps the three categories cleanly separate per the brief's rule needs a closer read in Phase 1 planning (not verified line-by-line in this pass — flag for follow-up, not a blocker). |

## My Applications (brief section 10)

| Brief feature | Existing code | Status | Note |
|---|---|---|---|
| Application record per student+programme+intake+route with status pipeline | `StudyAbroadProfile.universities` (shortlist + status, `lib/models/profile.ts:176`) | **partial** | A status field exists but it's attached to a saved-university record, not an exact programme+intake+route record, and there's no task/deadline/document-per-application linkage. |
| Document vault with security controls | `/abroad/documents` page, `StudyAbroadProfile.documents` (`profile.ts:147`) | **partial, checklist-only** | Status-per-document tracking exists; there is no file storage, encryption, or access-control layer — which matches the brief's own instruction not to build the vault before a security review. Treat current state as the safe stopping point until that review happens (see `DECISIONS_AND_BLOCKERS.md`). |

## Design system / brand continuity

| Brief requirement | Existing code | Status |
|---|---|---|
| Reuse existing tokens/fonts/mascot, no new colour system | `app/globals.css` (Tailwind v4 `@custom-variant dark`, token-based), `docs/DESIGN_SYSTEM.md`, `components/ds`, `components/ui` | **exists** — must be reused per `CLAUDE.md`'s own standing rule; this is not optional even without the brief repeating it. |

## Not evaluated in this pass (flagged, not blockers)

- Exact behaviour of `lib/abroad/costs.ts`'s three-money separation (brief
  section 9) — needs a dedicated read before Phase 7.
- Exact current reader-friendliness of Bangla text wrapping / line-length —
  no device-width test was run in this read-only pass; Phase 1's own mobile/
  desktop test step will cover this.
