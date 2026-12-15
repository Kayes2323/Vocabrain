import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { improveWriting, type ImprovedComposition } from '@/lib/ai/server/assess/improve';
import { authenticate } from '@/lib/ai/server/auth';
import { HTTP_STATUS, MinoError } from '@/lib/ai/server/errors';
import { getProvider } from '@/lib/ai/server/providers';
import { checkImproveLimit } from '@/lib/ai/server/rate-limit';
import type { MinoErrorCode } from '@/lib/ai/types';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const bodySchema = z.object({
  task: z.union([z.literal(1), z.literal(2)]),
  prompt: z.string().trim().min(1).max(2000),
  chartText: z.string().max(3000).optional(),
  original: z.string().trim().min(1).max(4000),
  corrections: z.array(z.object({ original: z.string().max(500), fixed: z.string().max(500) })).max(12).default([]),
  language: z.enum(['en', 'bn']),
});

export type WritingImproveResponse = { ok: true; improved: ImprovedComposition } | { ok: false; error: MinoErrorCode };
const fail = (code: MinoErrorCode) => NextResponse.json<WritingImproveResponse>({ ok: false, error: code }, { status: HTTP_STATUS[code] });

/** Optimized composition: an improved version of the learner's own answer, after their own corrections. Signed-in students only. */
export async function POST(request: NextRequest) {
  const started = Date.now();
  try {
    const student = await authenticate(request.headers.get('authorization'));
    const parsed = bodySchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return fail('invalid_request');
    const { task, prompt, chartText, original, corrections, language } = parsed.data;
    checkImproveLimit(student.uid);
    const provider = getProvider();
    if (!provider) throw new MinoError('not_configured', 'no provider key');
    const improved = await improveWriting(provider, { task, prompt, chartText, original, corrections }, language);
    console.info('[mino-writing-improve]', JSON.stringify({ status: 'ok', task, model: improved.model, changes: improved.changes.length, latencyMs: Date.now() - started }));
    return NextResponse.json<WritingImproveResponse>({ ok: true, improved });
  } catch (error) {
    const code: MinoErrorCode = error instanceof MinoError ? error.code : 'unavailable';
    console.warn('[mino-writing-improve]', JSON.stringify({ status: code, latencyMs: Date.now() - started }));
    return fail(code);
  }
}
