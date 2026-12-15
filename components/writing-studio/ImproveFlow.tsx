'use client';

import { useMemo, useState } from 'react';
import { CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Callout, Panel, Section, StatusChip } from '@/components/ds';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useProfile } from '@/components/providers/ProfileProvider';
import { writingImprove } from '@/lib/ai/client';
import type { ImprovedComposition } from '@/lib/ai/server/assess/improve';
import { getErrorCode } from '@/lib/learning/error-codes';
import { isGraded, type UnifiedFeedback } from '@/lib/writing-studio/feedback';
import { updateSubmission } from '@/lib/writing-studio/progress';

const T = {
  en: {
    title: 'Fix it yourself first',
    intro: 'Mino flagged these sentences. Try to correct each one in your own words. The improved version opens after you have tried.',
    yourFix: 'Your correction',
    show: 'Show the improved version',
    stuck: 'I tried and I am stuck, show it anyway',
    needEdit: 'Change at least one sentence, or choose "I tried and I am stuck".',
    loading: 'Mino is improving your answer…',
    failed: 'Mino could not write the improved version just now. Your corrections are kept.',
    retry: 'Try again',
    signedOut: 'The improved version needs you to be signed in.',
    layer1: 'Your original',
    layer2: 'Improved version (your ideas)',
    layer3: 'Why it is better',
    ownTitle: 'Now say it in your own words',
    ownBody: 'Pick the first change below and write that sentence again in your own words, not by copying the improved one.',
    ownSave: 'Save my sentence',
    ownSame: 'That is the same as the improved sentence. Change it to your own words.',
    ownSaved: 'Saved. Your own rewrite is part of this answer in My submissions.',
    original: 'Original',
    improved: 'Improved',
  },
  bn: {
    title: 'আগে নিজে ঠিক করুন',
    intro: 'Mino এই বাক্যগুলো চিহ্নিত করেছে। প্রতিটি নিজের ভাষায় ঠিক করার চেষ্টা করুন। চেষ্টার পরেই উন্নত লেখা খুলবে।',
    yourFix: 'আপনার সংশোধন',
    show: 'উন্নত লেখা দেখান',
    stuck: 'চেষ্টা করেছি, পারছি না, তবুও দেখান',
    needEdit: 'অন্তত একটা বাক্য বদলান, নয়তো "চেষ্টা করেছি, পারছি না" বেছে নিন।',
    loading: 'Mino আপনার লেখা উন্নত করছে…',
    failed: 'Mino এখন উন্নত লেখা তৈরি করতে পারল না। আপনার সংশোধন রাখা আছে।',
    retry: 'আবার চেষ্টা করুন',
    signedOut: 'উন্নত লেখা পেতে সাইন-ইন থাকতে হবে।',
    layer1: 'আপনার মূল লেখা',
    layer2: 'উন্নত লেখা (আপনার ধারণা)',
    layer3: 'কেন এটা ভালো',
    ownTitle: 'এবার নিজের ভাষায় লিখুন',
    ownBody: 'নিচের প্রথম পরিবর্তনের বাক্যটা আপনার নিজের ভাষায় আবার লিখুন, উন্নত বাক্য কপি না করে।',
    ownSave: 'আমার বাক্য সংরক্ষণ করুন',
    ownSame: 'এটা উন্নত বাক্যের হুবহু কপি। নিজের ভাষায় বদলান।',
    ownSaved: 'সংরক্ষিত। আপনার নিজের লেখা "আমার জমা দেওয়া লেখা"-য় এই উত্তরের অংশ হয়ে থাকবে।',
    original: 'মূল',
    improved: 'উন্নত',
  },
} as const;

const sentencesOf = (text: string) => text.replace(/\s+/g, ' ').match(/[^.!?]+[.!?]?/g)?.map((s) => s.trim()).filter(Boolean) ?? [];
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9']+/g, ' ').trim();

/** The whole sentences of the answer that Mino flagged (a mistake's quote or a better-sentence original sits inside them). */
export function flaggedSentences(feedback: Pick<UnifiedFeedback, 'mistakes' | 'betterSentences'>, essay: string, max = 4): string[] {
  const sentences = sentencesOf(essay);
  const pieces = [...feedback.mistakes.map((m) => m.quote), ...(feedback.betterSentences ?? []).map((b) => b.original)];
  const out: string[] = [];
  for (const piece of pieces) {
    const hit = sentences.find((s) => norm(s).includes(norm(piece)) || norm(piece).includes(norm(s)));
    if (hit && !out.includes(hit)) out.push(hit);
    if (out.length >= max) break;
  }
  return out;
}

/**
 * Self-correction before the model rewrite: the learner fixes the flagged sentences first, and only then Mino shows an improved
 * version of their OWN answer, with the reasons, and asks them to rewrite one sentence in their own words.
 */
