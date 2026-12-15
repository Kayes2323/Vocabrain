'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Panel } from '@/components/ds';
import { useLocale } from '@/components/providers/LocaleProvider';
import { checkDictation, type DictationResult } from '@/lib/ielts/dictation';
import { estimateLineStarts, type ScriptLocation } from '@/lib/ielts/evidence';
import type { ObjectivePart } from '@/lib/ielts/model';
import { cn } from '@/lib/utils';
import type { EvidenceFocus } from './EvidencePassage';

const T = {
  en: {
    modeRead: 'Read along',
    modeDictation: 'Dictation',
    readHint: 'Every line is shown. A tag such as Q3 means that answer was said in this line; tap it to see your answer.',
    dictHint: 'Pick a line, listen, type what you hear, then check. Case and punctuation do not count.',
    voiceNote: "The line is read by your browser's voice, not by the test recording.",
    noVoice: 'This browser cannot read the line aloud. Read it silently, then type it from memory.',
    play: 'Play line',
    check: 'Check',
    typed: 'What you heard',
    again: 'Try another line',
    heard: (c: number, t: number) => `${c} of ${t} words right`,
    perfect: 'Every word right.',
    extra: 'Extra words you typed',
    question: (n: number) => `Q${n}`,
    yourAnswer: 'Your answer',
    correctAnswer: 'Correct answer',
    noAnswer: 'No answer',
    close: 'Clear highlight',
    shortLine: 'Too short for dictation',
    unlocated: 'For a few answers the exact line could not be found; use their explanation.',
    part: (n: number) => `Part ${n}`,
    pickLine: 'Choose a line to practise',
    playFrom: 'Play from here',
    approx: 'Starting points are estimates (the recording has no exact line times), so playback begins a few seconds before the line.',
  },
  bn: {
    modeRead: 'পড়তে পড়তে দেখুন',
    modeDictation: 'Dictation',
    readHint: 'প্রতিটি লাইন দেখানো আছে। Q3-এর মতো ট্যাগ মানে ওই উত্তরটা এই লাইনেই বলা হয়েছে; ট্যাপ করলে আপনার উত্তর দেখাবে।',
    dictHint: 'একটা লাইন বেছে নিন, শুনুন, যা শুনলেন তা লিখুন, তারপর চেক করুন। বড়-ছোট হাতের অক্ষর ও যতিচিহ্ন ধরা হবে না।',
    voiceNote: 'লাইনটা আপনার ব্রাউজারের ভয়েসে পড়া হয়, টেস্টের রেকর্ডিংয়ে নয়।',
    noVoice: 'এই ব্রাউজার লাইনটা পড়ে শোনাতে পারে না। চুপচাপ পড়ে নিয়ে মনে করে লিখুন।',
    play: 'লাইনটা শুনুন',
    check: 'চেক করুন',
    typed: 'যা শুনলেন',
    again: 'আরেকটা লাইন',
    heard: (c: number, t: number) => `${t}টার মধ্যে ${c}টা শব্দ ঠিক`,
    perfect: 'সব শব্দ ঠিক।',
    extra: 'আপনি বাড়তি যে শব্দ লিখেছেন',
    question: (n: number) => `প্রশ্ন ${n}`,
    yourAnswer: 'আপনার উত্তর',
    correctAnswer: 'সঠিক উত্তর',
    noAnswer: 'উত্তর দেননি',
    close: 'হাইলাইট সরান',
    shortLine: 'Dictation-এর জন্য খুব ছোট',
    unlocated: 'কিছু উত্তরের লাইন নিশ্চিতভাবে পাওয়া যায়নি; সেগুলোর জন্য ব্যাখ্যা দেখুন।',
    part: (n: number) => `Part ${n}`,
    pickLine: 'অনুশীলনের জন্য একটা লাইন বেছে নিন',
    playFrom: 'এখান থেকে শুনুন',
    approx: 'শুরুর সময়গুলো আনুমানিক (রেকর্ডিংয়ে প্রতিটি লাইনের সঠিক সময় নেই), তাই লাইনের কয়েক সেকেন্ড আগে থেকে বাজবে।',
  },
} as const;

export interface TranscriptItem {
  questionId: string;
  number: number;
  prompt?: string;
  given: string;
  unanswered: boolean;
  correct: boolean;
  expected: string;
  location: ScriptLocation;
}

const wordsIn = (s: string) => (s.match(/\S+/g) ?? []).length;

