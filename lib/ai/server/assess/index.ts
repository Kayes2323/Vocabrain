// Mino's Writing and Speaking assessment. Practice feedback only: bands are
// estimates on the public IELTS criteria. Deterministic checks (word counts,
// quotes that must exist in the student's text) keep the AI honest.
import { z } from 'zod';
import type { AIProvider } from '../../types';
import {
  clampBand,
  countWords,
  criteriaBand,
  SPEAKING_CRITERIA,
  SPEAKING_MIN_WORDS,
  WRITING_CRITERIA,
  writingOverall,
  type CriterionFeedback,
  type PracticeTest,
  type ProductiveFeedback,
  type TaskFeedback,
  type TestSession,
} from '@/lib/ielts';
import { MinoError } from '../errors';
import { errorCodesFor, isErrorCode } from '../../../learning/error-codes';

const aiSchema = z.object({
  criteria: z
    .array(
      z.object({
        criterion: z.string(),
        band: z.number().nullable(),
        comment: z.string(),
        evidence: z.string().optional(),
        strength: z.string().optional(),
        weakness: z.string().optional(),
        why: z.string().optional(),
        next: z.string().optional(),
      }),
    )
    .min(1),
  strengths: z.array(z.string()).default([]),
  mistakes: z.array(z.object({ quote: z.string(), fix: z.string(), why: z.string(), code: z.string().optional() })).default([]),
  actions: z.array(z.string()).default([]),
  vocabulary: z.array(z.object({ word: z.string(), tip: z.string() })).default([]),
  betterSentences: z.array(z.object({ original: z.string(), improved: z.string() })).default([]),
});
type AIFeedback = z.infer<typeof aiSchema>;

/** The reply format. Error codes come only from the shared taxonomy for this skill. */
const jsonShape = (skill: 'writing' | 'speaking') => `Reply with ONLY a JSON object:
{"criteria":[{"criterion":"<name>","band":<0-9 in 0.5 steps or null>,"comment":"<1-2 sentences>",
   "evidence":"<a few words copied exactly from the answer that this judgement rests on, or empty>",
   "strength":"<one thing done well here, or empty>","weakness":"<the main weakness here, or empty>",
   "why":"<why it matters for this criterion>","next":"<one concrete next step>"}],
 "strengths":["..."], "mistakes":[{"quote":"<exact words copied from the answer>","fix":"<corrected English>","why":"<short reason>","code":"<one error code from the list below>"}],
 "actions":["<concrete next practice step>"], "vocabulary":[{"word":"<useful word/collocation>","tip":"<how to use it here>"}],
 "betterSentences":[{"original":"<exact sentence from the answer>","improved":"<better version>"}]}
Error codes for "mistakes[].code" (use exactly one of these, or omit the field when none fits): ${errorCodesFor(skill).map((c) => c.code).join(', ')}.
Limits: max 3 strengths, 6 mistakes, 3 actions, 5 vocabulary items, 3 better sentences.`;

/**
 * Feedback must teach this learner about THIS answer. A comment that would fit any essay unchanged (the swap test) is filler.
 * These rules are part of every writing and speaking assessment prompt.
 */
export const FEEDBACK_QUALITY_RULES = `Feedback quality rules:
- Every comment, strength and action must refer to something in THIS answer: quote a few of its words or name a figure it uses. If a comment would still be true for a different answer, rewrite it (swap test).
- Never praise or criticise something that is not in the answer. Never invent data, causes or events. If the answer is too short to judge a criterion, say so and give band null for it.
- Say what was done, why it matters for the criterion, and one concrete next step. Do not insult, do not flatter, do not use empty praise.
- Do not offer memorised sentence templates or "Band 9" phrases as the fix. Improve the learner's own idea in the learner's own words.
- The band is an estimate from the public descriptors, never an official score.`;

