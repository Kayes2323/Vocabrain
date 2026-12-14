import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { judgeRecall, type RecallJudgement } from '@/lib/ai/server/assess/recall';
import { authenticate } from '@/lib/ai/server/auth';
import { HTTP_STATUS, MinoError } from '@/lib/ai/server/errors';
import { getProvider } from '@/lib/ai/server/providers';
import { checkRecallLimit } from '@/lib/ai/server/rate-limit';
import type { MinoErrorCode } from '@/lib/ai/types';

export const dynamic = 'force-dynamic';
export const maxDuration = 15;

const text = (max: number) => z.string().trim().max(max);
const bodySchema = z.object({
  word: z.string().trim().min(1).max(60),
  exercise: z.enum(['meaning', 'synonym']),
  answer: z.string().trim().min(1).max(200),
  expected: z.object({
    en: text(240).optional(),
    bn: text(160).optional(),
    synonyms: z.array(text(40)).max(8).default([]),
  }),
  language: z.enum(['en', 'bn']).default('en'),
});

export type RecallCheckResponse = ({ ok: true; cached: boolean } & RecallJudgement) | { ok: false; error: MinoErrorCode };
const fail = (code: MinoErrorCode) => NextResponse.json<RecallCheckResponse>({ ok: false, error: code }, { status: HTTP_STATUS[code] });

/** The same word, reference and answer get the same verdict: one AI call, then instant. Per server instance. */
const CACHE_MAX = 3000;
const cache = new Map<string, RecallJudgement>();
function remember(key: string, value: RecallJudgement) {
  cache.delete(key);
  cache.set(key, value);
  if (cache.size > CACHE_MAX) cache.delete(cache.keys().next().value!);
}

/**
 * Mino judges one My Brain answer (a word's meaning or a synonym). Signed-in students only. It does one small job
 * (verdict + one sentence) so it cannot be used as a general-purpose AI endpoint, and it has its own rate limit.
 */
export async function POST(request: NextRequest) {
  const started = Date.now();
  try {
    const student = await authenticate(request.headers.get('authorization'));
    const parsed = bodySchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return fail('invalid_request');
    const { word, exercise, answer, expected, language } = parsed.data;
    if (!expected.en && !expected.bn && expected.synonyms.length === 0) return fail('invalid_request');

    const key = JSON.stringify([word.toLowerCase(), exercise, answer.toLowerCase(), expected.en, expected.bn, expected.synonyms, language]);
    const hit = cache.get(key);
    if (hit) {
      remember(key, hit);
      return NextResponse.json<RecallCheckResponse>({ ok: true, cached: true, ...hit });
    }
    checkRecallLimit(student.uid);
    const provider = getProvider();
    if (!provider) throw new MinoError('not_configured', 'no provider key');
    const { model, ...judgement } = await judgeRecall(provider, { word, exercise, answer, expected, language });
    remember(key, judgement);
    console.info('[mino-recall]', JSON.stringify({ status: 'ok', verdict: judgement.verdict, model, latencyMs: Date.now() - started }));
    return NextResponse.json<RecallCheckResponse>({ ok: true, cached: false, ...judgement });
  } catch (error) {
    const code: MinoErrorCode = error instanceof MinoError ? error.code : 'unavailable';
    console.warn('[mino-recall]', JSON.stringify({ status: code, latencyMs: Date.now() - started }));
    return fail(code);
  }
}
