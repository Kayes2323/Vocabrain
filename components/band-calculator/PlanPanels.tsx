'use client';

import { useState } from 'react';
import { ArrowRight, Plus, RotateCcw, Target, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Callout, Panel, StatusChip } from '@/components/ds';
import { useLocale } from '@/components/providers/LocaleProvider';
import { IELTS_SKILLS } from '@/lib/constants';
import { formatBand } from '@/lib/engine';
import { overallOf, skillInsights, targetRoutes, TARGET_BANDS, type Scores } from '@/lib/engine/band-planner';
import { cn } from '@/lib/utils';
import { BandStepper } from './BandStepper';

export function TargetPicker({ target, onChange }: { target: number; onChange: (band: number) => void }) {
  const { t } = useLocale();
  return (
    <div role="radiogroup" aria-label={t('calculator.target.pick')} className="flex flex-wrap gap-2">
      {TARGET_BANDS.map((b) => (
        <button
          key={b}
          type="button"
          role="radio"
          aria-checked={target === b}
          onClick={() => onChange(b)}
          className={cn('h-10 min-w-14 rounded-lg border px-3 font-semibold tabular-nums', target === b ? 'border-brand bg-brand text-brand-foreground' : 'bg-background hover:bg-muted')}
        >
          {formatBand(b)}
        </button>
      ))}
    </div>
  );
}

