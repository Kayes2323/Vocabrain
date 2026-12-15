/**
 * Revision engine: one item per recurring weakness (an error code from lib/learning/error-codes.ts), revisited on a spaced schedule
 * of 1, 3, 7, 14 and 30 days. A weakness counts as mastered only after two consecutive independent successes (no hint, no reveal),
 * on different days so it cannot be crammed in one sitting. A failure steps the schedule back; the same error showing up in new
 * work reopens a mastered item. Everything is a pure function of stored progress, so it is deterministic and testable.
 */
import type { ISODate } from '@/lib/models/common';
import type { RevisionItem, RevisionProgress, RevisionPhrase } from '@/lib/models/profile';
import { getErrorCode } from './error-codes';

export const REVISION_INTERVALS_DAYS = [1, 3, 7, 14, 30] as const;
/** Consecutive independent successes (on different days) needed to call a weakness mastered. */
export const MASTERY_SUCCESSES = 2;
const DAY_MS = 24 * 60 * 60 * 1000;

export const emptyRevision = (): RevisionProgress => ({ items: {}, schemaVersion: 1 });

const addDays = (iso: ISODate, days: number): ISODate => new Date(new Date(iso).getTime() + days * DAY_MS).toISOString();
const sameDay = (a: ISODate, b: ISODate) => a.slice(0, 10) === b.slice(0, 10);

/** Notes that these error codes appeared in a separate answer or attempt. Unknown codes are ignored. */
export function noteErrors(progress: RevisionProgress | undefined, codes: string[], at: ISODate): RevisionProgress {
  const base = progress ?? emptyRevision();
  const items = { ...base.items };
  for (const code of new Set(codes)) {
    const def = getErrorCode(code);
    if (!def) continue;
    const prev = items[code];
    if (!prev) {
      items[code] = { code, skill: def.skill, firstSeenAt: at, lastSeenAt: at, occurrences: 1, step: 0, dueAt: addDays(at, REVISION_INTERVALS_DAYS[0]), consecutiveIndependent: 0, status: 'active' };
    } else if (prev.status === 'mastered') {
      // It came back in new work: it was not really mastered. Start the schedule again.
      items[code] = { ...prev, lastSeenAt: at, occurrences: prev.occurrences + 1, step: 0, dueAt: addDays(at, REVISION_INTERVALS_DAYS[0]), consecutiveIndependent: 0, status: 'active', masteredAt: undefined, reopenedAt: at };
    } else {
      items[code] = { ...prev, lastSeenAt: at, occurrences: prev.occurrences + 1 };
    }
  }
  return { ...base, items };
}

/** Items to revise now, most overdue first. Mastered items are never due. Screens pass minOccurrences = 2 so only a repeated weakness is revised, never a one-off slip. */
export function dueItems(progress: RevisionProgress | undefined, now: ISODate, minOccurrences = 1): RevisionItem[] {
  return Object.values(progress?.items ?? {})
    .filter((i) => i.status === 'active' && i.occurrences >= minOccurrences && i.dueAt <= now)
    .sort((a, b) => a.dueAt.localeCompare(b.dueAt));
}

export type RevisionOutcome = 'success' | 'fail' | 'unsure';

/**
 * Records one revision attempt.
 *  - success + independent: counts toward mastery and moves to the next interval.
 *  - success with help: no credit, try again tomorrow.
 *  - fail: back one interval, streak reset, try again tomorrow.
 *  - unsure (the answer could not be checked): nothing changes except that it stays due tomorrow. No evidence, no score.
 */
