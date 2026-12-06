// Tables Mastery — Lesson 01: Cambridge IELTS 7 Academic, Test 1, Writing
// Task 1. A dense table: five countries, three consumer-expenditure
// categories, one year (2002). The authentic task and table data are from
// the Cambridge source; the teaching explanations, practice questions and
// model answer below are original Mino instructional content, never
// attributed to Cambridge as an official answer.
//
// CRITICAL DATA-POLICY NOTE (do not relax when editing): every figure is a
// PERCENTAGE OF THAT COUNTRY'S OWN TOTAL CONSUMER EXPENDITURE in 2002 — never
// a percentage of people, and never an amount of money. "Turkey spent $X on
// food" or "32.14% of Turks buy food" are both core misunderstandings this
// lesson exists to prevent. The table gives no total national expenditure
// figure, so an actual money amount can never be calculated or compared
// between countries from this table alone.

import type { ChartBoardTask, ChartDataset } from './types';

export const CAMBRIDGE_7_T1_CONSUMER_SPENDING: ChartDataset = {
  id: 'cambridge-7-t1-consumer-spending',
  kind: 'table',
  title: 'Percentage of national consumer expenditure by category – 2002',
  unit: '%',
  categories: ['Food/Drinks/Tobacco', 'Clothing/Footwear', 'Leisure/Education'],
  series: [
    { name: 'Ireland', color: 'var(--chart-1)', values: [28.91, 6.43, 2.21] },
    { name: 'Italy', color: 'var(--chart-2)', values: [16.36, 9.00, 3.20] },
    { name: 'Spain', color: 'var(--chart-3)', values: [18.80, 6.51, 1.98] },
    { name: 'Sweden', color: 'var(--chart-4)', values: [15.77, 5.40, 3.22] },
    { name: 'Turkey', color: 'var(--chart-5)', values: [32.14, 6.63, 4.35] },
  ],
  note: 'Source: Cambridge IELTS 7 Academic, Test 1, Writing Task 1. Each figure is a percentage of that country\'s own total consumer expenditure in 2002 — not a percentage of people, and not an amount of money; the table gives no total national expenditure figure, so actual money spent can never be calculated from it.',
};

// ---------------------------------------------------------------- Step 2: understand the question (concept)
export const TM_UNDERSTAND_TASKS: ChartBoardTask[] = [
  {
    id: 'tm-understand-measures', order: 1,
    prompt: 'What does this table actually measure?',
    modelAnswer: 'The percentage of each country\'s national consumer expenditure spent on each category, in 2002.',
    acceptableAlternatives: [
      'How much of each country\'s total spending went to each category, as a percentage, in 2002.',
      'প্রতিটা দেশের national consumer expenditure-এর কত percentage প্রতিটা category-তে খরচ হয়েছে, ২০০২ সালে।',
    ],
    belongsIn: 'introduction',
  },
  {
    id: 'tm-understand-not-money', order: 2,
    prompt: 'True or false: this table tells us Turkey spent more actual money on food than Sweden did.',
    modelAnswer: 'False — the table only gives each country\'s own percentage of its own total spending, not a money amount, so we cannot compare actual money spent between countries from this table alone.',
    acceptableAlternatives: [
      'False. These are percentages of national spending, not dollar or taka amounts, and no total budget is given.',
      'False — এগুলো percentage, টাকার amount না, আর কোনো total budget দেওয়া নেই, তাই দেশগুলোর মধ্যে actual money compare করা যায় না।',
    ],
    belongsIn: 'introduction',
  },
];

// ---------------------------------------------------------------- Step 3: explore the table (concept)
export const TM_EXPLORE_TASKS: ChartBoardTask[] = [
  {
    id: 'tm-explore-countries', order: 1,
    prompt: 'How many countries does this table compare?',
    modelAnswer: 'Five.',
    acceptableAlternatives: ['5', 'পাঁচটা দেশ।', 'Five countries.'],
    belongsIn: 'introduction',
  },
  {
    id: 'tm-explore-categories', order: 2,
    prompt: 'How many expenditure categories does this table compare?',
    modelAnswer: 'Three.',
    acceptableAlternatives: ['3', 'তিনটা category।', 'Three categories.'],
    belongsIn: 'introduction',
  },
];

