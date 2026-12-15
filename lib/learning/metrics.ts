/**
 * Four separate progress measures. They are never blended into one number, because "I did it", "I got it right", "I did it without
 * help" and "I still remember it" are different questions. Each one is null when there is no evidence yet (never a made-up zero).
 */
import type { UserProfile } from '@/lib/models/profile';
import { revisionSummary } from './revision';

export interface FourMetrics {
  /** What the learner has done: counts only, no judgement. */
  completion: { lessons: number; submissions: number; gradedExams: number };
  /** How good the work was: mean of the latest graded Writing bands, and of recent objective test percentages when given. */
  accuracy: { writingBand: number | null; writingSamples: number; testPercent: number | null; testSamples: number };
  /** How much was done without help: own corrections made before the improved version, and revision successes without a hint. */
  independence: { selfCorrectedShare: number | null; selfCorrectedOf: number; revisionIndependentShare: number | null; revisionAttempts: number };
  /** What has stayed learned: weaknesses mastered after spaced revision. */
  retention: { mastered: number; tracked: number; dueNow: number; masteredShare: number | null };
}

const mean = (xs: number[]) => (xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 10) / 10 : null);

export function deriveFourMetrics(profile: UserProfile, now: string, opts: { recentTestPercents?: number[] } = {}): FourMetrics {
  const ws = profile.writingStudio;
  const submissions = ws.submissions ?? [];
  const graded = submissions.filter((s) => s.graded && s.band !== null);
  const latestBands = graded.slice(-5).map((s) => s.band as number);

  // Own corrections: only counted for graded answers that had something to correct (their error list is not empty).
  const hadFlags = submissions.filter((s) => s.graded && s.errorCodes.length > 0);
  const selfCorrected = hadFlags.filter((s) => (s.corrections?.length ?? 0) > 0);

  const items = Object.values(profile.revision?.items ?? {});
  const attempted = items.filter((i) => i.lastOutcome !== undefined);
  const independentSuccesses = attempted.filter((i) => i.lastOutcome === 'success' && i.consecutiveIndependent > 0 || i.status === 'mastered');
  const sum = revisionSummary(profile.revision, now);
  const tests = (opts.recentTestPercents ?? []).slice(-5);

  return {
    completion: {
      lessons: Object.keys(ws.lessons).length,
      submissions: submissions.length,
      gradedExams: ws.exams.filter((e) => e.graded !== false).length,
    },
    accuracy: { writingBand: mean(latestBands), writingSamples: latestBands.length, testPercent: tests.length ? Math.round(mean(tests)!) : null, testSamples: tests.length },
    independence: {
      selfCorrectedShare: hadFlags.length ? Math.round((selfCorrected.length / hadFlags.length) * 100) : null,
      selfCorrectedOf: hadFlags.length,
      revisionIndependentShare: attempted.length ? Math.round((independentSuccesses.length / attempted.length) * 100) : null,
      revisionAttempts: attempted.length,
    },
    retention: { mastered: sum.mastered, tracked: sum.total, dueNow: sum.dueNow, masteredShare: sum.total ? Math.round((sum.mastered / sum.total) * 100) : null },
  };
}
