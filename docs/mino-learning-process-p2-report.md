# P2 report: Listening and Reading evidence learning

Branch `claude/mino-p2-evidence`, built on P1 (`29f7c60`).

## What a learner gets now (after a Listening or Reading mock/practice test)
1. **Answer to evidence, and back.**
   - Reading: the review shows each passage with every answer's evidence highlighted. Tapping "Show in passage" on an answer, or a highlight, opens the passage at that text with the question and the learner's answer beside it. Each paragraph lists the answers found in it (Q1, Q8), each tappable.
   - Listening: the transcript tags each line with the answers said in it. "Show in transcript" jumps to the line.
   - The location comes from the evidence quote already stored with every question, matched by string search (no model, no new authoring). Across all original mocks: 880 of 880 Listening quotes found their line; 862 of 864 Reading quotes found the exact characters (2 found their paragraph). Anything not found says so instead of guessing.
2. **Three ways to use the Listening transcript.** Evidence view (from the answer), Read along (all lines with answer tags), and Dictation (pick a line, hear it, type it, word-by-word check: right, close spelling, missed, extra). Dictation uses the browser voice, labelled as such, not the test recording.
3. **Play from here (pilot).** Narrated recordings get a play-from-this-line button. The recordings have no per-line timestamps, so start times are estimated from the cue windows and line lengths and playback begins 3 seconds early. The screen says the times are estimates. Structure is consistent for all 88 recorded parts (ordered, inside the recording).
4. **Word lookup in the passage.** Tap any word in the review passage for its meaning and save it to the notebook (same card and Brain save as the Reading library).
5. **Bangla error type, only when proven.** A wrong answer gets a Bangla explanation from the shared taxonomy only when the result shows the cause: near-miss spelling, over the word limit, a Not Given mix-up, a chosen distractor with a stated reason. Otherwise nothing is guessed.

## Rules kept
Marking is unchanged (deterministic scoring, accepted variants, word limits). No new model calls, no new cost, no Firestore or rules change, no content added.

## Checked
`scripts/test-evidence.ts` (7 checks, includes all 22 original mocks), `p2-evidence` e2e 13/13 (reading and listening review, both link directions, word lookup, play-from-here, dictation), and the existing `listening`, `reading`, `fullmock-practice` e2e specs (see PR).

## Not checked or not done
- Estimated line start times were not checked by ear. The note on screen is honest, but accuracy is unknown. Exact times need audio alignment (a speech-to-text service with word timestamps), which would be a new paid service: design and estimate only, not started.
- Bangla wording of each question's own explanation text is not authored (about 1,700 questions). Only the shared error-type explanations are Bangla.
- Cambridge 19 to 21 books were not touched and are not covered by the evidence linking tests (they stay behind the licence gate).
- Dictation voice cannot be tested in headless Chromium; the diff logic is unit-tested, playback is not.
