# Phase 4 — Canonical institution / programme data model

Date: 2026-12-16. Scope: data model + read adapters + validation. No finder UI, no route or
existing-data change.

## What was built

| File | Purpose |
|---|---|
| `lib/abroad/catalog/types.ts` | The record graph: `CatalogInstitution`, `CatalogProgramme`, `CatalogIntake`, `Requirement`, `Cost`, `ScholarshipLink`, `CatalogScholarshipRoute`, `ApplicationRouteValue`, `CatalogSource`, `Fact<T>` |
| `lib/abroad/catalog/fact.ts` | `known` / `unknown` / `conflicting`, `usableValue`, `weakest`, legacy status mapping |
| `lib/abroad/catalog/taxonomy.ts` | Draft subject taxonomy: exact label/alias match only, related subjects never match |
| `lib/abroad/catalog/adapters.ts` | Read adapters: registry `PROGRAMS`, university-layer programmes, research drafts |
| `lib/abroad/catalog/catalog.ts` | `buildCatalog()`, `programmesIn()`, live `coverageByCountry()` |
| `lib/abroad/catalog/validate.ts` | `validateCatalog()` (errors + warnings, stale report), `validateTaxonomy()` |
| `lib/content/catalog/*.json` | App copies of the research programme JSON and the draft taxonomy |
| `scripts/test-catalog.ts` | `pnpm test:catalog` (16 tests) |

## Data model in one page

- **Fact<T>** = `{ value | null, reason?, status, source, conflict?, alternatives?, note? }`.
  A null value must carry a `reason` (or a `conflict`). A value must carry a source. A `verified`
  fact must carry a source URL. A conflicted fact never exposes a value: the researched value is
  kept in `alternatives` and the disagreement text in `conflict`, unresolved.
- **usableValue(fact)** is the only way a consumer should read a fact as "reliable": value present,
  no conflict, status `verified` or `partly-verified`. `not-verified`, `needs-review`, null and
  conflicted all return `undefined`. Unknown never becomes a positive.
- **CatalogSource** = url, organization, sourceType, checkedAt, academicYearOrIntake, scope
  (nationality / degree / campus), status.
- **CatalogProgramme** = exact published title, level (`levelAsStated` keeps odd values such as
  `one-tier-master`, level becomes `other`), `subjectId` (draft taxonomy, null unless an exact
  reviewed match), campus, languages (ISO codes), duration (months + original text), tuition
  (amount, optional max, currency, period, academic year, who it applies to), application fee, other
  fees, **intakes** (application, scholarship and document deadlines are three separate facts),
  **requirements** (typed: language-test with overall + subscores, academic, min-grade, nationality,
  subject, other-test, other-language), application route (direct / uni-assist / VPD / national
  portal / scholarship nomination / other), scholarship links, official source, sources, record
  status, checkedAt, provenance (`registry` | `university-layer` | `research-draft`).
- **CatalogInstitution** = registry record merged with its university-layer profile when present.
  Institutions not in MINO's registry stay `institutionId: null` with the name kept.
- Money is never converted; there is no ranking or score field anywhere in the catalog.

## Adapter rules (what is and is not carried over)

- **Registry (KR)**: sourced values keep their own source and status; subject stays unmapped unless
  it exactly equals a taxonomy label/alias.
- **University layer (17 countries)**: tuition keeps its structured amount only when the layer has
  one; deadline / requirements / English stay text-only (no score is invented from text). Language
  is claimed (`en`) only where the layer says English-only. Record status = weakest of the four
  facts the layer itself rates (tuition, deadline, requirements, English).
- **Research drafts (DE, HU)**: record status copied exactly (none `verified`). A language that the
  research itself marked "inferred" is kept but `not-verified`. Conflicts (Debrecen BA deadline,
  RWTH IELTS, Semmelweis fee currency/year, Heidelberg semester contribution, Debrecen CS tuition)
  are kept verbatim and never usable. Conflict detection is a text scan
  (`conflict|disagree|do not mix currenc`) over the researched tuition/fee/deadline notes.
- Old files, routes and components are untouched; the adapters only read.

## Live coverage matrix (output of `pnpm test:catalog`, 2026-12-16)

