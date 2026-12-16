'use client';

import { useState } from 'react';
import { LogOut } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Callout, Panel } from '@/components/ds';
import { FactList, ProfileScreen } from '@/components/profile/ProfileScreen';
import { useAuth } from '@/components/providers/AuthProvider';
import { useLocale } from '@/components/providers/LocaleProvider';

/** Uses Firebase's own password-reset email and sign-out through the existing auth provider. Nothing here handles a password. */
export default function SecurityPage() {
  const { t } = useLocale();
  const { user, isGuest, resetPassword, signOut } = useAuth();
  const [sending, setSending] = useState(false);

  const sendReset = async () => {
    if (!user?.email) return;
    setSending(true);
    try {
      await resetPassword(user.email);
      toast.success(t('pc.security.resetSent'));
    } catch {
      toast.error(t('pc.security.resetFailed'));
    } finally {
      setSending(false);
    }
  };

  return (
    <ProfileScreen title={t('pc.sections.security.title')} subtitle={t('pc.security.subtitle')}>
      {() => (
        <>
          {isGuest ? (
            <Callout tone="warning">{t('pc.security.guest')}</Callout>
          ) : (
            <>
              <FactList items={[{ label: t('pc.security.email'), value: user?.email ?? undefined }]} />
              <Panel className="space-y-3">
                <p className="font-medium">{t('pc.security.password')}</p>
                <p className="text-sm text-muted-foreground">{t('pc.security.passwordHelp')}</p>
                <Button type="button" variant="outline" className="h-11 w-full sm:w-auto" disabled={sending || !user?.email} onClick={sendReset}>
                  {t('pc.security.sendReset')}
                </Button>
              </Panel>
            </>
          )}
          <Panel className="space-y-3">
            {!isGuest && <p className="text-sm text-muted-foreground">{t('pc.security.signOutHelp')}</p>}
            <Button type="button" variant={isGuest ? 'brand' : 'outline'} className="h-11 w-full sm:w-auto" onClick={signOut}>
              <LogOut aria-hidden /> {isGuest ? t('pc.security.createAccount') : t('pc.security.signOut')}
            </Button>
          </Panel>
        </>
      )}
    </ProfileScreen>
  );
}
