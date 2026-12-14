// Developer check: every AI feature, run automatically with a preset sample input (no typing), plus an inventory of the content
// the app ships and the health of its setup. Each scenario returns what went in, what came out, and a list of plain checks.
// Server only. Never returns a secret: the environment scenario reports presence (yes/no), never values.
import { containsWord } from '@/lib/engine/recall';
import type { AIProvider } from '../../types';
import { MODEL_CHAINS } from '../config';
import { MinoError } from '../errors';

export type ScenarioGroup = 'provider' | 'mission' | 'brain' | 'writing' | 'vocabulary' | 'content' | 'setup';
export interface Check {
  name: string;
  ok: boolean;
  detail?: string;
}
export interface ScenarioResult {
  input?: unknown;
  output?: unknown;
  checks: Check[];
  model?: string;
}
export interface Scenario {
  id: string;
  group: ScenarioGroup;
  title: string;
  /** One line: what this proves. */
  what: string;
  /** True when it calls the AI (and costs tokens). */
  ai: boolean;
  run: (provider: AIProvider | null) => Promise<ScenarioResult>;
}

const need = (provider: AIProvider | null): AIProvider => {
  if (!provider) throw new MinoError('not_configured', 'no AI key on this server');
  return provider;
};
const hasBangla = (s: string) => /[ঀ-৿]/.test(s);
const noTumi = (s: string) => !/(^|[^ঀ-৿])(তুমি|তোমার|তোমাকে|তুই)(?![ঀ-৿])/.test(s);
const check = (name: string, ok: boolean, detail?: unknown): Check => ({ name, ok, ...(detail !== undefined ? { detail: String(detail).slice(0, 300) } : {}) });

// ------------------------------------------------------------------ samples
const MISSION_WORDS = [
  { word: 'mitigate', lemma: 'mitigate', meaning: 'make something less severe', partOfSpeech: 'verb' },
  { word: 'scarce', lemma: 'scarce', meaning: 'not enough in supply', partOfSpeech: 'adjective' },
  { word: 'allocate', lemma: 'allocate', meaning: 'give out for a purpose', partOfSpeech: 'verb' },
  { word: 'inevitable', lemma: 'inevitable', meaning: 'certain to happen', partOfSpeech: 'adjective' },
  { word: 'sustain', lemma: 'sustain', meaning: 'keep going over time', partOfSpeech: 'verb' },
];
const WRITING_TASK = { instruction: 'Write a short story (about 80 words) about a decision someone had to make and what happened next.', points: [] as string[] };
// Uses mitigate, allocate and scarce (with one deliberate error: "a sustain effort"); never uses inevitable.
const WRITING_ANSWER =
  'Last year our village faced a serious shortage of clean water and we had to mitigate the damage quickly. ' +
  'Water was scarce, so the council decided to allocate money for new wells, and people agreed that a sustain effort was needed from everyone. ' +
  'It was a hard time, but in the end the families worked together and the problem became much smaller than before.';
const SPEAKING_TASK = { instruction: 'Describe a time when you had to deal with a difficult situation.', points: ['what the situation was', 'what you did', 'who helped you', 'and explain how you felt afterwards'] };
const SPEAKING_ANSWER =
  'I want to talk about a time when our town had a big problem with water. We had to mitigate the damage because the situation was getting worse every day. ' +
  'The mayor decided to allocate some money to build a new pipe, and many neighbours helped to sustain the work for several months. ' +
  'In the end I felt proud because everyone worked together and the problem was solved.';
const TASK2_PROMPT = 'Some people think that governments should spend money on public transport rather than building new roads. To what extent do you agree or disagree?';
const TASK2_ANSWER =
  'In my opinion, governments should give priority to public transport instead of new roads. Firstly, buses and trains can carry far more people than private cars, so they reduce traffic and pollution in crowded cities. ' +
  'Secondly, public transport is cheaper for ordinary families, which makes it fairer. However, new roads are still needed in rural areas where there are few buses. ' +
  'In conclusion, I agree that public transport should receive more money, but roads should not be completely ignored.';

