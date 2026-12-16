'use client';

import { Bell, Monitor, Moon, Sun, type LucideIcon } from 'lucide-react';
import { ChoiceGrid, ListRow, RowGroup, Section } from '@/components/ds';
import { ProfileScreen } from '@/components/profile/ProfileScreen';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useSetLanguage } from '@/components/providers/useSetLanguage';
import { useThemeChoice, type ThemeChoice } from '@/components/theme-provider';
import { cn } from '@/lib/utils';

// Small previews of each theme. These are pictures of the two themes, so they keep their own fixed colours.
const PREVIEW: Record<'light' | 'dark', { bg: string; card: string; line: string }> = {
  light: { bg: '#f8fafc', card: '#ffffff', line: '#cbd5e1' },
  dark: { bg: '#080e20', card: '#111b33', line: '#293653' },
};
const OPTIONS: { value: ThemeChoice; icon: LucideIcon }[] = [
  { value: 'light', icon: Sun },
  { value: 'dark', icon: Moon },
  { value: 'system', icon: Monitor },
];

export default function PreferencesPage() {
  const { t, locale } = useLocale();
  const setLanguage = useSetLanguage();
  const { choice, resolved, mounted, setChoice } = useThemeChoice();

  return (
    <ProfileScreen title={t('pc.sections.preferences.title')} subtitle={t('pc.preferences.subtitle')}>
      {() => (
        <>
          <Section title={t('pc.preferences.theme')} description={t('pc.preferences.themeHelp')}>
            <div role="radiogroup" aria-label={t('pc.preferences.theme')} className="grid grid-cols-3 gap-2.5">
              {OPTIONS.map(({ value, icon: Icon }) => {
                const selected = value === choice;
                const shown = value === 'system' ? resolved : value;
                const pv = PREVIEW[shown];
                return (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    data-testid={`theme-${value}`}
                    onClick={() => setChoice(value)}
                    className={cn('flex flex-col gap-2 rounded-xl border bg-card p-2.5 text-left transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/40 focus-visible:outline-none', selected ? 'border-brand ring-1 ring-brand' : 'hover:border-foreground/20')}
                  >
                    <span className="flex h-14 flex-col justify-between rounded-lg p-1.5" style={{ background: pv.bg }} aria-hidden data-keep-colors>
                      <span className="h-1.5 w-8 rounded-full" style={{ background: pv.line }} />
                      <span className="h-5 rounded-md" style={{ background: pv.card, border: `1px solid ${pv.line}` }} />
                    </span>
                    <span className="flex items-center gap-1.5 px-0.5 text-sm font-medium">
                      <Icon className="size-4 text-muted-foreground" aria-hidden /> {t(`pc.preferences.${value}`)}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="px-1 text-sm text-muted-foreground" aria-live="polite">
              {choice === 'system' ? `${t('pc.preferences.systemDesc')}. ` : ''}
              {mounted ? t('pc.preferences.nowShowing', { theme: t(`pc.preferences.${resolved}`) }) : ''}
            </p>
          </Section>

          <Section title={t('pc.preferences.language')} description={t('pc.preferences.languageHelp')}>
            <ChoiceGrid
              label={t('pc.preferences.language')}
              columns={2}
              value={locale}
              onChange={setLanguage}
              options={[
                { value: 'bn', label: 'বাংলা' },
                { value: 'en', label: 'English' },
              ]}
            />
          </Section>

          <Section title={t('pc.preferences.notices')}>
            <RowGroup>
              <ListRow href="/notifications" icon={Bell} iconTone="brand" title={t('pc.preferences.notices')} description={t('pc.preferences.noticesDesc')} />
            </RowGroup>
          </Section>
        </>
      )}
    </ProfileScreen>
  );
}
