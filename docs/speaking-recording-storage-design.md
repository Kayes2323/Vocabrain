# Speaking recordings: storage design and cost estimate (not built)

Status: **design only.** Keeping Speaking recordings across visits needs a new paid service, which is outside the standing hard stops, so nothing was built. Today a recording exists only in the browser tab (an object URL for playback right after answering) and is gone on reload. Only the typed or speech-to-text transcript is saved with the attempt.

## Options
| Option | What it gives | New cost | Privacy burden |
| --- | --- | --- | --- |
| A. Device only (IndexedDB in the browser) | Replay your own earlier answers on the same phone | None | Low: audio never leaves the device. Lost if the browser data is cleared or the phone changes |
| B. Firebase Storage (per-user folder, owner-only rules) | Replay on any device, Mino and the learner can compare attempts over time | New bucket. Firebase Storage on a new project needs the pay-as-you-go (Blaze) plan, which needs a billing account | High: voice is personal data; consent, retention, deletion and a privacy policy update are required |
| C. Third-party audio host | Same as B | A new vendor and plan | Highest |

## Size and cost estimate for option B
Figures are from my own knowledge of list prices and the usual browser recorder (Opus, about 24 to 32 kbps). **Check the current Firebase pricing page before relying on them.**
- 1 minute of speech: about 0.2 to 0.25 MB. A 14-minute mock Speaking test: about 3 MB.
- 1,000 active learners x 10 mock Speaking tests a month = 10,000 tests = about 30 GB added per month.
- Stored cumulative: month 1 about 30 GB, month 6 about 180 GB, if nothing is deleted.
- At roughly 0.026 US dollars per GB-month stored, that is about 0.8 dollars in month 1 and about 4.7 dollars in month 6. Downloads (about 0.12 dollars per GB) are small if learners replay a few answers.
- With a 90-day retention rule the stored size stays near 90 GB, about 2.3 dollars a month at 1,000 active learners.
- The money is small. The real changes are the billing plan, the legal and privacy work, and the abuse risk (an uploader can fill storage), so uploads need a size cap, a rate limit and server-verified ownership.

## If you approve option B later (build plan)
1. Move the Firebase project to the pay-as-you-go plan and set a billing budget alert (you do this in the console).
2. `storage.rules`: a learner can read and write only `speaking/{uid}/{sessionId}/{questionKey}.webm`, one file at most 3 MB, content type `audio/*`.
3. Save the file path on the test session next to the transcript (additive field); the learner can delete any recording, and deleting the account deletes the folder.
4. Consent screen before the first upload, plain Bangla and English, saying who can hear it (nobody but the learner, and Mino's model never receives audio unless a pronunciation feature is added and disclosed).
5. Update `/privacy` and `/terms` (the current speaking copy says audio is never uploaded; it must change at the same time).
6. Retention job (90 days) and an export/delete path.

## Recommended
Option A first if you want replay at no cost and no privacy change; option B only when you decide to take on the plan, policy and retention work. Pronunciation scoring needs audio on a model or speech vendor: that is a separate paid, disclosed feature and is not part of this design.
