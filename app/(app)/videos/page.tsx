'use client';

import { useState } from 'react';
import { Search, Video } from 'lucide-react';
import { EmptyState, PageHeader } from '@/components/ds';
import { VideoCard } from '@/components/videos/VideoCard';
import { useLocale } from '@/components/providers/LocaleProvider';
import { VIDEO_CATEGORIES, VIDEO_CATEGORY_LABEL, filterVideos, videoCounts, type VideoFilter } from '@/lib/home/videos';
import { useHomeContent } from '@/lib/home/useHomeContent';
import { cn } from '@/lib/utils';

const TEXT = {
  en: {
    title: 'Video library',
    subtitle: 'Tutorials and guides from MINO: IELTS, Foundation, Study Abroad and how to use the app.',
    back: 'Home',
    all: 'All',
    search: 'Search videos',
    searchLabel: 'Search videos by title',
    emptyTitle: 'No videos yet',
    emptyBody: 'MINO has not published any videos yet. When it does, they appear here, with the newest first.',
    noMatchTitle: 'No videos match',
    noMatchBody: 'Try a different word or another category.',
    filters: 'Filter videos by category',
    results: (n: number) => `${n} ${n === 1 ? 'video' : 'videos'}`,
  },
  bn: {
    title: 'ভিডিও লাইব্রেরি',
    subtitle: 'MINO-র টিউটোরিয়াল ও গাইড: IELTS, Foundation, Study Abroad আর অ্যাপ ব্যবহারের নিয়ম।',
    back: 'হোম',
    all: 'সব',
    search: 'ভিডিও খুঁজুন',
    searchLabel: 'শিরোনাম দিয়ে ভিডিও খুঁজুন',
    emptyTitle: 'এখনও কোনো ভিডিও নেই',
    emptyBody: 'MINO এখনও কোনো ভিডিও প্রকাশ করেনি। করলে এখানে আসবে, নতুনটা সবার আগে।',
    noMatchTitle: 'মেলে এমন ভিডিও নেই',
    noMatchBody: 'অন্য কোনো শব্দ বা অন্য ক্যাটাগরি চেষ্টা করুন।',
    filters: 'ক্যাটাগরি অনুযায়ী ভিডিও দেখুন',
    results: (n: number) => `${n}টা ভিডিও`,
  },
} as const;

/** The video library: only videos, with category filters and search. Honest about being empty when nothing is published. */
export default function VideosPage() {
  const { locale, n } = useLocale();
  const lang = locale === 'bn' ? 'bn' : 'en';
  const T = TEXT[lang];
  const { now, videos } = useHomeContent();
  const [filter, setFilter] = useState<VideoFilter>('all');
  const [query, setQuery] = useState('');

  const counts = videoCounts(videos, now);
  const list = filterVideos(videos, now, filter, query);
  const chips: VideoFilter[] = ['all', ...VIDEO_CATEGORIES];

  return (
    <div className="mx-auto max-w-2xl space-y-5" data-testid="videos-page">
      <PageHeader title={T.title} subtitle={T.subtitle} backHref="/" backLabel={T.back} />

      {counts.all === 0 ? (
        <EmptyState icon={Video} title={T.emptyTitle} description={T.emptyBody} />
      ) : (
        <>
          <label className="relative block">
            <span className="sr-only">{T.searchLabel}</span>
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={T.search}
              data-testid="videos-search"
              className="h-11 w-full rounded-xl border bg-card pr-3 pl-10 text-[16px] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            />
          </label>

          <div role="group" aria-label={T.filters} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0" data-testid="videos-filters">
            {chips.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={filter === c}
                data-filter={c}
                onClick={() => setFilter(c)}
                className={cn('h-9 shrink-0 rounded-full border px-3.5 text-sm font-medium whitespace-nowrap transition-colors', filter === c ? 'border-brand bg-brand text-brand-foreground' : 'bg-card text-foreground/80 hover:bg-muted')}
              >
                {c === 'all' ? T.all : VIDEO_CATEGORY_LABEL[c][lang]} <span className="tabular-nums opacity-70">{n(counts[c])}</span>
              </button>
            ))}
          </div>

          <p className="text-sm text-muted-foreground" aria-live="polite" data-testid="videos-count">{T.results(list.length)}</p>
          {list.length === 0 ? (
            <EmptyState icon={Search} title={T.noMatchTitle} description={T.noMatchBody} />
          ) : (
            <ul className="space-y-3" data-testid="videos-list">
              {list.map((v) => (
                <li key={v.id}>
                  <VideoCard video={v} showCategory />
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
