import type { Lesson } from '../types';
import {
  CAMBRIDGE_4_T1_FAMILY_POVERTY,
  TM2_BODY_PRACTICE_TASKS,
  TM2_COLUMN_TASKS,
  TM2_EXPLORE_TASKS,
  TM2_ROW_TASKS,
  TM2_SELECTION_TASKS,
  TM2_UNDERSTAND_TASKS,
  TM2_UNSUPPORTED_TASKS,
  TM2_WRITING_TASKS,
} from '../tables';

/**
 * Tables Mastery — Lesson 02: "Rates and Headcounts in the Same Table".
 * Cambridge IELTS 4 Academic, Test 1, Writing Task 1 (proportion and number
 * of people from six household types living in poverty, Australia, 1999).
 * Second lesson of the Tables course — Lesson 01's table has one number per
 * cell; this table has two different measures (a rate and a headcount) in
 * every row, teaching a skill Lesson 01's dataset cannot: reading and using
 * two different kinds of figure from the same row without conflating them.
 * Reuses the same shared Mino AI chart-answer evaluator, the same
 * ChartAnalysisBoard/chart-board infrastructure, and the same WSChart/
 * WSTable renderer (extended with optional `columnUnits`/`rowHeader` on
 * ChartDataset for a table whose columns use different units — see
 * components/writing-studio/WSChart.tsx and lib/writing-studio/types.ts) as
 * every other Writing Studio chart-type course; no new evaluation engine,
 * no lesson-specific component.
 */
