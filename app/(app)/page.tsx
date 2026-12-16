'use client';

import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '@/components/providers/AuthProvider';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useProfile } from '@/components/providers/ProfileProvider';
import { Callout, ScreenSkeleton } from '@/components/ds';
import { JourneyCard } from '@/components/home/JourneyCard';
import { MinoCard } from '@/components/home/MinoCard';
import { QuickAccess } from '@/components/home/QuickAccess';
import { InstallCard } from '@/components/home/InstallCard';
import { LatestVideos } from '@/components/home/LatestVideos';
import { SpotlightCarousel } from '@/components/home/SpotlightCarousel';
import { TodayNextStep } from '@/components/home/TodayNextStep';
import { WhatsNew } from '@/components/home/WhatsNew';
import { DEFAULT_SLIDES, DEFAULT_UPDATES } from '@/lib/home/default-content';
import { PREVIEW_UPDATES, PREVIEW_VIDEOS } from '@/lib/home/preview-fixtures';
import { activeSlides, latestUpdates, latestVideos } from '@/lib/home/select';

function greetingKey(date = new Date()): string {
  const h = date.getHours();
  if (h < 12) return 'greeting.morning';
  if (h < 18) return 'greeting.afternoon';
  return 'greeting.evening';
}

function firstName(name: string | null | undefined, email: string | null | undefined): string | undefined {
  const source = name || email?.split('@')[0];
  if (!source) return undefined;
  const first = source.split(/[\s._-]/)[0];
  return first.charAt(0).toUpperCase() + first.slice(1);
}

/**
 * Home answers three questions: where am I, where am I going, what do I do today. Posters, videos and updates are a calm
 * discovery layer around that: the poster carousel leads, but the next learning step is always one clear card.
 *
 * Reading order on a phone: greeting, spotlight, next step, goal, continue learning, latest videos, what's new, install, Mino.
 * On a wide screen the learning column is on the left and the discovery rail on the right.
 */
export default function HomePage() {
  const { user, isGuest } = useAuth();
  const { t } = useLocale();
  const { profile } = useProfile();
  const [now] = useState(() => Date.now());
  // Development only: `?homePreview=1` shows clearly marked sample videos and a sample notice so the layout can be reviewed.
  const [preview, setPreview] = useState(false);
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') setPreview(new URLSearchParams(window.location.search).get('homePreview') === '1');
  }, []);

  const slides = useMemo(() => activeSlides(DEFAULT_SLIDES, now), [now]);
  const updates = useMemo(() => latestUpdates(preview ? [...PREVIEW_UPDATES, ...DEFAULT_UPDATES] : DEFAULT_UPDATES, now, 3), [now, preview]);
  // There are no published videos yet, so the shelf stays hidden outside the development preview.
  const videos = useMemo(() => (preview ? latestVideos(PREVIEW_VIDEOS, now, 3) : []), [now, preview]);

  if (!profile) return <ScreenSkeleton />;

  const name = profile.displayName || (isGuest ? undefined : firstName(user?.displayName, user?.email));

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
        {t(greetingKey())}
        {name ? `, ${name}` : ''} 👋
      </h1>

      {isGuest && (
        <Callout tone="warning" title={t('guest.bannerTitle')}>
          {t('guest.bannerBody')}
        </Callout>
      )}

      <SpotlightCarousel slides={slides} />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-start">
        <div className="space-y-6">
          <TodayNextStep profile={profile} />
          <JourneyCard profile={profile} />
          <QuickAccess profile={profile} />
        </div>
        <div className="space-y-6 lg:sticky lg:top-10">
          <LatestVideos videos={videos} />
          <WhatsNew updates={updates} />
          <InstallCard />
          <MinoCard profile={profile} />
        </div>
      </div>
    </div>
  );
}