/** The Listening transcript after the test: read along with answer tags on the lines they come from, or practise a line as a dictation. */
export function EvidenceTranscript({
  parts,
  itemsByPart,
  focus,
  onFocus,
}: {
  parts: ObjectivePart[];
  itemsByPart: Map<string, TranscriptItem[]>;
  focus: EvidenceFocus | null;
  onFocus: (f: EvidenceFocus | null) => void;
}) {
  const { locale } = useLocale();
  const s = T[locale === 'bn' ? 'bn' : 'en'];
  const [mode, setMode] = useState<'read' | 'dictation'>('read');
  const rootRef = useRef<HTMLDivElement>(null);
  const scripted = parts.filter((p) => p.audio?.script?.length);
  const audioRefs = useRef(new Map<string, HTMLAudioElement>());
  // Estimated line starts per part, only where the recording's structure allows it.
  const starts = useMemo(() => {
    const m = new Map<string, number[]>();
    for (const p of parts) {
      const est = p.audio ? estimateLineStarts(p.audio) : undefined;
      if (est) m.set(p.id, est);
    }
    return m;
  }, [parts]);
  const playFrom = (partId: string, at: number) => {
    const el = audioRefs.current.get(partId);
    if (!el) return;
    el.currentTime = Math.max(0, at - 3);
    void el.play().catch(() => {});
  };

  const focusedItem = useMemo(() => {
    if (!focus) return undefined;
    return itemsByPart.get(focus.partId)?.find((i) => i.questionId === focus.questionId);
  }, [focus, itemsByPart]);

  useEffect(() => {
    if (!focusedItem) return;
    setMode('read');
    const id = window.setTimeout(() => {
      const el = rootRef.current?.querySelector<HTMLElement>('[data-focus="true"]');
      if (el && typeof el.scrollIntoView === 'function') {
        const calm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
      }
    }, 60);
    return () => window.clearTimeout(id);
  }, [focusedItem]);

  const anyUnlocated = [...itemsByPart.values()].some((list) => list.some((i) => i.location.kind === 'unlocated'));

  return (
    <div ref={rootRef} className="space-y-3" data-testid="evidence-transcript">
      <div role="tablist" className="inline-flex rounded-lg border p-0.5 text-sm">
        {(['read', 'dictation'] as const).map((m) => (
          <button
            key={m}
            role="tab"
            aria-selected={mode === m}
            data-testid={`tx-mode-${m}`}
            onClick={() => setMode(m)}
            className={cn('rounded-md px-3 py-1.5', mode === m ? 'bg-muted font-medium' : 'text-muted-foreground')}
          >
            {m === 'read' ? s.modeRead : s.modeDictation}
          </button>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">{mode === 'read' ? s.readHint : s.dictHint}</p>
      {mode === 'read' && focusedItem && (
        <Panel className="space-y-1 text-sm" data-testid="evidence-focus-card">
          <p className="font-semibold">
            {s.question(focusedItem.number)}
            {focusedItem.prompt && <span className="font-normal text-muted-foreground"> · {focusedItem.prompt}</span>}
          </p>
          <p>
            {s.yourAnswer}: <span className={focusedItem.correct ? 'text-emerald-700 dark:text-emerald-400' : 'text-destructive'}>{focusedItem.unanswered ? s.noAnswer : focusedItem.given}</span>
            {!focusedItem.correct && (
              <>
                {' · '}
                {s.correctAnswer}: <span className="font-medium">{focusedItem.expected}</span>
              </>
            )}
          </p>
          <button type="button" className="text-xs underline underline-offset-4" onClick={() => onFocus(null)}>
            {s.close}
          </button>
        </Panel>
      )}
      <div className="space-y-2">
        {scripted.map((p) => {
          const items = itemsByPart.get(p.id) ?? [];
          const open = !!focus && focus.partId === p.id;
          return (
            <details key={p.id} className="rounded-xl border px-4 py-3 text-sm" open={open || undefined} data-part={p.id}>
              <summary className="cursor-pointer font-medium">
                {s.part(p.number)}
                {p.title && <span className="font-normal text-muted-foreground"> · {p.title}</span>}
              </summary>
              {mode === 'read' ? (
                <div className="mt-3 space-y-2" lang="en">
                  {starts.get(p.id) && p.audio?.src && (
                    <div className="space-y-1" lang={locale === 'bn' ? 'bn' : 'en'}>
                      <audio ref={(el) => { if (el) audioRefs.current.set(p.id, el); }} src={p.audio.src} controls preload="none" className="w-full" data-testid="tx-audio" />
                      <p className="text-xs text-muted-foreground">{s.approx}</p>
                    </div>
                  )}
                  {p.audio!.script!.map((line, i) => {
                    const tagged = items.filter((it) => it.location.kind === 'line' && it.location.lineIndex === i);
                    const isFocus = !!focusedItem && focus?.partId === p.id && tagged.some((it) => it.questionId === focusedItem.questionId);
                    return (
                      <p key={i} data-testid="tx-line" data-line={i} data-focus={isFocus ? 'true' : undefined} className={cn('rounded-md px-1.5 py-0.5', tagged.length && 'bg-amber-200/40 dark:bg-amber-300/15', isFocus && 'bg-amber-300/70 dark:bg-amber-400/40')}>
                        {starts.get(p.id) && p.audio?.src && (
                          <button type="button" data-testid="tx-play-from" aria-label={s.playFrom} title={s.playFrom} onClick={() => playFrom(p.id, starts.get(p.id)![i])} className="mr-1 inline-flex size-6 items-center justify-center rounded-full border align-middle text-muted-foreground hover:bg-muted">
                            <Play className="size-3" />
                          </button>
                        )}
                        <span className="font-semibold">{line.speaker}:</span> {line.text}{' '}
                        {tagged.map((it) => (
                          <button
                            key={it.questionId}
                            type="button"
                            data-testid="tx-answer-tag"
                            onClick={() => onFocus({ partId: p.id, questionId: it.questionId })}
                            className={cn('ml-1 rounded-full border px-2 py-0.5 align-baseline text-xs font-medium tabular-nums', it.correct ? 'border-emerald-500/40 text-emerald-700 dark:text-emerald-400' : 'border-destructive/40 text-destructive')}
                          >
                            {s.question(it.number)}
                          </button>
                        ))}
                      </p>
                    );
                  })}
                </div>
              ) : (
                <DictationLines part={p} s={s} />
              )}
            </details>
          );
        })}
      </div>
      {anyUnlocated && <p className="text-xs text-muted-foreground">{s.unlocated}</p>}
    </div>
  );
}

function DictationLines({ part, s }: { part: ObjectivePart; s: (typeof T)['en'] | (typeof T)['bn'] }) {
  const script = part.audio!.script!;
  const [picked, setPicked] = useState<number | null>(null);
  const [typed, setTyped] = useState('');
  const [result, setResult] = useState<DictationResult | null>(null);
  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const play = () => {
    if (picked === null || !canSpeak) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(script[picked].text);
    u.lang = script[picked].accent ?? 'en-GB';
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  };

  return (
    <div className="mt-3 space-y-3" data-testid="dictation">
      {picked === null ? (
        <>
          <p className="text-muted-foreground">{s.pickLine}</p>
          <ol className="space-y-1" lang="en">
            {script.map((line, i) => {
              const long = wordsIn(line.text) >= 4;
              return (
                <li key={i}>
                  <button type="button" disabled={!long} data-testid="dictation-line" onClick={() => { setPicked(i); setTyped(''); setResult(null); }} className="w-full rounded-md px-2 py-1 text-left hover:bg-muted disabled:opacity-40" title={long ? undefined : s.shortLine}>
                    <span className="font-semibold">{line.speaker}:</span> <span className="text-muted-foreground">{wordsIn(line.text)} words</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-2">
            <Button type="button" variant="outline" size="sm" onClick={play} disabled={!canSpeak} data-testid="dictation-play">
              <Volume2 /> {s.play}
            </Button>
            <span className="text-xs text-muted-foreground">{canSpeak ? s.voiceNote : s.noVoice}</span>
          </div>
          <label className="block space-y-1">
            <span className="text-xs font-medium text-muted-foreground">{s.typed}</span>
            <textarea data-testid="dictation-input" value={typed} onChange={(e) => { setTyped(e.target.value); setResult(null); }} rows={3} lang="en" className="w-full rounded-lg border bg-background p-2 text-[16px]" />
          </label>
          <div className="flex gap-2">
            <Button type="button" size="sm" disabled={typed.trim().length === 0} onClick={() => setResult(checkDictation(script[picked].text, typed))} data-testid="dictation-check">
              {s.check}
            </Button>
            <Button type="button" size="sm" variant="ghost" onClick={() => { setPicked(null); setResult(null); }}>
              {s.again}
            </Button>
          </div>
          {result && (
            <div className="space-y-1" data-testid="dictation-result" data-exact={result.exact}>
              <p className="font-medium">{result.exact ? s.perfect : s.heard(result.correct, result.total)}</p>
              <p lang="en" className="leading-7">
                {result.words.map((w, i) => (
                  <span key={i} data-status={w.status} className={cn('mr-1 rounded px-1', w.status === 'ok' && 'text-emerald-700 dark:text-emerald-400', w.status === 'close' && 'bg-amber-200/50 dark:bg-amber-300/20', (w.status === 'missing' || w.status === 'wrong') && 'bg-destructive/15 text-destructive')}>
                    {w.word}
                  </span>
                ))}
              </p>
              {result.extra.length > 0 && <p className="text-xs text-muted-foreground">{s.extra}: {result.extra.join(', ')}</p>}
            </div>
          )}
        </>
      )}
    </div>
  );
}
