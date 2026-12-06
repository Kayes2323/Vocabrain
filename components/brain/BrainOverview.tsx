'use client';

import { Panel } from '@/components/ds';
import { useLocale } from '@/components/providers/LocaleProvider';
import { JOURNEY_STAGES, brainMastery, journeyCounts, type JourneyStage } from '@/lib/engine';
import type { BrainWord } from '@/lib/models';
import { cn } from '@/lib/utils';

const SEGMENT: Record<JourneyStage, string> = { new: 'bg-border', learning: 'bg-brand/40', strong: 'bg-brand', mastered: 'bg-success' };

/** The whole journey in one bar (New → Learning → Strong → Mastered) with its mastery percent. Each stage opens that filter in the word library. */
export function BrainOverview({ words, onOpenStage }: { words: BrainWord[]; onOpenStage: (stage: JourneyStage) => void }) {
  const { t, n } = useLocale();
  const counts = journeyCounts(words);
  const mastery = brainMastery(words);
  return (
    <Panel className="space-y-3" data-testid="brain-journey">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-base font-semibold">
          {t('brain.page.yourWords')} <span className="tabular-nums text-muted-foreground">{n(words.length)}</span>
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
      <ul className="grid grid-cols-4 gap-1">
        {JOURNEY_STAGES.map((s) => (
          <li key={s}>
            <button type="button" onClick={() => onOpenStage(s)} data-stage={s} data-count={counts[s]} className="flex w-full flex-col items-center gap-0.5 rounded-xl px-1 py-1.5 transition-colors hover:bg-muted/60">
              <span className="flex items-center gap-1.5 text-[12px] text-muted-foreground">
                <span className={cn('size-2 rounded-full', SEGMENT[s])} aria-hidden />
                {t(`brain.page.stages.${s}`)}
              </span>
              <span className="text-base font-semibold tabular-nums">{n(counts[s])}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="text-xs text-muted-foreground">{t('brain.page.masteryHelp')}</p>
    </Panel>
  );
}
