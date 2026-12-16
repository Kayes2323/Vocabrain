'use client';

import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EmptyState, RowGroup, Section } from '@/components/ds';
import { ProfileScreen, StatTile, formatDate } from '@/components/profile/ProfileScreen';
import { useLocale } from '@/components/providers/LocaleProvider';
import { activityTotals, hasNoActivity } from '@/lib/profile-center/summary';

export default function ActivityPage() {
  const { t, locale } = useLocale();

  return (
    <ProfileScreen title={t('pc.sections.activity.title')} subtitle={t('pc.activity.subtitle')} guestNotice>
      {({ profile }) => {
        const a = activityTotals(profile);
        if (hasNoActivity(a)) {
          return <EmptyState icon={Sparkles} title={t('pc.activity.empty')} description={t('pc.activity.emptyHelp')} action={<Button asChild variant="brand" className="h-11"><Link href="/today">{t('pc.activity.start')}</Link></Button>} />;
        }
        return (
          <>
            <Section title={t('pc.activity.totals')}>
              <div className="grid grid-cols-2 gap-3">
                <StatTile value={a.lessons} label={t('pc.activity.lessons')} />
                <StatTile value={a.listeningLessons} label={t('pc.activity.listening')} />
                <StatTile value={a.mockTests} label={t('pc.activity.mocks')} />
                <StatTile value={a.passagesRead} label={t('pc.activity.passages')} />
                <StatTile value={a.wordsSaved} label={t('pc.activity.words')} />
                <StatTile value={a.writingPractices} label={t('pc.activity.writing')} />
              </div>
              {a.lastActiveDate && <p className="px-1 text-sm text-muted-foreground">{t('pc.activity.lastActive', { date: formatDate(a.lastActiveDate, locale) ?? a.lastActiveDate })}</p>}
            </Section>
            {a.recentDays.length > 0 && (
              <Section title={t('pc.activity.recent')}>
                <RowGroup>
                  {a.recentDays.map((d) => (
                    <div key={d.date} className="flex items-center justify-between gap-4 px-4 py-3.5 text-sm">
                      <span className="font-medium">{formatDate(d.date, locale) ?? d.date}</span>
                      <span className="text-muted-foreground">{t('pc.activity.tasks', { n: d.tasks })}</span>
                    </div>
                  ))}
                </RowGroup>
              </Section>
            )}
          </>
        );
      }}
    </ProfileScreen>
  );
}
