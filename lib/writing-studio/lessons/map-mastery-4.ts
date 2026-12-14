import type { Lesson } from '../types';
import {
  MINO_M04_ELMSWORTH_CAPSTONE,
  MM4_CHALLENGE_TASKS,
  MM4_WRITING_TASKS,
} from '../maps';

/**
 * Maps Mastery — Lesson 04 (capstone): "Maps Mastery Challenge". Final
 * lesson of the Maps course. No new teaching — a single unseen map
 * combining every skill taught in Lessons 01-03: compass + preposition
 * location (01), identifying what changes vs what stays the same (02),
 * and the future passive for an unrealised proposal (03). The mastery
 * check is deliberately a proposal, not a completed change, so a learner
 * who has overgeneralised Lesson 02's simple-past rule to every
 * before/after map is caught rather than passed. Original MINO-drawn map
 * (see lib/writing-studio/maps.ts for why this is not attributed to a
 * specific Cambridge test).
 */
export const mapMasteryLesson4: Lesson = {
  id: 'map-mastery-04-challenge',
  task: 'task1',
  moduleId: 'task1-visual-maps',
  title: 'Maps Mastery Challenge',
  objective: {
    en: 'Combine every Maps skill in one unseen task: describe a site\'s location with a compass direction and the correct preposition, identify what a proposal will change and what it leaves the same, use the future passive correctly (not the simple past), and write a full 150+ word report doing all of this together.',
    bn: 'একটা unseen task-এ Maps-এর প্রতিটা skill একসাথে ব্যবহার করা: compass direction আর সঠিক preposition দিয়ে একটা site-এর location বর্ণনা করা, একটা proposal কী change করবে আর কী একই রাখবে চিহ্নিত করা, সঠিকভাবে future passive ব্যবহার করা (simple past না), আর এই সবকিছু একসাথে করে একটা সম্পূর্ণ 150+ শব্দের report লেখা।',
  },
  estMinutes: 35,
  steps: [
    {
      id: 'welcome',
      kind: 'intro',
      title: { en: 'The Maps Mastery Challenge', bn: 'Maps Mastery Challenge' },
      trainerMessage: {
        en: 'This is an unseen map — no new teaching. It combines everything from the first three Maps lessons: reading location, identifying change, and choosing the correct tense. Pay close attention to whether this one is a completed fact or still only a proposal.',
        bn: 'এটা একটা unseen map — কোনো নতুন teaching নাই। এটা প্রথম তিনটা Maps lesson-এর সবকিছু একসাথে নিয়ে আসে: location পড়া, change চিহ্নিত করা, আর সঠিক tense বেছে নেওয়া। ভালোভাবে খেয়াল করুন এটা একটা সম্পন্ন fact না কি এখনো শুধু একটা proposal।',
      },
    },
    {
      id: 'challenge',
      kind: 'independent',
      title: { en: 'The Combined Challenge', bn: 'Combined Challenge' },
      trainerMessage: {
        en: 'Answer each question yourself, drawing on everything you have learned in this course so far.',
        bn: 'নিজে প্রতিটা প্রশ্নের উত্তর দিন, এই course-এ এখন পর্যন্ত আপনি যা শিখেছেন তার সবকিছু ব্যবহার করে।',
      },
      material: { type: 'chart-board', dataset: MINO_M04_ELMSWORTH_CAPSTONE, tasks: MM4_CHALLENGE_TASKS },
      hint: {
        en: 'Check the tense question first — if you get that wrong, every change sentence after it will also be wrong.',
        bn: 'প্রথমে tense প্রশ্নটা চেক করুন — এটা ভুল হলে, এর পরের প্রতিটা change sentence-ও ভুল হবে।',
      },
    },
    {
      id: 'overview-writing',
      kind: 'independent',
      title: { en: 'Write the Combined Overview', bn: 'Combined Overview লিখুন' },
      trainerMessage: {
        en: 'A strong overview here mentions both location and the plan\'s overall purpose — in one or two sentences, never a full list of every detail.',
        bn: 'এখানে একটা ভালো overview location আর plan-এর overall purpose দুটোই উল্লেখ করে — এক বা দুই বাক্যে, প্রতিটা detail-এর একটা পূর্ণ তালিকা কখনো না।',
      },
      material: { type: 'chart-board', dataset: MINO_M04_ELMSWORTH_CAPSTONE, tasks: MM4_WRITING_TASKS },
    },
    {
      id: 'review',
      kind: 'review',
      title: { en: 'Maps Course Complete', bn: 'Maps Course সম্পূর্ণ' },
      trainerMessage: {
        en: 'You have completed the Maps course: reading a single map, describing change between two completed maps, describing a future proposal, and combining all of it in one unseen challenge. Write your full report below to finish.',
        bn: 'আপনি Maps course সম্পূর্ণ করেছেন: একটা single map পড়া, দুটো সম্পন্ন map-এর মধ্যে change বর্ণনা করা, একটা future proposal বর্ণনা করা, আর এই সবকিছু একটা unseen challenge-এ একসাথে করা। শেষ করতে নিচে আপনার সম্পূর্ণ report লিখুন।',
      },
    },
  ],
  finalPrompt: {
    title: { en: 'Your Turn — Write the Full Report', bn: 'আপনার পালা — সম্পূর্ণ Report লিখুন' },
    instructions: {
      en: 'The maps below show Elmsworth town centre now, and a proposed redevelopment. Summarise the information by selecting and reporting the main proposed changes, and make comparisons where relevant. Write at least 150 words.',
      bn: 'নিচের map-এ Elmsworth town centre বর্তমানে আর এর জন্য একটা proposed redevelopment দেখানো হয়েছে। তথ্যগুলো বেছে নিয়ে আর main proposed change report করে summarise করুন, আর যেখানে প্রয়োজন সেখানে comparison করুন। অন্তত ১৫০ শব্দ লিখুন।',
    },
    minWords: 150,
    chartId: 'mino-m04-elmsworth-capstone',
  },
};
