'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ChoiceGrid, ScreenSkeleton, StepFlow } from '@/components/ds';
import { MinoSays } from '@/components/mino/MinoSays';
import { MinoCoachMascot } from '@/components/mino/MinoCoachMascot';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useProfile } from '@/components/providers/ProfileProvider';
import { WEEKLY_STUDY_HOUR_OPTIONS } from '@/lib/constants';
import { formatBand } from '@/lib/engine';
import type { StudentGoal } from '@/lib/models';

const TARGET_OPTIONS = [5.5, 6, 6.5, 7, 7.5, 8] as const;
const NOT_SURE = -1;

type Step = 'goal' | 'target' | 'time' | 'done';

interface Draft {
  goal?: StudentGoal;
  target?: number; // NOT_SURE when the student isn't sure
  hours?: number;
}

/**
 * Mino-guided first-run: three short questions (goal, target band, weekly time), one per screen. The language was
 * already chosen on the sign-in screen (and can be changed in Profile); the rest of the student's story (earlier IELTS
 * attempts) is asked later, when it can change the plan.
 */
export function OnboardingFlow() {
  const router = useRouter();
  const { t, locale } = useLocale();
  const { profile, updateProfile } = useProfile();
  const [draft, setDraft] = useState<Draft>({});
  const [history, setHistory] = useState<Step[]>(['goal']);

  if (!profile) return <ScreenSkeleton />;

  const step = history[history.length - 1];
  const steps: Step[] = ['goal', 'target', 'time'];
  const number = Math.min(steps.indexOf(step) + 1, steps.length);
  const go = (next: Step) => setHistory((h) => [...h, next]);
  const back = history.length > 1 ? () => setHistory((h) => h.slice(0, -1)) : undefined;
  const set = (patch: Partial<Draft>) => setDraft((d) => ({ ...d, ...patch }));

  const finish = (destination: string) => {
    const now = new Date().toISOString();
    updateProfile((p) => ({
      ...p,
      language: locale,
      goal: draft.goal,
      onboardedAt: now,
      ielts: {
        ...p.ielts,
        targetBand: draft.target === NOT_SURE ? undefined : draft.target,
        targetUnsure: draft.target === NOT_SURE,
        weeklyStudyHours: draft.hours,
        startedAt: p.ielts.startedAt ?? now,
      },
    }));
    router.replace(destination);
  };

  const common = {
    step: number,
    totalSteps: steps.length,
    onBack: back,
    // Leaving early answers nothing, so the student is not marked onboarded and
    // Home keeps inviting them. The language choice is already saved on pick.
    onClose: () => router.replace('/'),
  };

  if (step === 'done') {
    return (
      <div className="mx-auto flex min-h-dvh max-w-lg flex-col justify-center gap-8 px-4 py-10">
        <div className="space-y-4">
          <MinoCoachMascot pose="success" size="md" />
          <h1 className="text-2xl font-semibold tracking-tight">{t('onboarding.done.title')}</h1>
          <p className="text-[15px] text-muted-foreground">{t('onboarding.done.body')}</p>
        </div>
        <div className="space-y-2">
          <Button size="lg" className="w-full" onClick={() => finish('/ielts/diagnostic')}>
            <Sparkles /> {t('onboarding.done.cta')}
          </Button>
          <Button variant="ghost" className="w-full text-muted-foreground" onClick={() => finish('/')}>
            {t('onboarding.done.later')}
          </Button>
        </div>
      </div>
    );
  }

  switch (step) {
    case 'goal':
      return (
        <StepFlow
          {...common}
          intro={<MinoGuide>{t('onboarding.minoHello')}</MinoGuide>}
          title={t('onboarding.goal.title')}
          primaryLabel={t('common.continue')}
          primaryDisabled={!draft.goal}
          onPrimary={() => go('target')}
        >
          <div className="space-y-4">
            <ChoiceGrid
              label={t('onboarding.goal.title')}
              columns={1}
              value={draft.goal}
              onChange={(goal) => set({ goal })}
              options={(['ielts', 'abroad', 'english', 'unsure'] as const).map((g) => ({
                value: g,
                label: t(`onboarding.goal.options.${g}`),
              }))}
            />
            {draft.goal && draft.goal !== 'ielts' && <MinoSays>{t('onboarding.goal.ieltsFirst')}</MinoSays>}
          </div>
        </StepFlow>
      );

    case 'target':
      return (
        <StepFlow
          {...common}
          title={t('onboarding.target.title')}
          description={t('onboarding.target.description')}
          primaryLabel={t('common.continue')}
          primaryDisabled={draft.target === undefined}
          onPrimary={() => go('time')}
        >
          <ChoiceGrid
            label={t('onboarding.target.title')}
            columns={3}
            value={draft.target}
            onChange={(target) => set({ target })}
            options={[
              ...TARGET_OPTIONS.map((b) => ({ value: b as number, label: formatBand(b) })),
              { value: NOT_SURE, label: t('common.notSure') },
            ]}
          />
        </StepFlow>
      );

    case 'time':
      return (
        <StepFlow
          {...common}
          title={t('onboarding.time.title')}
          description={t('onboarding.time.description')}
          primaryLabel={t('common.continue')}
          primaryDisabled={!draft.hours}
          onPrimary={() => go('done')}
        >
          <ChoiceGrid
            label={t('onboarding.time.title')}
            columns={1}
            value={draft.hours}
            onChange={(hours) => set({ hours })}
            options={WEEKLY_STUDY_HOUR_OPTIONS.map((h, i) => ({
              value: h,
              label: t(i === WEEKLY_STUDY_HOUR_OPTIONS.length - 1 ? 'onboarding.time.optionPlus' : 'onboarding.time.option', { n: h }),
              description: t('onboarding.time.perDay', { n: Math.round((h * 60) / 6) }),
            }))}
          />
        </StepFlow>
      );
  }
}

/** Mino's opening line: the approved mascot beside a speech bubble (the same look as MinoSays, with the real character). */
function MinoGuide({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2.5">
      <MinoCoachMascot pose="greeting" size="xs" className="shrink-0" />
      <p className="rounded-2xl rounded-tl-md bg-brand-soft px-4 py-2.5 text-[15px] text-foreground/90 text-pretty">{children}</p>
    </div>
  );
}
