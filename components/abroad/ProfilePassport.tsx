'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ChevronDown, Download, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { Callout, PageHeader, Panel, ProgressBar, ScreenSkeleton, Section, StatusChip, type Tone } from '@/components/ds';
import { HubBar } from '@/components/abroad/HubBar';
import { ProfileQuestion } from '@/components/abroad/ProfileQuestion';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useProfile } from '@/components/providers/ProfileProvider';
import {
  deleteAnswers,
  exportPassport,
  featuresFor,
  fieldsOf,
  isAnswered,
  nextQuestions,
  PASSPORT_GROUPS,
  passportStatus,
  type PassportFieldId,
  type Readiness,
} from '@/lib/abroad/profile-passport';
import { clearAnswer, profileAnswer, PROFILE_QUESTIONS, type ProfileAnswer, type ProfileQuestionId } from '@/lib/abroad/profile-questions';
import { getCountry } from '@/lib/content/countries';
import type { StudyAbroadProfile } from '@/lib/models';

const READINESS_TONE: Record<Readiness, Tone> = { ready: 'success', partial: 'warning', 'not-ready': 'neutral' };
const isQuestion = (id: PassportFieldId): id is ProfileQuestionId => id in PROFILE_QUESTIONS;

/** The Study Profile Passport: progressive questions, completeness, what each tool still needs, and the student's own data controls. */
export function ProfilePassport() {
  const { t } = useLocale();
  const { profile, updateProfile } = useProfile();
  const [editing, setEditing] = useState<PassportFieldId | null>(null);
  const [skipped, setSkipped] = useState<PassportFieldId[]>([]);
  const [confirmDelete, setConfirmDelete] = useState(false);
  if (!profile) return <ScreenSkeleton />;

  const abroad = profile.abroad;
  const status = passportStatus(abroad);
  const next = nextQuestions(abroad, skipped)[0];
  const short = (id: PassportFieldId) => t(`sa.profileQ.short.${id}`);

  const show = (id: PassportFieldId): string => {
    const none = t('sa.profileQ.notProvided');
    if (!isAnswered(abroad, id)) return none;
    if (id === 'degreeLevel') return t(`sa.profileQ.educationLevel.options.${abroad.degreeLevel}`);
    if (id === 'subject') return abroad.subject ?? none;
    if (id === 'targetIntake') return `${String(abroad.targetIntake!.month).padStart(2, '0')}/${abroad.targetIntake!.year}`;
    if (id === 'dreamCountry') {
      const codes = [...new Set([abroad.dreamCountryCode, ...(abroad.preferredCountryCodes ?? [])].filter(Boolean) as string[])];
      return codes.map((c) => getCountry(c)?.name ?? c).join(', ');
    }
    const v: ProfileAnswer | undefined = profileAnswer(abroad, id as ProfileQuestionId);
    if (v === undefined) return none;
    if (PROFILE_QUESTIONS[id as ProfileQuestionId].kind === 'choice') return t(`sa.profileQ.${id}.options.${v}`);
    if (typeof v === 'object' && 'amount' in v) return `${v.currency} ${v.amount.toLocaleString('en-US')}`;
    if (typeof v === 'object') return `${v.value} · ${t(`sa.profileQ.result.options.${v.scale}`)}`;
    return String(v);
  };

  const change = (fn: (a: StudyAbroadProfile) => StudyAbroadProfile) => updateProfile((p) => ({ ...p, abroad: fn(p.abroad) }));

  const download = () => {
    const blob = new Blob([JSON.stringify(exportPassport(abroad), null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mino-study-profile.json';
    a.click();
    URL.revokeObjectURL(url);
    toast.success(t('sa.profileQ.data.exported'));
  };

  const open = (id: PassportFieldId) => {
    setEditing(id);
    requestAnimationFrame(() => document.querySelector(`[data-profile-field="${id}"]`)?.scrollIntoView({ block: 'center', behavior: 'smooth' }));
  };

  return (
    <div className="space-y-6">
      <PageHeader title={t('sa.profileQ.title')} subtitle={t('sa.profileQ.subtitle')} />
      <HubBar />

      <Panel className="space-y-3" data-passport-summary>
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-semibold" data-passport-percent={status.percent}>
            {t('sa.profileQ.complete.label', { percent: status.percent })}
          </p>
          <p className="text-sm text-muted-foreground">{t('sa.profileQ.complete.detail', { answered: status.answered, total: status.total })}</p>
        </div>
        <ProgressBar value={status.percent} label={t('sa.profileQ.complete.label', { percent: status.percent })} />
        <p className="text-xs text-muted-foreground">{t('sa.profileQ.complete.save')}</p>
      </Panel>

      {next ? (
        <Panel variant="brand" className="space-y-3" data-passport-next={next}>
          <p className="text-xs font-semibold tracking-wider text-brand uppercase">{t('sa.profileQ.complete.next', { field: short(next) })}</p>
          <ProfileQuestion
            key={next}
            id={next}
            onDone={(saved) => {
              if (!saved) setSkipped((s) => [...s, next]);
            }}
          />
          <p className="text-xs text-muted-foreground">{t('sa.profileQ.why.optional')}</p>
        </Panel>
      ) : (
        <Callout tone="success">{t('sa.profileQ.complete.done')}</Callout>
      )}

      <Section title={t('sa.profileQ.readiness.title')} description={t('sa.profileQ.readiness.subtitle')} variant="label">
        <Panel className="divide-y px-4 py-0" data-passport-readiness>
          {status.features.map((f) => (
            <div key={f.feature} className="space-y-2 py-3" data-feature={f.feature} data-readiness={f.readiness}>
              <div className="flex items-center justify-between gap-3">
                <p className="font-medium">{t(`sa.profileQ.features.${f.feature}`)}</p>
                <StatusChip tone={READINESS_TONE[f.readiness]}>{t(`sa.profileQ.readiness.${f.readiness}`)}</StatusChip>
              </div>
              {f.missingCritical.length === 0 ? (
                <p className="text-sm text-muted-foreground">{t('sa.profileQ.readiness.nothing')}</p>
              ) : (
                <div className="space-y-1.5">
                  <p className="text-sm text-muted-foreground">{t('sa.profileQ.readiness.needs', { fields: f.missingCritical.map(short).join(', ') })}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {f.missingCritical.map((id) =>
                      isQuestion(id) ? (
                        <button key={id} type="button" onClick={() => open(id)} className="inline-flex h-11 items-center rounded-full border bg-card px-3.5 text-sm font-medium text-brand">
                          {short(id)}
                        </button>
                      ) : (
                        <Link key={id} href="/setup/abroad" className="inline-flex h-11 items-center rounded-full border bg-card px-3.5 text-sm font-medium text-brand">
                          {short(id)}
                        </Link>
                      ),
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </Panel>
      </Section>

      {PASSPORT_GROUPS.map((group) => (
        <Section key={group} title={t(`sa.profileQ.groups.${group}`)} variant="label">
          <Panel className="divide-y px-4 py-0" data-passport-group={group}>
            {fieldsOf(abroad, group).map((f) => {
              const answered = isAnswered(abroad, f.id);
              const question = isQuestion(f.id);
              const uses = featuresFor(f.id);
              return (
                <div key={f.id} className="space-y-2 py-3" data-profile-field={f.id} data-provided={answered}>
                  <div className="flex items-start gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-muted-foreground">{question ? t(`sa.profileQ.${f.id}.q`) : t(`sa.profileQ.goal.${f.id}`)}</p>
                      <p className={answered ? 'text-[15px] font-medium break-words' : 'text-sm text-muted-foreground italic'}>{show(f.id)}</p>
                    </div>
                    {question ? (
                      <div className="flex shrink-0 items-center">
                        <button type="button" className="inline-flex h-11 items-center px-2 text-sm font-medium text-brand" onClick={() => setEditing(editing === f.id ? null : f.id)}>
                          {t('sa.profileQ.edit')}
                        </button>
                        {answered && (
                          <button type="button" className="inline-flex h-11 items-center px-2 text-sm text-muted-foreground" onClick={() => change((a) => clearAnswer(a, f.id as ProfileQuestionId))}>
                            {t('sa.profileQ.clear')}
                          </button>
                        )}
                      </div>
                    ) : (
                      <Link href="/setup/abroad" className="inline-flex h-11 shrink-0 items-center px-2 text-sm font-medium text-brand">
                        {t('sa.profileQ.edit')}
                      </Link>
                    )}
                  </div>
                  {question && editing === f.id && <ProfileQuestion id={f.id as ProfileQuestionId} inline onDone={() => setEditing(null)} />}
                  <details className="group text-xs text-muted-foreground">
                    <summary className="inline-flex h-8 cursor-pointer list-none items-center gap-1 select-none">
                      {t('sa.profileQ.why.title')}
                      <ChevronDown className="size-3.5 transition-transform group-open:rotate-180" aria-hidden />
                    </summary>
                    <p className="pb-1">{uses.length ? t('sa.profileQ.why.usedFor', { features: uses.map((u) => t(`sa.profileQ.features.${u}`)).join(', ') }) : t('sa.profileQ.why.notUsed')}</p>
                  </details>
                </div>
              );
            })}
          </Panel>
        </Section>
      ))}

      <Section title={t('sa.profileQ.data.title')} variant="label">
        <Panel className="space-y-3" data-passport-data>
          <p className="text-sm text-muted-foreground">{t('sa.profileQ.data.body')}</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={download} className="inline-flex h-11 items-center gap-2 rounded-xl border bg-card px-4 text-sm font-medium">
              <Download className="size-4" aria-hidden /> {t('sa.profileQ.data.export')}
            </button>
            {!confirmDelete && (
              <button type="button" onClick={() => setConfirmDelete(true)} className="inline-flex h-11 items-center gap-2 rounded-xl border bg-card px-4 text-sm font-medium text-destructive">
                <Trash2 className="size-4" aria-hidden /> {t('sa.profileQ.data.delete')}
              </button>
            )}
          </div>
          {confirmDelete && (
            <Callout tone="warning">
              <p>{t('sa.profileQ.data.confirm')}</p>
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  className="inline-flex h-11 items-center rounded-xl bg-destructive px-4 text-sm font-medium text-white"
                  onClick={() => {
                    change(deleteAnswers);
                    setConfirmDelete(false);
                    setSkipped([]);
                    toast.success(t('sa.profileQ.data.deleted'));
                  }}
                >
                  {t('sa.profileQ.data.confirmYes')}
                </button>
                <button type="button" className="inline-flex h-11 items-center rounded-xl border bg-card px-4 text-sm font-medium" onClick={() => setConfirmDelete(false)}>
                  {t('sa.profileQ.data.confirmNo')}
                </button>
              </div>
            </Callout>
          )}
        </Panel>
      </Section>
    </div>
  );
}
