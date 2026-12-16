# Phase 3 report: Study Profile Passport + progressive onboarding

Date: 2026-12-16. Branch `claude/busy-meitner-m8oi8v`.

## What exists now
- `/abroad/profile` is the Passport: completeness (% of the answers that apply to this student),
  one "next question" card (critical gaps first, "Not now" skips without saving),
  "what your profile can power" for four tools, five groups (Goal, Academics, Language,
  Money and funding, Preferences and privacy), "Why we ask" under every field,
  edit/remove in place, download my answers (JSON), delete my answers (confirm first).
- Bangla (আপনি) and English via `sa.profileQ.*`. 390px first; tap targets 44px.

## Field map (mission section 3 → model)
| Mission field | Where it lives | New? |
|---|---|---|
| Education level / previous qualification | `student.education.level` | existing |
| Subject / background | `abroad.subject`, `student.education.field` | existing |
| GPA + grading scale | `student.result {value, scale}` | existing |
| Graduation year | `student.education.graduationYear` | existing |
| Study gap | `student.education.gapYears` | new |
| Curriculum / board | `student.education.curriculum`, `.board` | new |
| Nationality | `student.nationality` | new (asked, never assumed) |
| IELTS overall | `student.english.ielts` | existing |
| IELTS L/R/W/S, test month, taken / planned / not planned, planned target + month | `student.english.*` | new |
| Degree, intake, countries | `abroad.degreeLevel`, `targetIntake`, `preferredCountryCodes`, `dreamCountryCode` | existing (edited in setup) |
| Budget annual / total / currency | `abroad.annualBudget`, `student.budget.*` | existing |
| Funding need | `student.fundingNeed` | new |
| Preferred subjects, ranking | `student.preferences.subjects`, `.ranking` | new |
| Language of instruction | `student.preferences.studyLanguage` | existing |
| Passport readiness | `student.passport` (have / applying / not-yet) | new, no numbers |
| Consent | `student.consent` | new |

## Honesty rules kept
- Every field optional; a missing answer is "Not provided", never filled in.
- A planned test is stored apart from an achieved score.
- Readiness names what a tool still needs; no admission chance, no percentage of fit.
- No passport number, bank detail or document is collected.
- Consent "No" → Mino receives "withheld by the student" for every answer.

## Compatibility
All new fields are optional. Existing profiles load unchanged (an old IELTS score counts as
"test taken"). No migration, no rules change (profile is inside the `app` map).

## Checks
`tsc --noEmit` clean (known `sharp` error only) · `pnpm build` clean · `test:passport` 16/16 ·
`test:e2e:passport` 25/25 · `test:study-abroad` 228/228 · `test:abroad` 5/5 · `test:kr` 13/13 ·
`test:mino-knowledge` 9/9. Run e2e with `CHROMIUM_PATH=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome`.
Screenshots checked by eye (mobile empty, mobile Bangla).

## Gaps (honest)
- Country match / programme matcher do not read the new fields yet (later phases).
- `targetIntake` and `degreeLevel` are edited in the setup flow, not inline.
- The Korean-level question is shown to every student (existing behaviour).
- Firestore rules do not validate the contents of `app` (existing); validation is client-side.
- `pnpm test:rules` not run, rules untouched.
