import type { Lesson } from '../types';
import {
  MINO_MX02_INTERNET_USE_MIXED,
  MX2_LINE_TASKS,
  MX2_LINK_TASKS,
  MX2_PIE_TASKS,
  MX2_UNDERSTAND_TASKS,
  MX2_WRITING_TASKS,
} from '../mixed-charts';

/**
 * Mixed Charts Mastery — Lesson 02: "Line Graph + Pie Chart". Second lesson
 * of the Mixed Charts course. New skill beyond Lesson 01: a line graph has
 * several data points, so a strong description identifies not just the
 * overall direction but a turning point where the RATE of change itself
 * changed — something a simple two-year bar chart cannot test. The
 * Lesson 01 "no change language for a pie chart" rule is applied again
 * here, not retaught from scratch.
 */
export const mixedChartMasteryLesson2: Lesson = {
  id: 'mixed-chart-mastery-02-line-graph-and-pie-chart',
  task: 'task1',
  moduleId: 'task1-visual-mixed-charts',
  title: 'Line Graph + Pie Chart',
  objective: {
    en: 'Read a mixed chart combining a line graph and a pie chart: describe a multi-point trend including where the rate of change itself changed, apply the no-change-language rule to a new pie chart, connect both charts in one sentence, and write a combined overview.',
    bn: 'একটা line graph আর একটা pie chart নিয়ে mixed chart পড়া: একটা multi-point trend বর্ণনা করা যার মধ্যে change-এর rate নিজেই কোথায় বদলেছে সেটাও থাকে, নতুন একটা pie chart-এ no-change-language rule apply করা, দুটো chart-কে একটা বাক্যে যুক্ত করা, আর একটা combined overview লেখা।',
  },
  estMinutes: 40,
  steps: [
    {
      id: 'welcome',
      kind: 'intro',
      title: { en: 'A New Combination', bn: 'একটা নতুন Combination' },
      trainerMessage: {
        en: 'This time the two charts are a line graph and a pie chart. The line graph has five data points, not two — so you can describe how the SPEED of change itself changed over time.',
        bn: 'এবার দুটো chart হলো একটা line graph আর একটা pie chart। Line graph-এ দুটো না, পাঁচটা data point আছে — তাই আপনি বর্ণনা করতে পারবেন change-এর গতি নিজেই সময়ের সাথে কীভাবে বদলেছে।',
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
      material: { type: 'chart-board', dataset: MINO_MX02_INTERNET_USE_MIXED, tasks: MX2_UNDERSTAND_TASKS },
    },
    {
      id: 'line-practice',
      kind: 'guided',
      title: { en: 'Describe the Line Graph', bn: 'Line Graph বর্ণনা করুন' },
      trainerMessage: {
        en: 'With five data points, look for more than just the start and end — did the trend speed up or slow down anywhere?',
        bn: 'পাঁচটা data point থাকায়, শুধু শুরু আর শেষ না, এটাও দেখুন — trend-টা কোথাও দ্রুত বা ধীর হয়েছে কিনা।',
      },
      material: { type: 'chart-board', dataset: MINO_MX02_INTERNET_USE_MIXED, tasks: MX2_LINE_TASKS },
      hint: {
        en: 'Compare the size of the jump between each pair of neighbouring years — the biggest jump is the fastest period of growth.',
        bn: 'প্রতিটা পাশাপাশি বছরের মধ্যে jump-এর আকার compare করুন — সবচেয়ে বড় jump-টাই সবচেয়ে দ্রুত growth-এর সময়।',
      },
    },
    {
      id: 'pie-practice',
      kind: 'guided',
      title: { en: 'Describe the Pie Chart', bn: 'Pie Chart বর্ণনা করুন' },
      trainerMessage: {
        en: 'This pie chart has only one year too, just like Mixed Charts Lesson 1. The same rule applies: no change language.',
        bn: 'এই pie chart-এও মাত্র এক বছরের তথ্য, Mixed Charts Lesson 1-এর মতোই। একই rule এখানেও প্রযোজ্য: no change language।',
      },
      material: { type: 'chart-board', dataset: MINO_MX02_INTERNET_USE_MIXED, tasks: MX2_PIE_TASKS },
    },
    {
      id: 'link-practice',
      kind: 'guided',
      title: { en: 'Connect the Two Charts', bn: 'দুটো Chart যুক্ত করুন' },
      trainerMessage: {
        en: 'Link the line graph\'s final figure with the pie chart\'s breakdown of that same figure, in one sentence.',
        bn: 'Line graph-এর শেষ figure-টাকে pie chart-এর একই figure-এর breakdown-এর সাথে, একটা বাক্যে যুক্ত করুন।',
      },
      material: { type: 'chart-board', dataset: MINO_MX02_INTERNET_USE_MIXED, tasks: MX2_LINK_TASKS },
    },
    {
      id: 'overview-writing',
      kind: 'independent',
      title: { en: 'Write the Overview', bn: 'Overview লিখুন' },
      trainerMessage: {
        en: 'An overview sentence summarises the main trend across both charts — it never lists every detail you just practised.',
        bn: 'একটা overview sentence দুটো chart জুড়ে main trend summarise করে — এটা কখনো আপনি practice করা প্রতিটা detail তালিকা করে না।',
      },
      material: { type: 'chart-board', dataset: MINO_MX02_INTERNET_USE_MIXED, tasks: MX2_WRITING_TASKS },
    },
    {
      id: 'review',
      kind: 'review',
      title: { en: 'Review', bn: 'Review' },
      trainerMessage: {
        en: 'You can now describe a multi-point line-graph trend including a turning point, apply the no-change-language rule to any pie chart, and connect a line graph and a pie chart in one overview. The final Mixed Charts lesson combines everything you\'ve learned on an unseen chart pair.',
        bn: 'এখন আপনি একটা multi-point line-graph trend turning point সহ বর্ণনা করতে পারেন, যেকোনো pie chart-এ no-change-language rule apply করতে পারেন, আর একটা line graph আর pie chart একটা overview-তে যুক্ত করতে পারেন। শেষ Mixed Charts lesson আপনার শেখা সবকিছু একটা নতুন chart pair-এ combine করে।',
      },
    },
  ],
  finalPrompt: {
    title: { en: 'Your Turn — Write the Report', bn: 'আপনার পালা — Report লিখুন' },
    instructions: {
      en: 'The charts below show the percentage of adults using the internet daily between 2000 and 2020, and the breakdown of internet access by device in 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      bn: 'নিচের chart-গুলোতে ২০০০ থেকে ২০২০ সাল পর্যন্ত প্রতিদিন internet ব্যবহারকারী প্রাপ্তবয়স্কদের percentage, আর ২০২০ সালে device অনুযায়ী internet access-এর breakdown দেখানো হয়েছে। তথ্যগুলো বেছে নিয়ে আর main feature report করে summarise করুন, আর যেখানে প্রয়োজন সেখানে comparison করুন। অন্তত ১৫০ শব্দ লিখুন।',
    },
    minWords: 150,
    chartId: 'mino-mx02-internet-use-mixed',
  },
};
