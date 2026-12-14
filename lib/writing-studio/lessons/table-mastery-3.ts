import type { Lesson } from '../types';
import {
  CAMBRIDGE_5_T4_UNDERGROUND_RAILWAYS,
  TM3_BODY_PRACTICE_TASKS,
  TM3_COLUMN_TASKS,
  TM3_EXPLORE_TASKS,
  TM3_REVERSAL_TASKS,
  TM3_SELECTION_TASKS,
  TM3_UNDERSTAND_TASKS,
  TM3_UNSUPPORTED_TASKS,
  TM3_WRITING_TASKS,
} from '../tables';

/**
 * Tables Mastery — Lesson 03: "Three Measures, One Table".
 * Cambridge IELTS 5 Academic, Test 4, Writing Task 1 (underground railway
 * systems in six cities: date opened, route length in km, passengers per
 * year in millions). Third lesson of the Tables course — Lesson 01 has one
 * measure per cell, Lesson 02 has two measures per row; this table has
 * THREE independent measures per row, teaching a skill neither earlier
 * lesson needed: reading each column separately before synthesising, and
 * recognising that the city leading one column (London on route length)
 * is not automatically the leader in another (Tokyo leads on passengers).
 * Reuses the same shared Mino AI chart-answer evaluator, the same
 * ChartAnalysisBoard/chart-board infrastructure, and the same WSChart/
 * WSTable renderer (extended with `plainNumberColumns` on ChartDataset so a
 * year column never gets a thousands separator — see
 * components/writing-studio/WSChart.tsx and lib/writing-studio/types.ts) as
 * every other Writing Studio chart-type course; no new evaluation engine,
 * no lesson-specific component.
 */
