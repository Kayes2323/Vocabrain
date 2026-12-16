'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Play } from 'lucide-react';
import { useLocale } from '@/components/providers/LocaleProvider';
import { localized } from '@/lib/home/select';
import { thumbnailUrl, VIDEO_CATEGORY_LABEL } from '@/lib/home/videos';
import type { HomeVideo } from '@/lib/home/types';

export const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** A compact video card: 16:9 thumbnail with a play mark, title, category and (only when known) the duration. */
export function VideoCard({ video, showCategory }: { video: HomeVideo; showCategory?: boolean }) {
  const { t, n, locale } = useLocale();
  const lang = locale === 'bn' ? 'bn' : 'en';
  const [failed, setFailed] = useState(false);
  const title = localized(video.title, lang);
  const src = thumbnailUrl(video.youtubeId);
  return (
    <Link href={`/videos/${video.id}`} data-testid="video-card" data-id={video.id} aria-label={t('home.videos.play', { title: title.text })} className="group flex items-center gap-3 rounded-2xl border bg-card p-2.5 transition-colors hover:bg-muted/50">
      <span className="relative block aspect-video w-32 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-brand to-tint-lavender-fg sm:w-40 lg:w-28">
        {src && !failed && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt="" loading="lazy" onError={() => setFailed(true)} className="absolute inset-0 size-full object-cover" />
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
        {showCategory && <span className="block text-xs font-medium text-brand">{VIDEO_CATEGORY_LABEL[video.category][lang]}</span>}
        <span className="line-clamp-3 block text-sm leading-snug font-semibold" lang={title.fellBack ? 'en' : lang}>{title.text}</span>
        {video.durationSeconds !== undefined && <span className="block text-xs text-muted-foreground">{t('home.videos.minutes', { n: n(Math.max(1, Math.round(video.durationSeconds / 60))) })}</span>}
      </span>
    </Link>
  );
}
