import type { Lesson } from '../types';
import {
  MINO_MX03_LIBRARY_VISITS_MIXED,
  MX3_CHALLENGE_TASKS,
  MX3_WRITING_TASKS,
} from '../mixed-charts';

/**
 * Mixed Charts Mastery — Lesson 03 (capstone): "Mixed Charts Mastery
 * Challenge". No new teaching — combines Lesson 01's bar+pie connection
 * skill and Lesson 02's multi-point trend/turning-point skill on an unseen
 * chart pair, deliberately including a category whose share FALLS (not
 * just one that rises), to test against learners who assume every share
 * in a Mixed Charts task always increases.
 */
export const mixedChartMasteryLesson3: Lesson = {
  id: 'mixed-chart-mastery-03-challenge',
  task: 'task1',
  moduleId: 'task1-visual-mixed-charts',
  title: 'Mixed Charts Mastery Challenge',
  objective: {
    en: 'Apply every Mixed Charts skill — connecting a bar/line chart to a pie chart, describing both rising and falling trends, and never using change language for a single pie chart — on an unseen chart pair, and write a full combined overview.',
    bn: 'একটা নতুন chart pair-এ Mixed Charts-এর সব skill apply করা — bar/line chart-কে pie chart-এর সাথে যুক্ত করা, rising আর falling দুটো trend-ই বর্ণনা করা, আর একটা pie chart-এ কখনো change language ব্যবহার না করা — আর একটা পূর্ণ combined overview লেখা।',
  },
  estMinutes: 35,
  steps: [
    {
      id: 'welcome',
      kind: 'intro',
      title: { en: 'The Mixed Charts Challenge', bn: 'Mixed Charts Challenge' },
      trainerMessage: {
        en: 'This is a new, unseen chart pair — no new teaching this time. Use everything from the first two Mixed Charts lessons: connect the charts, and never use change language for the pie chart.',
        bn: 'এটা একটা নতুন, আগে না-দেখা chart pair — এবার নতুন কোনো শেখানো নেই। প্রথম দুটো Mixed Charts lesson থেকে সবকিছু ব্যবহার করুন: chart দুটো যুক্ত করুন, আর pie chart-এর জন্য কখনো change language ব্যবহার করবেন না।',
      },
    },
    {
      id: 'challenge-practice',
      kind: 'guided',
      title: { en: 'Apply What You Know', bn: 'যা জানেন তা Apply করুন' },
      trainerMessage: {
        en: 'This chart pair has something new: one age group\'s share FALLS over time, not just rises. Describe both directions accurately.',
        bn: 'এই chart pair-এ একটা নতুন জিনিস আছে: একটা age group-এর share সময়ের সাথে কমে যাচ্ছে, শুধু বাড়ছে না। দুটো direction-ই সঠিকভাবে বর্ণনা করুন।',
      },
      material: { type: 'chart-board', dataset: MINO_MX03_LIBRARY_VISITS_MIXED, tasks: MX3_CHALLENGE_TASKS },
    },
    {
      id: 'overview-writing',
      kind: 'independent',
      title: { en: 'Write the Overview', bn: 'Overview লিখুন' },
      trainerMessage: {
        en: 'Write an overview that captures both the rising and the falling trend, plus the 2020 breakdown — without listing every number.',
        bn: 'এমন একটা overview লিখুন যেটা rising আর falling দুটো trend-ই ধরে, সাথে ২০২০ breakdown-ও — প্রতিটা সংখ্যা তালিকা না করে।',
      },
      material: { type: 'chart-board', dataset: MINO_MX03_LIBRARY_VISITS_MIXED, tasks: MX3_WRITING_TASKS },
    },
    {
      id: 'review',
      kind: 'review',
      title: { en: 'Review', bn: 'Review' },
      trainerMessage: {
        en: 'You have completed Mixed Charts Mastery: connecting two different chart types, describing multi-point trends in both directions, and never misapplying change language to a single pie chart. Next: Process Diagrams.',
        bn: 'আপনি Mixed Charts Mastery শেষ করেছেন: দুটো আলাদা chart type যুক্ত করা, দুই দিকেই multi-point trend বর্ণনা করা, আর কখনো একটা pie chart-এ ভুলভাবে change language apply না করা। পরেরটা: Process Diagrams।',
      },
    },
  ],
  finalPrompt: {
    title: { en: 'Your Turn — Write the Report', bn: 'আপনার পালা — Report লিখুন' },
    instructions: {
      en: 'The charts below show the share of public library visits by age group in 2000, 2010 and 2020, and the breakdown of 2020 visits by age group. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      bn: 'নিচের chart-গুলোতে ২০০০, ২০১০ আর ২০২০ সালে age group অনুযায়ী public library visit-এর share, আর age group অনুযায়ী ২০২০ সালের visit-এর breakdown দেখানো হয়েছে। তথ্যগুলো বেছে নিয়ে আর main feature report করে summarise করুন, আর যেখানে প্রয়োজন সেখানে comparison করুন। অন্তত ১৫০ শব্দ লিখুন।',
    },
    minWords: 150,
    chartId: 'mino-mx03-library-visits-mixed',
  },
};
