'use client';

import { Printer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Callout, Panel } from '@/components/ds';
import { useLocale } from '@/components/providers/LocaleProvider';
import { IELTS_SKILLS } from '@/lib/constants';
import { formatBand } from '@/lib/engine';
import type { HistoryEntry } from '@/lib/engine/band-history';
import { overallOf, type Scores } from '@/lib/engine/band-planner';
import { formatDate } from './HistoryPanel';

const PRINT_CSS = `
@media print {
  body * { visibility: hidden !important; }
  #band-report, #band-report * { visibility: visible !important; }
  #band-report { position: absolute; left: 0; top: 0; width: 100%; border: 0 !important; box-shadow: none !important; }
  .no-print { display: none !important; }
}`;

/** A printable personal report. Estimates and mock-test results are labelled separately. */
export function ReportPanel({ scores, target, entries }: { scores: Scores; target: number | undefined; entries: HistoryEntry[] }) {
  const { t, locale } = useLocale();
  const overall = overallOf(scores);
  const latestMock = entries.find((e) => e.source === 'mock-test');
  const recent = entries.slice(0, 5);

  return (
    <div className="space-y-4">
      <style>{PRINT_CSS}</style>
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">{t('calculator.report.intro')}</p>
        <Button onClick={() => window.print()}>
          <Printer /> {t('calculator.report.print')}
        </Button>
      </div>

      <Panel id="band-report" className="space-y-5">
        <header className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">{t('calculator.report.title')}</h2>
            <p className="text-sm text-muted-foreground">{t('calculator.report.generated', { date: formatDate(new Date().toISOString(), locale) })}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">{t('calculator.report.estimatedOverall')}</p>
            <p className="text-5xl font-semibold text-brand tabular-nums">{formatBand(overall)}</p>
          </div>
        </header>

        <section>
          <h3 className="mb-2 text-sm font-semibold">{t('calculator.report.skills')}</h3>
          <table className="w-full text-sm">
            <tbody className="divide-y">
              {IELTS_SKILLS.map((k) => (
                <tr key={k}>
                  <th scope="row" className="py-2 text-left font-medium">{t(`skills.${k}`)}</th>
                  <td className="py-2 text-muted-foreground">{t('calculator.estimate')}</td>
                  <td className="py-2 text-right text-lg font-semibold tabular-nums">{formatBand(scores[k])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-xl bg-muted/60 p-3">
            <p className="text-xs text-muted-foreground">{t('calculator.report.target')}</p>
            <p className="text-xl font-semibold tabular-nums">{target === undefined ? '–' : formatBand(target)}</p>
          </div>
          <div className="rounded-xl bg-muted/60 p-3">
            <p className="text-xs text-muted-foreground">{t('calculator.source.mock-test')}</p>
            <p className="text-sm font-medium">
              {latestMock ? t('calculator.report.mockLatest', { band: formatBand(Object.values(latestMock.bands)[0]) }) : t('calculator.report.noMock')}
            </p>
          </div>
        </section>

        {recent.length > 0 && (
          <section>
            <h3 className="mb-2 text-sm font-semibold">{t('calculator.report.history')}</h3>
            <table className="w-full text-sm">
              <tbody className="divide-y">
                {recent.map((e) => (
                  <tr key={e.id}>
                    <td className="py-1.5">{formatDate(e.date, locale)}</td>
                    <td className="py-1.5 text-muted-foreground">{t(`calculator.source.${e.source}`)}</td>
                    <td className="py-1.5 text-right font-semibold tabular-nums">
                      {e.overall === undefined ? IELTS_SKILLS.filter((k) => e.bands[k] !== undefined).map((k) => `${t(`skills.${k}`)} ${formatBand(e.bands[k])}`).join(', ') : formatBand(e.overall)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}
        <p className="text-xs text-muted-foreground">{t('calculator.report.note')}</p>
      </Panel>
      <Callout className="no-print">{t('calculator.disclaimer')}</Callout>
    </div>
  );
}
