'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpenText, BookText, BrainCircuit, CheckCircle2, ChevronRight, PenLine, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { EmptyState, PageHeader, Panel, ScreenSkeleton } from '@/components/ds';
import { MasteryPillars } from '@/components/brain/MasteryPillars';
import { StageChip } from '@/components/brain/StageChip';
import { meanings } from '@/components/brain/meaning';
import { useWhen } from '@/components/brain/useWhen';
import { MinoCoachMascot } from '@/components/mino/MinoCoachMascot';
import { useBrain } from '@/components/providers/BrainProvider';
import { useLocale } from '@/components/providers/LocaleProvider';
import { brainMastery, brainSummary, isDue, journeyCounts, journeyStage, JOURNEY_STAGES, MISSION_MIN_WORDS, recallMinutes, sortForNotebook, type JourneyStage } from '@/lib/engine';
import type { BrainWord } from '@/lib/models';
import { cn } from '@/lib/utils';

type Filter = 'all' | 'review' | JourneyStage;
const FILTERS: Filter[] = ['all', 'review', 'new', 'learning', 'strong', 'mastered'];
const SEGMENT: Record<JourneyStage, string> = { new: 'bg-border', learning: 'bg-brand/40', strong: 'bg-brand', mastered: 'bg-success' };

function matches(w: BrainWord, filter: Filter) {
  if (filter === 'all') return true;
  if (filter === 'review') return isDue(w);
  return journeyStage(w) === filter;
}

/**
 * My Brain: the student's own vocabulary, in three parts.
 *   1. Today: one clear action (review what is due, or "all done").
 *   2. Your words: one bar for the whole journey (New → Learning → Strong → Mastered) that also filters the list.
 *   3. The list: words to review first, each showing its stage, its three mastery pillars and when it comes back.
 * Every number comes from the same two functions (brainSummary, journeyCounts), so no two numbers on this page disagree.
 */