export function recordRevision(progress: RevisionProgress, code: string, outcome: RevisionOutcome, independent: boolean, at: ISODate): RevisionProgress {
  const item = progress.items[code];
  if (!item || item.status === 'mastered') return progress;
  let next: RevisionItem = { ...item, lastAttemptAt: at, lastOutcome: outcome };
  if (outcome === 'success' && independent) {
    // A second success on the same day adds nothing: spacing is the point.
    const sameDayRepeat = item.lastSuccessAt !== undefined && sameDay(item.lastSuccessAt, at);
    if (sameDayRepeat) return { ...progress, items: { ...progress.items, [code]: next } };
    const streak = item.consecutiveIndependent + 1;
    next = { ...next, lastSuccessAt: at, consecutiveIndependent: streak };
    if (streak >= MASTERY_SUCCESSES) {
      next = { ...next, status: 'mastered', masteredAt: at, step: REVISION_INTERVALS_DAYS.length - 1, dueAt: addDays(at, REVISION_INTERVALS_DAYS[REVISION_INTERVALS_DAYS.length - 1]) };
    } else {
      const step = Math.min(item.step + 1, REVISION_INTERVALS_DAYS.length - 1);
      next = { ...next, step, dueAt: addDays(at, REVISION_INTERVALS_DAYS[step]) };
    }
  } else if (outcome === 'fail') {
    const step = Math.max(item.step - 1, 0);
    next = { ...next, step, consecutiveIndependent: 0, dueAt: addDays(at, REVISION_INTERVALS_DAYS[0]) };
  } else {
    // Success with help, or unsure: no credit, and no penalty. Come back tomorrow.
    next = { ...next, dueAt: addDays(at, REVISION_INTERVALS_DAYS[0]) };
  }
  return { ...progress, items: { ...progress.items, [code]: next } };
}

export interface RevisionSummary {
  total: number;
  active: number;
  mastered: number;
  dueNow: number;
}

export function revisionSummary(progress: RevisionProgress | undefined, now: ISODate): RevisionSummary {
  const all = Object.values(progress?.items ?? {});
  return { total: all.length, active: all.filter((i) => i.status === 'active').length, mastered: all.filter((i) => i.status === 'mastered').length, dueNow: dueItems(progress, now).length };
}

/** Feeds a handed-in answer's error codes into revision. Ungraded answers carry no reliable codes, so they add nothing. */
export function withRevisionFromAnswer<P extends { revision?: RevisionProgress }>(profile: P, errorCodes: string[], graded: boolean, at: ISODate): P {
  if (!graded || errorCodes.length === 0) return profile;
  return { ...profile, revision: noteErrors(profile.revision, errorCodes, at) };
}

const normText = (s: string) =>
  s
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(/[^a-z0-9' ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/**
 * Checks a learner's rewrite of one of their own earlier mistakes against the correction Mino gave for it. A match (ignoring case and
 * punctuation) is a success. Anything else is "unsure", not "wrong": a different correction can be just as good, and without a
 * checker we cannot say so, so no credit is given and no penalty either.
 */
export function checkRevisionAnswer(correction: string, typed: string): 'success' | 'unsure' {
  const want = normText(correction);
  const got = normText(typed);
  if (!want || !got) return 'unsure';
  return got === want || got.includes(want) ? 'success' : 'unsure';
}

/** The learner's own earlier mistakes for one error code, newest first, each with Mino's correction. */
export function exercisesFor(code: string, mistakes: { quote: string; fix: string; code?: string }[], limit = 3): { quote: string; fix: string }[] {
  const seen = new Set<string>();
  const out: { quote: string; fix: string }[] = [];
  for (const m of [...mistakes].reverse()) {
    if (m.code !== code || !m.quote.trim() || !m.fix.trim() || seen.has(m.quote)) continue;
    seen.add(m.quote);
    out.push({ quote: m.quote, fix: m.fix });
    if (out.length >= limit) break;
  }
  return out;
}

const PHRASES_CAP = 40;
const SEEN_CAP = 60;

/**
 * Counts one finished, assessed attempt (a mock Writing or Speaking result) exactly once: its error codes feed revision and its
 * flagged phrases become revision exercises. Reopening the same result does nothing.
 */
export function noteAttemptOnce(progress: RevisionProgress | undefined, attemptId: string, mistakes: { quote: string; fix: string; code?: string }[], at: ISODate): RevisionProgress {
  const base = progress ?? emptyRevision();
  if (base.seen?.includes(attemptId)) return base;
  const coded = mistakes.filter((m) => m.code && getErrorCode(m.code));
  const withErrors = noteErrors(base, coded.map((m) => m.code as string), at);
  const known = new Set((withErrors.phrases ?? []).map((p) => `${p.code}|${p.quote}`));
  const added: RevisionPhrase[] = coded
    .filter((m) => m.quote.trim() && m.fix.trim() && !known.has(`${m.code}|${m.quote}`))
    .map((m) => ({ code: m.code as string, quote: m.quote, fix: m.fix, at }));
  return {
    ...withErrors,
    phrases: [...(withErrors.phrases ?? []), ...added].slice(-PHRASES_CAP),
    seen: [...(withErrors.seen ?? []), attemptId].slice(-SEEN_CAP),
  };
}
