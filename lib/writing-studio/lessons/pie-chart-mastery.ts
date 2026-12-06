import type { Lesson } from '../types';
import {
  CAMBRIDGE_14_T1_THREE_NUTRIENTS,
  PIE_CROSS_CHART_TASKS,
  PIE_FORMATIVE_TEST,
  PIE_INTERPRETATION_CHALLENGE,
  PIE_INTRO_TASKS,
  PIE_MAIN_FEATURE_TASKS,
  PIE_PERCENTAGE_POINT_TASKS,
  PIE_WRITING_TASKS,
} from '../pie-charts';

/**
 * Pie Chart Mastery — Lesson 01: "Three Nutrients in Typical American Meals".
 * Cambridge IELTS 14 Academic, Test 1, Writing Task 1 — three separate pie
 * charts over the same four categories, each its own 100% whole. Reuses the
 * same Mino AI chart-answer evaluator every other Visual-Specific Training
 * course uses; no new evaluation engine.
 */
export const pieChartMasteryLesson: Lesson = {
  id: 'pie-chart-nutrients-cambridge-14-t1',
  task: 'task1',
  moduleId: 'task1-visual-pie-charts',
  title: 'Three Nutrients in Typical American Meals',
  objective: {
    en: 'Read three related pie charts, each its own 100% whole: identify the largest and smallest shares, compare across charts, distinguish percentage points from percentage change, and write a complete, accurate Task 1 report from a real Cambridge IELTS chart.',
    bn: 'তিনটা সম্পর্কিত pie chart পড়া, প্রতিটা নিজের মধ্যে একটা সম্পূর্ণ ১০০%: সবচেয়ে বড় আর ছোট share চিহ্নিত করা, chart-গুলোর মধ্যে comparison করা, percentage points আর percentage change-এর পার্থক্য বোঝা, আর একটা real Cambridge IELTS chart থেকে একটা সম্পূর্ণ, নির্ভুল Task 1 report লেখা।',
  },
  estMinutes: 45,
  steps: [
    // ---------------------------------------------------------------- 1. welcome
    {
      id: 'welcome',
      kind: 'intro',
      title: { en: 'Meet the Pie Chart', bn: 'Pie Chart-এর সাথে পরিচিত হোন' },
      trainerMessage: {
        en: "Welcome to Pie Chart Mastery! Today's chart shows how three nutrients — sodium, saturated fat and added sugar — are shared across four meals: breakfast, lunch, dinner and snacks. Each nutrient has its own pie chart, and each pie is a complete 100% whole on its own. Your job is to read three charts together, find what they share and where they differ, and write about it clearly. Let's start with what a pie chart actually represents.",
        bn: 'Pie Chart Mastery-তে স্বাগতম! আজকের chart দেখাচ্ছে তিনটা nutrient — sodium, saturated fat আর added sugar — কীভাবে চারটা meal-এ ভাগ হয়েছে: breakfast, lunch, dinner আর snacks। প্রতিটা nutrient-এর নিজের একটা pie chart আছে, আর প্রতিটা pie নিজে থেকেই একটা সম্পূর্ণ ১০০%। আপনার কাজ তিনটা chart একসাথে পড়া, কোথায় মিল আর কোথায় পার্থক্য খুঁজে বের করা, আর সেটা স্পষ্টভাবে লেখা। চলুন শুরু করি, pie chart আসলে কী represent করে, তা দিয়ে।',
      },
    },

    // ---------------------------------------------------------------- 2. meet the pie chart
    {
      id: 'meet-pie-chart',
      kind: 'guided',
      title: { en: 'Whole, Segment, Proportion', bn: 'Whole, Segment, Proportion' },
      trainerMessage: {
        en: 'Pie chart-এ একটি সম্পূর্ণ বিষয়কে বিভিন্ন অংশে ভাগ করে দেখানো হয়। এখানে প্রতিটি chart-এর মোট 100%। প্রতিটি slice সেই সম্পূর্ণ অংশের কতটুকু প্রতিনিধিত্ব করছে, সেটি বোঝায়। Key term: whole, segment, slice, proportion, percentage, majority, minority, largest share, smallest share.',
        bn: 'Pie chart-এ একটি সম্পূর্ণ বিষয়কে বিভিন্ন অংশে ভাগ করে দেখানো হয়। এখানে প্রতিটি chart-এর মোট 100%। প্রতিটি slice সেই সম্পূর্ণ অংশের কতটুকু প্রতিনিধিত্ব করছে, সেটি বোঝায়। Key term: whole, segment, slice, proportion, percentage, majority, minority, largest share, smallest share.',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_14_T1_THREE_NUTRIENTS, tasks: PIE_INTRO_TASKS },
    },

    // ---------------------------------------------------------------- 3. understand the three charts
    {
      id: 'understand-three-charts',
      kind: 'explain',
      title: { en: 'Understand the Three Charts', bn: 'তিনটা Chart বুঝুন' },
      trainerMessage: {
        en: 'প্রথমে প্রতিটি chart আলাদাভাবে বুঝুন। তারপর chart-গুলোর মধ্যে comparison করবেন। একসঙ্গে সব তথ্য দেখার চেষ্টা করলে গুরুত্বপূর্ণ pattern বাদ পড়ে যেতে পারে।',
        bn: 'প্রথমে প্রতিটি chart আলাদাভাবে বুঝুন। তারপর chart-গুলোর মধ্যে comparison করবেন। একসঙ্গে সব তথ্য দেখার চেষ্টা করলে গুরুত্বপূর্ণ pattern বাদ পড়ে যেতে পারে।',
      },
      material: {
        type: 'text',
        paragraphs: [
          { en: 'Sodium: Dinner 43% (largest), Lunch 29%, Breakfast 14%, Snacks 14% (breakfast and snacks are equal).', bn: 'Sodium: Dinner 43% (largest), Lunch 29%, Breakfast 14%, Snacks 14% (breakfast এবং snacks সমান)।' },
          { en: 'Saturated fat: Dinner 37% (largest), Lunch 26%, Snacks 21%, Breakfast 16% (smallest).', bn: 'Saturated fat: Dinner 37% (largest), Lunch 26%, Snacks 21%, Breakfast 16% (smallest)।' },
          { en: 'Added sugar: Snacks 42% (largest), Dinner 23%, Lunch 19%, Breakfast 16% (smallest).', bn: 'Added sugar: Snacks 42% (largest), Dinner 23%, Lunch 19%, Breakfast 16% (smallest)।' },
        ],
      },
    },

    // ---------------------------------------------------------------- 4. main features
    {
      id: 'main-features',
      kind: 'guided',
      title: { en: 'Find the Main Features', bn: 'মূল Feature-গুলো খুঁজুন' },
      trainerMessage: {
        en: 'Now identify the highest and lowest share in each chart, the similarity between charts, and the contrast between charts.',
        bn: 'এবার প্রতিটা chart-এ সবচেয়ে বেশি আর কম share খুঁজুন, chart-গুলোর মধ্যে মিল আর পার্থক্য খুঁজুন।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_14_T1_THREE_NUTRIENTS, tasks: PIE_MAIN_FEATURE_TASKS },
    },

    // ---------------------------------------------------------------- 5. cross-chart comparison
    {
      id: 'cross-chart-comparison',
      kind: 'guided',
      title: { en: 'Compare Across the Charts', bn: 'Chart-গুলোর মধ্যে Comparison করুন' },
      trainerMessage: {
        en: 'This is the core skill of the lesson. Strategy A: compare one meal across all three nutrients (e.g. dinner). Strategy B: compare one nutrient across all four meals (e.g. added sugar). You don\'t need to describe every chart independently — a good report moves between them.',
        bn: 'এটা এই lesson-এর core skill। Strategy A: একটা meal তিনটা nutrient-এ compare করুন (যেমন dinner)। Strategy B: একটা nutrient চারটা meal-এ compare করুন (যেমন added sugar)। প্রতিটা chart আলাদা করে বর্ণনা করার দরকার নেই — একটা ভালো report এগুলোর মধ্যে movement করে।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_14_T1_THREE_NUTRIENTS, tasks: PIE_CROSS_CHART_TASKS },
    },

    // ---------------------------------------------------------------- 6. percentage points vs percentage change
    {
      id: 'percentage-points',
      kind: 'guided',
      title: { en: 'Percentage Points vs Percentage Change', bn: 'Percentage Points বনাম Percentage Change' },
      trainerMessage: {
        en: 'দুটি percentage-এর সরাসরি বিয়োগফলকে percentage points বলা হয়। "Dinner\'s share was 14 percentage points higher than lunch\'s" — ঠিক। "14 percent higher" — এটা ভুল, কারণ এটা একটা আলাদা relative percentage increase বোঝায়।',
        bn: 'দুটি percentage-এর সরাসরি বিয়োগফলকে percentage points বলা হয়। "Dinner\'s share was 14 percentage points higher than lunch\'s" — ঠিক। "14 percent higher" — এটা ভুল, কারণ এটা একটা আলাদা relative percentage increase বোঝায়।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_14_T1_THREE_NUTRIENTS, tasks: PIE_PERCENTAGE_POINT_TASKS },
      hint: {
        en: 'Common mistake: "Dinner\'s share was 14 percent higher than lunch\'s" is wrong — that describes a relative percentage increase, not a direct subtraction. Say "14 percentage points higher" instead.',
        bn: 'সাধারণ ভুল: "Dinner\'s share was 14 percent higher than lunch\'s" ভুল — এটা একটা relative percentage increase বোঝায়, সরাসরি বিয়োগ না। এর বদলে "14 percentage points higher" বলুন।',
      },
    },

    // ---------------------------------------------------------------- 7. overview training
    {
      id: 'overview-training',
      kind: 'review',
      title: { en: 'Write a Strong Overview', bn: 'একটা Strong Overview লিখুন' },
      trainerMessage: {
        en: 'A weak overview just repeats the topic: "Overall, the charts show the percentages of three nutrients in different meals." It identifies no pattern and makes no comparison. A strong overview names the main contrast directly.',
        bn: 'একটা দুর্বল overview শুধু topic repeat করে: "Overall, the charts show the percentages of three nutrients in different meals।" এতে কোনো pattern চিহ্নিত হয় না, কোনো comparison হয় না। একটা strong overview মূল contrast সরাসরি উল্লেখ করে।',
      },
      material: {
        type: 'text',
        paragraphs: [
          'Weak: "Overall, the charts show the percentages of three nutrients in different meals."',
          'Strong (Mino): "Overall, dinner accounted for the largest proportions of sodium and saturated fat, whereas snacks contributed the greatest share of added sugar. Breakfast generally represented the smallest proportion of the three nutrients, although its sodium share was equal to that of snacks."',
          { en: 'Why the strong version works: it names the two largest dinner categories, highlights the contrasting sugar pattern, and mentions the breakfast pattern — without listing every number.', bn: 'Strong version কেন কাজ করে: এটা dinner-এর দুটো largest category নাম করে, contrasting sugar pattern তুলে ধরে, breakfast pattern উল্লেখ করে — প্রতিটা number তালিকা না করে।' },
        ],
      },
    },

    // ---------------------------------------------------------------- 8. paragraph organisation
    {
      id: 'paragraph-organisation',
      kind: 'guided',
      title: { en: 'Organise Into Four Paragraphs', bn: 'চারটা Paragraph-এ সাজান' },
      trainerMessage: {
        en: 'A logical structure: Paragraph 1 Introduction, Paragraph 2 Overview, Paragraph 3 Body (sodium and saturated fat together, since both peak at dinner), Paragraph 4 Body (added sugar, with cross-chart contrast). Other groupings can work if they stay coherent and data-accurate.',
        bn: 'একটা যৌক্তিক structure: Paragraph 1 Introduction, Paragraph 2 Overview, Paragraph 3 Body (sodium আর saturated fat একসাথে, কারণ দুটোই dinner-এ peak করে), Paragraph 4 Body (added sugar, cross-chart contrast সহ)। অন্য grouping-ও কাজ করতে পারে যদি coherent আর data-accurate থাকে।',
      },
      material: {
        type: 'text',
        paragraphs: [
          { en: 'Paragraph 3 (Body 1): sodium and saturated fat — Dinner 43%/37%, Lunch 29%/26%, Breakfast 14%/16%, Snacks 14%/21%.', bn: 'Paragraph 3 (Body 1): sodium এবং saturated fat — Dinner 43%/37%, Lunch 29%/26%, Breakfast 14%/16%, Snacks 14%/21%।' },
          { en: 'Paragraph 4 (Body 2): added sugar — Snacks 42%, Dinner 23%, Lunch 19%, Breakfast 16%, contrasted against the sodium/fat pattern.', bn: 'Paragraph 4 (Body 2): added sugar — Snacks 42%, Dinner 23%, Lunch 19%, Breakfast 16%, sodium/fat pattern-এর সাথে contrast করে।' },
        ],
      },
    },

    // ---------------------------------------------------------------- 9-12. writing practice
    {
      id: 'write-introduction',
      kind: 'guided',
      title: { en: 'Write the Introduction', bn: 'Introduction লিখুন' },
      trainerMessage: {
        en: 'Use "compare" instead of "show information about", and "proportions" instead of repeating "percentages". Say the figures are "associated with" each meal — never imply the charts show what\'s physically inside the meal.',
        bn: '"show information about"-এর বদলে "compare" ব্যবহার করুন, "percentages" বারবার না বলে "proportions" ব্যবহার করুন। figure-গুলো প্রতিটা meal-এর সাথে "associated with" — কখনো বোঝাবেন না যে এগুলো meal-এর ভেতরে শারীরিকভাবে কী আছে তা দেখাচ্ছে।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_14_T1_THREE_NUTRIENTS, tasks: [PIE_WRITING_TASKS[0]] },
    },
    {
      id: 'write-overview',
      kind: 'guided',
      title: { en: 'Write the Overview', bn: 'Overview লিখুন' },
      trainerMessage: {
        en: 'Cover the dinner pattern, the snacks/added-sugar contrast, and the breakfast pattern — in two sentences, in English.',
        bn: 'Dinner pattern, snacks/added-sugar contrast, আর breakfast pattern কভার করুন — দুই বাক্যে, English-এ।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_14_T1_THREE_NUTRIENTS, tasks: [PIE_WRITING_TASKS[1]] },
    },
    {
      id: 'write-body1',
      kind: 'guided',
      title: { en: 'Body Paragraph 1 — Sodium and Saturated Fat', bn: 'Body Paragraph 1 — Sodium ও Saturated Fat' },
      trainerMessage: {
        en: 'Useful phrases: "made up the highest proportion", "followed by", "a similar pattern can be seen in", "ranking first".',
        bn: 'কাজের phrase: "made up the highest proportion", "followed by", "a similar pattern can be seen in", "ranking first"।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_14_T1_THREE_NUTRIENTS, tasks: [PIE_WRITING_TASKS[2]] },
    },
    {
      id: 'write-body2',
      kind: 'guided',
      title: { en: 'Body Paragraph 2 — Added Sugar', bn: 'Body Paragraph 2 — Added Sugar' },
      trainerMessage: {
        en: 'Useful phrases: "the distribution was noticeably different", "almost twice the figure for", "by contrast", "notably".',
        bn: 'কাজের phrase: "the distribution was noticeably different", "almost twice the figure for", "by contrast", "notably"।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_14_T1_THREE_NUTRIENTS, tasks: [PIE_WRITING_TASKS[3]] },
    },

    // ---------------------------------------------------------------- 13. model answer
    {
      id: 'model-answer',
      kind: 'review',
      title: { en: 'Mino Model Answer — Original Instructional Example', bn: 'Mino Model Answer — মূল Instructional উদাহরণ' },
      trainerMessage: {
        en: 'Compare this complete response with the three charts above. This is a Mino-authored teaching answer, not an official Cambridge response — use it to see how the parts fit together, never to copy word for word.',
        bn: 'উপরের তিনটা chart-এর সাথে এই সম্পূর্ণ response-টা মিলিয়ে দেখুন। এটা Mino-র তৈরি একটা teaching answer, কোনো official Cambridge response না — এটা দিয়ে দেখুন অংশগুলো কীভাবে একসাথে ফিট হয়, হুবহু copy করার জন্য না।',
      },
      material: {
        type: 'text',
        paragraphs: [
          'The pie charts compare the proportions of sodium, saturated fat and added sugar associated with four typical meals in the United States.',
          'Overall, dinner accounted for the largest shares of sodium and saturated fat, whereas snacks contributed the greatest proportion of added sugar. Breakfast generally represented the smallest share of these nutrients, although its sodium figure was equal to that of snacks.',
          'Regarding sodium, dinner made up the highest proportion, at 43%, followed by lunch at 29%. Breakfast and snacks each accounted for 14%. A similar pattern can be seen in saturated fat intake, with dinner again ranking first at 37%, while lunch represented 26%. The figures for snacks and breakfast were lower, at 21% and 16%, respectively.',
          'The distribution of added sugar was noticeably different. Snacks accounted for the largest share, at 42%, almost twice the figure for dinner, which stood at 23%. Lunch and breakfast contributed smaller proportions, at 19% and 16%, respectively. Notably, breakfast recorded the lowest share of added sugar, while snacks had the highest, contrasting with their equal contributions to sodium intake.',
          { en: 'Word count: 177 words. This is an original Mino model answer, not an official Cambridge response.', bn: 'Word count: ১৭৭ শব্দ। এটা একটা original Mino model answer, কোনো official Cambridge response না।' },
        ],
      },
    },

    // ---------------------------------------------------------------- 14. formative test (12 questions)
    {
      id: 'formative-test',
      kind: 'guided',
      title: { en: 'Formative Test — 12 Questions', bn: 'Formative Test — ১২টা প্রশ্ন' },
      trainerMessage: {
        en: 'Answer in Bangla or English — these check your understanding of the charts, not your English writing.',
        bn: 'বাংলা বা English-এ উত্তর দিন — এগুলো আপনার chart বোঝার understanding check করছে, English writing না।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_14_T1_THREE_NUTRIENTS, tasks: PIE_FORMATIVE_TEST },
    },

    // ---------------------------------------------------------------- 15. interpretation challenge
    {
      id: 'interpretation-challenge',
      kind: 'guided',
      title: { en: 'Data Interpretation Challenge', bn: 'Data Interpretation Challenge' },
      trainerMessage: {
        en: 'Five short-answer challenges — explain your reasoning, not just the figure.',
        bn: 'পাঁচটা short-answer challenge — শুধু figure না, আপনার reasoning-ও ব্যাখ্যা করুন।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_14_T1_THREE_NUTRIENTS, tasks: PIE_INTERPRETATION_CHALLENGE },
    },

    // ---------------------------------------------------------------- 16. vocabulary and grammar
    {
      id: 'vocabulary-grammar',
      kind: 'explain',
      title: { en: 'Vocabulary and Grammar Focus', bn: 'Vocabulary ও Grammar Focus' },
      trainerMessage: {
        en: 'Key expressions: accounted for, represented, made up, contributed, proportion, share, respectively, whereas, by contrast, in comparison, almost twice as high as, identical, marginally higher. Common correction: "Dinner contain 43% sodium" is wrong — say "Dinner accounts for 43% of sodium intake."',
        bn: 'Key expression: accounted for, represented, made up, contributed, proportion, share, respectively, whereas, by contrast, in comparison, almost twice as high as, identical, marginally higher। সাধারণ correction: "Dinner contain 43% sodium" ভুল — বলুন "Dinner accounts for 43% of sodium intake."',
      },
      material: {
        type: 'vocab',
        items: [
          { phrase: 'accounted for / represented / made up', use: { en: 'Reporting a share — "Dinner accounted for 43% of sodium intake."', bn: 'একটা share report করা — "Dinner accounted for 43% of sodium intake."' } },
          { phrase: 'whereas / by contrast / in comparison', use: { en: 'Signalling the sugar-vs-sodium/fat contrast.', bn: 'Sugar আর sodium/fat-এর মধ্যে contrast signal করা।' } },
          { phrase: 'almost twice as high as', use: { en: 'Snacks\' added sugar (42%) compared with dinner\'s (23%).', bn: 'Snacks-এর added sugar (42%) dinner-এর (23%) সাথে তুলনা করা।' } },
          { phrase: 'identical / equal', use: { en: 'Breakfast and snacks\' matching 14% sodium figures.', bn: 'Breakfast আর snacks-এর সমান 14% sodium figure।' } },
          { phrase: 'respectively', use: { en: 'Listing paired figures in the same order as their categories were named.', bn: 'Category-র নাম বলার ক্রম অনুযায়ী paired figure তালিকা করা।' } },
        ],
      },
    },

    // ---------------------------------------------------------------- 17. readiness
    {
      id: 'readiness',
      kind: 'independent',
      title: { en: 'Your Turn — Write the Full Report', bn: 'আপনার পালা — সম্পূর্ণ Report লিখুন' },
      trainerMessage: {
        en: 'এবার আপনি নিজে সম্পূর্ণ Task 1 report লিখুন। আপনার উত্তর অন্তত 150 শব্দের হতে হবে। প্রথমে Introduction, তারপর Overview, তারপর দুটি Body Paragraph লিখুন। সব figure লেখার চেষ্টা না করে সবচেয়ে গুরুত্বপূর্ণ pattern বেছে নিন — percentage points আর percentage change গুলিয়ে ফেলবেন না, আর nutrient intake-কে meal composition বলে ভুল করবেন না। সময় ধরে practice করতে চাইলে 20 মিনিট ব্যবহার করতে পারেন।',
        bn: 'এবার আপনি নিজে সম্পূর্ণ Task 1 report লিখুন। আপনার উত্তর অন্তত 150 শব্দের হতে হবে। প্রথমে Introduction, তারপর Overview, তারপর দুটি Body Paragraph লিখুন। সব figure লেখার চেষ্টা না করে সবচেয়ে গুরুত্বপূর্ণ pattern বেছে নিন — percentage points আর percentage change গুলিয়ে ফেলবেন না, আর nutrient intake-কে meal composition বলে ভুল করবেন না। সময় ধরে practice করতে চাইলে 20 মিনিট ব্যবহার করতে পারেন।',
      },
    },
  ],
  finalPrompt: {
    // Mino's own standard Task 1 instruction wording, matching the real Cambridge task's subject.
    title: { en: 'Your Turn — Write the Complete Report', bn: 'আপনার পালা — সম্পূর্ণ Report লিখুন' },
    instructions: {
      en: 'The pie charts below show the average percentages in typical meals of three types of nutrients that may be unhealthy if consumed excessively. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      bn: 'নিচের pie chart-গুলো দেখায় typical meal-এ তিন ধরনের nutrient-এর average percentage, যা অতিরিক্ত খেলে অস্বাস্থ্যকর হতে পারে। তথ্যগুলো বেছে নিয়ে আর main feature report করে summarise করুন, আর যেখানে প্রয়োজন সেখানে comparison করুন। অন্তত ১৫০ শব্দ লিখুন।',
    },
    minWords: 150,
    chartId: 'cambridge-14-t1-three-nutrients',
  },
};
