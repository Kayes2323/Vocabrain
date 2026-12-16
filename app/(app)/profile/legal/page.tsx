'use client';

import { FileText, Shield } from 'lucide-react';
import { ListRow, RowGroup } from '@/components/ds';
import { ProfileScreen } from '@/components/profile/ProfileScreen';
import { useLocale } from '@/components/providers/LocaleProvider';

/** Links to the existing legal pages; the policy text lives only in /privacy and /terms. */
export default function LegalPage() {
  const { t } = useLocale();
  return (
    <ProfileScreen title={t('pc.sections.legal.title')} subtitle={t('pc.legal.subtitle')}>
      {() => (
        <RowGroup>
          <ListRow href="/privacy" icon={Shield} title={t('pc.legal.privacy')} description={t('pc.legal.privacyDesc')} />
          <ListRow href="/terms" icon={FileText} title={t('pc.legal.terms')} description={t('pc.legal.termsDesc')} />
        </RowGroup>
      )}
    </ProfileScreen>
  );
}
