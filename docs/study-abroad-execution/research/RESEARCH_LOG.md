# Phase 5 pilot programme research log

Date: 2026-12-16. Scope: Germany and Hungary only. France, Netherlands and Sweden were not started.

## How the research was done (and its limit)

- Direct page access from the research environment was **blocked**: `curl` to tum.de, rwth-aachen.de, daad.de, bme.hu and stipendiumhungaricum.hu all returned proxy 403 (host not on the network allowlist). The pages could therefore not be read in full.
- Facts were collected through `WebSearch`, which returns a summary of the official pages it found (restricted to official domains where possible). Every figure below is "reported from an official page by a search summary", not "read on the page".
- Consequence: **no record is marked `verified`**. 14 of the 18 programme records are `partly-verified`; 4 are `not-verified`. Before any value reaches a student it must be re-read on `officialSourceUrl` (ideally by a session whose network allows those hosts, or by a human).
- Firecrawl was not used (paid credits). Aggregators (Studyportals, mygermanuniversity, beyondthestates, topuniversities) were used only as cross-checks or leads and are never the sole source for a field; where only an aggregator gave a value the record says so.

## Output

| File | Content |
|---|---|
| `programmes-de.json` | 11 programme records, 7 repo universities (TUM x3, RWTH, Stuttgart x2, TU Berlin x2, KIT, LMU, Heidelberg) |
| `programmes-hu.json` | 7 programme records (BME, ELTE, Debrecen x2, Semmelweis, plus 2 out-of-registry Business Informatics candidates BGE and Széchenyi István University with `universityId: null`) + 1 Stipendium Hungaricum 2027/28 route |
| `SUBJECT_TAXONOMY_DRAFT.json` | 9 canonical subjects, aliases kept separate from `relatedButNotEquivalent`, all `draft` |

Status counts: DE = 11 records (9 partly-verified; 2 not-verified: TUM Information Systems M.Sc. and RWTH Simulation Sciences M.Sc., both because the evidence conflicts). HU = 7 programme records (5 partly-verified; 2 not-verified: BGE and Széchenyi, both aggregator-adjacent and out of registry) + 1 scholarship route (partly-verified).

## What the research found that matters for MINO

- **Many Germany programmes a Bangladeshi student would ask for first are German-taught** (TUM Informatics B.Sc. and Information Systems B.Sc., Stuttgart Mechatronics B.Sc. and M.Sc.). English-taught options exist mainly at master's level (TU Berlin, Heidelberg, KIT). A programme finder must expose language of instruction before anything else.
- **Conflicting values were kept, not resolved**: Debrecen Business Administration deadline (15 June vs 15 May 2027); Heidelberg semester contribution (about EUR 170 vs 189.80) and non-EU deadlines; RWTH IELTS (6.0 vs 7.0); TUM Information Systems M.Sc. eligibility; Semmelweis fee currency/year (EUR 2027 page vs USD 2026 PDF).
- **Fee changes**: TUM bachelor's fees reportedly rise from winter semester 2027/28 (2,300 or 3,400 EUR per semester).
- **No Bangladesh HSC-specific admission rule** (Studienkolleg / Feststellungsprüfung / Hungarian secondary-equivalence) could be confirmed per programme in this pass; those fields say so. The existing country-guide content already covers HSC at country level.
- **Business Informatics in Hungary**: two English-taught BSc candidates exist (BGE, Széchenyi István University) but neither university is in MINO's HU registry (`hu-registry.ts` has BME, Debrecen, ELTE, Semmelweis only), and their numbers are not-verified.
- **Stipendium Hungaricum 2027/28**: the official site states a 15 January 2027, 14:00 CET Tempus deadline. A Bangladesh sending-partner deadline and the coverage list could not be confirmed, so it must not be shown as "fully funded".

## Not covered / still unverified

- Direct reading of any official page (blocked network).
- Application fees, semester fees, durations and subscores for most DE records; IELTS subscores everywhere.
- Next-cycle (2027/28) deadlines for BME, ELTE, KIT, TUM Information Systems M.Sc., TU Berlin.
- Master's and PhD programmes in Hungary; DAAD / Hochschulkompass cross-check; uni-assist Bangladesh requirements.
- France, Netherlands, Sweden.

## Suggested next step

Re-run this list from a session or machine that can reach the official hosts (or have a human spot-read the `officialSourceUrl` of each record), promote what matches to `verified`, then import into the canonical programme model (Phase 4) with the status and `checkedAt` carried over.
