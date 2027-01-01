'use client';

import { useEffect, useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import { BookText, Clock3, Headphones, Lock, Mic, PenLine } from 'lucide-react';
import { Callout, EmptyState, ListRow, PageHeader, RowGroup, Section, StatusChip } from '@/components/ds';
import { recordings } from '@/components/test/CambridgePlayer';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useTestSessions } from '@/components/test/useTestSessions';
import { questionSlots, type IELTSSkillId, type ObjectiveSection, type TestSession } from '@/lib/ielts';

import { getCambridgeBook, getCambridgeTest, launchableTest } from '@/lib/ielts/content/cambridge-catalog';

const SKILL_ICON = { listening: Headphones, reading: BookText, writing: PenLine, speaking: Mic } as const;

export default function CambridgeTestOverviewPage() {
  const { bookId, testNumber } = useParams<{ bookId: string; testNumber: string }>();
  const { t, locale } = useLocale();
  const bn = locale === 'bn';
  const { repository, userId } = useTestSessions();
  const [sessions, setSessions] = useState<TestSession[]>([]);

  const book = getCambridgeBook(bookId);
  const number = Number(testNumber);
  const meta = book && Number.isInteger(number) ? getCambridgeTest(bookId, number) : undefined;
  const real = meta ? launchableTest(meta) : undefined;

  useEffect(() => {
    if (!real) return;
    repository.list(userId).then(setSessions, (e) => console.error('[cambridge] History failed', e));
  }, [repository, userId, real]);

  if (!book || !meta) notFound();

  if (!real) {
    return (
      <div className="space-y-8">
        <PageHeader title={t('cambridge.testN', { n: meta.number })} subtitle={book.title} backHref={`/ielts/cambridge/${book.id}`} backLabel={book.title} />
        <EmptyState icon={Lock} title={t('cambridge.comingSoonTitle')} description={t('cambridge.comingSoonBody')} />
        <Callout>{t('cambridge.comingSoonNote')}</Callout>
      </div>
    );
  }

  const skills = ['listening', 'reading', 'writing', 'speaking'] as const;
  const audio = recordings[real.id];
  const completed = skills.filter(skill => real.sections[skill] && sessions.some(s => s.testId === real.id && s.skill === skill && s.status === 'submitted')).length;
  const metaFor = (skill: IELTSSkillId) => {
    const sec = real.sections[skill]!;
    if (sec.skill === 'writing') return t('tests.rowMetaWriting', { n: sec.tasks.length, minutes: sec.timeLimitMinutes });
    if (sec.skill === 'speaking') return t('tests.rowMetaSpeaking', { n: sec.parts.length });
    return t('tests.rowMeta', { n: questionSlots(sec as ObjectiveSection).length, minutes: sec.timeLimitMinutes });
  };

  return (
    <div className="space-y-8">
      <PageHeader title={real.title} subtitle={book.title} backHref={`/ielts/cambridge/${book.id}`} backLabel={book.title} />

      <div className="rounded-2xl border bg-card p-4">
        <div className="flex justify-between text-sm font-medium"><span>{bn ? 'সম্পন্ন সেকশন' : 'Sections completed'}</span><span>{completed} / 4</span></div>
        <progress className="mt-3 h-2 w-full accent-emerald-600" aria-label={bn ? 'অগ্রগতি' : 'Progress'} value={completed} max={4} />
      </div>
      <Section title={t('ielts.groups.test')} variant="label">
        <RowGroup>
          {skills.map((skill) => {
            if (!real.sections[skill]) return (
              <div key={skill} className="flex items-center gap-3 px-4 py-4 text-sm text-muted-foreground">
                <Lock className="size-4" aria-hidden />{t(`skills.${skill}`)}
                <span className="ml-auto">{t('cambridge.comingSoon')}</span>
              </div>
            );
            const mine = sessions.filter((s) => s.testId === real.id && s.skill === skill);
            const active = mine.find((s) => s.status === 'in-progress');
            const last = mine.find((s) => s.status === 'submitted');
            return (
              <ListRow
                key={skill}
                href={`/ielts/tests/${real.id}/${skill}`}
                icon={SKILL_ICON[skill]}
                iconTone="brand"
                title={t(`skills.${skill}`)}
                description={skill === 'listening' ? metaFor(skill) + ' · ' + (audio ? (bn ? 'অডিওসহ' : 'Audio included') : (bn ? 'শুধু প্রশ্ন, অডিও নেই' : 'Questions only, no audio')) : metaFor(skill)}
                trailing={
                  active ? (
                    <StatusChip tone="warning">{t('tests.inProgress')}</StatusChip>
                  ) : last?.result ? (
                    <StatusChip tone="success">{`${last.result.correct}/${last.result.total}`}</StatusChip>
                  ) : last ? <StatusChip tone="success">{bn ? 'সম্পন্ন' : 'Completed'}</StatusChip> : undefined
                }
              />
            );
          })}
        </RowGroup>
      </Section>

      <Callout icon={Clock3}>{t('tests.notOfficial')}</Callout>
    </div>
  );
}
