# P3 report: revision engine, mastery gate, four measures

Branch `claude/mino-p3-revision`, built on P2 (`2692de2`).

## Built
1. **Revision engine** (`lib/learning/revision.ts`, pure functions, 17 unit checks). One item per recurring weakness (a shared error code). Schedule 1, 3, 7, 14, 30 days.
   - Mastery gate: a weakness is mastered only after **two consecutive independent successes on different days**. A second success in the same sitting adds nothing.
   - A success with a peek, or an answer that could not be checked, gives **no credit and no penalty** (it returns tomorrow). A clear failure resets the streak and steps back one interval.
   - The same error appearing again in new work reopens a mastered item.
2. **Where items come from.** Every assessed (graded) Writing answer, in lessons and exams, feeds its error codes in. Ungraded answers add nothing. Only a mistake seen in at least two answers is revised; a one-off slip is not.
3. **Revise today page** (`/ielts/revision`). Each due weakness shows its Bangla name and rule, then asks the learner to fix a phrase from their own earlier writing. A match with Mino's earlier correction counts; anything else is "unsure", never "wrong". Entry: a "Revise today (N)" button on My submissions when something is due.
4. **Four separate measures** (`lib/learning/metrics.ts`): done (counts), accuracy (latest assessed Writing bands), on your own (own corrections made before the improved version), remembered (weaknesses mastered). Never blended; each says "No evidence yet" when there is nothing to measure. Shown as a small block on the Revise today page.
5. **Data**: additive and optional (`profile.revision`, `code` on Writing mistake records). The profile lives inside `users/{uid}.app`, so no Firestore rules change and no migration. An old-shape profile fixture is tested.

## Dashboard: needs your approval (not built)
A full progress dashboard is a major redesign, so only the data layer and the small block above exist. Proposed design for you to approve or change:
- One screen, top to bottom: (1) a single "Next best action" card (Revise today, or the next lesson); (2) four equal cards, one per measure, each with one number, one plain sentence, and a "No evidence yet" state; (3) a weekly strip showing days with revision done; (4) a list "Weak spots" with the Bangla error name, the streak (0/2, 1/2, mastered) and the due date.
- Phone first (390px), uses existing `Panel`, `StatusChip`, `ProgressBar`; no new palette or chart library; no overall score, no streak flame, no ranking.
- Placement: replaces the current Progress page header section; the existing skill tabs stay.
Say "approved" or what to change, and it is built in a later slice.

## Checked
`scripts/test-revision.ts` 17/17, `p3-revision` e2e 12/12 (empty state, due list, independent match, peek, no credit, reload), plus regression runs of `p1-improve`, `p0-lesson-matrix`, `p1-drafts` (see PR).

## Not checked or not done
- Revision exercises exist only for Writing. Listening and Reading revision (re-answering a missed question) needs the question set to be stored per mistake; not started.
- Mino cannot judge a different but valid correction, so such answers are "unsure" and earn no credit. A model check (cost) is a later option.
- The existing starting-point diagnostic was not changed.
- Learner testing of the schedule over real days is not possible here; the schedule is tested with fixed dates.
