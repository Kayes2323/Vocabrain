import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { assessMission, generateMissionTask } from '@/lib/ai/server/assess/mission';
import { authenticate } from '@/lib/ai/server/auth';
import { HTTP_STATUS, MinoError } from '@/lib/ai/server/errors';
import { getProvider } from '@/lib/ai/server/providers';
import { checkMissionLimit } from '@/lib/ai/server/rate-limit';
import type { MinoErrorCode } from '@/lib/ai/types';
import { MISSION_MIN_WORDS, MISSION_SIZE, MISSION_SPEAKING_MIN_WORDS, MISSION_WRITING_MIN_WORDS } from '@/lib/engine/mission';
import type { MissionFeedback, MissionTask } from '@/lib/mission/types';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const word = z.object({
  word: z.string().trim().min(1).max(40),
  lemma: z.string().trim().min(1).max(40),
  meaning: z.string().trim().max(240),
  partOfSpeech: z.string().trim().max(24).optional(),
});
const words = z.array(word).min(MISSION_MIN_WORDS).max(MISSION_SIZE);
const task = z.object({ instruction: z.string().trim().min(5).max(300), points: z.array(z.string().trim().max(90)).max(5) });
const language = z.enum(['en', 'bn']);

const bodySchema = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('task'), skill: z.enum(['writing', 'speaking']), words, language }),
  z.object({
    kind: z.literal('assess'),
    skill: z.enum(['writing', 'speaking']),
    words,
    task,
    text: z.string().trim().min(10).max(4000),
    seconds: z.number().min(0).max(600).optional(),
    language,
  }),
]);

export type WordMissionResponse =
  | { ok: true; kind: 'task'; task: MissionTask; model: string }
  | { ok: true; kind: 'assess'; feedback: MissionFeedback }
  | { ok: false; error: MinoErrorCode };
const fail = (code: MinoErrorCode) => NextResponse.json<WordMissionResponse>({ ok: false, error: code }, { status: HTTP_STATUS[code] });

/** Word Mission: Mino sets a short task for today's words, then checks how they were used. Signed-in students only. */
export async function POST(request: NextRequest) {
  const started = Date.now();
  let kind = 'unknown';
  try {
    const student = await authenticate(request.headers.get('authorization'));
    const parsed = bodySchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return fail('invalid_request');
    const body = parsed.data;
    kind = body.kind;

    if (body.kind === 'assess') {
      // Too little to assess is a request error, not a made-up score.
      const count = body.text.split(/\s+/).filter(Boolean).length;
      if (count < (body.skill === 'writing' ? MISSION_WRITING_MIN_WORDS / 2 : MISSION_SPEAKING_MIN_WORDS / 2)) return fail('invalid_request');
    }
    checkMissionLimit(student.uid, body.kind);
    const provider = getProvider();
    if (!provider) throw new MinoError('not_configured', 'no provider key');

    if (body.kind === 'task') {
      const { task: t, model } = await generateMissionTask(provider, { skill: body.skill, words: body.words });
      console.info('[mino-mission]', JSON.stringify({ kind, skill: body.skill, status: 'ok', model, latencyMs: Date.now() - started }));
      return NextResponse.json<WordMissionResponse>({ ok: true, kind: 'task', task: t, model });
    }
    const feedback = await assessMission(provider, { skill: body.skill, words: body.words, task: body.task, text: body.text, seconds: body.seconds, language: body.language });
    console.info('[mino-mission]', JSON.stringify({ kind, skill: body.skill, status: 'ok', model: feedback.model, overall: feedback.overall, latencyMs: Date.now() - started }));
    return NextResponse.json<WordMissionResponse>({ ok: true, kind: 'assess', feedback });
  } catch (error) {
    const code: MinoErrorCode = error instanceof MinoError ? error.code : 'unavailable';
    console.warn('[mino-mission]', JSON.stringify({ kind, status: code, latencyMs: Date.now() - started }));
    return fail(code);
  }
}
