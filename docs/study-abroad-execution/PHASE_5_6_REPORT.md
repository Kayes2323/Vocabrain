# Phase 5 + 6 report: programme finder and explainable eligibility

## What was built
- `lib/abroad/eligibility/`: deterministic engine. Per requirement: `meets | does-not-meet | needs-verification | information-missing`. Overall bucket: `fit | possible | not-yet`. No score, percentage or probability. Nothing is converted (currency, grade scale, tuition period). Prose rules are never interpreted. A planned IELTS is not a result; a test older than 24 months needs checking. Unknown, conflicted, `needs-review` or `not-verified` source values never produce `meets` or `does-not-meet`.
- `lib/abroad/finder/`: `parse.ts` (Bangla/English query to editable chips, no LLM; ambiguity becomes a question; ranking, "cheap" and "fully funded" are explained as unsupported, never dropped silently), `filters.ts` (tri-state filters; results grouped into matches by bucket, related subjects, and "cannot be checked yet"; no ranking), `present.ts` (what may be shown as a figure).
- UI: `/abroad/programmes` (search, chips, filter panel, coverage banner computed from the live catalog, three honest groups, programme cards with status labels, Save and Compare), `/abroad/programmes/[id]` (overview, requirement matrix, cost, funding, intakes and deadlines, how to apply, sources), `/abroad/programmes/compare?ids=` (max 3). Link from `/abroad/universities`; HubBar `home` includes `programmes`.
- Save uses the existing `addUniversity` with `programId`, so it never duplicates and never changes existing entries.
- i18n: `sa.finder.*` in English and Bangla (আপনি). Every reason, verify and Plan B code the engine can emit has copy in both (checked by `test:finder`).

## Honest state of the data
- The catalog (39 programmes, 14 countries) holds no structured qualification, nationality or grade rules, so **no programme can reach "fit" today**. The UI says so and lists what the student can answer to check more. Most records are research drafts that no official source has confirmed (see `PHASE_4_REPORT.md`, `research/RESEARCH_LOG.md`).
- Budget is a soft note unless the student turns on "treat my tuition budget as a hard limit".
- Subject taxonomy is a draft with 9 subjects; the filter panel says that a subject missing from the list does not mean "no programme".

## Checks run
- `tsc --noEmit`: only the known `sharp` error. `pnpm build`: passes.
- `test:eligibility` 16, `test:finder` 15, `test:catalog` 16, `test:passport` 16, `test:study-abroad` 228, `test:abroad` 5, `test:kr` 13: all pass.
- `test:e2e:finder` 34/34 at 390px, desktop and Bangla: no sideways scroll, tap targets, status labels on cards, coverage banner, clarification question, unsupported-term notes, empty state, save, compare, detail matrix, unknown id, no promise wording, no raw i18n keys. Screenshots were read for the results and detail pages.

## Not checked / not done
- No real students used it (Phase 2 test plan still pending).
- The 3-of-7 country-match criteria and other earlier e2e failures on main were not touched. `pnpm test:rules` not run (no rules change).
- No programme data was verified against an official source (sandbox cannot reach those hosts).
- Scholarships, cost planner and applications phases not started. "Apply" shows only for a verified application route; none exist yet, so every programme says "Check the official admissions page".
- Compare selection lives in the browser tab only (sessionStorage).
