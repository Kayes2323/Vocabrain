# Mino learning process: bug log

Running log for the P0 to P5 programme (branch `claude/mino-learning-process-p0-p5`). One row per defect: where it was, what was
expected, what happened, how it was proved, and its state. Severity: **S1** wrong or misleading result or learner stuck, **S2**
confusing or unreliable, **S3** polish.

## Fixed in P0 (each has a test that fails without the fix)

| ID | Phase | Surface | Steps | Expected | Actual (before) | Sev | Proof |
| --- | --- | --- | --- | --- | --- | --- | --- |
| B-001 | P0 | Writing exam | Open the exam, press Submit with nothing written | Refused; no band; no attempt | Scored Band 4.5 (fixed earlier in #36) | S1 | `p0-evaluator-matrix` empty and whitespace cells, signed in and guest, Task 1 and 2 |
| B-002 | P0 | Lessons and exams | Mino unavailable or signed out | No band, a plain reason, answer kept | A "local indicative band" number was shown as if it were a score | S1 | `test-evaluator-law` (local never has a band); matrix cells |
| B-003 | P0 | Lesson final writing | Mino unavailable | Offer to ask again for the same answer; record nothing until decided | Lesson was recorded as completed and graded; no way to ask again | S1 | `p0-lesson-matrix` (retry re-sends the same text; recorded once, graded) |
| B-004 | P0 | Full Writing exam | One task written, the other empty | No overall band | Overall = the single task's band | S1 | `test-evaluator-law` (`examOverall`) |
| B-005 | P0 | Chart board | Mino cannot check (outage, signed-out guest) | Learner can move on, task stays unchecked | Continue stayed disabled forever: a guest could never finish any lesson with a board | S1 | `p0-lesson-matrix` guest cell; 53 skipped board tasks in that run |
| B-006 | P0 | `/api/mino/chart-answer` | Check many board answers quickly | Own allowance | Shared the chat allowance (8 a minute, 150 a day), so a few lessons used it all up and the next check or essay failed as "unavailable" | S1 | `test-evaluator-law` (own limit 20/min, 400/day; chat and essay allowance untouched) |
| B-007 | P0 | Full-mock Writing runner | Nothing written, open Submit | Submit off, plain message | Submit enabled; started an empty attempt | S1 | Code path; `writing-nothing-written` message (e2e not yet added, see O-010) |
| B-008 | P0 | Full Mock list | Open the list | Only tests that can end in a combined result | `vb-mock-8` (Listening only) and `vb-practice-1` (no Listening) were listed as full mocks | S2 | `test-mock-integrity`; list page splits "Practice only" |
| B-009 | P0 | Tables on a phone | Tables lesson at 390 px | Readable without sideways scroll | Table forced 480 px, scrolled inside its box | S2 | `p0-visual`: cards on phone, no clipped cells or sideways page scroll |
| B-010 | P0 | Assessment prompts | Any writing/speaking assessment | Feedback tied to the learner's own words | No swap-test rule; Bangla numbers could be shortened | S2 | `FEEDBACK_QUALITY_RULES` in every prompt, `test-evaluator-law` |

## Verified present and already fixed (no change needed in P0)

| ID | Item | Proof |
| --- | --- | --- |
| V-001 | Pie percentage labels not clipped (desktop and phone, 12 labels) | `p0-visual` DOM measurement and screenshot |
| V-002 | Bar chart legend names the series | `p0-visual` (legend items, not clipped) |
| V-003 | Tables multi-table lesson shows all three tables | Fixed in #37; screenshot of the final step on a phone |
| V-004 | Answer box after Check: wrong or partial answers can be edited and checked again | `p0-visual` board check |
| V-005 | Full-mock Writing clock survives a reload, no extra time on resume | `p0-mock-resume` (clock before and after, resume label) |
| V-006 | A submitted attempt is final; a new attempt is a new record | `p0-mock-resume` (two attempts, first stays submitted) |
| V-007 | Progress reads back after reload, signed in (Firestore) and guest (local) | `p0-evaluator-matrix`, `p0-lesson-matrix` |

## Open

| ID | Sev | Item | Note |
| --- | --- | --- | --- |
| O-001 | S2 | `test-pwa-install` fails on main: `/privacy` and `/terms` contain the old name and a placeholder contact `privacy@vocabrain.app` marked `TODO(owner)` | From #40. The contact address is unverified: a real launch risk for the owner |
| O-002 | S3 | `test-vocab-foundation` fails on main: recall of "significant" as "important" is `check`, expected `correct` | Pre-existing, outside the Writing evaluator |
| O-003 | S3 | `test-mino-rig-assets` needs `sharp`, not installed here | Environment |
| O-004 | S3 | e2e `writing-studio-navigation` fails 8 checks: expects Maps, Mixed Charts and Process Diagrams to be previews, #39 made them courses | Stale test, not touched |
| O-005 | S3 | e2e `writing-studio-lesson4` fails on clean main (board loop) | Same failure before and after this branch |
| O-006 | S2 | A full-mock Writing attempt whose time runs out with nothing written is auto-submitted | Exam-clock rule; decide whether an empty timeout should not count |
| O-007 | S2 | Bangla feedback quality not sampled: no `GEMINI_API_KEY` in this environment | Needs 3 real evaluations on a machine with the key; prompt rules added (B-010) |
| O-008 | S2 | Guest resume and overwrite for full mocks not tested | Guests use the local repository |
| O-009 | S2 | "Badge vs progress mismatch" from the 2026-12-14 QA not reproduced or verified | Needs the exact screen |
| O-010 | S2 | Full-mock Writing runner: AI-down labelling and the empty-Submit dialog have no e2e | Add in P1 with the submission history |
| O-011 | S3 | New lesson-panel messages are English only (the whole Writing Studio feedback panel is English) | P1 Bangla feedback layer |

## P1 (Writing) additions

| ID | Sev | Item | Note |
| --- | --- | --- | --- |
| O-012 | S3 | Unit tests `test-study-plan` (Quick access count) and `test-task1-complete-writing` ("Task 2 modules ... unchanged") fail | Both fail identically on `0625366~1` (before P0): stale pins, not caused by P0 or P1 |
| O-013 | S2 | Completeness audit of Task 1 and Task 2 lesson content (missing lessons, Stage A source labels) is not done | Deferred out of P1: it needs the owner's review of original MINO content, and no lesson was added without a source label. Carry to P5 completion review |
| O-014 | S2 | Sentence-level annotation is limited to the improve flow (flagged sentences) and the mistake list with error type; there is no inline highlighting in the learner's text | An inline-highlight view is a UI change to review with the owner |
| O-015 | S3 | A restored draft in a Mock starts a fresh clock; the clock is not paused or restored for Writing Studio exams | Documented in `ExamShell`; the full-test runner (testSessions) already restores its clock |
| O-016 | S3 | `RecurringChecklist` is covered by types and the `recurringErrorCodes` unit test only; no e2e seeds three submissions | Add when the P3 revision engine lands |

Fixed in P1: shared error taxonomy; structured criterion feedback (evidence, strength, weakness, why, next) with evidence kept only if it appears in the learner's text; self-correction before the improved version; improved version in three layers with guards (length, no new figures, real quotes); own-words rewrite; submission history with recurring mistakes (3 separate answers); device-local draft autosave for lessons and exams; separate AI allowance for the improve route (4/min, 40/day).

## P2 additions

| ID | Sev | Item | Note |
| --- | --- | --- | --- |
| O-017 | S3 | e2e `listening` fails 1 of 34 checks at the last step ("Persistence: a fresh sign-in sees the same progress", waits for the Foundation listening challenge link) | Same failure on `origin/main` (29f7c60) before P2, so not caused by P2. The Foundation Listening challenge page, not the test review |
| O-018 | S2 | Estimated line start times for narrated recordings are unchecked by ear | Labelled as estimates on screen. Exact times need audio alignment (paid speech-to-text); design only |
| O-019 | S3 | Per-question Bangla explanation text is not authored (about 1,700 questions); only shared error-type explanations are Bangla | Content work, needs owner review |
