import { usingFirebaseEmulator } from '../config';
import type { AuthenticatedStudent } from '../auth';

/**
 * Who may open the Developer check. The list lives in the DEV_CHECK_EMAILS environment variable (comma separated), never in
 * the code. It is enforced HERE, on the server, from the verified sign-in token: hiding a button in the browser would not be
 * enough. A listed email must also be VERIFIED by the sign-in provider (Google verifies; an unverified email/password sign-up
 * does not), otherwise anyone could register someone else's address and walk in. Local emulator tokens are unsigned, so there
 * the verified flag is not required.
 */
export type DevAccess = { allowed: true } | { allowed: false; reason: 'not_listed' | 'not_verified' | 'not_configured' };

export function devEmails(env: string | undefined = process.env.DEV_CHECK_EMAILS): string[] {
  return (env ?? '').split(',').map((e) => e.trim().toLowerCase()).filter(Boolean);
}

export function devAccess(student: Pick<AuthenticatedStudent, 'email' | 'emailVerified'>, env?: string, emulator = usingFirebaseEmulator()): DevAccess {
  const list = devEmails(env);
  if (list.length === 0) return { allowed: false, reason: 'not_configured' };
  const email = student.email?.trim().toLowerCase();
  if (!email || !list.includes(email)) return { allowed: false, reason: 'not_listed' };
  if (!student.emailVerified && !emulator) return { allowed: false, reason: 'not_verified' };
  return { allowed: true };
}