export default function NotebookPage() {
  const { t, locale, n } = useLocale();
  const brain = useBrain();
  const when = useWhen();
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');

  const summary = brainSummary(brain.words);
  const counts = useMemo(() => journeyCounts(brain.words), [brain.words]);
  const mastery = brainMastery(brain.words);
  const filterCount = (f: Filter) => (f === 'all' ? brain.words.length : f === 'review' ? summary.due : counts[f]);
  const list = sortForNotebook(brain.words.filter((w) => matches(w, filter)).filter((w) => !query.trim() || w.word.toLowerCase().includes(query.trim().toLowerCase())));
  const onlyNewDue = summary.due > 0 && brain.words.filter((w) => isDue(w)).every((w) => w.recallCount === 0);
  const allDone = summary.due === 0;

  if (brain.loading) return <ScreenSkeleton />;

  return (
    <div className="max-w-2xl space-y-6" data-testid="my-brain">
      <PageHeader title={t('brain.title')} subtitle={t('brain.page.subtitle')} backHref="/ielts/vocabulary" backLabel={t('skills.vocabulary')} />

      {brain.words.length === 0 ? (
        <EmptyState
          icon={BrainCircuit}
          title={t('brain.page.emptyTitle')}
          description={t('brain.page.emptyBody')}
          action={
            <Button asChild>
              <Link href="/ielts/reading">
                <BookText /> {t('brain.page.emptyCta')}
              </Link>
            </Button>
          }
        />
      ) : (
        <>
          {/* 1. Today: Mino and the one action. */}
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
            {!allDone && (
              <Button asChild size="lg" className="w-full">
                <Link href="/review" data-testid="start-recall">
                  {t('brain.page.recallStart')} <ArrowRight />
                </Link>
              </Button>
            )}
            {/* Word Mission: use the words in Writing and Speaking with Mino. Primary once today's recall is done. */}
            {brain.words.length >= MISSION_MIN_WORDS && (
              <div className="space-y-1.5">
                <Button asChild size="lg" variant={allDone ? 'default' : 'outline'} className={allDone ? 'w-full' : 'w-full bg-card'}>
                  <Link href="/ielts/vocabulary/mission" data-testid="start-mission">
                    <PenLine /> {t('mission.start')} {allDone && <ArrowRight />}
                  </Link>
                </Button>
                <p className="text-center text-xs text-muted-foreground">{t('mission.startHint')}</p>
              </div>
            )}
          </Panel>

          {/* 2. Your words: one bar, one set of numbers. */}
          <section aria-labelledby="journey-title" className="space-y-3" data-testid="brain-journey">
            <div className="flex items-baseline justify-between gap-3">
              <h2 id="journey-title" className="text-lg font-semibold">
                {t('brain.page.yourWords')} <span className="tabular-nums text-muted-foreground">{n(brain.words.length)}</span>
              </h2>
              <p className="text-sm font-medium text-brand tabular-nums" data-testid="brain-mastery">
                {t('brain.page.masteryValue', { percent: n(mastery) })}
              </p>
            </div>
            <div className="flex h-2.5 w-full gap-0.5 overflow-hidden rounded-full" role="img" aria-label={JOURNEY_STAGES.map((s) => `${t(`brain.page.stages.${s}`)} ${n(counts[s])}`).join(', ')}>
              {JOURNEY_STAGES.filter((s) => counts[s] > 0).map((s) => (
                <span key={s} className={SEGMENT[s]} style={{ flexGrow: counts[s] }} />
              ))}
            </div>
            <p className="text-xs text-muted-foreground">{t('brain.page.masteryHelp')}</p>
          </section>

          {/* 3. The list. The filter chips double as the legend of the bar above. */}
          <section className="space-y-3" aria-labelledby="notebook-title" data-testid="notebook">
            <div className="flex items-center justify-between gap-3">
              <h2 id="notebook-title" className="text-lg font-semibold">
                {t('brain.page.notebook')}
              </h2>
              <Link href="/ielts/vocabulary/reading" className="inline-flex items-center gap-1 text-sm font-medium text-brand">
                <BookOpenText className="size-4" aria-hidden /> {t('brain.page.readingLink')}
              </Link>
            </div>

            <div role="tablist" aria-label={t('brain.page.notebook')} className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  role="tab"
                  type="button"
                  aria-selected={filter === f}
                  onClick={() => setFilter(f)}
                  data-filter={f}
                  data-count={filterCount(f)}
                  className={cn(
                    'h-10 shrink-0 rounded-full border px-3.5 text-[13px] font-medium whitespace-nowrap transition-colors',
                    filter === f ? 'border-transparent bg-foreground text-background' : 'bg-card text-muted-foreground hover:text-foreground',
                  )}
                >
                  {f === 'review' ? t('brain.page.reviewFilter') : f === 'all' ? t('brain.page.filters.all') : t(`brain.page.stages.${f}`)} <span className="tabular-nums opacity-70">{n(filterCount(f))}</span>
                </button>
              ))}
            </div>
            {filter !== 'all' && filter !== 'review' && <p className="px-1 text-xs text-muted-foreground">{t(`brain.page.stageHelp.${filter}`)}</p>}

            {brain.words.length > 8 && (
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
                <Input type="search" aria-label={t('brain.search')} placeholder={t('brain.search')} value={query} onChange={(e) => setQuery(e.target.value)} className="h-11 rounded-xl bg-card pl-10" />
              </div>
            )}

            {list.length === 0 ? (
              <p className="px-1 py-4 text-[15px] text-muted-foreground" data-testid="filter-empty">
                {filter === 'all' ? t('brain.page.filterEmpty.all') : filter === 'review' ? t('brain.page.filterEmpty.review') : t(`brain.page.filterEmptyStage.${filter}`)}
              </p>
            ) : (
              <ul className="space-y-2">
                {list.map((w) => {
                  const { primary } = meanings(w, locale);
                  const due = isDue(w);
                  return (
                    <li key={w.id}>
                      <Link
                        href={`/ielts/vocabulary/notebook/${w.id}`}
                        className="flex items-center gap-3 rounded-2xl border bg-card px-4 py-3 transition-colors hover:bg-muted/50"
                        data-word={w.id}
                        data-due={due ? '1' : '0'}
                      >
                        <div className="min-w-0 flex-1 space-y-1.5">
                          <p className="flex flex-wrap items-baseline gap-x-2">
                            <span className="text-[17px] font-semibold" lang="en">
                              {w.word}
                            </span>
                            {w.partOfSpeech && <span className="text-xs text-muted-foreground italic">{w.partOfSpeech}</span>}
                          </p>
                          {primary && <p className="line-clamp-1 text-[15px] text-foreground/85">{primary}</p>}
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <MasteryPillars word={w} />
                            <span className={cn('text-xs', due ? (w.consecutiveFailures > 0 ? 'font-medium text-warning' : 'font-medium text-brand') : 'text-muted-foreground')} data-testid="word-due">
                              {due ? (w.consecutiveFailures > 0 ? t('brain.page.missedLast') : t('brain.page.reviewFilter')) : t('brain.page.reviewWhen', { when: when(w.nextReviewAt) })}
                            </span>
                          </div>
                        </div>
                        <div className="flex shrink-0 flex-col items-end gap-1.5">
                          <StageChip word={w} />
                          <ChevronRight className="size-4 text-muted-foreground" aria-hidden />
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </>
      )}
    </div>
  );
}
