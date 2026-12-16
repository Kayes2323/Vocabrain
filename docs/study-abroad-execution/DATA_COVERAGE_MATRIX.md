# Data coverage matrix (real counts, this repo, this pass)

All counts below were re-verified against the live repo at
`claude/busy-meitner-m8oi8v` HEAD `007e650` in this audit (not copied blindly
from the uploaded pack's own prior audit, though they corroborate each other —
see `PHASE_0_AUDIT.md` for the cross-check method).

## Headline counts vs. the stale 2026-12-15 "final research report" numbers

| Metric | Old report claimed | Actually true now (this pass) | Verdict |
|---|---|---|---|
| Country guides | 29 | 29 guides, but **31 countries listed** in `lib/content/countries.ts` (CY, RO have no guide and fall back to the old hub view) | **Confirmed 29 guides, but the old report undercounted total listed destinations (31, not 29)** |
| Universities in global registry | 146 | 146 (`lib/content/*-registry.ts`, `kr-universities.ts`) — these are explicitly labelled "examples" in several files' own comments, not an exhaustive catalogue | **Confirmed** |
| Programmes in global `PROGRAMS` registry | 2 (both Korea bachelor's) | 2 — `lib/content/kr-programs.ts`, re-exported via `lib/content/universities.ts:41` | **Confirmed, unchanged** |
| Country-university layer | 74 profiles across 17 countries, 19 with nested programmes, 55 with `programs: []` | Confirmed — 17 `*-unis.ts` files exist (`at, ch, cz, de, dk, es, fr, hu, ie, kr, lt, lv, mt, my, nl, pl, si`); of those, `de-unis.ts` alone carries 6 nested programmes (the deepest), 13 countries carry exactly 1, and `lv`/`mt`/`si` carry 0 | **Confirmed** |
| Scholarship records | ~32 | 20-29 countries have at least one scholarship file with entries; roughly a third of countries (CZ, FI, FR, LT, LV, MT, NO, NZ, SI per the uploaded pack's own count) have empty arrays. Exact total entry count was not re-tallied record-by-record in this pass (file-level grep gives 39 files defining a `_SCHOLARSHIPS` export, which is a different metric from total records) | **Plausible, not independently re-tallied to the exact integer — treat "~32" as approximately right, not exact** |
| Deadlines (structured) | KR-only, 1 record | Confirmed — `lib/content/deadlines.ts` is `[...KR_DEADLINES]`, i.e. exactly 1 structured official deadline in the whole app | **Confirmed** |
| Visa guides (structured) | KR-only (D-2/D-4) | Confirmed — `lib/content/visa.ts`'s `VISA_GUIDES` only has Korea entries | **Confirmed** |
| Four disconnected content structures (guide Q&A / hub sections / registry / university-layer) | Claimed | Confirmed — each is a separate file/model with separate IDs, manually kept in sync (or not: DE registry has 2 universities but DE layer has 7; KR registry has 10 but layer has 5; LT registry has 4 but layer has 3) | **Confirmed, and the sync gaps are a real, live bug risk, not just an architectural concern** |
| `targetIntake` missing from profile model | Claimed missing | **False** — it exists (`lib/models/profile.ts:128`) and is set by `AbroadSetupFlow`. What's actually missing: it's absent from the 14 progressive profile questions and unused by any matcher | **Corrected: field exists, wiring doesn't** |

## Per-country snapshot (guide / registry / university-layer / structured programme data)

This table is reproduced from the uploaded pack's `_repo-audit.md`, whose
file-level counting method (grep on `mkUni(`/`uni(` factory calls, `englishOnly:`
as the required `ProgramProfile` field, etc.) was spot-checked against this
repo and found accurate on every structural claim tested (route list, 17-country
layer list, `PROGRAMS` = 2 Korea-only, 31 vs 29 countries). Per-country exact
scholarship/university integer counts were **not** independently re-tallied
row-by-row in this pass; treat this table as reliable for "which countries have
real programme data at all" (that's the decision-relevant question for pilot
selection) rather than as an audited-to-the-integer ledger.

| Country | Guide | Registry uni / scholarship | Layer uni profile / nested programme |
|---|---|---|---|
| Austria (AT) | checked 2026-12-14 (uploaded content, not yet applied to this repo — see below) | 5 / 2 | 5 / 1 |
| Australia (AU) | yes | 8 / 2 | — (no layer) |
| Canada (CA) | yes | 6 / 1 | — |
| Switzerland (CH) | yes | 4 / 1 | 4 / 1 |
| China (CN) | yes | 5 / 2 | — |
| Czech Republic (CZ) | yes | 4 / 0 | 4 / 1 |
| Germany (DE) | yes | 2 / 2 | **7 / 6 (deepest in the app)** |
| Denmark (DK) | yes | 5 / 1 | 5 / 1 |
| Spain (ES) | yes | 5 / 1 | 5 / 1 |
| Finland (FI) | yes | 6 / 0 | — |
| France (FR) | yes | 4 / 0 | 4 / 1 |
| United Kingdom (GB) | yes | 8 / 4 | — |
| Hungary (HU) | yes | 4 / 1 | 4 / 1 |
| Ireland (IE) | yes | 4 / 1 | 4 / 1 |
| Italy (IT) | yes | 5 / 2 | — |
| Japan (JP) | yes | 5 / 3 | — |
| South Korea (KR) | yes (different, older shape than the other 28) | 10 / 2 + **registry `PROGRAMS` 2 (only country with any)** | 5 / 1 |
| Lithuania (LT) | yes | 4 / 0 | 3 / 1 |
| Latvia (LV) | yes | 3 / 0 | 3 / 0 |
| Malta (MT) | yes | 2 / 0 | 2 / 0 |
| Malaysia (MY) | yes | 5 / 1 | 5 / 1 |
| Netherlands (NL) | yes | 5 / 1 | 5 / 1 |
| Norway (NO) | yes | 5 / 0 | — |
| New Zealand (NZ) | yes | 7 / 0 | — |
| Poland (PL) | yes | 5 / 1 | 5 / 1 |
| Sweden (SE) | yes | 5 / 2 | — |
| Slovenia (SI) | yes | 4 / 0 | 4 / 0 |
| Turkey (TR) | yes | 5 / 1 | — |
| United States (US) | yes | 6 / 1 | — |
| Cyprus (CY) | **no guide** — falls back to old `CountryHub` | — | — |
| Romania (RO) | **no guide** — falls back to old `CountryHub` | — | — |

## Content-refresh status (separate workstream, not this OS rebuild)

The `mino-study-abroad-29-desh-updated-2026-12-15.zip` content update (reviewed
in full earlier in this conversation: verified against official sources like
GOV.UK, DAAD, Home Affairs, with proper "unverified" honesty markers where a
fact couldn't be confirmed) touches only `lib/content/*.ts` files and has
**not yet been copied into this repo checkout**. It is independent of this OS
rebuild and awaiting the founder's separate go-ahead to copy + build + commit
(see `DECISIONS_AND_BLOCKERS.md`).

## Biggest data gap for Phase 1+ planning

If the founder's pilot-country choice (Germany + Hungary, per the brief's own
suggestion) goes ahead, Germany is the best-resourced country in the repo
today (7 university-layer profiles, 6 with nested programmes) and Hungary is
mid-pack (4/1) — both are viable starting points for Phase 5's "pilot
programme search," but **neither has more than 1-6 real programme records**,
so a visible, credible Programme Finder pilot will need genuine new
programme-level research (official programme pages, not just university
pages) before Phase 5 can ship something a real student would trust, not just
a reading-UX reskin of what exists today.
