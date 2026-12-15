'use client';

import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Callout, EmptyState, PageHeader, Panel, Section, StatusChip } from '@/components/ds';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useProfile } from '@/components/providers/ProfileProvider';
import { getErrorCode } from '@/lib/learning/error-codes';
import { deriveFourMetrics } from '@/lib/learning/metrics';
import { checkRevisionAnswer, dueItems, exercisesFor, recordRevision, revisionSummary, emptyRevision } from '@/lib/learning/revision';
import type { RevisionItem } from '@/lib/models';

const TEXT = {
  en: {
    title: 'Revise today',
    subtitle: 'Mistakes that keep coming back, brought back on a 1, 3, 7, 14 and 30 day schedule. A mistake counts as mastered only after two independent successes on different days.',
    back: 'Writing Studio',
    emptyTitle: 'Nothing to revise yet',
    emptyBody: 'When the same mistake shows up in two of your assessed answers, it appears here to revise.',
    allDone: 'All done for today',
    allDoneBody: 'Nothing else is due. Come back tomorrow: Mino will bring back what is due then.',
    fixThis: 'Fix this phrase from your earlier writing',
    yourFix: 'Your fix',
    check: 'Check',
    show: 'Show the correction',
    next: 'Next',
    success: 'Correct. That counts as an independent success.',
    unsure: 'Mino cannot be sure this matches. No credit and no penalty. Compare with the correction below.',
    correction: 'Correction',
    shown: 'You looked at the correction first, so this does not count. It comes back tomorrow.',
    noExercise: 'There is no earlier phrase of yours saved for this mistake yet. Write another answer and it will come back here.',
    openPractice: 'Go to Writing Studio',
    streak: (n: number) => `${n} of 2 independent successes`,
    mastered: 'Mastered',
    metricsTitle: 'Your progress, four separate measures',
    metricsNote: 'They are not added together: doing, being right, doing it alone, and remembering are different things. "No evidence yet" means there is nothing to measure.',
    mDone: 'Done',
    mDoneBody: (l: number, s: number) => `${l} lessons, ${s} answers handed in`,
    mRight: 'Accuracy',
    mRightBody: (b: number, n: number) => `Writing band about ${b} (latest ${n} assessed)`,
    mAlone: 'On your own',
    mAloneBody: (p: number, n: number) => `You corrected ${p}% of ${n} flagged answers yourself before seeing the improved version`,
    mKept: 'Remembered',
    mKeptBody: (m: number, t: number) => `${m} of ${t} recurring mistakes mastered`,
    none: 'No evidence yet',
  },
  bn: {
    title: 'আজকের রিভিশন',
    subtitle: 'যেসব ভুল বারবার হয় সেগুলো ১, ৩, ৭, ১৪ ও ৩০ দিনের ব্যবধানে ফিরে আসে। আলাদা দিনে দুইবার সাহায্য ছাড়া ঠিক করতে পারলে তবেই ভুলটা আয়ত্ত হয়েছে ধরা হয়।',
    back: 'Writing Studio',
    emptyTitle: 'এখনও রিভিশনের কিছু নেই',
    emptyBody: 'আপনার Mino-চেক করা দুটো লেখায় একই ভুল এলে সেটা এখানে রিভিশনের জন্য আসবে।',
    allDone: 'আজকের মতো শেষ',
    allDoneBody: 'আর কিছু বাকি নেই। কাল আবার আসুন: Mino তখনকার বাকিগুলো ফিরিয়ে আনবে।',
    fixThis: 'আপনার আগের লেখা থেকে এই অংশটা ঠিক করুন',
    yourFix: 'আপনার সংশোধন',
    check: 'চেক করুন',
    show: 'সঠিক রূপটা দেখান',
    next: 'পরেরটা',
    success: 'ঠিক আছে। এটা সাহায্য ছাড়া সফল হিসেবে গণ্য হলো।',
    unsure: 'Mino নিশ্চিত নয় এটা মেলে কি না। নম্বর বা শাস্তি কিছুই নেই। নিচের সঠিক রূপের সাথে মিলিয়ে দেখুন।',
    correction: 'সঠিক রূপ',
    shown: 'আপনি আগে সঠিক রূপ দেখে ফেলেছেন, তাই এটা গণনায় আসেনি। কাল আবার আসবে।',
    noExercise: 'এই ভুলের জন্য আপনার আগের কোনো অংশ এখনও সেভ নেই। আরেকটা লেখা জমা দিলে সেটা এখানে আসবে।',
    openPractice: 'Writing Studio-তে যান',
    streak: (n: number) => `সাহায্য ছাড়া সফল ${n}/2`,
    mastered: 'আয়ত্ত',
    metricsTitle: 'আপনার অগ্রগতি, চারটা আলাদা মাপ',
    metricsNote: 'এগুলো যোগ করা হয় না: করা, ঠিক হওয়া, একা করা আর মনে রাখা আলাদা জিনিস। "এখনও প্রমাণ নেই" মানে মাপার মতো কিছু নেই।',
    mDone: 'করেছেন',
    mDoneBody: (l: number, s: number) => `${l}টা lesson, ${s}টা লেখা জমা`,
    mRight: 'সঠিকতা',
    mRightBody: (b: number, n: number) => `Writing band প্রায় ${b} (সর্বশেষ ${n}টা চেক করা লেখা)`,
    mAlone: 'নিজে নিজে',
    mAloneBody: (p: number, n: number) => `দাগ দেওয়া ${n}টা লেখার ${p}% আপনি নিজে ঠিক করেছেন, উন্নত রূপ দেখার আগেই`,
    mKept: 'মনে আছে',
    mKeptBody: (m: number, t: number) => `${t}টা বারবার-হওয়া ভুলের ${m}টা আয়ত্ত`,
    none: 'এখনও প্রমাণ নেই',
  },
} as const;

