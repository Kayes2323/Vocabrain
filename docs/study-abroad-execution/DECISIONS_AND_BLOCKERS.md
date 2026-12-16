# Decisions and blockers before/during Phase 1+

Per the brief's own rule (section 14): stop and ask the founder only for
destructive migration/data deletion, pricing/legal/brand choices, sensitive
document handling, paid services/credentials, official partnerships, or
deployment — not for ordinary implementation steps. The items below are
split into those that genuinely need Kayes's input before it's safe to
proceed, and ordinary technical notes that do not.

## ⭐ Needs the founder's decision (carried over from the uploaded research
pack's `OPEN_RISKS_AND_DECISIONS.md`, re-confirmed as still open)

1. **Pilot countries for Phase 5 (real programme search).** The brief
   suggests Germany + Hungary + one of France/Netherlands/Sweden. Germany is
   the best-resourced country in the current data (7 university-layer
   profiles, 6 with programmes); Korea has the only *registry-level*
   programme data but is architecturally a special case throughout the
   codebase. Needs Kayes's call: Germany+Hungary first (brief's own
   suggestion) or lead with Korea since it already has the deepest data and
   his own direct familiarity?
2. **Sequencing: apply the 29-country content-text update first, or build the
   reading-UX prototype first?** These are genuinely separate, low-risk-to-
   interleave workstreams (content text vs. presentation component), but
   Kayes should say which he wants landed first since both touch the same
   country-guide pages.
3. **Cyprus (CY) and Romania (RO):** write real guides for them, or remove
   them from the destination list until they can be researched properly?
   Right now they silently fall back to an old hub view, which is an
   inconsistent (if harmless) experience.
4. **Address/tone convention app-wide:** তুমি (tumi, informal) vs আপনি (apni,
   formal) — the brief's own brainstorm doc raises this and it should be
   decided once and applied consistently, not per-screen.
5. **Document Vault:** the brief is explicit that this must not be built
   before an independent privacy/security design review (encryption at rest/
   in transit, access control, retention/deletion/export, consent, audit
   logs). Current state (a document-status checklist with no actual file
   storage) is the correct, safe stopping point. Needs Kayes's decision: run
   that security review now (who does it?), or keep the feature at
   checklist-only indefinitely?
6. **Ranking data (QS/THE) commercial-use licensing.** Importing ranking
   tables for commercial display likely needs a licence. Needs Kayes's
   decision: pursue a licence, or ship without rank numbers (show only a
   link to the official ranking source)?
7. **Human counsellor / escalation feature:** never build it, or build it
   later with an explicit conflict-of-interest policy (since Mino's stated
   goal is reducing agency/counsellor dependency)? Needs a founder call
   before Phase 9 even gets scoped.
8. **Real student usability testing (Phase 2):** can Kayes source 5-8 real
   Bangladeshi students (HSC/diploma/graduate, IELTS 5.5-6.0, scholarship-
   dependent) for the reading-UX test? If not available in a reasonable
   timeframe, Phase 2 will be marked pending with a prepared test script
   rather than faked — per the brief's own explicit instruction not to
   invent test results.

## New blockers/observations found in this pass (not in the founder's decision
list, but worth flagging before Phase 1 starts touching the same files)

9. **Branch is behind `origin/main`** (this branch's last merge was PR #41;
   `origin/main` has since merged PR #42, an unrelated learning-process
   feature). Low risk to this work (different code paths), but should be
   fetched/merged before this branch is eventually opened as a PR, to avoid
   an avoidable merge conflict. This is an ordinary technical step, not a
   founder decision — noting it here only so Phase 1 doesn't get surprised by
   it later.
10. **Four-model data duplication is a live bug risk, not just an
    architectural inconvenience.** Concrete example: Germany's global
    registry has 2 universities, but the university-layer has 7 (TUM, LMU,
    Heidelberg, KIT, TU Berlin exist in the layer but not the registry, so
    they're invisible to the Programme Finder and search). This should be
    treated as a data-integrity issue to fix in Phase 4 (canonical model),
    not purely a "nice to unify eventually" item.
11. **`XX_READ` / `lastVerified` is a single shared constant per country**,
    not a per-fact timestamp — changing the constant makes every fact in
    that country look "freshly verified" even if only one fact was actually
    re-checked. This undermines the brief's own "source freshness" trust
    requirement (section 5) and should be fixed before the "Sources &
    changes" chapter (section 5, chapter 10) is built, or that chapter will
    display a false sense of freshness.
12. **`pnpm lint` does not currently run** (no ESLint config exists in this
    repo — a pre-existing condition noted in `CLAUDE.md`, not something this
    audit changed). Phase 1 code should still be written to a high manual
    standard since the automated check isn't available as a safety net;
    `tsc --noEmit` and the existing test suites remain the real gates.
13. **Dead route patterns in `HubBar.tsx`** (`/abroad/roadmap`,
    `/abroad/match`, `/abroad/applications`, `/abroad/pre-departure` appear in
    its match-regex but don't exist as routes) — harmless today, but
    confusing; worth a one-line cleanup whenever `HubBar` is next touched
    (not urgent enough to justify a standalone change right now).

## Explicitly NOT blockers (ordinary implementation steps, proceed without
asking)

- Choosing which existing design tokens/components to reuse for the typed
  content-block renderer.
- Deciding internal naming for new TypeScript types/interfaces for the
  canonical programme/university model (Phase 4) — as long as migration keeps
  old read adapters working per the brief's own instruction.
- Writing the Phase 1 one-country (Germany) reading-UX prototype itself.
- Normal test-writing, screenshot review, and WORKLOG/NEXT_STEP maintenance.
