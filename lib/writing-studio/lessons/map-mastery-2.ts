import type { Lesson } from '../types';
import {
  MINO_M02_ELMBRIDGE_BEFORE_AFTER,
  MM2_CHANGE_TASKS,
  MM2_PASSIVE_TASKS,
  MM2_UNDERSTAND_TASKS,
  MM2_WRITING_TASKS,
} from '../maps';

/**
 * Maps Mastery — Lesson 02: "Describing Change Between Two Maps". Second
 * lesson of the Maps course. Extends the single-map skill from Lesson 01
 * (compass + preposition) with the skill a before/after map task actually
 * tests: passive voice for change, and matching verb tense to whether the
 * task gives specific years (simple past) or not (present perfect — covered
 * conceptually here; Lesson 01's single-site language is reused for
 * location). Uses an original MINO-drawn before/after map (see
 * lib/writing-studio/maps.ts header for why this is not attributed to a
 * specific Cambridge test). Reuses the same chart-board/AI-evaluator
 * infrastructure and the WSChart 'map' kind, now extended with a
 * `mapAfter` second panel (components/writing-studio/WSChart.tsx).
 */
export const mapMasteryLesson2: Lesson = {
  id: 'map-mastery-02-describing-change',
  task: 'task1',
  moduleId: 'task1-visual-maps',
  title: 'Describing Change Between Two Maps',
  objective: {
    en: 'Read a before/after map-change task: identify what was added, removed or replaced, choose the correct tense (simple past vs present perfect) based on whether the task gives specific years, use the passive voice for change ("was built", "was replaced by"), and write an accurate overview sentence summarising the overall pattern of change.',
    bn: 'একটা before/after map-change task পড়া: কী যোগ হয়েছে, বাদ পড়েছে বা replace হয়েছে চিহ্নিত করা, task-এ নির্দিষ্ট বছর দেওয়া আছে কিনা তার উপর ভিত্তি করে সঠিক tense বেছে নেওয়া (simple past বনাম present perfect), change-এর জন্য passive voice ব্যবহার করা ("was built", "was replaced by"), আর change-এর overall pattern summarise করে একটা নির্ভুল overview sentence লেখা।',
  },
  estMinutes: 40,
  steps: [
    {
      id: 'welcome',
      kind: 'intro',
      title: { en: 'Welcome Back to Maps', bn: 'Map-এ আবার স্বাগতম' },
      trainerMessage: {
        en: 'The most common map task is not one map but two: the same place at two different times. The skill is not describing the first map or the second map — it is describing the change between them.',
        bn: 'সবচেয়ে common map task একটা map না, দুটো: একই জায়গা দুটো ভিন্ন সময়ে। Skill হলো প্রথম map বা দ্বিতীয় map বর্ণনা করা না — তাদের মধ্যকার change বর্ণনা করা।',
      },
    },
    {
      id: 'understand-maps',
      kind: 'guided',
      title: { en: 'Understand the Two Maps', bn: 'দুটো Map বোঝা' },
      trainerMessage: {
        en: 'Before describing any change, be sure what two points in time are being compared, and what tense that requires.',
        bn: 'কোনো change বর্ণনা করার আগে, নিশ্চিত হোন কোন দুটো সময় compare করা হচ্ছে, আর সেটার জন্য কোন tense লাগবে।',
      },
      material: { type: 'chart-board', dataset: MINO_M02_ELMBRIDGE_BEFORE_AFTER, tasks: MM2_UNDERSTAND_TASKS },
    },
    {
      id: 'identify-changes',
      kind: 'guided',
      title: { en: 'Identify the Changes', bn: 'Change চিহ্নিত করুন' },
      trainerMessage: {
        en: 'Compare the two maps feature by feature: what disappeared, what appeared, and what stayed exactly the same.',
        bn: 'দুটো map feature-ভেদে compare করুন: কী উধাও হয়েছে, কী নতুন এসেছে, আর কী একদম একই রয়ে গেছে।',
      },
      material: { type: 'chart-board', dataset: MINO_M02_ELMBRIDGE_BEFORE_AFTER, tasks: MM2_CHANGE_TASKS },
      hint: {
        en: 'A map-change answer is strongest when it also names at least one feature that did NOT change — this shows close reading, not just listing differences.',
        bn: 'একটা map-change answer তখনই সবচেয়ে ভালো হয় যখন এটা অন্তত একটা feature-এর নাম বলে যেটা change হয়নি — এটা দেখায় যে আপনি careful reading করেছেন, শুধু difference তালিকা করেননি।',
      },
    },
    {
      id: 'passive-voice',
      kind: 'explain',
      title: { en: 'Passive Voice for Change', bn: 'Change-এর জন্য Passive Voice' },
      trainerMessage: {
        en: 'Map-change answers almost always use the passive voice, because nobody named on the map actually did the building — the land itself is the subject.',
        bn: 'Map-change answer প্রায় সবসময় passive voice ব্যবহার করে, কারণ map-এ নামকৃত কেউ আসলে building করেনি — জমিটাই subject।',
      },
      material: {
        type: 'text',
        paragraphs: [
          'Active (avoid): "Someone built a supermarket on the farm."',
          'Passive (correct IELTS style): "A supermarket was built on the site of the farm." / "The farm was replaced by a supermarket."',
          { en: 'Since both years (2005, 2020) are given, every change sentence uses the SIMPLE PAST ("was built"), not the present perfect ("has been built") — the present perfect is for an unspecified "up to now" period, which this task does not have.', bn: 'যেহেতু দুটো বছরই (2005, 2020) দেওয়া আছে, প্রতিটা change sentence SIMPLE PAST ব্যবহার করে ("was built"), present perfect ("has been built") না — present perfect একটা unspecified "up to now" period-এর জন্য, যা এই task-এ নেই।' },
        ],
      },
    },
    {
      id: 'passive-practice',
      kind: 'guided',
      title: { en: 'Practise the Passive', bn: 'Passive Practice করুন' },
      trainerMessage: {
        en: 'Now rewrite an active sentence into the correct passive, simple-past IELTS style.',
        bn: 'এখন একটা active sentence-কে সঠিক passive, simple-past IELTS style-এ rewrite করুন।',
      },
      material: { type: 'chart-board', dataset: MINO_M02_ELMBRIDGE_BEFORE_AFTER, tasks: MM2_PASSIVE_TASKS },
    },
    {
      id: 'overview-writing',
      kind: 'independent',
      title: { en: 'Write the Overview', bn: 'Overview লিখুন' },
      trainerMessage: {
        en: 'An overview sentence for a map-change task names the overall direction of change (e.g. "became more residential") — it never lists every individual change you just practised.',
        bn: 'একটা map-change task-এর overview sentence change-এর overall direction-এর নাম বলে (যেমন "became more residential") — এটা কখনো আপনি practice করা প্রতিটা individual change তালিকা করে না।',
      },
      material: { type: 'chart-board', dataset: MINO_M02_ELMBRIDGE_BEFORE_AFTER, tasks: MM2_WRITING_TASKS },
    },
    {
      id: 'review',
      kind: 'review',
      title: { en: 'Review', bn: 'Review' },
      trainerMessage: {
        en: 'You can now identify changes between two maps, choose the right tense, use the passive voice correctly, and write a genuine overview of change. The next Maps lesson adds a proposed future-plan map.',
        bn: 'এখন আপনি দুটো map-এর মধ্যে change চিহ্নিত করতে পারেন, সঠিক tense বেছে নিতে পারেন, সঠিকভাবে passive voice ব্যবহার করতে পারেন, আর change-এর একটা real overview লিখতে পারেন। পরের Maps lesson একটা proposed future-plan map যোগ করবে।',
      },
    },
  ],
  finalPrompt: {
    title: { en: 'Your Turn — Write the Report', bn: 'আপনার পালা — Report লিখুন' },
    instructions: {
      en: 'The maps below show the village of Elmbridge in 2005 and in 2020. Summarise the information by selecting and reporting the main changes, and make comparisons where relevant. Write at least 150 words.',
      bn: 'নিচের map-এ Elmbridge গ্রাম ২০০৫ আর ২০২০ সালে দেখানো হয়েছে। তথ্যগুলো বেছে নিয়ে আর main change report করে summarise করুন, আর যেখানে প্রয়োজন সেখানে comparison করুন। অন্তত ১৫০ শব্দ লিখুন।',
    },
    minWords: 150,
    chartId: 'mino-m02-elmbridge-before-after',
  },
};
