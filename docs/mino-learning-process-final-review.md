# Mino learning process: final completion review (P0 to P5)

Date: 2026-12-15. Production: `main` after PR #46 plus this P5 PR. Every claim below is either checked (with the check named) or listed under "Not done / not checked". Nothing here is a claim that the app is secure or complete.

## Delivered
| Phase | PR | What |
| --- | --- | --- |
| P0 | #42 | Evaluator law (no score without evidence, AI failure never shown as success, empty/short never scores), honest progress, board allowance, mock list split, phone tables, full test matrix and visual checks |
| P1 | #43 | Writing: evidence per criterion, self-correct before the improved version, improved text in three layers with guards, own-words rewrite, submission history, recurring-mistake checklist, draft autosave, shared Bangla error taxonomy |
| P2 | #44 | Listening and Reading: answer to evidence and back, transcript read-along and dictation, approximate play-from-line, word lookup and save in the review passage, Bangla error type only when proven |
| P3 | #45 | Revision engine (1/3/7/14/30 days), mastery after two independent successes on different days, Revise today page, four separate measures |
| P4 | #46 | Speaking: structured feedback with evidence, say-it-again, recording storage design only |
| P5 | this PR | Assessed mock attempts feed revision once; docs and CLAUDE.md brought in line with the code; this review |

## Evaluator law, checked
| Rule | Status | Evidence |
| --- | --- | --- |
| Empty or whitespace never scores or uses an attempt | Done | `p0-evaluator-matrix` 50/50, `p0-lesson-matrix` 24/24, `test-evaluator-law` |
| Below-minimum writing needs explicit confirmation naming the word count | Done | `p0-evaluator-matrix` (short-warning) |
| AI failure is "Not assessed", never a pass; retry offered; nothing recorded until the learner continues | Done | `p0-lesson-matrix`, `p0-evaluator-matrix` |
| No overall band unless all required parts are valid | Done for Writing exams (`examOverall`); Speaking band needs enough speech | `test-evaluator-law`, assessment code |
| Practice and Mock are separate | Done: mock list split (`fullmock-practice`), Mock clock restored on reload (`p0-mock-resume` 10/10) | |
| Mastery only after two consecutive independent successes | Done in the revision engine | `test-revision` 18 checks |
| Four separate progress measures, never blended | Done as data and a small block; the full dashboard waits for approval | `test-revision`, `p3-revision` 12/12 |
| Feedback tied to the learner's own words (evidence kept only if it appears in the text) | Done for Writing and Speaking assessment | `test-assess` |
| Bangla for explanations, IELTS terms in English, "আপনি" | Done for the shared taxonomy and new panels; per-question explanation text is English only | see Not done |

## Per skill
- **Writing:** complete loop (attempt, evidence, understand, self-correct, transfer by own rewrite, remember through revision). Lessons content audit not done (see below).
- **Reading and Listening:** evidence linking works for all original mocks (880/880 Listening quotes, 862/864 Reading quotes located exactly, `test-evidence`). Marking unchanged. Revision exercises exist for Writing and for assessed Writing and Speaking mocks, not for Reading and Listening questions.
- **Speaking:** transcript-grounded feedback, Pronunciation honestly not assessed, rehearsal step. No stored audio.

## Regression state (this session)
- Unit: all `scripts/test-*.ts` pass except five that also fail on `main` before this work: `test-study-plan`, `test-task1-complete-writing`, `test-pwa-install`, `test-vocab-foundation`, `test-mino-rig-assets`.
- `pnpm test:mino`, `pnpm test:rules` (35 rules cases) and `pnpm build` pass.
- E2E added or kept green: `p0-evaluator-matrix`, `p0-lesson-matrix`, `p0-visual`, `p0-mock-resume`, `qa-fixes`, `p1-improve`, `p1-drafts`, `p2-evidence`, `p3-revision`, `p4-speaking`, `reading`, `speaking`, `fullmock-practice`.
- E2E failing before this work and still failing: `listening` (1 of 34, last check, Foundation challenge persistence), `home`, `abroad` (`hub-sections`), `writing-studio-navigation`, `writing-studio-lesson4`.

## Hard stops respected
No Stripe code, config or env changes. No live key or payment. No production data writes or migrations. No new paid service, plan, bucket or recurring cost (Speaking recording storage is design only). No secrets read or printed. No Cambridge or JumpInto text added; Cambridge 19 to 21 and the earlier Task 2 questions were not deleted or extended and the licence gate still works. Schema changes are additive and optional.

## Not done or not checked
1. **Real model quality.** No `GEMINI_API_KEY` in this environment: all Bangla feedback, improved text and Speaking feedback were tested with stubs and rule checks, never with real model output. Three real evaluations in Bangla are needed before trusting the wording.
2. **Dashboard redesign** awaits your approval of the description in `docs/mino-learning-process-p3-report.md`.
3. **Lesson content completeness audit** for Writing Task 1 and Task 2 (missing lessons, source labels) was not done; it needs your review of original content.
4. **Per-question Bangla explanations** (about 1,700 questions) are not authored.
5. **Line-start times** for recordings are estimates, not checked by ear; exact times need a paid alignment service.
6. **Reading and Listening revision exercises** (re-answer a missed question) are not built.
7. **Mic, speech-to-text, dictation playback and Examiner voice mode** cannot run in headless Chromium and were not tested.
8. **Cost** per student is still unmeasured. New calls added: one improve call per graded Writing answer (4 per minute, 40 per day per instance) and a higher board-check allowance (20 per minute, 400 per day). Rate limits are per server instance.
9. **Production health after deploy** was checked through Vercel deployment state (READY) only, not by browsing the live site (the sandbox cannot reach it).
10. Existing launch blockers outside this work are listed in `CLAUDE.md`.

## Decisions needed from the owner
1. Approve or change the dashboard design (P3 report).
2. Cambridge 19 to 21 and Task 2 question licence evidence, or remove them.
3. A real contact address for `/privacy` and `/terms` (placeholder is `privacy@vocabrain.app`).
4. Speaking recordings: option A (device only, free), option B (Firebase Storage, needs a billing plan) or none.
5. Stripe live: still frozen; end-to-end payment test not done.
6. Who samples three real Bangla evaluations, and with which key.