function languageRule(language: 'en' | 'bn') {
  return language === 'bn'
    ? 'Write comments, why, tips, strengths and actions in friendly, respectful Bangla (always "আপনি", never "তুমি"), keeping IELTS terms (Task Response, Coherence & Cohesion, Lexical Resource, collocation...) in English. Quotes, fixes, words and improved sentences stay in English. Write numbers, years and percentages in full with ASCII digits (for example 2010, 45%) and never shorten or split them. Use simple, natural Bangla sentences; do not translate word for word, and do not invent phrases.'
    : 'Write everything in clear, simple English.';
}

const CALIBRATION = `Calibration (public IELTS band descriptors, simplified):
- Band 5: limited range, frequent errors that can cause difficulty; ideas not well developed; mechanical or faulty linking.
- Band 6: relevant but some ideas unclear or under-developed; adequate range with some errors that rarely impede meaning; linking works but may be mechanical.
- Band 7: clear position/overview, ideas extended and supported; some less common vocabulary with awareness of style/collocation; frequent error-free sentences; a range of cohesive devices.
- Band 8: fully developed, well organised; wide, precise vocabulary; wide range of structures, majority error-free.
Be strict and realistic, like an examiner: do not inflate. Judge only what is written. This is PRACTICE feedback, an estimate, never an official score.`;

async function runJson(provider: AIProvider, system: string, user: string): Promise<{ data: AIFeedback; model: string }> {
  // Assessments are long, structured replies: give each model up to 35 s and fall
  // back to the next model within 80 s in total (route maxDuration is 90 s).
  const result = await provider.run({
    system,
    messages: [{ role: 'user', content: user }],
    tier: 'smart',
    json: true,
    maxOutputTokens: 4096,
    timeoutMs: 35_000,
    budgetMs: 80_000,
  });
  const text = result.text.replace(/^```(?:json)?\s*|\s*```$/g, '');
  try {
    return { data: aiSchema.parse(JSON.parse(text)), model: result.model };
  } catch {
    throw new MinoError('unavailable', 'assessment was not valid JSON');
  }
}