// ------------------------------------------------------------------ AI scenarios
const aiScenarios: Scenario[] = [
  {
    id: 'ping-fast',
    group: 'provider',
    title: 'AI connection: fast model',
    what: 'The server has an AI key, reaches Gemini and gets valid JSON from the fast model chain.',
    ai: true,
    run: async (provider) => {
      const r = await need(provider).run({ system: 'Reply with ONLY this JSON: {"ok":true}', messages: [{ role: 'user', content: 'ping' }], tier: 'fast', json: true, minimalThinking: true, maxOutputTokens: 40, timeoutMs: 8000, budgetMs: 12000 });
      let ok = false;
      try { ok = JSON.parse(r.text.replace(/^```(?:json)?\s*|\s*```$/g, '')).ok === true; } catch { /* reported below */ }
      return { input: 'ping (fast tier)', output: r.text, model: r.model, checks: [check('valid JSON {"ok":true}', ok, r.text), check('model chain used', Boolean(r.model), r.model)] };
    },
  },
  {
    id: 'ping-smart',
    group: 'provider',
    title: 'AI connection: smart model',
    what: 'The deeper model used for Writing/Speaking checks answers (not only the fast one).',
    ai: true,
    run: async (provider) => {
      const r = await need(provider).run({ system: 'Reply with ONLY this JSON: {"ok":true}', messages: [{ role: 'user', content: 'ping' }], tier: 'smart', json: true, maxOutputTokens: 200, timeoutMs: 20000, budgetMs: 30000 });
      let ok = false;
      try { ok = JSON.parse(r.text.replace(/^```(?:json)?\s*|\s*```$/g, '')).ok === true; } catch { /* reported below */ }
      return { input: 'ping (smart tier)', output: r.text, model: r.model, checks: [check('valid JSON {"ok":true}', ok, r.text), check('model used', Boolean(r.model), r.model)] };
    },
  },
  {
    id: 'mission-task-writing',
    group: 'mission',
    title: 'Word Mission: Writing task',
    what: 'Mino writes a story task from five words, without naming any of them.',
    ai: true,
    run: async (provider) => {
      const { generateMissionTask } = await import('../assess/mission');
      const { task, model } = await generateMissionTask(need(provider), { skill: 'writing', words: MISSION_WORDS });
      return {
        input: { skill: 'writing', words: MISSION_WORDS.map((w) => w.word) },
        output: task,
        model,
        checks: [
          check('has an instruction', task.instruction.length >= 10, task.instruction),
          check('does not name a target word', !MISSION_WORDS.some((w) => containsWord(task.instruction, w.lemma))),
          check('no cue-card bullets for Writing', task.points.length === 0),
        ],
      };
    },
  },
  {
    id: 'mission-task-speaking',
    group: 'mission',
    title: 'Word Mission: Speaking cue card',
    what: 'Mino writes a Part 2 cue card with four "You should say" points.',
    ai: true,
    run: async (provider) => {
      const { generateMissionTask } = await import('../assess/mission');
      const { task, model } = await generateMissionTask(need(provider), { skill: 'speaking', words: MISSION_WORDS });
      return {
        input: { skill: 'speaking', words: MISSION_WORDS.map((w) => w.word) },
        output: task,
        model,
        checks: [
          check('has an instruction', task.instruction.length >= 10, task.instruction),
          check('four "You should say" points', task.points.length === 4, task.points.length),
          check('the last point starts with "and explain"', /^and explain/i.test(task.points[3] ?? ''), task.points[3]),
          check('does not name a target word', !MISSION_WORDS.some((w) => containsWord([task.instruction, ...task.points].join(' '), w.lemma))),
        ],
      };
    },
  },
  {
    id: 'mission-check-writing',
    group: 'mission',
    title: 'Word Mission: Writing check (English)',
    what: 'A sample answer using 3 of 5 words (one deliberate error, one word never used) is checked word by word.',
    ai: true,
    run: async (provider) => {
      const { assessMission } = await import('../assess/mission');
      const fb = await assessMission(need(provider), { skill: 'writing', words: MISSION_WORDS, task: WRITING_TASK, text: WRITING_ANSWER, language: 'en' });
      const inevitable = fb.words.find((w) => w.lemma === 'inevitable');
      const used = fb.words.filter((w) => ['mitigate', 'allocate', 'scarce'].includes(w.lemma));
      return {
        input: { task: WRITING_TASK.instruction, answer: WRITING_ANSWER },
        output: fb,
        model: fb.model,
        checks: [
          check('one verdict per word (5)', fb.words.length === 5, fb.words.length),
          check('the word never used ("inevitable") is "not used"', inevitable?.verdict === 'missing', inevitable?.verdict),
          check('the used words are not marked "not used"', used.every((w) => w.verdict !== 'missing'), used.map((w) => `${w.lemma}:${w.verdict}`).join(', ')),
          check('four criteria with bands between 1 and 9', fb.criteria.length === 4 && fb.criteria.every((c) => c.band !== null && c.band >= 1 && c.band <= 9), fb.criteria.map((c) => c.band).join(', ')),
          check('an overall band is given', fb.overall !== null, fb.overall),
          check('every quoted mistake really is in the answer', fb.mistakes.every((m) => WRITING_ANSWER.toLowerCase().includes(m.quote.toLowerCase().replace(/[.!?]+$/, ''))), fb.mistakes.length),
          check('a next step is given', fb.next.length > 5, fb.next),
        ],
      };
    },
  },
  {
    id: 'mission-check-writing-bn',
    group: 'mission',
    title: 'Word Mission: Writing check (Bangla)',
    what: 'The same check in Bangla: comments are in Bangla and respectful ("আপনি", never "তুমি").',
    ai: true,
    run: async (provider) => {
      const { assessMission } = await import('../assess/mission');
      const fb = await assessMission(need(provider), { skill: 'writing', words: MISSION_WORDS, task: WRITING_TASK, text: WRITING_ANSWER, language: 'bn' });
      const prose = [...fb.criteria.map((c) => c.comment), ...fb.words.map((w) => w.note), ...fb.strengths, fb.next].join(' ');
      return {
        input: { language: 'bn', answer: WRITING_ANSWER },
        output: fb,
        model: fb.model,
        checks: [check('comments are written in Bangla', hasBangla(prose), prose.slice(0, 120)), check('respectful Bangla (no "তুমি/তোমার")', noTumi(prose)), check('an overall band is given', fb.overall !== null, fb.overall)],
      };
    },
  },
  {
    id: 'mission-check-speaking',
    group: 'mission',
    title: 'Word Mission: Speaking check',
    what: 'A sample transcript (35 seconds) is checked on three criteria; pronunciation is never scored; pace is measured by code.',
    ai: true,
    run: async (provider) => {
      const { assessMission } = await import('../assess/mission');
      const fb = await assessMission(need(provider), { skill: 'speaking', words: MISSION_WORDS, task: SPEAKING_TASK, text: SPEAKING_ANSWER, seconds: 35, language: 'en' });
      return {
        input: { task: SPEAKING_TASK.instruction, transcript: SPEAKING_ANSWER, seconds: 35 },
        output: fb,
        model: fb.model,
        checks: [
          check('three criteria, no Pronunciation', fb.criteria.length === 3 && !fb.criteria.some((c) => /pronunciation/i.test(c.criterion)), fb.criteria.map((c) => c.criterion).join(' | ')),
          check('the limits are stated (text only, no pronunciation score)', fb.notes.includes('no-pronunciation') && fb.notes.includes('transcript-only'), fb.notes.join(', ')),
          check('pace is measured by code (words per minute)', typeof fb.metrics.wpm === 'number' && fb.metrics.wpm > 0, fb.metrics.wpm),
          check('"inevitable" (not said) is "not used"', fb.words.find((w) => w.lemma === 'inevitable')?.verdict === 'missing', fb.words.find((w) => w.lemma === 'inevitable')?.verdict),
          check('an overall band is given', fb.overall !== null, fb.overall),
        ],
      };
    },
  },
  {
    id: 'recall-judge',
    group: 'brain',
    title: 'My Brain: Mino judges a word-meaning answer',
    what: 'Four answers to "What does expand mean?": a paraphrase (correct), the opposite (wrong), a vague one (not correct) and a different word (wrong).',
    ai: true,
    run: async (provider) => {
      const { judgeRecall } = await import('../assess/recall');
      const expected = { en: 'become larger in size or amount', bn: 'বৃদ্ধি পাওয়া', synonyms: ['grow', 'enlarge'] };
      const cases = [
        { answer: 'to make something bigger', want: ['correct', 'close'] },
        { answer: 'to become smaller in size', want: ['wrong'] },
        { answer: 'something like that', want: ['close', 'wrong'] },
        { answer: 'to eat food quickly', want: ['wrong'] },
      ] as const;
      const out = [];
      const checks: Check[] = [];
      let model: string | undefined;
      for (const c of cases) {
        const r = await judgeRecall(need(provider), { word: 'expand', exercise: 'meaning', answer: c.answer, expected, language: 'en' });
        model = r.model;
        out.push({ answer: c.answer, verdict: r.verdict, note: r.note });
        checks.push(check(`"${c.answer}" → ${c.want.join(' or ')}`, (c.want as readonly string[]).includes(r.verdict), `${r.verdict}: ${r.note}`));
      }
      return { input: { word: 'expand', expected }, output: out, model, checks };
    },
  },
  {
    id: 'word-meaning',
    group: 'vocabulary',
    title: 'Reading: the meaning of a word in its sentence',
    what: '"bank" in a sentence about a river is explained as a river bank, in Bangla and English.',
    ai: true,
    run: async (provider) => {
      const { explainWord } = await import('../assess/word-meaning');
      const m = await explainWord(need(provider), 'bank', 'She sat on the bank of the river and watched the water.');
      return {
        input: { word: 'bank', sentence: 'She sat on the bank of the river and watched the water.' },
        output: m,
        model: m.model,
        checks: [
          check('lemma is "bank"', m.lemma.toLowerCase() === 'bank', m.lemma),
          check('a Bangla meaning is given', hasBangla(m.bn), m.bn),
          check('the meaning fits the sentence (river side, not money)', /river|water|side|edge|shore/i.test(`${m.en} ${m.contextEn}`) && !/money|financial/i.test(m.contextEn), m.contextEn),
          check('respectful Bangla', noTumi(`${m.contextBn} ${m.bn}`)),
        ],
      };
    },
  },
  {
    id: 'vocab-sentence',
    group: 'vocabulary',
    title: 'Vocabulary Foundation: a sentence with the target word',
    what: 'A good sentence is accepted; a sentence that never uses the word is not.',
    ai: true,
    run: async (provider) => {
      const { assessWordSentence } = await import('../assess/vocab');
      const { FOUNDATION_WORDS } = await import('@/lib/vocab-foundation/words');
      const w = FOUNDATION_WORDS[0];
      const good = w.examples[0];
      const bad = 'I like to go to school with my friends every morning.';
      const a = await assessWordSentence(need(provider), w, good, 'en');
      const b = await assessWordSentence(need(provider), w, bad, 'en');
      return {
        input: { word: w.word, good, bad },
        output: { good: a, bad: b },
        model: a.model,
        checks: [
          check('the textbook example sentence is accepted (correct or minor)', a.verdict === 'correct' || a.verdict === 'minor', a.verdict),
          check('a sentence without the word needs work', b.verdict === 'needs-work', b.verdict),
          check('no rewrite is offered for a correct sentence', a.verdict !== 'correct' || a.improved === null, a.improved ?? 'null'),
        ],
      };
    },
  },
  {
    id: 'writing-studio-task2',
    group: 'writing',
    title: 'Writing Studio: a Task 2 answer',
    what: 'A real ~110-word Task 2 answer is assessed on the four criteria with real quotes.',
    ai: true,
    run: async (provider) => {
      const { assessWritingStudioTask } = await import('../assess');
      const { feedback, model } = await assessWritingStudioTask(need(provider), { task: 2, prompt: TASK2_PROMPT, minWords: 250 }, TASK2_ANSWER, 'en');
      return {
        input: { prompt: TASK2_PROMPT, answer: TASK2_ANSWER },
        output: feedback,
        model,
        checks: [
          check('four criteria, each with a band', feedback.criteria.length === 4 && feedback.criteria.every((c) => c.band !== null), feedback.criteria.map((c) => `${c.criterion}:${c.band}`).join(', ')),
          check('an overall band between 3 and 7 for a short answer (not inflated)', feedback.band !== null && feedback.band >= 3 && feedback.band <= 7, feedback.band),
          check('every quoted mistake is really in the answer', feedback.mistakes.every((m) => TASK2_ANSWER.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').includes(m.quote.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').trim())), feedback.mistakes.length),
          check('concrete next steps are given', feedback.actions.length > 0, feedback.actions.length),
        ],
      };
    },
  },
];

