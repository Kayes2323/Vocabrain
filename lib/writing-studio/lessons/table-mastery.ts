import type { Lesson } from '../types';
import {
  CAMBRIDGE_7_T1_CONSUMER_SPENDING,
  TM_BODY_PRACTICE_TASKS,
  TM_COLUMN_TASKS,
  TM_EXPLORE_TASKS,
  TM_ROW_TASKS,
  TM_SELECTION_TASKS,
  TM_UNDERSTAND_TASKS,
  TM_UNSUPPORTED_TASKS,
  TM_WRITING_TASKS,
} from '../tables';

/**
 * Tables Mastery — Lesson 01: "Reading and Comparing Data in Tables".
 * Cambridge IELTS 7 Academic, Test 1, Writing Task 1 (consumer spending in
 * five countries, 2002). First lesson of a new course — Tables did not
 * previously have a built course lesson (TASK1_VISUALS['tables'] was an
 * honest preview). Reuses the same shared Mino AI chart-answer evaluator,
 * the same ChartAnalysisBoard/chart-board infrastructure, and the same
 * WSChart renderer (extended with a new 'table' dataset kind — see
 * components/writing-studio/WSChart.tsx) as every other Writing Studio
 * chart-type course; no new evaluation engine, no lesson-specific component.
 */
