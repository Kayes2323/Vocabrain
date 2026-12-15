import { LIMITS } from './config';
import { MinoError } from './errors';

/**
 * Per-student request limits. In-memory, so it is per server instance and
 * resets on cold start: a cost guard, not a hard quota. Move to a shared store
 * (e.g. Firestore counter or Redis) when traffic grows.
 */
const minute = new Map<string, number[]>();
const day = new Map<string, { date: string; count: number }>();

export function checkRateLimit(uid: string, now = Date.now()) {
  const recent = (minute.get(uid) ?? []).filter((t) => now - t < 60_000);
  if (recent.length >= LIMITS.perMinute) throw new MinoError('rate_limited', 'per-minute');
  const today = new Date(now).toISOString().slice(0, 10);
  const d = day.get(uid);
  const count = d?.date === today ? d.count : 0;
  if (count >= LIMITS.perDay) throw new MinoError('rate_limited', 'per-day');
  minute.set(uid, [...recent, now]);
  day.set(uid, { date: today, count: count + 1 });
}

/**
 * Word lookups in a reading passage are small and frequent, so they have their
 * own, higher limit and never use up the student's Mino chat allowance.
 */
const wordMinute = new Map<string, number[]>();
const wordDay = new Map<string, { date: string; count: number }>();
export const WORD_LIMITS = { perMinute: 30, perDay: 400 } as const;

export function checkWordLookupLimit(uid: string, now = Date.now()) {
  const recent = (wordMinute.get(uid) ?? []).filter((t) => now - t < 60_000);
  if (recent.length >= WORD_LIMITS.perMinute) throw new MinoError('rate_limited', 'word per-minute');
  const today = new Date(now).toISOString().slice(0, 10);
  const d = wordDay.get(uid);
  const count = d?.date === today ? d.count : 0;
  if (count >= WORD_LIMITS.perDay) throw new MinoError('rate_limited', 'word per-day');
  wordMinute.set(uid, [...recent, now]);
  wordDay.set(uid, { date: today, count: count + 1 });
}

/**
 * Mino checking a My Brain answer: small and frequent (one per recall card), so it has its own limit and
 * never uses up the student's chat allowance.
 */
const recallMinute = new Map<string, number[]>();
const recallDay = new Map<string, { date: string; count: number }>();
export const RECALL_LIMITS = { perMinute: 40, perDay: 600 } as const;

export function checkRecallLimit(uid: string, now = Date.now()) {
  const recent = (recallMinute.get(uid) ?? []).filter((t) => now - t < 60_000);
  if (recent.length >= RECALL_LIMITS.perMinute) throw new MinoError('rate_limited', 'recall per-minute');
  const today = new Date(now).toISOString().slice(0, 10);
  const d = recallDay.get(uid);
  const count = d?.date === today ? d.count : 0;
  if (count >= RECALL_LIMITS.perDay) throw new MinoError('rate_limited', 'recall per-day');
  recallMinute.set(uid, [...recent, now]);
  recallDay.set(uid, { date: today, count: count + 1 });
}

/**
 * Word Mission: one task (fast, small) and one check (long, costly) per mission. The check is the expensive call, so it has
 * the tighter limit; neither uses up the student's chat allowance.
 */
const missionMinute = new Map<string, number[]>();
const missionDay = new Map<string, { date: string; count: number }>();
export const MISSION_LIMITS = {
  task: { perMinute: 8, perDay: 80 },
  assess: { perMinute: 3, perDay: 30 },
} as const;

export function checkMissionLimit(uid: string, kind: 'task' | 'assess', now = Date.now()) {
  const limit = MISSION_LIMITS[kind];
  const key = `${uid}:${kind}`;
  const recent = (missionMinute.get(key) ?? []).filter((t) => now - t < 60_000);
  if (recent.length >= limit.perMinute) throw new MinoError('rate_limited', `mission ${kind} per-minute`);
  const today = new Date(now).toISOString().slice(0, 10);
  const d = missionDay.get(key);
  const count = d?.date === today ? d.count : 0;
  if (count >= limit.perDay) throw new MinoError('rate_limited', `mission ${kind} per-day`);
  missionMinute.set(key, [...recent, now]);
  missionDay.set(key, { date: today, count: count + 1 });
}

/**
 * Writing Studio board checks: a lesson has dozens of one-sentence answers to check, each one small call. They used to share the
 * student's Mino chat allowance (8 a minute, 150 a day), so a few lessons used it all up and the next board check, or the next
 * essay assessment, failed as "unavailable". They have their own limit, and never use the chat or essay allowance.
 */
const chartMinute = new Map<string, number[]>();
const chartDay = new Map<string, { date: string; count: number }>();
export const CHART_ANSWER_LIMITS = { perMinute: 20, perDay: 400 } as const;

export function checkChartAnswerLimit(uid: string, now = Date.now()) {
  const recent = (chartMinute.get(uid) ?? []).filter((t) => now - t < 60_000);
  if (recent.length >= CHART_ANSWER_LIMITS.perMinute) throw new MinoError('rate_limited', 'chart-answer per-minute');
  const today = new Date(now).toISOString().slice(0, 10);
  const d = chartDay.get(uid);
  const count = d?.date === today ? d.count : 0;
  if (count >= CHART_ANSWER_LIMITS.perDay) throw new MinoError('rate_limited', 'chart-answer per-day');
  chartMinute.set(uid, [...recent, now]);
  chartDay.set(uid, { date: today, count: count + 1 });
}

/** "Improved version" of a learner's answer: a long, costly call, made once per answer after the learner's own corrections. */
const improveMinute = new Map<string, number[]>();
const improveDay = new Map<string, { date: string; count: number }>();
export const IMPROVE_LIMITS = { perMinute: 4, perDay: 40 } as const;

export function checkImproveLimit(uid: string, now = Date.now()) {
  const recent = (improveMinute.get(uid) ?? []).filter((t) => now - t < 60_000);
  if (recent.length >= IMPROVE_LIMITS.perMinute) throw new MinoError('rate_limited', 'improve per-minute');
  const today = new Date(now).toISOString().slice(0, 10);
  const d = improveDay.get(uid);
  const count = d?.date === today ? d.count : 0;
  if (count >= IMPROVE_LIMITS.perDay) throw new MinoError('rate_limited', 'improve per-day');
  improveMinute.set(uid, [...recent, now]);
  improveDay.set(uid, { date: today, count: count + 1 });
}
