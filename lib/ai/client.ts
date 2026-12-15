import { auth } from '@/lib/firebase';
import type { MinoAskRequest, MinoAskResponse } from './types';

/**
 * Browser-side entry point to Mino. All AI calls go through /api/mino with
 * the student's Firebase ID token; the server derives the UID from it.
 */
export async function askMino(request: MinoAskRequest): Promise<MinoAskResponse> {
  const user = auth?.currentUser;
  if (!user) return { ok: false, error: 'unauthenticated' };
  try {
    const token = await user.getIdToken();
    const res = await fetch('/api/mino', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(request),
    });
    const body = (await res.json().catch(() => null)) as MinoAskResponse | null;
    return body ?? { ok: false, error: 'unavailable' };
  } catch {
    return { ok: false, error: 'unavailable' };
  }
}

/** Asks Mino to assess a submitted Writing/Speaking attempt (signed-in students only). */
export async function assessSession(
  sessionId: string,
  language: 'en' | 'bn',
): Promise<{ ok: true; feedback: import('@/lib/ielts').ProductiveFeedback } | { ok: false; error: import('./types').MinoErrorCode }> {
  const user = auth?.currentUser;
  if (!user) return { ok: false, error: 'unauthenticated' };
  try {
    const token = await user.getIdToken();
    const res = await fetch('/api/mino/assess', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ sessionId, language }),
    });
    return (await res.json().catch(() => ({ ok: false, error: 'unavailable' }))) as never;
  } catch {
    return { ok: false, error: 'unavailable' };
  }
}

/** Mino Writing Studio: real assessment of one practice answer (signed-in students only). */
export async function writingStudioFeedback(
  input: { task: 1 | 2; prompt: string; minWords: number; chart?: { caption: string; headers: string[]; rows: string[][] }; skillFocus?: string; checkScope?: 'full' | 'overview-only' | 'paragraph-only' | 'introduction-only' },
  text: string,
  language: 'en' | 'bn',
): Promise<{ ok: true; feedback: import('@/lib/ielts').TaskFeedback } | { ok: false; error: import('./types').MinoErrorCode }> {
  const user = auth?.currentUser;
  if (!user) return { ok: false, error: 'unauthenticated' };
  try {
    const token = await user.getIdToken();
    const res = await fetch('/api/mino/writing-studio-feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ ...input, text, language }),
    });
    return (await res.json().catch(() => ({ ok: false, error: 'unavailable' }))) as never;
  } catch {
    return { ok: false, error: 'unavailable' };
  }
}

/** Mino writes an improved version of the learner's own answer, after their own corrections (signed-in students only). */
export async function writingImprove(input: {
  task: 1 | 2;
  prompt: string;
  chartText?: string;
  original: string;
  corrections: { original: string; fixed: string }[];
  language: 'en' | 'bn';
}): Promise<{ ok: true; improved: import('./server/assess/improve').ImprovedComposition } | { ok: false; error: import('./types').MinoErrorCode }> {
  const user = auth?.currentUser;
  if (!user) return { ok: false, error: 'unauthenticated' };
  try {
    const token = await user.getIdToken();
    const res = await fetch('/api/mino/writing-improve', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(input),
    });
    return (await res.json().catch(() => ({ ok: false, error: 'unavailable' }))) as never;
  } catch {
    return { ok: false, error: 'unavailable' };
  }
}

/** Mino checks one Writing Studio Visual Analysis Board answer (signed-in students only). */
export async function assessChartAnswer(input: {
  lessonId: string;
  stepId: string;
  chartId: string;
  chartTitle: string;
  chartUnit: string;
  questionId: string;
  question: string;
  requiredLanguage: 'bn-or-en' | 'en';
  referenceAnswer: string;
  acceptableAlternatives: string[];
  evaluationCriteria: string[];
  learnerAnswer: string;
}): Promise<{ ok: true; feedback: import('./server/assess/chart-answer').ChartAnswerFeedback } | { ok: false; error: import('./types').MinoErrorCode }> {
  const user = auth?.currentUser;
  if (!user) return { ok: false, error: 'unauthenticated' };
  try {
    const token = await user.getIdToken();
    const res = await fetch('/api/mino/chart-answer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(input),
    });
    return (await res.json().catch(() => ({ ok: false, error: 'unavailable' }))) as never;
  } catch {
    return { ok: false, error: 'unavailable' };
  }
}

