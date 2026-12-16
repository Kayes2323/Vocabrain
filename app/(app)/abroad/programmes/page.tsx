'use client';

import { PageHeader } from '@/components/ds';
import { useLocale } from '@/components/providers/LocaleProvider';
import { HubBar } from '@/components/abroad/HubBar';
import { TrustNote } from '@/components/abroad/TrustNote';
import { ProgrammeFinder } from '@/components/abroad/finder/ProgrammeFinder';

export default function ProgrammesPage() {
  const { t } = useLocale();
  return (
    <div className="space-y-6">
      <PageHeader title={t('sa.finder.title')} subtitle={t('sa.finder.subtitle')} />
      <HubBar />
      <ProgrammeFinder />
      <TrustNote />
    </div>
  );
}