Programmes in the catalog today: computed live by the test, never hard-coded. `usable` columns = facts present, unconflicted, verified/partly-verified.

| Country | Institutions | Programmes | registry / layer / research | verified / partly / review / not | usable tuition / language / deadline / requirement | with conflict |
|---|---|---|---|---|---|---|
| AT | 5 | 1 | 0/1/0 | 1/0/0/0 | 1/1/1/1 | 0 |
| CH | 4 | 1 | 0/1/0 | 1/0/0/0 | 1/1/1/1 | 0 |
| CZ | 4 | 1 | 0/1/0 | 1/0/0/0 | 1/1/1/1 | 0 |
| DE | 7 | 17 | 0/6/11 | 2/11/0/4 | 5/9/12/10 | 2 |
| DK | 5 | 1 | 0/1/0 | 0/1/0/0 | 1/1/1/1 | 0 |
| ES | 5 | 1 | 0/1/0 | 1/0/0/0 | 1/1/1/1 | 0 |
| FR | 4 | 1 | 0/1/0 | 0/0/0/1 | 1/1/0/1 | 0 |
| HU | 4 | 8 | 0/1/7 | 1/5/0/2 | 4/5/3/6 | 3 |
| IE | 4 | 1 | 0/1/0 | 0/0/0/1 | 1/1/0/1 | 0 |
| KR | 10 | 3 | 2/1/0 | 2/0/1/0 | 1/3/1/3 | 0 |
| LT | 4 | 1 | 0/1/0 | 0/1/0/0 | 1/1/1/1 | 0 |
| MY | 5 | 1 | 0/1/0 | 0/0/0/1 | 1/1/0/1 | 0 |
| NL | 5 | 1 | 0/1/0 | 0/0/0/1 | 0/1/1/1 | 0 |
| PL | 5 | 1 | 0/1/0 | 0/0/0/1 | 1/1/0/1 | 0 |

Total: 39 programmes across 14 countries (151 institutions, 1 scholarship route). Countries with a
university layer but zero programmes (LV, MT, SI) and the 12 guide countries with no layer have no catalog programmes: they must not be shown
as searchable. Stale (>180 days): 0 today; the test proves staleness is reported when the clock moves.

## Validation (what `pnpm test:catalog` enforces)

Errors: null without reason; value without source; `verified` without a source URL; conflicted fact
that exposes a value or is `verified`; programme without title/level/country/institution/source/
status/checkedAt; unknown institution id or subject id; duplicate ids; scholarship coverage stated
without being verified; taxonomy marked reviewed inside a draft. Warnings (reported, not failing):
programme without intake data, institution not in registry, stale `checkedAt`, same
institution/level/title seen twice. Currently: 2 programmes without intake data (KR registry), 2
institutions not in registry (BGE, Széchenyi).

## Tests run

| Check | Result |
|---|---|
| `pnpm test:catalog` (new) | 16 passed |
| `pnpm test:study-abroad` | 228 passed |
| `pnpm test:kr` | 13 passed |
| `pnpm test:abroad` | 5 passed |
| `pnpm test:passport` | 16 passed |
| `tsc --noEmit` | clean except the known `sharp` error |
| `pnpm build` | clean |

## Gaps and honest limits

- Research programme data is still `partly-verified` / `not-verified`: the research environment could
  not read official pages. Nothing was promoted. Each `officialSourceUrl` needs a re-read before a
  student sees a figure as fact.
- Only DE and HU have research programmes; layer programmes cover 14 countries with 1 to 6 each.
  There is no programme-level data at all for the other countries.
- Layer and registry data have no programme-level campus, application fee, other fees, scholarship
  deadline or document deadline: those facts are explicit `unknown`.
- IELTS subscores are `null` everywhere (not published or not retrieved). No Bangladesh HSC rule is
  confirmed per programme.
- Taxonomy is a draft and maps few legacy titles; `subjectId` is null for most legacy programmes
  rather than guessed.
- Intake windows are text; only the KR registry has ISO dates (and none of its programmes use them
  today), so `open/closed` cannot be computed yet.
- Document lists on layer programmes are not yet carried into the catalog (Phase 7/8).
- Nothing reads the catalog yet: the finder, matcher and eligibility engine (Phases 5-6) are next.