export const tableMasteryLesson: Lesson = {
  id: 'table-consumer-spending-cambridge-7-t1',
  task: 'task1',
  moduleId: 'task1-visual-tables',
  title: 'Reading and Comparing Data in Tables',
  objective: {
    en: 'Read a dense Task 1 table without describing every number: understand what is being measured, compare across rows and down columns, recognise the dominant and minor categories, select only the facts worth reporting, group information logically, and write a complete, accurate 150+ word report from a real Cambridge IELTS table.',
    bn: 'প্রতিটা সংখ্যা বর্ণনা না করে একটা dense Task 1 table পড়া: কী measure করা হচ্ছে বোঝা, row আর column-এ compare করা, dominant আর minor category চিহ্নিত করা, শুধু report করার মতো fact বেছে নেওয়া, তথ্য logically group করা, আর একটা real Cambridge IELTS table থেকে একটা সম্পূর্ণ, নির্ভুল 150+ শব্দের report লেখা।',
  },
  estMinutes: 50,
  steps: [
    // ---------------------------------------------------------------- 1. welcome
    {
      id: 'welcome',
      kind: 'intro',
      title: { en: 'Welcome to Tables', bn: 'Table-এ স্বাগতম' },
      trainerMessage: {
        en: "A table can look like a wall of numbers, but a good IELTS answer never describes every number in it. Today's table compares consumer spending in five countries across three categories in 2002. The real skill is finding the handful of comparisons that actually matter, and leaving the rest out.",
        bn: 'একটা table দেখতে সংখ্যার একটা দেয়ালের মতো লাগতে পারে, কিন্তু একটা ভালো IELTS answer কখনো এর প্রতিটা সংখ্যা বর্ণনা করে না। আজকের table পাঁচটা দেশের consumer spending compare করে, তিনটা category-তে, ২০০২ সালে। আসল skill হলো সেই কয়েকটা comparison খুঁজে বের করা যা আসলে গুরুত্বপূর্ণ, আর বাকিগুলো বাদ দেওয়া।',
      },
    },

    // ---------------------------------------------------------------- 2. understand the question
    {
      id: 'understand-question',
      kind: 'guided',
      title: { en: 'Understand the Question', bn: 'প্রশ্ন বোঝা' },
      trainerMessage: {
        en: 'Before reading any figures, be sure what the table measures, who is being compared, and what each number actually represents.',
        bn: 'কোনো figure পড়ার আগে, নিশ্চিত হোন table কী measure করছে, কাদের compare করা হচ্ছে, আর প্রতিটা সংখ্যা আসলে কী represent করে।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_7_T1_CONSUMER_SPENDING, tasks: TM_UNDERSTAND_TASKS },
      hint: {
        en: 'Every figure here is a percentage of that country\'s own total consumer expenditure — never an amount of money, and never a percentage of people.',
        bn: 'এখানে প্রতিটা figure সেই দেশের own total consumer expenditure-এর একটা percentage — কখনো টাকার amount না, কখনো মানুষের percentage না।',
      },
    },

    // ---------------------------------------------------------------- 3. explore the table
    {
      id: 'explore-table',
      kind: 'guided',
      title: { en: 'Explore the Table', bn: 'Table দেখুন' },
      trainerMessage: {
        en: 'Look at the full table above. Each row is one country; each column is one category. Reading across a row compares categories within one country; reading down a column compares countries within one category.',
        bn: 'উপরের পুরো table-টা দেখুন। প্রতিটা row একটা দেশ; প্রতিটা column একটা category। একটা row-এ পড়লে এক দেশের category-গুলো compare হয়; একটা column-এ পড়লে এক category-তে দেশগুলো compare হয়।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_7_T1_CONSUMER_SPENDING, tasks: TM_EXPLORE_TASKS },
    },

    // ---------------------------------------------------------------- 4. read across rows
    {
      id: 'read-rows',
      kind: 'guided',
      title: { en: 'Read Across Rows', bn: 'Row-এ পড়ুন' },
      trainerMessage: {
        en: 'Compare the three categories within one country at a time. Which category dominates? Which is smallest?',
        bn: 'একটা দেশের তিনটা category একসাথে compare করুন। কোন category সবচেয়ে বড়? কোনটা সবচেয়ে ছোট?',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_7_T1_CONSUMER_SPENDING, tasks: TM_ROW_TASKS },
    },

    // ---------------------------------------------------------------- 5. read down columns
    {
      id: 'read-columns',
      kind: 'guided',
      title: { en: 'Read Down Columns', bn: 'Column-এ পড়ুন' },
      trainerMessage: {
        en: 'Now compare the five countries within one category at a time — find the highest and lowest figure in each column.',
        bn: 'এখন একটা category-তে পাঁচটা দেশ compare করুন — প্রতিটা column-এ সবচেয়ে বেশি আর সবচেয়ে কম figure খুঁজুন।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_7_T1_CONSUMER_SPENDING, tasks: TM_COLUMN_TASKS },
    },

    // ---------------------------------------------------------------- 6. identify the main features
    {
      id: 'main-features',
      kind: 'explain',
      title: { en: 'Identify the Main Features', bn: 'Main Feature চিহ্নিত করুন' },
      trainerMessage: {
        en: 'A handful of patterns matter far more than any single figure.',
        bn: 'একমাত্র কয়েকটা pattern একটা single figure-এর থেকে অনেক বেশি গুরুত্বপূর্ণ।',
      },
      material: {
        type: 'text',
        paragraphs: [
          'Food/drinks/tobacco is the largest spending category in all five countries.',
          'Leisure/education is the smallest spending category in all five countries.',
          'Turkey has the highest food/drinks/tobacco figure (32.14%) and the highest leisure/education figure (4.35%).',
          'Italy has the highest clothing/footwear figure (9.00%).',
          'Sweden records the lowest figures for both food/drinks/tobacco (15.77%) and clothing/footwear (5.40%).',
          { en: 'These five sentences are more useful in a 150-word report than listing all fifteen individual table values, because they describe patterns across the whole table rather than isolated numbers.', bn: 'এই পাঁচটা বাক্য একটা ১৫০-শব্দের report-এ পুরো ১৫টা individual table value তালিকা করার থেকে বেশি কাজের, কারণ এগুলো পুরো table-এর pattern বর্ণনা করে, বিচ্ছিন্ন সংখ্যা না।' },
        ],
      },
    },

    // ---------------------------------------------------------------- 7. data-selection challenge
    {
      id: 'data-selection',
      kind: 'guided',
      title: { en: 'Data Selection Challenge', bn: 'Data Selection Challenge' },
      trainerMessage: {
        en: 'Not every true fact belongs in your report. Decide which of these are worth including, which are too minor on their own, which would be repeating yourself, and which are a wrong way to use the table.',
        bn: 'প্রতিটা সত্য fact আপনার report-এ থাকার যোগ্য না। ঠিক করুন কোনগুলো include করার যোগ্য, কোনগুলো একা অনেক ছোট, কোনগুলো repeat করা হবে, আর কোনগুলো table ব্যবহারের ভুল পদ্ধতি।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_7_T1_CONSUMER_SPENDING, tasks: TM_SELECTION_TASKS },
    },

    // ---------------------------------------------------------------- 8. grouping information
    {
      id: 'grouping',
      kind: 'explain',
      title: { en: 'Grouping Information', bn: 'তথ্য Group করা' },
      trainerMessage: {
        en: 'One defensible way to organise two body paragraphs: Body Paragraph 1 covers food/drinks/tobacco, naming the countries with the strongest and weakest figures; Body Paragraph 2 covers clothing/footwear and leisure/education, highlighting their own highest and lowest values. This is one effective strategy, not the only acceptable one — a grouping by country, rather than by category, can also work well.',
        bn: 'দুটো body paragraph organise করার একটা defensible উপায়: Body Paragraph 1-এ food/drinks/tobacco কভার করুন, সবচেয়ে বেশি আর সবচেয়ে কম figure-এর দেশের নাম বলে; Body Paragraph 2-এ clothing/footwear আর leisure/education কভার করুন, তাদের নিজ নিজ highest আর lowest value তুলে ধরে। এটা একটা কাজের strategy, একমাত্র গ্রহণযোগ্য উপায় না — দেশ অনুযায়ী group করাও ভালো কাজ করতে পারে।',
      },
      material: {
        type: 'text',
        paragraphs: [
          'Body Paragraph 1 — Food/drinks/tobacco: the category every country spends most on; name Turkey (highest) and Sweden (lowest).',
          'Body Paragraph 2 — Clothing/footwear and leisure/education: name Italy (highest clothing/footwear) and Spain (lowest leisure/education).',
          { en: 'Alternative grouping: Body Paragraph 1 could instead cover Turkey and Ireland (the two countries with the highest food/drinks/tobacco spending), Body Paragraph 2 the other three — this is also a logically defensible plan.', bn: 'Alternative grouping: Body Paragraph 1-এ Turkey আর Ireland (সবচেয়ে বেশি food/drinks/tobacco spending-এর দুই দেশ) কভার করা যেতে পারে, Body Paragraph 2-এ বাকি তিনটা — এটাও একটা logically defensible plan।' },
        ],
      },
    },

    // ---------------------------------------------------------------- 9. introduction
    {
      id: 'write-introduction',
      kind: 'guided',
      title: { en: 'Write the Introduction', bn: 'Introduction লিখুন' },
      trainerMessage: {
        en: 'Paraphrase accurately: table (not graph), consumer expenditure (spending), five countries, three categories, 2002.',
        bn: 'নির্ভুলভাবে paraphrase করুন: table (graph না), consumer expenditure (spending), পাঁচ দেশ, তিন category, ২০০২।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_7_T1_CONSUMER_SPENDING, tasks: [TM_WRITING_TASKS[0]] },
    },

    // ---------------------------------------------------------------- 10. overview
    {
      id: 'write-overview',
      kind: 'guided',
      title: { en: 'Write the Overview', bn: 'Overview লিখুন' },
      trainerMessage: {
        en: 'Summarise the two most important overall patterns in one or two sentences — not a list of figures.',
        bn: 'দুটো সবচেয়ে গুরুত্বপূর্ণ overall pattern এক বা দুই বাক্যে summarise করুন — figure-এর তালিকা না।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_7_T1_CONSUMER_SPENDING, tasks: [TM_WRITING_TASKS[1]] },
    },

    // ---------------------------------------------------------------- 11. comparison language
    {
      id: 'comparison-language',
      kind: 'explain',
      title: { en: 'Comparison Language', bn: 'Comparison-এর ভাষা' },
      trainerMessage: {
        en: 'Natural expressions for comparing figures across a table, used correctly in context — not memorised in isolation.',
        bn: 'Table-এর figure compare করার natural expression, context-এ ঠিকভাবে ব্যবহার করা — আলাদাভাবে মুখস্থ করা না।',
      },
      material: {
        type: 'vocab',
        items: [
          { phrase: 'accounted for / represented', use: { en: '"Food/drinks/tobacco accounted for 32.14% of Turkey\'s expenditure."', bn: '"Food/drinks/tobacco accounted for 32.14% of Turkey\'s expenditure." — একটা share report করতে।' } },
          { phrase: 'the highest proportion / the lowest figure', use: { en: '"Turkey recorded the highest proportion of spending on food/drinks/tobacco."', bn: 'কোন দেশের figure সবচেয়ে বেশি বা কম তা বলতে।' } },
          { phrase: 'considerably higher than / slightly lower than', use: { en: '"Italy\'s clothing/footwear figure was considerably higher than Sweden\'s."', bn: 'দুটো figure-এর মধ্যে পার্থক্যের আকার বোঝাতে।' } },
          { phrase: 'whereas / compared with', use: { en: '"Turkey spent 32.14% on food, whereas Sweden spent just 15.77%."', bn: 'দুটো figure contrast করতে।' } },
          { phrase: 'respectively', use: { en: '"Ireland and Turkey recorded 28.91% and 32.14% respectively" — figures listed in the same order as the countries named.', bn: 'দেশের নামের ক্রম অনুযায়ী figure তালিকা করতে।' } },
          { phrase: 'approximately / just over / just under', use: { en: '"Italy spent just over 16% on food/drinks/tobacco."', bn: 'একটা সংখ্যার কাছাকাছি বোঝাতে।' } },
        ],
      },
    },

    // ---------------------------------------------------------------- 12. guided body-paragraph practice
    {
      id: 'body-paragraph-practice',
      kind: 'guided',
      title: { en: 'Guided Body Paragraph Practice', bn: 'Body Paragraph Practice' },
      trainerMessage: {
        en: 'Spot the mistake in each of these student sentences — reversed figures, mismatched categories, treating a percentage as money, and figures attached to the wrong country.',
        bn: 'এই student sentence-গুলোর প্রতিটায় ভুল খুঁজুন — উল্টো figure, ভুল category মিলানো, percentage-কে টাকা ভাবা, আর ভুল দেশের সাথে figure জোড়া।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_7_T1_CONSUMER_SPENDING, tasks: TM_BODY_PRACTICE_TASKS },
    },

    // ---------------------------------------------------------------- 13. model answer
    {
      id: 'model-answer',
      kind: 'review',
      title: { en: 'MINO Model Answer — Original Teaching Example', bn: 'MINO Model Answer — মূল Teaching উদাহরণ' },
      trainerMessage: {
        en: 'Compare this complete response with the table above. This is a Mino-authored teaching answer, not an official Cambridge response, and it does not guarantee any particular IELTS band.',
        bn: 'উপরের table-এর সাথে এই সম্পূর্ণ response-টা মিলিয়ে দেখুন। এটা Mino-র তৈরি একটা teaching answer, কোনো official Cambridge response না, আর এটা কোনো নির্দিষ্ট IELTS band guarantee করে না।',
      },
      material: {
        type: 'text',
        paragraphs: [
          'The table shows the percentage of national consumer expenditure spent on three categories — food/drinks/tobacco, clothing/footwear, and leisure/education — in five countries in 2002.',
          'Overall, food/drinks/tobacco accounted for the largest share of spending in every country, whereas leisure/education consistently represented the smallest proportion. Turkey recorded the highest figures for both of these categories, while Sweden\'s figures were among the lowest.',
          'Looking first at food/drinks/tobacco, Turkey spent the highest proportion of its national expenditure on this category, at 32.14%, followed by Ireland at 28.91%. By contrast, Sweden spent considerably less, at just 15.77%, with Spain and Italy in between, at 18.80% and 16.36% respectively.',
          'Turning to the remaining two categories, Italy recorded the highest proportion spent on clothing/footwear, at 9.00%, compared with Sweden\'s lowest figure of 5.40%; Ireland\'s figure of 6.43% was also relatively low, close to Turkey\'s 6.63%. For leisure/education, Turkey again recorded the highest proportion, at 4.35%, whereas Spain\'s figure of 1.98% was the lowest of the five countries, with Italy and Sweden recording broadly similar figures of 3.20% and 3.22%.',
          { en: 'Word count: 172 words. Notice the grouping: the first body paragraph covers food/drinks/tobacco alone (the dominant category in every country), the second covers the two smaller categories together — and notice that no sentence claims an actual amount of money was spent.', bn: 'Word count: ১৭১ শব্দ। Grouping লক্ষ্য করুন: প্রথম body paragraph একা food/drinks/tobacco কভার করে (প্রতি দেশের dominant category), দ্বিতীয়টা ছোট দুই category একসাথে কভার করে — আর লক্ষ্য করুন কোনো বাক্যেই actual টাকার amount দাবি করা হয়নি।' },
        ],
      },
    },

    // ---------------------------------------------------------------- 14. guided analysis of the model answer
    {
      id: 'model-answer-breakdown',
      kind: 'explain',
      title: { en: 'Guided Analysis of the Model Answer', bn: 'Model Answer-এর বিশ্লেষণ' },
      trainerMessage: {
        en: 'Breaking the model answer into its four parts, and why each one selects the information it does.',
        bn: 'Model answer-টা চারটা part-এ ভেঙে দেখা, আর কেন প্রতিটা part সেই তথ্যগুলো বেছে নিয়েছে।',
      },
      material: {
        type: 'text',
        paragraphs: [
          { en: 'Introduction (sentence 1): paraphrases the question — names the table, all three categories, all five countries (as "five countries," not listed one by one) and 2002. It adds no figures and no opinion.', bn: 'Introduction (বাক্য ১): প্রশ্ন paraphrase করে — table, তিনটা category, পাঁচটা দেশ ("five countries" বলে, একে একে তালিকা না করে) আর ২০০২ উল্লেখ করে। এতে কোনো figure বা মতামত নেই।' },
          { en: 'Overview (sentence 2): states the two biggest overall patterns — food/drinks/tobacco largest everywhere, leisure/education smallest everywhere — plus which country stands out on each side (Turkey highest, Sweden among the lowest), without yet giving exact figures.', bn: 'Overview (বাক্য ২): দুটো সবচেয়ে বড় overall pattern বলে — food/drinks/tobacco সবখানে সবচেয়ে বড়, leisure/education সবখানে সবচেয়ে ছোট — আর কোন দেশ কোন দিকে আলাদা (Turkey সবচেয়ে বেশি, Sweden সবচেয়ে কমের দিকে), এখনো exact figure না দিয়ে।' },
          { en: 'Body Paragraph 1: reports exact figures for food/drinks/tobacco across all five countries, since this is the dominant category everywhere and deserves its own full paragraph.', bn: 'Body Paragraph 1: food/drinks/tobacco-এর exact figure পাঁচটা দেশের জন্যই report করে, কারণ এটা সবখানে dominant category, তাই এর নিজের একটা পুরো paragraph প্রয়োজন।' },
          { en: 'Body Paragraph 2: groups the two smaller categories together and reports their own highest/lowest extremes, since neither alone needs a full paragraph.', bn: 'Body Paragraph 2: দুটো ছোট category একসাথে group করে, তাদের নিজ নিজ highest/lowest extreme report করে, কারণ একা কোনোটারই একটা পুরো paragraph প্রয়োজন নেই।' },
        ],
      },
    },

    // ---------------------------------------------------------------- 15. independent writing + readiness
    {
      id: 'readiness',
      kind: 'independent',
      title: { en: 'Your Turn — Write the Full Report', bn: 'আপনার পালা — সম্পূর্ণ Report লিখুন' },
      trainerMessage: {
        en: 'এবার আপনি নিজে সম্পূর্ণ Task 1 report লিখুন। আপনার উত্তর অন্তত 150 শব্দের হতে হবে। প্রথমে Introduction, তারপর Overview, তারপর দুটি Body Paragraph লিখুন। Food/drinks/tobacco-র dominant pattern প্রথমে cover করুন, তারপর বাকি দুটো category group করে লিখুন। কখনো figure-কে টাকার amount বলবেন না, আর figure-কে ভুল দেশের সাথে জোড়া দেবেন না। সময় ধরে practice করতে চাইলে 20 মিনিট ব্যবহার করতে পারেন।',
        bn: 'এবার আপনি নিজে সম্পূর্ণ Task 1 report লিখুন। আপনার উত্তর অন্তত 150 শব্দের হতে হবে। প্রথমে Introduction, তারপর Overview, তারপর দুটি Body Paragraph লিখুন। Food/drinks/tobacco-র dominant pattern প্রথমে cover করুন, তারপর বাকি দুটো category group করে লিখুন। কখনো figure-কে টাকার amount বলবেন না, আর figure-কে ভুল দেশের সাথে জোড়া দেবেন না। সময় ধরে practice করতে চাইলে 20 মিনিট ব্যবহার করতে পারেন।',
      },
    },
  ],
  finalPrompt: {
    // The original Cambridge task-prompt wording, as supplied in the spec.
    title: { en: 'Your Turn — Write the Complete Report', bn: 'আপনার পালা — সম্পূর্ণ Report লিখুন' },
    instructions: {
      en: 'The table below gives information on consumer spending on different items in five different countries in 2002. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      bn: 'নিচের table-এ পাঁচটা বিভিন্ন দেশে ২০০২ সালে বিভিন্ন item-এ consumer spending-এর তথ্য দেওয়া আছে। তথ্যগুলো বেছে নিয়ে আর main feature report করে summarise করুন, আর যেখানে প্রয়োজন সেখানে comparison করুন। অন্তত ১৫০ শব্দ লিখুন।',
    },
    minWords: 150,
    chartId: 'cambridge-7-t1-consumer-spending',
  },
};
