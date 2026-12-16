'use client';

import type { ReactNode } from 'react';
import { StatusChip, type Tone } from '@/components/ds';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useFormatDate } from '@/components/abroad/FactRow';
import type { Cost } from '@/lib/abroad/catalog/types';
import type { Bucket, Reason, RequirementStatus } from '@/lib/abroad/eligibility';
import { money, type Shown } from '@/lib/abroad/finder/present';
import type { FactStatus } from '@/lib/models';

export const STATUS_TONE: Record<FactStatus, Tone> = { verified: 'success', 'partly-verified': 'warning', 'needs-review': 'warning', 'not-verified': 'neutral' };
export const BUCKET_TONE: Record<Bucket, Tone> = { fit: 'success', possible: 'brand', 'not-yet': 'warning' };
export const ROW_TONE: Record<RequirementStatus, Tone> = { meets: 'success', 'does-not-meet': 'warning', 'needs-verification': 'neutral', 'information-missing': 'brand' };

const KNOWN_LANGS = new Set(['en', 'de', 'fr', 'hu', 'ko', 'nl', 'sv', 'es', 'it']);

/** Words for the finder. Everything visible goes through these, so Bangla and English stay in step. */
export function useFinderWords() {
  const { t } = useLocale();
  const date = useFormatDate();
  const reason = (r: { code: string; params?: Record<string, string | number> }) => t(`sa.finder.reason.${r.code}`, r.params);
  const lang = (code: string) => (KNOWN_LANGS.has(code) ? t(`sa.finder.lang.${code}`) : code.toUpperCase());
  const cost = (c: Cost) => `${money(c)} · ${t(`sa.finder.period.${c.period}`)}${c.academicYear ? ` · ${c.academicYear}` : ''}`;
  return { t, date, reason, lang, cost };
}

export function StatusMark({ status }: { status: FactStatus }) {
  const { t } = useLocale();
  return <StatusChip tone={STATUS_TONE[status]}>{t(`sa.finder.status.${status}`)}</StatusChip>;
}

/**
 * One catalog value. A figure appears only when it is usable (present, not conflicted, verified or partly
 * verified), and a partly verified one carries its label. Anything else says why there is no figure.
 */
export function FactValue<T>({ shown, format, detail = false }: { shown: Shown<T>; format: (v: T) => string; detail?: boolean }): ReactNode {
  const { t } = useLocale();
  if (shown.state === 'usable') {
    return (
      <span className="inline-flex flex-wrap items-center gap-1.5">
        <span>{format(shown.value as T)}</span>
        {shown.status !== 'verified' && <StatusMark status={shown.status} />}
      </span>
    );
  }
  if (shown.state === 'conflict') return <span className="text-warning">{t('sa.finder.card.disagree')}</span>;
  if (shown.state === 'unverified') {
    return (
      <span className="text-muted-foreground">
        {t('sa.finder.card.notVerified')}
        {detail && shown.reported !== undefined && <span className="block text-xs">{t('sa.finder.detail.reportedUnverified', { value: format(shown.reported as T) })}</span>}
      </span>
    );
  }
  return <span className="text-muted-foreground">{t('sa.finder.card.notPublished')}</span>;
}

export type { Reason };