function ItemCard({ item, mistakes, T, onDone }: { item: RevisionItem; mistakes: { quote: string; fix: string; code?: string }[]; T: (typeof TEXT)['en'] | (typeof TEXT)['bn']; onDone: (outcome: 'success' | 'unsure', independent: boolean) => void }) {
  const def = getErrorCode(item.code);
  const exercise = exercisesFor(item.code, mistakes, 1)[0];
  const [typed, setTyped] = useState('');
  const [shown, setShown] = useState(false);
  const [result, setResult] = useState<null | { outcome: 'success' | 'unsure'; independent: boolean }>(null);

  const check = () => {
    if (!exercise) return;
    const outcome = checkRevisionAnswer(exercise.fix, typed);
    const r = { outcome, independent: !shown };
    setResult(r);
    onDone(r.outcome, r.independent);
  };

  return (
    <Panel className="space-y-3" data-testid="revision-item" data-code={item.code}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-semibold">{def?.bn ?? item.code}</p>
        <StatusChip tone="neutral">{T.streak(item.consecutiveIndependent)}</StatusChip>
      </div>
      {def && <p className="text-sm text-muted-foreground">{def.explainBn}</p>}
      {!exercise ? (
        <Callout>{T.noExercise}</Callout>
      ) : (
        <div className="space-y-2">
          <p className="text-sm font-medium">{T.fixThis}</p>
          <p lang="en" className="rounded-lg bg-muted px-3 py-2 text-[15px]" data-testid="revision-quote">{exercise.quote}</p>
          {!result && (
            <>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-muted-foreground">{T.yourFix}</span>
                <textarea data-testid="revision-input" lang="en" rows={2} value={typed} onChange={(e) => setTyped(e.target.value)} className="w-full rounded-lg border bg-background p-2 text-[16px]" />
              </label>
              {shown && <p lang="en" className="text-sm" data-testid="revision-correction"><span className="font-medium">{T.correction}:</span> {exercise.fix}</p>}
              <div className="flex flex-wrap gap-2">
                <Button size="sm" onClick={check} disabled={typed.trim().length === 0} data-testid="revision-check">{T.check}</Button>
                {!shown && <Button size="sm" variant="ghost" onClick={() => setShown(true)} data-testid="revision-show">{T.show}</Button>}
              </div>
            </>
          )}
          {result && (
            <div className="space-y-1 text-sm" data-testid="revision-result" data-outcome={result.outcome} data-independent={String(result.independent)}>
              <p className={result.outcome === 'success' && result.independent ? 'text-emerald-700 dark:text-emerald-400' : ''}>
                {!result.independent ? T.shown : result.outcome === 'success' ? T.success : T.unsure}
              </p>
              {(result.outcome === 'unsure' || !result.independent) && <p lang="en"><span className="font-medium">{T.correction}:</span> {exercise.fix}</p>}
            </div>
          )}
        </div>
      )}
    </Panel>
  );
}

