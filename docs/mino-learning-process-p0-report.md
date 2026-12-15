# P0 phase-gate report: foundation blockers

Branch `claude/mino-learning-process-p0-p5`, from `main` `0c7793c` (PR #41). Nothing pushed, merged, deployed or configured. No
Stripe file, environment variable, production data or secret was touched.

## 1. Commits (local)

- `b08edd9` evaluator law for Writing Studio (no band without evidence, retry, ungraded labelled, empty never scores)
- `9a45cc7` mock list split, phone-friendly tables, shared lesson walker, visual and mock-integrity checks
- `5b0e64b` feedback-quality rules in assessment prompts, mock resume e2e
- later commits on the branch: the board rate limit, test fixes, this report and the bug log

## 2. What was done, with evidence

| Task | Result | Evidence |
| --- | --- | --- |
| 1 Baseline | Typecheck clean except the known `sharp` import; build passes; 66 of 69 unit scripts pass on main | `baseline-unit.txt`: failing on main are `pwa-install`, `vocab-foundation`, `mino-rig-assets` (O-001 to O-003) |
| 2 Licence register | Section 4 below | files and routes listed |
| 3 Evaluator matrix | Fixed every red cell | Section 3 |
| 4 Progress read-back | Signed in (Firestore document) and guest (reload, UI count) | `p0-evaluator-matrix`, `p0-lesson-matrix` |
| 4 Resume, overwrite | Not present (signed in) | `p0-mock-resume` 10/10 |
| 5 Mock list | Partial tests split into "Practice only" | `test-mock-integrity`, list page |
| 6 Visual | Bar legend, pie labels, tables, board retry measured at 390 and 1280 px | `p0-visual` 20/20, screenshots |
| 7 Bangla sample | **Not done**: no model key here. Prompt rules strengthened instead | O-007 |

Tests run after the changes: all 69 unit scripts (same 3 failures as baseline, plus 2 new suites passing), `pnpm test:mino` passes, new e2e
`p0-evaluator-matrix` 50/50, `p0-lesson-matrix` 24/24, `p0-visual` 20/20, `p0-mock-resume` 10/10, `qa-fixes` 14/14. `pnpm build` passes.
Two older e2e specs fail on clean `main` as well (O-004, O-005).

## 3. Evaluator matrix (Task 1 and Task 2 exams, Pie and Tables lessons)

"Mino" is stubbed in the browser, so this proves how the app behaves, not how good the feedback is.

| Input | Guest | Signed in |
| --- | --- | --- |
| Empty or whitespace | Refused, nothing sent, nothing recorded | same |
| Below the minimum | Asks first, names "4 of 150 words", no band, nothing sent | same |
| Normal answer | Not graded (signed out), reason `unauthenticated`, no retry button, not counted as an exam | Band shown and counted once after reload |
| Mino unavailable | not applicable (never asked) | "Not assessed by Mino: no band", answer kept, "Ask Mino again" and "Finish without a grade"; nothing recorded until the learner decides |
| Retry | not applicable | The same text is re-sent; graded; counted once |
| Finish without a grade | not applicable | Stored as `graded:false`, not counted as an exam taken |
| Lesson, second attempt fails | not applicable | Earlier graded result is not erased; attempts 2 |

## 4. Licence quarantine register (no content removed or added)

| Content | Where | Flag in code | Reachable by learners | Recommendation |
| --- | --- | --- | --- | --- |
| Cambridge IELTS 19, 20, 21 (12 tests, about 60 KB of questions each) | `lib/ielts/content/cambridge-19/..21/*.json`, routes `app/(app)/ielts/cambridge/**` | `sourceType: licensed-publisher`, `licenseStatus: licensed` | **Yes**, the licence gate passes because of the flag | Keep gated, but the flag is a claim, not evidence. Owner to produce the licence or set `pending-review` (which hides it) |
| Task 2 Cambridge questions (#40) | `lib/writing-studio/lessons/task2-understanding.ts`, `question-analysis.ts`, `question-types.ts`, `idea-development.ts`, `task2-full-practice.ts`, `lib/writing-studio/content.ts` | none | **Yes**, shown in lessons and in the Task 2 exam | Relabel or replace with original wording until licensed; the prompt text is Cambridge-derived (one question is lightly reworded) |
| Task 1 chart data with Cambridge citations (Pie, Tables, Line, Bar) | `lib/writing-studio/{pie-charts,tables,bar-charts,line-graphs}.ts`, lessons | source lines | Yes | Allowed pattern (dataset plus citation). Final-task prompt wording for some lessons is close to the original question text (for example Tables 04): rewrite in original words |

Until the owner supplies licence evidence this is a legal risk he owns.

## 5. Old branches ahead of main (listed only, none merged)

About 20 remote branches show commits not on `main`. Most are squash-merged feature branches (My Brain, Developer check, Tables lessons, login),
so their commits remain "ahead" although the work is on `main`. Candidates that may hold unmerged work: `ccr-0ea08499-ljqvcj` (+33, Cambridge 19
source inventory), `ccr-828d9512-11sqa8` (+37, `privateTests` collection and rules), `claude/my-brain-phase0` (+6),
`claude/my-brain-universal-evaluation` (+10), `claude/phase1-audit` and `claude/phase1-task3-stripe` (superseded by #40, Stripe frozen),
`claude/task2-lesson1-*`. Default: untouched.

## 6. Bug log delta

See `docs/mino-learning-process-bug-log.md`: 10 fixed (B-001 to B-010), 7 verified (V-001 to V-007), 11 open (O-001 to O-011).

## 7. UI classification

SMALL ADDITION: an unavailable-assessment panel with two buttons, a skip button on unchecked board tasks, a "Start exam" screen and
"Leave" (earlier), a "Practice only" list section. MODIFICATION (small): tables become cards below the sm breakpoint. No redesign.

## 8. Schema and data

Additive only: `graded?: boolean` on `WritingStudioLessonRecord` and `WritingStudioExamRecord`. Old records read as graded (tested). No
`schemaVersion` bump because no existing field changed meaning. Production migration plan: none needed. Firestore rules unchanged
(the profile document already allows these nested fields; `pnpm test:rules` was run after the changes and all 35 cases pass).

## 9. Risks and unverified

- Stripe, licence, cost: untouched except the registers. A rate-limit change adds a separate board allowance (20 a minute, 400 a day per
  student, per server instance). That raises possible AI cost per student; the per-student cost is still unmeasured.
- Not run: any real model call, real devices, guest full-mock resume.
- The Bangla sample (task 7) needs a key. The Writing Studio feedback panel itself is English only (O-011).

## 10. Next phase starting point

P1 (Writing completion and Bangla feedback). First tasks: Bangla criterion feedback in the Writing Studio panel, sentence annotations with
the shared error codes, self-correction before the optimized composition, and the submission history. These touch the `UnifiedFeedback`
shape and `WritingStudioProgress`, so they add fields only.