export function ImproveFlow({
  feedback,
  essay,
  task,
  prompt,
  chartText,
  submissionId,
}: {
  feedback: UnifiedFeedback;
  essay: string;
  task: 1 | 2;
  prompt: string;
  chartText?: string;
  submissionId: string;
}) {
  const { locale } = useLocale();
  const L = T[locale === 'bn' ? 'bn' : 'en'];
  const { updateProfile } = useProfile();
  const flagged = useMemo(() => flaggedSentences(feedback, essay), [feedback, essay]);
  const [fixes, setFixes] = useState<string[]>(() => flagged);
  const [phase, setPhase] = useState<'correct' | 'loading' | 'failed' | 'done'>('correct');
  const [note, setNote] = useState('');
  const [improved, setImproved] = useState<ImprovedComposition | null>(null);
  const [own, setOwn] = useState('');
  const [ownState, setOwnState] = useState<'idle' | 'same' | 'saved'>('idle');
  const [signedOut, setSignedOut] = useState(false);

  // Only a real assessment of a real answer has sentences worth correcting. Nothing to fix: nothing to show.
  if (!isGraded(feedback) || flagged.length === 0) return null;

  const corrections = flagged.map((original, i) => ({ original, fixed: fixes[i] ?? original })).filter((c) => c.fixed.trim() !== c.original.trim());

  const run = async (skipCheck: boolean) => {
    if (!skipCheck && corrections.length === 0) return setNote(L.needEdit);
    setNote('');
    setPhase('loading');
    const res = await writingImprove({ task, prompt, chartText, original: essay, corrections, language: locale === 'bn' ? 'bn' : 'en' });
    if (!res.ok) {
      setSignedOut(res.error === 'unauthenticated');
      setPhase('failed');
      return;
    }
    setImproved(res.improved);
    setPhase('done');
    updateProfile((p) => ({ ...p, writingStudio: updateSubmission(p.writingStudio, submissionId, { corrections, improvedText: res.improved.improvedText }) }));
  };

  const first = improved?.changes[0];
  const saveOwn = () => {
    if (!first) return;
    if (norm(own) === norm(first.improved)) return setOwnState('same');
    setOwnState('saved');
    updateProfile((p) => ({ ...p, writingStudio: updateSubmission(p.writingStudio, submissionId, { ownRewrite: { improved: first.improved, mine: own.trim() } }) }));
  };

  return (
    <Section title={L.title} variant="label">
      <div className="space-y-3" data-testid="improve-flow" data-phase={phase}>
        {phase === 'correct' || phase === 'failed' ? (
          <>
            <Callout tone="neutral" icon={Sparkles}>{L.intro}</Callout>
            {flagged.map((original, i) => (
              <Panel key={original} className="space-y-2 p-3.5">
                <p className="text-sm" lang="en"><span className="rounded bg-destructive-soft px-1 py-0.5">{original}</span></p>
                <label className="block space-y-1 text-xs font-medium" htmlFor={`fix-${i}`}>
                  {L.yourFix}
                  <Textarea id={`fix-${i}`} data-testid="self-fix" lang="en" rows={2} spellCheck={false} value={fixes[i] ?? original} onChange={(e) => setFixes((f) => f.map((x, j) => (j === i ? e.target.value : x)))} className="text-sm" />
                </label>
              </Panel>
            ))}
            {phase === 'failed' && (
              <Callout tone="warning">{signedOut ? L.signedOut : L.failed}</Callout>
            )}
            {note && <p className="text-sm text-destructive" role="alert" data-testid="improve-note">{note}</p>}
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button onClick={() => void run(false)} data-testid="improve-show">{phase === 'failed' ? L.retry : L.show}</Button>
              <Button variant="ghost" onClick={() => void run(true)} data-testid="improve-stuck">{L.stuck}</Button>
            </div>
          </>
        ) : phase === 'loading' ? (
          <div className="flex items-center gap-2 text-sm text-muted-foreground" role="status"><Loader2 className="size-4 animate-spin" /> {L.loading}</div>
        ) : (
          improved && (
            <div className="space-y-4" data-testid="improve-result">
              <Panel className="space-y-1.5 p-3.5"><p className="text-xs font-semibold text-muted-foreground uppercase">{L.layer1}</p><p className="whitespace-pre-line text-sm" lang="en">{essay}</p></Panel>
              <Panel className="space-y-1.5 border-brand/30 bg-brand-soft p-3.5"><p className="text-xs font-semibold text-brand uppercase">{L.layer2}</p><p className="whitespace-pre-line text-sm" lang="en" data-testid="improved-text">{improved.improvedText}</p></Panel>
              {improved.changes.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-muted-foreground uppercase">{L.layer3}</p>
                  {improved.changes.map((c, i) => (
                    <Panel key={i} className="space-y-1 p-3.5 text-sm" data-testid="improve-change">
                      <p lang="en"><span className="text-muted-foreground line-through">{c.original}</span> → <span className="font-medium">{c.improved}</span></p>
                      <p className="text-muted-foreground">{c.why}</p>
                      {c.code && getErrorCode(c.code) && <StatusChip>{getErrorCode(c.code)!.bn}</StatusChip>}
                    </Panel>
                  ))}
                  <Panel className="space-y-2 p-3.5" data-testid="own-rewrite">
                    <p className="text-sm font-medium">{L.ownTitle}</p>
                    <p className="text-xs text-muted-foreground">{L.ownBody}</p>
                    <p className="text-sm" lang="en"><span className="font-medium">{L.original}:</span> {first!.original}</p>
                    <Textarea data-testid="own-sentence" lang="en" rows={2} spellCheck={false} value={own} onChange={(e) => { setOwn(e.target.value); setOwnState('idle'); }} className="text-sm" />
                    {ownState === 'same' && <p className="text-sm text-destructive" role="alert">{L.ownSame}</p>}
                    {ownState === 'saved' ? (
                      <p className="flex items-center gap-1.5 text-sm text-success" data-testid="own-saved"><CheckCircle2 className="size-4" /> {L.ownSaved}</p>
                    ) : (
                      <Button size="sm" onClick={saveOwn} disabled={own.trim().split(/\s+/).length < 3} data-testid="own-save">{L.ownSave}</Button>
                    )}
                  </Panel>
                </div>
              )}
            </div>
          )
        )}
      </div>
    </Section>
  );
}
