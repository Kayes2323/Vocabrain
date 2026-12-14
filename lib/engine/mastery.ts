import type { BrainWord, WordStatus } from '@/lib/models';
import { isDue, isWeakWord } from './brain';

/**
 * Mastery ("আয়ত্ত") of one word has three pillars, matching how the status is derived in brain.ts:
 *   recall   — the memory stage, built up over weeks of spaced recall (full at stage 5)
 *   writing  — the student has used the word correctly in their own writing
 *   speaking — the student has used the word correctly in their own speaking
 * A word is mastered only when all three are complete (the same rule as `deriveStatus`).
 */
export interface WordMastery {
  /** 0–1 memory-stage progress. */
  recall: number;
  writing: boolean;
  speaking: boolean;
  /** 0–100: recall is half, writing and speaking a quarter each. */
  percent: number;
  /** What would move this word forward most, or null when it is mastered. */
  next: 'recall' | 'writing' | 'speaking' | null;
}

export const MASTERY_FULL_STAGE = 5;

export function wordMastery(w: Pick<BrainWord, 'stage' | 'writingUsageCount' | 'speakingUsageCount'>): WordMastery {
  const recall = Math.min(Math.max(w.stage, 0), MASTERY_FULL_STAGE) / MASTERY_FULL_STAGE;
  const writing = w.writingUsageCount > 0;
  const speaking = w.speakingUsageCount > 0;
  const percent = Math.round(recall * 50 + (writing ? 25 : 0) + (speaking ? 25 : 0));
  // Memory comes first; once it is warm (stage 2+), using the word is what makes it stick.
  const next = recall < 1 && w.stage < 2 ? 'recall' : !writing ? 'writing' : !speaking ? 'speaking' : recall < 1 ? 'recall' : null;
  return { recall, writing, speaking, percent, next };
}

/** The four stages a student sees (the six internal statuses are kept for scheduling). */
export type JourneyStage = 'new' | 'learning' | 'strong' | 'mastered';
export const JOURNEY_STAGES: JourneyStage[] = ['new', 'learning', 'strong', 'mastered'];

const STAGE_OF: Record<WordStatus, JourneyStage> = {
  new: 'new',
  learning: 'learning',
  recalling: 'learning',
  active: 'strong',
  strong: 'strong',
  mastered: 'mastered',
};
export const journeyStage = (w: Pick<BrainWord, 'status'>): JourneyStage => STAGE_OF[w.status];

export function journeyCounts(words: BrainWord[]): Record<JourneyStage, number> {
  const counts: Record<JourneyStage, number> = { new: 0, learning: 0, strong: 0, mastered: 0 };
  words.forEach((w) => (counts[journeyStage(w)] += 1));
  return counts;
}

/** Whole-vocabulary mastery: the average of every word's percent. */
export function brainMastery(words: BrainWord[]): number {
  if (words.length === 0) return 0;
  return Math.round(words.reduce((sum, w) => sum + wordMastery(w).percent, 0) / words.length);
}

/** Rough minutes for today's recall: about 25 seconds a word, at least one minute. */
export const recallMinutes = (dueCount: number) => Math.max(1, Math.round((dueCount * 25) / 60));

/**
 * Notebook order: words to review today first (the ones missed last time at the very top), then the rest,
 * newest first inside each group.
 */
export function sortForNotebook(words: BrainWord[], now = new Date()): BrainWord[] {
  const rank = (w: BrainWord) => (isDue(w, now) ? (isWeakWord(w) ? 0 : 1) : 2);
  return [...words].sort((a, b) => rank(a) - rank(b) || b.createdAt.localeCompare(a.createdAt));
}
