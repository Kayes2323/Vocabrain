'use client';

import Link from 'next/link';
import { ArrowLeft, ExternalLink, UserRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Callout, EmptyState, Panel, Section, StatusChip } from '@/components/ds';
import { useProfile } from '@/components/providers/ProfileProvider';
import { BUCKET_TONE, FactValue, ROW_TONE, StatusMark, useFinderWords } from '@/components/abroad/finder/shared';
import { buildCatalog } from '@/lib/abroad/catalog/catalog';
import { evaluateProgramme } from '@/lib/abroad/eligibility';
import { evidenceAge, hasVerifiedRoute, intakeView, safeUrl, show } from '@/lib/abroad/finder/present';
import { Search } from 'lucide-react';
import { useMemo } from 'react';

const catalog = buildCatalog();

export function ProgrammeDetail({ id }: { id: string }) {
  const { t, date, lang, cost } = useFinderWords();
  const { profile } = useProfile();
  const now = useMemo(() => new Date(), []);
  const p = catalog.programmes.find((x) => x.id === id);

  if (!p) {
    return (
      <EmptyState
        icon={Search}
        title={t('sa.finder.detail.notFound')}
        action={
          <Button asChild>
            <Link href="/abroad/programmes">{t('sa.finder.detail.back')}</Link>
          </Button>
        }
      />
    );
  }

  const institution = catalog.institutions.find((i) => i.id === p.institutionId);
  const evaluation = evaluateProgramme(p, profile?.abroad ?? {}, { now });
  const age = evidenceAge(p.checkedAt, now);
  const official = safeUrl(p.officialUrl) ?? safeUrl(institution?.officialUrl);
  const route = show(p.applicationRoute);
  const origin = p.provenance.origin === 'registry' ? 'originRegistry' : p.provenance.origin === 'university-layer' ? 'originLayer' : 'originResearch';
  const sources = [p.officialSource, ...p.sources].filter((s, i, a): s is NonNullable<typeof s> => !!s && a.findIndex((x) => x?.url === s.url && x?.checkedAt === s.checkedAt) === i);
  const dl = (label: string, shown: ReturnType<typeof show<{ text: string; closes?: string }>>) => (
    <div className="flex flex-wrap justify-between gap-x-3 text-sm">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right">
        <FactValue shown={shown} detail format={(d) => (d.closes ? `${date(d.closes)} · ${d.text}` : d.text)} />
      </dd>
    </div>
  );

  return (
    <div className="space-y-6" data-testid="programme-detail">
      <Link href="/abroad/programmes" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-brand">
        <ArrowLeft className="size-4" aria-hidden /> {t('sa.finder.detail.back')}
      </Link>

      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <StatusChip tone={BUCKET_TONE[evaluation.bucket]}>{t(`sa.finder.bucket.${evaluation.bucket}`)}</StatusChip>
          <StatusChip>{t(`sa.finder.level.${p.level}`)}</StatusChip>
          <StatusMark status={p.status} />
        </div>
        <h1 className="text-2xl leading-tight font-semibold">{p.title}</h1>
        <p className="text-muted-foreground">
          {institution?.name ?? p.institutionName}
          {institution?.city ? ` · ${institution.city}` : ''}
        </p>
      </div>

      {p.provenance.origin === 'research-draft' && <Callout tone="warning">{t('sa.finder.coverage.dataNote')}</Callout>}

      <Section title={t('sa.finder.detail.overview')}>
        <Panel className="space-y-2">
          <dl className="space-y-2">
            <div className="flex flex-wrap justify-between gap-x-3 text-sm">
              <dt className="text-muted-foreground">{t('sa.finder.card.duration')}</dt>
              <dd>
                <FactValue shown={show(p.duration)} detail format={(d) => d.as} />
              </dd>
            </div>
            <div className="flex flex-wrap justify-between gap-x-3 text-sm">
              <dt className="text-muted-foreground">{t('sa.finder.card.language')}</dt>
              <dd>
                <FactValue shown={show(p.languages)} detail format={(l) => l.map(lang).join(', ')} />
              </dd>
            </div>
            <div className="flex flex-wrap justify-between gap-x-3 text-sm">
              <dt className="text-muted-foreground">{t('sa.finder.card.city')}</dt>
              <dd>
                <FactValue shown={show(p.campus)} detail format={(c) => c} />
              </dd>
            </div>
          </dl>
          {p.notes && <p className="border-t pt-2 text-sm text-muted-foreground">{p.notes}</p>}
        </Panel>
      </Section>

      <Section title={t('sa.finder.detail.eligibility')} description={t('sa.finder.detail.eligibilityNote')}>
        <div className="space-y-2" data-testid="eligibility-matrix">
          {evaluation.requirements.map((r) => (
            <Panel key={r.id + (r.published ?? '')} className="space-y-1.5 p-4" data-row={r.id} data-status={r.status}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-medium">{t(`sa.finder.req.${r.id}`)}</p>
                <StatusChip tone={ROW_TONE[r.status]}>{t(`sa.finder.rowStatus.${r.status}`)}</StatusChip>
              </div>
              <p className="text-sm">{t(`sa.finder.reason.${r.reason.code}`, r.reason.params)}</p>
              <dl className="grid gap-x-4 gap-y-1 text-xs text-muted-foreground sm:grid-cols-2">
                <div>
                  <dt>{t('sa.finder.detail.published')}</dt>
                  <dd className="text-foreground">{r.published ?? t('sa.finder.card.notPublished')}</dd>
                </div>
                <div>
                  <dt>{t('sa.finder.detail.yours')}</dt>
                  <dd className="text-foreground">{r.studentValue ?? t('sa.finder.detail.notAnswered')}</dd>
                </div>
              </dl>
              {r.factStatus && <StatusMark status={r.factStatus} />}
            </Panel>
          ))}
        </div>
        {evaluation.preferences.length > 0 && (
          <Panel variant="muted" className="space-y-1.5 p-4 text-sm">
            {evaluation.preferences.map((n) => (
              <p key={n.id}>
                <span className="font-medium">{t(`sa.finder.pref.${n.id}`)}:</span> {t(`sa.finder.prefVerdict.${n.verdict}`)}. {t(`sa.finder.reason.${n.reason.code}`, n.reason.params)}
              </p>
            ))}
          </Panel>
        )}
        {evaluation.planB.length > 0 && (
          <Panel className="space-y-1.5 p-4 text-sm" data-testid="plan-b">
            <p className="font-medium">{t('sa.finder.detail.planB')}</p>
            <ul className="list-disc space-y-1 pl-5">
              {evaluation.planB.map((a) => (
                <li key={a.code + JSON.stringify(a.params ?? {})}>{t(`sa.finder.planb.${a.code}`, a.params)}</li>
              ))}
            </ul>
          </Panel>
        )}
        {evaluation.verify.length > 0 && (
          <Panel className="space-y-1.5 p-4 text-sm">
            <p className="font-medium">{t('sa.finder.detail.verifyTitle')}</p>
            <ul className="list-disc space-y-1 pl-5">
              {evaluation.verify.map((a) => (
                <li key={a.code}>{t(`sa.finder.verify.${a.code}`)}</li>
              ))}
            </ul>
          </Panel>
        )}
        {evaluation.missingProfile.length > 0 && (
          <Panel className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm">
            <div>
              <p className="font-medium">{t('sa.finder.missing.title')}</p>
              <p className="text-muted-foreground">{evaluation.missingProfile.map((m) => t(`sa.profileQ.short.${m}`)).join(', ')}</p>
            </div>
            <Button asChild variant="outline" size="sm" className="min-h-11 sm:min-h-9">
              <Link href="/abroad/profile">
                <UserRound /> {t('sa.finder.missing.cta')}
              </Link>
            </Button>
          </Panel>
        )}
      </Section>

      <Section title={t('sa.finder.detail.cost')}>
        <Panel className="space-y-2">
          <dl className="space-y-2">
            {(
              [
                ['tuition', show(p.tuition)],
                ['applicationFee', show(p.applicationFee)],
              ] as const
            ).map(([k, shown]) => (
              <div key={k} className="flex flex-wrap justify-between gap-x-3 text-sm">
                <dt className="text-muted-foreground">{t(`sa.finder.detail.${k}`)}</dt>
                <dd className="text-right">
                  <FactValue shown={shown} detail format={cost} />
                </dd>
              </div>
            ))}
            <div className="flex flex-wrap justify-between gap-x-3 text-sm">
              <dt className="text-muted-foreground">{t('sa.finder.detail.otherFees')}</dt>
              <dd className="text-right">
                <FactValue shown={show(p.otherFees)} detail format={(s) => s} />
              </dd>
            </div>
          </dl>
        </Panel>
        <Panel className="space-y-1.5 text-sm">
          <p className="font-medium">{t('sa.finder.detail.funding')}</p>
          {p.scholarships.length === 0 ? (
            <p className="text-muted-foreground">{t('sa.finder.detail.fundingNone')}</p>
          ) : (
            <>
              <ul className="space-y-1">
                {p.scholarships.map((s) => (
                  <li key={s.label} className="flex flex-wrap items-center gap-1.5">
                    {s.label} <StatusMark status={s.status} />
                  </li>
                ))}
              </ul>
              <p className="text-xs text-muted-foreground">{t('sa.finder.detail.fundingNote')}</p>
            </>
          )}
        </Panel>
      </Section>

      <Section title={t('sa.finder.detail.dates')}>
        {p.intakes.length === 0 ? (
          <Panel className="text-sm text-muted-foreground">{t('sa.finder.card.noIntake')}</Panel>
        ) : (
          p.intakes.map((i) => {
            const v = intakeView(i);
            return (
              <Panel key={i.id} className="space-y-2">
                <p className="font-medium">{v.label ?? '—'}</p>
                <dl className="space-y-1.5">
                  {dl(t('sa.finder.detail.application'), v.application)}
                  {dl(t('sa.finder.detail.scholarship'), v.scholarship)}
                  {dl(t('sa.finder.detail.documents'), v.documents)}
                </dl>
              </Panel>
            );
          })
        )}
      </Section>

      <Section title={t('sa.finder.detail.how')}>
        <Panel className="space-y-2 text-sm">
          <p className="text-xs text-muted-foreground">{t('sa.finder.detail.route')}</p>
          {route.state === 'usable' ? <FactValue shown={route} format={(r) => r.text} /> : <p className="text-muted-foreground">{t('sa.finder.detail.routeUnknown')}</p>}
          {official && (
            <Button asChild size="sm" className="min-h-11 sm:min-h-9">
              <a href={official} target="_blank" rel="noopener noreferrer">
                <ExternalLink /> {hasVerifiedRoute(p) ? t('sa.finder.card.apply') : t('sa.finder.card.checkOfficial')}
              </a>
            </Button>
          )}
        </Panel>
      </Section>

      <Section title={t('sa.finder.detail.sources')}>
        <Panel className="space-y-3 text-sm">
          <dl className="grid gap-2 sm:grid-cols-2">
            <div>
              <dt className="text-xs text-muted-foreground">{t('sa.finder.detail.recordStatus')}</dt>
              <dd>
                <StatusMark status={p.status} />
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">{t('sa.finder.detail.checkedAt')}</dt>
              <dd className={age.stale ? 'text-warning' : ''}>
                {age.date ? date(age.date) : t('sa.finder.card.notVerified')}
                {age.stale && age.date ? ` · ${t('sa.finder.card.old')}` : ''}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-muted-foreground">{t('sa.finder.detail.origin')}</dt>
              <dd>{t(`sa.finder.detail.${origin}`)}</dd>
            </div>
          </dl>
          {sources.length > 0 && (
            <ul className="space-y-1.5 border-t pt-2">
              {sources.map((s) => {
                const url = safeUrl(s.url);
                return (
                  <li key={`${s.url}-${s.checkedAt}`} className="space-y-0.5">
                    <p>
                      {s.organization} · <StatusMark status={s.status} />
                    </p>
                    {url ? (
                      <a href={url} target="_blank" rel="noopener noreferrer" className="break-all text-xs text-brand underline">
                        {url}
                      </a>
                    ) : (
                      <p className="text-xs text-muted-foreground">{t('sa.finder.detail.noSource')}</p>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </Panel>
      </Section>
    </div>
  );
}
