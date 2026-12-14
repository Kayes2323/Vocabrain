import type { Lesson } from '../types';
import {
  CAMBRIDGE_9_T3_YEMEN_ITALY_POPULATION,
  YI_CROSS_COUNTRY_TASKS,
  YI_FORMATIVE_TEST,
  YI_INTERPRETATION_CHALLENGE,
  YI_INTRO_TASKS,
  YI_MAIN_FEATURE_TASKS,
  YI_PERCENTAGE_POINT_TASKS,
  YI_PROJECTION_LANGUAGE_TASKS,
  YI_READ_COUNTRY_TASKS,
  YI_WRITING_TASKS,
} from '../pie-charts';

/**
 * Pie Chart Mastery — Lesson 02: "Population Age Distribution — Yemen and
 * Italy". Cambridge IELTS 9 Academic, Test 3, Writing Task 1 (printed page
 * 76). Four pie charts: two countries x two years, where 2050 is a
 * PROJECTION, never confirmed data — a genuinely different skill from
 * Lesson 01's single-year, three-chart comparison: this lesson adds
 * cross-country comparison AND historical-vs-projected comparison at once.
 * Reuses the same Mino AI chart-answer evaluator; no new evaluation engine.
 */
export const pieChartMasteryLesson2: Lesson = {
  id: 'pie-chart-yemen-italy-cambridge-9-t3',
  task: 'task1',
  moduleId: 'task1-visual-pie-charts',
  title: 'Population Age Distribution — Yemen and Italy',
  objective: {
    en: 'Read four related pie charts across two countries and two years (one historical, one projected): compare demographic patterns, use percentage points and projection language accurately, and write a complete, accurate Task 1 report from a real Cambridge IELTS chart.',
    bn: 'দুটো দেশ আর দুটো বছর (একটা historical, একটা projected) জুড়ে চারটা সম্পর্কিত pie chart পড়া: demographic pattern compare করা, percentage points আর projection language ঠিকভাবে ব্যবহার করা, আর একটা real Cambridge IELTS chart থেকে একটা সম্পূর্ণ, নির্ভুল Task 1 report লেখা।',
  },
  estMinutes: 50,
  steps: [
    // ---------------------------------------------------------------- 1. welcome
    {
      id: 'welcome',
      kind: 'intro',
      title: { en: 'Four Charts, Two Countries, Two Years', bn: 'চারটা Chart, দুটো দেশ, দুটো বছর' },
      trainerMessage: {
        en: "Welcome back to Pie Chart Mastery! Today's chart shows the age distribution of two very different countries — Yemen and Italy — in two different years: 2000, which is real historical data, and 2050, which is a projection, not a confirmed fact. You'll compare across countries AND across time at once. Let's start with what each chart actually represents.",
        bn: 'Pie Chart Mastery-তে আবার স্বাগতম! আজকের chart দুটো সম্পূর্ণ ভিন্ন দেশের — Yemen আর Italy — age distribution দেখাচ্ছে, দুটো ভিন্ন বছরে: 2000, যা real historical data, আর 2050, যা একটা projection, confirmed fact না। আপনি একসাথে দেশ আর সময়ের মধ্যে comparison করবেন। চলুন শুরু করি, প্রতিটা chart আসলে কী represent করে, তা দিয়ে।',
      },
    },

    // ---------------------------------------------------------------- 2. understand the visual
    {
      id: 'understand-visual',
      kind: 'guided',
      title: { en: 'What Each Chart Represents', bn: 'প্রতিটা Chart কী Represent করে' },
      trainerMessage: {
        en: 'প্রতিটি pie chart একটি দেশের মোট জনসংখ্যাকে ১০০% ধরে তিনটি বয়সের ভাগে ভাগ করেছে। এখানে ২০০০ সালের তথ্য বাস্তব historical data, কিন্তু ২০৫০ সালের তথ্য projection। অর্থাৎ ২০৫০ সালে বাস্তবে কী হবে, সেটি নিশ্চিতভাবে বলা হচ্ছে না; এটি পূর্বাভাস।',
        bn: 'প্রতিটি pie chart একটি দেশের মোট জনসংখ্যাকে ১০০% ধরে তিনটি বয়সের ভাগে ভাগ করেছে। এখানে ২০০০ সালের তথ্য বাস্তব historical data, কিন্তু ২০৫০ সালের তথ্য projection। অর্থাৎ ২০৫০ সালে বাস্তবে কী হবে, সেটি নিশ্চিতভাবে বলা হচ্ছে না; এটি পূর্বাভাস।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_9_T3_YEMEN_ITALY_POPULATION, tasks: YI_INTRO_TASKS },
    },

    // ---------------------------------------------------------------- 3. read each country
    {
      id: 'read-each-country',
      kind: 'guided',
      title: { en: 'Read Yemen and Italy Separately', bn: 'Yemen আর Italy আলাদাভাবে পড়ুন' },
      trainerMessage: {
        en: "Yemen 2000: children 50.1% (largest), working-age 46.3%, elderly 3.6%. Yemen 2050 (projected): working-age 57.3% (now largest), children 37.0%, elderly 5.7%. Italy 2000: working-age 61.6% (largest), elderly 24.1%, children 14.3%. Italy 2050 (projected): elderly 42.3%, working-age 46.2%, children 11.5%. Yemen's elderly share also rises — it doesn't get younger in every respect.",
        bn: "Yemen 2000: children 50.1% (largest), working-age 46.3%, elderly 3.6%। Yemen 2050 (projected): working-age 57.3% (এখন largest), children 37.0%, elderly 5.7%। Italy 2000: working-age 61.6% (largest), elderly 24.1%, children 14.3%। Italy 2050 (projected): elderly 42.3%, working-age 46.2%, children 11.5%। Yemen-এর elderly share-ও বাড়ে — এটা সব দিক থেকে কম বয়সী হয়ে যায় না।",
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_9_T3_YEMEN_ITALY_POPULATION, tasks: YI_READ_COUNTRY_TASKS },
    },

    // ---------------------------------------------------------------- 4. main features
    {
      id: 'main-features',
      kind: 'guided',
      title: { en: 'Identify the Main Features', bn: 'মূল Feature-গুলো চিহ্নিত করুন' },
      trainerMessage: {
        en: 'Four charts do not require four separate descriptive paragraphs. Find the big-picture features: who starts young, who starts old, and which direction the working-age share moves in each country.',
        bn: 'চারটা chart-এর জন্য চারটা আলাদা descriptive paragraph লাগে না। Big-picture feature খুঁজুন: কে কম বয়সী দিয়ে শুরু করে, কে বেশি বয়সী দিয়ে শুরু করে, আর প্রতিটা দেশে working-age share কোন দিকে যায়।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_9_T3_YEMEN_ITALY_POPULATION, tasks: YI_MAIN_FEATURE_TASKS },
    },

    // ---------------------------------------------------------------- 5. cross-country comparison
    {
      id: 'cross-country-comparison',
      kind: 'guided',
      title: { en: 'Compare Across Countries', bn: 'দেশের মধ্যে Comparison করুন' },
      trainerMessage: {
        en: 'একটি country-এর ২০০০ ও ২০৫০ তুলনা করলেই যথেষ্ট নয়। Yemen এবং Italy-এর মধ্যে একই age group-এর পার্থক্যও তুলে ধরতে হবে।',
        bn: 'একটি country-এর ২০০০ ও ২০৫০ তুলনা করলেই যথেষ্ট নয়। Yemen এবং Italy-এর মধ্যে একই age group-এর পার্থক্যও তুলে ধরতে হবে।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_9_T3_YEMEN_ITALY_POPULATION, tasks: YI_CROSS_COUNTRY_TASKS },
    },

    // ---------------------------------------------------------------- 6. percentage points
    {
      id: 'percentage-points',
      kind: 'guided',
      title: { en: 'Percentage-Point Differences', bn: 'Percentage-Point পার্থক্য' },
      trainerMessage: {
        en: 'Italy elderly: 42.3 − 24.1 = 18.2 percentage points. "The elderly share in Italy is projected to rise by 18.2 percentage points" is correct. Do not confuse this with an 18.2% relative increase, and never read it as a count of people.',
        bn: 'Italy elderly: 42.3 − 24.1 = 18.2 percentage points। "The elderly share in Italy is projected to rise by 18.2 percentage points" ঠিক। এটাকে 18.2% relative increase-এর সাথে গুলিয়ে ফেলবেন না, আর কখনো এটাকে মানুষের সংখ্যা হিসেবে পড়বেন না।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_9_T3_YEMEN_ITALY_POPULATION, tasks: YI_PERCENTAGE_POINT_TASKS },
      hint: {
        en: 'Percentages, percentage points and absolute population numbers are three different measurements. An 18.2-point rise is never "18.2 million more people" — the chart gives no population counts at all.',
        bn: 'Percentage, percentage point আর absolute population number তিনটা আলাদা measurement। 18.2-point rise কখনো "18.2 million more people" না — chart-এ কোনো population count নেই।',
      },
    },

    // ---------------------------------------------------------------- 7. actual data vs projections
    {
      id: 'projection-language',
      kind: 'guided',
      title: { en: 'Historical Data vs Projections', bn: 'Historical Data বনাম Projection' },
      trainerMessage: {
        en: 'For 2000, use: stood at, accounted for, represented, made up. For 2050, use: is projected to, is expected to, is forecast to, is predicted to. "In 2050, children definitely account for 37%" is wrong — 2050 is a projection, not observed data.',
        bn: '2000-এর জন্য ব্যবহার করুন: stood at, accounted for, represented, made up। 2050-এর জন্য ব্যবহার করুন: is projected to, is expected to, is forecast to, is predicted to। "In 2050, children definitely account for 37%" ভুল — 2050 একটা projection, observed data না।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_9_T3_YEMEN_ITALY_POPULATION, tasks: YI_PROJECTION_LANGUAGE_TASKS },
    },

    // ---------------------------------------------------------------- 8. overview training
    {
      id: 'overview-training',
      kind: 'review',
      title: { en: 'Build a Strong Overview', bn: 'একটা Strong Overview তৈরি করুন' },
      trainerMessage: {
        en: 'A weak overview just repeats the topic: "Overall, the charts show different age groups in two countries." A strong overview names the main contrast and the key demographic change directly.',
        bn: 'একটা দুর্বল overview শুধু topic repeat করে: "Overall, the charts show different age groups in two countries।" একটা strong overview মূল contrast আর key demographic change সরাসরি নাম করে।',
      },
      material: {
        type: 'text',
        paragraphs: [
          'Weak: "Overall, the charts show different age groups in two countries."',
          'Strong (Mino): "Overall, Yemen had a considerably younger population than Italy in 2000, and this contrast is expected to remain in 2050. While the proportion of working-age people is projected to increase in Yemen, Italy is expected to experience a marked rise in its elderly population."',
          { en: 'Why the strong version works: it identifies the main country contrast, describes the opposite working-age patterns, and highlights Italy\'s ageing population — without listing every percentage.', bn: 'Strong version কেন কাজ করে: এটা মূল country contrast চিহ্নিত করে, বিপরীত working-age pattern বর্ণনা করে, Italy-র ageing population তুলে ধরে — প্রতিটা percentage তালিকা না করে।' },
        ],
      },
    },

    // ---------------------------------------------------------------- 9. paragraph organisation
    {
      id: 'paragraph-organisation',
      kind: 'guided',
      title: { en: 'Organise by Country', bn: 'দেশ অনুযায়ী সাজান' },
      trainerMessage: {
        en: 'Recommended structure: Paragraph 1 Introduction, Paragraph 2 Overview, Paragraph 3 Yemen (all three age groups, 2000 and 2050), Paragraph 4 Italy (all three age groups, 2000 and 2050). This country-based grouping works because each country\'s three age groups add up to 100%. Grouping by age category instead can also work if the comparisons stay coherent.',
        bn: 'Recommended structure: Paragraph 1 Introduction, Paragraph 2 Overview, Paragraph 3 Yemen (তিনটা age group, 2000 আর 2050), Paragraph 4 Italy (তিনটা age group, 2000 আর 2050)। এই country-based grouping কাজ করে কারণ প্রতিটা দেশের তিনটা age group যোগ করলে 100% হয়। Age category অনুযায়ী grouping-ও কাজ করতে পারে যদি comparison coherent থাকে।',
      },
      material: {
        type: 'text',
        paragraphs: [
          { en: 'Paragraph 3 (Yemen): children 50.1% → 37.0%, working-age 46.3% → 57.3%, elderly 3.6% → 5.7%.', bn: 'Paragraph 3 (Yemen): children 50.1% → 37.0%, working-age 46.3% → 57.3%, elderly 3.6% → 5.7%।' },
          { en: 'Paragraph 4 (Italy): working-age 61.6% → 46.2%, elderly 24.1% → 42.3%, children 14.3% → 11.5%.', bn: 'Paragraph 4 (Italy): working-age 61.6% → 46.2%, elderly 24.1% → 42.3%, children 14.3% → 11.5%।' },
        ],
      },
    },

    // ---------------------------------------------------------------- 10-13. writing practice
    {
      id: 'write-introduction',
      kind: 'guided',
      title: { en: 'Write the Introduction', bn: 'Introduction লিখুন' },
      trainerMessage: {
        en: 'Name both countries, both years, and signal that 2050 is a projection. Useful vocabulary: age distribution, population structure, age group, projected figures, forecast.',
        bn: 'দুটো দেশের নাম, দুটো বছর, আর 2050 একটা projection তা signal করুন। কাজের vocabulary: age distribution, population structure, age group, projected figures, forecast।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_9_T3_YEMEN_ITALY_POPULATION, tasks: [YI_WRITING_TASKS[0]] },
    },
    {
      id: 'write-overview',
      kind: 'guided',
      title: { en: 'Write the Overview', bn: 'Overview লিখুন' },
      trainerMessage: {
        en: 'Cover the Yemen/Italy age contrast and the opposite working-age trend (or Italy\'s ageing pattern) — in two sentences, in English.',
        bn: 'Yemen/Italy age contrast আর opposite working-age trend (বা Italy-র ageing pattern) কভার করুন — দুই বাক্যে, English-এ।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_9_T3_YEMEN_ITALY_POPULATION, tasks: [YI_WRITING_TASKS[1]] },
    },
    {
      id: 'write-body-yemen',
      kind: 'guided',
      title: { en: 'Body Paragraph — Yemen', bn: 'Body Paragraph — Yemen' },
      trainerMessage: {
        en: 'Describe the child share in 2000, compare it with the working-age share, explain the projected shift by 2050, and mention the elderly group\'s small increase. Use past tense for 2000, projection language for 2050.',
        bn: '2000-এ child share বর্ণনা করুন, working-age share-এর সাথে তুলনা করুন, 2050-এ projected shift ব্যাখ্যা করুন, elderly group-এর ছোট increase উল্লেখ করুন। 2000-এর জন্য past tense, 2050-এর জন্য projection language ব্যবহার করুন।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_9_T3_YEMEN_ITALY_POPULATION, tasks: [YI_WRITING_TASKS[2]] },
    },
    {
      id: 'write-body-italy',
      kind: 'guided',
      title: { en: 'Body Paragraph — Italy', bn: 'Body Paragraph — Italy' },
      trainerMessage: {
        en: 'Describe the working-age group as largest in 2000, compare children and elderly, describe the projected rise in elderly people, and mention the decline in the working-age share.',
        bn: '2000-এ working-age group-কে largest হিসেবে বর্ণনা করুন, children আর elderly তুলনা করুন, elderly-র projected rise বর্ণনা করুন, working-age share-এর decline উল্লেখ করুন।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_9_T3_YEMEN_ITALY_POPULATION, tasks: [YI_WRITING_TASKS[3]] },
    },

    // ---------------------------------------------------------------- 14. model answer
    {
      id: 'model-answer',
      kind: 'review',
      title: { en: 'Mino Model Answer — Original Instructional Example', bn: 'Mino Model Answer — মূল Instructional উদাহরণ' },
      trainerMessage: {
        en: 'Compare this complete response with the four charts above. This is a Mino-authored teaching answer, not an official Cambridge response — use it to see how the parts fit together, never to copy word for word.',
        bn: 'উপরের চারটা chart-এর সাথে এই সম্পূর্ণ response-টা মিলিয়ে দেখুন। এটা Mino-র তৈরি একটা teaching answer, কোনো official Cambridge response না — এটা দিয়ে দেখুন অংশগুলো কীভাবে একসাথে ফিট হয়, হুবহু copy করার জন্য না।',
      },
      material: {
        type: 'text',
        paragraphs: [
          'The pie charts compare the age distribution of the populations of Yemen and Italy in 2000 and provide projections for 2050.',
          'Overall, Yemen had a considerably younger population than Italy in 2000, and this contrast is expected to remain in 2050. While the proportion of working-age people is projected to increase in Yemen, Italy is expected to experience a marked rise in its elderly population.',
          'In Yemen, children aged 0-14 accounted for the largest share in 2000, at 50.1%, followed closely by those aged 15-59, at 46.3%. Only 3.6% of the population were aged 60 or over. By 2050, however, the working-age group is projected to become the largest category, rising to 57.3%, while the proportion of children is expected to fall to 37%. The elderly share is also forecast to increase slightly, to 5.7%.',
          'Italy had a very different age profile. In 2000, the 15-59 group represented 61.6% of the population, compared with 24.1% for those aged 60 and above and 14.3% for children. By 2050, the elderly proportion is projected to rise substantially to 42.3%, while the working-age share is expected to decline to 46.2%. The proportion of children is also forecast to fall slightly, to 11.5%.',
          { en: 'Word count: 199 words. This is an original Mino model answer, not an official Cambridge response.', bn: 'Word count: ১৯৯ শব্দ। এটা একটা original Mino model answer, কোনো official Cambridge response না।' },
        ],
      },
    },

    // ---------------------------------------------------------------- 15. formative test (14 questions)
    {
      id: 'formative-test',
      kind: 'guided',
      title: { en: 'Formative Test — 14 Questions', bn: 'Formative Test — ১৪টা প্রশ্ন' },
      trainerMessage: {
        en: 'Answer in Bangla or English — these check your understanding of the charts, not your English writing.',
        bn: 'বাংলা বা English-এ উত্তর দিন — এগুলো আপনার chart বোঝার understanding check করছে, English writing না।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_9_T3_YEMEN_ITALY_POPULATION, tasks: YI_FORMATIVE_TEST },
    },

    // ---------------------------------------------------------------- 16. interpretation challenge
    {
      id: 'interpretation-challenge',
      kind: 'guided',
      title: { en: 'Data Interpretation Challenge', bn: 'Data Interpretation Challenge' },
      trainerMessage: {
        en: 'Six short-answer challenges — explain your reasoning, not just the figure.',
        bn: 'ছয়টা short-answer challenge — শুধু figure না, আপনার reasoning-ও ব্যাখ্যা করুন।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_9_T3_YEMEN_ITALY_POPULATION, tasks: YI_INTERPRETATION_CHALLENGE },
    },

    // ---------------------------------------------------------------- 17. vocabulary and grammar
    {
      id: 'vocabulary-grammar',
      kind: 'explain',
      title: { en: 'Vocabulary and Grammar Focus', bn: 'Vocabulary ও Grammar Focus' },
      trainerMessage: {
        en: 'Key expressions: age distribution, demographic profile, projected, forecast, expected, rise/grow/increase, decline/fall/decrease, whereas, while, by contrast. Common correction: "People age 60 above was 24.1%" is wrong — say "People aged 60 and over accounted for 24.1%."',
        bn: 'Key expression: age distribution, demographic profile, projected, forecast, expected, rise/grow/increase, decline/fall/decrease, whereas, while, by contrast। সাধারণ correction: "People age 60 above was 24.1%" ভুল — বলুন "People aged 60 and over accounted for 24.1%."',
      },
      material: {
        type: 'vocab',
        items: [
          { phrase: 'age distribution / demographic profile', use: { en: 'Describing how a population splits across age groups.', bn: 'একটা population বিভিন্ন age group-এ কীভাবে ভাগ হয়েছে বর্ণনা করা।' } },
          { phrase: 'is projected to / is expected to / is forecast to', use: { en: 'Always used for the 2050 figures — never plain present/past tense, since 2050 hasn\'t happened.', bn: '2050-এর figure-এর জন্য সবসময় ব্যবহার করুন — কখনো plain present/past tense না, কারণ 2050 এখনো ঘটেনি।' } },
          { phrase: 'whereas / while / by contrast', use: { en: 'Signalling Yemen\'s rising working-age share against Italy\'s falling one.', bn: 'Yemen-এর বাড়তি working-age share আর Italy-র কমতি share-এর মধ্যে contrast signal করা।' } },
          { phrase: 'accounted for / represented / made up', use: { en: 'Reporting a 2000 (historical) share — "children accounted for 50.1%".', bn: '2000 সালের (historical) share report করা — "children accounted for 50.1%"।' } },
        ],
      },
    },

    // ---------------------------------------------------------------- 18. readiness
    {
      id: 'readiness',
      kind: 'independent',
      title: { en: 'Your Turn — Write the Full Report', bn: 'আপনার পালা — সম্পূর্ণ Report লিখুন' },
      trainerMessage: {
        en: 'এবার আপনি নিজে সম্পূর্ণ Task 1 report লিখুন। আপনার উত্তর অন্তত 150 শব্দের হতে হবে। প্রথমে Introduction, তারপর Overview, তারপর Yemen আর Italy-র জন্য আলাদা Body Paragraph লিখুন। 2000-এর জন্য past tense আর 2050-এর জন্য projection language ব্যবহার করুন — আর absolute population number বানাবেন না, chart শুধু percentage share দেখায়। সময় ধরে practice করতে চাইলে 20 মিনিট ব্যবহার করতে পারেন।',
        bn: 'এবার আপনি নিজে সম্পূর্ণ Task 1 report লিখুন। আপনার উত্তর অন্তত 150 শব্দের হতে হবে। প্রথমে Introduction, তারপর Overview, তারপর Yemen আর Italy-র জন্য আলাদা Body Paragraph লিখুন। 2000-এর জন্য past tense আর 2050-এর জন্য projection language ব্যবহার করুন — আর absolute population number বানাবেন না, chart শুধু percentage share দেখায়। সময় ধরে practice করতে চাইলে 20 মিনিট ব্যবহার করতে পারেন।',
      },
    },
  ],
  finalPrompt: {
    // Mino's own standard Task 1 instruction wording, matching the real Cambridge task's subject.
    title: { en: 'Your Turn — Write the Complete Report', bn: 'আপনার পালা — সম্পূর্ণ Report লিখুন' },
    instructions: {
      en: 'The pie charts below compare the age distribution of the populations of Yemen and Italy in 2000 and provide projections for 2050. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      bn: 'নিচের pie chart-গুলো Yemen আর Italy-র জনসংখ্যার age distribution তুলনা করে 2000 সালে, আর 2050-এর জন্য projection দেয়। তথ্যগুলো বেছে নিয়ে আর main feature report করে summarise করুন, আর যেখানে প্রয়োজন সেখানে comparison করুন। অন্তত ১৫০ শব্দ লিখুন।',
    },
    minWords: 150,
    chartId: 'cambridge-9-t3-yemen-italy-population',
  },
};
