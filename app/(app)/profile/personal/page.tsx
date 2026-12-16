'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ChoiceGrid, Panel } from '@/components/ds';
import { FactList, ProfileScreen, formatDate, initialOf } from '@/components/profile/ProfileScreen';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useProfile } from '@/components/providers/ProfileProvider';
import { useSetLanguage } from '@/components/providers/useSetLanguage';

export default function PersonalProfilePage() {
  const { t, locale } = useLocale();
  const { updateProfile } = useProfile();
  const setLanguage = useSetLanguage();
  const [draft, setDraft] = useState<string | null>(null);

  return (
    <ProfileScreen title={t('pc.sections.personal.title')} subtitle={t('pc.personal.subtitle')} guestNotice>
      {({ profile, user }) => {
        const saved = profile.displayName ?? '';
        const shown = draft ?? saved;
        const display = shown.trim() || user.displayName || user.email?.split('@')[0] || '';
        const dirty = draft !== null && draft.trim() !== saved.trim();
        const save = () => {
          if (!dirty) return;
          // The profile is saved by the profile provider (this device first, then the account); it has no failure to report here.
          const trimmed = (draft ?? '').trim().slice(0, 60);
          updateProfile((p) => ({ ...p, displayName: trimmed || undefined }));
          setDraft(null);
          toast.success(t('pc.common.saved'));
        };
        return (
          <>
            <Panel className="flex items-center gap-4">
              <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-brand text-2xl font-semibold text-brand-foreground" aria-hidden>
                {initialOf(display)}
              </span>
              <div className="min-w-0">
                <p className="font-medium">{t('pc.personal.photo')}</p>
                <p className="text-sm text-muted-foreground">{t('pc.personal.photoHelp')}</p>
              </div>
            </Panel>

            <Panel className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="pc-name">{t('pc.personal.name')}</Label>
                <Input id="pc-name" className="h-11" maxLength={60} placeholder={t('pc.personal.namePlaceholder')} value={shown} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && save()} autoComplete="name" />
                <p className="text-sm text-muted-foreground">{t('pc.personal.nameHelp')}</p>
              </div>
              <Button type="button" variant="brand" className="h-11 w-full sm:w-auto" disabled={!dirty} onClick={save}>
                {t('pc.common.save')}
              </Button>
            </Panel>

            <div className="space-y-2">
              <p className="px-1 text-sm font-medium">{t('pc.personal.language')}</p>
              <ChoiceGrid
                label={t('pc.personal.language')}
                columns={2}
                value={locale}
                onChange={setLanguage}
                options={[
                  { value: 'bn', label: 'বাংলা' },
                  { value: 'en', label: 'English' },
                ]}
              />
            </div>

            <FactList
              items={[
                { label: t('pc.personal.email'), value: user.email ?? t('pc.personal.noEmail') },
                { label: t('pc.personal.startedOn'), value: formatDate(profile.onboardedAt ?? profile.ielts.startedAt, locale) },
              ]}
            />
            <p className="px-1 text-sm text-muted-foreground">{t('pc.personal.emailHelp')}</p>
          </>
        );
      }}
    </ProfileScreen>
  );
}
