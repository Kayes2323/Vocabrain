'use client';

import { CalendarDays, Compass, ListChecks } from 'lucide-react';
import { ChoiceGrid, ListRow, RowGroup } from '@/components/ds';
import { FactList, ProfileScreen } from '@/components/profile/ProfileScreen';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useProfile } from '@/components/providers/ProfileProvider';
import { formatBand, overallBand } from '@/lib/engine';
import type { StudentGoal } from '@/lib/models';

const GOALS: StudentGoal[] = ['ielts', 'abroad', 'english', 'unsure'];

export default function LearningProfilePage() {
  const { t } = useLocale();
  const { updateProfile } = useProfile();

  return (
    <ProfileScreen title={t('pc.sections.learning.title')} subtitle={t('pc.learning.subtitle')} guestNotice>
      {({ profile }) => {
        const { ielts } = profile;
        const estimate = overallBand(ielts.currentBands);
        const days = (ielts.studyDays ?? []).slice().sort((a, b) => a - b).map((d) => t(`pc.learning.weekdays.${d}`)).join(', ');
        return (
          <>
            <div className="space-y-2">
              <p className="px-1 text-sm font-medium">{t('pc.learning.goal')}</p>
              <ChoiceGrid
                label={t('pc.learning.goal')}
                columns={2}
                value={profile.goal}
                // Only the goal changes. Test results, estimates and history are left exactly as they are.
                onChange={(goal) => updateProfile((p) => ({ ...p, goal }))}
                options={GOALS.map((g) => ({ value: g, label: t(`pc.learning.goals.${g}`) }))}
              />
              <p className="px-1 text-sm text-muted-foreground">{t('pc.learning.goalHelp')}</p>
            </div>

            <FactList
              items={[
                { label: t('pc.learning.schedule'), value: ielts.weeklyStudyHours ? [t('pc.learning.hours', { n: ielts.weeklyStudyHours }), days && t('pc.learning.days', { days })].filter(Boolean).join(' · ') : <span className="font-normal text-muted-foreground">{t('pc.learning.noSchedule')}</span> },
                { label: t('pc.learning.level'), value: estimate !== undefined ? t('pc.learning.levelValue', { band: formatBand(estimate) }) : <span className="font-normal text-muted-foreground">{t('pc.learning.noLevel')}</span> },
                { label: t('pc.learning.plan'), value: ielts.plan ? t('pc.learning.planSaved') : <span className="font-normal text-muted-foreground">{t('pc.learning.noPlan')}</span> },
              ]}
            />

            <RowGroup>
              <ListRow href="/setup/ielts" icon={CalendarDays} iconTone="brand" title={t('pc.learning.editSetup')} />
              <ListRow href="/ielts/diagnostic" icon={Compass} iconTone="brand" title={t('pc.home.startingPoint')} />
              {ielts.plan && <ListRow href="/ielts/plan" icon={ListChecks} iconTone="brand" title={t('pc.learning.openPlan')} />}
            </RowGroup>
          </>
        );
      }}
    </ProfileScreen>
  );
}
