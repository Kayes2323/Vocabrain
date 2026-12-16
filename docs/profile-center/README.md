# Profile Center and global theme

Built on branch `claude/profile-theme`. Not deployed; deployment waits for the owner's approval.

## Implementation map (Phase 1 audit)
- **Before:** one long `/profile` page (name, language, three goal rows, membership, tools, legal, sign out). A full dark token set (`.dark` in `app/globals.css`) and `next-themes` were already in the repo but the provider was never mounted and nothing let a student choose.
- **Data used (nothing new stored):** `UserProfile` in `lib/models/profile.ts` (`displayName`, `language`, `goal`, `ielts`, `abroad`, `study`, `listening`, `writingStudio`, `revision`, `vocabulary`), `useAuth()` for the account email and plan, the existing setup flows (`/setup/ielts`, `/setup/abroad`, `/ielts/diagnostic`) for editing goals.
- **No backend change.** No Firestore rule, collection or schema was added; the profile is saved by the existing profile provider. Stripe code, checkout and webhook are untouched (the Membership page only reads the plan and opens the existing upgrade dialog).

## Information architecture
`/profile` (home) opens nine pages, each with a back link to Profile:

| Route | What it shows | Editable |
|---|---|---|
| `/profile/personal` | name, email, language, member since | name (Save), language |
| `/profile/learning` | goal, study time, starting level, plan | goal (only the goal; results untouched) |
| `/profile/ielts` | target, test date and days left, mock count, four skills, repeating mistakes | via the existing IELTS setup |
| `/profile/study-abroad` | level, subject, intake, budget, countries, education, result, IELTS, saved lists | via the existing Study Abroad setup |
| `/profile/activity` | counts of lessons, mocks, passages, words, writing, recent study days | no |
| `/profile/membership` | plan, status, upgrade | upgrade opens the existing dialog |
| `/profile/preferences` | Light / Dark / System, language, notifications link | yes |
| `/profile/security` | email, password-reset email, sign out | reset link through Firebase |
| `/profile/legal` | links to `/privacy` and `/terms` | no |

Rules followed: every value is read from saved data; a missing value shows "Not set yet" and a setup link, never an invented one. Counts come from `lib/profile-center/summary.ts` (unit-tested). Speaking has no record of its own in the profile, so it shows only daily-plan tasks marked done. The membership page says renewal date and payment history are not shown in the app yet, because they are not stored.

## Theme
- **One source:** `next-themes` (`components/theme-provider.tsx`), stored on the device as `mino-theme` (`light`, `dark`, or nothing for System). The `dark` class is set on `<html>` before first paint, so there is no flash. System follows the device live. The browser bar colour follows the showing theme.
- **Where it is chosen:** Profile, Appearance and preferences.
- **Not synced across devices.** There is no theme field in the account profile, so the choice is per device. Adding one is a small additive change if the owner wants it.
- **Tokens:** semantic tokens in `app/globals.css`. Dark is Midnight Navy + Blue + MINO Purple: background `#080E20`, cards `#111B33`, borders `#293653`, text `#F5F6FF` / `#AAB6D0`, brand purple `#8B5CF6`, blue focus ring `#60A5FA`, success `#34D399`. Light keeps the existing brand tokens. Images, posters and the mascot are never inverted.
- **Fixes for dark:** the Premium dialog (`components/PremiumPaywall.tsx`, class names only) moved from fixed grays to tokens; two icon colours got dark variants. Chart figures keep a white paper background on purpose.

## Checks
- Unit: `pnpm test:profile` (6), `test-home-content`, `test:band`.
- E2E: `profile-center` (56 checks: real data, empty states, saving, guest and signed-in, Bangla at 360px), `theme` (13 checks: choose, persist, no flash, System live, and a dark audit of 23 screens that flags big light surfaces and low-contrast text).
- The dark audit is automated plus a visual review of screenshots for Home, IELTS, Listening, Reading, Writing Studio, Mino, Study Abroad and Profile. It does not replace a human pass on every lesson screen.
