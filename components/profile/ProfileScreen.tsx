'use client';

import { useAuth, type AppUser } from '@/components/providers/AuthProvider';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useProfile } from '@/components/providers/ProfileProvider';
import { Callout, PageHeader, ScreenSkeleton } from '@/components/ds';
import type { UserProfile } from '@/lib/models';

interface ScreenContext {
  profile: UserProfile;
  user: AppUser;
  isGuest: boolean;
}

/** The frame every Profile section shares: loading state, title, a way back to Profile, and one place for the guest notice. */
export function ProfileScreen({ title, subtitle, guestNotice = false, children }: { title: string; subtitle?: string; guestNotice?: boolean; children: (ctx: ScreenContext) => React.ReactNode }) {
  const { t } = useLocale();
  const { profile } = useProfile();
  const { user, isGuest } = useAuth();
  if (!profile || !user) return <ScreenSkeleton />;
  return (
    <div className="max-w-2xl space-y-6">
      <PageHeader title={title} subtitle={subtitle} backHref="/profile" backLabel={t('pc.common.back')} />
      {guestNotice && isGuest && (
        <Callout tone="warning" title={t('pc.common.guestTitle')}>
          {t('pc.common.guestBody')}
        </Callout>
      )}
      {children({ profile, user, isGuest })}
    </div>
  );
}

/** A plain label / value list inside one card. A missing value shows a quiet "not set" rather than a made-up one. */
export function FactList({ items }: { items: { label: string; value?: React.ReactNode; action?: React.ReactNode }[] }) {
  const { t } = useLocale();
  return (
    <dl className="divide-y overflow-hidden rounded-2xl border bg-card">
      {items.map((it) => (
        <div key={it.label} className="flex items-center justify-between gap-4 px-4 py-3.5">
          <dt className="text-sm text-muted-foreground">{it.label}</dt>
          <dd className="min-w-0 text-right text-sm font-medium">
            {it.value ?? <span className="font-normal text-muted-foreground">{t('pc.common.notProvided')}</span>}
            {it.action}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** One big number with its label, for counts that come straight from stored records. */
export function StatTile({ value, label }: { value: number; label: string }) {
  const { locale } = useLocale();
  return (
    <div className="rounded-2xl border bg-card p-4">
      <p className="text-2xl font-semibold tabular-nums">{new Intl.NumberFormat(locale === 'bn' ? 'bn-BD' : 'en-US').format(value)}</p>
      <p className="mt-0.5 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}

export function formatDate(iso: string | undefined, locale: 'bn' | 'en'): string | undefined {
  if (!iso) return undefined;
  const d = new Date(iso.length <= 10 ? `${iso}T00:00` : iso);
  if (Number.isNaN(d.getTime())) return undefined;
  return d.toLocaleDateString(locale === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function initialOf(name: string): string {
  return (name.trim().charAt(0) || '?').toUpperCase();
}
