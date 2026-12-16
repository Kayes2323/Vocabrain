'use client';

import { BookOpenText, Calculator, Headphones, Mic, PenLine, RotateCcw, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { EmptyState, ListRow, Panel, RowGroup, Section, StatusChip } from '@/components/ds';
import { FactList, ProfileScreen, formatDate } from '@/components/profile/ProfileScreen';
import { useLocale } from '@/components/providers/LocaleProvider';
import { formatBand } from '@/lib/engine';
import { daysUntilTest, skillActivity, weakAreas } from '@/lib/profile-center/summary';

const SKILL_ROUTE = { listening: '/ielts/listening', reading: '/ielts/reading', writing: '/ielts/writing-studio', speaking: '/ielts/practice/speaking' } as const;
const SKILL_ICON = { listening: Headphones, reading: BookOpenText, writing: PenLine, speaking: Mic } as const;

export default function IeltsProfilePage() {
  const { t, locale } = useLocale();

  return (
    <ProfileScreen title={t('pc.sections.ielts.title')} subtitle={t('pc.ielts.subtitle')} guestNotice>
      {({ profile }) => {
        const { ielts } = profile;
        const left = daysUntilTest(ielts.testDate, new Date());
        const leftLabel = left === undefined ? undefined : left < 0 ? t('pc.ielts.passed') : left === 0 ? t('pc.ielts.today') : t('pc.ielts.daysLeft', { n: left });
        const skills = skillActivity(profile);
        const weak = weakAreas(profile);
        const mocks = profile.study.mockTestsCompleted;
        return (
          <>
            <FactList
              items={[
                { label: t('pc.ielts.target'), value: ielts.targetBand !== undefined ? formatBand(ielts.targetBand) : ielts.targetUnsure ? t('pc.ielts.targetUnsure') : undefined },
                {
                  label: t('pc.ielts.testDate'),
                  value: ielts.testDate ? formatDate(ielts.testDate, locale) : ielts.testDateUnknown ? t('pc.ielts.testUnknown') : undefined,
                  action: leftLabel ? <StatusChip tone={left !== undefined && left >= 0 ? 'brand' : 'neutral'} className="ml-2">{leftLabel}</StatusChip> : undefined,
                },
                { label: t('pc.ielts.mocks'), value: mocks > 0 ? t('pc.ielts.mocksValue', { n: mocks }) : <span className="font-normal text-muted-foreground">{t('pc.ielts.noMocks')}</span> },
              ]}
            />
            <RowGroup>
              <ListRow href="/setup/ielts" icon={Target} iconTone="brand" title={t('pc.ielts.editGoal')} />
              <ListRow href="/ielts/band-calculator" icon={Calculator} title={t('pc.ielts.calculator')} />
            </RowGroup>

            <Section title={t('pc.ielts.skills')} description={t('pc.ielts.skillsHelp')}>
              <RowGroup>
                {skills.map((s) => {
                  const Icon = SKILL_ICON[s.skill];
                  const done = s.done > 0 ? t(`pc.ielts.done.${s.unit}`, { n: s.done }) : t('pc.ielts.nothingYet');
                  const est = s.estimate !== undefined ? t('pc.ielts.estimate', { band: formatBand(s.estimate) }) : t('pc.ielts.noEstimate');
                  return <ListRow key={s.skill} href={SKILL_ROUTE[s.skill]} icon={Icon} iconTone="brand" title={t(`pc.ielts.links.${s.skill}`)} description={`${est} · ${done}`} />;
                })}
              </RowGroup>
            </Section>

            <Section title={t('pc.ielts.weak')} description={t('pc.ielts.weakHelp')}>
              {weak.length === 0 ? (
                <Panel variant="muted" className="text-sm text-muted-foreground">{t('pc.ielts.noWeak')}</Panel>
              ) : (
                <>
                  <RowGroup>
                    {weak.map((w) => (
                      <ListRow key={w.code} icon={RotateCcw} title={w.label} description={w.skill} trailing={<StatusChip>{t('pc.ielts.times', { n: w.occurrences })}</StatusChip>} />
                    ))}
                  </RowGroup>
                  <Button asChild variant="outline" className="h-11 w-full sm:w-auto">
                    <Link href="/ielts/revision">{t('pc.ielts.openRevision')}</Link>
                  </Button>
                </>
              )}
            </Section>
            {skills.every((s) => s.done === 0 && s.estimate === undefined) && mocks === 0 && ielts.targetBand === undefined && !ielts.testDate && (
              <EmptyState icon={Target} title={t('pc.home.notSet')} description={t('pc.common.setUpNow')} action={<Button asChild variant="brand"><Link href="/setup/ielts">{t('pc.home.setUp')}</Link></Button>} />
            )}
          </>
        );
      }}
    </ProfileScreen>
  );
}
