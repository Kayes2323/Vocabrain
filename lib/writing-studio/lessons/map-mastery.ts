import type { Lesson } from '../types';
import {
  MINO_M01_TOWN_MAP,
  MM_ACCESS_TASKS,
  MM_LOCATION_TASKS,
  MM_UNDERSTAND_TASKS,
  MM_WRITING_TASKS,
} from '../maps';

/**
 * Maps Mastery — Lesson 01: "Reading a Map". First lesson of the Maps
 * course (previously an honest "coming soon" placeholder — TASK1_VISUALS['maps']
 * had no courseLessonId/dataset/lesson file at all). Uses an original
 * MINO-drawn practice map (see lib/writing-studio/maps.ts for why this is
 * not attributed to a specific Cambridge test — a web cross-check of the
 * commonly cited "Garlsdon" map found disagreeing published details).
 * Reuses the same shared Mino AI chart-answer evaluator and the same
 * ChartAnalysisBoard/chart-board infrastructure as every other Writing
 * Studio chart-type course; no new evaluation engine, no lesson-specific
 * component — only a new 'map' ChartDataset kind rendered by WSChart.
 */
export const mapMasteryLesson: Lesson = {
  id: 'map-mastery-01-reading-a-map',
  task: 'task1',
  moduleId: 'task1-visual-maps',
  title: 'Reading a Map',
  objective: {
    en: 'Read a static Task 1 map: identify proposed sites, describe their location using compass direction with the correct preposition (in the north of vs to the north of), describe access routes (road, rail, residential area), and write an accurate overview sentence comparing two sites.',
    bn: 'একটা static Task 1 map পড়া: proposed site চিহ্নিত করা, compass direction আর সঠিক preposition দিয়ে অবস্থান বর্ণনা করা (in the north of বনাম to the north of), access route বর্ণনা করা (road, rail, residential area), আর দুটো site compare করে একটা নির্ভুল overview sentence লেখা।',
  },
  estMinutes: 40,
  steps: [
    {
      id: 'welcome',
      kind: 'intro',
      title: { en: 'Welcome to Maps', bn: 'Map-এ স্বাগতম' },
      trainerMessage: {
        en: 'A map task gives you a town and usually one change or comparison to describe — here, two possible sites for a new building. The key language skill is location: compass direction plus the right preposition.',
        bn: 'একটা map task আপনাকে একটা town দেয় আর সাধারণত একটা change বা comparison বর্ণনা করতে বলে — এখানে, একটা নতুন building-এর জন্য দুটো সম্ভাব্য জায়গা। মূল language skill হলো অবস্থান: compass direction আর সঠিক preposition।',
      },
    },
    {
      id: 'understand-map',
      kind: 'guided',
      title: { en: 'Understand the Map', bn: 'Map বোঝা' },
      trainerMessage: {
        en: 'Look at the map above. Before describing anything, be sure what is being proposed and how many options there are.',
        bn: 'উপরের map-টা দেখুন। কিছু বর্ণনা করার আগে, নিশ্চিত হোন কী proposed হচ্ছে আর কয়টা option আছে।',
      },
      material: { type: 'chart-board', dataset: MINO_M01_TOWN_MAP, tasks: MM_UNDERSTAND_TASKS },
    },
    {
      id: 'compass-language',
      kind: 'explain',
      title: { en: 'Compass Direction + Preposition', bn: 'Compass Direction + Preposition' },
      trainerMessage: {
        en: 'The single most common map-task mistake: mixing up "in the [direction] of" and "to the [direction] of". They mean different things.',
        bn: 'Map-task-এর সবচেয়ে common ভুল: "in the [direction] of" আর "to the [direction] of" গুলিয়ে ফেলা। এদুটোর অর্থ আলাদা।',
      },
      material: {
        type: 'text',
        paragraphs: [
          '"In the north of the town" = inside the town, in its northern part.',
          '"To the north of the town" = outside the town, further north than its border.',
          { en: 'Site S1 sits outside Hamley, so it is "to the north-west of" the town. Site S2 sits inside Hamley, so it is "in the south of" the town.', bn: 'Site S1 Hamley-র বাইরে, তাই এটা town-এর "to the north-west of"। Site S2 Hamley-র ভেতরে, তাই এটা town-এর "in the south of"।' },
        ],
      },
    },
    {
      id: 'location-practice',
      kind: 'guided',
      title: { en: 'Describe the Locations', bn: 'অবস্থান বর্ণনা করুন' },
      trainerMessage: {
        en: 'Now describe each site\'s location yourself, choosing the correct preposition for whether it is inside or outside Hamley.',
        bn: 'এখন নিজে প্রতিটা site-এর অবস্থান বর্ণনা করুন, Hamley-র ভেতরে না বাইরে তার উপর ভিত্তি করে সঠিক preposition বেছে নিয়ে।',
      },
      material: { type: 'chart-board', dataset: MINO_M01_TOWN_MAP, tasks: MM_LOCATION_TASKS },
      hint: {
        en: 'Check the map: is the site inside Hamley\'s built-up area, or in the surrounding countryside?',
        bn: 'Map চেক করুন: site-টা কি Hamley-র built-up area-র ভেতরে, না আশেপাশের গ্রামাঞ্চলে?',
      },
    },
    {
      id: 'access-practice',
      kind: 'guided',
      title: { en: 'Access Routes', bn: 'Access Route' },
      trainerMessage: {
        en: 'A strong map description also covers how each site connects to roads, rail and the people who would use it.',
        bn: 'একটা ভালো map description এটাও বলে প্রতিটা site রাস্তা, রেল, আর যারা এটা ব্যবহার করবে তাদের সাথে কীভাবে connected।',
      },
      material: { type: 'chart-board', dataset: MINO_M01_TOWN_MAP, tasks: MM_ACCESS_TASKS },
    },
    {
      id: 'overview-writing',
      kind: 'independent',
      title: { en: 'Write the Overview', bn: 'Overview লিখুন' },
      trainerMessage: {
        en: 'An overview sentence compares the two sites in one sentence — it never lists every detail you just practised.',
        bn: 'একটা overview sentence একটা বাক্যে দুটো site compare করে — এটা কখনো আপনি practice করা প্রতিটা detail তালিকা করে না।',
      },
      material: { type: 'chart-board', dataset: MINO_M01_TOWN_MAP, tasks: MM_WRITING_TASKS },
    },
    {
      id: 'review',
      kind: 'review',
      title: { en: 'Review', bn: 'Review' },
      trainerMessage: {
        en: 'You can now read a map task, describe location with the correct preposition, describe access, and write a genuine overview sentence. Next Maps lesson builds on this with a two-version (before/after) map.',
        bn: 'এখন আপনি একটা map task পড়তে পারেন, সঠিক preposition দিয়ে অবস্থান বর্ণনা করতে পারেন, access বর্ণনা করতে পারেন, আর একটা real overview sentence লিখতে পারেন। পরের Maps lesson একটা two-version (before/after) map নিয়ে এর উপর ভিত্তি করে তৈরি হবে।',
      },
    },
  ],
  finalPrompt: {
    title: { en: 'Your Turn — Write the Report', bn: 'আপনার পালা — Report লিখুন' },
    instructions: {
      en: 'The map below shows the town of Hamley and two proposed sites, S1 and S2, for a new sports centre. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      bn: 'নিচের map-এ Hamley শহর আর একটা নতুন sports centre-এর জন্য দুটো proposed site, S1 আর S2, দেখানো হয়েছে। তথ্যগুলো বেছে নিয়ে আর main feature report করে summarise করুন, আর যেখানে প্রয়োজন সেখানে comparison করুন। অন্তত ১৫০ শব্দ লিখুন।',
    },
    minWords: 150,
    chartId: 'mino-m01-hamley-town-map',
  },
};
