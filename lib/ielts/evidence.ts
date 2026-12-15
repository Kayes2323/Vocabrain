/**
 * Links an answer's evidence quote to the place it comes from, so the review can show where the answer was said (Listening) or
 * written (Reading). Everything here is deterministic string work on content that already exists: no model, no new authoring.
 * When a quote cannot be located with confidence the answer is "unlocated", never guessed.
 */
import type { ObjectivePart, Question, ScriptLine } from './model';
import type { QuestionResult } from './scoring';

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(/[^a-z0-9' ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export type ScriptLocation = { kind: 'line'; lineIndex: number } | { kind: 'unlocated' };

/** The spoken line that contains the evidence quote (exact after normalising, else the best word overlap of at least 70%). */
export function locateInScript(script: readonly ScriptLine[], quote: string): ScriptLocation {
  const q = norm(quote);
  if (!q) return { kind: 'unlocated' };
  const lines = script.map((l) => norm(l.text));
  const exact = lines.findIndex((l) => l.includes(q));
  if (exact >= 0) return { kind: 'line', lineIndex: exact };
  // The quote may run across two lines of the script.
  for (let i = 0; i + 1 < lines.length; i++) if (`${lines[i]} ${lines[i + 1]}`.includes(q)) return { kind: 'line', lineIndex: i };
  const qWords = new Set(q.split(' '));
  let best = -1;
  let bestScore = 0;
  lines.forEach((l, i) => {
    const words = new Set(l.split(' '));
    let hit = 0;
    qWords.forEach((w) => words.has(w) && hit++);
    const score = hit / qWords.size;
    if (score > bestScore) {
      bestScore = score;
      best = i;
    }
  });
  return bestScore >= 0.7 ? { kind: 'line', lineIndex: best } : { kind: 'unlocated' };
}

export type PassageLocation =
  | { kind: 'span'; paragraphIndex: number; start: number; end: number }
  | { kind: 'paragraph'; paragraphIndex: number }
  | { kind: 'unlocated' };

/** Where in the passage the evidence sits: the exact characters when the quote matches, else its paragraph. */
export function locateInPassage(paragraphs: readonly { id: string; text: string }[], quote: string, paragraphId?: string): PassageLocation {
  const order = paragraphs.map((_, i) => i);
  const preferred = paragraphId ? order.filter((i) => paragraphs[i].id === paragraphId) : [];
  const search = [...preferred, ...order.filter((i) => !preferred.includes(i))];
  const q = quote.trim().toLowerCase();
  if (q) {
    for (const i of search) {
      const at = paragraphs[i].text.toLowerCase().indexOf(q);
      if (at >= 0) return { kind: 'span', paragraphIndex: i, start: at, end: at + q.length };
    }
  }
  if (preferred.length) return { kind: 'paragraph', paragraphIndex: preferred[0] };
  return { kind: 'unlocated' };
}

/**
 * An error code only when the result itself shows it. Anything else stays unclassified: a wrong answer is never labelled with a
 * guessed cause.
 */
export function errorCodeForResult(result: QuestionResult, skill: 'listening' | 'reading', question?: Question): string | undefined {
  if (result.correct || result.unanswered) return undefined;
  const p = skill === 'listening' ? 'L' : 'R';
  if (result.overLimit) return `${p}-WORD-LIMIT`;
  if (result.nearMiss) return `${p}-SPELLING`;
  const given = result.given.trim().toUpperCase();
  const expected = result.expected.map((e) => e.toUpperCase());
  if (skill === 'reading' && (result.type === 'true-false-not-given' || result.type === 'yes-no-not-given')) {
    if (given === 'NOT GIVEN' || expected.includes('NOT GIVEN')) return 'R-NOT-GIVEN';
  }
  if (skill === 'listening' && question?.explanation?.distractors?.[result.given]) return 'L-DISTRACTOR';
  return undefined;
}

/** Convenience for screens: the part a question belongs to. */
export const partOf = (parts: readonly ObjectivePart[], partId: string) => parts.find((p) => p.id === partId);

/**
 * Approximate start time (seconds) of each script line in a narrated recording. The recording has no per-line timestamps, so this is
 * an estimate: each question set is read inside one "listen" window (known from the cues), and the lines of that set share the window
 * in proportion to their length. It is good enough to start playback a little before a line, never exact, and the screen says so.
 * Returns undefined when the recording's structure does not line up (then no "play from here" is offered).
 */
export function estimateLineStarts(audio: { script?: readonly ScriptLine[]; sets?: { fromLine: number }[]; cues?: { at: number; kind: string }[]; narrated?: boolean }, duration?: number): number[] | undefined {
  const { script, sets, cues } = audio;
  if (!audio.narrated || !script?.length || !sets?.length || !cues?.length) return undefined;
  const listen = cues.map((c, i) => ({ c, i })).filter(({ c }) => c.kind === 'listen');
  if (listen.length !== sets.length) return undefined;
  const starts: number[] = Array(script.length).fill(0);
  for (let s = 0; s < sets.length; s++) {
    const from = sets[s].fromLine;
    const to = s + 1 < sets.length ? sets[s + 1].fromLine : script.length;
    if (from < 0 || to > script.length || to <= from) return undefined;
    const begin = listen[s].c.at;
    const next = cues[listen[s].i + 1];
    const end = next ? next.at : duration;
    if (end === undefined || end <= begin) return undefined;
    const weights = script.slice(from, to).map((l) => l.text.length + 12);
    const total = weights.reduce((a, b) => a + b, 0);
    let acc = 0;
    for (let k = from; k < to; k++) {
      starts[k] = Math.round((begin + ((end - begin) * acc) / total) * 10) / 10;
      acc += weights[k - from];
    }
  }
  return starts;
}
