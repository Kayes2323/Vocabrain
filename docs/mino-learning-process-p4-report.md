# P4 report: Speaking

Branch `claude/mino-p4-speaking`, built on P3 (`a6be512`).

## What was already right (checked, unchanged)
Speaking feedback is built from the transcript, with timing. Pronunciation is always "not assessed" because it cannot be judged from text. Fewer words than the minimum gives no band. Quotes must be copied from the transcript. Skipping with nothing said is labelled honestly ("Skip this question (no answer yet)"). Practice (tap-through) and Examiner (voice, like the real test) modes already exist.

## Added
1. **Structured feedback in the mock Writing and Speaking result screen**: for each criterion, evidence (the learner's own words), strength, weakness, why it matters and one next step, in English or Bangla labels. This reuses the fields added in P1, so Speaking now matches Writing.
2. **Error type in Bangla** on each mistake, from the shared taxonomy, when Mino named one.
3. **Say it again (Speaking)**: for each "better sentence" the learner first says or types their own better version, then compares with Mino's. Nothing is scored, and the improved sentence stays hidden until they try.
4. **Recording storage: design and cost estimate only** (`docs/speaking-recording-storage-design.md`). Keeping recordings needs a billing plan, so it was not built.

## Checked
e2e `p4-speaking` 6/6 (Mino stubbed): detail fields, evidence is the learner's own words, Pronunciation not assessed, error type, improved sentence hidden until the learner tries, side by side and unscored. Regression: see PR (`p0-mock-resume`, `speaking`).

## Not checked or not done
- Real microphone and real speech-to-text cannot run in headless Chromium; the typed path was tested. Examiner voice mode was not changed.
- Quality of real Speaking feedback (needs a model key).
- Speaking revision items (feeding `S-` error codes into the revision engine) is not wired: mock Speaking feedback does not yet flow into the P3 revision list. It is the next slice.
- Pronunciation scoring needs audio sent to a model or vendor: a separate, paid and disclosed feature, not started.
