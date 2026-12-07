// The trial gate — the single flag that controls all charging (Master Spec §3).
//
// Server:  PAYMENTS_ENABLED (default false — charging OFF in every environment).
// Client:  NEXT_PUBLIC_PAYMENTS_ENABLED mirrors it for UI copy only. The client
//          flag NEVER gates anything: every charging entry point re-checks the
//          server flag before doing anything, even if called directly.
//
// FREE TRIAL mode = PAYMENTS_ENABLED=false. Premium and "Start Free Trial" are
// visible to everyone; a signed-in user starts a free trial and gets a REAL
// entitlement through the same upgradeToPremium path as a paid grant
// (source: "free_trial", explicit expiry, non-converting — it expires to free,
// it never auto-charges or auto-converts). Enabling charging later is a
// deliberate, separate, user-approved step: flip PAYMENTS_ENABLED=true only in
// production, only after P0 acceptance passes on a preview deploy in test mode.
//
// NOTE (supersedes the earlier "trial = premium open to everyone" idea):
// trial mode does NOT mean every gate is open. A trial is granted per user,
// with an expiry, through the server. Guests and signed-in users without a
// trial/paid grant stay free.
export const DEFAULT_TRIAL_DAYS = 30;

/** Server-side gate. Default false: charging is OFF unless explicitly enabled. */
export function isPaymentsEnabled(): boolean {
  return process.env.PAYMENTS_ENABLED === 'true';
}

/** Client-side mirror, for UI copy only. Never use this to authorise anything. */
export function isPaymentsEnabledClient(): boolean {
  return process.env.NEXT_PUBLIC_PAYMENTS_ENABLED === 'true';
}

/**
 * Length of a free-trial grant in days. Configurable via MINO_TRIAL_DAYS
 * (default 30). TBD — the user has not confirmed the trial length yet; do not
 * treat 30 as a decided product promise, only as the current default.
 */
export function getTrialDays(): number {
  const raw = Number.parseInt(process.env.MINO_TRIAL_DAYS ?? '', 10);
  if (!Number.isFinite(raw) || raw < 1) return DEFAULT_TRIAL_DAYS;
  return Math.min(raw, 90);
}

/** Expiry timestamp for a trial granted at `from` (default now). */
export function trialExpiryDate(from: Date = new Date(), trialDays: number = getTrialDays()): Date {
  return new Date(from.getTime() + trialDays * 24 * 60 * 60 * 1000);
}
