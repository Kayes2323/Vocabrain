import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { authenticate } from '@/lib/ai/server/auth';
import { devAccess } from '@/lib/ai/server/dev/access';
import { SCENARIOS, getScenario, type ScenarioResult } from '@/lib/ai/server/dev/scenarios';
import { MinoError } from '@/lib/ai/server/errors';
import { getProvider } from '@/lib/ai/server/providers';

export const dynamic = 'force-dynamic';
export const maxDuration = 120;

/**
 * Developer check. Only for the emails listed in DEV_CHECK_EMAILS and verified by the sign-in provider; the rule is enforced
 * here on the server from the verified token. Anyone else gets a plain 404, so the page's existence is not advertised.
 *   GET  → { allowed, scenarios }   (the list of checks the page can run)
 *   POST { id } → runs one scenario with its preset sample input and returns what went in, what came out and the checks
 */
const noStore = { 'Cache-Control': 'no-store' };
const notFound = () => NextResponse.json({ ok: false }, { status: 404, headers: noStore });

// A cost guard: a developer pressing "Run all" is ~12 calls; a runaway loop is not.
const hits = new Map<string, number[]>();
function limited(uid: string, now = Date.now()) {
  const recent = (hits.get(uid) ?? []).filter((t) => now - t < 60_000);
  if (recent.length >= 40) return true;
  hits.set(uid, [...recent, now]);
  return false;
}

async function access(request: NextRequest) {
  try {
    const student = await authenticate(request.headers.get('authorization'));
    return { student, access: devAccess(student) };
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  const a = await access(request);
  if (!a) return NextResponse.json({ ok: false, error: 'unauthenticated' }, { status: 401, headers: noStore });
  if (!a.access.allowed) {
    // Only the owner of a listed-but-unverified email is told why; everyone else just learns it is not available.
    return NextResponse.json({ ok: true, allowed: false, ...(a.access.reason === 'not_verified' ? { reason: 'not_verified' } : {}) }, { headers: noStore });
  }
  return NextResponse.json(
    { ok: true, allowed: true, ai: Boolean(getProvider()), scenarios: SCENARIOS.map(({ id, group, title, what, ai }) => ({ id, group, title, what, ai })) },
    { headers: noStore },
  );
}

const bodySchema = z.object({ id: z.string().min(1).max(60) });

export async function POST(request: NextRequest) {
  const a = await access(request);
  if (!a || !a.access.allowed) return notFound();
  if (limited(a.student.uid)) return NextResponse.json({ ok: false, error: 'rate_limited' }, { status: 429, headers: noStore });
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  const scenario = parsed.success ? getScenario(parsed.data.id) : undefined;
  if (!scenario) return NextResponse.json({ ok: false, error: 'invalid_request' }, { status: 400, headers: noStore });

  const started = Date.now();
  try {
    const result: ScenarioResult = await scenario.run(getProvider());
    const status = result.checks.every((c) => c.ok) ? 'pass' : 'fail';
    console.info('[dev-check]', JSON.stringify({ id: scenario.id, status, ms: Date.now() - started, model: result.model }));
    return NextResponse.json({ ok: true, id: scenario.id, status, ms: Date.now() - started, model: result.model, input: result.input, output: result.output, checks: result.checks }, { headers: noStore });
  } catch (error) {
    const code = error instanceof MinoError ? error.code : 'unavailable';
    const detail = (error instanceof MinoError ? (error.detail ?? error.message) : error instanceof Error ? error.message : 'error').slice(0, 200);
    console.warn('[dev-check]', JSON.stringify({ id: scenario.id, status: 'error', code, ms: Date.now() - started }));
    return NextResponse.json({ ok: true, id: scenario.id, status: 'error', ms: Date.now() - started, errorCode: code, detail, checks: [] }, { headers: noStore });
  }
}
