'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle2, PenLine } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Panel } from '@/components/ds';
import { useWhen } from '@/components/brain/useWhen';
import { MinoCoachMascot } from '@/components/mino/MinoCoachMascot';
import { useLocale } from '@/components/providers/LocaleProvider';
import { MISSION_MIN_WORDS, brainSummary, dueWords, recallMinutes, sortForNotebook } from '@/lib/engine';
import type { BrainWord } from '@/lib/models';
import { BrainOverview } from './BrainOverview';
import type { BrainTab } from './BrainNav';
import type { JourneyStage } from '@/lib/engine';

/** Review: today's recall is the one big action. Below it, what comes up next and the whole journey at a glance. */
export function ReviewTab({ words, onTab, onOpenStage }: { words: BrainWord[]; onTab: (t: BrainTab) => void; onOpenStage: (s: JourneyStage) => void }) {
  const { t, n } = useLocale();
  const when = useWhen();
  const summary = brainSummary(words);
  const due = sortForNotebook(dueWords(words)).slice(0, 6);
  const allDone = summary.due === 0;
  const onlyNewDue = summary.due > 0 && dueWords(words).every((w) => w.recallCount === 0);

  return (
    <div className="space-y-5">
      <Panel variant="brand" className="space-y-4" data-testid="today-recall">
        <div className="flex items-center gap-3">
          <MinoCoachMascot size="sm" pose={allDone ? 'success' : 'idle'} className="shrink-0" />
          <div className="min-w-0 space-y-1">
            <h2 className="text-lg font-semibold">{t('brain.page.recallTitle')}</h2>
            {allDone ? (
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px] font-medium" data-testid="recall-done">
                <CheckCircle2 className="size-5 text-success" aria-hidden /> {t('brain.page.todayAllDone')}
                {summary.nextDueAt && <span className="text-sm font-normal text-muted-foreground">{t('brain.page.recallNext', { when: when(summary.nextDueAt) })}</span>}
              </p>
            ) : (
              <p className="text-[15px] text-foreground/85 tabular-nums" data-testid="recall-ready">
                {t('brain.page.todayReady', { n: n(summary.due), min: n(recallMinutes(summary.due)) })}
                {summary.failedLastTime > 0 ? (
                  <span className="block text-sm text-muted-foreground">{t('brain.page.todayMissed', { failed: n(summary.failedLastTime) })}</span>
                ) : (
                  onlyNewDue && <span className="block text-sm text-muted-foreground">{t('brain.page.recallNew')}</span>
                )}
              </p>
            )}
          </div>
        </div>
        {allDone ? (
          words.length >= MISSION_MIN_WORDS && (
            <Button size="lg" className="w-full" onClick={() => onTab('mission')} data-testid="start-mission">
              <PenLine /> {t('mission.start')} <ArrowRight />
            </Button>
          )
        ) : (
          <Button asChild size="lg" className="w-full">
            <Link href="/review" data-testid="start-recall">
              {t('brain.page.recallStart')} <ArrowRight />
            </Link>
          </Button>
        )}
      </Panel>

      {due.length > 0 && (
        <section className="space-y-2" aria-label={t('brain.page.upNext')} data-testid="up-next">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-semibold">{t('brain.page.upNext')}</h2>
            <button type="button" onClick={() => onTab('words')} className="text-sm font-medium text-brand">
              {t('brain.page.seeAll')}
            </button>
          </div>
          <ul className="flex flex-wrap gap-2">
            {due.map((w) => (
              <li key={w.id}>
                <Link href={`/ielts/vocabulary/notebook/${w.id}`} className="inline-flex items-center rounded-full border bg-card px-3 py-1.5 text-sm font-medium hover:bg-muted/50" lang="en" data-word-chip={w.id}>
                  {w.word}
                </Link>
              </li>
            ))}
            {summary.due > due.length && <li className="inline-flex items-center px-1 text-sm text-muted-foreground">+{n(summary.due - due.length)}</li>}
          </ul>
        </section>
      )}

      <BrainOverview words={words} onOpenStage={onOpenStage} />
    </div>
  );
}
