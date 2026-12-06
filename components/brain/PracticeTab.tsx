'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mic, PenLine, RotateCcw, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { MasteryPillars } from '@/components/brain/MasteryPillars';
import { meanings } from '@/components/brain/meaning';
import { useLocale } from '@/components/providers/LocaleProvider';
import { sortForNotebook, wordMastery } from '@/lib/engine';
import type { BrainWord } from '@/lib/models';
import { cn } from '@/lib/utils';

/**
 * Practice: one word at a time. Each word shows what it needs next (recall, writing or speaking) and three quick actions.
 * Words that need work come first.
 */
export function PracticeTab({ words }: { words: BrainWord[] }) {
  const { t, locale } = useLocale();
  const [query, setQuery] = useState('');
  const list = sortForNotebook(words).filter((w) => !query.trim() || w.word.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div className="space-y-4" data-testid="practice-tab">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold">{t('brain.page.practiceTab.title')}</h2>
        <p className="text-[15px] text-muted-foreground">{t('brain.page.practiceTab.body')}</p>
      </div>

      {words.length > 8 && (
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input type="search" aria-label={t('brain.search')} placeholder={t('brain.search')} value={query} onChange={(e) => setQuery(e.target.value)} className="h-11 rounded-xl bg-card pl-10" />
        </div>
      )}

      <ul className="space-y-2">
        {list.map((w) => {
          const { primary } = meanings(w, locale);
          const next = wordMastery(w).next;
          const actions = [
            { id: 'recall', href: `/review?word=${w.id}`, Icon: RotateCcw, label: t('brain.page.practiceTab.recall') },
            { id: 'writing', href: `/practice/writing?word=${w.id}`, Icon: PenLine, label: t('brain.page.practiceTab.write') },
            { id: 'speaking', href: `/practice/speaking?word=${w.id}`, Icon: Mic, label: t('brain.page.practiceTab.speak') },
          ] as const;
          return (
            <li key={w.id} className="space-y-3 rounded-2xl border bg-card px-4 py-3" data-practice-word={w.id}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 space-y-0.5">
                  <Link href={`/ielts/vocabulary/notebook/${w.id}`} className="text-[17px] font-semibold hover:text-brand" lang="en">
                    {w.word}
                  </Link>
                  {primary && <p className="line-clamp-1 text-[15px] text-foreground/85">{primary}</p>}
                  {next && <p className="text-xs font-medium text-brand">{t(`brain.page.nextStep.${next}`)}</p>}
                </div>
                <MasteryPillars word={w} />
              </div>
              <div className="grid grid-cols-3 gap-2">
                {actions.map(({ id, href, Icon, label }) => (
                  <Link
                    key={id}
                    href={href}
                    data-action={id}
                    className={cn(
                      'flex min-h-11 items-center justify-center gap-1.5 rounded-xl border text-sm font-medium transition-colors hover:bg-muted/60',
                      next === id ? 'border-brand/30 bg-brand-soft text-brand' : 'bg-card text-foreground/85',
                    )}
                  >
                    <Icon className="size-4" aria-hidden /> {label}
                  </Link>
                ))}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
