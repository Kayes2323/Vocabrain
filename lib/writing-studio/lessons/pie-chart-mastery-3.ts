import type { Lesson } from '../types';
import {
  AL_GROUPING_TASKS,
  AL_INTRO_TASKS,
  AL_PERCENTAGE_POINT_TASKS,
  AL_READ_CHART_TASKS,
  AL_UNSUPPORTED_CLAIM_TASKS,
  AL_WRITING_TASKS,
  CAMBRIDGE_11_T2_ADDITIONAL_LANGUAGES,
} from '../pie-charts';

/**
 * Pie Chart Mastery — Lesson 03: "Students Speaking Additional Languages".
 * Cambridge IELTS 11 Academic, Test 2, Writing Task 1 (printed page 54).
 * Two pie charts, six categories, one university, two years — the core
 * skill is grouping six categories by direction of change (increased /
 * decreased / unchanged) rather than comparing across countries (Lesson
 * 02) or across different measured quantities (Lesson 01). Reuses the
 * same Mino AI chart-answer evaluator; no new evaluation engine.
 */
export const pieChartMasteryLesson3: Lesson = {
  id: 'pie-chart-additional-languages-cambridge-11-t2',
  task: 'task1',
  moduleId: 'task1-visual-pie-charts',
  title: 'Students Speaking Additional Languages',
  objective: {
    en: 'Read two related pie charts with six categories each: group categories by direction of change instead of describing every slice separately, use percentage points accurately, and write a complete, accurate Task 1 report from a real Cambridge IELTS chart.',
    bn: 'ছয়টা category-সহ দুটো সম্পর্কিত pie chart পড়া: প্রতিটা slice আলাদাভাবে বর্ণনা না করে পরিবর্তনের দিক অনুযায়ী category group করা, percentage points ঠিকভাবে ব্যবহার করা, আর একটা real Cambridge IELTS chart থেকে একটা সম্পূর্ণ, নির্ভুল Task 1 report লেখা।',
  },
  estMinutes: 45,
  steps: [
    // ---------------------------------------------------------------- 1. welcome
    {
      id: 'welcome',
      kind: 'intro',
      title: { en: 'Comparing Two Charts, Six Categories Each', bn: 'ছয়টা Category-সহ দুটো Chart তুলনা' },
      trainerMessage: {
        en: "Welcome back to Pie Chart Mastery! Today's chart has more categories than before — six language groups, compared across two years, 2000 and 2010, at one university in England. With six categories, describing every slice one by one would make your report repetitive and hard to follow. The real skill here is grouping categories by whether they increased, decreased or stayed the same. Let's start with what the chart is actually asking.",
        bn: 'Pie Chart Mastery-তে আবার স্বাগতম! আজকের chart-এ আগের চেয়ে বেশি category আছে — ছয়টা language group, দুটো বছর জুড়ে তুলনা করা, 2000 আর 2010, England-এর একটা university-তে। ছয়টা category থাকায়, প্রতিটা slice একটা একটা করে বর্ণনা করলে আপনার report repetitive হয়ে যাবে, পড়তে কষ্ট হবে। এখানকার আসল skill হলো category-গুলো group করা—কোনটা বেড়েছে, কোনটা কমেছে, কোনটা একই রয়েছে। চলুন শুরু করি, chart আসলে কী জিজ্ঞাসা করছে, তা দিয়ে।',
      },
    },

    // ---------------------------------------------------------------- 2. understand the task
    {
      id: 'understand-task',
      kind: 'guided',
      title: { en: 'What Is This Chart Asking?', bn: 'এই Chart কী জিজ্ঞাসা করছে?' },
      trainerMessage: {
        en: 'The chart compares the proportion of British students at one university who could speak languages in addition to English, in 2000 and 2010. These are percentages of students, not actual student counts.',
        bn: 'Chart-টা তুলনা করে England-এর একটা university-তে British student-দের proportion, যারা English-এর পাশাপাশি আরেকটা language বলতে পারতো, 2000 আর 2010 সালে। এগুলো student-দের percentage, actual সংখ্যা না।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_11_T2_ADDITIONAL_LANGUAGES, tasks: AL_INTRO_TASKS },
    },

    // ---------------------------------------------------------------- 3. read the two pie charts
    {
      id: 'read-charts',
      kind: 'guided',
      title: { en: 'Read the Two Pie Charts Systematically', bn: 'দুটো Pie Chart নিয়মতান্ত্রিকভাবে পড়ুন' },
      trainerMessage: {
        en: 'Find the largest and smallest categories in each chart, spot the one that never changed, and find the largest increase and decrease.',
        bn: 'প্রতিটা chart-এ সবচেয়ে বড় আর ছোট category খুঁজুন, কোনটা কখনো বদলায়নি তা খুঁজুন, আর সবচেয়ে বড় increase আর decrease খুঁজুন।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_11_T2_ADDITIONAL_LANGUAGES, tasks: AL_READ_CHART_TASKS },
    },

    // ---------------------------------------------------------------- 4. group the data
    {
      id: 'group-data',
      kind: 'guided',
      title: { en: 'Group by Direction of Change', bn: 'পরিবর্তনের দিক অনুযায়ী Group করুন' },
      trainerMessage: {
        en: 'Increased: Spanish only (30% → 35%), Another language (15% → 20%), Two other languages (10% → 15%). Decreased: No other language (20% → 10%), French only (15% → 10%). Unchanged: German only (10% → 10%).',
        bn: 'Increased: Spanish only (30% → 35%), Another language (15% → 20%), Two other languages (10% → 15%)। Decreased: No other language (20% → 10%), French only (15% → 10%)। Unchanged: German only (10% → 10%)।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_11_T2_ADDITIONAL_LANGUAGES, tasks: AL_GROUPING_TASKS },
    },

    // ---------------------------------------------------------------- 5. percentage points
    {
      id: 'percentage-points',
      kind: 'guided',
      title: { en: 'Percentage Points, Not Percent', bn: 'Percentage Points, Percent না' },
      trainerMessage: {
        en: '"Increased by 5%" and "increased by 5 percentage points" do not always mean the same thing. Spanish only rose from 30% to 35% — that is a 5-percentage-point rise, the direct subtraction. Use this safer wording for simple comparisons.',
        bn: '"Increased by 5%" আর "increased by 5 percentage points" সবসময় একই জিনিস বোঝায় না। Spanish only 30% থেকে 35%-এ বেড়েছে — এটা একটা 5-percentage-point rise, সরাসরি বিয়োগ। সাধারণ comparison-এর জন্য এই নিরাপদ শব্দচয়ন ব্যবহার করুন।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_11_T2_ADDITIONAL_LANGUAGES, tasks: AL_PERCENTAGE_POINT_TASKS },
      hint: {
        en: 'Common mistake: "German fell to 5%" is factually wrong — German stayed at 10% in both years. Always check the actual figure before writing a change.',
        bn: 'সাধারণ ভুল: "German fell to 5%" factually ভুল — German দুই বছরেই 10% ছিল। পরিবর্তন লেখার আগে সবসময় actual figure check করুন।',
      },
    },

    // ---------------------------------------------------------------- 6. choose the accurate comparison (MCQ)
    {
      id: 'choose-comparison-check',
      kind: 'check',
      title: { en: 'Quick check', bn: 'Quick check' },
      trainerMessage: { en: 'Which sentence accurately describes the data?', bn: 'কোন বাক্যটা data-কে সঠিকভাবে বর্ণনা করে?' },
      check: {
        prompt: 'Which of these sentences accurately describes the chart?',
        options: [
          'French increased from 15% to 20% between 2000 and 2010.',
          'The proportion speaking no other language fell from 20% to 10% between 2000 and 2010.',
          'Spanish was the smallest category in 2010.',
          'The number of students who speak German doubled.',
        ],
        correctIndex: 1,
        explain: {
          en: 'French actually fell (15% to 10%), not rose. Spanish was the largest category, not smallest, in 2010 (35%). German stayed at 10% — it never doubled, and the chart gives no student counts at all. Only "no other language" falling from 20% to 10% is accurate.',
          bn: 'French আসলে কমেছে (15% থেকে 10%), বাড়েনি। Spanish ছিল largest category, smallest না, 2010-এ (35%)। German 10%-এ ছিল — এটা দ্বিগুণ হয়নি, আর chart-এ কোনো student count-ই নেই। শুধু "no other language" 20% থেকে 10%-এ কমাটাই সঠিক।',
        },
      },
    },

    // ---------------------------------------------------------------- 7. find the inaccurate statement (MCQ)
    {
      id: 'find-inaccurate-check',
      kind: 'check',
      title: { en: 'Quick check', bn: 'Quick check' },
      trainerMessage: { en: 'Which sentence is inaccurate?', bn: 'কোন বাক্যটা ভুল?' },
      check: {
        prompt: 'Which of these sentences is INACCURATE?',
        options: [
          'Spanish only rose from 30% to 35%.',
          'German only remained unchanged at 10%.',
          'The share speaking no other language declined by 10 percentage points.',
          'Two other languages fell from 15% to 10%.',
        ],
        correctIndex: 3,
        explain: {
          en: '"Two other languages" actually ROSE, from 10% to 15% — the reverse of what this option claims. The other three statements all match the chart exactly.',
          bn: '"Two other languages" আসলে বেড়েছে, 10% থেকে 15%-এ — এই option-এর claim-এর বিপরীত। অন্য তিনটা statement chart-এর সাথে একদম মিলে যায়।',
        },
      },
    },

    // ---------------------------------------------------------------- 8. select the best overview (MCQ)
    {
      id: 'select-overview-check',
      kind: 'check',
      title: { en: 'Quick check', bn: 'Quick check' },
      trainerMessage: { en: 'Which overview best summarises the chart?', bn: 'কোন overview chart-টা সবচেয়ে ভালোভাবে summarise করে?' },
      check: {
        prompt: 'Which overview best summarises the chart?',
        options: [
          'The charts show six languages and two years, with different percentages for each.',
          'Overall, Spanish was the most common additional language in both years, and its proportion increased slightly, while the share speaking no other language declined and German stayed stable.',
          'Students at this university became much better at languages over ten years.',
          'Every language category increased from 2000 to 2010.',
        ],
        correctIndex: 1,
        explain: {
          en: 'The first option just repeats the topic with no real pattern. The third invents an unsupported judgement the chart cannot prove. The fourth is factually wrong — two categories declined. Only the second option identifies real patterns (Spanish largest, no-other-language declining, German stable) without listing every figure.',
          bn: 'প্রথম option শুধু topic repeat করে, কোনো আসল pattern নেই। তৃতীয়টা একটা unsupported judgement বানায় যা chart প্রমাণ করতে পারে না। চতুর্থটা factually ভুল — দুটো category কমেছে। শুধু দ্বিতীয় option আসল pattern (Spanish largest, no-other-language কমা, German stable) চিহ্নিত করে, প্রতিটা figure তালিকা না করে।',
        },
      },
    },

    // ---------------------------------------------------------------- 9-11. writing practice
    {
      id: 'write-introduction',
      kind: 'guided',
      title: { en: 'Write the Introduction', bn: 'Introduction লিখুন' },
      trainerMessage: {
        en: 'Keep the location (a university in England) unchanged, name both years, and add nothing beyond what the task asks.',
        bn: 'Location (England-এর একটা university) অপরিবর্তিত রাখুন, দুটো বছরের নাম বলুন, task-এ যা চাওয়া হয়েছে তার বেশি কিছু যুক্ত করবেন না।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_11_T2_ADDITIONAL_LANGUAGES, tasks: [AL_WRITING_TASKS[0]] },
    },
    {
      id: 'write-overview',
      kind: 'guided',
      title: { en: 'Write the Overview', bn: 'Overview লিখুন' },
      trainerMessage: {
        en: 'Cover Spanish as the largest category in both years, the decline in "no other language", and German\'s stability — in English, in two or three sentences.',
        bn: 'Spanish-কে দুই বছরেই largest category, "no other language"-এর decline, আর German-এর stability কভার করুন — English-এ, দুই-তিন বাক্যে।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_11_T2_ADDITIONAL_LANGUAGES, tasks: [AL_WRITING_TASKS[1]] },
    },
    {
      id: 'write-body1',
      kind: 'guided',
      title: { en: 'Body Paragraph 1', bn: 'Body Paragraph 1' },
      trainerMessage: {
        en: 'Group "no other language", Spanish only, French only and German only together — these are the four single, named-language categories.',
        bn: '"No other language", Spanish only, French only আর German only একসাথে group করুন — এই চারটা single, named-language category।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_11_T2_ADDITIONAL_LANGUAGES, tasks: [AL_WRITING_TASKS[2]] },
    },
    {
      id: 'write-body2',
      kind: 'guided',
      title: { en: 'Body Paragraph 2', bn: 'Body Paragraph 2' },
      trainerMessage: {
        en: 'Group "another language" and "two other languages" together, and finish with the useful combined comparison: the share speaking at least one additional language.',
        bn: '"Another language" আর "two other languages" একসাথে group করুন, আর একটা useful combined comparison দিয়ে শেষ করুন: অন্তত একটা additional language বলতে পারা student-দের share।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_11_T2_ADDITIONAL_LANGUAGES, tasks: [AL_WRITING_TASKS[3]] },
    },

    // ---------------------------------------------------------------- 12. model answer
    {
      id: 'model-answer',
      kind: 'review',
      title: { en: 'Mino Model Answer — Original Instructional Example', bn: 'Mino Model Answer — মূল Instructional উদাহরণ' },
      trainerMessage: {
        en: 'Compare this complete response with the two charts above. This is a Mino-authored teaching answer, not an official Cambridge response — use it to see how the parts fit together, never to copy word for word. It does not guarantee any particular IELTS band.',
        bn: 'উপরের দুটো chart-এর সাথে এই সম্পূর্ণ response-টা মিলিয়ে দেখুন। এটা Mino-র তৈরি একটা teaching answer, কোনো official Cambridge response না — এটা দিয়ে দেখুন অংশগুলো কীভাবে একসাথে ফিট হয়, হুবহু copy করার জন্য না। এটা কোনো নির্দিষ্ট IELTS band guarantee করে না।',
      },
      material: {
        type: 'text',
        paragraphs: [
          'The two pie charts compare the proportions of British students at a university in England who were able to speak languages other than English in 2000 and 2010.',
          'Overall, Spanish was the most common additional language in both years, and its proportion increased slightly. The share of students who spoke no other language declined, while German remained unchanged. Meanwhile, the proportions speaking another language or two additional languages both increased.',
          'In 2000, Spanish-only speakers accounted for the largest proportion, at 30%, followed by students who spoke no other language, at 20%. French-only speakers and those speaking another language each represented 15%, while German-only speakers and students who could speak two other languages both accounted for 10%. By 2010, the proportion speaking Spanish only had risen to 35%, whereas the figure for students speaking no other language had halved to 10%. French also declined to 10%, while German remained stable at the same percentage.',
          'In contrast, the proportion of students speaking another language increased from 15% to 20%, and the figure for those able to speak two other languages rose from 10% to 15%. Overall, the share of students who could speak at least one language in addition to English increased from 80% to 90%.',
          { en: 'Word count: 204 words. The introduction paraphrases the task without adding information; the overview names the main contrasts (Spanish largest, no-other-language declining, German stable) without listing every figure; Body Paragraph 1 groups the four named-language categories, Body Paragraph 2 groups "another"/"two other" languages plus the valid combined comparison (80% to 90%).', bn: 'Word count: ২০৪ শব্দ। Introduction task-টা paraphrase করে কোনো তথ্য যুক্ত না করে; overview মূল contrast (Spanish largest, no-other-language কমা, German stable) নাম করে প্রতিটা figure তালিকা না করে; Body Paragraph 1 চারটা named-language category group করে, Body Paragraph 2 "another"/"two other" language আর valid combined comparison (80% থেকে 90%) group করে।' },
        ],
      },
    },

    // ---------------------------------------------------------------- 13. guided practice: unsupported claims, misleading sentences, grouping
    {
      id: 'guided-practice',
      kind: 'guided',
      title: { en: 'Guided Practice — Claims, Corrections and Grouping', bn: 'Guided Practice — Claim, Correction আর Grouping' },
      trainerMessage: {
        en: 'The chart never explains WHY anything changed, and never gives absolute student numbers. Spot unsupported claims, correct a misleading sentence, and plan your own paragraph grouping.',
        bn: 'Chart কখনো ব্যাখ্যা করে না কেন কিছু বদলেছে, আর কখনো absolute student number দেয় না। Unsupported claim খুঁজুন, একটা misleading sentence ঠিক করুন, আর নিজের paragraph grouping plan করুন।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_11_T2_ADDITIONAL_LANGUAGES, tasks: AL_UNSUPPORTED_CLAIM_TASKS },
    },

    // ---------------------------------------------------------------- 14. readiness
    {
      id: 'readiness',
      kind: 'independent',
      title: { en: 'Your Turn — Write the Full Report', bn: 'আপনার পালা — সম্পূর্ণ Report লিখুন' },
      trainerMessage: {
        en: 'এবার আপনি নিজে সম্পূর্ণ Task 1 report লিখুন। আপনার উত্তর অন্তত 150 শব্দের হতে হবে। প্রথমে Introduction, তারপর Overview, তারপর দুটি Body Paragraph লিখুন — category-গুলো পরিবর্তনের দিক অনুযায়ী group করুন, প্রতিটা আলাদাভাবে বর্ণনা করবেন না। Percentage points আর percentage গুলিয়ে ফেলবেন না, আর কোনো কারণ বা absolute student number বানাবেন না। সময় ধরে practice করতে চাইলে 20 মিনিট ব্যবহার করতে পারেন।',
        bn: 'এবার আপনি নিজে সম্পূর্ণ Task 1 report লিখুন। আপনার উত্তর অন্তত 150 শব্দের হতে হবে। প্রথমে Introduction, তারপর Overview, তারপর দুটি Body Paragraph লিখুন — category-গুলো পরিবর্তনের দিক অনুযায়ী group করুন, প্রতিটা আলাদাভাবে বর্ণনা করবেন না। Percentage points আর percentage গুলিয়ে ফেলবেন না, আর কোনো কারণ বা absolute student number বানাবেন না। সময় ধরে practice করতে চাইলে 20 মিনিট ব্যবহার করতে পারেন।',
      },
    },
  ],
  finalPrompt: {
    // The original Cambridge task-prompt wording, as supplied in the spec.
    title: { en: 'Your Turn — Write the Complete Report', bn: 'আপনার পালা — সম্পূর্ণ Report লিখুন' },
    instructions: {
      en: 'The charts below show the proportions of British students at one university in England who were able to speak other languages in addition to English, in 2000 and 2010. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      bn: 'নিচের chart-গুলো দেখায় England-এর একটা university-তে British student-দের proportion, যারা English-এর পাশাপাশি আরেকটা language বলতে পারতো, 2000 আর 2010 সালে। তথ্যগুলো বেছে নিয়ে আর main feature report করে summarise করুন, আর যেখানে প্রয়োজন সেখানে comparison করুন। অন্তত ১৫০ শব্দ লিখুন।',
    },
    minWords: 150,
    chartId: 'cambridge-11-t2-additional-languages',
  },
};
