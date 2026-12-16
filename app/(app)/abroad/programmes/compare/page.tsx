'use client';

import { Suspense } from 'react';
import { PageHeader, ScreenSkeleton } from '@/components/ds';
import { useLocale } from '@/components/providers/LocaleProvider';
import { HubBar } from '@/components/abroad/HubBar';
import { ProgrammeCompare } from '@/components/abroad/finder/ProgrammeCompare';

export default function ProgrammeComparePage() {
  const { t } = useLocale();
  return (
    <div className="space-y-6">
      <PageHeader title={t('sa.finder.compare.title')} subtitle={t('sa.finder.compare.subtitle', { max: 3 })} />
      <HubBar />
      <Suspense fallback={<ScreenSkeleton />}>
        <ProgrammeCompare />
      </Suspense>
    </div>
  );
}
