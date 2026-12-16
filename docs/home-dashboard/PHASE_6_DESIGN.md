# Phase 6: Admin Content Studio, design for approval (nothing built)

Why this stops here: publishing from an admin screen needs (1) new Firestore rules, which are a deploy action, (2) a server-verified admin identity that depends on a secret (a service account) I must not read or create, and (3) possibly asset hosting, which can cost money. Phases 1 to 5 run on content that ships in the code (real features only) and need none of these. This document is what I propose to build once you approve each item below.

## What exists today (checked)
- Admin is a client-side email constant (`lib/subscription-service.ts`); it grants nothing on the server and must not be reused for publishing.
- `lib/server/firebase-admin.ts` exists (used by the Stripe webhook), and `lib/ai/server/auth.ts` verifies a Firebase ID token on server routes.
- Firestore rules close everything not listed. Per-student state under `users/{uid}/...` is already owner-only.
- Home, Updates, Videos and the inbox read their content through one hook, `lib/home/useHomeContent.ts`, so remote content can replace the default content in one place.

## Data model
Three collections, each document shaped exactly like the types in `lib/home/types.ts`:
- `homeBanners/{id}` (the spotlight slides), `updates/{id}`, `videos/{id}`.
- Fields: `status` (draft, scheduled, published, archived), `startsAt`, `endsAt`, `sortOrder`, `pinned`, Bangla and English text, `createdAt`, `updatedAt`, `updatedBy`.
- No HTML anywhere: text is plain, links are in-app paths or https, videos are 11-character YouTube ids. The same pure validators the pages already use (`safeHref`, `isYouTubeId`) run again on the server.
- Scheduling needs no job: `isLive` already hides anything before `startsAt` or after `endsAt` when the page reads it.
- Per-student read state stays in `profile.updates` (no change, no migration, no write at publish time).

## Firestore rules (draft, to be reviewed and tested with `pnpm test:rules` before any deploy)
```
match /homeBanners/{id} { allow read: if resource.data.status == 'published'; allow write: if false; }
match /updates/{id}     { allow read: if resource.data.status == 'published'; allow write: if false; }
match /videos/{id}      { allow read: if resource.data.status == 'published'; allow write: if false; }
```
Clients can read published items only (queries must filter `status == 'published'`), drafts are never exposed, and clients can never write. All writes go through the server routes below with the Admin SDK.

## Server-verified admin
- A route group `/api/admin/content` verifies the Firebase ID token (existing `authenticate`), then checks a **custom claim `admin: true`** on that token. The claim is set once with a small script using the Admin SDK (you run it with your own service account; I never see the key). Fallback if you prefer no claim: a server-only allowlist of UIDs in an environment variable.
- Every route validates input with zod (length limits, allowed statuses, https or in-app links, YouTube id format), writes `updatedBy`, and rate-limits.
- Tests: rules tests (client cannot read drafts or write), route tests (no token, normal user, admin), and a test that a draft id is not served.

## Studio screens (`/admin/content`, visible only to admins)
Create or edit a draft, choose the type, Bangla and English fields side by side, link picker (in-app routes only, or a checked https link), YouTube URL field that extracts and validates the id, audience and schedule dates, pinned, a **preview that renders the real student components**, and publish, unpublish, archive. Nothing is published by saving. No seed or demo record is ever written to production.

## Poster images (the cost question)
Options, cheapest first:
1. **No upload (recommended for version 1):** slides are drawn from the brand (what Home does today). The optional `imageUrl` accepts an https URL on an allowlisted host only. Cost: none.
2. Firebase Storage: needs the pay-as-you-go plan (new bucket and billing, as in the Speaking recording design). Roughly cents per month at this scale, but a billing decision.
3. Vercel Blob or another host: a new service and plan.
Videos are YouTube links only, so no video hosting cost.

## What I need from you (each is a separate yes)
1. Approve the three collections and the rules above (I will add rules tests; deploying the rules is yours or needs your go-ahead).
2. Choose the admin check: custom claim (recommended) or UID allowlist in an environment variable. Either needs you to supply the identity (your UID or running the claim script); I will not read or create any key.
3. Posters: option 1 (no upload) or option 2 (storage plan).
4. Confirm the first real content to publish (real videos, real announcements); I will not invent any.
After approval the build order is: rules and rules tests, server routes with tests, remote read with the default content as the fallback, the studio screens, then a full QA pass.
