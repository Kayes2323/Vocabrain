import type { Lesson } from '../types';
import {
  CAMBRIDGE_20_T1_NYC_MANHATTAN_POPULATION,
  CAMBRIDGE_20_T1_NYC_OTHER_DISTRICTS_POPULATION,
  CAMBRIDGE_20_T1_NYC_POPULATION_COMBINED,
  CAMBRIDGE_20_T1_NYC_TOTAL_POPULATION,
  TM4_BODY_PRACTICE_TASKS,
  TM4_CROSSCHECK_TASKS,
  TM4_EXPLORE_TABLE1_TASKS,
  TM4_EXPLORE_TABLE2_TASKS,
  TM4_EXPLORE_TABLE3_TASKS,
  TM4_REVERSAL_TASKS,
  TM4_SELECTION_TASKS,
  TM4_UNDERSTAND_TASKS,
  TM4_UNSUPPORTED_TASKS,
  TM4_WRITING_TASKS,
} from '../tables';

/**
 * Tables Mastery — Lesson 04: "Three Tables, One Story".
 * Cambridge IELTS 20 Academic, Test 1, Writing Task 1 (the total population
 * of New York City, 1800-2000, split across Manhattan and the other four
 * districts combined). Fourth lesson of the Tables course, and the first to
 * present THREE SEPARATE TABLES rather than one table with several columns
 * — the new skill is synthesising across tables: Table 2 (Manhattan) plus
 * Table 3 (the other four districts combined) always equals Table 1 (the
 * NYC total), and a falling PERCENTAGE SHARE does not always mean a falling
 * ABSOLUTE population (Manhattan's share falls every period, but its own
 * population only falls in the second period, having risen in the first).
 * Reuses the same shared Mino AI chart-answer evaluator, the same
 * ChartAnalysisBoard/chart-board infrastructure, and the same WSChart/
 * WSTable renderer as every other Writing Studio chart-type course; no new
 * evaluation engine, no lesson-specific component. The final independent
 * task uses a single consolidated table (CAMBRIDGE_20_T1_NYC_POPULATION_COMBINED)
 * holding the same figures as the three separate tables, since the Lesson
 * shape takes only one `finalPrompt.chartId`.
 */
