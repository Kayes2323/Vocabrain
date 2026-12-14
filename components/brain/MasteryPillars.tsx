'use client';

import { BrainCircuit, Mic, PenLine } from 'lucide-react';
import { useLocale } from '@/components/providers/LocaleProvider';
import { wordMastery } from '@/lib/engine';
import type { BrainWord } from '@/lib/models';
import { cn } from '@/lib/utils';

/**
 * The three pillars of mastery for one word: Recall, Writing, Speaking. A filled pillar is done. Compact, for list rows;
 * the full version names each pillar. The accessible name always says which are done.
 */
export function MasteryPillars({ word, showNames = false, className }: { word: Pick<BrainWord, 'stage' | 'writingUsageCount' | 'speakingUsageCount'>; showNames?: boolean; className?: string }) {
  const { t } = useLocale();
  const m = wordMastery(word);
  const pillars = [
    { key: 'recall', Icon: BrainCircuit, done: m.recall >= 1, partial: m.recall > 0 && m.recall < 1 },
    { key: 'writing', Icon: PenLine, done: m.writing, partial: false },
    { key: 'speaking', Icon: Mic, done: m.speaking, partial: false },
  ] as const;
  const label = pillars
    .map((p) => t(p.done ? 'brain.page.pillarDone' : 'brain.page.pillarTodo', { name: t(`brain.page.pillars.${p.key}`) }))
    .join(', ');
  return (
    <span className={cn('inline-flex items-center gap-1.5', className)} role="img" aria-label={label} data-mastery={m.percent}>
      {pillars.map(({ key, Icon, done, partial }) => (
        <span
          key={key}
          className={cn(
            'inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[11px] font-medium',
            done ? 'border-transparent bg-success-soft text-success' : partial ? 'border-transparent bg-brand-soft text-brand' : 'bg-transparent text-muted-foreground/70',
          )}
        >
          <Icon className="size-3" aria-hidden />
          {showNames && <span>{t(`brain.page.pillars.${key}`)}</span>}
        </span>
      ))}
    </span>
  );
}