/** Revise today: recurring mistakes on the 1/3/7/14/30 day schedule, built from the learner's own earlier mistakes. */
export default function RevisionPage() {
  const { locale } = useLocale();
  const { profile, updateProfile } = useProfile();
  const T = TEXT[locale === 'bn' ? 'bn' : 'en'];
  const [now] = useState(() => new Date().toISOString());
  const [doneToday, setDoneToday] = useState<string[]>([]);
  const mistakes = [...(profile?.revision?.phrases ?? []), ...(profile?.writingStudio.mistakes ?? [])];
  // Cards stay on screen after they are answered (so the result can be read); only the next visit drops them.
  const dueCodes = new Set(dueItems(profile?.revision, now, 2).map((i) => i.code));
  const visible = Object.values(profile?.revision?.items ?? {}).filter((i) => dueCodes.has(i.code) || doneToday.includes(i.code));
  const stillDue = visible.filter((i) => !doneToday.includes(i.code));
  const summary = revisionSummary(profile?.revision, now);
  // Only a mistake seen in at least two assessed answers is revised; a one-off slip is not.
  const eligible = Object.values(profile?.revision?.items ?? {}).filter((i) => i.occurrences >= 2).length;
  const metrics = profile ? deriveFourMetrics(profile, now) : null;

  const record = (code: string, outcome: 'success' | 'unsure', independent: boolean) => {
    updateProfile((p) => ({ ...p, revision: recordRevision(p.revision ?? emptyRevision(), code, outcome, independent, new Date().toISOString()) }));
    setDoneToday((d) => [...d, code]);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6" data-testid="revision-page">
      <PageHeader title={T.title} subtitle={T.subtitle} backHref="/ielts/writing-studio" backLabel={T.back} />

      {eligible === 0 ? (
        <EmptyState icon={RotateCcw} title={T.emptyTitle} description={T.emptyBody} />
      ) : (
        <div className="space-y-3">
          {visible.map((item) => (
            <ItemCard key={item.code} item={item} mistakes={mistakes} T={T} onDone={(o, ind) => record(item.code, o, ind)} />
          ))}
          {stillDue.length === 0 && <Callout tone="success" title={T.allDone}>{T.allDoneBody}</Callout>}
        </div>
      )}

      {metrics && (
        <Section title={T.metricsTitle} variant="label">
          <p className="mb-3 text-sm text-muted-foreground">{T.metricsNote}</p>
          <div className="grid gap-3 sm:grid-cols-2" data-testid="four-metrics">
            <Panel className="space-y-1 p-3.5" data-metric="completion">
              <p className="text-sm font-semibold">{T.mDone}</p>
              <p className="text-sm text-muted-foreground">{T.mDoneBody(metrics.completion.lessons, metrics.completion.submissions)}</p>
            </Panel>
            <Panel className="space-y-1 p-3.5" data-metric="accuracy">
              <p className="text-sm font-semibold">{T.mRight}</p>
              <p className="text-sm text-muted-foreground">{metrics.accuracy.writingBand === null ? T.none : T.mRightBody(metrics.accuracy.writingBand, metrics.accuracy.writingSamples)}</p>
            </Panel>
            <Panel className="space-y-1 p-3.5" data-metric="independence">
              <p className="text-sm font-semibold">{T.mAlone}</p>
              <p className="text-sm text-muted-foreground">{metrics.independence.selfCorrectedShare === null ? T.none : T.mAloneBody(metrics.independence.selfCorrectedShare, metrics.independence.selfCorrectedOf)}</p>
            </Panel>
            <Panel className="space-y-1 p-3.5" data-metric="retention">
              <p className="text-sm font-semibold">{T.mKept}</p>
              <p className="text-sm text-muted-foreground">{metrics.retention.tracked === 0 ? T.none : T.mKeptBody(metrics.retention.mastered, metrics.retention.tracked)}</p>
            </Panel>
          </div>
        </Section>
      )}

      <Button asChild variant="outline" className="w-full">
        <Link href="/ielts/writing-studio">{T.openPractice}</Link>
      </Button>
    </div>
  );
}
