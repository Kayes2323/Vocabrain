'use client';

import { Check, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Callout, Panel, StatusChip } from '@/components/ds';
import { FactList, ProfileScreen } from '@/components/profile/ProfileScreen';
import { useAuth } from '@/components/providers/AuthProvider';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useUpgrade } from '@/components/providers/UpgradeProvider';

/** Shows the plan exactly as the account reports it. Checkout and billing are untouched: this page only reads and opens the existing upgrade flow. */
export default function MembershipPage() {
  const { t } = useLocale();
  const { isPremium, subscription, isGuest } = useAuth();
  const { openUpgrade } = useUpgrade();
  const admin = Boolean(subscription?.isAdmin);
  const plan = admin ? 'admin' : isPremium ? 'premium' : 'free';

  return (
    <ProfileScreen title={t('pc.sections.membership.title')} subtitle={t('pc.membership.subtitle')}>
      {() => (
        <>
          <Panel className="space-y-3">
            <div className="flex items-center gap-3">
              <Crown className="size-5 text-brand" aria-hidden />
              <p className="text-lg font-semibold">{t(`pc.membership.${plan}`)}</p>
              <StatusChip tone={isPremium ? 'success' : 'neutral'}>{isPremium ? t('pc.membership.active') : t('pc.membership.inactive')}</StatusChip>
            </div>
            <p className="text-sm text-muted-foreground">{t(`pc.membership.${plan}Desc`)}</p>
          </Panel>

          {isGuest ? (
            <Callout tone="warning">{t('pc.membership.guestPlan')}</Callout>
          ) : (
            <>
              <FactList items={[{ label: t('pc.membership.plan'), value: t(`pc.membership.${plan}`) }, { label: t('pc.membership.status'), value: isPremium ? t('pc.membership.active') : t('pc.membership.inactive') }]} />
              {!isPremium && (
                <Panel className="space-y-3">
                  <p className="text-sm font-medium">{t('pc.membership.includes')}</p>
                  <ul className="space-y-2 text-sm">
                    {[t('pc.membership.includes1'), t('pc.membership.includes2')].map((line) => (
                      <li key={line} className="flex items-center gap-2">
                        <Check className="size-4 text-success" aria-hidden /> {line}
                      </li>
                    ))}
                  </ul>
                  <Button type="button" variant="brand" className="h-11 w-full" onClick={openUpgrade}>
                    {t('pc.membership.upgrade')}
                  </Button>
                </Panel>
              )}
              <p className="px-1 text-sm text-muted-foreground">{subscription?.stripeSubscriptionId ? `${t('pc.membership.managed')} ` : ''}{t('pc.membership.notAvailable')}</p>
            </>
          )}
        </>
      )}
    </ProfileScreen>
  );
}