/** Target Band Simulator: current vs target, and several realistic routes. */
export function TargetPanel({ scores, target, onTarget }: { scores: Scores; target: number; onTarget: (b: number) => void }) {
  const { t } = useLocale();
  const overall = overallOf(scores);
  const routes = targetRoutes(scores, target);
  const gap = Math.max(0, target - overall);

  return (
    <div className="space-y-4">
      <Panel className="space-y-4">
        <h2 className="font-semibold">{t('calculator.target.title')}</h2>
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">{t('calculator.target.pick')}</p>
          <TargetPicker target={target} onChange={onTarget} />
        </div>
        <dl className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-muted/60 p-3">
            <dt className="text-xs text-muted-foreground">{t('calculator.target.current')}</dt>
            <dd className="text-2xl font-semibold tabular-nums">{formatBand(overall)}</dd>
          </div>
          <div className="rounded-xl bg-brand-soft p-3">
            <dt className="text-xs text-muted-foreground">{t('calculator.tabs.target')}</dt>
            <dd className="text-2xl font-semibold tabular-nums">{formatBand(target)}</dd>
          </div>
          <div className="rounded-xl bg-muted/60 p-3">
            <dt className="text-xs text-muted-foreground">{t('calculator.target.diff')}</dt>
            <dd className="text-2xl font-semibold tabular-nums">{gap === 0 ? '0.0' : `+${formatBand(gap)}`}</dd>
          </div>
        </dl>
      </Panel>

      {gap === 0 ? (
        <Callout tone="success" icon={Target}>
          {t('calculator.target.reachedBody', { band: formatBand(overall) })}
        </Callout>
      ) : (
        <Panel className="space-y-3">
          <div>
            <h3 className="font-semibold">{t('calculator.target.routesTitle')}</h3>
            <p className="mt-0.5 text-sm text-muted-foreground">{t('calculator.target.routesIntro', { band: formatBand(target) })}</p>
          </div>
          {routes.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t('calculator.target.none')}</p>
          ) : (
            <ol className="space-y-2">
              {routes.map((route, i) => (
                <li key={i} className="rounded-xl border p-3">
                  <p className="mb-2 text-xs font-semibold text-muted-foreground uppercase">{t('calculator.target.route', { n: i + 1 })}</p>
                  <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-sm">
                    {IELTS_SKILLS.map((k) => (
                      <li key={k} className={cn('flex items-center gap-1.5', route.raises[k] === 0 && 'text-muted-foreground')}>
                        <span className="font-medium">{t(`skills.${k}`)}</span>
                        <span className="tabular-nums">
                          {route.raises[k] === 0 ? formatBand(scores[k]) : (
                            <>
                              {formatBand(scores[k])} <ArrowRight className="mx-0.5 inline size-3" aria-hidden /> <strong className="text-brand">{formatBand(route.scores[k])}</strong>
                            </>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {t('calculator.overall')}: <strong className="text-foreground tabular-nums">{formatBand(route.overall)}</strong>
                  </p>
                </li>
              ))}
            </ol>
          )}
        </Panel>
      )}
    </div>
  );
}

const NAMES = ['A', 'B', 'C'] as const;

/** What-if: edit copies of your scores and compare the overall of each scenario. */
export function WhatIfPanel({ scores, target }: { scores: Scores; target: number }) {
  const { t } = useLocale();
  const [scenarios, setScenarios] = useState<Scores[]>(() => [{ ...scores }]);
  const current = overallOf(scores);
  const overalls = scenarios.map(overallOf);
  const best = Math.max(...overalls);

  const edit = (i: number, skill: (typeof IELTS_SKILLS)[number], band: number) =>
    setScenarios((list) => list.map((s, idx) => (idx === i ? { ...s, [skill]: band } : s)));

  return (
    <div className="space-y-4">
      <Panel className="space-y-1">
        <h2 className="font-semibold">{t('calculator.whatif.title')}</h2>
        <p className="text-sm text-muted-foreground">{t('calculator.whatif.intro')}</p>
        <p className="pt-1 text-sm">
          {t('calculator.whatif.baseline')}: <strong className="tabular-nums">{formatBand(current)}</strong>
        </p>
      </Panel>

      <div className={cn('grid gap-4', scenarios.length > 1 && 'md:grid-cols-2')}>
        {scenarios.map((s, i) => {
          const overall = overalls[i];
          const delta = overall - current;
          const reached = overall >= target;
          return (
            <Panel key={i} className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold">{t('calculator.whatif.scenario', { name: NAMES[i] })}</h3>
                  <p className="mt-1 text-4xl font-semibold tabular-nums" aria-live="polite">
                    {formatBand(overall)}
                  </p>
                  <p className="text-sm text-muted-foreground tabular-nums">
                    {delta === 0 ? t('calculator.whatif.same') : `${delta > 0 ? '+' : '−'}${formatBand(Math.abs(delta))} ${t('calculator.whatif.vsCurrent')}`}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <StatusChip tone={reached ? 'success' : 'neutral'}>
                    {t(reached ? 'calculator.whatif.reachedTarget' : 'calculator.whatif.missesTarget', { band: formatBand(target) })}
                  </StatusChip>
                  {scenarios.length > 1 && overall === best && <StatusChip tone="brand">{t('calculator.whatif.best')}</StatusChip>}
                  {i > 0 && (
                    <Button variant="ghost" size="icon" aria-label={t('calculator.whatif.remove', { name: NAMES[i] })} onClick={() => setScenarios((l) => l.filter((_, idx) => idx !== i))}>
                      <X />
                    </Button>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {IELTS_SKILLS.map((k) => (
                  <BandStepper key={k} compact label={t(`skills.${k}`)} value={s[k]} highlight={s[k] !== scores[k]} onChange={(b) => edit(i, k, b)} />
                ))}
              </div>
              <Button variant="ghost" size="sm" onClick={() => setScenarios((l) => l.map((x, idx) => (idx === i ? { ...scores } : x)))}>
                <RotateCcw /> {t('calculator.whatif.reset')}
              </Button>
            </Panel>
          );
        })}
      </div>
      {scenarios.length < 3 && (
        <Button variant="outline" onClick={() => setScenarios((l) => [...l, { ...scores }])}>
          <Plus /> {t('calculator.whatif.add')}
        </Button>
      )}
    </div>
  );
}

/** "Understand your score": transparent rules, no AI. */
export function UnderstandPanel({ scores, target }: { scores: Scores; target: number | undefined }) {
  const { t } = useLocale();
  const insights = skillInsights(scores, target);
  const lowest = insights.filter((i) => i.isLowest);
  const highest = insights.filter((i) => i.isHighest);
  const names = (list: typeof insights) => list.map((i) => t(`skills.${i.skill}`)).join(' · ');

  return (
    <div className="space-y-4">
      <Panel className="space-y-3">
        <div>
          <h2 className="font-semibold">{t('calculator.understand.title')}</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">{t('calculator.understand.intro')}</p>
        </div>
        <ul className="divide-y">
          {insights.map((i) => (
            <li key={i.skill} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
              <div>
                <p className="font-medium">{t(`skills.${i.skill}`)}</p>
                <p className="text-sm text-muted-foreground">{t(`calculator.level.${i.level}`)}</p>
              </div>
              <div className="flex items-center gap-2">
                {i.isLowest && <StatusChip tone="warning">{t('calculator.understand.lowest')}</StatusChip>}
                {i.isHighest && <StatusChip tone="success">{t('calculator.understand.highest')}</StatusChip>}
                <span className="w-10 text-right text-xl font-semibold tabular-nums">{formatBand(i.band)}</span>
              </div>
            </li>
          ))}
        </ul>
      </Panel>

      {lowest.length === 0 ? (
        <Callout>{t('calculator.understand.even')}</Callout>
      ) : (
        <Callout>
          <p>{t('calculator.understand.lowestNote', { skill: names(lowest) })}</p>
          <p>{t('calculator.understand.highestNote', { skill: names(highest) })}</p>
        </Callout>
      )}

      <Panel className="space-y-2">
        <h3 className="font-semibold">{t('calculator.tabs.target')}</h3>
        {target === undefined ? (
          <p className="text-sm text-muted-foreground">{t('calculator.understand.noTarget')}</p>
        ) : (
          <ul className="space-y-1 text-sm">
            {insights.map((i) => (
              <li key={i.skill} className="flex justify-between gap-3">
                <span>{t(`skills.${i.skill}`)}</span>
                <span className={cn('tabular-nums', i.belowTarget ? 'text-muted-foreground' : 'text-success')}>
                  {i.belowTarget
                    ? t('calculator.understand.belowTarget', { gap: formatBand(i.gapToTarget), target: formatBand(target) })
                    : t('calculator.understand.atTarget', { target: formatBand(target) })}
                </span>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}
