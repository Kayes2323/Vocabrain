import type { Lesson } from '../types';
import {
  MINO_MX01_SCHOOL_SPENDING_MIXED,
  MX_BAR_TASKS,
  MX_LINK_TASKS,
  MX_PIE_TASKS,
  MX_UNDERSTAND_TASKS,
  MX_WRITING_TASKS,
} from '../mixed-charts';

/**
 * Mixed Charts Mastery — Lesson 01: "Reading Two Charts Together". First
 * lesson of the Mixed Charts course (previously an honest "coming soon"
 * placeholder — TASK1_VISUALS['mixed-charts'] had no courseLessonId/dataset/
 * lesson file at all). Uses an original MINO-drawn bar+pie chart pair (see
 * lib/writing-studio/mixed-charts.ts for the same no-false-Cambridge-
 * attribution policy as the Maps course). Reuses the same shared Mino AI
 * chart-answer evaluator and the same ChartAnalysisBoard/chart-board
 * infrastructure as every other Writing Studio chart-type course; no new
 * evaluation engine, no lesson-specific component — only a new 'mixed'
 * ChartDataset kind rendered by WSChart (stacked sub-charts).
 */
export const mixedChartMasteryLesson: Lesson = {
  id: 'mixed-chart-mastery-01-reading-two-charts-together',
  task: 'task1',
  moduleId: 'task1-visual-mixed-charts',
  title: 'Reading Two Charts Together',
  objective: {
    en: 'Read a Task 1 "mixed chart" task (two different chart types on one topic): identify how the charts relate, describe the bar chart\'s change over time, describe the pie chart\'s proportions without using change language, connect both charts in one sentence, and write an overview that draws on both.',
    bn: 'একটা Task 1 "mixed chart" task পড়া (একই topic-এ দুটো আলাদা chart type): chart দুটো কীভাবে সম্পর্কিত তা চিহ্নিত করা, bar chart-এর time-এর সাথে change বর্ণনা করা, change language ছাড়া pie chart-এর proportion বর্ণনা করা, দুটো chart-কে একটা বাক্যে যুক্ত করা, আর দুটো chart থেকেই তথ্য নিয়ে একটা overview লেখা।',
  },
  estMinutes: 40,
  steps: [
    {
      id: 'welcome',
      kind: 'intro',
      title: { en: 'Welcome to Mixed Charts', bn: 'Mixed Charts-এ স্বাগতম' },
      trainerMessage: {
        en: 'A mixed chart task gives you two different chart types describing the same topic — usually sharing one data point. The key skill is treating them as one connected report, not two separate descriptions.',
        bn: 'একটা mixed chart task আপনাকে একই topic বর্ণনা করার জন্য দুটো আলাদা chart type দেয় — সাধারণত একটা data point share করে। মূল skill হলো এদুটোকে একটা connected report হিসেবে treat করা, দুটো আলাদা description হিসেবে না।',
      },
    },
    {
      id: 'understand-charts',
      kind: 'guided',
      title: { en: 'Understand the Two Charts', bn: 'দুটো Chart বোঝা' },
      trainerMessage: {
        en: 'Look at both charts above. Before describing anything, be sure what each chart shows and how they relate.',
        bn: 'উপরের দুটো chart-ই দেখুন। কিছু বর্ণনা করার আগে, নিশ্চিত হোন প্রতিটা chart কী দেখাচ্ছে আর এরা কীভাবে সম্পর্কিত।',
      },
      material: { type: 'chart-board', dataset: MINO_MX01_SCHOOL_SPENDING_MIXED, tasks: MX_UNDERSTAND_TASKS },
    },
    {
      id: 'bar-practice',
      kind: 'guided',
      title: { en: 'Describe the Bar Chart', bn: 'Bar Chart বর্ণনা করুন' },
      trainerMessage: {
        en: 'The bar chart compares two years, so it is the chart where you use change language — rose, doubled, fell.',
        bn: 'Bar chart-টা দুটো বছর compare করে, তাই এটাই সেই chart যেখানে আপনি change language ব্যবহার করবেন — rose, doubled, fell।',
      },
      material: { type: 'chart-board', dataset: MINO_MX01_SCHOOL_SPENDING_MIXED, tasks: MX_BAR_TASKS },
    },
    {
      id: 'pie-no-change-language',
      kind: 'explain',
      title: { en: 'The Pie Chart Trap', bn: 'Pie Chart Trap' },
      trainerMessage: {
        en: 'The single most common mixed-chart mistake: using change language ("increased", "rose") for a pie chart that is only one point in time.',
        bn: 'Mixed-chart-এর সবচেয়ে common ভুল: একটা pie chart-এর জন্য change language ("increased", "rose") ব্যবহার করা যেটা মাত্র এক সময়ের তথ্য।',
      },
      material: {
        type: 'text',
        paragraphs: [
          'A pie chart with only one year has no "before" to compare against.',
          { en: '"Sports accounted for 50% of spending" is correct. "Sports increased to 50%" is wrong — there is no earlier percentage in the pie chart itself to increase from.', bn: '"Sports accounted for 50% of spending" সঠিক। "Sports increased to 50%" ভুল — pie chart-এ নিজে বাড়ার মতো কোনো আগের percentage নেই।' },
        ],
      },
    },
    {
      id: 'pie-practice',
      kind: 'guided',
      title: { en: 'Describe the Pie Chart', bn: 'Pie Chart বর্ণনা করুন' },
      trainerMessage: {
        en: 'Now describe the pie chart using proportion language only — "accounted for", "made up", "the largest share".',
        bn: 'এখন শুধু proportion language ব্যবহার করে pie chart বর্ণনা করুন — "accounted for", "made up", "the largest share"।',
      },
      material: { type: 'chart-board', dataset: MINO_MX01_SCHOOL_SPENDING_MIXED, tasks: MX_PIE_TASKS },
      hint: {
        en: 'If you catch yourself writing "increased" or "rose" about the pie chart, stop — that word belongs to the bar chart.',
        bn: 'Pie chart নিয়ে লেখার সময় যদি "increased" বা "rose" লিখে ফেলেন, থামুন — ওই শব্দটা bar chart-এর জন্য।',
      },
    },
    {
      id: 'link-practice',
      kind: 'guided',
      title: { en: 'Connect the Two Charts', bn: 'দুটো Chart যুক্ত করুন' },
      trainerMessage: {
        en: 'A strong mixed-chart answer links a fact from one chart to a fact from the other, in the same sentence.',
        bn: 'একটা ভালো mixed-chart answer একটা chart-এর fact-কে আরেকটা chart-এর fact-এর সাথে একই বাক্যে যুক্ত করে।',
      },
      material: { type: 'chart-board', dataset: MINO_MX01_SCHOOL_SPENDING_MIXED, tasks: MX_LINK_TASKS },
    },
    {
      id: 'overview-writing',
      kind: 'independent',
      title: { en: 'Write the Overview', bn: 'Overview লিখুন' },
      trainerMessage: {
        en: 'An overview sentence summarises the main trend across both charts — it never lists every detail you just practised.',
        bn: 'একটা overview sentence দুটো chart জুড়ে main trend summarise করে — এটা কখনো আপনি practice করা প্রতিটা detail তালিকা করে না।',
      },
      material: { type: 'chart-board', dataset: MINO_MX01_SCHOOL_SPENDING_MIXED, tasks: MX_WRITING_TASKS },
    },
    {
      id: 'review',
      kind: 'review',
      title: { en: 'Review', bn: 'Review' },
      trainerMessage: {
        en: 'You can now read a mixed-chart task, describe a bar chart\'s change, describe a pie chart\'s proportions without false change language, connect the two charts, and write a genuine combined overview.',
        bn: 'এখন আপনি একটা mixed-chart task পড়তে পারেন, bar chart-এর change বর্ণনা করতে পারেন, ভুল change language ছাড়া pie chart-এর proportion বর্ণনা করতে পারেন, দুটো chart যুক্ত করতে পারেন, আর একটা real combined overview লিখতে পারেন।',
      },
    },
  ],
  finalPrompt: {
    title: { en: 'Your Turn — Write the Report', bn: 'আপনার পালা — Report লিখুন' },
    instructions: {
      en: 'The charts below show spending on extracurricular activities at a UK school in 2010 and 2020, and the breakdown of 2020 spending by activity. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      bn: 'নিচের chart-গুলোতে ২০১০ আর ২০২০ সালে একটা UK school-এর extracurricular activity-তে খরচ, আর activity অনুযায়ী ২০২০ সালের খরচের breakdown দেখানো হয়েছে। তথ্যগুলো বেছে নিয়ে আর main feature report করে summarise করুন, আর যেখানে প্রয়োজন সেখানে comparison করুন। অন্তত ১৫০ শব্দ লিখুন।',
    },
    minWords: 150,
    chartId: 'mino-mx01-school-spending-mixed',
  },
};
