# Phase 7 report: scholarship intelligence and the three-money cost planner

## What was built
**Funding library** (`lib/abroad/funding/`): turns the 32 reviewed scholarship records (20 countries) into typed funding records.
- Five coverage components per scholarship (tuition, stipend, accommodation, travel, insurance), each `covered / fixed-amount / varies / not-covered / disputed / not-stated`, transcribed from the registry's own coverage text (`coverage.ts`).
- Coverage class. "Fully funded (confirmed)" only when all five parts are named as covered; today that is one record (Türkiye Scholarships). Tuition-free is deliberately not a scholarship class: it describes a university or country, and the UI says so.
- Bangladesh evidence per record (`nationality.ts`): named, region group, open wording, list not checked, not stated, excluded. Spain AECID and Poland Banach are marked "Bangladesh not included". Unverified is never shown as a match.
- Fit assessment (`assess.ts`): rows for nationality, degree level, subject, timing and "other rules". The outcome is never "eligible": at best "basics look met, read the full rules". The "other rules" row (grades, experience, age, documents) always says to check the official page.
- Search (`search.ts`): country, level, subject, coverage class, Bangladesh-confirmed, timing, must-cover components.

**Cost planner** (`lib/abroad/cost-planner/`): three kinds of money kept apart.
- A. Money to show (proof of funds), never added to spending, compared separately with the student's stated total.
- B. Fees you must pay (tuition, visa, application), from official pages. Several university examples (e.g. Baden-Württemberg vs Stuttgart tuition) are listed but not added together.
- C. Living cost estimate (low / typical / high), the single all-in estimate only, so rent and insurance are not counted twice.
- The student's own budget is compared against the result, never mixed into it.
- Exchange rates exist only when the student types one (exact from-to pair, with a date). No inverse, no cross rates. Lines without a rate are left out and listed.
- Scholarship offsets only from components the source confirms and only with a stated amount. Everything else goes to a "not subtracted, and why" list. Stacking scholarships is not applied. Part-time income is never used.
- Result: `within-budget`, `potentially-affordable-with-funding`, `above-budget`, `not-enough-information`. Missing tuition or living costs, unconverted lines, or no budget can never produce "within budget". No probability, no percentage.

**UI**
- `/abroad/scholarships`: coverage chips per record, nationality chip, five component chips, caveats, a "how you match" fold-out, filters (coverage, Bangladesh-confirmed, timing) and the tuition-free explainer. Existing behaviour and test ids kept.
- `/abroad/cost`: new "Three kinds of money" section under the older view: figures with source, check date and status, editable assumptions (living level, years, base currency, no-tuition toggle, scholarship to test, other funding, exchange rates), result, reasons.
- Copy in English and Bangla (`sa.fund.*`, আপনি tone).

**Bug fixed on the way.** `scholarshipStatus` returned "open" for prose deadlines (for example "closed as of ..."), because comparing with an invalid date gave NaN. It now reads only exact `YYYY-MM-DD` dates (`lib/abroad/status.ts`).

## Checks run
- `pnpm test:funding` 14/14 (new), `test:catalog` 16, `test:passport` 16, `test:study-abroad` 228, `test:abroad` 5, `test:kr` 13: pass.
- `tsc --noEmit`: only the known `sharp` error. `pnpm build`: clean.
- `pnpm test:e2e:funding` 35/35 at 390px and 1280px, English and Bangla (new). Screenshots reviewed; one raw translation key found and fixed.
- Existing `e2e abroad`: 89/90, stops at the known CZ `hub-sections` timeout (pre-existing). Its scholarship and cost checks after that point were not run; the regression cases for them were copied into `funding.e2e.ts` (CA empty state, KR wording, cost test ids).

## Not done / honest gaps
- Coverage and Bangladesh evidence are transcribed from the registry text, not re-read on the official pages (sandbox blocks most official sites). Each record keeps its own status and date.
- No scholarship record has a subject list, so the subject filter does nothing yet.
- The planner reads costs from the country guide per degree. Those lines have no per-figure check date (shown as "check date not recorded"). Only one structured living estimate per guide is used.
- Programme-specific tuition enters the planner only when a `programme` is passed; the cost page does not yet let the student pick a programme (hook is ready for Phase 8).
- The older cost view above the new section still reads the sparse `country.costs`, so it can say "Not verified yet" where the new section shows guide figures. Unifying them is a follow-up.
- Exchange-rate lookup from a dated official source is not built; only user-typed rates.
- The `/abroad/deadlines` page may share the prose-date bug fixed in `scholarshipStatus`; not checked.
