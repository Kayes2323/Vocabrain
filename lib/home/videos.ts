/** Video library rules: categories, search, safe YouTube ids and URLs. Pure. Only YouTube links are supported for now. */
import { isLive } from './select';
import type { HomeVideo, VideoCategory } from './types';

export const VIDEO_CATEGORIES: VideoCategory[] = ['ielts', 'foundation', 'abroad', 'getting-started', 'features'];
export type VideoFilter = 'all' | VideoCategory;

export const VIDEO_CATEGORY_LABEL: Record<VideoCategory, { en: string; bn: string }> = {
  ielts: { en: 'IELTS', bn: 'IELTS' },
  foundation: { en: 'Foundation', bn: 'Foundation' },
  abroad: { en: 'Study Abroad', bn: 'বিদেশে পড়াশোনা' },
  'getting-started': { en: 'Getting started', bn: 'শুরু করার গাইড' },
  features: { en: 'MINO features', bn: 'MINO ফিচার' },
};

/** A real YouTube video id is exactly 11 URL-safe characters. Anything else is never put in a URL or an embed. */
export const isYouTubeId = (id: string) => /^[A-Za-z0-9_-]{11}$/.test(id);

export const thumbnailUrl = (id: string) => (isYouTubeId(id) ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : undefined);
/** The privacy-enhanced embed: no cookies are set until the viewer plays it. */
export const embedUrl = (id: string) => (isYouTubeId(id) ? `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&autoplay=1` : undefined);
export const watchUrl = (id: string) => (isYouTubeId(id) ? `https://www.youtube.com/watch?v=${id}` : undefined);

const byNewest = (a: HomeVideo, b: HomeVideo) => Number(!!b.pinned) - Number(!!a.pinned) || Date.parse(b.publishedAt) - Date.parse(a.publishedAt);

export function liveVideos(videos: readonly HomeVideo[], now: number): HomeVideo[] {
  return videos.filter((v) => isLive({ status: v.status }, now) && Date.parse(v.publishedAt) <= now).sort(byNewest);
}

export function filterVideos(videos: readonly HomeVideo[], now: number, filter: VideoFilter, query: string): HomeVideo[] {
  const q = query.trim().toLowerCase();
  return liveVideos(videos, now).filter((v) => {
    if (filter !== 'all' && v.category !== filter) return false;
    if (!q) return true;
    return [v.title.en, v.title.bn, v.description?.en, v.description?.bn].some((t) => t?.toLowerCase().includes(q));
  });
}

export const videoCounts = (videos: readonly HomeVideo[], now: number): Record<VideoFilter, number> => {
  const out = { all: 0 } as Record<VideoFilter, number>;
  for (const c of VIDEO_CATEGORIES) out[c] = 0;
  for (const v of liveVideos(videos, now)) {
    out.all++;
    out[v.category]++;
  }
  return out;
};

export const findVideo = (videos: readonly HomeVideo[], id: string, now: number): HomeVideo | undefined => liveVideos(videos, now).find((v) => v.id === id);

export const relatedVideos = (videos: readonly HomeVideo[], video: HomeVideo, now: number, limit = 3): HomeVideo[] =>
  liveVideos(videos, now).filter((v) => v.id !== video.id && v.category === video.category).slice(0, limit);
