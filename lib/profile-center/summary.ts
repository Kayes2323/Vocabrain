/**
 * What the Profile screens show, worked out from the student's own saved profile and nothing else. Every number here is a count
 * of something that really happened (a lesson completed, a passage read, a mistake logged); a field the student never filled in
 * stays `undefined` so the screen can offer a setup step instead of an invented value.
 */
import type { UserProfile } from '@/lib/models';
import type { IELTSSkill } from '@/lib/constants';
import { getErrorCode } from '@/lib/learning/error-codes';

const SKILLS: IELTSSkill[] = ['listening', 'reading', 'writing', 'speaking'];

export type CompletionKey = 'name' | 'language' | 'ieltsGoal' | 'startingPoint' | 'abroadGoal';

/** The five things Mino can actually measure about a profile. Only real, checkable fields count. */
export function profileCompletion(profile: UserProfile, hasAccountName: boolean): { done: number; total: number; missing: CompletionKey[] } {
  const checks: [CompletionKey, boolean][] = [
    ['name', Boolean(profile.displayName?.trim()) || hasAccountName],
    ['language', Boolean(profile.language)],
    ['ieltsGoal', profile.ielts.targetBand !== undefined || Boolean(profile.ielts.targetUnsure)],
    ['startingPoint', Boolean(profile.ielts.diagnostic) || Object.keys(profile.ielts.currentBands).length > 0],
    ['abroadGoal', Boolean(profile.abroad.degreeLevel || profile.abroad.subject || (profile.abroad.preferredCountryCodes?.length ?? 0) > 0)],
  ];
  return { done: checks.filter(([, ok]) => ok).length, total: checks.length, missing: checks.filter(([, ok]) => !ok).map(([k]) => k) };
}

/** Whole days from `now` to the test date (0 = today, negative = it has passed). Undefined without a date. */
export function daysUntilTest(testDate: string | undefined, now: Date): number | undefined {
  if (!testDate) return undefined;
  const t = new Date(`${testDate.slice(0, 10)}T00:00:00`);
  if (Number.isNaN(t.getTime())) return undefined;
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((t.getTime() - today.getTime()) / 86_400_000);
}

export interface SkillActivity {
  skill: IELTSSkill;
  /** The student's latest estimate for this skill (a self-check or a calculator result), when there is one. */
  estimate?: number;
  /** How many things they did in this skill, counted from stored records. */
  done: number;
  /** What `done` counts, for the screen's wording. */
  unit: 'lessons' | 'passages' | 'practices' | 'tasks';
}

/** Per-skill counts. Speaking has no record of its own in the profile, so only daily-plan tasks marked done count. */
export function skillActivity(profile: UserProfile): SkillActivity[] {
  const lessonsDone = Object.values(profile.listening.lessons).filter((l) => l.completedAt).length;
  const passages = profile.study.readPassages?.length ?? 0;
  const writing = profile.writingStudio.practice.length + profile.writingStudio.exams.length;
  const tasks = profile.study.completedTasks;
  const counts: Record<IELTSSkill, Pick<SkillActivity, 'done' | 'unit'>> = {
    listening: { done: lessonsDone + (tasks.listening ?? 0), unit: lessonsDone > 0 ? 'lessons' : 'tasks' },
    reading: { done: passages + (tasks.reading ?? 0), unit: passages > 0 ? 'passages' : 'tasks' },
    writing: { done: writing + (tasks.writing ?? 0), unit: writing > 0 ? 'practices' : 'tasks' },
    speaking: { done: tasks.speaking ?? 0, unit: 'tasks' },
  };
  return SKILLS.map((skill) => ({ skill, estimate: profile.ielts.currentBands[skill], ...counts[skill] }));
}

export interface Weakness {
  code: string;
  skill: string;
  label: string;
  occurrences: number;
}

/** The recurring mistakes still being revised, most frequent first. Empty when the student has none logged. */
export function weakAreas(profile: UserProfile, limit = 4): Weakness[] {
  return Object.values(profile.revision?.items ?? {})
    .filter((i) => i.status === 'active')
    .sort((a, b) => b.occurrences - a.occurrences || a.code.localeCompare(b.code))
    .slice(0, limit)
    .map((i) => ({ code: i.code, skill: i.skill, label: getErrorCode(i.code)?.bn ?? i.code, occurrences: i.occurrences }));
}

export interface ActivityTotals {
  lessons: number;
  mockTests: number;
  passagesRead: number;
  wordsSaved: number;
  writingPractices: number;
  listeningLessons: number;
  /** Local dates (newest first) on which the student finished something from the daily plan. */
  recentDays: { date: string; tasks: number }[];
  lastActiveDate?: string;
}

export function activityTotals(profile: UserProfile, recentLimit = 7): ActivityTotals {
  const days = Object.entries(profile.study.days)
    .map(([date, log]) => ({ date, tasks: log.done.length }))
    .filter((d) => d.tasks > 0)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, recentLimit);
  return {
    lessons: Object.keys(profile.foundation.lessons).length + Object.keys(profile.writingStudio.lessons).length,
    mockTests: profile.study.mockTestsCompleted,
    passagesRead: profile.study.readPassages?.length ?? 0,
    wordsSaved: profile.vocabulary.savedWordIds.length,
    writingPractices: profile.writingStudio.practice.length + profile.writingStudio.exams.length,
    listeningLessons: Object.values(profile.listening.lessons).filter((l) => l.completedAt).length,
    recentDays: days,
    lastActiveDate: profile.study.lastActiveDate,
  };
}

/** True when there is nothing at all to show on the activity screen. */
export const hasNoActivity = (a: ActivityTotals): boolean =>
  a.lessons + a.mockTests + a.passagesRead + a.wordsSaved + a.writingPractices + a.listeningLessons === 0 && a.recentDays.length === 0;
