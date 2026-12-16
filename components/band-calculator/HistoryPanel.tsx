'use client';

import { History, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EmptyState, Panel, StatusChip } from '@/components/ds';
import { useLocale } from '@/components/providers/LocaleProvider';
import { IELTS_SKILLS } from '@/lib/constants';
import { formatBand } from '@/lib/engine';
import type { BandSource, HistoryEntry } from '@/lib/engine/band-history';

export const SOURCE_TONE: Record<BandSource, 'success' | 'brand' | 'neutral'> = {
  'mock-test': 'success',
  'mino-feedback': 'brand',
  diagnostic: 'neutral',
  calculator: 'neutral',
  'raw-estimate': 'neutral',
};

export const formatDate = (iso: string, locale: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString(locale === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
};

/** Overall line chart: only entries with all four skills, and only with two or more points. */
function OverallChart({ points }: { points: { date: string; overall: number }[] }) {
  const { t } = useLocale();
  const w = 320;
  const h = 110;
  const pad = 14;
  const min = Math.min(...points.map((p) => p.overall)) - 0.5;
  const max = Math.max(...points.map((p) => p.overall)) + 0.5;
  const x = (i: number) => pad + (i * (w - pad * 2)) / (points.length - 1);
  const y = (v: number) => h - pad - ((v - min) * (h - pad * 2)) / (max - min);
  return (
    <figure className="space-y-1">
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={t('calculator.history.chartTitle')} className="w-full text-brand">
        <polyline fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" points={points.map((p, i) => `${x(i)},${y(p.overall)}`).join(' ')} />
        {points.map((p, i) => (
          <g key={i}>
            <circle cx={x(i)} cy={y(p.overall)} r="3.5" fill="currentColor" />
            <text x={x(i)} y={y(p.overall) - 8} textAnchor="middle" fontSize="10" className="fill-foreground">
              {formatBand(p.overall)}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="text-xs text-muted-foreground">{t('calculator.history.chartNote')}</figcaption>
    </figure>
  );
}

export function HistoryPanel({
  entries,
  loading,
  error,
  onRetry,
  onDelete,
}: {
  entries: HistoryEntry[];
  loading: boolean;
  error: boolean;
  onRetry: () => void;
  onDelete: (entry: HistoryEntry) => void;
}) {
  const { t, locale } = useLocale();
  if (loading) return <Panel aria-busy="true">{t('calculator.history.loading')}</Panel>;
  if (error)
    return (
      <EmptyState
        icon={History}
        title={t('calculator.history.error')}
        action={
          <Button variant="outline" onClick={onRetry}>
            {t('calculator.history.retry')}
          </Button>
        }
      />
    );
  if (entries.length === 0) return <EmptyState icon={History} title={t('calculator.history.title')} description={t('calculator.history.empty')} />;

  const points = entries
    .filter((e) => e.overall !== undefined)
    .map((e) => ({ date: e.date, overall: e.overall as number }))
    .reverse();

  return (
    <div className="space-y-4">
      {points.length >= 2 && (
        <Panel className="space-y-2">
          <h2 className="font-semibold">{t('calculator.history.chartTitle')}</h2>
          <OverallChart points={points} />
        </Panel>
      )}
      <Panel className="p-0">
        <ul className="divide-y">
          {entries.map((e) => (
            <li key={e.id} className="space-y-2 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium">{formatDate(e.date, locale)}</span>
                  <StatusChip tone={SOURCE_TONE[e.source]}>{t(`calculator.source.${e.source}`)}</StatusChip>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">{t('calculator.history.overall')}</span>
                  <span className="text-xl font-semibold tabular-nums">{e.overall === undefined ? t('calculator.history.partial') : formatBand(e.overall)}</span>
                  {e.id.startsWith('report-') && (
                    <Button variant="ghost" size="icon" aria-label={t('calculator.history.delete')} onClick={() => onDelete(e)}>
                      <Trash2 />
                    </Button>
                  )}
                </div>
              </div>
              <dl className="grid grid-cols-4 gap-2 text-center text-sm">
                {IELTS_SKILLS.map((k) => (
                  <div key={k} className="rounded-lg bg-muted/60 px-1 py-1.5">
                    <dt className="truncate text-xs text-muted-foreground">{t(`skills.${k}`)}</dt>
                    <dd className="font-semibold tabular-nums">{formatBand(e.bands[k])}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
