'use client';

import Link from 'next/link';
import { BookText, Mic, PenLine } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Callout, EmptyState, Panel, StatusChip } from '@/components/ds';
import { MinoCoachMascot } from '@/components/mino/MinoCoachMascot';
import { useAuth } from '@/components/providers/AuthProvider';
import { useLocale } from '@/components/providers/LocaleProvider';
import { MISSION_MIN_WORDS, pickMissionWords, recommendedSkill, toMissionWord } from '@/lib/engine';
import type { BrainWord } from '@/lib/models';
import type { MissionSkill } from '@/lib/mission/types';
import { cn } from '@/lib/utils';

/**
 * Mission: Mino writes a fresh Writing or Speaking task from the student's own saved words, every time, then checks how each
 * word was used. The two missions open straight into the task (no extra choose screen).
 */
export function MissionTab({ words }: { words: BrainWord[] }) {
  const { t, n } = useLocale();
  const { isGuest } = useAuth();

  if (words.length < MISSION_MIN_WORDS) {
    return (
      <EmptyState
        icon={PenLine}
        title={t('mission.notEnough.title')}
        description={t('mission.notEnough.body')}
        action={
          <Button asChild>
            <Link href="/ielts/reading">
              <BookText /> {t('mission.notEnough.cta')}
            </Link>
          </Button>
        }
      />
    );
  }

  const recommended = recommendedSkill(words);
  const preview = pickMissionWords(words, recommended).map(toMissionWord);
  const skills: MissionSkill[] = [recommended, recommended === 'writing' ? 'speaking' : 'writing'];

  return (
    <div className="space-y-4" data-testid="mission-tab">
      <Panel variant="brand" className="space-y-4">
        <div className="flex items-center gap-3">
          <MinoCoachMascot size="sm" pose="idle" className="shrink-0" />
          <div className="min-w-0 space-y-1">
            <h2 className="text-lg font-semibold">{t('brain.page.missionTab.title')}</h2>
            <p className="text-[15px] text-foreground/85">{t('brain.page.missionTab.body')}</p>
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">{t('mission.todayWords')}</p>
          <ul className="flex flex-wrap gap-2">
            {preview.map((w) => (
              <li key={w.lemma} className="rounded-full border bg-card px-3 py-1.5 text-sm font-medium" lang="en">
                {w.word}
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted-foreground">{t('brain.page.missionTab.refresh')}</p>
        </div>
      </Panel>

      {isGuest && (
        <Callout tone="warning">
          <span>{t('mission.signIn.title')}</span>
        </Callout>
      )}

      <div className="grid gap-3">
        {skills.map((s, i) => {
          const Icon = s === 'writing' ? PenLine : Mic;
          const pool = pickMissionWords(words, s);
          const missing = pool.filter((w) => (s === 'writing' ? w.writingUsageCount : w.speakingUsageCount) === 0).length;
          return (
            <Link
              key={s}
              href={`/ielts/vocabulary/mission?skill=${s}`}
              data-testid={`mission-card-${s}`}
              className={cn('flex items-start gap-3 rounded-2xl border bg-card p-4 transition-colors hover:bg-muted/50 active:scale-[0.99]', i === 0 && 'border-brand/30')}
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <Icon className="size-5" aria-hidden />
              </span>
              <span className="min-w-0 flex-1 space-y-1">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="text-[16px] font-semibold">{t(`mission.skills.${s}.title`)}</span>
                  {i === 0 && <StatusChip tone="brand">{t('mission.skills.recommended')}</StatusChip>}
                </span>
                <span className="block text-sm text-muted-foreground">{t(`mission.skills.${s}.body`)}</span>
                {missing > 0 && <span className="block text-xs text-muted-foreground">{t('mission.skills.missing', { n: n(missing), skill: t(`mission.skills.skillNames.${s}`) })}</span>}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
