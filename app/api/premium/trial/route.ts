import { NextRequest, NextResponse } from 'next/server';
import { getAdminAuth } from '@/lib/firebase-admin';
import { parseBearerToken } from '@/lib/premium/auth';
import { grantFreeTrial } from '@/lib/subscription-server';

// This is an API route, not a page - don't try to generate static HTML
export const dynamic = 'force-dynamic';

/**
 * POST /api/premium/trial — "Start Free Trial".
 *
 * Grants a fixed-length, NON-CONVERTING free trial through the same
 * upgradeToPremium path as a paid grant (source 'free_trial', explicit
 * expiry — see lib/subscription-server.ts grantFreeTrial). One trial per
 * user, ever. It never auto-charges and never converts to a paid plan on
 * its own; when it expires the user is free again.
 *
 * This route is NOT behind the PAYMENTS_ENABLED gate: the trial is the free
 * path, and the gate only blocks charging. Signed-in users only — the
 * Firebase ID token is the identity.
 */
export async function POST(request: NextRequest) {
  try {
    const token = parseBearerToken(request.headers.get('authorization'));
    if (!token) {
      return NextResponse.json({ error: 'Missing ID token' }, { status: 401 });
    }

    let uid: string;
    let email: string;
    try {
      const decoded = await getAdminAuth().verifyIdToken(token);
      uid = decoded.uid;
      email = decoded.email ?? '';
    } catch {
      return NextResponse.json({ error: 'Invalid or expired ID token' }, { status: 401 });
    }
    if (!email) {
      return NextResponse.json({ error: 'Signed-in user has no email' }, { status: 400 });
    }

    const result = await grantFreeTrial({ userId: uid, email });

    if (result.status === 'already_premium') {
      return NextResponse.json({
        trialActive: true,
        alreadyPremium: true,
        expiresAt: result.expiresAt ? result.expiresAt.toISOString() : null,
      });
    }
    if (result.status === 'trial_already_used') {
      return NextResponse.json(
        { error: 'trial_already_used', message: 'This account has already used its one free trial.' },
        { status: 409 },
      );
    }
    return NextResponse.json({
      trialActive: true,
      trialDays: result.trialDays,
      expiresAt: result.expiresAt.toISOString(),
      nonConverting: true,
    });
  } catch (error) {
    console.error('[premium-trial] Trial grant error:', error);
    return NextResponse.json({ error: 'Failed to start free trial' }, { status: 500 });
  }
}
