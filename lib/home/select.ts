import type { Bilingual, HomeSlide, HomeUpdate, HomeVideo } from './types';

/** A generous safety cap, not a design limit: the carousel shows one slide at a time, however many there are. */
export const MAX_SLIDES = 60;

export interface SlideContext {
  /** Published videos exist, so a slide that opens the video library is honest. */
  hasVideos: boolean;
  /** This device can install MINO right now. */
  canInstall: boolean;
}

/** The text for a language, and whether it had to fall back to English (so the screen can be honest about it). */
export function localized(text: Bilingual | undefined, locale: 'en' | 'bn'): { text: string; fellBack: boolean } {
  if (!text) return { text: '', fellBack: false };
  if (locale === 'bn') return text.bn && text.bn.trim() ? { text: text.bn, fellBack: false } : { text: text.en, fellBack: true };
  return { text: text.en, fellBack: false };
}

const time = (iso: string | undefined) => (iso ? Date.parse(iso) : NaN);

/** Published, started and not ended. Anything draft, scheduled, archived or outside its window never shows. */
export function isLive(item: { status: string; startsAt?: string; endsAt?: string }, now: number): boolean {
  if (item.status !== 'published') return false;
  const start = time(item.startsAt);
  const end = time(item.endsAt);
  if (!Number.isNaN(start) && now < start) return false;
  if (!Number.isNaN(end) && now >= end) return false;
  return true;
}

/** The slides to show: live ones only, an in-app link only, whose condition holds, in sort order. */
export function activeSlides(slides: readonly HomeSlide[], now: number, ctx: SlideContext = { hasVideos: true, canInstall: true }): HomeSlide[] {
  return slides
    .filter((s) => isLive(s, now) && s.ctaHref.startsWith('/') && !s.ctaHref.startsWith('//'))
    .filter((s) => (s.requires === 'videos' ? ctx.hasVideos : s.requires === 'install' ? ctx.canInstall : true))
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .slice(0, MAX_SLIDES);
}

/** Newest first, pinned first; at most `limit`. Video items never appear here (their type has no update fields). */
export function latestUpdates(updates: readonly HomeUpdate[], now: number, limit = 3): HomeUpdate[] {
  return updates
    .filter((u) => isLive({ status: u.status, endsAt: u.endsAt }, now))
    .sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned) || Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
    .slice(0, limit);
}

export function latestVideos(videos: readonly HomeVideo[], now: number, limit = 3): HomeVideo[] {
  return videos
    .filter((v) => isLive({ status: v.status }, now) && Date.parse(v.publishedAt) <= now)
    .sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned) || Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
    .slice(0, limit);
}

/** A link that is safe to render: an in-app path or an https URL. Anything else (javascript:, data:, http:, protocol-relative) is dropped. */
export function safeHref(href: string | undefined): string | undefined {
  if (!href) return undefined;
  if (href.startsWith('/') && !href.startsWith('//')) return href;
  if (/^https:\/\/[^\s]+$/i.test(href)) return href;
  return undefined;
}
