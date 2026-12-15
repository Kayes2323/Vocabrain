'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import { Callout, Panel } from '@/components/ds';
import { useBrain } from '@/components/providers/BrainProvider';
import { useLocale } from '@/components/providers/LocaleProvider';
import { MeaningCard } from '@/components/reading/MeaningCard';
import { keepWordVisible } from '@/components/reading/CardFrame';
import { sentenceAt, tokenize } from '@/components/reading/tokenize';
import { meaningWordInfo, resultLemma, useMeaningLookup } from '@/components/reading/word-meaning';
import { lemmaCandidates, unknownWordInfo } from '@/lib/content/dictionary';
import { wordId } from '@/lib/engine';
import type { PassageLocation } from '@/lib/ielts/evidence';
import type { ObjectivePart } from '@/lib/ielts/model';
import { cn } from '@/lib/utils';

export interface EvidenceFocus {
  partId: string;
  questionId: string;
}

const T = {
  en: {
    title: 'Passage with evidence',
    hint: 'Highlighted text is where an answer comes from. Tap a highlight to see its question, or tap any word to look it up and save it.',
    usedBy: 'Answers found here',
    question: (n: number) => `Q${n}`,
    yourAnswer: 'Your answer',
    correctAnswer: 'Correct answer',
    noAnswer: 'No answer',
    saved: (w: string) => `Saved "${w}" to your notebook`,
    saveError: 'Could not save this word. Try again.',
    close: 'Clear highlight',
    paragraph: 'Paragraph',
  },
  bn: {
    title: 'প্রমাণসহ প্যাসেজ',
    hint: 'হাইলাইট করা অংশেই উত্তরটা আছে। হাইলাইটে ট্যাপ করলে প্রশ্নটা দেখাবে, যেকোনো শব্দে ট্যাপ করলে অর্থ দেখে সেভ করতে পারবেন।',
    usedBy: 'এখানে যে উত্তরগুলো আছে',
    question: (n: number) => `প্রশ্ন ${n}`,
    yourAnswer: 'আপনার উত্তর',
    correctAnswer: 'সঠিক উত্তর',
    noAnswer: 'উত্তর দেননি',
    saved: (w: string) => `"${w}" আপনার নোটবুকে সেভ হয়েছে`,
    saveError: 'শব্দটা সেভ করা গেল না। আবার চেষ্টা করুন।',
    close: 'হাইলাইট সরান',
    paragraph: 'অনুচ্ছেদ',
  },
} as const;

export interface EvidenceItem {
  questionId: string;
  number: number;
  prompt?: string;
  given: string;
  unanswered: boolean;
  correct: boolean;
  expected: string;
  location: PassageLocation;
}