export const tableMasteryLesson3: Lesson = {
  id: 'table-underground-railways-cambridge-5-t4',
  task: 'task1',
  moduleId: 'task1-visual-tables',
  title: 'Three Measures, One Table',
  objective: {
    en: 'Read a table with three independent measures per row — when it opened, how long its route is, and how many passengers it carries — without assuming the leader in one column is the leader in another. Identify ranking reversals, separate genuinely supported comparisons from minor or invalid ones, avoid unsupported causal or efficiency claims, and write a complete, accurate 150+ word report from a real Cambridge IELTS table.',
    bn: 'একটা table পড়া যেখানে প্রতি row-এ তিনটা independent measure থাকে — কবে খোলা হয়েছে, route কত লম্বা, আর কত passenger বহন করে — একটা column-এ এগিয়ে থাকা মানে আরেকটায় এগিয়ে থাকা, এমন ধরে না নিয়ে। Ranking reversal চিহ্নিত করা, আসলেই supported comparison আর minor বা invalid comparison আলাদা করা, কারণ বা efficiency সম্পর্কে unsupported claim এড়ানো, আর একটা real Cambridge IELTS table থেকে একটা সম্পূর্ণ, নির্ভুল 150+ শব্দের report লেখা।',
  },
  estMinutes: 50,
  steps: [
    // ---------------------------------------------------------------- 1. welcome
    {
      id: 'welcome',
      kind: 'intro',
      title: { en: 'Three Numbers, One Row', bn: 'এক Row-এ তিনটা সংখ্যা' },
      trainerMessage: {
        en: "This table gives THREE separate figures for each city: when its underground system opened, how long its route is, and how many passengers it carries each year. The real skill today is reading each column on its own terms before deciding how the three connect — the city that leads one column is often not the city that leads another.",
        bn: 'এই table-এ প্রতিটা শহরের জন্য তিনটা আলাদা figure দেওয়া আছে: তার underground system কবে খোলা হয়েছে, route কত লম্বা, আর বছরে কত passenger বহন করে। আজকের আসল skill হলো তিনটা connect করার আগে প্রতিটা column তার নিজের মতো করে পড়া — এক column-এ এগিয়ে থাকা শহর প্রায়ই আরেক column-এ এগিয়ে থাকে না।',
      },
    },

    // ---------------------------------------------------------------- 2. understand the question
    {
      id: 'understand-question',
      kind: 'guided',
      title: { en: 'Understand the Question', bn: 'প্রশ্ন বোঝা' },
      trainerMessage: {
        en: 'Before reading any figures, be clear about what each of the three columns measures, and what unit each one uses.',
        bn: 'কোনো figure পড়ার আগে, পরিষ্কার হোন তিনটা column আসলে কী measure করে, আর প্রতিটায় কী unit ব্যবহার হয়েছে।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_5_T4_UNDERGROUND_RAILWAYS, tasks: TM3_UNDERSTAND_TASKS },
      hint: {
        en: 'The "Passengers per year" column is already in millions — 1,927 means 1,927 million, not 1,927 people. "Date opened" is a calendar year, not a count of years in operation.',
        bn: '"Passengers per year" column আগে থেকেই million-এ — ১৯২৭ মানে ১৯২৭ মিলিয়ন, ১৯২৭ মানুষ না। "Date opened" একটা সাল, operation-এর বছর সংখ্যা না।',
      },
    },

    // ---------------------------------------------------------------- 3. explore the table
    {
      id: 'explore-table',
      kind: 'guided',
      title: { en: 'Explore the Table', bn: 'Table দেখুন' },
      trainerMessage: {
        en: 'Look at the full table above. Each row is one city; this table has three columns of data per row.',
        bn: 'উপরের পুরো table-টা দেখুন। প্রতিটা row একটা শহর; এই table-এ প্রতি row-এ তিনটা column data আছে।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_5_T4_UNDERGROUND_RAILWAYS, tasks: TM3_EXPLORE_TASKS },
    },

    // ---------------------------------------------------------------- 4. read down each column
    {
      id: 'read-columns',
      kind: 'guided',
      title: { en: 'Read Down Each Column', bn: 'Column-এ পড়ুন' },
      trainerMessage: {
        en: 'Find the highest and lowest value in each column separately, one column at a time.',
        bn: 'একটা সময়ে একটা column ধরে, তার সবচেয়ে বেশি আর সবচেয়ে কম value খুঁজুন।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_5_T4_UNDERGROUND_RAILWAYS, tasks: TM3_COLUMN_TASKS },
    },

    // ---------------------------------------------------------------- 5. ranking reversals
    {
      id: 'ranking-reversals',
      kind: 'guided',
      title: { en: 'Ranking Reversals', bn: 'Ranking উল্টে যাওয়া' },
      trainerMessage: {
        en: 'Now compare the leaders you just found across columns — does the same city always win?',
        bn: 'এখন আপনি যে leader-গুলো খুঁজে পেয়েছেন সেগুলো column জুড়ে compare করুন — একই শহর কি সবসময় এগিয়ে?',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_5_T4_UNDERGROUND_RAILWAYS, tasks: TM3_REVERSAL_TASKS },
    },

    // ---------------------------------------------------------------- 6. identify the main features
    {
      id: 'main-features',
      kind: 'explain',
      title: { en: 'Identify the Main Features', bn: 'Main Feature চিহ্নিত করুন' },
      trainerMessage: {
        en: 'The single most important pattern in this table is that the longest-route city and the highest-passenger city are two different cities.',
        bn: 'এই table-এর সবচেয়ে গুরুত্বপূর্ণ pattern হলো, সবচেয়ে লম্বা route আর সবচেয়ে বেশি passenger-এর শহর দুইটা আলাদা।',
      },
      material: {
        type: 'text',
        paragraphs: [
          'London has both the oldest (1863) and the longest (394 km) underground system in the table, yet it is only the third-highest for passengers, at 775 million.',
          'Tokyo, with a shorter route (155 km) than both London and Paris, carries by far the most passengers of any city, at 1,927 million.',
          'Kyoto is the one city where the two measures genuinely agree: the shortest route (11 km) and the fewest passengers (45 million).',
          'Los Angeles has the newest system (2001) and one of the shortest routes (28 km), with a low passenger count (50 million) similar to Kyoto\'s.',
          { en: 'These four sentences describe the real structure of the table far better than listing all eighteen individual figures one by one.', bn: 'এই চারটা বাক্য টেবিলের আসল structure, ১৮টা individual figure একে একে তালিকা করার থেকে অনেক ভালোভাবে বর্ণনা করে।' },
        ],
      },
    },

    // ---------------------------------------------------------------- 7. data-selection challenge
    {
      id: 'data-selection',
      kind: 'guided',
      title: { en: 'Data Selection Challenge', bn: 'Data Selection Challenge' },
      trainerMessage: {
        en: 'Decide which of these are worth including, which are too minor on their own, and which are an invalid way to use the table.',
        bn: 'ঠিক করুন কোনগুলো include করার যোগ্য, কোনগুলো একা অনেক ছোট, আর কোনগুলো table ব্যবহারের ভুল পদ্ধতি।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_5_T4_UNDERGROUND_RAILWAYS, tasks: TM3_SELECTION_TASKS },
    },

    // ---------------------------------------------------------------- 8. grouping information
    {
      id: 'grouping',
      kind: 'explain',
      title: { en: 'Grouping Information', bn: 'তথ্য Group করা' },
      trainerMessage: {
        en: 'One defensible way to organise two body paragraphs: Body Paragraph 1 covers the central reversal (London\'s route versus Tokyo\'s passengers); Body Paragraph 2 covers the remaining four cities, grouped by how closely their route-length rank and passenger rank agree (Kyoto, where they fully agree, versus Paris, Washington DC and Los Angeles, where they do not).',
        bn: 'দুটো body paragraph organise করার একটা defensible উপায়: Body Paragraph 1-এ কেন্দ্রীয় reversal কভার করুন (London-এর route বনাম Tokyo-র passenger); Body Paragraph 2-এ বাকি চারটা শহর কভার করুন, route-rank আর passenger-rank কতটা মিলে তা অনুযায়ী group করে (Kyoto, যেখানে পুরোপুরি মিলে, বনাম Paris, Washington DC আর Los Angeles, যেখানে মিলে না)।',
      },
      material: {
        type: 'text',
        paragraphs: [
          'Body Paragraph 1 — the central reversal: London (longest route, 394 km, but only third for passengers, 775 million) versus Tokyo (a shorter 155 km route, but the highest passenger count, 1,927 million).',
          'Body Paragraph 2 — the remaining four cities, grouped by agreement: Kyoto (shortest route and fewest passengers — the one city where both measures agree) alongside Paris, Washington DC and Los Angeles, whose rankings on the two measures do not line up neatly.',
          { en: 'Alternative grouping: Body Paragraph 1 could instead cover every "Date opened" and "Kilometres of route" figure, Body Paragraph 2 every "Passengers per year" figure — this is also a logically defensible plan.', bn: 'Alternative grouping: Body Paragraph 1-এ সব "Date opened" আর "Kilometres of route" figure কভার করা যেতে পারে, Body Paragraph 2-এ সব "Passengers per year" figure — এটাও একটা logically defensible plan।' },
        ],
      },
    },

    // ---------------------------------------------------------------- 9. introduction
    {
      id: 'write-introduction',
      kind: 'guided',
      title: { en: 'Write the Introduction', bn: 'Introduction লিখুন' },
      trainerMessage: {
        en: 'Paraphrase accurately: table (not graph), all three measures, six cities.',
        bn: 'নির্ভুলভাবে paraphrase করুন: table (graph না), তিনটা measure-ই, ছয়টা শহর।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_5_T4_UNDERGROUND_RAILWAYS, tasks: [TM3_WRITING_TASKS[0]] },
    },

    // ---------------------------------------------------------------- 10. overview
    {
      id: 'write-overview',
      kind: 'guided',
      title: { en: 'Write the Overview', bn: 'Overview লিখুন' },
      trainerMessage: {
        en: 'Summarise the central ranking reversal in one or two sentences — not a list of every figure.',
        bn: 'কেন্দ্রীয় ranking reversal-টা এক বা দুই বাক্যে summarise করুন — প্রতিটা figure-এর তালিকা না।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_5_T4_UNDERGROUND_RAILWAYS, tasks: [TM3_WRITING_TASKS[1]] },
    },

    // ---------------------------------------------------------------- 11. comparison language
    {
      id: 'comparison-language',
      kind: 'explain',
      title: { en: 'Comparison Language', bn: 'Comparison-এর ভাষা' },
      trainerMessage: {
        en: 'Natural expressions for contrasting different measures of the same cities, used correctly in context — not memorised in isolation.',
        bn: 'একই শহরের ভিন্ন ভিন্ন measure contrast করার natural expression, context-এ ঠিকভাবে ব্যবহার করা — আলাদাভাবে মুখস্থ করা না।',
      },
      material: {
        type: 'vocab',
        items: [
          { phrase: 'despite having a shorter route', use: { en: '"Tokyo, despite having a shorter route than London, carried far more passengers."', bn: 'route ছোট হওয়া সত্ত্বেও passenger বেশি হওয়া বোঝাতে।' } },
          { phrase: 'carried by far the most/fewest', use: { en: '"Tokyo carried by far the most passengers of the six cities."', bn: 'একটা clear leader report করতে।' } },
          { phrase: 'the oldest/newest system', use: { en: '"London has the oldest system, while Los Angeles has the newest."', bn: 'opening date compare করতে।' } },
          { phrase: 'in contrast to / unlike', use: { en: '"In contrast to London\'s long route, Kyoto\'s was the shortest in the table."', bn: 'দুইটা শহরের একই measure contrast করতে।' } },
          { phrase: 'was the only city where X and Y agreed', use: { en: '"Kyoto was the only city where the shortest route and the lowest passenger count agreed."', bn: 'দুইটা ranking একমত হওয়া বোঝাতে।' } },
          { phrase: 'nearly X times', use: { en: '"Tokyo carried nearly twice as many passengers as Paris."', bn: 'দুইটা figure-এর মধ্যে multiplicative difference বোঝাতে।' } },
        ],
      },
    },

    // ---------------------------------------------------------------- 12. guided body-paragraph practice
    {
      id: 'body-paragraph-practice',
      kind: 'guided',
      title: { en: 'Guided Body Paragraph Practice', bn: 'Body Paragraph Practice' },
      trainerMessage: {
        en: 'Spot the mistake in each of these student sentences — confusing route length with passenger volume, dropping the "million" unit, mismatched cities, invented causes, and treating a date as an age.',
        bn: 'এই student sentence-গুলোর প্রতিটায় ভুল খুঁজুন — route length আর passenger volume গুলিয়ে ফেলা, "million" unit বাদ দেওয়া, ভুল শহর মিলানো, বানানো কারণ, আর একটা সালকে বয়স বলা।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_5_T4_UNDERGROUND_RAILWAYS, tasks: TM3_BODY_PRACTICE_TASKS },
    },

    // ---------------------------------------------------------------- 13. unsupported-claim guard
    {
      id: 'unsupported-claims',
      kind: 'guided',
      title: { en: 'What This Table Cannot Tell You', bn: 'এই Table যা বলতে পারে না' },
      trainerMessage: {
        en: 'A table of statistics describes what the numbers are — never why they are that way, and never a figure it does not directly state.',
        bn: 'একটা statistics-এর table সংখ্যাগুলো কী তা বর্ণনা করে — কেন সেগুলো তেমন তা কখনো না, আর সরাসরি না দেওয়া কোনো figure-ও না।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_5_T4_UNDERGROUND_RAILWAYS, tasks: TM3_UNSUPPORTED_TASKS },
    },

    // ---------------------------------------------------------------- 14. model answer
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
          'The table shows the date each underground railway system opened, the length of its route in kilometres, and the number of passengers it carries per year, in millions, for six cities around the world.',
          'Overall, London has both the oldest and the longest underground system of the six cities, yet it is not the one carrying the most passengers; that distinction belongs to Tokyo, whose route is considerably shorter but which transports by far the greatest number of people each year. Kyoto, by contrast, is the only city where the shortest route and the fewest passengers coincide.',
          'Looking first at the oldest and longest systems, London opened in 1863 with a 394-kilometre route, nearly twice the length of Paris\'s 199 kilometres, the next-oldest system, opened in 1900. Despite this, London carried only 775 million passengers per year, fewer than both Paris, with 1,191 million, and considerably fewer than Tokyo, which opened later, in 1927, with a much shorter 155-kilometre route, yet carried 1,927 million passengers, nearly two and a half times London\'s figure.',
          'Turning to the remaining three cities, Washington DC, Kyoto and Los Angeles all opened considerably more recently, between 1976 and 2001, and all three have relatively short routes of under 130 kilometres. Kyoto\'s system, the shortest of all at just 11 kilometres, also carried the fewest passengers, at 45 million, while Los Angeles, the newest system, carried a similarly low 50 million despite a slightly longer 28-kilometre route; Washington DC, with the longest route of these three at 126 kilometres, carried 144 million passengers, the highest of the three but still far below the figures for London, Paris or Tokyo.',
          { en: 'Word count: 273 words. Notice that the central contrast — London leading on age and route length, Tokyo leading on passengers despite a shorter route — is stated plainly in the overview and never confused in the body paragraphs, and that no sentence claims a cause for any of the differences or treats a date as a count of years.', bn: 'Word count: ২৭৩ শব্দ। লক্ষ্য করুন কেন্দ্রীয় contrast-টা — London age আর route length-এ এগিয়ে, Tokyo route ছোট হওয়া সত্ত্বেও passenger-এ এগিয়ে — overview-এ স্পষ্টভাবে বলা হয়েছে আর body paragraph-এ কখনো গুলিয়ে ফেলা হয়নি, আর কোনো বাক্যেই কোনো পার্থক্যের কারণ বলা হয়নি বা একটা সালকে বছরের সংখ্যা ধরা হয়নি।' },
        ],
      },
    },

    // ---------------------------------------------------------------- 15. guided analysis of the model answer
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
          { en: 'Introduction (sentence 1): paraphrases the question — names the table, all three measures (date, route length, passengers), the unit for passengers (millions), and all six cities (as "six cities," not listed one by one). It adds no figures and no opinion.', bn: 'Introduction (বাক্য ১): প্রশ্ন paraphrase করে — table, তিনটা measure (date, route length, passengers), passenger-এর unit (millions), ছয়টা শহর ("six cities" বলে, একে একে না করে) উল্লেখ করে। এতে কোনো figure বা মতামত নেই।' },
          { en: 'Overview (sentence 2): states the single most important pattern — London leads on age/route length but not passengers; Tokyo leads on passengers; Kyoto is the one city where the two measures agree — without yet breaking down every city.', bn: 'Overview (বাক্য ২): সবচেয়ে গুরুত্বপূর্ণ pattern বলে — London age/route length-এ এগিয়ে কিন্তু passenger-এ না; Tokyo passenger-এ এগিয়ে; Kyoto একমাত্র শহর যেখানে দুইটা measure একমত — এখনো প্রতিটা শহর আলাদাভাবে ভাঙা ছাড়াই।' },
          { en: 'Body Paragraph 1: reports exact figures for the two oldest/longest-route systems (London, Paris) and contrasts them directly with Tokyo\'s passenger lead, since this reversal is the table\'s central feature.', bn: 'Body Paragraph 1: দুইটা সবচেয়ে পুরনো/লম্বা-route system (London, Paris)-এর exact figure report করে আর Tokyo-র passenger lead-এর সাথে সরাসরি contrast করে, কারণ এই reversal-টা table-এর কেন্দ্রীয় feature।' },
          { en: 'Body Paragraph 2: groups the three newer, shorter-route cities together, reporting each one\'s figures while noting Kyoto as the single city where both measures genuinely agree.', bn: 'Body Paragraph 2: তিনটা নতুন, ছোট-route শহর একসাথে group করে, প্রতিটার figure report করে, সাথে Kyoto-কে একমাত্র শহর হিসেবে নোট করে যেখানে দুইটা measure সত্যিই একমত।' },
        ],
      },
    },

    // ---------------------------------------------------------------- 16. independent writing + readiness
    {
      id: 'readiness',
      kind: 'independent',
      title: { en: 'Your Turn — Write the Full Report', bn: 'আপনার পালা — সম্পূর্ণ Report লিখুন' },
      trainerMessage: {
        en: 'এবার আপনি নিজে সম্পূর্ণ Task 1 report লিখুন। আপনার উত্তর অন্তত 150 শব্দের হতে হবে। প্রথমে Introduction, তারপর Overview, তারপর দুটি Body Paragraph লিখুন। Route length আর passenger সংখ্যা কখনো গুলিয়ে ফেলবেন না, "million" unit বাদ দেবেন না, আর কোনো figure-এর কারণ invent করবেন না। সময় ধরে practice করতে চাইলে 20 মিনিট ব্যবহার করতে পারেন।',
        bn: 'এবার আপনি নিজে সম্পূর্ণ Task 1 report লিখুন। আপনার উত্তর অন্তত 150 শব্দের হতে হবে। প্রথমে Introduction, তারপর Overview, তারপর দুটি Body Paragraph লিখুন। Route length আর passenger সংখ্যা কখনো গুলিয়ে ফেলবেন না, "million" unit বাদ দেবেন না, আর কোনো figure-এর কারণ invent করবেন না। সময় ধরে practice করতে চাইলে 20 মিনিট ব্যবহার করতে পারেন।',
      },
    },
  ],
  finalPrompt: {
    // The original Cambridge task-prompt wording, standard Task 1 phrasing (not an original quoted question — not supplied for verification).
    title: { en: 'Your Turn — Write the Complete Report', bn: 'আপনার পালা — সম্পূর্ণ Report লিখুন' },
    instructions: {
      en: 'The table below gives information about the underground railway systems in six cities. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      bn: 'নিচের table-এ ছয়টা শহরের underground railway system সম্পর্কে তথ্য দেওয়া আছে। তথ্যগুলো বেছে নিয়ে আর main feature report করে summarise করুন, আর যেখানে প্রয়োজন সেখানে comparison করুন। অন্তত ১৫০ শব্দ লিখুন।',
    },
    minWords: 150,
    chartId: 'cambridge-5-t4-underground-railways',
  },
};
