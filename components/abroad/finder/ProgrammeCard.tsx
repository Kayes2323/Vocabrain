'use client';

import Link from 'next/link';
import { Check, ExternalLink, GitCompareArrows, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Panel, StatusChip } from '@/components/ds';
import { BUCKET_TONE, FactValue, ROW_TONE, StatusMark, useFinderWords } from '@/components/abroad/finder/shared';
import type { FinderRow } from '@/lib/abroad/finder/filters';
import { evidenceAge, hasVerifiedRoute, nextIntake, safeUrl, show } from '@/lib/abroad/finder/present';
import type { RequirementStatus } from '@/lib/abroad/eligibility';
import { cn } from '@/lib/utils';

const ROW_ORDER: RequirementStatus[] = ['meets', 'needs-verification', 'information-missing', 'does-not-meet'];

export function ProgrammeCard({
  row,
  now,
  saved,
  comparing,
  compareFull,
  onSave,
  onToggleCompare,
}: {
  row: FinderRow;
  now: Date;
  saved: boolean;
  comparing: boolean;
  compareFull: boolean;
  onSave: () => void;
  onToggleCompare: () => void;
}) {
  const { t, date, lang, cost } = useFinderWords();
  const { programme: p, institution, evaluation } = row;
  const intake = nextIntake(p, now);
  const age = evidenceAge(p.checkedAt, now);
  const official = safeUrl(p.officialUrl) ?? safeUrl(institution?.officialUrl);
  const critical = evaluation.requirements.filter((r) => r.critical);
  const counts = ROW_ORDER.map((s) => [s, critical.filter((r) => r.status === s).length] as const).filter(([, n]) => n > 0);
  const english = evaluation.requirements.find((r) => r.id === 'english');
  const subject = evaluation.preferences.find((x) => x.id === 'subject');
  const langPref = evaluation.preferences.find((x) => x.id === 'language');
  const verifiedRoute = hasVerifiedRoute(p);

  return (
    <Panel className="space-y-3 p-4" data-testid="programme-card" data-programme={p.id} data-bucket={evaluation.bucket}>
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <StatusChip tone={BUCKET_TONE[evaluation.bucket]}>{t(`sa.finder.bucket.${evaluation.bucket}`)}</StatusChip>
          <StatusChip>{t(`sa.finder.level.${p.level}`)}</StatusChip>
          {p.provenance.origin === 'research-draft' && <StatusChip tone="warning">{t('sa.finder.card.fromResearch')}</StatusChip>}
        </div>
        <h3 className="text-base leading-snug font-semibold">{p.title}</h3>
        <p className="text-sm text-muted-foreground">
          {institution?.name ?? p.institutionName}
          {institution?.city ? ` · ${institution.city}` : ''}
        </p>
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
        <div>
          <dt className="text-xs text-muted-foreground">{t('sa.finder.card.duration')}</dt>
          <dd>
            <FactValue shown={show(p.duration)} format={(d) => d.as} />
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">{t('sa.finder.card.language')}</dt>
          <dd>
            <FactValue shown={show(p.languages)} format={(l) => l.map(lang).join(', ')} />
          </dd>
        </div>
        <div className="col-span-2">
          <dt className="text-xs text-muted-foreground">{t('sa.finder.card.tuition')}</dt>
          <dd>
            <FactValue shown={show(p.tuition)} format={cost} />
          </dd>
        </div>
        <div className="col-span-2">
          <dt className="text-xs text-muted-foreground">{t('sa.finder.card.intake')}</dt>
          <dd>
            {intake ? (
              <>
                <span>{intake.label ?? '—'}</span>
                <span className="mt-0.5 block text-muted-foreground">
                  {t('sa.finder.card.applyBy')}: <FactValue shown={intake.application} format={(d) => (d.closes ? date(d.closes) : d.text)} />
                </span>
              </>
            ) : (
              <span className="text-muted-foreground">{t('sa.finder.card.noIntake')}</span>
            )}
          </dd>
        </div>
        <div className="col-span-2">
          <dt className="text-xs text-muted-foreground">{t('sa.finder.card.ielts')}</dt>
          <dd className={english?.published ? '' : 'text-muted-foreground'}>{english?.published ?? t('sa.finder.card.notPublished')}</dd>
        </div>
      </dl>

      <div className="space-y-1.5 rounded-xl bg-muted/60 p-3 text-sm" data-testid="why-match">
        <p className="text-xs font-medium text-muted-foreground">{t('sa.finder.card.why')}</p>
        {subject && subject.verdict !== 'not-set' && <p>{t(`sa.finder.reason.${subject.reason.code}`)}</p>}
        {langPref && langPref.verdict !== 'not-set' && <p>{t(`sa.finder.reason.${langPref.reason.code}`, langPref.reason.params)}</p>}
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {counts.map(([s, n]) => (
            <StatusChip key={s} tone={ROW_TONE[s]}>
              {n} · {t(`sa.finder.rowStatus.${s}`)}
            </StatusChip>
          ))}
        </div>
        {evaluation.bucket === 'not-yet' && evaluation.planB[0] && <p className="text-muted-foreground">{t(`sa.finder.planb.${evaluation.planB[0].code}`, evaluation.planB[0].params)}</p>}
      </div>

      <p className={cn('flex flex-wrap items-center gap-x-2 gap-y-1 text-xs', age.stale ? 'text-warning' : 'text-muted-foreground')}>
        <StatusMark status={p.status} />
        {age.date ? t('sa.finder.card.checked', { date: date(age.date) }) : t('sa.finder.card.notVerified')}
        {age.stale && age.date && <span>· {t('sa.finder.card.old')}</span>}
      </p>

      <div className="flex flex-wrap gap-2 pt-1">
        <Button asChild size="sm" className="min-h-11 sm:min-h-9">
          <Link href={`/abroad/programmes/${encodeURIComponent(p.id)}`}>{t('sa.finder.card.view')}</Link>
        </Button>
        <Button size="sm" variant="outline" className="min-h-11 sm:min-h-9" onClick={onSave} disabled={saved} aria-pressed={saved}>
          {saved ? <Check /> : <Plus />} {saved ? t('sa.finder.card.saved') : t('sa.finder.card.save')}
        </Button>
        <Button size="sm" variant={comparing ? 'secondary' : 'outline'} className="min-h-11 sm:min-h-9" onClick={onToggleCompare} disabled={!comparing && compareFull} aria-pressed={comparing}>
          <GitCompareArrows /> {comparing ? t('sa.finder.card.comparing') : t('sa.finder.card.compare')}
        </Button>
        {official && (
          <Button asChild size="sm" variant="ghost" className="min-h-11 sm:min-h-9">
            <a href={official} target="_blank" rel="noopener noreferrer">
              <ExternalLink /> {verifiedRoute ? t('sa.finder.card.apply') : t('sa.finder.card.checkOfficial')}
            </a>
          </Button>
        )}
      </div>
    </Panel>
  );
}