export const tableMasteryLesson4: Lesson = {
  id: 'table-nyc-population-cambridge-20-t1',
  task: 'task1',
  moduleId: 'task1-visual-tables',
  title: 'Three Tables, One Story',
  objective: {
    en: 'Read three separate but related tables — a city total, one district\'s share of it, and the combined share of the rest — and synthesise across them: check that the parts add up to the whole, and tell apart a falling percentage share from a falling absolute population, which do not always move together. Avoid claims about individual districts the combined table cannot support, avoid unsupported causal claims, and write a complete, accurate 150+ word report from real Cambridge IELTS tables.',
    bn: 'তিনটা আলাদা কিন্তু সম্পর্কিত table পড়া — একটা শহরের total, তার একটা district-এর share, আর বাকি সবগুলোর মিলিত share — আর সেগুলো জুড়ে synthesise করা: অংশগুলো যোগ করে পুরোটা হয় কিনা check করা, আর percentage share কমে যাওয়া আর আসল population কমে যাওয়া — এই দুইটা সবসময় একসাথে হয় না, তা আলাদা করা। Combined table যা support করে না এমন individual district সম্পর্কে claim এড়ানো, unsupported causal claim এড়ানো, আর real Cambridge IELTS table থেকে একটা সম্পূর্ণ, নির্ভুল 150+ শব্দের report লেখা।',
  },
  estMinutes: 55,
  steps: [
    // ---------------------------------------------------------------- 1. welcome
    {
      id: 'welcome',
      kind: 'intro',
      title: { en: 'Three Tables, Not One', bn: 'তিনটা Table, একটা না' },
      trainerMessage: {
        en: 'This question gives you THREE separate tables, not one big table — the total population of New York City, Manhattan\'s own population, and the combined population of the other four districts. The real skill today is checking that the parts add up to the whole, and noticing that a falling SHARE of the city is not the same thing as a falling POPULATION.',
        bn: 'এই প্রশ্নে আপনাকে তিনটা আলাদা table দেওয়া হয়েছে, একটা বড় table না — New York City-র total population, Manhattan-এর নিজের population, আর বাকি চার district মিলিয়ে population। আজকের আসল skill হলো অংশগুলো যোগ করে পুরোটা হয় কিনা check করা, আর খেয়াল করা যে শহরের একটা SHARE কমে যাওয়া আর আসল POPULATION কমে যাওয়া একই কথা না।',
      },
    },

    // ---------------------------------------------------------------- 2. understand the question
    {
      id: 'understand-question',
      kind: 'guided',
      title: { en: 'Understand the Question', bn: 'প্রশ্ন বোঝা' },
      trainerMessage: {
        en: 'Before reading any figures, be clear about what each of the three tables measures, and how they relate to each other. The figures of all three tables are shown together below, so you can see them side by side.',
        bn: 'কোনো figure পড়ার আগে, পরিষ্কার হোন তিনটা table আসলে কী measure করে, আর তাদের মধ্যে সম্পর্ক কী। তিনটা table-এর figure নিচে একসাথে দেখানো হয়েছে, যাতে পাশাপাশি দেখতে পারেন।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_20_T1_NYC_POPULATION_COMBINED, tasks: TM4_UNDERSTAND_TASKS },
      hint: {
        en: 'Read the column headings of the table below. Each group of columns comes from a different one of the three tables in the question. Compare the figures in one year across those columns.',
        bn: 'নিচের table-এর column heading পড়ুন। প্রতিটা column-গুচ্ছ প্রশ্নের তিনটা table-এর আলাদা একটা থেকে এসেছে। একই বছরের figure-গুলো ওই column জুড়ে তুলনা করুন।',
      },
    },

    // ---------------------------------------------------------------- 3. explore table 1
    {
      id: 'explore-table1',
      kind: 'guided',
      title: { en: 'Explore Table 1: The City Total', bn: 'Table 1: শহরের Total' },
      trainerMessage: {
        en: 'Look at Table 1 above — the total population of New York City as a whole.',
        bn: 'উপরের Table 1 দেখুন — New York City-র পুরো total population।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_20_T1_NYC_TOTAL_POPULATION, tasks: TM4_EXPLORE_TABLE1_TASKS },
    },

    // ---------------------------------------------------------------- 4. explore table 2
    {
      id: 'explore-table2',
      kind: 'guided',
      title: { en: 'Explore Table 2: Manhattan', bn: 'Table 2: Manhattan' },
      trainerMessage: {
        en: 'Now Table 2 — Manhattan\'s own population and its share of the city total.',
        bn: 'এবার Table 2 — Manhattan-এর নিজের population আর শহরের total-এ তার share।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_20_T1_NYC_MANHATTAN_POPULATION, tasks: TM4_EXPLORE_TABLE2_TASKS },
    },

    // ---------------------------------------------------------------- 5. explore table 3
    {
      id: 'explore-table3',
      kind: 'guided',
      title: { en: 'Explore Table 3: The Other Four Districts', bn: 'Table 3: বাকি চার District' },
      trainerMessage: {
        en: 'Finally, Table 3 — the combined population of Brooklyn, the Bronx, Queens and Staten Island.',
        bn: 'সবশেষে Table 3 — Brooklyn, Bronx, Queens আর Staten Island মিলিয়ে combined population।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_20_T1_NYC_OTHER_DISTRICTS_POPULATION, tasks: TM4_EXPLORE_TABLE3_TASKS },
    },

    // ---------------------------------------------------------------- 6. cross-table arithmetic check
    {
      id: 'cross-table-check',
      kind: 'guided',
      title: { en: 'Do the Parts Add Up to the Whole?', bn: 'অংশগুলো যোগ করলে কি পুরোটা হয়?' },
      trainerMessage: {
        en: 'Using the combined view below, check that Manhattan\'s figure plus the other districts\' figure equals the NYC total, for each year.',
        bn: 'নিচের combined view ব্যবহার করে, check করুন Manhattan-এর figure আর বাকি district-এর figure যোগ করলে প্রতি সালে NYC total হয় কিনা।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_20_T1_NYC_POPULATION_COMBINED, tasks: TM4_CROSSCHECK_TASKS },
    },

    // ---------------------------------------------------------------- 7. the share-vs-population reversal (explain)
    {
      id: 'share-vs-population',
      kind: 'explain',
      title: { en: 'Share Is Not the Same as Population', bn: 'Share মানে Population না' },
      trainerMessage: {
        en: 'Manhattan\'s share of the city fell in every single period. Manhattan\'s actual population did not.',
        bn: 'Manhattan-এর শহরের share প্রতি periodeই কমেছে। Manhattan-এর আসল population তা করেনি।',
      },
      material: {
        type: 'text',
        paragraphs: [
          'Manhattan\'s percentage share of New York City\'s total population fell continuously across the whole period: 76% in 1800, 54% in 1900, and just 19% in 2000.',
          'Manhattan\'s actual population did NOT fall continuously. It rose sharply from 60,515 in 1800 to 1,850,093 in 1900, and only fell — from 1,850,093 to 1,538,096 — between 1900 and 2000.',
          'The other four districts combined moved the opposite way on both measures at once: their share rose every period (24% to 46% to 81%), and so did their actual population (18,701 to 1,587,109 to 6,471,089).',
          { en: 'This single contrast — one measure monotonic, the other not, for the same district — is the central feature of these three tables.', bn: 'এই একটা contrast — একই district-এর একটা measure সবসময় একদিকে যায়, আরেকটা না — এই তিনটা table-এর সবচেয়ে গুরুত্বপূর্ণ feature।' },
        ],
      },
    },

    // ---------------------------------------------------------------- 8. data-selection challenge
    {
      id: 'data-selection',
      kind: 'guided',
      title: { en: 'Data Selection Challenge', bn: 'Data Selection Challenge' },
      trainerMessage: {
        en: 'Decide which of these are worth including, which are too minor on their own, and which are an invalid way to use the tables.',
        bn: 'ঠিক করুন কোনগুলো include করার যোগ্য, কোনগুলো একা অনেক ছোট, আর কোনগুলো table ব্যবহারের ভুল পদ্ধতি।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_20_T1_NYC_POPULATION_COMBINED, tasks: TM4_SELECTION_TASKS },
    },

    // ---------------------------------------------------------------- 9. grouping information
    {
      id: 'grouping',
      kind: 'explain',
      title: { en: 'Grouping Information', bn: 'তথ্য Group করা' },
      trainerMessage: {
        en: 'One defensible way to organise two body paragraphs: Body Paragraph 1 covers 1800 and 1900 (Manhattan still the majority, but its share already falling); Body Paragraph 2 covers 1900 to 2000 (the reversal completes — Manhattan a small minority, the other districts the large majority).',
        bn: 'দুটো body paragraph organise করার একটা defensible উপায়: Body Paragraph 1-এ ১৮০০ আর ১৯০০ কভার করুন (Manhattan তখনও majority, কিন্তু share ইতিমধ্যে কমছে); Body Paragraph 2-এ ১৯০০ থেকে ২০০০ কভার করুন (reversal সম্পূর্ণ হয় — Manhattan ছোট minority, বাকি district বড় majority)।',
      },
      material: {
        type: 'text',
        paragraphs: [
          'Body Paragraph 1 — 1800 to 1900: Manhattan remained the majority (76% falling to 54%) even as its absolute population grew enormously, while the other four districts, though still the minority, grew from 18,701 to 1,587,109.',
          'Body Paragraph 2 — 1900 to 2000: the reversal completes — Manhattan\'s share falls to just 19% even though its population only fell slightly, while the other four districts come to hold 81% of a far larger city, reaching 6,471,089 people.',
          { en: 'Alternative grouping: Body Paragraph 1 could instead cover Manhattan across all three years, Body Paragraph 2 the other four districts across all three years — also a logically defensible plan.', bn: 'Alternative grouping: Body Paragraph 1-এ Manhattan-কে তিনটা সালেই কভার করা যেতে পারে, Body Paragraph 2-এ বাকি চার district-কে তিনটা সালেই — এটাও একটা logically defensible plan।' },
        ],
      },
    },

    // ---------------------------------------------------------------- 10. introduction
    {
      id: 'write-introduction',
      kind: 'guided',
      title: { en: 'Write the Introduction', bn: 'Introduction লিখুন' },
      trainerMessage: {
        en: 'Paraphrase accurately: tables (not one table), the city total, Manhattan, the other four districts combined, 1800 to 2000.',
        bn: 'নির্ভুলভাবে paraphrase করুন: tables (একটা table না), শহরের total, Manhattan, বাকি চার district মিলিয়ে, ১৮০০ থেকে ২০০০।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_20_T1_NYC_POPULATION_COMBINED, tasks: [TM4_WRITING_TASKS[0]] },
    },

    // ---------------------------------------------------------------- 11. overview
    {
      id: 'write-overview',
      kind: 'guided',
      title: { en: 'Write the Overview', bn: 'Overview লিখুন' },
      trainerMessage: {
        en: 'Summarise the central reversal — the city\'s overall growth, and the shift in balance between Manhattan and the other districts — in one or two sentences.',
        bn: 'কেন্দ্রীয় reversal-টা — শহরের overall growth, আর Manhattan আর বাকি district-এর মধ্যে balance-এর shift — এক বা দুই বাক্যে summarise করুন।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_20_T1_NYC_POPULATION_COMBINED, tasks: [TM4_WRITING_TASKS[1]] },
    },

    // ---------------------------------------------------------------- 12. comparison language
    {
      id: 'comparison-language',
      kind: 'explain',
      title: { en: 'Comparison Language', bn: 'Comparison-এর ভাষা' },
      trainerMessage: {
        en: 'Natural expressions for describing a share-vs-population contrast and a reversal over time, used correctly in context — not memorised in isolation.',
        bn: 'Share-বনাম-population contrast আর সময়ের সাথে একটা reversal বর্ণনা করার natural expression, context-এ ঠিকভাবে ব্যবহার করা — আলাদাভাবে মুখস্থ করা না।',
      },
      material: {
        type: 'vocab',
        items: [
          { phrase: 'accounted for the majority/minority of', use: { en: '"Manhattan accounted for the majority of the city\'s population in 1800, but only a minority by 2000."', bn: 'একটা group majority বা minority হওয়া বোঝাতে।' } },
          { phrase: 'despite this fall in its share', use: { en: '"Despite this fall in its share, Manhattan\'s population continued to rise until 1900."', bn: 'share কমলেও population বাড়া বোঝাতে।' } },
          { phrase: 'a reversal in the balance between', use: { en: '"There was a complete reversal in the balance between Manhattan and the other four districts."', bn: 'দুইটা group-এর মধ্যে balance উল্টে যাওয়া বোঝাতে।' } },
          { phrase: 'together, X and Y made up the whole of', use: { en: '"Together, Manhattan and the other four districts made up the whole of New York City\'s population."', bn: 'দুইটা অংশ মিলে পুরোটা হওয়া বোঝাতে।' } },
          { phrase: 'rose/fell by a factor of', use: { en: '"Manhattan\'s population rose by a factor of over thirty between 1800 and 1900."', bn: 'একটা বড় multiplicative change বোঝাতে।' } },
        ],
      },
    },

    // ---------------------------------------------------------------- 13. guided body-paragraph practice
    {
      id: 'body-paragraph-practice',
      kind: 'guided',
      title: { en: 'Guided Body Paragraph Practice', bn: 'Body Paragraph Practice' },
      trainerMessage: {
        en: 'Spot the mistake in each of these student sentences — confusing a falling share with a falling population, mismatching a figure with the wrong table, claiming an individual district\'s figure the tables never give, inventing a cause, and misreading a percentage as a literal headcount.',
        bn: 'এই student sentence-গুলোর প্রতিটায় ভুল খুঁজুন — share কমা আর population কমা গুলিয়ে ফেলা, ভুল table-এর সাথে figure মেলানো, যা table দেয়নি এমন individual district-এর figure বলা, বানানো কারণ, আর percentage-কে আসল headcount ভাবা।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_20_T1_NYC_POPULATION_COMBINED, tasks: TM4_BODY_PRACTICE_TASKS },
    },

    // ---------------------------------------------------------------- 14. unsupported-claim guard
    {
      id: 'unsupported-claims',
      kind: 'guided',
      title: { en: 'What These Tables Cannot Tell You', bn: 'এই Tables যা বলতে পারে না' },
      trainerMessage: {
        en: 'These tables describe what the population figures are — never why they changed, and never a figure for one of the four combined districts individually.',
        bn: 'এই table-গুলো population figure কী তা বর্ণনা করে — কেন সেগুলো বদলেছে তা কখনো না, আর combined চার district-এর একটার individual figure-ও কখনো না।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_20_T1_NYC_POPULATION_COMBINED, tasks: TM4_UNSUPPORTED_TASKS },
    },

    // ---------------------------------------------------------------- 15. model answer
    {
      id: 'model-answer',
      kind: 'review',
      title: { en: 'MINO Model Answer — Original Teaching Example', bn: 'MINO Model Answer — মূল Teaching উদাহরণ' },
      trainerMessage: {
        en: 'Compare this complete response with the tables above. This is a Mino-authored teaching answer, not an official Cambridge response, and it does not guarantee any particular IELTS band.',
        bn: 'উপরের table-গুলোর সাথে এই সম্পূর্ণ response-টা মিলিয়ে দেখুন। এটা Mino-র তৈরি একটা teaching answer, কোনো official Cambridge response না, আর এটা কোনো নির্দিষ্ট IELTS band guarantee করে না।',
      },
      material: {
        type: 'text',
        paragraphs: [
          'The tables show the total population of New York City, and how that population was divided between Manhattan and the city\'s other four districts combined, Brooklyn, the Bronx, Queens and Staten Island, between 1800 and 2000.',
          'Overall, New York City\'s total population grew enormously over the two centuries, from just 79,216 in 1800 to over 8 million by 2000. However, Manhattan\'s share of that total fell continuously, from a clear majority in 1800 to a small minority in 2000, while the other four districts came to dominate the city\'s population by the end of the period.',
          'In 1800, Manhattan accounted for the large majority of New York City\'s population, with 60,515 people, or 76% of the city\'s 79,216 total, compared with just 18,701 people, or 24%, living in the other four districts combined. By 1900, the city\'s population had surged to 3,437,202, and although Manhattan\'s own population had grown more than thirtyfold, to 1,850,093, its share of the total had already slipped to 54%, with the other four districts now accounting for 1,587,109 people, or 46%.',
          'Between 1900 and 2000, this trend continued and the balance fully reversed. Manhattan\'s population actually fell slightly, to 1,538,096, equivalent to just 19% of the city\'s much larger total of 8,009,185, whereas the other four districts combined grew substantially further, to 6,471,089 people, or 81% of the total, making them by far the larger part of the city by the end of the period.',
          { en: 'Word count: 240 words. Notice that Manhattan\'s falling SHARE (76% to 54% to 19%) and its own rising-then-falling POPULATION (60,515 to 1,850,093 to 1,538,096) are kept clearly distinct throughout, that every year\'s two sub-figures are checked to add up to the city total, and that no sentence claims a cause for the reversal or a figure for any one of the four combined districts individually.', bn: 'Word count: ২৪০ শব্দ। লক্ষ্য করুন Manhattan-এর কমতে থাকা SHARE (৭৬% থেকে ৫৪% থেকে ১৯%) আর তার নিজের বেড়ে-পরে-কমা POPULATION (৬০,৫১৫ থেকে ১৮,৫০,০৯৩ থেকে ১৫,৩৮,০৯৬) পুরোটা জুড়ে আলাদা রাখা হয়েছে, প্রতি সালের দুইটা sub-figure যোগ করে শহরের total হয় কিনা check করা হয়েছে, আর কোনো বাক্যেই reversal-এর কারণ বা combined চার district-এর একটার individual figure বলা হয়নি।' },
        ],
      },
    },

    // ---------------------------------------------------------------- 16. guided analysis of the model answer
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
          { en: 'Introduction (sentence 1): paraphrases the question — names the NYC total, the Manhattan/other-districts split, all four other districts by name, and the 1800-2000 span. It adds no figures and no opinion.', bn: 'Introduction (বাক্য ১): প্রশ্ন paraphrase করে — NYC total, Manhattan/other-districts split, বাকি চার district নাম ধরে, আর ১৮০০-২০০০ সময়কাল উল্লেখ করে। এতে কোনো figure বা মতামত নেই।' },
          { en: 'Overview (sentence 2): states the single most important pattern — huge overall growth, alongside Manhattan\'s share falling from majority to minority — without yet breaking down each year.', bn: 'Overview (বাক্য ২): সবচেয়ে গুরুত্বপূর্ণ pattern বলে — বিশাল overall growth, সাথে Manhattan-এর share majority থেকে minority-তে কমে যাওয়া — এখনো প্রতি সাল আলাদাভাবে না ভেঙে।' },
          { en: 'Body Paragraph 1 (1800 to 1900): reports exact figures for both measures in the first period, making the share-vs-population distinction explicit even while Manhattan is still the majority.', bn: 'Body Paragraph 1 (১৮০০ থেকে ১৯০০): প্রথম period-এর দুইটা measure-এর exact figure report করে, Manhattan তখনও majority থাকলেও share-বনাম-population পার্থক্যটা স্পষ্ট করে।' },
          { en: 'Body Paragraph 2 (1900 to 2000): completes the reversal, reporting the final figures and stating plainly which group now holds the majority.', bn: 'Body Paragraph 2 (১৯০০ থেকে ২০০০): reversal সম্পূর্ণ করে, final figure report করে আর স্পষ্টভাবে বলে এখন কোন group majority-তে আছে।' },
        ],
      },
    },

    // ---------------------------------------------------------------- 17. independent writing + readiness
    {
      id: 'readiness',
      kind: 'independent',
      title: { en: 'Your Turn — Write the Full Report', bn: 'আপনার পালা — সম্পূর্ণ Report লিখুন' },
      trainerMessage: {
        en: 'এবার আপনি নিজে সম্পূর্ণ Task 1 report লিখুন। আপনার উত্তর অন্তত 150 শব্দের হতে হবে। প্রথমে Introduction, তারপর Overview, তারপর দুটি Body Paragraph লিখুন। Manhattan-এর share আর population কখনো গুলিয়ে ফেলবেন না, একটা individual district (যেমন Brooklyn একা) সম্পর্কে কোনো claim করবেন না, আর কোনো figure-এর কারণ invent করবেন না। সময় ধরে practice করতে চাইলে 20 মিনিট ব্যবহার করতে পারেন।',
        bn: 'এবার আপনি নিজে সম্পূর্ণ Task 1 report লিখুন। আপনার উত্তর অন্তত 150 শব্দের হতে হবে। প্রথমে Introduction, তারপর Overview, তারপর দুটি Body Paragraph লিখুন। Manhattan-এর share আর population কখনো গুলিয়ে ফেলবেন না, একটা individual district (যেমন Brooklyn একা) সম্পর্কে কোনো claim করবেন না, আর কোনো figure-এর কারণ invent করবেন না। সময় ধরে practice করতে চাইলে 20 মিনিট ব্যবহার করতে পারেন।',
      },
    },
  ],
  finalPrompt: {
    // The original Cambridge task-prompt wording, standard Task 1 phrasing (not an original quoted question — not supplied for verification).
    title: { en: 'Your Turn — Write the Complete Report', bn: 'আপনার পালা — সম্পূর্ণ Report লিখুন' },
    instructions: {
      en: 'The first table below shows changes in the total population of New York City from 1800 to 2000. The second and third tables show changes in the population of the five districts of the city (Manhattan, Brooklyn, Bronx, Queens and Staten Island) over the same period. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      bn: 'নিচের প্রথম table-এ ১৮০০ থেকে ২০০০ সাল পর্যন্ত New York City-র total population-এ পরিবর্তন দেখানো হয়েছে। দ্বিতীয় আর তৃতীয় table-এ একই সময়কালে শহরের পাঁচটা district-এর (Manhattan, Brooklyn, Bronx, Queens আর Staten Island) population-এ পরিবর্তন দেখানো হয়েছে। তথ্যগুলো বেছে নিয়ে আর main feature report করে summarise করুন, আর যেখানে প্রয়োজন সেখানে comparison করুন। অন্তত ১৫০ শব্দ লিখুন।',
    },
    minWords: 150,
    chartId: 'cambridge-20-t1-nyc-population-combined',
  },
};
