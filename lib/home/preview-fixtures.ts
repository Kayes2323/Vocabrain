/**
 * DEVELOPMENT ONLY. Placeholder videos and extra updates so the Home layout can be reviewed before real content exists.
 * Switched on with `?homePreview=1` and only outside production builds; it can never reach students, and none of it is real.
 */
import type { HomeUpdate, HomeVideo } from './types';

export const PREVIEW_VIDEOS: HomeVideo[] = [
  { id: 'preview-1', title: { en: 'PREVIEW: How a mock test works', bn: 'প্রিভিউ: মক টেস্ট কীভাবে কাজ করে' }, description: { en: 'Sample item for layout review.' }, category: 'ielts', youtubeId: 'preview', durationSeconds: 272, publishedAt: '2026-12-14T00:00:00Z', status: 'published' },
  { id: 'preview-2', title: { en: 'PREVIEW: Writing Task 2 walkthrough', bn: 'প্রিভিউ: Writing Task 2 ধাপে ধাপে' }, category: 'ielts', youtubeId: 'preview', durationSeconds: 375, publishedAt: '2026-12-13T00:00:00Z', status: 'published' },
  { id: 'preview-3', title: { en: 'PREVIEW: Study Abroad guide', bn: 'প্রিভিউ: Study Abroad গাইড' }, category: 'abroad', youtubeId: 'preview', publishedAt: '2026-12-12T00:00:00Z', status: 'published' },
];

export const PREVIEW_UPDATES: HomeUpdate[] = [
  { id: 'preview-u1', category: 'system', title: { en: 'PREVIEW: Scheduled maintenance', bn: 'প্রিভিউ: নির্ধারিত রক্ষণাবেক্ষণ' }, summary: { en: 'Sample notice for layout review.', bn: 'লেআউট দেখার জন্য নমুনা নোটিশ।' }, ctaHref: '/', publishedAt: '2026-12-16T00:00:00Z', status: 'published', pinned: true },
];
