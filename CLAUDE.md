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

## Known launch blockers (keep this list current)
- `app/api/stripe/webhook/route.ts` still has TODOs: a paying user is **not** upgraded to premium. Premium must be written
  server-side only (rules forbid client writes to `subscriptions` upgrade/update). Needs server credentials in Vercel env.
- Payment provider fit for Bangladesh-based sellers is unverified (Stripe availability must be checked on Stripe's own site).
- No landing page / pricing page yet. No error tracking or product analytics beyond `@vercel/analytics`.
- Gemini cost per student is unmeasured.

## Commands
- Dev: `pnpm dev` | Build: `pnpm build` | Lint: `pnpm lint`
- Unit/engine tests: `pnpm test:ielts`, `test:answers`, `test:paths`, `test:curriculum`, `test:mino-knowledge` (see `package.json`)
- Firestore rules: `pnpm test:rules` | Mino API: `pnpm test:mino`
- E2E (Playwright, per area): `pnpm test:e2e:<area>` or `pnpm test:e2e`
- Env vars: see `.env.example` (Firebase public keys, `GEMINI_API_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `MINO_*`)

## Docs map
`docs/ARCHITECTURE.md` (IA + layout), `docs/MINO.md` (mentor), `docs/DESIGN_SYSTEM.md`, one `*_CURRICULUM.md` per learning area.

## Adding new tools
When a new skill, plugin, MCP server or template looks useful: review its files first (no `curl | bash`, no surprise hooks,
no paid-credit dependencies without the owner knowing), install at project scope, record it here and in `skills-lock.json`.