// ------------------------------------------------------------------ content inventory (no AI)
const rows = (n: number) => `${n}`;
const contentScenarios: Scenario[] = [
  {
    id: 'content-writing-studio',
    group: 'content',
    title: 'Writing Studio lessons',
    what: 'Every lesson: its steps, check questions, final task, and whether it has recorded narration.',
    ai: false,
    run: async () => {
      const { LESSONS } = await import('@/lib/writing-studio/lessons');
      const { WRITING_STUDIO_AUDIO } = await import('@/lib/writing-studio/audio-manifest');
      const text = (v: unknown) => (typeof v === 'string' ? v : (v as { en?: string } | undefined)?.en ?? '');
      const list = Object.values(LESSONS);
      const audioBy = new Map<string, number>();
      WRITING_STUDIO_AUDIO.forEach((a) => audioBy.set(a.lessonId, (audioBy.get(a.lessonId) ?? 0) + 1));
      const table = list.map((l) => ({
        id: l.id,
        task: l.task,
        title: text(l.title),
        steps: l.steps.length,
        checks: l.steps.filter((s) => s.check).length,
        finalMinWords: l.finalPrompt.minWords,
        narrationClips: audioBy.get(l.id) ?? 0,
      }));
      const dupSteps = list.filter((l) => new Set(l.steps.map((s) => s.id)).size !== l.steps.length).map((l) => l.id);
      return {
        output: { lessons: table.length, task1: table.filter((t) => t.task === 'task1').length, task2: table.filter((t) => t.task === 'task2').length, withNarration: table.filter((t) => t.narrationClips > 0).length, table },
        checks: [
          check('lessons exist', list.length > 0, rows(list.length)),
          check('every lesson has steps and a final task', table.every((t) => t.steps > 0 && t.finalMinWords > 0), table.filter((t) => t.steps === 0 || t.finalMinWords <= 0).map((t) => t.id).join(', ')),
          check('no lesson repeats a step id', dupSteps.length === 0, dupSteps.join(', ')),
          check('every lesson has an English title', table.every((t) => t.title.length > 0)),
        ],
      };
    },
  },
  {
    id: 'content-reading',
    group: 'content',
    title: 'Reading library',
    what: 'Every passage with its length, vocabulary and question groups.',
    ai: false,
    run: async () => {
      const { LIBRARY } = await import('@/lib/content/reading-library');
      const table = LIBRARY.map((p) => ({ id: p.id, title: p.title, topic: p.topic, level: p.level, minutes: p.minutes, paragraphs: p.paragraphs.length, words: p.paragraphs.join(' ').split(/\s+/).length, vocab: p.vocab.length, questionGroups: p.groups.length }));
      return {
        output: { passages: table.length, table },
        checks: [check('passages exist', table.length > 0, rows(table.length)), check('every passage has paragraphs and questions', table.every((t) => t.paragraphs > 0 && t.questionGroups > 0), table.filter((t) => t.paragraphs === 0 || t.questionGroups === 0).map((t) => t.id).join(', ')), check('ids are unique', new Set(table.map((t) => t.id)).size === table.length)],
      };
    },
  },
  {
    id: 'content-vocabulary',
    group: 'content',
    title: 'Vocabulary content',
    what: 'Topic lessons, the IELTS word bank by band, and the Foundation words.',
    ai: false,
    run: async () => {
      const { VOCABULARY_DATA } = await import('@/lib/vocabulary');
      const { IELTS_VOCABULARY } = await import('@/lib/ielts-vocabulary');
      const { FOUNDATION_WORDS } = await import('@/lib/vocab-foundation/words');
      const bands: Record<string, number> = {};
      IELTS_VOCABULARY.forEach((w) => (bands[`band ${w.bandLevel}`] = (bands[`band ${w.bandLevel}`] ?? 0) + 1));
      const cats: Record<string, number> = {};
      FOUNDATION_WORDS.forEach((w) => (cats[w.category] = (cats[w.category] ?? 0) + 1));
      return {
        output: {
          topicLessons: VOCABULARY_DATA.map((l) => ({ lesson: l.lessonId, topic: l.topic, words: l.words.length })),
          wordBank: { total: IELTS_VOCABULARY.length, ...bands },
          foundation: { total: FOUNDATION_WORDS.length, ...cats },
        },
        checks: [
          check('topic lessons exist', VOCABULARY_DATA.length > 0, rows(VOCABULARY_DATA.length)),
          check('every Foundation word has a Bangla meaning and a task', FOUNDATION_WORDS.every((w) => typeof w.meaning !== 'string' && w.meaning.bn && w.useTask), FOUNDATION_WORDS.filter((w) => !w.meaning.bn).map((w) => w.id).join(', ')),
          check('Foundation word ids are unique', new Set(FOUNDATION_WORDS.map((w) => w.id)).size === FOUNDATION_WORDS.length),
        ],
      };
    },
  },
  {
    id: 'content-foundation',
    group: 'content',
    title: 'IELTS Foundation curriculum',
    what: 'Stages, steps and lessons of the guided path.',
    ai: false,
    run: async () => {
      const { CURRICULUM, PATH_LESSONS, PARALLEL_LESSONS } = await import('@/lib/foundation/curriculum');
      const table = CURRICULUM.map((s) => ({ stage: s.id, steps: s.steps.length, lessons: s.steps.flatMap((st) => st.lessons ?? []).length }));
      return {
        output: { stages: CURRICULUM.length, pathLessons: PATH_LESSONS.length, parallelLessons: PARALLEL_LESSONS.length, table },
        checks: [check('stages exist', CURRICULUM.length > 0, rows(CURRICULUM.length)), check('lessons exist on the path', PATH_LESSONS.length > 0, rows(PATH_LESSONS.length))],
      };
    },
  },
  {
    id: 'content-abroad',
    group: 'content',
    title: 'Study Abroad content',
    what: 'Countries, universities and scholarships in the registries.',
    ai: false,
    run: async () => {
      const { COUNTRIES } = await import('@/lib/content/countries');
      const { UNIVERSITIES } = await import('@/lib/content/universities');
      const { SCHOLARSHIPS } = await import('@/lib/content/scholarships');
      return {
        output: { countries: COUNTRIES.length, universities: UNIVERSITIES.length, scholarships: SCHOLARSHIPS.length },
        checks: [check('countries exist', COUNTRIES.length > 0, rows(COUNTRIES.length)), check('universities exist', UNIVERSITIES.length > 0, rows(UNIVERSITIES.length)), check('scholarships exist', SCHOLARSHIPS.length > 0, rows(SCHOLARSHIPS.length))],
      };
    },
  },
  {
    id: 'setup-env',
    group: 'setup',
    title: 'Setup and environment',
    what: 'Which services are configured on this deployment (yes/no only; no value is ever shown).',
    ai: false,
    run: async () => {
      const yes = (name: string) => Boolean(process.env[name]?.trim());
      const out = {
        deployment: { environment: process.env.VERCEL_ENV ?? 'local', region: process.env.VERCEL_REGION ?? '–', commit: (process.env.VERCEL_GIT_COMMIT_SHA ?? '').slice(0, 7) || '–', branch: process.env.VERCEL_GIT_COMMIT_REF ?? '–' },
        configured: {
          'Gemini key (GEMINI_API_KEY)': yes('GEMINI_API_KEY') || yes('GOOGLE_API_KEY'),
          'Firebase project id': yes('NEXT_PUBLIC_FIREBASE_PROJECT_ID'),
          'Firebase web key': yes('NEXT_PUBLIC_FIREBASE_API_KEY'),
          'Stripe secret key': yes('STRIPE_SECRET_KEY'),
          'Stripe webhook secret': yes('STRIPE_WEBHOOK_SECRET'),
          'Developer check list (DEV_CHECK_EMAILS)': yes('DEV_CHECK_EMAILS'),
        },
        modelChains: MODEL_CHAINS,
        notes: ['Premium upgrade after payment is not built yet (webhook TODO): keep the Stripe secret key unset in production until it is.'],
      };
      return {
        output: out,
        checks: [
          check('AI key is configured', out.configured['Gemini key (GEMINI_API_KEY)']),
          check('Firebase is configured', out.configured['Firebase project id'] && out.configured['Firebase web key']),
          check('Stripe live payments are OFF while the webhook is unfinished', !out.configured['Stripe secret key'], out.configured['Stripe secret key'] ? 'A Stripe key is set: people could be charged and stay on Free' : 'not set'),
        ],
      };
    },
  },
];

export const SCENARIOS: Scenario[] = [...aiScenarios, ...contentScenarios];
export const getScenario = (id: string) => SCENARIOS.find((s) => s.id === id);