// ---------------------------------------------------------------- Step 4: read across rows (concept)
export const TM_ROW_TASKS: ChartBoardTask[] = [
  {
    id: 'tm-row-ireland', order: 1,
    prompt: 'In Ireland, which category has by far the highest percentage?',
    modelAnswer: 'Food/drinks/tobacco, at 28.91%.',
    acceptableAlternatives: ['Food, drinks and tobacco, 28.91%, much higher than Ireland\'s other two categories.', 'Food/drinks/tobacco — ২৮.৯১%।'],
    belongsIn: 'body',
  },
  {
    id: 'tm-row-italy', order: 2,
    prompt: 'In Italy, how does the clothing/footwear figure compare with the other four countries?',
    modelAnswer: 'It is relatively high — Italy\'s 9.00% is the highest clothing/footwear figure of all five countries.',
    acceptableAlternatives: ['Italy has the highest clothing/footwear percentage among the five countries, at 9.00%.', 'Italy-র clothing/footwear figure সবচেয়ে বেশি, ৯.০০%।'],
    belongsIn: 'body',
  },
  {
    id: 'tm-row-turkey', order: 3,
    prompt: 'In Turkey, which category dominates its expenditure profile?',
    modelAnswer: 'Food/drinks/tobacco, at 32.14%, by far the largest of Turkey\'s three categories.',
    acceptableAlternatives: ['Food/drinks/tobacco dominates Turkey\'s spending, at 32.14%.', 'Turkey-তে food/drinks/tobacco সবচেয়ে বড়, ৩২.১৪%।'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Step 5: read down columns (concept)
export const TM_COLUMN_TASKS: ChartBoardTask[] = [
  {
    id: 'tm-col-food-highest', order: 1,
    prompt: 'Which country has the highest percentage spent on Food/Drinks/Tobacco?',
    modelAnswer: 'Turkey, at 32.14%.',
    acceptableAlternatives: ['Turkey.', 'Turkey — ৩২.১৪%।'],
    belongsIn: 'body',
  },
  {
    id: 'tm-col-food-lowest', order: 2,
    prompt: 'Which country has the lowest percentage spent on Food/Drinks/Tobacco?',
    modelAnswer: 'Sweden, at 15.77%.',
    acceptableAlternatives: ['Sweden.', 'Sweden — ১৫.৭৭%।'],
    belongsIn: 'body',
  },
  {
    id: 'tm-col-clothing-highest', order: 3,
    prompt: 'Which country has the highest percentage spent on Clothing/Footwear?',
    modelAnswer: 'Italy, at 9.00%.',
    acceptableAlternatives: ['Italy.', 'Italy — ৯.০০%।'],
    belongsIn: 'body',
  },
  {
    id: 'tm-col-clothing-lowest', order: 4,
    prompt: 'Which country has the lowest percentage spent on Clothing/Footwear?',
    modelAnswer: 'Sweden, at 5.40%.',
    acceptableAlternatives: ['Sweden.', 'Sweden — ৫.৪০%।'],
    belongsIn: 'body',
  },
  {
    id: 'tm-col-leisure-highest', order: 5,
    prompt: 'Which country has the highest percentage spent on Leisure/Education?',
    modelAnswer: 'Turkey, at 4.35%.',
    acceptableAlternatives: ['Turkey.', 'Turkey — ৪.৩৫%।'],
    belongsIn: 'body',
  },
  {
    id: 'tm-col-leisure-lowest', order: 6,
    prompt: 'Which country has the lowest percentage spent on Leisure/Education?',
    modelAnswer: 'Spain, at 1.98%.',
    acceptableAlternatives: ['Spain.', 'Spain — ১.৯৮%।'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Step 7: data-selection challenge (meaning-based)
export const TM_SELECTION_TASKS: ChartBoardTask[] = [
  {
    id: 'tm-sel-major-1', order: 1,
    prompt: 'Is this fact worth including in a 150-word report: "Food/drinks/tobacco was the largest spending category in every one of the five countries"?',
    modelAnswer: 'Yes — this is a major, reportable pattern that holds across the whole table, not just one country\'s figure.',
    acceptableAlternatives: ['Yes, this is a major overall pattern worth including.', 'হ্যাঁ, এটা একটা major pattern, পুরো table-এর জন্য সত্য।'],
    belongsIn: 'overview',
  },
  {
    id: 'tm-sel-major-2', order: 2,
    prompt: 'Is this fact worth including: "Turkey recorded the highest percentage for both food/drinks/tobacco and leisure/education"?',
    modelAnswer: 'Yes — this is a major cross-category pattern about one country, useful for a comparison.',
    acceptableAlternatives: ['Yes, it is a significant pattern worth reporting.', 'হ্যাঁ, এটা একটা গুরুত্বপূর্ণ pattern।'],
    belongsIn: 'body',
  },
  {
    id: 'tm-sel-minor', order: 3,
    prompt: 'Is this fact worth including on its own: "Spain\'s leisure/education figure is 1.98%"?',
    modelAnswer: 'Not on its own — a single isolated figure like this is a minor detail; it is more useful stated as part of the comparison that Spain has the lowest leisure/education figure of all five countries.',
    acceptableAlternatives: ['Not alone — it only matters when used to make the comparison that Spain has the lowest figure.', 'শুধু এই figure-টা একা গুরুত্বপূর্ণ না, comparison-এর অংশ হিসেবে কাজে লাগে।'],
    belongsIn: 'body',
  },
  {
    id: 'tm-sel-repeated', order: 4,
    prompt: 'If you have already said food/drinks/tobacco is the largest category in every country, is it necessary to repeat this fact separately for Ireland, then Italy, then Turkey?',
    modelAnswer: 'No — stating the pattern once, for all five countries together, is enough; repeating the same point country by country wastes words without adding information.',
    acceptableAlternatives: ['No, repeating it for each country separately is unnecessary once the overall pattern is stated.', 'না, একবার সব দেশের জন্য বললেই হয়, আলাদা আলাদা repeat করার দরকার নেই।'],
    belongsIn: 'body',
  },
  {
    id: 'tm-sel-wrong-interpretation', order: 5,
    prompt: 'A student wrote: "Ireland\'s citizens spent 28.91% more money on food than other countries." Is this an accurate way to use the table?',
    modelAnswer: 'No — 28.91% is Ireland\'s share of its own total consumer expenditure, not an amount of money and not a direct comparison with another country\'s spending; the table cannot support a claim about how much more money was spent.',
    acceptableAlternatives: ['No, this misreads a percentage of national spending as an amount of money spent by people.', 'না, ২৮.৯১% টাকার amount না, এটা Ireland-এর own total spending-এর share মাত্র।'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Unsupported-claim guards (critical misconceptions)
export const TM_UNSUPPORTED_TASKS: ChartBoardTask[] = [
  {
    id: 'tm-unsupported-money', order: 1,
    prompt: 'Can we say from this table that Turkey spent the highest actual amount of money on food/drinks/tobacco of the five countries?',
    modelAnswer: 'No — the table only gives percentages of each country\'s own total consumer expenditure; without knowing each country\'s total spending in money, we cannot compare actual amounts spent.',
    acceptableAlternatives: ['No, the table gives no money figures or national totals, so actual amounts cannot be compared.', 'না, table-এ কোনো টাকার figure বা national total নেই, তাই actual amount compare করা যায় না।'],
    belongsIn: 'body',
  },
  {
    id: 'tm-unsupported-people', order: 2,
    prompt: 'Do these percentages represent the percentage of PEOPLE in each country, or the percentage of MONEY spent?',
    modelAnswer: 'The percentage of money spent (consumer expenditure) on each category — not the percentage of people.',
    acceptableAlternatives: ['They represent spending/expenditure, not the proportion of the population.', 'এগুলো টাকা খরচের percentage, মানুষের সংখ্যার percentage না।'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Steps 9-10: writing (English production)
export const TM_WRITING_TASKS: ChartBoardTask[] = [
  {
    id: 'tm-write-introduction', order: 1,
    prompt: 'Write an accurate introduction paraphrasing this Task 1 question.',
    modelAnswer: 'The table illustrates the percentage of national consumer expenditure spent on three categories — food/drinks/tobacco, clothing/footwear, and leisure/education — in five different countries in 2002.',
    acceptableAlternatives: [
      'The table shows how much of their total consumer spending five countries allocated to food/drinks/tobacco, clothing/footwear, and leisure/education in 2002.',
    ],
    requiredLanguage: 'en',
    evaluationCriteria: ['Names the table (not a graph/chart)', 'Names or implies all five countries', 'Names or implies all three categories', 'Mentions 2002', 'Does not claim the figures are amounts of money'],
    belongsIn: 'introduction',
  },
  {
    id: 'tm-write-overview', order: 2,
    prompt: 'Write a one- or two-sentence overview covering the two most important overall patterns.',
    modelAnswer: 'Food/drinks/tobacco accounted for the largest share of expenditure in every country, whereas leisure/education consistently represented the smallest proportion.',
    acceptableAlternatives: [
      'Overall, spending on food/drinks/tobacco was highest in all five countries, while leisure/education was lowest in all five.',
    ],
    requiredLanguage: 'en',
    evaluationCriteria: ['States food/drinks/tobacco as largest in every country', 'States leisure/education as smallest in every country', 'Does not list every individual figure'],
    belongsIn: 'overview',
  },
];

// ---------------------------------------------------------------- Step 12: guided body-paragraph practice (common mistakes)
export const TM_BODY_PRACTICE_TASKS: ChartBoardTask[] = [
  {
    id: 'tm-body-reverse', order: 1,
    prompt: 'True or false: Ireland\'s clothing/footwear figure (6.43%) is higher than Turkey\'s clothing/footwear figure (6.63%).',
    modelAnswer: 'False — 6.63% (Turkey) is higher than 6.43% (Ireland); these two close figures are easy to misread, so always check carefully which one is larger.',
    acceptableAlternatives: ['False, Turkey\'s 6.63% is slightly higher than Ireland\'s 6.43%.', 'ভুল — Turkey-র ৬.৬৩% Ireland-এর ৬.৪৩%-এর থেকে বেশি।'],
    belongsIn: 'body',
  },
  {
    id: 'tm-body-confuse-category', order: 2,
    prompt: 'A student compared Ireland\'s clothing/footwear figure (6.43%) with Turkey\'s leisure/education figure (4.35%) and called it a "clothing/footwear comparison." What is wrong?',
    modelAnswer: 'The two figures are not from the same category — 4.35% is Turkey\'s leisure/education figure, not its clothing/footwear figure (which is 6.63%) — so comparing them as if both were clothing/footwear is a category-matching error.',
    acceptableAlternatives: ['The figures come from different categories, so they cannot be compared as if they were the same category.', 'দুটো figure আলাদা category থেকে, তাই এগুলো একই category হিসেবে compare করা ভুল।'],
    belongsIn: 'body',
  },
  {
    id: 'tm-body-money', order: 3,
    prompt: 'A student wrote: "Turkey\'s citizens spent $32.14 on food." What is wrong with this sentence?',
    modelAnswer: '32.14% is a percentage of Turkey\'s total consumer expenditure, not a dollar amount — the table gives no actual money figures at all.',
    acceptableAlternatives: ['It wrongly turns a percentage into a money amount; the table has no money figures.', 'এটা ভুল, ৩২.১৪% একটা percentage, টাকার amount না।'],
    belongsIn: 'body',
  },
  {
    id: 'tm-body-wrong-country', order: 4,
    prompt: 'A student wrote: "Italy recorded the highest food/drinks/tobacco figure, at 32.14%." What is wrong?',
    modelAnswer: '32.14% belongs to Turkey, not Italy — Italy\'s food/drinks/tobacco figure is 16.36%; the figure and the country have been mismatched.',
    acceptableAlternatives: ['32.14% is Turkey\'s figure, not Italy\'s; Italy\'s own figure is 16.36%.', '৩২.১৪% Turkey-র figure, Italy-র না।'],
    belongsIn: 'body',
  },
  {
    id: 'tm-body-wrong-extreme', order: 5,
    prompt: 'A student wrote: "Sweden has the lowest leisure/education figure." Is this correct?',
    modelAnswer: 'No — Sweden\'s leisure/education figure is 3.22%, which is not the lowest; Spain has the lowest, at 1.98%. Sweden does have the lowest clothing/footwear and food/drinks/tobacco figures, but not leisure/education.',
    acceptableAlternatives: ['No, Spain has the lowest leisure/education figure (1.98%), not Sweden.', 'না, Spain-এর leisure/education figure সবচেয়ে কম (১.৯৮%), Sweden-এর না।'],
    belongsIn: 'body',
  },
];
