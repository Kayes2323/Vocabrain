# Mino (Vocabrain): project memory

Mino is a mobile-first IELTS + vocabulary + AI-mentor (Mino) + study-abroad platform for Bangladeshi students.
Goal: a premium, trustworthy, sellable learning app. Quality bar = production-ready, not demo-ready.

## Stack (do not swap without the owner's approval)
- Next.js 16 App Router, React 19, TypeScript, Tailwind v4, shadcn/ui (Radix), lucide-react, recharts, sonner
- **Firebase** Auth + Firestore (NOT Supabase). Rules in `firestore.rules`; setup in `docs/FIREBASE_SETUP.md`
- Stripe Checkout (`app/api/stripe/*`), Gemini via `app/api/mino` (verified user, rate limit, zod)
- Hosting: Vercel, auto-deploys from `main`
- Moving to another database, auth provider or payment provider is an architectural decision: propose, do not do.

## Workflow (always)
1. `git fetch origin main`, then branch from `origin/main` tip. One topic per branch.
2. Read the code before writing code. Reuse `components/ds` and `components/ui`; do not hand-roll what exists.
3. Run the checks that match your change (see Commands). Never skip or disable a test to get green.
4. Ship through a PR into `main`. Never push to `main`. Never manually promote a non-main deployment to production.
5. Never commit secrets. `.env.example` lists variable names only. Never print key values.

## Reply style (saves tokens)
- Chat replies follow the `caveman` skill (`.claude/skills/caveman/`): answer first, no greeting/recap/closer, every fact kept. It
  compresses style, not language: reply in the language the owner writes in (often Bangla), clearly.
