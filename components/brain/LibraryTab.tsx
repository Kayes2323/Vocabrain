'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BookOpenText, ChevronRight, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { MasteryPillars } from '@/components/brain/MasteryPillars';
import { StageChip } from '@/components/brain/StageChip';
import { meanings } from '@/components/brain/meaning';
import { useWhen } from '@/components/brain/useWhen';
import { useLocale } from '@/components/providers/LocaleProvider';
import { isDue, journeyCounts, journeyStage, sortForNotebook, type JourneyStage } from '@/lib/engine';
import type { BrainWord } from '@/lib/models';
import { cn } from '@/lib/utils';

export type LibraryFilter = 'all' | 'review' | JourneyStage;
export const LIBRARY_FILTERS: LibraryFilter[] = ['all', 'review', 'new', 'learning', 'strong', 'mastered'];

function matches(w: BrainWord, filter: LibraryFilter) {
  if (filter === 'all') return true;
  if (filter === 'review') return isDue(w);
  return journeyStage(w) === filter;
}

/** Words: the student's whole word library, filtered by the same stages as the progress bar. Words to review come first. */
export function LibraryTab({ words, filter, onFilter }: { words: BrainWord[]; filter: LibraryFilter; onFilter: (f: LibraryFilter) => void }) {
  const { t, locale, n } = useLocale();
  const when = useWhen();
  const [query, setQuery] = useState('');
  const counts = journeyCounts(words);
  const dueCount = words.filter((w) => isDue(w)).length;
  const filterCount = (f: LibraryFilter) => (f === 'all' ? words.length : f === 'review' ? dueCount : counts[f]);
  const list = sortForNotebook(words.filter((w) => matches(w, filter)).filter((w) => !query.trim() || w.word.toLowerCase().includes(query.trim().toLowerCase())));

  return (
    <section className="space-y-3" aria-labelledby="notebook-title" data-testid="notebook">
      <div className="flex items-center justify-between gap-3">
        <h2 id="notebook-title" className="text-lg font-semibold">
          {t('brain.page.notebook')}
        </h2>
        <Link href="/ielts/vocabulary/reading" className="inline-flex items-center gap-1 text-sm font-medium text-brand">
          <BookOpenText className="size-4" aria-hidden /> {t('brain.page.readingLink')}
        </Link>
      </div>

      <div role="group" aria-label={t('brain.page.notebook')} className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        {LIBRARY_FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => onFilter(f)}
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

      {words.length > 8 && (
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
                <Link href={`/ielts/vocabulary/notebook/${w.id}`} className="flex items-center gap-3 rounded-2xl border bg-card px-4 py-3 transition-colors hover:bg-muted/50" data-word={w.id} data-due={due ? '1' : '0'}>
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
  );
}
