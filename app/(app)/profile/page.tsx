'use client';

import Link from 'next/link';
import { Activity, BookOpen, Calculator, Crown, FileText, LogIn, LogOut, Lock, Palette, Pencil, Plane, Target, User, Wrench, type LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Callout, ListRow, Panel, ProgressBar, RowGroup, ScreenSkeleton, Section, StatusChip } from '@/components/ds';
import { FactList, formatDate, initialOf } from '@/components/profile/ProfileScreen';
import { useAuth } from '@/components/providers/AuthProvider';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useProfile } from '@/components/providers/ProfileProvider';
import { useDevAccess } from '@/components/dev/useDevAccess';
import { formatBand, formatIntake, overallBand } from '@/lib/engine';
import { profileCompletion, type CompletionKey } from '@/lib/profile-center/summary';

const SETUP_ROUTE: Record<CompletionKey, string> = {
  name: '/profile/personal',
  language: '/profile/preferences',
  ieltsGoal: '/setup/ielts',
  startingPoint: '/ielts/diagnostic',
  abroadGoal: '/setup/abroad',
};

interface SectionDef {
  id: 'personal' | 'learning' | 'ielts' | 'abroad' | 'activity' | 'membership' | 'preferences' | 'security' | 'legal';
  href: string;
  icon: LucideIcon;
}
const YOU: SectionDef[] = [
  { id: 'personal', href: '/profile/personal', icon: User },
  { id: 'learning', href: '/profile/learning', icon: BookOpen },
];
const GOALS: SectionDef[] = [
  { id: 'ielts', href: '/profile/ielts', icon: Target },
  { id: 'abroad', href: '/profile/study-abroad', icon: Plane },
  { id: 'activity', href: '/profile/activity', icon: Activity },
];
const ACCOUNT: SectionDef[] = [
  { id: 'membership', href: '/profile/membership', icon: Crown },
  { id: 'preferences', href: '/profile/preferences', icon: Palette },
  { id: 'security', href: '/profile/security', icon: Lock },
  { id: 'legal', href: '/profile/legal', icon: FileText },
];

/** Profile Home: who you are, a snapshot of your goals, and one clear door to each section. Every value is read from the saved profile. */
export default function ProfilePage() {
  const { t, locale } = useLocale();
  const { user, isGuest, canSignIn, isPremium, subscription, signOut } = useAuth();
  // Only the owner's verified account sees this (the server decides; the button is just a shortcut).
  const dev = useDevAccess();
  const { profile } = useProfile();

  if (!profile || !user) return <ScreenSkeleton />;

  const displayName = profile.displayName || user.displayName || user.email?.split('@')[0] || 'Guest';
  const { ielts, abroad } = profile;
  const completion = profileCompletion(profile, Boolean(user.displayName && user.displayName !== 'Guest'));
  const estimate = overallBand(ielts.currentBands);
  const testDate = formatDate(ielts.testDate, locale);
  const notSet = <span className="font-normal text-muted-foreground">{t('pc.home.notSet')}</span>;
  const abroadSummary = [abroad.degreeLevel ? t(`degree.${abroad.degreeLevel}`) : undefined, abroad.subject, formatIntake(abroad)].filter(Boolean).join(' · ');
  const planLabel = isPremium ? (subscription?.isAdmin ? t('profile.plan.admin') : t('profile.plan.premium')) : t('profile.plan.free');
  const nextSetup = completion.missing[0];
  const row = (s: SectionDef) => <ListRow key={s.id} href={s.href} icon={s.icon} iconTone="brand" title={t(`pc.sections.${s.id}.title`)} description={t(`pc.sections.${s.id}.desc`)} />;

  return (
    <div className="max-w-2xl space-y-7">
      <h1 className="sr-only">{t('pc.home.title')}</h1>

      <Panel className="space-y-4" data-testid="profile-header">
        <div className="flex items-center gap-4">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-brand text-xl font-semibold text-brand-foreground" aria-hidden>
            {initialOf(displayName)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-lg font-semibold">{displayName}</p>
            <p className="truncate text-sm text-muted-foreground">{user.email ?? t('profile.guestTitle')}</p>
          </div>
          <StatusChip tone={isPremium ? 'brand' : 'neutral'}>{planLabel}</StatusChip>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="text-muted-foreground">{completion.missing.length === 0 ? t('pc.home.completeAll') : t('pc.home.completion', { done: completion.done, total: completion.total })}</span>
            <Button asChild variant="outline" size="sm" className="h-9">
              <Link href="/profile/personal"><Pencil aria-hidden /> {t('pc.home.edit')}</Link>
            </Button>
          </div>
          {completion.missing.length > 0 && (
            <>
              <ProgressBar value={(completion.done / completion.total) * 100} label={t('pc.home.completion', { done: completion.done, total: completion.total })} size="sm" />
              <Link href={SETUP_ROUTE[nextSetup]} className="inline-flex min-h-9 items-center text-sm font-medium text-brand hover:underline">
                {t(`pc.missing.${nextSetup}`)} →
              </Link>
            </>
          )}
        </div>
      </Panel>

      {isGuest && <Callout tone="warning" title={t('profile.guestTitle')}>{t('pc.home.guestNote')}</Callout>}

      <Section title={t('pc.home.snapshot')}>
        <div data-testid="profile-snapshot">
          <FactList
            items={[
              { label: t('pc.home.ieltsTarget'), value: ielts.targetBand !== undefined ? [formatBand(ielts.targetBand), testDate && t('pc.home.testOn', { date: testDate })].filter(Boolean).join(' · ') : notSet },
              { label: t('pc.home.startingPoint'), value: estimate !== undefined ? t('pc.home.estimated', { band: formatBand(estimate) }) : notSet },
              { label: t('pc.home.language'), value: locale === 'bn' ? 'বাংলা' : 'English' },
              { label: t('pc.home.abroad'), value: abroadSummary || notSet },
              { label: t('pc.home.goal'), value: profile.goal ? t(`pc.learning.goals.${profile.goal}`) : notSet },
            ]}
          />
        </div>
      </Section>

      <Section title={t('pc.home.groupYou')} variant="label">
        <RowGroup>{YOU.map(row)}</RowGroup>
      </Section>
      <Section title={t('pc.home.groupGoals')} variant="label">
        <RowGroup>{GOALS.map(row)}</RowGroup>
      </Section>
      <Section title={t('pc.home.groupAccount')} variant="label">
        <RowGroup>{ACCOUNT.map(row)}</RowGroup>
      </Section>

      <Section title={t('pc.home.tools')} variant="label">
        <RowGroup>
          <ListRow href="/ielts/band-calculator" icon={Calculator} title={t('pc.home.bandCalculator')} />
          {dev.status === 'allowed' && <ListRow href="/developer" icon={Wrench} iconTone="brand" title="Developer check" description="Run every AI feature automatically and see the content" />}
        </RowGroup>
      </Section>

      {canSignIn && (
        <RowGroup>
          {isGuest ? (
            <ListRow onClick={signOut} icon={LogIn} iconTone="brand" title={t('pc.home.signIn')} description={t('pc.home.signInDesc')} />
          ) : (
            <ListRow onClick={signOut} icon={LogOut} iconTone="danger" title={t('pc.home.signOut')} />
          )}
        </RowGroup>
      )}
    </div>
  );
}