- Always full, plain sentences for: security or payment warnings, anything irreversible, questions and options for the owner, and
  the final report of a task (what was done, what was checked, what was NOT checked, what needs the owner's decision).
- Anything stored outside chat (code, comments, commits, PR text, docs, this file) is written normally, never in caveman style.
- Output is only part of the cost. Also: read only the files you need, search before opening, and keep tool output short.

## Design: Mino design system is the source of truth
Read `docs/DESIGN_SYSTEM.md` and `docs/MINO_MOTION.md` first. Tokens live in `app/globals.css`.
- Bind to semantic tokens (`bg-card`, `text-muted-foreground`, `brand`), never raw hex or `gray-200`.
- One screen, one primary decision. Always show the next action. Honest states ("In development", empty/error/loading).
- Premium, calm, mobile-first (390px first), accessible (focus, contrast, reduced motion), Bengali + English friendly.
- Installed design skills (`.claude/skills/`): `interface-design` (product UI craft, audits), `frontend-design`
  (distinctive visual direction), `webapp-testing` (Playwright checks). **They serve the existing design system.**
  If a skill's advice conflicts with `docs/DESIGN_SYSTEM.md`, the design system wins unless the owner approves a redesign.
  Do not let a skill introduce a second palette, font stack or component library.

## Review before launch
- `review-an-app` skill: read-only security (OWASP), discoverability and "drift" (claims vs reality) review.
  It never proves an app secure; it reports what was and was not checked.
- Payment / auth / Firestore-rules changes always get an adversarial re-read and a rules test (`pnpm test:rules`) before PR.

## Known launch blockers (keep this list current; found by the review-an-app audit)
- Stripe webhook and checkout (PR #40, #41): the webhook now writes premium server-side and checkout requires the Firebase ID token (verified by reading the code on 2026-12-15). **Not proven end to end with a real payment.** Stripe is frozen for the learning-process work; any change to it needs the owner's explicit go-ahead.
- Payment provider fit for Bangladesh-based sellers is unverified (check Stripe's own supported-countries page).
- Premium and the admin plan are enforced in the browser only; admin is granted by an email string match
  (`lib/subscription-service.ts`) and email/password sign-up has no email verification.
- Gemini cost: the rate limit is per server instance and sign-up is free, so cost abuse is possible; per-student cost is unmeasured.
- `/privacy` and `/terms` exist (PR #40) but the contact address `privacy@vocabrain.app` is an unverified placeholder marked `TODO(owner)` and the pages still carry the old name. Chat, writing and speech transcripts go to Gemini; the browser speech service may send audio to its vendor. Speaking recordings are not stored (design in `docs/speaking-recording-storage-design.md`); if they ever are, the privacy copy must change in the same release.
- Cambridge IELTS 19 content is marked "licensed" in code; confirm the licence. Country photos in `lib/content/country-photos.ts` have no
  licence/source metadata.
- `pnpm lint` does not run (there is no ESLint config); there is no CI (`.github/` is absent); `next.config.mjs` has `ignoreBuildErrors: true`.
- The study-plan "Listening" block still says "Listening in Mino is coming" and has no link, but Listening exists (pinned by
  `scripts/test-study-plan.ts`; change both together).
- The only remaining `pnpm audit --prod` finding is zod (its fix is a 3 -> 4 major upgrade).

## Commands
- Dev: `pnpm dev` | Build: `pnpm build` | Lint: `pnpm lint`
- Unit/engine tests: `pnpm test:ielts`, `test:answers`, `test:curriculum`, `test:mino-knowledge`, `test:plan` (see `package.json` for the full list)
- Firestore rules: `pnpm test:rules` | Mino API: `pnpm test:mino`
- E2E (Playwright, per area): `pnpm test:e2e:<area>` or `pnpm test:e2e`. Needs `CHROMIUM_PATH` if Chromium is not under /opt/pw-browsers/chromium-*/chrome-linux/.
- UI audit (phone/tablet/desktop screenshots + checks): `E2E_SHOTS=<dir> bash scripts/e2e/run.sh ui-audit` (on branch claude/ui-polish-and-fixes)
- Known pre-existing failures on main (see `docs/mino-learning-process-bug-log.md`): unit `test-study-plan`, `test-task1-complete-writing`, `test-pwa-install`, `test-vocab-foundation`, `test-mino-rig-assets` (needs `sharp`); e2e `home`, `abroad` (`hub-sections` timeout), `listening` (last check, Foundation challenge persistence), `writing-studio-navigation`, `writing-studio-lesson4`
- Env vars: see `.env.example` (Firebase public keys, `GEMINI_API_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `MINO_*`)

## Docs map
`docs/profile-center/README.md` (Profile sections and the global Light/Dark/System theme), `docs/ARCHITECTURE.md` (IA + layout), `docs/MINO.md` (mentor), `docs/DESIGN_SYSTEM.md`, one `*_CURRICULUM.md` per learning area. Learning-process work (P0 to P5): `docs/mino-learning-process-*-report.md`, `docs/mino-learning-process-bug-log.md`, `docs/mino-learning-process-final-review.md`. Shared error taxonomy: `lib/learning/error-codes.ts`; revision engine and four measures: `lib/learning/revision.ts`, `lib/learning/metrics.ts`.

## Adding new tools
When a new skill, plugin, MCP server or template looks useful: review its files first (no `curl | bash`, no surprise hooks,
no paid-credit dependencies without the owner knowing), install at project scope, record it here and in `skills-lock.json`.

### Caveman skills
Caveman skills (from JuliusBrussee/caveman, v3.1.0) are installed in `.claude/skills/`.

- Default voice: follow the `caveman` skill in every session. Answer first, no ceremony, no recap, no filler. Code, commands, paths, numbers, and errors stay verbatim. Never drop a negation (not, never, no, only).
- Compress the style, not the language. Reply in the user's language (Bangla or Banglish when they write it). Technical terms stay in English.
- Write in plain full sentences, not caveman, for: security warnings, irreversible actions, step-by-step orders, a confused user, and anything saved outside chat (code, comments, commits, docs, PRs, memory files).
- `stop caveman` or `normal mode` turns it off. `/ultracave` and `/megacave` are the stronger modes.
- Commits: use `caveman-commit`. Reviews: use `caveman-review`.
- Work patterns (pick the one that fits the task): `investigate-first` for unclear bugs, `lean-build` for new features, `surgical-patch` for small fixes, `safe-refactor` for restructuring, `migration` for schema or data changes, `verify-and-stop` for validation-only tasks.
- Plugin: `.claude/settings.json` enables the `caveman@caveman` plugin, so hooks auto-start caveman every session in this repo. The full skill set is also copied into `.claude/skills/` as a fallback.
- Cloud-gateway skills (`caveman-setup`, `discover`, `learn`, `manage`, `optimize`, `evidence-review`) are installed but do not run on their own. Never run `caveman-setup` or `caveman setup --install` without the user's explicit yes. It routes every LLM request through a third-party gateway and sends usage stats (token counts, install ID, OS, IP; not prompts or code).