/** A passage shown after the test: every answer's evidence is highlighted, in both directions (answer to passage, passage to answers). */
export function EvidencePassage({
  part,
  testId,
  licenseStatus,
  items,
  focus,
  onFocus,
}: {
  part: ObjectivePart;
  testId: string;
  licenseStatus: 'original' | 'licensed' | 'public-domain' | string;
  items: EvidenceItem[];
  focus: EvidenceFocus | null;
  onFocus: (f: EvidenceFocus | null) => void;
}) {
  const { locale } = useLocale();
  const s = T[locale === 'bn' ? 'bn' : 'en'];
  const brain = useBrain();
  const passage = part.passage!;
  const [word, setWord] = useState<{ key: string; token: string; sentence: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const meaning = useMeaningLookup(`${testId}:${part.id}`);
  const rootRef = useRef<HTMLDivElement>(null);

  const focused = focus && focus.partId === part.id ? items.find((i) => i.questionId === focus.questionId) : undefined;

  useEffect(() => {
    if (!focused) return;
    const el = rootRef.current?.querySelector<HTMLElement>('[data-focus="true"]');
    if (el && typeof el.scrollIntoView === 'function') {
      const calm = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
    }
  }, [focused]);

  const byParagraph = useMemo(() => {
    const m = new Map<number, EvidenceItem[]>();
    for (const it of items) if (it.location.kind !== 'unlocated') m.set(it.location.paragraphIndex, [...(m.get(it.location.paragraphIndex) ?? []), it]);
    return m;
  }, [items]);

  const select = useCallback(
    (key: string, token: string, sentence: string) => {
      setWord({ key, token, sentence });
      void meaning.lookup(token, sentence);
    },
    [meaning],
  );

  const save = async () => {
    if (!word) return;
    setSaving(true);
    try {
      const r = meaning.result;
      const saved = await brain.save(
        r?.kind === 'mino' ? meaningWordInfo(r.meaning) : (r?.info ?? unknownWordInfo(word.token)),
        { type: 'reading-passage', title: passage.title, passageId: `${testId}:${part.id}`, licenseStatus: licenseStatus as 'original' },
        word.sentence,
      );
      toast.success(s.saved(saved.word));
    } catch {
      toast.error(s.saveError);
    } finally {
      setSaving(false);
    }
  };
  const savedLemmas = new Set(brain.words.map((w) => w.lemma));
  const isSaved = (tok: string) => lemmaCandidates(tok).some((c) => savedLemmas.has(c));
  const selectedSavedId = word
    ? brain.words.find((w) => lemmaCandidates(word.token).includes(w.lemma) || (resultLemma(meaning.result) && w.id === wordId(resultLemma(meaning.result)!)))?.id
    : undefined;

  return (
    <div ref={rootRef} className="space-y-3" data-testid="evidence-passage" data-part={part.id}>
      <p className="text-sm text-muted-foreground">{s.hint}</p>
      {focused && (
        <Panel className="space-y-1 text-sm" data-testid="evidence-focus-card">
          <p className="font-semibold">
            {s.question(focused.number)}
            {focused.prompt && <span className="font-normal text-muted-foreground"> · {focused.prompt}</span>}
          </p>
          <p>
            {s.yourAnswer}: <span className={focused.correct ? 'text-emerald-700 dark:text-emerald-400' : 'text-destructive'}>{focused.unanswered ? s.noAnswer : focused.given}</span>
            {!focused.correct && (
              <>
                {' · '}
                {s.correctAnswer}: <span className="font-medium">{focused.expected}</span>
              </>
            )}
          </p>
          <button type="button" className="text-xs underline underline-offset-4" onClick={() => onFocus(null)}>
            {s.close}
          </button>
        </Panel>
      )}
      <article className="space-y-4 text-[16px] leading-[1.75]" lang="en">
        {passage.paragraphs.map((p, pi) => {
          const here = byParagraph.get(pi) ?? [];
          const spans = here.flatMap((it) => (it.location.kind === 'span' ? [{ it, start: it.location.start, end: it.location.end }] : []));
          const focusedHere = focused && focused.location.kind !== 'unlocated' && focused.location.paragraphIndex === pi;
          return (
            <div key={p.id} data-paragraph={p.id} className={cn('rounded-lg', focusedHere && 'bg-brand-soft/40')}>
              <p>
                {p.labelled && <span className="mr-2 font-semibold">{p.id}</span>}
                {tokenize(p.text).map((tok, ti) => {
                  const covering = spans.filter((sp) => tok.start >= sp.start && tok.start < sp.end);
                  const isFocus = !!focused && covering.some((c) => c.it.questionId === focused.questionId);
                  const key = `${pi}:${ti}`;
                  const common = covering.length
                    ? cn(
                        'rounded-[3px] px-[1px]',
                        isFocus ? 'bg-amber-300/70 text-foreground dark:bg-amber-400/40' : 'bg-amber-200/40 dark:bg-amber-300/15',
                      )
                    : 'rounded-[3px] px-[1px]';
                  if (!tok.isWord) {
                    return (
                      <span key={ti} className={covering.length ? common : undefined} data-evidence={covering.length ? covering.map((c) => c.it.number).join(',') : undefined} data-focus={isFocus ? 'true' : undefined}>
                        {tok.text}
                      </span>
                    );
                  }
                  return (
                    <button
                      key={ti}
                      type="button"
                      data-evidence={covering.length ? covering.map((c) => c.it.number).join(',') : undefined}
                      data-focus={isFocus ? 'true' : undefined}
                      onClick={(e) => {
                        if (covering.length && !(word?.key === key)) {
                          const first = covering[0].it;
                          onFocus({ partId: part.id, questionId: first.questionId });
                        }
                        keepWordVisible(e.currentTarget);
                        select(key, tok.text, sentenceAt(p.text, tok.start));
                      }}
                      className={cn(
                        common,
                        'text-left transition-colors hover:bg-brand-soft focus-visible:bg-brand-soft focus-visible:outline-none',
                        isSaved(tok.text) && 'underline decoration-brand decoration-2 underline-offset-4',
                        word?.key === key && 'bg-brand-soft text-brand',
                      )}
                    >
                      {tok.text}
                    </button>
                  );
                })}
              </p>
              {here.length > 0 && (
                <p className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground" data-testid="paragraph-answers">
                  <span>{s.usedBy}:</span>
                  {here.map((it) => (
                    <button
                      key={it.questionId}
                      type="button"
                      data-testid="paragraph-answer-chip"
                      onClick={() => onFocus({ partId: part.id, questionId: it.questionId })}
                      className={cn(
                        'rounded-full border px-2 py-0.5 font-medium tabular-nums',
                        it.correct ? 'border-emerald-500/40 text-emerald-700 dark:text-emerald-400' : 'border-destructive/40 text-destructive',
                        focused?.questionId === it.questionId && 'bg-muted',
                      )}
                    >
                      {s.question(it.number)}
                    </button>
                  ))}
                </p>
              )}
            </div>
          );
        })}
      </article>
      {word && <MeaningCard token={word.token} result={meaning.result} savedId={selectedSavedId} saving={saving} onSave={save} onDismiss={() => setWord(null)} />}
      {items.some((i) => i.location.kind === 'unlocated') && (
        <Callout>
          {locale === 'bn' ? 'কিছু উত্তরের প্রমাণ-অংশ নিশ্চিতভাবে খুঁজে পাওয়া যায়নি; সেগুলোর জন্য ব্যাখ্যা দেখুন।' : 'For a few answers the exact evidence could not be placed in the passage; use their explanation.'}
        </Callout>
      )}
    </div>
  );
}

