/**
 * Content that ships with the app: only real features that exist today, each with a real route and, for updates, the date it
 * actually went live. Nothing here is a campaign, an offer, a count or a claim about other students. When admin-published content
 * exists (a later phase) it replaces these; until then these are the honest default.
 */
import { BANNER_SLIDES } from './banner-slides';
import type { HomeSlide, HomeUpdate } from './types';

/** The spotlight posters (see `banner-slides.ts`). Real routes only. */
export const DEFAULT_SLIDES: HomeSlide[] = BANNER_SLIDES;

/** What actually shipped, on the day it went live. */
export const DEFAULT_UPDATES: HomeUpdate[] = [
  {
    id: 'update-writing-evidence',
    category: 'feature',
    status: 'published',
    publishedAt: '2026-12-15T12:00:00.000Z',
    title: { en: 'Writing feedback now shows the evidence', bn: 'Writing ফিডব্যাকে এখন প্রমাণ দেখানো হয়' },
    summary: { en: 'Each criterion quotes your own words, then gives a strength, a weakness and a next step.', bn: 'প্রতিটি criterion-এ আপনার নিজের লেখার অংশ, ভালো দিক, দুর্বল দিক আর পরের ধাপ থাকে।' },
    ctaHref: '/ielts/writing-studio',
  },
  {
    id: 'update-revise-today',
    category: 'feature',
    status: 'published',
    publishedAt: '2026-12-15T12:00:00.000Z',
    title: { en: 'Revise today is here', bn: '"আজকের রিভিশন" চালু হয়েছে' },
    summary: { en: 'Mistakes that repeat come back on a spaced schedule, so you fix them for good.', bn: 'যে ভুল বারবার হয়, সেটা নির্দিষ্ট ব্যবধানে ফিরে আসে, যাতে পাকাপাকিভাবে ঠিক হয়।' },
    ctaHref: '/ielts/revision',
  },
  {
    id: 'update-answer-evidence',
    category: 'feature',
    status: 'published',
    publishedAt: '2026-12-15T12:00:00.000Z',
    title: { en: 'Listening and Reading review links answers to evidence', bn: 'Listening ও Reading রিভিউয়ে উত্তর থেকে প্রমাণে যাওয়া যায়' },
    summary: { en: 'Open the transcript or passage at the exact place an answer comes from.', bn: 'উত্তরটা ট্রান্সক্রিপ্ট বা প্যাসেজের ঠিক কোন জায়গা থেকে এসেছে, সরাসরি দেখুন।' },
    ctaHref: '/ielts/tests',
  },
];
