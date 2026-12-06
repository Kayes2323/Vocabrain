import type { BrainWord } from '@/lib/models';
import type { MissionMetrics, MissionSkill, MissionTask, MissionWordInput } from '@/lib/mission/types';
import { isWeakWord } from './brain';
import { containsWord } from './recall';

export const MISSION_SIZE = 5;
export const MISSION_MIN_WORDS = 3;
export const MISSION_WRITING_MIN_WORDS = 40;
export const MISSION_SPEAKING_MIN_WORDS = 40;
/** The least Mino needs to check an answer at all (below this, the student is asked to record again or fix what Mino heard). */
export const MISSION_WRITING_MIN_CHECK = 20;
export const MISSION_SPEAKING_MIN_CHECK = 20;
/** Part 2 style timing: one minute to prepare, up to two minutes to speak. */
export const MISSION_PREP_SECONDS = 60;
export const MISSION_SPEAK_SECONDS = 120;

export const toMissionWord = (w: BrainWord): MissionWordInput => ({ word: w.word, lemma: w.lemma, meaning: w.meaning || w.meaningBn || '', partOfSpeech: w.partOfSpeech });

const usageOf = (w: BrainWord, skill: MissionSkill) => (skill === 'writing' ? w.writingUsageCount : w.speakingUsageCount);

/**
 * Which words today's mission uses (up to five). Words the student can already recall but has not yet used in this skill
 * come first: that is the step that turns a remembered word into one they can use. Then words they keep missing (using
 * them in context helps), then the newest saved words. `focusId` (a word the student opened) always comes first.
 */
export function pickMissionWords(words: BrainWord[], skill: MissionSkill, focusId?: string | null): BrainWord[] {
  const rank = (w: BrainWord) => {
    const recalled = w.successfulRecallCount > 0;
    const unused = usageOf(w, skill) === 0;
    return recalled && unused ? 0 : isWeakWord(w) ? 1 : recalled ? 2 : 3;
  };
  const sorted = [...words].sort((a, b) => rank(a) - rank(b) || usageOf(a, skill) - usageOf(b, skill) || b.stage - a.stage || b.createdAt.localeCompare(a.createdAt));
  const focus = focusId ? sorted.find((w) => w.id === focusId) : undefined;
  const picked = focus ? [focus, ...sorted.filter((w) => w.id !== focus.id)] : sorted;
  return picked.slice(0, MISSION_SIZE);
}

/** Which skill the student should do next: the one most of today's words have not been used in yet. */
export function recommendedSkill(words: BrainWord[]): MissionSkill {
  const pool = pickMissionWords(words, 'writing');
  const missingWriting = pool.filter((w) => w.writingUsageCount === 0).length;
  const missingSpeaking = pool.filter((w) => w.speakingUsageCount === 0).length;
  return missingSpeaking > missingWriting ? 'speaking' : 'writing';
}

/** Which of the mission words appear in the student's text (any normal form), checked by rules, not by AI. */
export const wordsPresent = (text: string, words: MissionWordInput[]): Record<string, boolean> =>
  Object.fromEntries(words.map((w) => [w.lemma, containsWord(text, w.lemma)]));

// ---- Tasks when Mino cannot write one (offline, busy, or a guest): fixed, exam-style, always usable.
const WRITING_FALLBACKS: MissionTask[] = [
  { instruction: 'Write a short paragraph (about 80 words) about a time when something changed in your life, and how you felt about it.', points: [] },
  { instruction: 'Write a short paragraph (about 80 words) about a problem in your city or country and what could be done about it.', points: [] },
  { instruction: 'Write a short story (about 80 words) about a decision someone had to make and what happened next.', points: [] },
];
const SPEAKING_FALLBACKS: MissionTask[] = [
  { instruction: 'Describe a time when you had to solve a difficult problem.', points: ['what the problem was', 'what you did about it', 'who helped you, if anyone', 'and explain how you felt afterwards'] },
  { instruction: 'Describe a place you visited that left a strong impression on you.', points: ['where it was', 'when you went there', 'what you did there', 'and explain why it stayed in your memory'] },
  { instruction: 'Describe a time when you changed your mind about something.', points: ['what you thought before', 'what made you change your mind', 'what you thought afterwards', 'and explain why the change mattered'] },
];

export function fallbackTask(skill: MissionSkill, words: MissionWordInput[]): MissionTask {
  const seed = [...words.map((w) => w.lemma).join('')].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 9973, 7);
  const list = skill === 'writing' ? WRITING_FALLBACKS : SPEAKING_FALLBACKS;
  return list[seed % list.length];
}

// ---- Speaking evidence the app can measure itself (the browser transcript plus the clock).
const FILLER = /\b(um+|uh+|er+m?|erm|ah+|hmm+|you know|i mean)\b/gi;

/** Below this, a words-per-minute figure would be noise (a few seconds of speech), so it is not reported. */
export const MIN_SECONDS_FOR_PACE = 10;

export function speakingMetrics(text: string, seconds: number): MissionMetrics {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  if (seconds <= 0) return { words };
  const fillers = (text.match(FILLER) ?? []).length;
  return { words, seconds: Math.round(seconds), ...(seconds >= MIN_SECONDS_FOR_PACE ? { wpm: Math.round((words / seconds) * 60) } : {}), fillers };
}

export const writingMetrics = (text: string): MissionMetrics => ({ words: text.trim().split(/\s+/).filter(Boolean).length });
