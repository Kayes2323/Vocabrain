import { z } from 'zod';
import type { AIProvider } from '../../types';
import { errorCodesFor, isErrorCode } from '../../../learning/error-codes';
import { MinoError } from '../errors';
import { FEEDBACK_QUALITY_RULES } from './index';

/**
 * "Optimized composition": an improved version of the learner's OWN answer, written only after they tried to fix their flagged
 * sentences themselves. It keeps their ideas and figures, improves clarity, grammar and word choice, and explains each important
 * change. It is never a Band 9 template and never adds ideas or data the learner did not write.
 */
const schema = z.object({
  improvedText: z.string().trim().min(1),
  changes: z
    .array(z.object({ original: z.string(), improved: z.string(), why: z.string(), code: z.string().optional() }))
    .default([]),
});

export interface ImprovedComposition {
  improvedText: string;
  changes: { original: string; improved: string; why: string; code?: string }[];
  model: string;
}

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9']+/g, ' ').trim();
const words = (s: string) => (s.trim().match(/\S+/g) ?? []).length;
const numbersIn = (s: string) => new Set(s.replace(/,/g, '').match(/\d+(?:\.\d+)?/g) ?? []);

export async function improveWriting(
  provider: AIProvider,
  input: { task: 1 | 2; prompt: string; chartText?: string; original: string; corrections: { original: string; fixed: string }[] },
  language: 'en' | 'bn',
): Promise<ImprovedComposition> {
  const fixes = input.corrections.length
    ? input.corrections.map((c) => `- "${c.original}" -> the learner wrote: "${c.fixed}"`).join('\n')
    : '(the learner did not change any sentence)';
  const system = `You are Mino, an experienced IELTS Writing coach. A learner wrote an answer, then tried to fix their flagged sentences themselves. Now write an IMPROVED VERSION of THEIR answer, so they can compare.
Rules:
- Keep the learner's position, ideas, structure and every figure they used. Do NOT add new ideas, examples, causes or data. Do NOT add a number that is not in their answer or in the task data.
- Improve clarity, grammar, word choice and linking. Where the learner's own correction was good, keep it.
- It must still sound like the same learner, one or two bands better at most. Never produce a "Band 9" showpiece, a memorised template, or fancy vocabulary for its own sake. Keep the length within 15% of the original.
- Then list up to 8 important changes. For each: "original" is a sentence copied exactly from the learner's answer, "improved" is your version of that sentence, "why" explains the change in 1-2 sentences, "code" is one error code from: ${errorCodesFor('writing').map((c) => c.code).join(', ')} (omit if none fits).
${FEEDBACK_QUALITY_RULES}
${language === 'bn' ? 'Write every "why" in friendly, respectful Bangla (always "আপনি"), keeping IELTS terms in English. Numbers and years in full ASCII digits. The improved text and all sentences stay in English.' : 'Write every "why" in clear, simple English.'}
Task ${input.task} prompt: ${input.prompt}
${input.chartText ? `Task data:\n${input.chartText}\n` : ''}Reply with ONLY JSON: {"improvedText":"<the improved answer>","changes":[{"original":"...","improved":"...","why":"...","code":"..."}]}`;
  const user = `<answer>\n${input.original}\n</answer>\nThe learner's own corrections of flagged sentences:\n${fixes}`;

  const result = await provider.run({ system, messages: [{ role: 'user', content: user }], tier: 'smart', json: true, maxOutputTokens: 4096, timeoutMs: 35_000, budgetMs: 80_000 });
  let data: z.infer<typeof schema>;
  try {
    data = schema.parse(JSON.parse(result.text.replace(/^```(?:json)?\s*|\s*```$/g, '')));
  } catch {
    throw new MinoError('unavailable', 'improvement was not valid JSON');
  }

  // Guards: the improvement must stay the learner's own answer.
  const o = words(input.original);
  const n = words(data.improvedText);
  if (n < o * 0.6 || n > o * 1.5) throw new MinoError('unavailable', 'improved version length is not close to the original');
  const allowed = new Set([...numbersIn(input.original), ...numbersIn(input.chartText ?? ''), ...input.corrections.flatMap((c) => [...numbersIn(c.fixed)])]);
  for (const num of numbersIn(data.improvedText)) if (!allowed.has(num)) throw new MinoError('unavailable', 'improved version added a figure');

  const text = norm(input.original);
  const changes = data.changes
    .filter((c) => c.original.trim() && text.includes(norm(c.original)) && c.improved.trim() && c.why.trim())
    .slice(0, 8)
    .map(({ code, ...c }) => (code && isErrorCode(code.trim()) ? { ...c, code: code.trim() } : c));
  return { improvedText: data.improvedText.trim(), changes, model: result.model };
}
