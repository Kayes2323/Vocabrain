// Word Mission: the student uses today's words in a short Writing or Speaking task and Mino checks how each word was used.
// These types are shared by the browser and the server route.
export type MissionSkill = 'writing' | 'speaking';

export interface MissionWordInput {
  /** The form shown to the student. */
  word: string;
  /** Lowercase dictionary form (also the Brain id source). */
  lemma: string;
  meaning: string;
  partOfSpeech?: string;
}

/** The task Mino sets: a short story/situation that makes the words natural to use. */
export interface MissionTask {
  /** One or two sentences: what to write or talk about. */
  instruction: string;
  /** Speaking only: the "You should say" bullets of a Part 2 cue card. */
  points: string[];
}

/** natural = used correctly and naturally · slip = understandable but a small error · wrong = used in the wrong sense · missing = not used. */
export type WordVerdict = 'natural' | 'slip' | 'wrong' | 'missing';

export interface MissionWordResult {
  word: string;
  lemma: string;
  verdict: WordVerdict;
  /** One short sentence for the student. */
  note: string;
  /** The student's own sentence with the word, copied from their text (verified to exist). */
  quote?: string;
}

export interface MissionCriterion {
  criterion: string;
  /** 0–9 in half steps, or null when it cannot be judged from the evidence. */
  band: number | null;
  comment: string;
}

export interface MissionMetrics {
  words: number;
  /** Speaking: how long the student spoke. */
  seconds?: number;
  /** Speaking: words per minute over the speaking time. */
  wpm?: number;
  /** Speaking: hesitation sounds the transcript kept (browsers often drop them, so this is a floor). */
  fillers?: number;
}

export interface MissionFeedback {
  skill: MissionSkill;
  /** Average of the judged criteria: a practice estimate, never an official score. */
  overall: number | null;
  criteria: MissionCriterion[];
  words: MissionWordResult[];
  strengths: string[];
  mistakes: { quote: string; fix: string; why: string }[];
  better?: { original: string; improved: string };
  /** One concrete next step. */
  next: string;
  metrics: MissionMetrics;
  /** Honest limits, as i18n-free codes: 'estimate' | 'transcript-only' | 'no-pronunciation' | 'fillers-floor'. */
  notes: string[];
  model: string;
}
