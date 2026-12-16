/**
 * Content that ships with the app: only real features that exist today, each with a real route and, for updates, the date it
 * actually went live. Nothing here is a campaign, an offer, a count or a claim about other students. When admin-published content
 * exists (a later phase) it replaces these; until then these are the honest default.
 */
import type { HomeSlide, HomeUpdate } from './types';

export const DEFAULT_SLIDES: HomeSlide[] = [
  {
    id: 'slide-writing-evidence',
    category: 'feature',
    status: 'published',
    sortOrder: 1,
    title: { en: 'Writing feedback that shows your own words', bn: 'আপনার নিজের লেখা দেখিয়ে Writing ফিডব্যাক' },
    subtitle: { en: 'Evidence, strengths, weaknesses and one next step for every criterion.', bn: 'প্রতিটি criterion-এ প্রমাণ, ভালো দিক, দুর্বল দিক আর একটা পরের ধাপ।' },
    ctaLabel: { en: 'Open Writing Studio', bn: 'Writing Studio খুলুন' },
    ctaHref: '/ielts/writing-studio',
  },
  {
    id: 'slide-revise-today',
    category: 'learning',
    status: 'published',
    sortOrder: 2,
    title: { en: 'Revise the mistakes that keep coming back', bn: 'যে ভুলগুলো বারবার হয়, সেগুলো রিভিশন করুন' },
    subtitle: { en: 'Short revision on a 1, 3, 7, 14 and 30 day schedule, from your own writing.', bn: 'আপনার নিজের লেখা থেকে ১, ৩, ৭, ১৪ ও ৩০ দিনের ব্যবধানে ছোট রিভিশন।' },
    ctaLabel: { en: 'Revise today', bn: 'আজকের রিভিশন' },
    ctaHref: '/ielts/revision',
  },
  {
    id: 'slide-answer-evidence',
    category: 'feature',
    status: 'published',
    sortOrder: 3,
    title: { en: 'See where every answer comes from', bn: 'প্রতিটি উত্তর কোথা থেকে এসেছে, দেখে নিন' },
    subtitle: { en: 'After a Listening or Reading test, jump from an answer to its evidence.', bn: 'Listening বা Reading টেস্টের পর উত্তর থেকে সরাসরি তার প্রমাণে যান।' },
    ctaLabel: { en: 'Try a mock test', bn: 'মক টেস্ট দিন' },
    ctaHref: '/ielts/tests',
  },
  {
    id: 'slide-explore-countries',
    category: 'abroad',
    status: 'published',
    sortOrder: 4,
    title: { en: 'Explore study destinations', bn: 'পড়াশোনার গন্তব্য খুঁজে দেখুন' },
    subtitle: { en: 'Compare countries, costs and requirements in one place.', bn: 'দেশ, খরচ আর শর্ত এক জায়গায় তুলনা করুন।' },
    ctaLabel: { en: 'Explore countries', bn: 'দেশগুলো দেখুন' },
    ctaHref: '/abroad/countries',
  },
];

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
