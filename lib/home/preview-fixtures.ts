/**
 * DEVELOPMENT ONLY. Placeholder videos and extra updates so the Home layout can be reviewed before real content exists.
 * Switched on with `?homePreview=1` and only outside production builds; it can never reach students, and none of it is real.
 */
import type { HomeUpdate, HomeVideo } from './types';

export const PREVIEW_VIDEOS: HomeVideo[] = [
  { id: 'preview-4', title: { en: 'PREVIEW: Getting started with MINO', bn: 'প্রিভিউ: MINO দিয়ে শুরু' }, description: { en: 'Sample with a well-formed (but not real) video id, to test the tap-to-play embed.' }, category: 'getting-started', youtubeId: 'AAAAAAAAAAA', durationSeconds: 95, publishedAt: '2026-12-15T00:00:00Z', status: 'published' },
  { id: 'preview-1', title: { en: 'PREVIEW: How a mock test works', bn: 'প্রিভিউ: মক টেস্ট কীভাবে কাজ করে' }, description: { en: 'Sample item for layout review.' }, category: 'ielts', youtubeId: 'preview', durationSeconds: 272, publishedAt: '2026-12-14T00:00:00Z', status: 'published' },
  { id: 'preview-2', title: { en: 'PREVIEW: Writing Task 2 walkthrough', bn: 'প্রিভিউ: Writing Task 2 ধাপে ধাপে' }, category: 'ielts', youtubeId: 'preview', durationSeconds: 375, publishedAt: '2026-12-13T00:00:00Z', status: 'published' },
  { id: 'preview-3', title: { en: 'PREVIEW: Study Abroad guide', bn: 'প্রিভিউ: Study Abroad গাইড' }, category: 'abroad', youtubeId: 'preview', publishedAt: '2026-12-12T00:00:00Z', status: 'published' },
];

export const PREVIEW_UPDATES: HomeUpdate[] = [
  { id: 'preview-u2', category: 'announcement', title: { en: 'PREVIEW: A longer announcement', bn: 'প্রিভিউ: একটা বড় ঘোষণা' }, summary: { en: 'Sample announcement for layout review.' }, body: { en: 'First paragraph of a sample announcement.\n\nSecond paragraph, to check how the detail page reads.', bn: 'নমুনা ঘোষণার প্রথম অনুচ্ছেদ।\n\nদ্বিতীয় অনুচ্ছেদ, বিস্তারিত পেজ কেমন দেখায় তা দেখার জন্য।' }, ctaHref: '/ielts', publishedAt: '2026-12-14T00:00:00Z', updatedAt: '2026-12-15T00:00:00Z', status: 'published' },
  { id: 'preview-u3', category: 'event', title: { en: 'PREVIEW: Live session' }, summary: { en: 'Sample event, English only to check the language fallback.' }, ctaHref: '/ielts', publishedAt: '2026-12-13T00:00:00Z', endsAt: '2027-01-30T00:00:00Z', status: 'published' },
  { id: 'preview-u4', category: 'offer', title: { en: 'PREVIEW: A finished offer', bn: 'প্রিভিউ: শেষ হয়ে যাওয়া অফার' }, summary: { en: 'Sample ended offer: it must show as ended, never as active.', bn: 'নমুনা শেষ অফার: এটা "শেষ" হিসেবে দেখাবে, চালু হিসেবে নয়।' }, ctaHref: '/ielts', publishedAt: '2026-11-01T00:00:00Z', endsAt: '2026-12-01T00:00:00Z', status: 'published' },
  { id: 'preview-u1', category: 'system', title: { en: 'PREVIEW: Scheduled maintenance', bn: 'প্রিভিউ: নির্ধারিত রক্ষণাবেক্ষণ' }, summary: { en: 'Sample notice for layout review.', bn: 'লেআউট দেখার জন্য নমুনা নোটিশ।' }, ctaHref: '/', publishedAt: '2026-12-16T00:00:00Z', status: 'published', pinned: true },
];
