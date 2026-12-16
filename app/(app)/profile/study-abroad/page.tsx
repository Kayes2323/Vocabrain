'use client';

import Link from 'next/link';
import { Compass, GraduationCap, Plane } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EmptyState, ListRow, RowGroup } from '@/components/ds';
import { FactList, ProfileScreen } from '@/components/profile/ProfileScreen';
import { useLocale } from '@/components/providers/LocaleProvider';
import { getCountry } from '@/lib/content/countries';
import { formatBand, formatIntake } from '@/lib/engine';

export default function StudyAbroadProfilePage() {
  const { t, locale } = useLocale();

  return (
    <ProfileScreen title={t('pc.sections.abroad.title')} subtitle={t('pc.abroad.subtitle')} guestNotice>
      {({ profile }) => {
        const { abroad } = profile;
        const student = abroad.student;
        const any = Boolean(abroad.degreeLevel || abroad.subject || abroad.targetIntake || abroad.annualBudget || (abroad.preferredCountryCodes?.length ?? 0) > 0 || abroad.dreamCountryCode || student);
        if (!any) {
          return (
            <EmptyState
              icon={Plane}
              title={t('pc.abroad.empty')}
              description={t('pc.abroad.emptyHelp')}
              action={<Button asChild variant="brand" className="h-11"><Link href="/setup/abroad">{t('pc.abroad.setup')}</Link></Button>}
            />
          );
        }
        const money = (m: { amount: number; currency: string } | undefined) => (m ? `${new Intl.NumberFormat(locale === 'bn' ? 'bn-BD' : 'en-US').format(m.amount)} ${m.currency}` : undefined);
        const names = (abroad.preferredCountryCodes ?? []).map((c) => getCountry(c)?.name).filter(Boolean).join(', ');
        const officialIelts = student?.english?.ielts;
        const education = [student?.education?.level, student?.education?.field].filter(Boolean).join(' · ');
        const result = student?.result ? `${student.result.value} (${student.result.scale})` : undefined;
        return (
          <>
            <FactList
              items={[
                { label: t('pc.abroad.level'), value: abroad.degreeLevel ? t(`degree.${abroad.degreeLevel}`) : undefined },
                { label: t('pc.abroad.subject'), value: abroad.subject },
                { label: t('pc.abroad.intake'), value: formatIntake(abroad) },
                { label: t('pc.abroad.budget'), value: money(abroad.annualBudget) ?? money(student?.budget?.total) },
                { label: t('pc.abroad.countries'), value: names || undefined },
                { label: t('pc.abroad.dream'), value: abroad.dreamCountryCode ? getCountry(abroad.dreamCountryCode)?.name : undefined },
                { label: t('pc.abroad.education'), value: education || undefined },
                { label: t('pc.abroad.result'), value: result },
                { label: t('pc.abroad.ielts'), value: officialIelts !== undefined ? t('pc.abroad.ieltsOfficial', { band: formatBand(officialIelts) }) : undefined },
                { label: t('pc.abroad.scholarships'), value: (abroad.savedScholarships?.length ?? 0) > 0 ? t('pc.abroad.count', { n: abroad.savedScholarships!.length }) : t('pc.abroad.none') },
                { label: t('pc.abroad.universities'), value: (abroad.universities?.length ?? 0) > 0 ? t('pc.abroad.count', { n: abroad.universities!.length }) : t('pc.abroad.none') },
              ]}
            />
            <RowGroup>
              <ListRow href="/setup/abroad" icon={Plane} iconTone="brand" title={t('pc.abroad.edit')} />
              <ListRow href="/abroad/country-match" icon={Compass} iconTone="brand" title={t('pc.abroad.findCountry')} />
              <ListRow href="/abroad/universities" icon={GraduationCap} iconTone="brand" title={t('pc.abroad.exploreUniversities')} />
            </RowGroup>
          </>
        );
      }}
    </ProfileScreen>
  );
}