const normalise = (s: string) => s.toLowerCase().replace(/[^a-z0-9']+/g, ' ').trim();

/** Keeps only quotes that really appear in the student's answer, and fixes criterion names/order. */
function clean(ai: AIFeedback, expected: readonly string[], source: string, taskId: string, title: string, wordCount?: number): TaskFeedback {
  const text = normalise(source);
  const inText = (q: string) => q.trim().length > 0 && text.includes(normalise(q));
  const criteria: CriterionFeedback[] = expected.map((name) => {
    const found = ai.criteria.find((c) => normalise(c.criterion) === normalise(name)) ?? ai.criteria.find((c) => normalise(name).includes(normalise(c.criterion).split(' ')[0]));
    const base: CriterionFeedback = { criterion: name, band: found ? clampBand(found.band) : null, comment: found?.comment ?? '' };
    if (!found) return base;
    // Evidence must be the learner's own words; anything else is dropped rather than shown as if it were theirs.
    const evidence = found.evidence && inText(found.evidence) ? found.evidence.trim() : undefined;
    return {
      ...base,
      ...(evidence ? { evidence } : {}),
      ...(found.strength?.trim() ? { strength: found.strength.trim() } : {}),
      ...(found.weakness?.trim() ? { weakness: found.weakness.trim() } : {}),
      ...(found.why?.trim() ? { why: found.why.trim() } : {}),
      ...(found.next?.trim() ? { next: found.next.trim() } : {}),
    };
  });
  return {
    taskId,
    title,
    ...(wordCount !== undefined ? { wordCount } : {}),
    band: criteriaBand(criteria),
    criteria,
    strengths: ai.strengths.slice(0, 3),
    mistakes: ai.mistakes
      .filter((m) => inText(m.quote))
      .slice(0, 6)
      .map(({ code, ...m }) => (code && isErrorCode(code.trim()) ? { ...m, code: code.trim() } : m)),
    actions: ai.actions.slice(0, 3),
    vocabulary: ai.vocabulary.slice(0, 5),
    betterSentences: ai.betterSentences.filter((b) => inText(b.original)).slice(0, 3),
  };
}

function emptyTask(taskId: string, title: string, names: readonly string[], comment: string, wordCount?: number): TaskFeedback {
  return {
    taskId,
    title,
    ...(wordCount !== undefined ? { wordCount } : {}),
    band: null,
    criteria: names.map((criterion) => ({ criterion, band: null, comment })),
    strengths: [],
    mistakes: [],
    actions: [],
    vocabulary: [],
    betterSentences: [],
  };
}

export async function assessWriting(provider: AIProvider, test: PracticeTest, session: TestSession, language: 'en' | 'bn'): Promise<ProductiveFeedback> {
  const section = test.sections.writing;
  if (!section) throw new MinoError('invalid_request', 'no writing section');
  let model = '';
  const tasks = await Promise.all(
    section.tasks.map(async (task) => {
      const answer = (session.responses?.[task.id] ?? '').trim();
      const counted = countWords(answer);
      const words = counted.words + counted.numbers;
      const title = `Task ${task.task}`;
      const names = WRITING_CRITERIA[task.task];
      if (words < 30) return emptyTask(task.id, title, names, language === 'bn' ? 'Assess করার মতো যথেষ্ট লেখা নেই।' : 'Not enough writing to assess.', words);

      const data = task.data ? `\nTask data (${task.data.caption}):\n${[task.data.headers, ...task.data.rows].map((r) => r.join(' | ')).join('\n')}` : '';
      const system = `You are Mino, an experienced IELTS Writing coach who knows the examiner criteria. Assess ONE Academic Writing Task ${task.task} answer.
Criteria (use exactly these names): ${names.join(', ')}.
The answer has ${words} words; the minimum is ${task.minWords}. ${words < task.minWords ? `It is UNDER the minimum: this must lower ${names[0]}.` : ''}
${task.task === 1 ? 'Task 1: check for a clear overview, key features and accurate comparisons of the data; no opinions.' : 'Task 2: check the answer addresses every part of the question with a clear position, developed ideas and support.'}
${CALIBRATION}
${FEEDBACK_QUALITY_RULES}
${languageRule(language)}
Quotes in "mistakes" and "betterSentences.original" MUST be copied exactly from the answer.
${jsonShape('writing')}`;
      const { data: ai, model: m } = await runJson(provider, system, `Question:\n${task.prompt}${data}\n\nStudent's answer:\n${answer}`);
      model = m;
      return clean(ai, names, answer, task.id, title, words);
    }),
  );
  const t1 = tasks.find((t) => t.title === 'Task 1')?.band ?? null;
  const t2 = tasks.find((t) => t.title === 'Task 2')?.band ?? null;
  return {
    skill: 'writing',
    generatedAt: new Date().toISOString(),
    model: model || 'none',
    overall: writingOverall(t1, t2),
    tasks,
    notes: ['estimate', ...(tasks.some((t) => t.band === null) ? ['incomplete'] : [])],
  };
}

/**
 * A paragraph-only drill whose named skill is LANGUAGE (vocabulary precision / grammatical
 * accuracy) is judged on the language of the paragraph, not on how it is organised. Both kinds
 * of drill share the 'paragraph-only' scope, so they are told apart by the skill name.
 */
const LANGUAGE_FOCUS = /\b(vocabulary|grammatical|grammar)\b/i;

const LANGUAGE_DRILL_RULES = (task: 1 | 2) =>
  `Assess ONLY this skill, using the task data supplied: the student's vocabulary precision and grammatical accuracy in ONE body paragraph. Judge: (1) vocabulary accuracy — a trend verb that matches the real direction, a magnitude word or adverb that matches the real size of the change (no exaggeration, no inappropriate synonyms), natural collocations; (2) data language — check EVERY figure against the task data, percentage points used correctly (never "13%" for a 13-percentage-point difference), accurate comparisons and any relative statements; (3) grammar — tense chosen by the time reference (completed past changes in past simple; what the chart shows may be present simple; do NOT demand past tense for every verb), subject–verb agreement, articles, countable/uncountable nouns, prepositions (from/to/by/at), comparative structures and sentence construction; (4) clarity and cohesion — meaningful connections, useful variety, no needless complexity, no repetition that obscures meaning.
Accuracy about the data matters more than sophistication: never credit advanced vocabulary or complex grammar that is wrong or says something the data does not support. Words about pace (gradually, steadily, sharply, rapidly) describe how a change developed, so they are unsupported when the data has only two time points; "significant"/"significantly" is ordinary descriptive language here and must not be read as a statistical claim. Accept any valid alternative expression or structure: do NOT require the student to use any particular vocabulary item, a fixed number of linking words, or any specific sentence pattern.
The answer is meant to be ONE body paragraph for a language exercise: do NOT penalise, mention as a weakness, or lower anything for a missing introduction, a missing overview, not being a complete Task ${task} response, not reaching a full Task ${task} word count (150/250 words), or being shorter than the suggested length. Do not assess paragraph organisation beyond what affects the clarity of the language.
Give feedback as a teacher: name the student's strongest language decision; quote each exact error you report and say why it is incorrect; show a corrected version of that phrase or sentence; ask the student to revise one or two priority issues themselves; and do not rewrite the whole paragraph for them.`;

/**
 * Rules for a drill whose whole answer is ONE body paragraph (checkScope 'paragraph-only').
 * Without this branch a paragraph drill would fall through to the introduction-paraphrase
 * rules, which judge the wrong skill and tell the model to ignore the very figures and
 * comparisons a paragraph is about.
 */
const PARAGRAPH_DRILL_RULES = (task: 1 | 2) =>
  `Assess ONLY this skill, using the task data supplied: (1) paragraph focus and organisation — one clear organising idea and a logical sequence; (2) logical grouping of related information; (3) relevance and selection of supporting details (not every figure); (4) accurate figure attribution and data interpretation — check EVERY numerical claim against the task data, name any wrong figure, year or category in "mistakes", and distinguish percentage points from relative percentage growth; (5) meaningful comparisons rather than isolated figures; (6) evidence that supports each generalisation; (7) cohesion and logical progression (linking words only where they express a real relationship); (8) repetition and unnecessary data dumping; (9) unsupported causes or claims; (10) grammar and vocabulary only insofar as they affect the paragraph's clarity.
Accept any defensible grouping and any accurate paragraph structure: do NOT require a fixed opening sentence, a fixed number of sentences, all categories, or every figure. Never credit an unsupported causal explanation, and never credit sophisticated vocabulary when the data interpretation is wrong.
The answer is meant to be ONE body paragraph only: do NOT penalise, mention as a weakness, or lower anything for a missing introduction, a missing overview, not being a complete Task ${task} response, not reaching a full Task ${task} word count (150/250 words), or being shorter than the suggested length. If the student wrote an introduction or an overview instead of a body paragraph, say that as the main weakness instead of assessing it as though it were the paragraph.
Give feedback as a teacher: say what the student did correctly; name the most important weakness and quote the exact evidence from their paragraph; explain why it weakens the paragraph; give one or two actionable improvements; offer an improved example only where it genuinely helps; and ask the student to attempt the correction themselves.`;

/**
 * Mino Writing Studio: assesses one free-standing practice answer (a lesson's
 * final task, a practice board submission, or one exam-mode task). Unlike
 * `assessWriting`, the prompt/minWords/chart data come straight from the
 * caller rather than a stored TestSession, since Writing Studio answers are
 * not part of a formal mock test.
 */
export async function assessWritingStudioTask(
  provider: AIProvider,
  input: { task: 1 | 2; prompt: string; minWords: number; chart?: { caption: string; headers: string[]; rows: string[][] }; skillFocus?: string; checkScope?: 'full' | 'overview-only' | 'paragraph-only' | 'introduction-only' },
  answer: string,
  language: 'en' | 'bn',
): Promise<{ feedback: TaskFeedback; model: string }> {
  const counted = countWords(answer);
  const words = counted.words + counted.numbers;
  const title = `Task ${input.task}`;
  const names = WRITING_CRITERIA[input.task];
  if (words < 15) {
    return { feedback: emptyTask('writing-studio', title, names, language === 'bn' ? 'Assess করার মতো যথেষ্ট লেখা নেই।' : 'Not enough writing to assess.', words), model: 'none' };
  }

  const data = input.chart ? `\nTask data (${input.chart.caption}):\n${[input.chart.headers, ...input.chart.rows].map((r) => r.join(' | ')).join('\n')}` : '';
  // A skill drill (e.g. "paraphrase just the introduction") is not a full Task
  // response: the model must judge only the named skill, never the things a
  // full response would need (overview, body, figures, 150/250 words).
  // The default drill wording is for a paraphrase/introduction drill. A drill whose
  // whole answer IS an overview (checkScope 'overview-only') is judged on the data
  // instead: the overview itself is what is being tested there.
  const drillRules =
    input.checkScope === 'paragraph-only'
      ? LANGUAGE_FOCUS.test(input.skillFocus ?? '')
        ? LANGUAGE_DRILL_RULES(input.task)
        : PARAGRAPH_DRILL_RULES(input.task)
      : input.checkScope === 'overview-only'
      ? `Assess ONLY this skill, using the task data supplied: (1) accuracy of the main trend; (2) the key features selected (the most significant patterns, not every figure); (3) correct direction of change and correct attribution of each figure to the right category and year; (4) avoidance of unsupported claims (invented causes, opinions, trends the data does not show, percentage points confused with percentage growth, a percentage reported as a number of people); (5) clarity and concise expression.
Check every claim against the task data and name any claim the data contradicts in "mistakes". The answer is meant to be a short overview only: do NOT penalise, mention as a weakness, or lower anything for a missing introduction, missing body paragraphs, missing detailed figures, or not reaching a full Task ${input.task} word count (150/250 words).
Judge the overview on its substance, not its wording: accept any accurate phrasing and any defensible choice of main features. Do NOT require the word "Overall" or any fixed opening, do NOT require every category to be mentioned, and do NOT mark a clear one-sentence overview down because two sentences were suggested. Do not accept a trend the data contradicts just because the grammar is sophisticated, and never credit invented causes or information the chart does not show.
Give feedback as a teacher, not only an examiner: say what the student understood correctly; name the most important missing feature, if any; explain any incorrect interpretation against the data; show how the observations could be grouped (for example one contrast plus one stable or supporting feature); give one or two specific improvements; offer an improved example only when it genuinely helps; and encourage the student to revise the overview themselves.`
      : `Assess ONLY this skill: accurate paraphrasing, preservation of the original meaning, preservation of key information (names, dates, units, categories, numbers), grammar and natural academic wording, and avoidance of unsupported additions (opinions, invented causes, data not asked for). Also say whether the answer is a genuine paraphrase or mostly the question's own wording copied back, and judge that the visual type, measurement, categories and time/place are all kept. Restating the question's own dates is correct, not an added figure.
Do NOT penalise, mention as a weakness, or lower anything for: a missing overview, missing body paragraphs, missing chart figures, or not reaching a full Task ${input.task} word count (150/250 words) — none of that is being tested in this drill.`;
  const system = input.skillFocus
    ? `You are Mino, an experienced IELTS Writing coach. The student is doing a short, TARGETED SKILL DRILL inside a teaching module, not a complete Task ${input.task} response. The skill being trained is: "${input.skillFocus}".
${drillRules}
Criteria names to use (exactly): ${names.join(', ')}. This is a skill drill, not a scored task: set every criterion's "band" to null. Put your assessment of the targeted skill in the first criterion's "comment", and your real findings into "mistakes", "strengths" and "actions".
${FEEDBACK_QUALITY_RULES}
${languageRule(language)}
Quotes in "mistakes" and "betterSentences.original" MUST be copied exactly from the answer.
${jsonShape('writing')}`
    : `You are Mino, an experienced IELTS Writing coach who knows the examiner criteria. Assess ONE Academic Writing Task ${input.task} answer written as practice inside a teaching module (it may be a short overview or a single paragraph rather than a full essay — judge only what was asked for, never penalise length beyond the stated minimum).
Criteria (use exactly these names): ${names.join(', ')}.
The answer has ${words} words; the minimum is ${input.minWords}. ${words < input.minWords ? `It is UNDER the minimum: this must lower ${names[0]}.` : ''}
${input.task === 1 ? 'Task 1: check for a clear overview, key features and accurate comparisons of the data; no opinions.' : 'Task 2: check the answer addresses every part of the question with a clear position, developed ideas and support.'}
${CALIBRATION}
${FEEDBACK_QUALITY_RULES}
${languageRule(language)}
Quotes in "mistakes" and "betterSentences.original" MUST be copied exactly from the answer.
${jsonShape('writing')}`;
  const { data: ai, model } = await runJson(provider, system, `Task:\n${input.prompt}${data}\n\nStudent's answer:\n${answer}`);
  const feedback = clean(ai, names, answer, 'writing-studio', title, words);
  // Defence in depth: never trust the model's compliance alone for the
  // "no band on a skill drill" invariant — zero it out here too.
  if (input.skillFocus) {
    feedback.band = null;
    feedback.criteria = feedback.criteria.map((c) => ({ ...c, band: null }));
  }
  return { feedback, model };
}

export async function assessSpeaking(provider: AIProvider, test: PracticeTest, session: TestSession, language: 'en' | 'bn'): Promise<ProductiveFeedback> {
  const section = test.sections.speaking;
  if (!section) throw new MinoError('invalid_request', 'no speaking section');
  const answers: string[] = [];
  let totalWords = 0;
  let totalSeconds = 0;
  let allText = '';
  for (const part of section.parts) {
    const questions = part.cueCard ? [part.cueCard.task] : part.questions;
    questions.forEach((q, i) => {
      const key = `${part.id}-${i}`;
      const said = (session.responses?.[key] ?? '').trim();
      const seconds = session.durations?.[key] ?? 0;
      const words = said ? said.split(/\s+/).length : 0;
      totalWords += words;
      totalSeconds += seconds;
      allText += ` ${said}`;
      answers.push(`Part ${part.part} Q: ${q}\nAnswer (${words} words${seconds ? `, ${seconds}s, ${Math.round((words / seconds) * 60)} words/min` : ''}): ${said || '(no answer)'}`);
    });
  }
  const names = SPEAKING_CRITERIA;
  const pronunciationNote = language === 'bn' ? 'শুধু transcript থেকে Pronunciation বিচার করা যায় না।' : 'Pronunciation cannot be judged from a transcript.';
  if (totalWords < SPEAKING_MIN_WORDS) {
    const task = emptyTask('speaking', 'Speaking', names, language === 'bn' ? 'Assess করার মতো যথেষ্ট উত্তর নেই।' : 'Not enough speech to assess.');
    return { skill: 'speaking', generatedAt: new Date().toISOString(), model: 'none', overall: null, tasks: [task], notes: ['estimate', 'incomplete', 'transcript-only'] };
  }
  const system = `You are Mino, an experienced IELTS Speaking coach who knows the examiner criteria. You get a TRANSCRIPT (speech-to-text) of a practice Speaking test, with timing.
Criteria (use exactly these names): ${names.join(', ')}.
Pronunciation cannot be judged from text: give it band null and say so. Judge Fluency & Coherence from answer length, development, words per minute and linking (speech-to-text may drop fillers and punctuation; don't penalise missing punctuation). Short answers that aren't extended lower Fluency & Coherence. Notice memorised-sounding, unnatural phrases.
${CALIBRATION.replace('what is written', 'what was said')}
${FEEDBACK_QUALITY_RULES}
${languageRule(language)}
Quotes in "mistakes" and "betterSentences.original" MUST be copied exactly from the transcript.
${jsonShape('speaking')}`;
  const { data: ai, model } = await runJson(provider, system, answers.join('\n\n'));
  const task = clean(ai, names, allText, 'speaking', 'Speaking');
  const pron = task.criteria.find((c) => c.criterion === 'Pronunciation');
  if (pron) {
    pron.band = null;
    pron.comment = pronunciationNote;
  }
  task.band = criteriaBand(task.criteria);
  return {
    skill: 'speaking',
    generatedAt: new Date().toISOString(),
    model,
    overall: task.band,
    tasks: [task],
    notes: ['estimate', 'transcript-only', ...(totalSeconds ? [] : ['no-timing'])],
  };
}
