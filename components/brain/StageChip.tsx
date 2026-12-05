'use client';

import { Sparkles } from 'lucide-react';
import { StatusChip, type Tone } from '@/components/ds';
import { useLocale } from '@/components/providers/LocaleProvider';
import { journeyStage, type JourneyStage } from '@/lib/engine';
import type { BrainWord } from '@/lib/models';

const TONES: Record<JourneyStage, Tone> = { new: 'neutral', learning: 'brand', strong: 'success', mastered: 'success' };

/** The student-facing stage of a word: New, Learning, Strong or Mastered (the six internal statuses stay for scheduling). */
export function StageChip({ word }: { word: Pick<BrainWord, 'status'> }) {
  const { t } = useLocale();
  const stage = journeyStage(word);
  return (
    <StatusChip tone={TONES[stage]} className={stage === 'mastered' ? 'font-semibold' : undefined}>
      {stage === 'mastered' && <Sparkles className="size-3" aria-hidden />}
      {t(`brain.page.stages.${stage}`)}
    </StatusChip>
  );
}
