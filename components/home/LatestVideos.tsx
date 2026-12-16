'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Play } from 'lucide-react';
import { useLocale } from '@/components/providers/LocaleProvider';
import { HOME_ROUTES } from '@/lib/home/routes';
import { localized } from '@/lib/home/select';
import type { HomeVideo } from '@/lib/home/types';

const thumb = (id: string) => `https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`;
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** Two or three compact video cards. Hidden when there are no videos: an empty shelf on Home helps nobody. */
export function LatestVideos({ videos }: { videos: HomeVideo[] }) {
  const { t, locale } = useLocale();
  const lang = locale === 'bn' ? 'bn' : 'en';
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
            <VideoCard video={v} lang={lang} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function VideoCard({ video, lang }: { video: HomeVideo; lang: 'en' | 'bn' }) {
  const { t, n } = useLocale();
  const [failed, setFailed] = useState(false);
  const title = localized(video.title, lang);
  return (
    <Link href={HOME_ROUTES.videos ? `/videos/${video.id}` : '/'} data-testid="video-card" data-id={video.id} aria-label={t('home.videos.play', { title: title.text })} className="group flex items-center gap-3 rounded-2xl border bg-card p-2.5 transition-colors hover:bg-muted/50">
      <span className="relative block aspect-video w-32 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-brand to-tint-lavender-fg sm:w-40 lg:w-28">
        {!failed && video.youtubeId !== 'preview' && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={thumb(video.youtubeId)} alt="" loading="lazy" onError={() => setFailed(true)} className="absolute inset-0 size-full object-cover" />
        )}
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex size-9 items-center justify-center rounded-full bg-card/95 text-brand shadow-sm transition-transform group-hover:scale-105">
            <Play className="size-4 translate-x-px" aria-hidden />
          </span>
        </span>
        {video.durationSeconds !== undefined && (
          <span className="absolute right-1.5 bottom-1.5 rounded bg-foreground/80 px-1 py-px text-[11px] font-medium text-background tabular-nums">{clock(video.durationSeconds)}</span>
        )}
      </span>
      <span className="block min-w-0 flex-1">
        <span className="line-clamp-3 block text-sm leading-snug font-semibold" lang={title.fellBack ? 'en' : lang}>{title.text}</span>
        {video.durationSeconds !== undefined && <span className="block text-xs text-muted-foreground">{t('home.videos.minutes', { n: n(Math.max(1, Math.round(video.durationSeconds / 60))) })}</span>}
      </span>
    </Link>
  );
}
