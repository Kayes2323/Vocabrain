# P1 report: Writing (practice and feedback loop)

Branch `claude/mino-p1-writing`, built on P0 (`0625366`).

## What a learner gets now
1. **Feedback with evidence.** Each criterion shows the learner's own words as evidence, a strength, a weakness, why it matters and one next step. Evidence that is not in the learner's text is dropped. The mistake list names the error type in Bangla.
2. **Self-correct first.** Flagged sentences are shown without the model's fix. The learner edits at least one, or chooses "I am stuck". Only then does Mino show the improved version.
3. **Improved version in three layers.** Original, improved text (their own ideas, no new figures, length 0.6 to 1.5 times), and a list of changes each with a Bangla reason and error type. Then the learner writes the sentence again in their own words (a copy of the improved sentence is rejected).
4. **My submissions.** Every handed-in answer is kept (latest 20) with band or "Not assessed", error chips, corrections, improved text and own rewrite. Recurring mistakes (3 or more separate answers) are listed with Bangla explanations.
5. **Watch-for checklist** before the final lesson task, only when a mistake has recurred in three separate answers.
6. **Draft autosave** on this device for lessons (Practice) and exams (Mock); removed when the answer is handed in. A restored Mock draft starts a fresh clock.

## Rules kept
No band without evidence; AI failure is "Not assessed"; improve failures keep the learner's corrections and offer retry; guests are never graded.

## Checked
Unit: all `scripts/test-*.ts` except five that also fail on the P0 base (list in the bug log O-001, O-002, O-003, O-012). `test:mino`, `test:rules`, `pnpm build` pass. E2E: `p1-improve` 14/14, `p1-drafts` 2/2, and the P0 specs rerun (see below).

## Not checked or not done
- Quality of real Bangla feedback and real improved text: no model key here, all browser tests use stubs.
- Lesson content completeness audit (O-013) and inline highlighting (O-014).
- Cost: the improve route adds one model call per graded answer, limit 4/min and 40/day per instance; per-student cost remains unmeasured.
