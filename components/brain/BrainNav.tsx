'use client';

import { Library, RotateCcw, Sparkles, Target } from 'lucide-react';
import { useLocale } from '@/components/providers/LocaleProvider';
import { cn } from '@/lib/utils';

export type BrainTab = 'review' | 'mission' | 'practice' | 'words';
export const BRAIN_TABS: BrainTab[] = ['review', 'mission', 'practice', 'words'];
const ICONS = { review: RotateCcw, mission: Sparkles, practice: Target, words: Library } as const;

/**
 * My Brain's navigation bar: Review (the daily habit, highlighted), Mission (use your words with Mino), Practice (one word at
 * a time) and Words (the word library). It stays at the top while the student scrolls, so every part is one tap away.
 */
export function BrainNav({ tab, onChange, dueCount }: { tab: BrainTab; onChange: (t: BrainTab) => void; dueCount: number }) {
  const { t, n } = useLocale();
  return (
    <div className="sticky top-0 z-20 -mx-4 bg-background/95 px-4 py-2 backdrop-blur sm:mx-0 sm:px-0" data-testid="brain-nav">
      <div role="tablist" aria-label={t('brain.page.nav.label')} className="grid grid-cols-4 gap-1 rounded-2xl border bg-card p-1 shadow-[0_1px_2px_rgb(15_23_42/0.04)]">
        {BRAIN_TABS.map((id) => {
          const Icon = ICONS[id];
          const selected = tab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              id={`brain-tab-${id}`}
              aria-selected={selected}
              aria-controls={`brain-panel-${id}`}
              data-tab={id}
              onClick={() => onChange(id)}
              className={cn(
                'relative flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 text-[12px] font-medium transition-colors',
                selected ? 'bg-brand text-brand-foreground shadow-sm' : id === 'review' ? 'text-brand hover:bg-brand-soft' : 'text-muted-foreground hover:bg-muted/60 hover:text-foreground',
              )}
            >
              <Icon className="size-[18px]" aria-hidden />
              <span className="leading-tight">{t(`brain.page.nav.${id}`)}</span>
              {id === 'review' && dueCount > 0 && (
                <span
                  className={cn('absolute top-1 right-1.5 min-w-[18px] rounded-full px-1 text-center text-[10px] leading-[18px] font-semibold tabular-nums', selected ? 'bg-brand-foreground text-brand' : 'bg-brand text-brand-foreground')}
                  data-testid="nav-due"
                  aria-label={`${n(dueCount)}`}
                >
                  {n(dueCount)}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
