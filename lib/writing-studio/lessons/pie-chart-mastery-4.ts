import type { Lesson } from '../types';
import {
  CAMBRIDGE_11_T1_WATER_USE_REGIONS,
  WU_DOMINANT_PATTERN_TASKS,
  WU_GUIDED_PRACTICE,
  WU_INTRO_TASKS,
  WU_OUTLIER_TASKS,
  WU_READ_CHART_TASKS,
  WU_WRITING_TASKS,
} from '../pie-charts';

/**
 * Pie Chart Mastery — Lesson 04: "Water Use Across Six Regions".
 * Cambridge IELTS 11 Academic, Test 1, Writing Task 1 (printed page 30).
 * Six pie charts, three categories, six world regions, one point in time
 * — unlike every earlier Pie Chart Mastery lesson, there is no year-over-
 * year comparison at all; the skill is purely grouping six regions by
 * their dominant water-use category and comparing outliers. Reuses the
 * same Mino AI chart-answer evaluator; no new evaluation engine.
 */
export const pieChartMasteryLesson4: Lesson = {
  id: 'pie-chart-water-use-cambridge-11-t1',
  task: 'task1',
  moduleId: 'task1-visual-pie-charts',
  title: 'Water Use Across Six Regions',
  objective: {
    en: 'Read six related pie charts, each its own 100% whole: group regions by their dominant water-use category, compare the most significant outliers, and write a complete, accurate Task 1 report from a real Cambridge IELTS chart.',
    bn: 'ছয়টা সম্পর্কিত pie chart পড়া, প্রতিটা নিজের মধ্যে একটা সম্পূর্ণ ১০০%: region-গুলো তাদের dominant water-use category অনুযায়ী group করা, সবচেয়ে গুরুত্বপূর্ণ outlier compare করা, আর একটা real Cambridge IELTS chart থেকে একটা সম্পূর্ণ, নির্ভুল Task 1 report লেখা।',
  },
  estMinutes: 50,
  steps: [
    // ---------------------------------------------------------------- 1. welcome
    {
      id: 'welcome',
      kind: 'intro',
      title: { en: 'Six Regions, Three Purposes', bn: 'ছয়টা Region, তিনটা Purpose' },
      trainerMessage: {
        en: "Welcome back to Pie Chart Mastery! Today's chart has six regions instead of two or four, but each pie still has only three categories: industrial, agricultural and domestic water use. There's no year-to-year comparison this time — it's all one point in time. The real skill is grouping six regions by which purpose dominates their own water use, then comparing the most significant differences. Let's start with exactly what these charts show.",
        bn: 'Pie Chart Mastery-তে আবার স্বাগতম! আজকের chart-এ দুই বা চারটার বদলে ছয়টা region আছে, কিন্তু প্রতিটা pie-তে এখনও শুধু তিনটা category: industrial, agricultural আর domestic water use। এবার কোনো year-to-year comparison নেই — সবকিছু একটা সময়ের। আসল skill হলো ছয়টা region-কে group করা, কোন purpose তাদের নিজের water use-এ dominant তা দিয়ে, তারপর সবচেয়ে গুরুত্বপূর্ণ পার্থক্য compare করা। চলুন শুরু করি, এই chart-গুলো আসলে কী দেখাচ্ছে তা দিয়ে।',
      },
    },

    // ---------------------------------------------------------------- 2. understand the task
    {
      id: 'understand-task',
      kind: 'guided',
      title: { en: 'What Do These Charts Show?', bn: 'এই Chart-গুলো কী দেখাচ্ছে?' },
      trainerMessage: {
        en: 'Each region\'s percentages describe how THAT region\'s own water is split across three purposes. "88% agricultural use in Central Asia" is accurate; "Central Asia used 88% of the world\'s agricultural water" is not — the chart never compares regions\' shares of a world total.',
        bn: 'প্রতিটা region-এর percentage বর্ণনা করে সেই region-এর নিজের water কীভাবে তিনটা purpose-এ ভাগ হয়েছে। "88% agricultural use in Central Asia" সঠিক; "Central Asia used 88% of the world\'s agricultural water" সঠিক না — chart কখনো region-গুলোর world total-এর share তুলনা করে না।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_11_T1_WATER_USE_REGIONS, tasks: WU_INTRO_TASKS },
    },

    // ---------------------------------------------------------------- 3. read the six pie charts
    {
      id: 'read-charts',
      kind: 'guided',
      title: { en: 'Read the Six Pie Charts', bn: 'ছয়টা Pie Chart পড়ুন' },
      trainerMessage: {
        en: 'Find the highest proportion for each purpose, and find which regions share the same dominant category.',
        bn: 'প্রতিটা purpose-এর জন্য সবচেয়ে বেশি proportion খুঁজুন, আর কোন region-গুলোর same dominant category আছে তা খুঁজুন।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_11_T1_WATER_USE_REGIONS, tasks: WU_READ_CHART_TASKS },
    },

    // ---------------------------------------------------------------- 4. find the dominant patterns
    {
      id: 'dominant-patterns',
      kind: 'guided',
      title: { en: 'Group Regions by Dominant Purpose', bn: 'Dominant Purpose অনুযায়ী Region Group করুন' },
      trainerMessage: {
        en: 'Agriculture-dominant: South America (71%), Africa (84%), Central Asia (88%), South East Asia (81%). Industry-dominant: North America (48%), Europe (53%). This grouping is far more useful than six separate descriptions.',
        bn: 'Agriculture-dominant: South America (71%), Africa (84%), Central Asia (88%), South East Asia (81%)। Industry-dominant: North America (48%), Europe (53%)। এই grouping ছয়টা আলাদা description-এর চেয়ে অনেক বেশি কাজের।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_11_T1_WATER_USE_REGIONS, tasks: WU_DOMINANT_PATTERN_TASKS },
    },

    // ---------------------------------------------------------------- 5. extremes and outliers
    {
      id: 'outliers',
      kind: 'guided',
      title: { en: 'Find the Outliers', bn: 'Outlier খুঁজুন' },
      trainerMessage: {
        en: 'Central Asia is the lowest for industrial use (5%) — the exact opposite extreme from being highest in agriculture. South America stands out with the highest domestic share (19%) despite being agriculture-dominant overall.',
        bn: 'Central Asia industrial use-এ সবচেয়ে কম (5%) — agriculture-এ সবচেয়ে বেশি হওয়ার ঠিক বিপরীত extreme। South America সবচেয়ে বেশি domestic share (19%) দিয়ে আলাদা, যদিও এটা overall agriculture-dominant।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_11_T1_WATER_USE_REGIONS, tasks: WU_OUTLIER_TASKS },
      hint: {
        en: 'Don\'t confuse "the highest value across all six regions" with "the largest category within one region\'s own chart" — they answer different questions.',
        bn: '"সব ছয়টা region-এ সবচেয়ে বেশি value" আর "একটা region-এর নিজের chart-এ সবচেয়ে বড় category" গুলিয়ে ফেলবেন না — এগুলো আলাদা প্রশ্নের উত্তর দেয়।',
      },
    },

    // ---------------------------------------------------------------- 6. comparison language
    {
      id: 'comparison-language',
      kind: 'explain',
      title: { en: 'Comparison Language', bn: 'Comparison Language' },
      trainerMessage: {
        en: 'Useful structures: accounted for, represented, constituted, was the largest proportion, was considerably higher than, compared with, whereas, in contrast, respectively, nearly three times as high as.',
        bn: 'কাজের structure: accounted for, represented, constituted, was the largest proportion, was considerably higher than, compared with, whereas, in contrast, respectively, nearly three times as high as।',
      },
      material: {
        type: 'text',
        paragraphs: [
          'Industrial use accounted for 53% of water consumption in Europe, compared with 48% in North America.',
          'By contrast, agricultural use represented 88% in Central Asia, the highest figure among the six regions.',
          'Domestic use was highest in South America, at 19%.',
          { en: 'Comparison language must always reflect the actual figures — never adjust the wording to sound more dramatic than the data supports.', bn: 'Comparison language সবসময় actual figure-কে reflect করতে হবে — data যা support করে তার চেয়ে বেশি dramatic শোনানোর জন্য wording বদলাবেন না।' },
        ],
      },
    },

    // ---------------------------------------------------------------- 7-8. writing practice
    {
      id: 'write-introduction',
      kind: 'guided',
      title: { en: 'Write the Introduction', bn: 'Introduction লিখুন' },
      trainerMessage: {
        en: 'Name all three purposes and mention six regions. Do not list every number, and never imply the charts show a world-total share.',
        bn: 'তিনটা purpose-এর নাম বলুন আর ছয়টা region উল্লেখ করুন। প্রতিটা number তালিকা করবেন না, আর কখনো বোঝাবেন না chart world-total share দেখাচ্ছে।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_11_T1_WATER_USE_REGIONS, tasks: [WU_WRITING_TASKS[0]] },
    },
    {
      id: 'write-overview',
      kind: 'guided',
      title: { en: 'Write the Overview', bn: 'Overview লিখুন' },
      trainerMessage: {
        en: 'Cover the agriculture-dominant regions, the industry-dominant regions, and the general domestic-use pattern — in two or three sentences, in English.',
        bn: 'Agriculture-dominant region, industry-dominant region, আর general domestic-use pattern কভার করুন — দুই-তিন বাক্যে, English-এ।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_11_T1_WATER_USE_REGIONS, tasks: [WU_WRITING_TASKS[1]] },
    },

    // ---------------------------------------------------------------- 9. body paragraph organisation
    {
      id: 'paragraph-organisation',
      kind: 'guided',
      title: { en: 'Organise by Dominant Purpose', bn: 'Dominant Purpose অনুযায়ী সাজান' },
      trainerMessage: {
        en: 'A useful structure: Body Paragraph 1 covers the two industry-dominant regions (Europe, North America); Body Paragraph 2 covers the four agriculture-dominant regions (South America, Africa, Central Asia, South East Asia). This is one effective strategy, not the only acceptable one — prioritise meaningful comparisons over mechanically describing every slice.',
        bn: 'একটা কাজের structure: Body Paragraph 1-এ দুটো industry-dominant region (Europe, North America); Body Paragraph 2-এ চারটা agriculture-dominant region (South America, Africa, Central Asia, South East Asia)। এটা একটা কাজের strategy, একমাত্র গ্রহণযোগ্য উপায় না — প্রতিটা slice যন্ত্রবৎ বর্ণনা করার চেয়ে meaningful comparison-কে প্রাধান্য দিন।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_11_T1_WATER_USE_REGIONS, tasks: [WU_WRITING_TASKS[2]] },
    },
    {
      id: 'write-body2',
      kind: 'guided',
      title: { en: 'Body Paragraph 2 — Agriculture-Dominant Regions', bn: 'Body Paragraph 2 — Agriculture-Dominant Region' },
      trainerMessage: {
        en: 'Report the four agricultural shares together, then highlight the two real outliers: Central Asia\'s very low industrial share, and South America\'s unusually high domestic share.',
        bn: 'চারটা agricultural share একসাথে report করুন, তারপর দুটো আসল outlier তুলে ধরুন: Central Asia-র খুব কম industrial share, আর South America-র অস্বাভাবিক বেশি domestic share।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_11_T1_WATER_USE_REGIONS, tasks: [WU_WRITING_TASKS[3]] },
    },

    // ---------------------------------------------------------------- 10. model answer
    {
      id: 'model-answer',
      kind: 'review',
      title: { en: 'Mino Model Answer — Original Instructional Example', bn: 'Mino Model Answer — মূল Instructional উদাহরণ' },
      trainerMessage: {
        en: 'Compare this complete response with the six charts above. This is a Mino-authored teaching answer, not an official Cambridge response, and it does not guarantee any particular IELTS band — use it to see how grouping by dominant purpose works, never to copy word for word.',
        bn: 'উপরের ছয়টা chart-এর সাথে এই সম্পূর্ণ response-টা মিলিয়ে দেখুন। এটা Mino-র তৈরি একটা teaching answer, কোনো official Cambridge response না, আর এটা কোনো নির্দিষ্ট IELTS band guarantee করে না — এটা দিয়ে দেখুন dominant purpose অনুযায়ী grouping কীভাবে কাজ করে, হুবহু copy করার জন্য না।',
      },
      material: {
        type: 'text',
        paragraphs: [
          'The six pie charts illustrate the proportions of water used for industrial, agricultural and domestic purposes in six different regions of the world.',
          'Overall, agriculture was the main purpose of water use in four regions, whereas industrial consumption dominated in Europe and North America. Central Asia recorded the highest proportion of agricultural use, while Europe had the largest industrial share. Domestic use generally accounted for the smallest proportion.',
          'Looking first at the two regions where industry was the leading category, Europe allocated 53% of its water to industrial activities, compared with 48% in North America. Agricultural use represented 32% and 39% in these regions respectively, while domestic consumption accounted for relatively small shares of 15% and 13%.',
          'In the remaining four regions, agriculture was by far the largest category. The proportion reached 88% in Central Asia and 84% in Africa, compared with 81% in South East Asia and 71% in South America. Industrial use was particularly low in Central Asia, at just 5%, while South America had the highest domestic share among all six regions, at 19%. The corresponding figures for domestic use in Africa and South East Asia were 9% and 7% respectively.',
          { en: 'Word count: 194 words. Notice the grouping: Body Paragraph 1 covers the two industry-dominant regions, Body Paragraph 2 covers the four agriculture-dominant regions — rather than six disconnected chart descriptions.', bn: 'Word count: ১৯৪ শব্দ। Grouping লক্ষ্য করুন: Body Paragraph 1 দুটো industry-dominant region কভার করে, Body Paragraph 2 চারটা agriculture-dominant region কভার করে — ছয়টা আলাদা chart description-এর বদলে।' },
        ],
      },
    },

    // ---------------------------------------------------------------- 11. guided practice (14 questions)
    {
      id: 'guided-practice',
      kind: 'guided',
      title: { en: 'Guided Practice — 14 Questions', bn: 'Guided Practice — ১৪টা প্রশ্ন' },
      trainerMessage: {
        en: 'Answer in Bangla or English — these cover identifying dominant categories, finding extremes, comparing regions, spotting incorrect statements and unsupported claims, and choosing the best grouping.',
        bn: 'বাংলা বা English-এ উত্তর দিন — এগুলো dominant category চিহ্নিত করা, extreme খুঁজা, region compare করা, incorrect statement আর unsupported claim ধরা, আর ভালো grouping বেছে নেওয়া কভার করে।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_11_T1_WATER_USE_REGIONS, tasks: WU_GUIDED_PRACTICE },
    },

    // ---------------------------------------------------------------- 12. readiness
    {
      id: 'readiness',
      kind: 'independent',
      title: { en: 'Your Turn — Write the Full Report', bn: 'আপনার পালা — সম্পূর্ণ Report লিখুন' },
      trainerMessage: {
        en: 'এবার আপনি নিজে সম্পূর্ণ Task 1 report লিখুন। আপনার উত্তর অন্তত 150 শব্দের হতে হবে। প্রথমে Introduction, তারপর Overview, তারপর দুটি Body Paragraph লিখুন — region-গুলো dominant purpose অনুযায়ী group করুন, ছয়টা আলাদা description লিখবেন না। কখনো বলবেন না chart world-এর total water share দেখাচ্ছে, আর কোনো কারণ বা water volume বানাবেন না। সময় ধরে practice করতে চাইলে 20 মিনিট ব্যবহার করতে পারেন।',
        bn: 'এবার আপনি নিজে সম্পূর্ণ Task 1 report লিখুন। আপনার উত্তর অন্তত 150 শব্দের হতে হবে। প্রথমে Introduction, তারপর Overview, তারপর দুটি Body Paragraph লিখুন — region-গুলো dominant purpose অনুযায়ী group করুন, ছয়টা আলাদা description লিখবেন না। কখনো বলবেন না chart world-এর total water share দেখাচ্ছে, আর কোনো কারণ বা water volume বানাবেন না। সময় ধরে practice করতে চাইলে 20 মিনিট ব্যবহার করতে পারেন।',
      },
    },
  ],
  finalPrompt: {
    // The original Cambridge task-prompt wording, as supplied in the spec.
    title: { en: 'Your Turn — Write the Complete Report', bn: 'আপনার পালা — সম্পূর্ণ Report লিখুন' },
    instructions: {
      en: 'The charts below show the percentage of water used for different purposes in six areas of the world. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      bn: 'নিচের chart-গুলো দেখায় বিশ্বের ছয়টা area-তে বিভিন্ন purpose-এ ব্যবহৃত water-এর percentage। তথ্যগুলো বেছে নিয়ে আর main feature report করে summarise করুন, আর যেখানে প্রয়োজন সেখানে comparison করুন। অন্তত ১৫০ শব্দ লিখুন।',
    },
    minWords: 150,
    chartId: 'cambridge-11-t1-water-use-regions',
  },
};
