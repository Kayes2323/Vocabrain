'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import { GitCompareArrows, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EmptyState, Panel, StatusChip } from '@/components/ds';
import { useProfile } from '@/components/providers/ProfileProvider';
import { BUCKET_TONE, FactValue, StatusMark, useFinderWords } from '@/components/abroad/finder/shared';
import { useProgrammeCompare } from '@/components/abroad/finder/useCompare';
import { buildCatalog } from '@/lib/abroad/catalog/catalog';
import { evaluateProgramme } from '@/lib/abroad/eligibility';
import { evidenceAge, nextIntake, show } from '@/lib/abroad/finder/present';

const catalog = buildCatalog();

export function ProgrammeCompare() {
  const { t, date, lang, cost } = useFinderWords();
  const params = useSearchParams();
  const { profile } = useProfile();
  const stored = useProgrammeCompare();
  const now = useMemo(() => new Date(), []);
  const fromUrl = (params.get('ids') ?? '').split(',').map(decodeURIComponent).filter(Boolean);
  const ids = (fromUrl.length ? fromUrl : stored.ids).filter((id, i, a) => a.indexOf(id) === i).slice(0, stored.max);
  const rows = ids.map((id) => catalog.programmes.find((p) => p.id === id)).filter((p): p is NonNullable<typeof p> => !!p);

  if (rows.length === 0) {
    return (
      <EmptyState
        icon={GitCompareArrows}
        title={t('sa.finder.compare.empty')}
        action={
          <Button asChild>
            <Link href="/abroad/programmes">{t('sa.finder.compare.back')}</Link>
          </Button>
        }
      />
    );
  }

  const cols = rows.map((p) => {
    const inst = catalog.institutions.find((i) => i.id === p.institutionId);
    const ev = evaluateProgramme(p, profile?.abroad ?? {}, { now });
    const intake = nextIntake(p, now);
    return { p, inst, ev, intake, age: evidenceAge(p.checkedAt, now) };
  });
  const lines: [string, (c: (typeof cols)[number]) => React.ReactNode][] = [
    ['university', (c) => c.inst?.name ?? c.p.institutionName],
    ['city', (c) => c.inst?.city ?? '—'],
    ['level', (c) => t(`sa.finder.level.${c.p.level}`)],
    ['duration', (c) => <FactValue shown={show(c.p.duration)} format={(d) => d.as} />],
    ['language', (c) => <FactValue shown={show(c.p.languages)} format={(l) => l.map(lang).join(', ')} />],
    ['tuition', (c) => <FactValue shown={show(c.p.tuition)} format={cost} />],
    ['intake', (c) => c.intake?.label ?? t('sa.finder.card.noIntake')],
    ['deadline', (c) => (c.intake ? <FactValue shown={c.intake.application} format={(d) => (d.closes ? date(d.closes) : d.text)} /> : '—')],
    ['ielts', (c) => c.ev.requirements.find((r) => r.id === 'english')?.published ?? t('sa.finder.card.notPublished')],
    ['record', (c) => <StatusMark status={c.p.status} />],
    ['checked', (c) => (c.age.date ? `${date(c.age.date)}${c.age.stale ? ` · ${t('sa.finder.card.old')}` : ''}` : t('sa.finder.card.notVerified'))],
    ['fit', (c) => <StatusChip tone={BUCKET_TONE[c.ev.bucket]}>{t(`sa.finder.bucket.${c.ev.bucket}`)}</StatusChip>],
  ];

  return (
    <div className="space-y-4" data-testid="programme-compare">
      <div className="-mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">
        <table className="w-full min-w-[34rem] border-separate border-spacing-0 text-sm">
          <caption className="sr-only">{t('sa.finder.compare.title')}</caption>
          <thead>
            <tr>
              <th scope="col" className="sr-only">
                {t('sa.finder.card.programmeLabel')}
              </th>
              {cols.map((c) => (
                <th key={c.p.id} scope="col" className="min-w-44 border-b p-3 text-left align-top font-semibold">
                  <Link href={`/abroad/programmes/${encodeURIComponent(c.p.id)}`} className="text-brand underline-offset-2 hover:underline">
                    {c.p.title}
                  </Link>
                  <button
                    type="button"
                    className="mt-2 flex min-h-11 items-center gap-1 text-xs font-normal text-muted-foreground"
                    onClick={() => stored.set(ids.filter((x) => x !== c.p.id))}
                    aria-label={`${t('sa.finder.compare.remove')}: ${c.p.title}`}
                  >
                    <X className="size-3.5" aria-hidden /> {t('sa.finder.compare.remove')}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {lines.map(([key, render]) => (
              <tr key={key}>
                <th scope="row" className="sticky left-0 z-[1] border-b bg-background p-3 text-left align-top text-xs font-medium text-muted-foreground">
                  {t(`sa.finder.compare.rows.${key}`)}
                </th>
                {cols.map((c) => (
                  <td key={c.p.id} className="border-b p-3 align-top">
                    {render(c)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Panel variant="muted" className="p-3 text-xs text-muted-foreground">
        {t('sa.finder.compare.subtitle', { max: stored.max })}
      </Panel>
      <Button asChild variant="outline" className="min-h-11">
        <Link href="/abroad/programmes">{t('sa.finder.compare.add')}</Link>
      </Button>
    </div>
  );
}
