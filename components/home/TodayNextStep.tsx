'use client';

import Link from 'next/link';
import { ArrowRight, CalendarCheck, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Panel } from '@/components/ds';
import { useBrainContext } from '@/components/brain/useBrainContext';
import { useContinue } from '@/components/ielts/ContinueCard';
import { useLocale } from '@/components/providers/LocaleProvider';
import { buildDailyPlan } from '@/lib/engine';
import { ieltsJourney } from '@/lib/engine';
import { dueItems } from '@/lib/learning/revision';
import type { UserProfile } from '@/lib/models';

/**
 * The one thing to do next. Priority: mistakes due for revision, else the next step on the curriculum path (the same one the
 * IELTS page's Continue shows), else nothing: a new student's welcome card stays the only primary action. Today's plan progress
 * is a single small line that opens the plan.
 */
export function TodayNextStep({ profile }: { profile: UserProfile }) {
  const { t, n } = useLocale();
  const brain = useBrainContext();
  const journey = ieltsJourney(profile);
  const curriculum = useContinue(profile, journey);
  const plan = buildDailyPlan(profile, brain);
  const done = plan.tasks.filter((task) => task.done).length;
  const due = dueItems(profile.revision, new Date().toISOString(), 2).length;

  // Not set up yet: the welcome or goal card above/below is the single primary action.
  if (!profile.onboardedAt || profile.ielts.targetBand === undefined) return null;

  const revision = due > 0;

  return (
    <Panel className="space-y-3 border-brand/15" data-testid="next-step" data-kind={revision ? 'revision' : curriculum.kind}>
      <div className="flex items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand" aria-hidden>
          {revision ? <RotateCcw className="size-5" /> : <CalendarCheck className="size-5" />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{t('home.nextStep.label')}</p>
          <p className="text-[17px] leading-snug font-semibold text-balance" data-testid="next-step-title">
            {revision ? t('home.nextStep.revisionTitle', { n: n(due) }) : curriculum.title}
          </p>
          {revision && <p className="text-sm text-muted-foreground">{t('home.nextStep.revisionBody')}</p>}
        </div>
      </div>

      {revision ? (
        <>
          <Button asChild size="lg" className="w-full" variant="brand">
            <Link href="/ielts/revision" data-testid="next-step-cta">
              {t('home.nextStep.revisionCta')} <ArrowRight />
            </Link>
          </Button>
          {/* The curriculum step stays one tap away (the same path as the IELTS page). */}
          <Link href={curriculum.href} data-testid="home-continue" data-kind={curriculum.kind} className="flex items-center justify-between gap-3 rounded-xl px-1 py-1 text-sm text-muted-foreground hover:text-foreground">
            <span className="min-w-0 truncate">{t('home.nextStep.then', { title: curriculum.title })}</span>
            <ArrowRight className="size-4 shrink-0" aria-hidden />
          </Link>
        </>
      ) : (
        <Button asChild size="lg" className="w-full" variant="brand">
          <Link href={curriculum.href} data-testid="home-continue" data-kind={curriculum.kind}>
            {curriculum.cta} <ArrowRight />
          </Link>
        </Button>
      )}

      {plan.tasks.length > 0 && (
        <Link href="/today" data-testid="next-step-plan" className="block text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
          {t('home.nextStep.plan', { done: n(done), total: n(plan.tasks.length) })}
        </Link>
      )}
    </Panel>
  );
}
