'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { ExternalLink, Play, SearchX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Callout, EmptyState, PageHeader, Panel, StatusChip } from '@/components/ds';
import { formatDate } from '@/components/updates/UpdateRow';
import { VideoCard, clock } from '@/components/videos/VideoCard';
import { useLocale } from '@/components/providers/LocaleProvider';
import { localized } from '@/lib/home/select';
import { VIDEO_CATEGORY_LABEL, embedUrl, findVideo, isYouTubeId, relatedVideos, thumbnailUrl, watchUrl } from '@/lib/home/videos';
import { useHomeContent } from '@/lib/home/useHomeContent';

const TEXT = {
  en: { back: 'Video library', notFoundTitle: 'This video is not available', notFoundBody: 'It may have been removed, or the link is wrong.', play: 'Play video', privacy: 'The video loads from YouTube only when you press play, and no cookies are set before that.', youtube: 'Watch on YouTube', sample: 'This is a development sample, not a real video.', related: 'More in this category', duration: 'Length', published: 'Published' },
  bn: { back: 'ভিডিও লাইব্রেরি', notFoundTitle: 'এই ভিডিওটা পাওয়া যাচ্ছে না', notFoundBody: 'এটা সরানো হয়ে থাকতে পারে, অথবা লিংকটা ভুল।', play: 'ভিডিও চালান', privacy: 'আপনি প্লে চাপলে তবেই ভিডিওটা YouTube থেকে লোড হয়, তার আগে কোনো কুকি সেট হয় না।', youtube: 'YouTube-এ দেখুন', sample: 'এটা ডেভেলপমেন্টের নমুনা, আসল ভিডিও নয়।', related: 'এই ক্যাটাগরির আরও ভিডিও', duration: 'দৈর্ঘ্য', published: 'প্রকাশিত' },
} as const;

/** Watch page. Nothing from YouTube loads until the viewer presses play, and it never starts by itself. */
export default function VideoWatchPage() {
  const { locale } = useLocale();
  const lang = locale === 'bn' ? 'bn' : 'en';
  const T = TEXT[lang];
  const params = useParams<{ id: string }>();
  const { now, videos } = useHomeContent();
  const video = findVideo(videos, params.id, now);
  const [playing, setPlaying] = useState(false);
  const [thumbFailed, setThumbFailed] = useState(false);

  if (!video) {
    return (
      <div className="mx-auto max-w-2xl space-y-5" data-testid="video-not-found">
        <PageHeader title={T.notFoundTitle} backHref="/videos" backLabel={T.back} />
        <EmptyState icon={SearchX} title={T.notFoundTitle} description={T.notFoundBody} />
      </div>
    );
  }

  const title = localized(video.title, lang);
  const description = localized(video.description, lang);
  const real = isYouTubeId(video.youtubeId);
  const thumb = thumbnailUrl(video.youtubeId);
  const embed = embedUrl(video.youtubeId);
  const more = relatedVideos(videos, video, now);

  return (
    <article className="mx-auto max-w-2xl space-y-5" data-testid="video-detail" data-id={video.id}>
      <PageHeader title={title.text} backHref="/videos" backLabel={T.back} />

      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border bg-gradient-to-br from-brand to-tint-lavender-fg" data-testid="video-player">
        {playing && embed ? (
          <iframe
            src={embed}
            title={title.text}
            className="absolute inset-0 size-full"
            allow="encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            loading="lazy"
            data-testid="video-iframe"
          />
        ) : (
          <>
            {thumb && !thumbFailed && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={thumb} alt="" onError={() => setThumbFailed(true)} className="absolute inset-0 size-full object-cover" />
            )}
            <button type="button" onClick={() => setPlaying(true)} disabled={!real} aria-label={T.play} data-testid="video-play" className="absolute inset-0 flex items-center justify-center focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed">
              <span className="flex size-16 items-center justify-center rounded-full bg-card/95 text-brand shadow-md transition-transform hover:scale-105">
                <Play className="size-7 translate-x-0.5" aria-hidden />
              </span>
            </button>
          </>
        )}
      </div>

      {!real && <Callout tone="warning">{T.sample}</Callout>}
      <p className="text-xs text-muted-foreground">{T.privacy}</p>

      <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        <StatusChip tone="brand">{VIDEO_CATEGORY_LABEL[video.category][lang]}</StatusChip>
        <span className="tabular-nums">{T.published}: {formatDate(video.publishedAt, lang)}</span>
        {video.durationSeconds !== undefined && <span className="tabular-nums">{T.duration}: {clock(video.durationSeconds)}</span>}
      </div>

      {description.text && (
        <Panel>
          <p className="text-[15px] leading-relaxed" lang={description.fellBack ? 'en' : lang}>{description.text}</p>
        </Panel>
      )}

      {real && (
        <Button asChild variant="outline" className="w-full sm:w-auto">
          <a href={watchUrl(video.youtubeId)} target="_blank" rel="noopener noreferrer" data-testid="video-youtube">
            {T.youtube} <ExternalLink />
          </a>
        </Button>
      )}

      {more.length > 0 && (
        <section className="space-y-3" aria-labelledby="more-videos">
          <h2 id="more-videos" className="text-[17px] font-semibold">{T.related}</h2>
          <ul className="space-y-3">
            {more.map((v) => (
              <li key={v.id}>
                <VideoCard video={v} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
