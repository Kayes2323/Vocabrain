'use client';

import { useState } from 'react';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Panel } from '@/components/ds';
import { MinoMark } from '@/components/shell/MinoMark';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useInstall } from '@/lib/pwa/useInstall';

/**
 * A permanent, quiet way to install MINO from Home, until it is installed. It never promises offline use (the app does not work
 * offline). Chromium: the button opens the browser's own prompt. iPhone and iPad: no prompt exists, so it shows the Share, Add to
 * Home Screen steps. Anywhere else: where to find "Install app" in the browser menu. Installed: nothing is shown.
 */
export function InstallCard() {
  const { t } = useLocale();
  const { mode, install } = useInstall();
  const [guide, setGuide] = useState(false);

  if (mode === 'unknown' || mode === 'installed') return null;

  const onClick = async () => {
    if (mode === 'native') {
      const r = await install();
      if (r === 'unavailable') setGuide(true);
      return;
    }
    setGuide((g) => !g);
  };

  return (
    <Panel className="space-y-3" data-testid="install-card" data-mode={mode}>
      <div className="flex items-center gap-3">
        <MinoMark size="md" />
        <div className="min-w-0 flex-1">
          <p className="font-semibold">{t('home.install.title')}</p>
          <p className="text-sm text-muted-foreground">{t('home.install.body')}</p>
        </div>
      </div>
      <Button type="button" variant="brand" className="w-full" onClick={onClick} aria-expanded={mode === 'native' ? undefined : guide} data-testid="install-card-cta">
        <Download /> {t('home.install.cta')}
      </Button>
      {guide && (
        <div className="space-y-2 rounded-xl bg-muted/60 p-3 text-sm" role="region" aria-label={t('home.install.guideTitle')} data-testid="install-guide">
          <p className="font-medium">{t('home.install.guideTitle')}</p>
          {mode === 'ios' ? (
            <ol className="list-decimal space-y-1 pl-5">
              <li>{t('home.install.iosStep1')}</li>
              <li>{t('home.install.iosStep2')}</li>
              <li>{t('home.install.iosStep3')}</li>
            </ol>
          ) : (
            <p>{t('home.install.manualBody')}</p>
          )}
        </div>
      )}
    </Panel>
  );
}