export const tableMasteryLesson2: Lesson = {
  id: 'table-family-poverty-cambridge-4-t1',
  task: 'task1',
  moduleId: 'task1-visual-tables',
  title: 'Rates and Headcounts in the Same Table',
  objective: {
    en: 'Read a table where each row carries two different measures — a percentage rate and a headcount — without confusing one for the other: identify which household type leads on rate, which leads on count, group related household types, avoid invalid operations like summing percentages with different bases, and write a complete, accurate 150+ word report from a real Cambridge IELTS table.',
    bn: 'একটা table পড়া যেখানে প্রতিটা row-এ দুইটা ভিন্ন measure থাকে — একটা percentage rate আর একটা headcount — একটাকে আরেকটার সাথে না গুলিয়ে: কোন household type rate-এ এগিয়ে, কোনটা count-এ এগিয়ে তা চিহ্নিত করা, related household type group করা, ভিন্ন base-এর percentage যোগ করার মতো ভুল এড়ানো, আর একটা real Cambridge IELTS table থেকে একটা সম্পূর্ণ, নির্ভুল 150+ শব্দের report লেখা।',
  },
  estMinutes: 50,
  steps: [
    // ---------------------------------------------------------------- 1. welcome
    {
      id: 'welcome',
      kind: 'intro',
      title: { en: 'Two Numbers, One Row', bn: 'এক Row-এ দুইটা সংখ্যা' },
      trainerMessage: {
        en: "This table is different from the last one: every row gives you two separate figures — a poverty rate (a percentage) and a headcount (a number of people) — for each household type, plus a national total row. The real skill today is never treating these two figures as if they were the same thing.",
        bn: 'এই table আগেরটার থেকে আলাদা: প্রতিটা row-এ আপনাকে দুইটা আলাদা figure দেওয়া হয়েছে — একটা poverty rate (percentage) আর একটা headcount (মানুষের সংখ্যা) — প্রতিটা household type-এর জন্য, আর একটা national total row। আজকের আসল skill হলো এই দুইটা figure-কে কখনো একই জিনিস হিসেবে না দেখা।',
      },
    },

    // ---------------------------------------------------------------- 2. understand the question
    {
      id: 'understand-question',
      kind: 'guided',
      title: { en: 'Understand the Question', bn: 'প্রশ্ন বোঝা' },
      trainerMessage: {
        en: 'Before reading any figures, be clear about what each of the two columns measures, and what unit each one uses.',
        bn: 'কোনো figure পড়ার আগে, পরিষ্কার হোন দুইটা column আসলে কী measure করে, আর প্রতিটায় কী unit ব্যবহার হয়েছে।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_4_T1_FAMILY_POVERTY, tasks: TM2_UNDERSTAND_TASKS },
      hint: {
        en: 'The "Poverty rate" column is that household type\'s own rate — it does not sum to 100% across rows. The "People in poverty" column is a count of people, never families, and the six household counts sum exactly to the "All households" total.',
        bn: '"Poverty rate" column হলো সেই household type-এর নিজের rate — এটা row জুড়ে ১০০%-এ যোগ হয় না। "People in poverty" column মানুষের সংখ্যা, পরিবারের না, আর ছয়টা household-এর count যোগ করলে "All households" total-এর সমান হয়।',
      },
    },

    // ---------------------------------------------------------------- 3. explore the table
    {
      id: 'explore-table',
      kind: 'guided',
      title: { en: 'Explore the Table', bn: 'Table দেখুন' },
      trainerMessage: {
        en: 'Look at the full table above. Each row is one household type; this table has two columns of data per row, not one.',
        bn: 'উপরের পুরো table-টা দেখুন। প্রতিটা row একটা household type; এই table-এ প্রতি row-এ দুইটা column data আছে, একটা না।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_4_T1_FAMILY_POVERTY, tasks: TM2_EXPLORE_TASKS },
    },

    // ---------------------------------------------------------------- 4. read across a row
    {
      id: 'read-rows',
      kind: 'guided',
      title: { en: 'Read Across a Row', bn: 'Row-এ পড়ুন' },
      trainerMessage: {
        en: 'For one household type at a time, read both figures together, and keep straight which one is the rate and which one is the headcount.',
        bn: 'একটা সময়ে একটা household type-এর দুইটা figure একসাথে পড়ুন, আর মনে রাখুন কোনটা rate আর কোনটা headcount।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_4_T1_FAMILY_POVERTY, tasks: TM2_ROW_TASKS },
    },

    // ---------------------------------------------------------------- 5. read down each column
    {
      id: 'read-columns',
      kind: 'guided',
      title: { en: 'Read Down Each Column', bn: 'Column-এ পড়ুন' },
      trainerMessage: {
        en: 'Now find the highest and lowest value in each column separately — the highest rate is not necessarily the highest headcount.',
        bn: 'এখন প্রতিটা column আলাদাভাবে দেখে সবচেয়ে বেশি আর সবচেয়ে কম value খুঁজুন — সবচেয়ে বেশি rate মানেই সবচেয়ে বেশি headcount না।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_4_T1_FAMILY_POVERTY, tasks: TM2_COLUMN_TASKS },
    },

    // ---------------------------------------------------------------- 6. identify the main features
    {
      id: 'main-features',
      kind: 'explain',
      title: { en: 'Identify the Main Features', bn: 'Main Feature চিহ্নিত করুন' },
      trainerMessage: {
        en: 'The single most important pattern in this table is that the rate leader and the count leader are two different household types.',
        bn: 'এই table-এর সবচেয়ে গুরুত্বপূর্ণ pattern হলো, rate-এ এগিয়ে থাকা আর count-এ এগিয়ে থাকা household type দুইটা আলাদা।',
      },
      material: {
        type: 'text',
        paragraphs: [
          'Sole parent has the highest poverty rate of any household type, at 21%.',
          'Couple with children, despite a lower rate of 12%, has by far the highest headcount, at 933,000 — more than half the national total.',
          'Single aged person and aged couple have the two lowest rates (6% and 4%) and the two lowest headcounts (54,000 and 48,000) — both measures agree for this pair.',
          'The "All households" row (11%, 1,837,000) is the national aggregate, not a simple average of the six rates and not one more household type to rank.',
          { en: 'These four sentences describe the real structure of the table far better than listing all fourteen individual figures one by one.', bn: 'এই চারটা বাক্য টেবিলের আসল structure, ১৪টা individual figure একে একে তালিকা করার থেকে অনেক ভালোভাবে বর্ণনা করে।' },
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
      material: { type: 'chart-board', dataset: CAMBRIDGE_4_T1_FAMILY_POVERTY, tasks: TM2_SELECTION_TASKS },
    },

    // ---------------------------------------------------------------- 8. grouping information
    {
      id: 'grouping',
      kind: 'explain',
      title: { en: 'Grouping Information', bn: 'তথ্য Group করা' },
      trainerMessage: {
        en: 'One defensible way to organise two body paragraphs: Body Paragraph 1 covers the rate leader and count leader together (sole parent vs couple with children), since this contrast is the most important feature; Body Paragraph 2 covers the remaining four household types, grouped by shared structure (the two "aged" types, then the two "no children" types).',
        bn: 'দুটো body paragraph organise করার একটা defensible উপায়: Body Paragraph 1-এ rate leader আর count leader একসাথে কভার করুন (sole parent বনাম couple with children), কারণ এই contrast-টা সবচেয়ে গুরুত্বপূর্ণ feature; Body Paragraph 2-এ বাকি চারটা household type কভার করুন, structure অনুযায়ী group করে (দুইটা "aged" type, তারপর দুইটা "no children" type)।',
      },
      material: {
        type: 'text',
        paragraphs: [
          'Body Paragraph 1 — the rate-versus-count contrast: sole parent (highest rate, 21%) and couple with children (highest headcount, 933,000, despite a lower rate of 12%).',
          'Body Paragraph 2 — the remaining four household types, grouped by shared structure: single aged person and aged couple (the two lowest figures on both measures); single, no children and couple, no children (the "no children" pair, where single records nearly triple the rate of couple).',
          { en: 'Alternative grouping: Body Paragraph 1 could instead cover every rate figure across all six household types, Body Paragraph 2 every headcount figure — this is also a logically defensible plan.', bn: 'Alternative grouping: Body Paragraph 1-এ ছয়টা household type-এর সব rate figure কভার করা যেতে পারে, Body Paragraph 2-এ সব headcount figure — এটাও একটা logically defensible plan।' },
        ],
      },
    },

    // ---------------------------------------------------------------- 9. introduction
    {
      id: 'write-introduction',
      kind: 'guided',
      title: { en: 'Write the Introduction', bn: 'Introduction লিখুন' },
      trainerMessage: {
        en: 'Paraphrase accurately: table (not graph), both the rate and the headcount, six household types, Australia, 1999.',
        bn: 'নির্ভুলভাবে paraphrase করুন: table (graph না), rate আর headcount দুইটাই, ছয়টা household type, Australia, ১৯৯৯।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_4_T1_FAMILY_POVERTY, tasks: [TM2_WRITING_TASKS[0]] },
    },

    // ---------------------------------------------------------------- 10. overview
    {
      id: 'write-overview',
      kind: 'guided',
      title: { en: 'Write the Overview', bn: 'Overview লিখুন' },
      trainerMessage: {
        en: 'Summarise the central rate-versus-count contrast in one or two sentences — not a list of every figure.',
        bn: 'rate বনাম count-এর কেন্দ্রীয় contrast-টা এক বা দুই বাক্যে summarise করুন — প্রতিটা figure-এর তালিকা না।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_4_T1_FAMILY_POVERTY, tasks: [TM2_WRITING_TASKS[1]] },
    },

    // ---------------------------------------------------------------- 11. comparison language
    {
      id: 'comparison-language',
      kind: 'explain',
      title: { en: 'Comparison Language', bn: 'Comparison-এর ভাষা' },
      trainerMessage: {
        en: 'Natural expressions for contrasting a rate with a count, used correctly in context — not memorised in isolation.',
        bn: 'একটা rate-কে একটা count-এর সাথে contrast করার natural expression, context-এ ঠিকভাবে ব্যবহার করা — আলাদাভাবে মুখস্থ করা না।',
      },
      material: {
        type: 'vocab',
        items: [
          { phrase: 'despite a lower rate / notwithstanding its lower percentage', use: { en: '"Couples with children, despite a lower rate of 12%, recorded the highest headcount."', bn: 'rate কম হওয়া সত্ত্বেও count বেশি হওয়া বোঝাতে।' } },
          { phrase: 'accounted for the largest number of', use: { en: '"Couples with children accounted for the largest number of people in poverty."', bn: 'একটা absolute count report করতে।' } },
          { phrase: 'recorded the highest/lowest proportion', use: { en: '"Sole parent recorded the highest proportion living in poverty, at 21%."', bn: 'একটা rate report করতে।' } },
          { phrase: 'in contrast to / unlike', use: { en: '"In contrast to its rate, couple with children\'s headcount was the highest of all six household types."', bn: 'rate আর count-এর মধ্যে contrast দেখাতে।' } },
          { phrase: 'nearly X times', use: { en: '"Single, no children recorded nearly three times the rate of couple, no children."', bn: 'দুইটা rate-এর মধ্যে multiplicative difference বোঝাতে।' } },
          { phrase: 'overall / nationally', use: { en: '"Overall, 11% of the population, or 1,837,000 people, lived in poverty."', bn: 'national aggregate figure report করতে।' } },
        ],
      },
    },

    // ---------------------------------------------------------------- 12. guided body-paragraph practice
    {
      id: 'body-paragraph-practice',
      kind: 'guided',
      title: { en: 'Guided Body Paragraph Practice', bn: 'Body Paragraph Practice' },
      trainerMessage: {
        en: 'Spot the mistake in each of these student sentences — confusing rate with count, calling a people-count a family-count, summing percentages with different bases, mismatched household types, and an incorrect claim about the national average.',
        bn: 'এই student sentence-গুলোর প্রতিটায় ভুল খুঁজুন — rate আর count গুলিয়ে ফেলা, মানুষের সংখ্যাকে পরিবারের সংখ্যা বলা, ভিন্ন base-এর percentage যোগ করা, ভুল household type মিলানো, আর national average সম্পর্কে ভুল claim।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_4_T1_FAMILY_POVERTY, tasks: TM2_BODY_PRACTICE_TASKS },
    },

    // ---------------------------------------------------------------- 13. unsupported-claim guard
    {
      id: 'unsupported-claims',
      kind: 'guided',
      title: { en: 'What This Table Cannot Tell You', bn: 'এই Table যা বলতে পারে না' },
      trainerMessage: {
        en: 'A table of statistics describes what the numbers are — never why they are that way.',
        bn: 'একটা statistics-এর table সংখ্যাগুলো কী তা বর্ণনা করে — কেন সেগুলো তেমন, তা কখনো না।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_4_T1_FAMILY_POVERTY, tasks: TM2_UNSUPPORTED_TASKS },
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
          'The table shows the proportion and number of people from six different types of household living in poverty in Australia in 1999, alongside the national total for all households.',
          'Overall, sole-parent households recorded the highest poverty rate of all six household types, at 21%, whereas couples with children, despite a considerably lower rate of 12%, accounted for by far the largest number of people in poverty. Nationally, 11% of the population, equivalent to 1,837,000 people, lived in poverty.',
          'Looking first at rate and headcount together, sole parents numbered 232,000 people, compared with the far higher 933,000 people recorded for couples with children — showing that the household type with the highest rate was not the one with the highest headcount. Single, no children recorded the second-highest rate, at 19%, with a headcount of 359,000, considerably more than couple, no children\'s 211,000 despite the latter\'s lower rate of 7%.',
          'The two aged household types recorded the lowest figures on both measures: single aged person at 6% (54,000 people) and aged couple at just 4% (48,000 people), the lowest rate and headcount in the entire table. These two groups were therefore consistently the least affected by poverty, regardless of which measure is used.',
          { en: 'Word count: 201 words. Notice that the central contrast — sole parent\'s highest rate versus couple with children\'s highest headcount — is stated plainly in the overview and never confused in the body paragraphs, and that no sentence treats the six rates as summable or the headcounts as family counts.', bn: 'Word count: ২০১ শব্দ। লক্ষ্য করুন কেন্দ্রীয় contrast-টা — sole parent-এর সবচেয়ে বেশি rate বনাম couple with children-এর সবচেয়ে বেশি headcount — overview-এ স্পষ্টভাবে বলা হয়েছে আর body paragraph-এ কখনো গুলিয়ে ফেলা হয়নি, আর কোনো বাক্যেই ছয়টা rate-কে যোগযোগ্য বা headcount-কে family count হিসেবে ধরা হয়নি।' },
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
          { en: 'Introduction (sentence 1): paraphrases the question — names the table, both measures ("proportion and number of people"), all six household types (as "six different types," not listed one by one), Australia, 1999, and the national total row. It adds no figures and no opinion.', bn: 'Introduction (বাক্য ১): প্রশ্ন paraphrase করে — table, দুইটা measure ("proportion and number of people"), ছয়টা household type ("six different types" বলে, একে একে না করে), Australia, ১৯৯৯, আর national total row উল্লেখ করে। এতে কোনো figure বা মতামত নেই।' },
          { en: 'Overview (sentence 2): states the single most important pattern — sole parent has the highest rate, couple with children has the highest headcount despite a lower rate — plus the national aggregate, without yet breaking down every household type.', bn: 'Overview (বাক্য ২): সবচেয়ে গুরুত্বপূর্ণ pattern বলে — sole parent-এর rate সবচেয়ে বেশি, couple with children-এর headcount সবচেয়ে বেশি যদিও rate কম — আর national aggregate, এখনো প্রতিটা household type আলাদাভাবে ভাঙা ছাড়াই।' },
          { en: 'Body Paragraph 1: reports exact rate-and-headcount figures for the rate leader (sole parent) and the count leader (couple with children), plus the second-highest rate pair, since this contrast is the table\'s central feature.', bn: 'Body Paragraph 1: rate leader (sole parent) আর count leader (couple with children)-এর exact rate-headcount figure report করে, সাথে দ্বিতীয় সর্বোচ্চ rate pair, কারণ এই contrast-টা table-এর কেন্দ্রীয় feature।' },
          { en: 'Body Paragraph 2: groups the two lowest-figure household types together, since both measures agree for this pair and they need only one shared sentence.', bn: 'Body Paragraph 2: সবচেয়ে কম figure-এর দুইটা household type একসাথে group করে, কারণ এই pair-এর জন্য দুইটা measure-ই একমত, তাই একটা মাত্র shared বাক্য যথেষ্ট।' },
        ],
      },
    },

    // ---------------------------------------------------------------- 16. independent writing + readiness
    {
      id: 'readiness',
      kind: 'independent',
      title: { en: 'Your Turn — Write the Full Report', bn: 'আপনার পালা — সম্পূর্ণ Report লিখুন' },
      trainerMessage: {
        en: 'এবার আপনি নিজে সম্পূর্ণ Task 1 report লিখুন। আপনার উত্তর অন্তত 150 শব্দের হতে হবে। প্রথমে Introduction, তারপর Overview, তারপর দুটি Body Paragraph লিখুন। Rate আর headcount-কে কখনো গুলিয়ে ফেলবেন না, headcount-কে পরিবারের সংখ্যা বলবেন না, আর ছয়টা rate যোগ করে কোনো national figure বানাবেন না। সময় ধরে practice করতে চাইলে 20 মিনিট ব্যবহার করতে পারেন।',
        bn: 'এবার আপনি নিজে সম্পূর্ণ Task 1 report লিখুন। আপনার উত্তর অন্তত 150 শব্দের হতে হবে। প্রথমে Introduction, তারপর Overview, তারপর দুটি Body Paragraph লিখুন। Rate আর headcount-কে কখনো গুলিয়ে ফেলবেন না, headcount-কে পরিবারের সংখ্যা বলবেন না, আর ছয়টা rate যোগ করে কোনো national figure বানাবেন না। সময় ধরে practice করতে চাইলে 20 মিনিট ব্যবহার করতে পারেন।',
      },
    },
  ],
  finalPrompt: {
    // The original Cambridge task-prompt wording, as verified in the source.
    title: { en: 'Your Turn — Write the Complete Report', bn: 'আপনার পালা — সম্পূর্ণ Report লিখুন' },
    instructions: {
      en: 'The table below shows the proportion of different categories of families living in poverty in Australia in 1999. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      bn: 'নিচের table-এ ১৯৯৯ সালে Australia-তে বিভিন্ন category-র family-র মধ্যে poverty-তে থাকার proportion দেখানো হয়েছে। তথ্যগুলো বেছে নিয়ে আর main feature report করে summarise করুন, আর যেখানে প্রয়োজন সেখানে comparison করুন। অন্তত ১৫০ শব্দ লিখুন।',
    },
    minWords: 150,
    chartId: 'cambridge-4-t1-family-poverty',
  },
};
