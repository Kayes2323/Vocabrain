/**
 * Home content model. Three separate kinds of content with separate types, so an update never becomes a video catalogue and a
 * video never becomes an announcement. Only slides are used in Phase 1; updates and videos are shaped here so Home can show them
 * (and stay hidden when there are none) before their own pages exist.
 */
export type ContentStatus = 'draft' | 'scheduled' | 'published' | 'archived';

/** Text in both languages. Bangla may be missing; the reader then shows English and says so (see `localized`). */
export interface Bilingual {
  en: string;
  bn?: string;
}

export type SlideCategory = 'feature' | 'learning' | 'abroad' | 'video' | 'campaign';

export interface HomeSlide {
  id: string;
  title: Bilingual;
  subtitle?: Bilingual;
  category: SlideCategory;
  ctaLabel: Bilingual;
  /** An in-app route (starts with "/"). External links are not allowed on a slide. */
  ctaHref: string;
  /** Optional art supplied later by an admin. Without it the slide is drawn from the brand. */
  imageUrl?: string;
  imageAlt?: Bilingual;
  /** CSS object-position for the image, e.g. "center 30%". */
  imagePosition?: string;
  /** Width divided by height of the supplied art. Lets the carousel fit any shape of banner without cropping it. */
  imageAspect?: number;
  /** Finished artwork: the picture already carries the headline and button, so the slide is the picture plus one link. */
  artOnly?: boolean;
  /** `install` runs the browser's install prompt (or shows the steps) instead of opening a page. */
  action?: 'install';
  /** Show this slide only while it is true: `videos` (published videos exist), `install` (this device can install MINO). */
  requires?: 'videos' | 'install';
  status: ContentStatus;
  startsAt?: string;
  endsAt?: string;
  sortOrder: number;
}

export type UpdateCategory = 'announcement' | 'feature' | 'system' | 'event' | 'offer';

export interface HomeUpdate {
  id: string;
  category: UpdateCategory;
  title: Bilingual;
  summary: Bilingual;
  /** An in-app route or an https link. */
  ctaHref: string;
  /** Optional longer text for the detail page: plain paragraphs separated by blank lines. Never HTML. */
  body?: Bilingual;
  publishedAt: string;
  /** Set when the update was revised after publishing; the detail page shows it. */
  updatedAt?: string;
  status: ContentStatus;
  pinned?: boolean;
  endsAt?: string;
  /** An optional link to a related video. The update feed itself never lists videos. */
  relatedVideoId?: string;
}

export type VideoCategory = 'ielts' | 'foundation' | 'abroad' | 'getting-started' | 'features';

export interface HomeVideo {
  id: string;
  title: Bilingual;
  description?: Bilingual;
  category: VideoCategory;
  /** YouTube video id; the thumbnail and the watch page come from it. */
  youtubeId: string;
  /** Only shown when it is real. */
  durationSeconds?: number;
  publishedAt: string;
  status: ContentStatus;
  pinned?: boolean;
}
