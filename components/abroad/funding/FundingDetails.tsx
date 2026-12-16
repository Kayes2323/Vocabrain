'use client';

import { Check, CircleHelp, Minus, X } from 'lucide-react';
import { StatusChip } from '@/components/ds';
import { useLocale } from '@/components/providers/LocaleProvider';
import { assessFunding, COVERAGE_COMPONENTS, type ComponentState, type FitStatus, type FundingRecord, type MoneyPer } from '@/lib/abroad/funding';
import type { StudyAbroadProfile } from '@/lib/models';
import { cn } from '@/lib/utils';

const fmtMoney = (m: MoneyPer) => `${m.currency} ${Math.round(m.amount).toLocaleString('en-US')}`;

const STATE_STYLE: Record<ComponentState, string> = {
  covered: 'bg-success-soft text-success',
  'fixed-amount': 'bg-success-soft text-success',
  varies: 'bg-warning-soft text-warning',
  disputed: 'bg-warning-soft text-warning',
  'not-covered': 'bg-muted text-muted-foreground line-through',
  'not-stated': 'bg-muted text-muted-foreground',
};
const STATE_ICON: Record<ComponentState, typeof Check> = { covered: Check, 'fixed-amount': Check, varies: CircleHelp, disputed: CircleHelp, 'not-covered': X, 'not-stated': Minus };

const FIT_ICON: Record<FitStatus, typeof Check> = { meets: Check, 'does-not-meet': X, 'needs-verification': CircleHelp, 'information-missing': Minus };
const FIT_TONE: Record<FitStatus, string> = { meets: 'text-success', 'does-not-meet': 'text-destructive', 'needs-verification': 'text-warning', 'information-missing': 'text-muted-foreground' };

/** What a scholarship covers, who it names, and how the student's profile fits — never "eligible", never a probability. */
export function FundingDetails({ record, abroad }: { record: FundingRecord; abroad: StudyAbroadProfile }) {
  const { t, locale } = useLocale();
  const a = assessFunding(record, abroad);
  const c = record.coverage;
  const verdictTone = record.nationality.verdict === 'verified-eligible' ? 'success' : record.nationality.verdict === 'verified-not-eligible' ? 'danger' : 'warning';

  return (
    <div className="space-y-3" data-funding={record.id} data-coverage-class={record.coverageClass} data-nationality={record.nationality.verdict}>
      <div className="flex flex-wrap items-center gap-1.5">
        <StatusChip tone={record.coverageClass === 'fully-funded-confirmed' ? 'success' : 'neutral'}>{t(`sa.fund.coverageClass.${record.coverageClass}`)}</StatusChip>
        <StatusChip tone={verdictTone}>{t(`sa.fund.nat.${record.nationality.verdict}`)}</StatusChip>
      </div>

      <ul className="flex flex-wrap gap-1.5" aria-label={t('sa.fund.filtersTitle')}>
        {COVERAGE_COMPONENTS.map((k) => {
          const st = c.components[k];
          const Icon = STATE_ICON[st];
          return (
            <li key={k} data-component={k} data-state={st} className={cn('inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium', STATE_STYLE[st])}>
              <Icon className="size-3.5" aria-hidden />
              {t(`sa.fund.component.${k}`)}: {t(`sa.fund.state.${st}`)}
            </li>
          );
        })}
      </ul>

      {(c.stipend || c.award || c.coveredYears || c.caveat) && (
        <div className="space-y-0.5 text-xs text-muted-foreground">
          {c.stipend && <p>{t('sa.fund.stipend', { amount: `${fmtMoney(c.stipend)} ${t(`sa.fund.per.${c.stipend.period}`)}` })}</p>}
          {c.award && <p>{t('sa.fund.award', { amount: `${fmtMoney(c.award)} ${t(`sa.fund.per.${c.award.period}`)}` })}</p>}
          {c.coveredYears && <p>{t('sa.fund.coveredYears', { n: c.coveredYears })}</p>}
          {c.caveat && (
            <p>
              {t('sa.fund.caveat')}: {c.caveat}
            </p>
          )}
        </div>
      )}

      <details className="rounded-xl bg-muted/50 px-3 py-2 text-sm" data-testid="fund-fit">
        <summary className="min-h-9 cursor-pointer py-1 font-medium">{t('sa.fund.fitTitle')}</summary>
        <div className="space-y-2 pb-1">
          <p className="font-medium" data-outcome={a.outcome}>
            {t(`sa.fund.outcome.${a.outcome}`)}
          </p>
          <ul className="space-y-1.5">
            {a.rows.map((r) => {
              const Icon = FIT_ICON[r.status];
              const key = `sa.fund.reason.${r.id}.${r.status}`;
              const reason = locale === 'en' ? r.reason : t(key);
              return (
                <li key={r.id} data-fit={r.id} data-fit-status={r.status} className="flex gap-2">
                  <Icon className={cn('mt-0.5 size-4 shrink-0', FIT_TONE[r.status])} aria-hidden />
                  <span className="min-w-0">
                    <span className="font-medium">{t(`sa.fund.rows.${r.id}`)}</span> · <span className={FIT_TONE[r.status]}>{t(`sa.fund.fit.${r.status}`)}</span>
                    <span className="block text-xs text-muted-foreground">{reason}</span>
                  </span>
                </li>
              );
            })}
          </ul>
          {!abroad.student?.nationality && <p className="text-xs text-muted-foreground">{t('sa.fund.fitHint')}</p>}
        </div>
      </details>
    </div>
  );
}
