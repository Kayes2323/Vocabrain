'use client';

import Link from 'next/link';
import { VideoCard } from '@/components/videos/VideoCard';
import { useLocale } from '@/components/providers/LocaleProvider';
import { HOME_ROUTES } from '@/lib/home/routes';
import type { HomeVideo } from '@/lib/home/types';

/** Two or three compact video cards. Hidden when there are no videos: an empty shelf on Home helps nobody. */
export function LatestVideos({ videos }: { videos: HomeVideo[] }) {
  const { t } = useLocale();
  if (videos.length === 0) return null;
  return (
    <section aria-labelledby="latest-videos-title" className="space-y-3" data-testid="latest-videos">
      <div className="flex items-baseline justify-between gap-3 px-1">
        <h2 id="latest-videos-title" className="text-[17px] font-semibold">{t('home.videos.title')}</h2>
        {HOME_ROUTES.videos && (
          <Link href="/videos" className="text-sm font-medium text-brand underline-offset-4 hover:underline" data-testid="videos-all">{t('home.videos.all')}</Link>
        )}
      </div>
      <ul className="space-y-3">
        {videos.map((v) => (
          <li key={v.id}>
            <VideoCard video={v} />
          </li>
        ))}
      </ul>
    </section>
  );
}
