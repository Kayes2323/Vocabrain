import { IELTS_SKILLS, type IELTSSkill } from '@/lib/constants';
import { rawToBand } from '@/lib/ielts/scoring';
import { overallBand } from './ielts';

/**
 * Pure logic for the Band Score Calculator & Planner. No React, no storage.
 * Overall rounding lives in overallBand (lib/engine/ielts.ts); this file only
 * adds validation, raw-score estimates, target routes and deterministic insights.
 */

export type Scores = Record<IELTSSkill, number>;
export type RawKind = 'listening' | 'academic-reading' | 'general-reading';

export const MIN_BAND = 0;
export const MAX_BAND = 9;

/** A valid IELTS band: 0–9 in steps of 0.5. */
export function isValidBand(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= MIN_BAND && value <= MAX_BAND && Number.isInteger(value * 2);
}

/** Parses typed input ("6.5", "6,5"). Returns undefined for anything that is not a valid band. */
export function parseBand(input: string): number | undefined {
  const n = Number(input.trim().replace(',', '.'));
  return input.trim() !== '' && isValidBand(n) ? n : undefined;
}

/** Overall band for four known scores. Wraps overallBand so callers get a number. */
export function overallOf(scores: Scores): number {
  return overallBand(scores) as number;
}

/** A whole number of correct answers out of 40, or undefined if the input is not one. */
export function parseRaw(input: string): number | undefined {
  if (!/^\d{1,2}$/.test(input.trim())) return undefined;
  const n = Number(input.trim());
  return n >= 0 && n <= 40 ? n : undefined;
}

/** Estimated band for correct answers out of 40. An estimate: tables vary a little by test version. */
export function estimateFromRaw(kind: RawKind, raw: number): number {
  return kind === 'listening' ? rawToBand('listening', raw) : rawToBand('reading', raw, kind === 'academic-reading' ? 'academic' : 'general');
}

/** The standard IELTS band descriptor names. */
export function bandLevel(band: number): 'expert' | 'veryGood' | 'good' | 'competent' | 'modest' | 'limited' | 'extremelyLimited' | 'intermittent' | 'nonUser' | 'notAttempted' {
  if (band >= 9) return 'expert';
  if (band >= 8) return 'veryGood';
  if (band >= 7) return 'good';
  if (band >= 6) return 'competent';
  if (band >= 5) return 'modest';
  if (band >= 4) return 'limited';
  if (band >= 3) return 'extremelyLimited';
  if (band >= 2) return 'intermittent';
  if (band >= 1) return 'nonUser';
  return 'notAttempted';
}

export const TARGET_BANDS = [6, 6.5, 7, 7.5, 8, 8.5, 9] as const;

export interface TargetRoute {
  /** Increase per skill (0 = unchanged), in IELTS_SKILLS order. */
  raises: Scores;
  scores: Scores;
  overall: number;
  totalRaise: number;
  skillsChanged: number;
}

/**
 * Realistic ways to reach a target overall by raising skills (never lowering).
 * Several routes are returned on purpose: no single skill is "the" answer.
 * Routes are ranked by fewest skills touched, then smallest total raise.
 */
export function targetRoutes(current: Scores, target: number, limit = 5): TargetRoute[] {
  if (overallOf(current) >= target) return [];
  const steps = (from: number) => {
    const list: number[] = [];
    for (let v = from; v <= Math.min(MAX_BAND, from + 2); v += 0.5) list.push(v);
    return list;
  };
  const [l, r, w, s] = IELTS_SKILLS.map((k) => steps(current[k]));
  const found: TargetRoute[] = [];
  for (const a of l) for (const b of r) for (const c of w) for (const d of s) {
    const scores: Scores = { listening: a, reading: b, writing: c, speaking: d };
    const overall = overallOf(scores);
    if (overall < target) continue;
    const raises = Object.fromEntries(IELTS_SKILLS.map((k) => [k, scores[k] - current[k]])) as Scores;
    const totalRaise = IELTS_SKILLS.reduce((n, k) => n + raises[k], 0);
    found.push({ raises, scores, overall, totalRaise, skillsChanged: IELTS_SKILLS.filter((k) => raises[k] > 0).length });
  }
  // A route is only useful if every raise is needed: dropping any one raise by a step must miss the target.
  const minimal = found.filter((route) => IELTS_SKILLS.every((k) => route.raises[k] === 0 || overallOf({ ...route.scores, [k]: route.scores[k] - 0.5 }) < target));
  minimal.sort((x, y) => x.skillsChanged - y.skillsChanged || x.totalRaise - y.totalRaise || y.scores.writing - x.scores.writing);
  // Keep routes that differ in which skills they touch, so the list shows real alternatives.
  const seen = new Set<string>();
  const picked: TargetRoute[] = [];
  for (const route of minimal) {
    const shape = IELTS_SKILLS.map((k) => (route.raises[k] > 0 ? 1 : 0)).join('');
    const key = `${shape}:${route.totalRaise}`;
    if (seen.has(key)) continue;
    seen.add(key);
    picked.push(route);
    if (picked.length >= limit) break;
  }
  return picked;
}

export interface SkillInsight {
  skill: IELTSSkill;
  band: number;
  /** Overall target minus this skill's band; positive means the skill sits below the target. */
  gapToTarget: number | undefined;
  belowTarget: boolean;
  isLowest: boolean;
  isHighest: boolean;
  level: ReturnType<typeof bandLevel>;
}

/** Transparent rules only: lowest / highest skill and each skill's distance from the target. */
export function skillInsights(scores: Scores, target?: number): SkillInsight[] {
  const values = IELTS_SKILLS.map((k) => scores[k]);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const spread = max > min;
  return IELTS_SKILLS.map((skill) => ({
    skill,
    band: scores[skill],
    gapToTarget: target === undefined ? undefined : target - scores[skill],
    belowTarget: target !== undefined && scores[skill] < target,
    isLowest: spread && scores[skill] === min,
    isHighest: spread && scores[skill] === max,
    level: bandLevel(scores[skill]),
  }));
}

/** What raising one skill by `step` does to the overall, for the what-if display. */
export function overallAfterChange(scores: Scores, skill: IELTSSkill, to: number): { before: number; after: number; delta: number } {
  const before = overallOf(scores);
  const after = overallOf({ ...scores, [skill]: to });
  return { before, after, delta: after - before };
}