/** Mino's feedback on a student's own Foundation sentence. */
export async function foundationFeedback(
  lessonId: string,
  exerciseId: string,
  text: string,
  language: 'en' | 'bn',
): Promise<{ ok: true; feedback: import('./server/assess/foundation').FoundationFeedback } | { ok: false; error: import('./types').MinoErrorCode }> {
  const user = auth?.currentUser;
  if (!user) return { ok: false, error: 'unauthenticated' };
  try {
    const token = await user.getIdToken();
    const res = await fetch('/api/mino/foundation-feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ lessonId, exerciseId, text, language }),
    });
    return (await res.json().catch(() => ({ ok: false, error: 'unavailable' }))) as never;
  } catch {
    return { ok: false, error: 'unavailable' };
  }
}

/** Mino's feedback on a sentence with a Vocabulary Foundation word. */
export async function vocabFeedback(
  wordId: string,
  text: string,
  language: 'en' | 'bn',
): Promise<{ ok: true; feedback: import('./server/assess/vocab').VocabFeedback } | { ok: false; error: import('./types').MinoErrorCode }> {
  const user = auth?.currentUser;
  if (!user) return { ok: false, error: 'unauthenticated' };
  try {
    const token = await user.getIdToken();
    const res = await fetch('/api/mino/vocab-feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ wordId, text, language }),
    });
    return (await res.json().catch(() => ({ ok: false, error: 'unavailable' }))) as never;
  } catch {
    return { ok: false, error: 'unavailable' };
  }
}

/** Mino explains one word of a reading passage in its sentence (signed-in students only). */
export async function wordMeaning(
  passageId: string,
  word: string,
  sentence: string,
): Promise<{ ok: true; meaning: import('./server/assess/word-meaning').WordMeaning; cached: boolean } | { ok: false; error: import('./types').MinoErrorCode }> {
  const user = auth?.currentUser;
  if (!user) return { ok: false, error: 'unauthenticated' };
  try {
    const token = await user.getIdToken();
    const res = await fetch('/api/mino/word-meaning', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ passageId, word, sentence }),
    });
    return (await res.json().catch(() => ({ ok: false, error: 'unavailable' }))) as never;
  } catch {
    return { ok: false, error: 'unavailable' };
  }
}

/**
 * Mino checks a My Brain answer (a word's meaning or a synonym). Built to be quick: the page waits at most
 * `waitMs`, then falls back to the student's own check, so a slow reply never blocks the review.
 */
export async function recallCheck(
  input: {
    word: string;
    exercise: 'meaning' | 'synonym';
    answer: string;
    expected: { en?: string; bn?: string; synonyms: string[] };
    language: 'en' | 'bn';
  },
  waitMs = 6500,
): Promise<{ ok: true; verdict: 'correct' | 'close' | 'wrong'; note: string } | { ok: false; error: import('./types').MinoErrorCode }> {
  const user = auth?.currentUser;
  if (!user) return { ok: false, error: 'unauthenticated' };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), waitMs);
  try {
    const token = await user.getIdToken();
    const res = await fetch('/api/mino/recall-check', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(input),
      signal: controller.signal,
    });
    return (await res.json().catch(() => ({ ok: false, error: 'unavailable' }))) as never;
  } catch {
    return { ok: false, error: 'timeout' };
  } finally {
    clearTimeout(timer);
  }
}

/** Word Mission (signed-in students only): Mino sets a short task for the words, or checks how they were used. */
export async function wordMission<K extends 'task' | 'assess'>(
  body: K extends 'task'
    ? { kind: 'task'; skill: import('@/lib/mission/types').MissionSkill; words: import('@/lib/mission/types').MissionWordInput[]; language: 'en' | 'bn' }
    : { kind: 'assess'; skill: import('@/lib/mission/types').MissionSkill; words: import('@/lib/mission/types').MissionWordInput[]; task: import('@/lib/mission/types').MissionTask; text: string; seconds?: number; language: 'en' | 'bn' },
  waitMs: number,
): Promise<{ ok: true; kind: 'task'; task: import('@/lib/mission/types').MissionTask } | { ok: true; kind: 'assess'; feedback: import('@/lib/mission/types').MissionFeedback } | { ok: false; error: import('./types').MinoErrorCode }> {
  const user = auth?.currentUser;
  if (!user) return { ok: false, error: 'unauthenticated' };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), waitMs);
  try {
    const token = await user.getIdToken();
    const res = await fetch('/api/mino/word-mission', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    return (await res.json().catch(() => ({ ok: false, error: 'unavailable' }))) as never;
  } catch {
    return { ok: false, error: 'timeout' };
  } finally {
    clearTimeout(timer);
  }
}
