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

// ================================================================== Tables Mastery — Lesson 02
// Cambridge IELTS 4 Academic, Test 1, Writing Task 1. A table whose every
// row holds TWO different measures — a poverty RATE (percentage) and a
// headcount (a number of people) — for each of six household types, plus a
// national "all households" aggregate row. The authentic task and table
// data are from the Cambridge source; the teaching explanations, practice
// questions and model answer below are original Mino instructional
// content, never attributed to Cambridge as an official answer.
//
// CRITICAL DATA-POLICY NOTE (do not relax when editing), directly verified
// against Cambridge IELTS 4 (Test 1, Writing Task 1):
// - The "Poverty rate" column is each household type's OWN poverty rate —
//   the percentage of people belonging to that household type who live in
//   poverty. It is NOT a share of the national poor population: the six
//   rates (6, 4, 19, 7, 21, 12) do not sum to 100%, and do not sum to the
//   "All households" rate (11%) either.
// - The "People in poverty" column is a count of PEOPLE, never families or
//   households — the source's own column header reads "Proportion of
//   PEOPLE from each household type living in poverty." The six household
//   counts (54,000 + 48,000 + 359,000 + 211,000 + 232,000 + 933,000) sum
//   EXACTLY to 1,837,000, the "All households" count — proof the six
//   categories are mutually exclusive and exhaustive.
// - "All households" is the population-wide aggregate (the overall
//   national poverty rate and the national total headcount), never just
//   another row to rank alongside the six household types, and never the
//   simple average of the six rates (69 / 6 ≈ 11.5%, deceptively close to
//   11% but not the same calculation).
export const CAMBRIDGE_4_T1_FAMILY_POVERTY: ChartDataset = {
  id: 'cambridge-4-t1-family-poverty',
  kind: 'table',
  title: 'Proportion of people from each household type living in poverty – Australia, 1999',
  unit: '%',
  columnUnits: ['%', ''],
  rowHeader: 'Family type',
  categories: ['Poverty rate', 'People in poverty'],
  series: [
    { name: 'Single aged person', color: 'var(--chart-1)', values: [6, 54000] },
    { name: 'Aged couple', color: 'var(--chart-2)', values: [4, 48000] },
    { name: 'Single, no children', color: 'var(--chart-3)', values: [19, 359000] },
    { name: 'Couple, no children', color: 'var(--chart-4)', values: [7, 211000] },
    { name: 'Sole parent', color: 'var(--chart-5)', values: [21, 232000] },
    { name: 'Couple with children', color: 'var(--chart-1)', values: [12, 933000] },
    { name: 'All households', color: 'var(--chart-2)', values: [11, 1837000] },
  ],
  note: 'Source: Cambridge IELTS 4 Academic, Test 1, Writing Task 1. The percentage is each household type\'s OWN poverty rate (not a share of the national poor population — the six rates do not sum to 100%). The count is a number of PEOPLE, never families or households, and the six household counts sum exactly to the "All households" total. "All households" is the national aggregate, never the simple average of the six rates.',
};

// ---------------------------------------------------------------- Step 2: understand the question (concept)
export const TM2_UNDERSTAND_TASKS: ChartBoardTask[] = [
  {
    id: 'tm2-understand-two-measures', order: 1,
    prompt: 'This table gives TWO different measures for each family type. What are they?',
    modelAnswer: 'A poverty rate (a percentage) and a headcount — the number of people from that household type living in poverty.',
    acceptableAlternatives: [
      'A percentage (the poverty rate) and a raw number of people in poverty.',
      'একটা percentage (poverty rate) আর একটা সংখ্যা — সেই household type থেকে কতজন মানুষ poverty-তে আছে।',
    ],
    belongsIn: 'introduction',
  },
  {
    id: 'tm2-understand-rate-meaning', order: 2,
    prompt: 'What does the "Poverty rate" percentage for "sole parent" (21%) actually measure?',
    modelAnswer: 'Of all the people who are sole parents, 21% of them live in poverty — it is that household type\'s own rate, not a share of the whole country\'s poor population.',
    acceptableAlternatives: [
      '21% of people in sole-parent households are in poverty — it is specific to that group, not a national share.',
      'সব sole parent-দের মধ্যে ২১% poverty-তে আছে — এটা শুধু ওই group-এর নিজের rate, পুরো দেশের poor population-এর share না।',
    ],
    belongsIn: 'introduction',
  },
  {
    id: 'tm2-understand-people-not-families', order: 3,
    prompt: 'The parenthetical number next to "couple with children" is 933,000. Is this 933,000 families, or 933,000 people?',
    modelAnswer: 'People — the table measures the proportion and number of PEOPLE in poverty, not the number of families or households.',
    acceptableAlternatives: [
      '933,000 people, not families — even though the row is labelled by family type, the count measures people.',
      '৯৩৩,০০০ মানুষ, পরিবার না — table-এর measure মানুষের সংখ্যা, পরিবারের সংখ্যা না।',
    ],
    belongsIn: 'introduction',
  },
];

// ---------------------------------------------------------------- Step 3: explore the table (concept)
export const TM2_EXPLORE_TASKS: ChartBoardTask[] = [
  {
    id: 'tm2-explore-household-types', order: 1,
    prompt: 'How many individual household types does this table compare (not counting the "All households" row)?',
    modelAnswer: 'Six.',
    acceptableAlternatives: ['6', 'ছয়টা household type।', 'Six household types.'],
    belongsIn: 'introduction',
  },
  {
    id: 'tm2-explore-measures', order: 2,
    prompt: 'How many columns of data does this table give for each household type?',
    modelAnswer: 'Two — a poverty rate and a headcount.',
    acceptableAlternatives: ['2', 'দুটো column — rate আর count।', 'Two measures.'],
    belongsIn: 'introduction',
  },
];

// ---------------------------------------------------------------- Step 4: read across a row (concept)
export const TM2_ROW_TASKS: ChartBoardTask[] = [
  {
    id: 'tm2-row-sole-parent', order: 1,
    prompt: 'Read the full "sole parent" row. State both figures and what each one means.',
    modelAnswer: 'Sole parent: a 21% poverty rate (of all sole parents, 21% live in poverty) and 232,000 people — the number of sole parents actually living in poverty.',
    acceptableAlternatives: ['21% rate and 232,000 people for sole parents.', 'Sole parent: ২১% rate, ২৩২,০০০ মানুষ।'],
    belongsIn: 'body',
  },
  {
    id: 'tm2-row-couple-children', order: 2,
    prompt: 'Read the full "couple with children" row. Is its rate high or low compared with sole parent\'s rate — and how does its headcount compare?',
    modelAnswer: 'Its rate, 12%, is lower than sole parent\'s 21%, but its headcount, 933,000, is far higher than sole parent\'s 232,000.',
    acceptableAlternatives: ['Lower rate than sole parent (12% vs 21%) but a much higher headcount (933,000 vs 232,000).', 'Rate কম (১২% বনাম ২১%) কিন্তু headcount অনেক বেশি (৯৩৩,০০০ বনাম ২৩২,০০০)।'],
    belongsIn: 'body',
  },
  {
    id: 'tm2-row-all-households', order: 3,
    prompt: 'Read the "All households" row. What does it represent?',
    modelAnswer: 'The national aggregate: the overall population poverty rate (11%) and the total number of people in poverty across the whole country (1,837,000) — not just another household type to rank.',
    acceptableAlternatives: ['It is the whole-population total, not one more category to compare alongside the six household types.', 'এটা পুরো দেশের national total — আরেকটা household type না, সবগুলো মিলিয়ে।'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Step 5: read down each column (concept)
export const TM2_COLUMN_TASKS: ChartBoardTask[] = [
  {
    id: 'tm2-col-highest-rate', order: 1,
    prompt: 'Which household type has the highest poverty RATE?',
    modelAnswer: 'Sole parent, at 21%.',
    acceptableAlternatives: ['Sole parent.', 'Sole parent — ২১%।'],
    belongsIn: 'body',
  },
  {
    id: 'tm2-col-lowest-rate', order: 2,
    prompt: 'Which household type has the lowest poverty RATE?',
    modelAnswer: 'Aged couple, at 4%.',
    acceptableAlternatives: ['Aged couple.', 'Aged couple — ৪%।'],
    belongsIn: 'body',
  },
  {
    id: 'tm2-col-highest-count', order: 3,
    prompt: 'Which household type has the highest headcount of people in poverty?',
    modelAnswer: 'Couple with children, at 933,000.',
    acceptableAlternatives: ['Couple with children.', 'Couple with children — ৯৩৩,০০০।'],
    belongsIn: 'body',
  },
  {
    id: 'tm2-col-lowest-count', order: 4,
    prompt: 'Which household type has the lowest headcount of people in poverty?',
    modelAnswer: 'Aged couple, at 48,000.',
    acceptableAlternatives: ['Aged couple.', 'Aged couple — ৪৮,০০০।'],
    belongsIn: 'body',
  },
  {
    id: 'tm2-col-different-leaders', order: 5,
    prompt: 'Is the household type with the highest RATE the same as the household type with the highest COUNT?',
    modelAnswer: 'No — sole parent has the highest rate (21%), but couple with children has the highest count (933,000); they are different household types.',
    acceptableAlternatives: ['No, different household types lead on rate versus count.', 'না, rate আর count-এ আলাদা household type এগিয়ে।'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Step 7: data-selection challenge (meaning-based)
export const TM2_SELECTION_TASKS: ChartBoardTask[] = [
  {
    id: 'tm2-sel-major-rate-count', order: 1,
    prompt: 'Is this fact worth including in a report: "Sole parent has the highest poverty rate, while couple with children has the highest number of people in poverty"?',
    modelAnswer: 'Yes — this is the single most important pattern in the table, showing that rate and count tell different stories.',
    acceptableAlternatives: ['Yes, it is the central, most reportable contrast in this data.', 'হ্যাঁ, এটা এই table-এর সবচেয়ে গুরুত্বপূর্ণ pattern।'],
    belongsIn: 'overview',
  },
  {
    id: 'tm2-sel-grouping-aged', order: 2,
    prompt: 'Is this a valid comparison to report: "Both aged household types (single aged person and aged couple) have the two lowest poverty rates in the table"?',
    modelAnswer: 'Yes — both are genuinely the two lowest rates (6% and 4%), so grouping them as "aged households have the lowest poverty" is a valid, supported pattern.',
    acceptableAlternatives: ['Yes, both aged categories do have the lowest two rates.', 'হ্যাঁ, দুটো aged category-ই সবচেয়ে কম rate।'],
    belongsIn: 'body',
  },
  {
    id: 'tm2-sel-minor', order: 3,
    prompt: 'Is this fact worth including on its own: "Couple, no children has a headcount of 211,000"?',
    modelAnswer: 'Not on its own — a single isolated figure like this is a minor detail; it is more useful stated as part of a comparison, such as against single, no children\'s much larger 359,000.',
    acceptableAlternatives: ['Not alone — it matters when compared with another figure, like single, no children.', 'শুধু এই figure-টা একা গুরুত্বপূর্ণ না, comparison-এর অংশ হিসেবে কাজে লাগে।'],
    belongsIn: 'body',
  },
  {
    id: 'tm2-sel-wrong-use-percent', order: 4,
    prompt: 'A student wrote: "69% of Australian households were in poverty, since the six rates add up to 69%." Is this a valid use of the table?',
    modelAnswer: 'No — the six rates each have a different base (each household type\'s own population), so they cannot be added together to mean anything; the real overall rate is given directly by the "All households" row, 11%.',
    acceptableAlternatives: ['No, you cannot sum percentages with different denominators like this; the real overall rate is 11%.', 'না, আলাদা আলাদা base-এর percentage যোগ করা যায় না; আসল overall rate হলো ১১%, "All households" row-এ দেওয়া আছে।'],
    belongsIn: 'body',
  },
  {
    id: 'tm2-sel-wrong-interpretation', order: 5,
    prompt: 'A student wrote: "232,000 sole-parent families were in poverty." Is this an accurate way to use the table?',
    modelAnswer: 'No — 232,000 is a count of people, not families; the table\'s own column measures people from each household type, not the number of households.',
    acceptableAlternatives: ['No, this misreads a people-count as a family-count.', 'না, ২৩২,০০০ মানুষের সংখ্যা, পরিবারের সংখ্যা না।'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Unsupported-claim guards (critical misconceptions)
export const TM2_UNSUPPORTED_TASKS: ChartBoardTask[] = [
  {
    id: 'tm2-unsupported-average', order: 1,
    prompt: 'Can we say the "All households" rate (11%) is simply the average of the six household-type rates?',
    modelAnswer: 'No — 11% is the real national poverty rate, calculated from the whole population; the simple average of the six rates (6, 4, 19, 7, 21, 12) is about 11.5%, which is close but not the same calculation, since the household types are different sizes.',
    acceptableAlternatives: ['No, it is the true population rate, not a plain average of the six figures — they are close but not identical.', 'না, এটা আসল national rate, ছয়টা figure-এর simple average না — কাছাকাছি কিন্তু same না।'],
    belongsIn: 'body',
  },
  {
    id: 'tm2-unsupported-cause', order: 2,
    prompt: 'Can we say from this table WHY sole-parent households have a higher poverty rate than couples with children?',
    modelAnswer: 'No — the table only gives descriptive figures (rates and counts); it states no reason or cause for the differences, so any explanation would be an unsupported claim.',
    acceptableAlternatives: ['No, the table gives no causal information at all, only statistics.', 'না, table শুধু descriptive figure দেয়, কোনো কারণ বলে না।'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Steps 9-10: writing (English production)
export const TM2_WRITING_TASKS: ChartBoardTask[] = [
  {
    id: 'tm2-write-introduction', order: 1,
    prompt: 'Write an accurate introduction paraphrasing this Task 1 question.',
    modelAnswer: 'The table shows the proportion and number of people from six different types of household living in poverty in Australia in 1999.',
    acceptableAlternatives: [
      'The table gives the poverty rate and the number of people living in poverty for six household types in Australia, in 1999.',
    ],
    requiredLanguage: 'en',
    evaluationCriteria: ['Names the table (not a graph/chart)', 'Mentions both a rate/proportion and a people count', 'Mentions Australia and 1999', 'Does not claim the counts are families or households'],
    belongsIn: 'introduction',
  },
  {
    id: 'tm2-write-overview', order: 2,
    prompt: 'Write a one- or two-sentence overview covering the two most important overall patterns.',
    modelAnswer: 'Sole-parent households had the highest poverty rate of all six household types, whereas couples with children, despite a lower rate, accounted for by far the largest number of people in poverty.',
    acceptableAlternatives: [
      'Overall, sole parents had the highest poverty rate, while couples with children had the highest headcount despite a lower rate.',
    ],
    requiredLanguage: 'en',
    evaluationCriteria: ['States sole parent as the highest rate', 'States couple with children as the highest headcount despite a lower rate', 'Does not list every individual figure'],
    belongsIn: 'overview',
  },
];

// ---------------------------------------------------------------- Step 12: guided body-paragraph practice (common mistakes)
export const TM2_BODY_PRACTICE_TASKS: ChartBoardTask[] = [
  {
    id: 'tm2-body-rate-as-count', order: 1,
    prompt: 'A student wrote: "Couple with children was the poorest household type, since it had the highest figure in the table." What is wrong?',
    modelAnswer: 'This confuses the two measures — couple with children has the highest COUNT (933,000 people), but sole parent has the highest RATE (21%); "poorest" should refer to the rate, not the count.',
    acceptableAlternatives: ['It wrongly treats the highest headcount as the highest poverty rate; sole parent has the highest rate.', 'এটা ভুল, highest count mane highest rate না; sole parent-এর rate সবচেয়ে বেশি।'],
    belongsIn: 'body',
  },
  {
    id: 'tm2-body-families-not-people', order: 2,
    prompt: 'A student wrote: "There were 359,000 single-person families with no children." What is wrong?',
    modelAnswer: '359,000 is a count of people, not families — the table measures people from each household type, never the number of households or families.',
    acceptableAlternatives: ['It wrongly turns a people-count into a family-count.', 'এটা ভুল, ৩৫৯,০০০ মানুষের সংখ্যা, পরিবারের সংখ্যা না।'],
    belongsIn: 'body',
  },
  {
    id: 'tm2-body-sum-percentages', order: 3,
    prompt: 'A student wrote: "Adding up all six rates shows that 69% of Australian households were poor." What is wrong?',
    modelAnswer: 'The six rates each use a different base (each household type\'s own population), so adding them together produces a meaningless number; it is not a valid national figure, and the real overall rate is 11%.',
    acceptableAlternatives: ['Percentages with different bases cannot be summed like this; the real national rate is 11%, stated directly in the table.', 'ভিন্ন ভিন্ন base-এর percentage যোগ করা যায় না; আসল national rate ১১%।'],
    belongsIn: 'body',
  },
  {
    id: 'tm2-body-wrong-household', order: 4,
    prompt: 'A student wrote: "Aged couple recorded the highest headcount, at 933,000." What is wrong?',
    modelAnswer: '933,000 belongs to couple with children, not aged couple — aged couple\'s own headcount is 48,000, the lowest in the table; the figure and the household type have been mismatched.',
    acceptableAlternatives: ['933,000 is couple with children\'s figure, not aged couple\'s; aged couple\'s own count is 48,000.', '৯৩৩,০০০ couple with children-এর figure, aged couple-এর না।'],
    belongsIn: 'body',
  },
  {
    id: 'tm2-body-wrong-average', order: 5,
    prompt: 'A student wrote: "The All households rate of 11% is just the average of the other six rates." Is this accurate?',
    modelAnswer: 'Not quite — the simple average of the six rates is about 11.5%, close to but not identical to 11%; the "All households" figure is the true population-wide rate, calculated across all people, not a plain average of the six category rates.',
    acceptableAlternatives: ['Not accurate — 11% is the real national rate, not a plain average, even though the two numbers are close.', 'পুরোপুরি ঠিক না — ১১% হলো আসল national rate, ছয়টা rate-এর simple average না, যদিও সংখ্যা দুটো কাছাকাছি।'],
    belongsIn: 'body',
  },
];

// ====================================================================
// Tables Mastery — Lesson 03: Cambridge IELTS 5 Academic, Test 4,
// Writing Task 1 ("Underground Railway Systems in Six Cities").
//
// SOURCE VERIFICATION NOTE: no official Cambridge sample PDF covering Test 4
// could be reached (Cambridge only publishes free "sample" PDFs for Test 1 of
// each book, and this task is in Test 4). The book/test/topic attribution
// and every cell of the dataset below were instead cross-checked against
// THREE independent, mutually unconnected secondary sources that all give
// identical values with no contradiction on any figure: ieltsmaterial.com's
// reproduction of the table, essay-forum.com's 2016 candidate submission
// with an attached photo of the original printed page, and
// ielts-writing.info's "IELTS Writing 5" practice-test mirror (labelled as
// book 5 in that site's own numbering). The exact printed page number (98)
// could not be independently confirmed from any of these three sources and
// is UNVERIFIED — flagged here rather than silently treated as confirmed.
//
// CRITICAL DATA-POLICY NOTE: this table has THREE independent measures per
// city (date opened, route length in km, passengers per year in millions) —
// never collapse them into one "biggest" ranking. The whole teaching point
// of this lesson is that the city leading one column does not necessarily
// lead another: London has the longest route (394 km) but is NOT the
// highest-passenger system (Tokyo is, at 1927 million, despite a shorter
// 155 km route); Kyoto is the one city where the lowest route length (11 km)
// and the lowest passenger count (45 million) genuinely agree. The table
// gives no information about WHY any city has the figures it does — no
// causal or efficiency claim ("a longer route causes more passengers",
// "City X's system is more efficient than City Y's") is supported by this
// data alone.
export const CAMBRIDGE_5_T4_UNDERGROUND_RAILWAYS: ChartDataset = {
  id: 'cambridge-5-t4-underground-railways',
  kind: 'table',
  title: 'Underground railway systems in six cities',
  unit: '',
  columnUnits: ['', ' km', ' million'],
  rowHeader: 'City',
  plainNumberColumns: [0],
  categories: ['Date opened', 'Kilometres of route', 'Passengers per year'],
  series: [
    { name: 'London', color: 'var(--chart-1)', values: [1863, 394, 775] },
    { name: 'Paris', color: 'var(--chart-2)', values: [1900, 199, 1191] },
    { name: 'Tokyo', color: 'var(--chart-3)', values: [1927, 155, 1927] },
    { name: 'Washington DC', color: 'var(--chart-4)', values: [1976, 126, 144] },
    { name: 'Kyoto', color: 'var(--chart-5)', values: [1981, 11, 45] },
    { name: 'Los Angeles', color: 'var(--chart-1)', values: [2001, 28, 50] },
  ],
  note: 'Source: Cambridge IELTS 5 Academic, Test 4, Writing Task 1 (printed page number unverified). Each city has three independent measures — date opened, route length, and annual passengers — and the leader in one column is not automatically the leader in another: London has the longest route but not the highest passenger count; Tokyo has a shorter route than London or Paris but the highest passenger count of all six cities; Kyoto is the only city where the shortest route and the lowest passenger count agree. The table gives no cause for any of these figures.',
};

// ---------------------------------------------------------------- Step 2: understand the question (concept)
export const TM3_UNDERSTAND_TASKS: ChartBoardTask[] = [
  {
    id: 'tm3-understand-three-measures', order: 1,
    prompt: 'This table gives THREE different measures for each city. What are they?',
    modelAnswer: 'The year the underground system opened, the length of its route in kilometres, and the number of passengers it carries per year, in millions.',
    acceptableAlternatives: [
      'Date opened, route length in km, and annual passengers in millions.',
      'তিনটা measure: কোন সালে খোলা হয়েছে, কত কিলোমিটার route, আর বছরে কত মিলিয়ন passenger।',
    ],
    belongsIn: 'introduction',
  },
  {
    id: 'tm3-understand-units', order: 2,
    prompt: 'What unit is the "Passengers per year" column measured in — is 1927 for Tokyo 1927 people, or something else?',
    modelAnswer: '1927 million passengers per year — the column header states the figures are in millions, so 1927 means 1,927,000,000 passengers, not 1,927 people.',
    acceptableAlternatives: [
      '1,927 million (nearly 2 billion) passengers per year, since the column is measured in millions.',
      '১৯২৭ মিলিয়ন passenger, মানুষ না — column-টা million-এ measure করা।',
    ],
    belongsIn: 'introduction',
  },
  {
    id: 'tm3-understand-date-not-age', order: 3,
    prompt: 'London\'s "Date opened" is 1863. Does the table directly give London\'s number of years in operation?',
    modelAnswer: 'No — the table only gives the year it opened (1863); the number of years in operation would have to be calculated from that date, and the table itself states no such figure.',
    acceptableAlternatives: [
      'No, only the opening year is given, not a ready-made "years in operation" figure.',
      'না, table-এ শুধু খোলার সাল দেওয়া আছে, operation-এর বছর সংখ্যা সরাসরি দেওয়া নেই।',
    ],
    belongsIn: 'introduction',
  },
];

// ---------------------------------------------------------------- Step 3: explore the table (concept)
export const TM3_EXPLORE_TASKS: ChartBoardTask[] = [
  {
    id: 'tm3-explore-cities', order: 1,
    prompt: 'How many cities does this table compare?',
    modelAnswer: 'Six — London, Paris, Tokyo, Washington DC, Kyoto, and Los Angeles.',
    acceptableAlternatives: ['6', 'ছয়টা শহর।'],
    belongsIn: 'introduction',
  },
  {
    id: 'tm3-explore-measures', order: 2,
    prompt: 'How many columns of data does the table give for each city?',
    modelAnswer: 'Three — date opened, kilometres of route, and passengers per year.',
    acceptableAlternatives: ['3', 'তিনটা column।'],
    belongsIn: 'introduction',
  },
];

// ---------------------------------------------------------------- Step 4: read down each column (concept)
export const TM3_COLUMN_TASKS: ChartBoardTask[] = [
  {
    id: 'tm3-col-oldest', order: 1,
    prompt: 'Which city has the OLDEST underground system (the earliest date opened)?',
    modelAnswer: 'London, opened in 1863.',
    acceptableAlternatives: ['London.', 'London — ১৮৬৩।'],
    belongsIn: 'body',
  },
  {
    id: 'tm3-col-newest', order: 2,
    prompt: 'Which city has the NEWEST underground system?',
    modelAnswer: 'Los Angeles, opened in 2001.',
    acceptableAlternatives: ['Los Angeles.', 'Los Angeles — ২০০১।'],
    belongsIn: 'body',
  },
  {
    id: 'tm3-col-longest-route', order: 3,
    prompt: 'Which city has the LONGEST route, in kilometres?',
    modelAnswer: 'London, at 394 km.',
    acceptableAlternatives: ['London.', 'London — ৩৯৪ কিমি।'],
    belongsIn: 'body',
  },
  {
    id: 'tm3-col-shortest-route', order: 4,
    prompt: 'Which city has the SHORTEST route?',
    modelAnswer: 'Kyoto, at 11 km.',
    acceptableAlternatives: ['Kyoto.', 'Kyoto — ১১ কিমি।'],
    belongsIn: 'body',
  },
  {
    id: 'tm3-col-most-passengers', order: 5,
    prompt: 'Which city carries the MOST passengers per year?',
    modelAnswer: 'Tokyo, at 1,927 million.',
    acceptableAlternatives: ['Tokyo.', 'Tokyo — ১৯২৭ মিলিয়ন।'],
    belongsIn: 'body',
  },
  {
    id: 'tm3-col-fewest-passengers', order: 6,
    prompt: 'Which city carries the FEWEST passengers per year?',
    modelAnswer: 'Kyoto, at 45 million.',
    acceptableAlternatives: ['Kyoto.', 'Kyoto — ৪৫ মিলিয়ন।'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Step 5: ranking-reversal explain (checked via tasks too)
export const TM3_REVERSAL_TASKS: ChartBoardTask[] = [
  {
    id: 'tm3-reversal-london-tokyo', order: 1,
    prompt: 'London has the longest route (394 km). Does it also carry the most passengers?',
    modelAnswer: 'No — Tokyo carries the most passengers (1,927 million) despite a much shorter route (155 km); London\'s 775 million is lower than both Tokyo\'s and Paris\'s.',
    acceptableAlternatives: [
      'No, Tokyo has more passengers with a shorter route; the longest-route city is not the highest-passenger city.',
      'না, Tokyo-র route ছোট কিন্তু passenger বেশি; সবচেয়ে লম্বা route-এর শহরই সবচেয়ে বেশি passenger বহন করে না।',
    ],
    belongsIn: 'body',
  },
  {
    id: 'tm3-reversal-kyoto-agrees', order: 2,
    prompt: 'For Kyoto, do the shortest-route ranking and the fewest-passengers ranking agree, or disagree?',
    modelAnswer: 'They agree — Kyoto has both the shortest route (11 km) and the fewest passengers (45 million); it is the one city in the table where the two rankings point the same way.',
    acceptableAlternatives: [
      'They agree; Kyoto is lowest on both measures.',
      'দুটোই একমত — Kyoto-র route সবচেয়ে ছোট আর passenger সবচেয়ে কম।',
    ],
    belongsIn: 'body',
  },
  {
    id: 'tm3-reversal-oldest-not-busiest', order: 3,
    prompt: 'Is the oldest system (London, 1863) also the busiest (most passengers)?',
    modelAnswer: 'No — London is the oldest, but Tokyo (opened in 1927, decades later) carries far more passengers; age and passenger volume do not move together here either.',
    acceptableAlternatives: [
      'No, the oldest system is not the one with the most passengers.',
      'না, সবচেয়ে পুরনো system-ই সবচেয়ে বেশি passenger বহন করে না।',
    ],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Step 6: data-selection challenge (meaning-based)
export const TM3_SELECTION_TASKS: ChartBoardTask[] = [
  {
    id: 'tm3-sel-central-reversal', order: 1,
    prompt: 'Is this fact worth including in a report: "Tokyo carries by far the most passengers of any city, despite having a shorter route than both London and Paris"?',
    modelAnswer: 'Yes — this is the single most important pattern in the table: route length and passenger volume do not rank the same way.',
    acceptableAlternatives: ['Yes, it is the central, most reportable contrast in this data.', 'হ্যাঁ, এটা table-এর সবচেয়ে গুরুত্বপূর্ণ pattern।'],
    belongsIn: 'overview',
  },
  {
    id: 'tm3-sel-kyoto-both-lowest', order: 2,
    prompt: 'Is this a valid comparison to report: "Kyoto has both the shortest route and the fewest passengers of all six cities"?',
    modelAnswer: 'Yes — both figures genuinely are the lowest in the table for Kyoto, so this is a valid, supported pattern, unlike the other five cities where the two measures diverge.',
    acceptableAlternatives: ['Yes, Kyoto is lowest on both measures.', 'হ্যাঁ, Kyoto দুটো measure-এই সবচেয়ে কম।'],
    belongsIn: 'body',
  },
  {
    id: 'tm3-sel-minor-isolated', order: 3,
    prompt: 'Is this fact worth including on its own: "Washington DC\'s route is 126 kilometres long"?',
    modelAnswer: 'Not on its own — an isolated figure like this is a minor detail; it becomes more useful compared with another city\'s figure, such as noting its passenger count (144 million) is lower than Los Angeles\'s shorter, newer system might suggest.',
    acceptableAlternatives: ['Not alone — more useful as part of a comparison.', 'শুধু এই figure-টা একা গুরুত্বপূর্ণ না, comparison-এর অংশ হিসেবে কাজে লাগে।'],
    belongsIn: 'body',
  },
  {
    id: 'tm3-sel-invalid-causal', order: 4,
    prompt: 'A student wrote: "London\'s route is so long because it is the oldest system." Is this a valid use of the table?',
    modelAnswer: 'No — the table gives no reason why any system has the length it does; stating a cause like this is an unsupported claim the data does not provide.',
    acceptableAlternatives: ['No, the table gives no causal information, only figures.', 'না, table কোনো কারণ বলে না, শুধু figure দেয়।'],
    belongsIn: 'body',
  },
  {
    id: 'tm3-sel-invalid-efficiency', order: 5,
    prompt: 'A student wrote: "Tokyo\'s system is more efficient than London\'s because it carries more passengers on a shorter route." Is this a valid claim from the table?',
    modelAnswer: 'No — "efficient" is an interpretation the table does not support; the table only states route length and passenger counts, not any measure of efficiency, capacity, or quality.',
    acceptableAlternatives: ['No, "efficiency" is not something this table measures or supports.', 'না, "efficient" শব্দটা table measure করে না, এটা table-এর data থেকে বলা যায় না।'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Unsupported-claim guards (critical misconceptions)
export const TM3_UNSUPPORTED_TASKS: ChartBoardTask[] = [
  {
    id: 'tm3-unsupported-cause-passengers', order: 1,
    prompt: 'Can we say from this table WHY Tokyo has so many more passengers than London, despite a shorter route?',
    modelAnswer: 'No — the table gives no reason for the difference (such as population density or ticket price); it only states the measured figures, so any explanation of cause would be an unsupported claim.',
    acceptableAlternatives: ['No, the table gives no causal information at all, only statistics.', 'না, table কোনো কারণ বলে না, শুধু figure দেয়।'],
    belongsIn: 'body',
  },
  {
    id: 'tm3-unsupported-years-operating', order: 2,
    prompt: 'A student wrote: "London\'s underground has been operating for over 150 years." Is this directly stated in the table?',
    modelAnswer: 'Not directly — the table states the opening year (1863), not a ready-made "years in operation" figure; this would need to be calculated and checked against the report\'s own stated year, not simply assumed.',
    acceptableAlternatives: ['Not directly stated — it would need to be calculated from the opening year.', 'সরাসরি বলা নেই — খোলার সাল থেকে বের করতে হবে, table নিজে এটা দেয় না।'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Steps: writing (English production)
export const TM3_WRITING_TASKS: ChartBoardTask[] = [
  {
    id: 'tm3-write-introduction', order: 1,
    prompt: 'Write an accurate introduction paraphrasing this Task 1 question.',
    modelAnswer: 'The table shows the date each underground railway system opened, the length of its route, and the number of passengers it carries per year, for six cities.',
    acceptableAlternatives: [
      'The table gives information about the underground railway systems of six cities, covering when each opened, route length, and annual passenger numbers.',
    ],
    requiredLanguage: 'en',
    evaluationCriteria: ['Names the table (not a graph/chart)', 'Mentions all three measures (date opened, route length, passengers)', 'Mentions six cities', 'Does not state or imply a cause'],
    belongsIn: 'introduction',
  },
  {
    id: 'tm3-write-overview', order: 2,
    prompt: 'Write a one- or two-sentence overview covering the two most important overall patterns.',
    modelAnswer: 'London has the oldest and longest underground system, yet Tokyo carries by far the most passengers despite a considerably shorter route, while Kyoto has both the shortest route and the fewest passengers of all six cities.',
    acceptableAlternatives: [
      'Overall, the city with the longest route is not the one with the most passengers, and Kyoto has the lowest figures on both of those measures.',
    ],
    requiredLanguage: 'en',
    evaluationCriteria: ['States London as oldest/longest route', 'States Tokyo as highest passengers despite a shorter route', 'Does not list every individual figure'],
    belongsIn: 'overview',
  },
];

// ---------------------------------------------------------------- Guided body-paragraph practice (common mistakes)
export const TM3_BODY_PRACTICE_TASKS: ChartBoardTask[] = [
  {
    id: 'tm3-body-longest-is-busiest', order: 1,
    prompt: 'A student wrote: "London is the busiest system, since it has the longest route." What is wrong?',
    modelAnswer: 'This confuses route length with passenger volume — London has the longest route (394 km), but Tokyo carries the most passengers (1,927 million); "busiest" should refer to passenger numbers, not route length.',
    acceptableAlternatives: ['It wrongly treats the longest route as the most passengers; Tokyo has the most passengers.', 'এটা ভুল, route length মানে passenger সংখ্যা না; Tokyo-র passenger সবচেয়ে বেশি।'],
    belongsIn: 'body',
  },
  {
    id: 'tm3-body-millions-as-units', order: 2,
    prompt: 'A student wrote: "Tokyo carries 1,927 passengers every year." What is wrong?',
    modelAnswer: 'This drops the "million" — the figure is 1,927 million passengers per year, not 1,927 individual passengers; the column\'s own unit must be kept.',
    acceptableAlternatives: ['It omits "million"; the real figure is 1,927 million.', 'এটা ভুল, "million" বাদ পড়ে গেছে; আসল figure ১৯২৭ মিলিয়ন।'],
    belongsIn: 'body',
  },
  {
    id: 'tm3-body-wrong-city-figure', order: 3,
    prompt: 'A student wrote: "Paris has the shortest route, at 11 kilometres." What is wrong?',
    modelAnswer: '11 km belongs to Kyoto, not Paris — Paris\'s own route is 199 km; the figure and the city have been mismatched.',
    acceptableAlternatives: ['11 km is Kyoto\'s figure, not Paris\'s; Paris\'s route is 199 km.', '১১ কিমি Kyoto-র figure, Paris-এর না।'],
    belongsIn: 'body',
  },
  {
    id: 'tm3-body-causal-claim', order: 4,
    prompt: 'A student wrote: "Tokyo has more passengers because its system is newer than London\'s." What is wrong?',
    modelAnswer: 'This is an unsupported cause — the table gives no reason for the passenger difference, and the claim is also inaccurate, since Tokyo (1927) is not newer than London (1863) but IS older than Los Angeles (2001); neither age nor any other cause is supported by the table.',
    acceptableAlternatives: ['The table gives no cause for passenger differences, and the age comparison is also wrong.', 'table কোনো কারণ দেয় না, আর age-এর comparison-টাও ভুল।'],
    belongsIn: 'body',
  },
  {
    id: 'tm3-body-date-as-age', order: 5,
    prompt: 'A student wrote: "Washington DC\'s underground is 1,976 years old." What is wrong?',
    modelAnswer: 'This confuses the opening YEAR (1976) with an AGE — 1976 is the date it opened, not a number of years; treating a year as a year-count misreads the column entirely.',
    acceptableAlternatives: ['It treats a date (1976) as if it were a number of years.', 'এটা ভুল, ১৯৭৬ হলো খোলার সাল, বয়স না।'],
    belongsIn: 'body',
  },
];

// ====================================================================
// Tables Mastery — Lesson 04: Cambridge IELTS 20 Academic, Test 1,
// Writing Task 1 ("Population of New York City, 1800-2000"). THREE
// separate, related tables — not one table with several columns — so the
// new skill is synthesising across tables: Table 2 (Manhattan) and Table 3
// (the other four districts combined) always add up to Table 1 (the NYC
// total), and Manhattan's share of the city and Manhattan's own population
// do not always move the same way.
//
// SOURCE VERIFICATION NOTE: no official Cambridge sample PDF for this very
// recently published book was reachable. Every figure below was cross-
// checked against THREE independent, mutually unconnected secondary
// sources (howtodoielts.com, ieltsanswers.com, ieltsjustwrite.com, plus a
// fourth, a Scribd transcription, agreeing on every figure but one) with no
// contradiction once each year's two sub-totals were checked against the
// city total: 60,515 + 18,701 = 79,216 (1800); 1,850,093 + 1,587,109 =
// 3,437,202 (1900); 1,538,096 + 6,471,089 = 8,009,185 (2000). Two sources
// gave a different 1800 "other districts" figure (18,710) and a different
// 2000 Manhattan figure (1,538,098); both fail the addition check above and
// were rejected in favour of the three-source, arithmetic-confirmed values
// used here. The exact printed page number could not be independently
// confirmed and is UNVERIFIED — flagged here rather than silently treated
// as confirmed.
//
// CRITICAL DATA-POLICY NOTE: these are THREE SEPARATE tables, never to be
// collapsed into one. Table 3 is the COMBINED population of Brooklyn, the
// Bronx, Queens and Staten Island together — the data gives no individual
// figure for any one of those four districts, so no claim about "Brooklyn"
// or "the Bronx" alone is supported. Manhattan's PERCENTAGE SHARE of the
// city falls in every period (76% -> 54% -> 19%), but Manhattan's own
// ABSOLUTE population does NOT fall in every period — it rises sharply from
// 1800 to 1900 (60,515 -> 1,850,093) and only falls from 1900 to 2000
// (1,850,093 -> 1,538,096). A falling share and a falling population are not
// the same claim. The tables give no reason for any of these changes.
export const CAMBRIDGE_20_T1_NYC_TOTAL_POPULATION: ChartDataset = {
  id: 'cambridge-20-t1-nyc-total-population',
  kind: 'table',
  title: 'Total population of New York City, 1800-2000',
  unit: '',
  rowHeader: 'Year',
  categories: ['Population'],
  series: [
    { name: '1800', color: 'var(--chart-1)', values: [79216] },
    { name: '1900', color: 'var(--chart-2)', values: [3437202] },
    { name: '2000', color: 'var(--chart-3)', values: [8009185] },
  ],
  note: 'Source: Cambridge IELTS 20 Academic, Test 1, Writing Task 1, Table 1 of 3 (printed page number unverified). The total population of New York City as a whole; Tables 2 and 3 break this same total down into Manhattan and the other four districts combined.',
};

export const CAMBRIDGE_20_T1_NYC_MANHATTAN_POPULATION: ChartDataset = {
  id: 'cambridge-20-t1-nyc-manhattan-population',
  kind: 'table',
  title: 'Population of Manhattan, 1800-2000',
  unit: '',
  columnUnits: ['', ' %'],
  rowHeader: 'Year',
  categories: ['Population', 'Percentage of NYC total'],
  series: [
    { name: '1800', color: 'var(--chart-1)', values: [60515, 76] },
    { name: '1900', color: 'var(--chart-2)', values: [1850093, 54] },
    { name: '2000', color: 'var(--chart-3)', values: [1538096, 19] },
  ],
  note: 'Source: Cambridge IELTS 20 Academic, Test 1, Writing Task 1, Table 2 of 3 (printed page number unverified). Manhattan\'s population and its share of the NYC total; its share falls every period, but its own population rises from 1800 to 1900 before falling from 1900 to 2000.',
};

export const CAMBRIDGE_20_T1_NYC_OTHER_DISTRICTS_POPULATION: ChartDataset = {
  id: 'cambridge-20-t1-nyc-other-districts-population',
  kind: 'table',
  title: 'Combined population of Brooklyn, the Bronx, Queens and Staten Island, 1800-2000',
  unit: '',
  columnUnits: ['', ' %'],
  rowHeader: 'Year',
  categories: ['Population', 'Percentage of NYC total'],
  series: [
    { name: '1800', color: 'var(--chart-1)', values: [18701, 24] },
    { name: '1900', color: 'var(--chart-2)', values: [1587109, 46] },
    { name: '2000', color: 'var(--chart-3)', values: [6471089, 81] },
  ],
  note: 'Source: Cambridge IELTS 20 Academic, Test 1, Writing Task 1, Table 3 of 3 (printed page number unverified). The COMBINED population of Brooklyn, the Bronx, Queens and Staten Island together — no individual figure for any one of these four districts is given; both measures rise every period.',
};

// A single consolidated view of the exact same data as the three tables
// above, used ONLY for the final independent-writing screen (the Lesson
// shape takes one `finalPrompt.chartId`, never several) so the learner can
// see every figure while writing. The real Cambridge question, and every
// earlier step of this lesson, presents this as three separate tables —
// this merged view is a Mino convenience, not a fourth Cambridge table.
export const CAMBRIDGE_20_T1_NYC_POPULATION_COMBINED: ChartDataset = {
  id: 'cambridge-20-t1-nyc-population-combined',
  kind: 'table',
  title: 'New York City population: total, Manhattan, and the other four districts, 1800-2000',
  unit: '',
  columnUnits: ['', '', ' %', '', ' %'],
  rowHeader: 'Year',
  categories: ['NYC total', 'Manhattan population', 'Manhattan % of total', 'Other districts population', 'Other districts % of total'],
  series: [
    { name: '1800', color: 'var(--chart-1)', values: [79216, 60515, 76, 18701, 24] },
    { name: '1900', color: 'var(--chart-2)', values: [3437202, 1850093, 54, 1587109, 46] },
    { name: '2000', color: 'var(--chart-3)', values: [8009185, 1538096, 19, 6471089, 81] },
  ],
  note: 'This is a single consolidated view of the same data as the three separate Cambridge tables taught earlier in this lesson (NYC total; Manhattan; the other four districts combined), shown together only to make the final independent-writing task practical.',
};

// ---------------------------------------------------------------- Step 2: understand the question (concept)
export const TM4_UNDERSTAND_TASKS: ChartBoardTask[] = [
  {
    id: 'tm4-understand-three-tables', order: 1,
    prompt: 'This question gives THREE separate tables, not one. What does each table show?',
    modelAnswer: 'Table 1 shows the total population of New York City; Table 2 shows the population of Manhattan alone; Table 3 shows the combined population of the other four districts (Brooklyn, the Bronx, Queens and Staten Island).',
    acceptableAlternatives: [
      'Table 1: NYC total. Table 2: Manhattan. Table 3: the other four districts combined.',
      'তিনটা table: ১) NYC-র total population, ২) শুধু Manhattan-এর population, ৩) বাকি চার district মিলিয়ে population।',
    ],
    belongsIn: 'introduction',
  },
  {
    id: 'tm4-understand-add-up', order: 2,
    prompt: 'How are Table 2 and Table 3 related to Table 1, for any given year?',
    modelAnswer: 'Table 2\'s figure plus Table 3\'s figure for that year always equals Table 1\'s total for the same year — Manhattan\'s population plus the other four districts\' combined population equals the whole city\'s population.',
    acceptableAlternatives: [
      'They add up to Table 1 — Manhattan + the other four districts = the NYC total.',
      'Table 2 আর Table 3 যোগ করলে Table 1-এর total পাওয়া যায়।',
    ],
    belongsIn: 'introduction',
  },
  {
    id: 'tm4-understand-no-individual-boroughs', order: 3,
    prompt: 'Does Table 3 give a separate figure for Brooklyn alone, or for the Bronx alone?',
    modelAnswer: 'No — Table 3 only gives the COMBINED figure for all four districts (Brooklyn, the Bronx, Queens and Staten Island) together; no individual district among those four has its own stated figure.',
    acceptableAlternatives: [
      'No, only the four districts\' combined total is given, never one of them alone.',
      'না, Table 3 চারটা district মিলিয়ে একসাথে figure দেয়, একা Brooklyn বা Bronx-এর আলাদা figure নেই।',
    ],
    belongsIn: 'introduction',
  },
];

// ---------------------------------------------------------------- Step 3: explore each table in turn (concept)
export const TM4_EXPLORE_TABLE1_TASKS: ChartBoardTask[] = [
  {
    id: 'tm4-explore-table1-years', order: 1,
    prompt: 'This is Table 1. How many years does it cover, and which years are they?',
    modelAnswer: 'Three years: 1800, 1900 and 2000.',
    acceptableAlternatives: ['3 years — 1800, 1900, 2000.', 'তিনটা সাল — ১৮০০, ১৯০০, ২০০০।'],
    belongsIn: 'introduction',
  },
];

export const TM4_EXPLORE_TABLE2_TASKS: ChartBoardTask[] = [
  {
    id: 'tm4-explore-table2-measures', order: 1,
    prompt: 'This is Table 2 (Manhattan). How many separate figures does it give for each year?',
    modelAnswer: 'Two — Manhattan\'s actual population and its percentage share of the NYC total for that year.',
    acceptableAlternatives: ['2 — population and percentage of the total.', '২টা — population আর NYC total-এর percentage।'],
    belongsIn: 'introduction',
  },
];

export const TM4_EXPLORE_TABLE3_TASKS: ChartBoardTask[] = [
  {
    id: 'tm4-explore-table3-combined', order: 1,
    prompt: 'This is Table 3. Does it give a separate population figure for Brooklyn, or for the Bronx, individually?',
    modelAnswer: 'No — Table 3 gives only the combined population of all four districts (Brooklyn, the Bronx, Queens and Staten Island) together, never one of them alone.',
    acceptableAlternatives: ['No, only the combined total for all four districts together.', 'না, শুধু চারটা district মিলিয়ে একসাথে figure, একা কোনোটার না।'],
    belongsIn: 'introduction',
  },
];

// ---------------------------------------------------------------- Step 4: cross-table arithmetic check (new central skill)
export const TM4_CROSSCHECK_TASKS: ChartBoardTask[] = [
  {
    id: 'tm4-crosscheck-1800', order: 1,
    prompt: 'Does Manhattan\'s 1800 population (60,515) plus the other four districts\' 1800 population (18,701) equal the NYC total for 1800 (79,216)?',
    modelAnswer: 'Yes — 60,515 + 18,701 = 79,216, exactly matching Table 1\'s 1800 total; this confirms the three tables are consistent with each other.',
    acceptableAlternatives: ['Yes, they add up exactly to the 1800 total.', 'হ্যাঁ, ৬০,৫১৫ + ১৮,৭০১ = ৭৯,২১৬, ঠিক Table ১-এর ১৮০০ total-এর সাথে মিলে যায়।'],
    belongsIn: 'body',
  },
  {
    id: 'tm4-crosscheck-1900', order: 2,
    prompt: 'Does Manhattan\'s 1900 population (1,850,093) plus the other districts\' 1900 population (1,587,109) equal the NYC total for 1900 (3,437,202)?',
    modelAnswer: 'Yes — 1,850,093 + 1,587,109 = 3,437,202, exactly matching Table 1\'s 1900 total.',
    acceptableAlternatives: ['Yes, they add up exactly to the 1900 total.', 'হ্যাঁ, এটা ঠিক ১৯০০ সালের total-এর সাথে মিলে যায়।'],
    belongsIn: 'body',
  },
  {
    id: 'tm4-crosscheck-percentages-1900', order: 3,
    prompt: 'Do Manhattan\'s 1900 percentage (54%) and the other districts\' 1900 percentage (46%) add up to 100%?',
    modelAnswer: 'Yes — 54% + 46% = 100%, as they must, since together Manhattan and the other four districts make up the whole of New York City.',
    acceptableAlternatives: ['Yes, 54 + 46 = 100%.', 'হ্যাঁ, ৫৪% + ৪৬% = ১০০%।'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Step 5: the share-vs-population reversal (central teaching point)
export const TM4_REVERSAL_TASKS: ChartBoardTask[] = [
  {
    id: 'tm4-reversal-share-every-period', order: 1,
    prompt: 'Does Manhattan\'s PERCENTAGE SHARE of the city fall in every period (1800-1900 and 1900-2000)?',
    modelAnswer: 'Yes — Manhattan\'s share falls continuously: 76% in 1800, down to 54% in 1900, down again to 19% in 2000.',
    acceptableAlternatives: ['Yes, the share falls every period: 76% to 54% to 19%.', 'হ্যাঁ, Manhattan-এর share প্রতি periodeই কমেছে: ৭৬% থেকে ৫৪% থেকে ১৯%।'],
    belongsIn: 'body',
  },
  {
    id: 'tm4-reversal-population-not-every-period', order: 2,
    prompt: 'Does Manhattan\'s ACTUAL POPULATION (not its share) also fall in every period?',
    modelAnswer: 'No — Manhattan\'s population rises sharply from 1800 to 1900 (60,515 to 1,850,093) and only falls from 1900 to 2000 (1,850,093 to 1,538,096); a falling share and a falling population are not the same thing.',
    acceptableAlternatives: [
      'No, Manhattan\'s population rose from 1800 to 1900, and fell only from 1900 to 2000.',
      'না, Manhattan-এর আসল population ১৮০০ থেকে ১৯০০ পর্যন্ত বেড়েছে, শুধু ১৯০০ থেকে ২০০০ পর্যন্ত কমেছে।',
    ],
    belongsIn: 'body',
  },
  {
    id: 'tm4-reversal-other-districts-both-rise', order: 3,
    prompt: 'For the other four districts combined, do BOTH the population and the percentage share rise in every period?',
    modelAnswer: 'Yes — both measures rise every period for the other four districts: population from 18,701 to 1,587,109 to 6,471,089, and share from 24% to 46% to 81%.',
    acceptableAlternatives: ['Yes, both the population and the share rise every period.', 'হ্যাঁ, বাকি চার district-এর population আর share দুটোই প্রতি periodeই বেড়েছে।'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Step 6: data-selection challenge (meaning-based)
export const TM4_SELECTION_TASKS: ChartBoardTask[] = [
  {
    id: 'tm4-sel-central-reversal', order: 1,
    prompt: 'Is this worth including in a report: "Manhattan\'s share of the city\'s population fell from 76% in 1800 to just 19% in 2000, even though its own population grew many times over"?',
    modelAnswer: 'Yes — this is the central pattern in the data: a falling share alongside a (non-monotonically) rising population is the most reportable, counter-intuitive feature of these tables.',
    acceptableAlternatives: ['Yes, it is the single most important pattern here.', 'হ্যাঁ, এটা এই tables-এর সবচেয়ে গুরুত্বপূর্ণ pattern।'],
    belongsIn: 'overview',
  },
  {
    id: 'tm4-sel-minor-isolated', order: 2,
    prompt: 'Is this fact worth including on its own: "the NYC total in 1900 was 3,437,202"?',
    modelAnswer: 'Not on its own — a single isolated total is a minor detail; it becomes far more useful once compared with how that total splits between Manhattan (54%) and the other districts (46%) in the same year.',
    acceptableAlternatives: ['Not alone — more useful as part of a comparison with the split between districts.', 'শুধু এই figure-টা একা গুরুত্বপূর্ণ না, একই সালের split-এর সাথে compare করলে কাজে লাগে।'],
    belongsIn: 'body',
  },
  {
    id: 'tm4-sel-invalid-individual-borough', order: 3,
    prompt: 'A student wrote: "Brooklyn\'s population grew faster than any other district." Is this a valid claim from these tables?',
    modelAnswer: 'No — Table 3 only gives the COMBINED figure for Brooklyn, the Bronx, Queens and Staten Island together; the tables give no individual figure for Brooklyn alone, so no claim can be made about Brooklyn specifically.',
    acceptableAlternatives: ['No, there is no individual Brooklyn figure in these tables, only a combined one.', 'না, এই tables-এ একা Brooklyn-এর কোনো figure নেই, শুধু combined figure আছে।'],
    belongsIn: 'body',
  },
  {
    id: 'tm4-sel-invalid-causal', order: 4,
    prompt: 'A student wrote: "Manhattan\'s share fell because of changes in immigration policy." Is this a valid use of the tables?',
    modelAnswer: 'No — the tables give no reason for the shift in population distribution; stating a cause like immigration policy is an unsupported claim the data does not provide.',
    acceptableAlternatives: ['No, the tables give no causal information, only population figures.', 'না, এই table কোনো কারণ বলে না, শুধু population figure দেয়।'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Unsupported-claim guards (critical misconceptions)
export const TM4_UNSUPPORTED_TASKS: ChartBoardTask[] = [
  {
    id: 'tm4-unsupported-cause-reversal', order: 1,
    prompt: 'Can we say from these tables WHY Manhattan\'s share of the population fell so sharply while the other districts\' share rose?',
    modelAnswer: 'No — the tables give no reason for the shift (such as housing development, transport links, or migration patterns); they only state the measured population and percentage figures, so any explanation of cause would be an unsupported claim.',
    acceptableAlternatives: ['No, the tables give no causal information at all, only statistics.', 'না, table কোনো কারণ বলে না, শুধু figure দেয়।'],
    belongsIn: 'body',
  },
  {
    id: 'tm4-unsupported-individual-district-trend', order: 2,
    prompt: 'A student wrote: "Staten Island grew the slowest of the four outer districts." Is this directly stated in the tables?',
    modelAnswer: 'No — the tables never separate the four outer districts from one another; only their combined total is given, so no individual district\'s trend, including Staten Island\'s, is directly stated.',
    acceptableAlternatives: ['No, the four districts are never given separately, only combined.', 'না, চারটা district আলাদাভাবে কখনো দেওয়া হয়নি, শুধু combined।'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Steps: writing (English production)
export const TM4_WRITING_TASKS: ChartBoardTask[] = [
  {
    id: 'tm4-write-introduction', order: 1,
    prompt: 'Write an accurate introduction paraphrasing this Task 1 question.',
    modelAnswer: 'The tables show the total population of New York City, and how that population was divided between Manhattan and the city\'s other four districts combined, between 1800 and 2000.',
    acceptableAlternatives: [
      'The tables give information about the population of New York City as a whole and its division between Manhattan and the other four districts, from 1800 to 2000.',
    ],
    requiredLanguage: 'en',
    evaluationCriteria: ['Names three tables or a total/Manhattan/other-districts split', 'Mentions 1800 to 2000', 'Does not state or imply a cause'],
    belongsIn: 'introduction',
  },
  {
    id: 'tm4-write-overview', order: 2,
    prompt: 'Write a one- or two-sentence overview covering the two most important overall patterns.',
    modelAnswer: 'New York City\'s total population grew enormously over the two centuries, but Manhattan\'s share of that total fell continuously, from a clear majority in 1800 to a small minority in 2000, while the other four districts came to dominate the city\'s population by the end of the period.',
    acceptableAlternatives: [
      'Overall, the city\'s population grew hugely, and the balance between Manhattan and the other districts reversed, with Manhattan going from the large majority to a small minority of the total.',
    ],
    requiredLanguage: 'en',
    evaluationCriteria: ['States the huge overall population growth', 'States Manhattan\'s share falling / the other districts\' share rising', 'Does not list every individual figure'],
    belongsIn: 'overview',
  },
];

// ---------------------------------------------------------------- Guided body-paragraph practice (common mistakes)
export const TM4_BODY_PRACTICE_TASKS: ChartBoardTask[] = [
  {
    id: 'tm4-body-share-vs-population', order: 1,
    prompt: 'A student wrote: "Manhattan\'s population fell between 1800 and 1900, since its share of the city fell." What is wrong?',
    modelAnswer: 'This confuses share with population — Manhattan\'s SHARE did fall (76% to 54%), but its actual POPULATION rose sharply over the same period, from 60,515 to 1,850,093; a falling share does not mean a falling population.',
    acceptableAlternatives: ['It wrongly assumes a falling share means a falling population; Manhattan\'s population actually rose in that period.', 'এটা ভুল, share কমলেও Manhattan-এর population আসলে বেড়েছে এই periode।'],
    belongsIn: 'body',
  },
  {
    id: 'tm4-body-wrong-total', order: 2,
    prompt: 'A student wrote: "The NYC total in 2000 was 6,471,089." What is wrong?',
    modelAnswer: '6,471,089 is the OTHER DISTRICTS\' combined figure for 2000, not the NYC total — the real 2000 total is 8,009,185; the figure and the table have been mismatched.',
    acceptableAlternatives: ['6,471,089 is the other-districts figure, not the NYC total; the real total is 8,009,185.', '৬,৪৭১,০৮৯ হলো other districts-এর figure, NYC total না; আসল total ৮,০০৯,১৮৫।'],
    belongsIn: 'body',
  },
  {
    id: 'tm4-body-individual-borough-claim', order: 3,
    prompt: 'A student wrote: "Queens had the largest population among the four outer districts in 2000." What is wrong?',
    modelAnswer: 'This claims something the tables never state — only the four districts\' COMBINED total (6,471,089 in 2000) is given; there is no individual figure for Queens, Brooklyn, the Bronx or Staten Island to compare.',
    acceptableAlternatives: ['The tables give no individual figure for Queens or any other single outer district.', 'এই table-এ Queens-এর একা কোনো figure নেই, শুধু combined figure আছে।'],
    belongsIn: 'body',
  },
  {
    id: 'tm4-body-causal-claim', order: 4,
    prompt: 'A student wrote: "The other districts grew faster because Manhattan ran out of space." What is wrong?',
    modelAnswer: 'This is an unsupported cause — the tables give no reason for the population shift, such as available space, housing policy or transport; only the figures themselves are stated.',
    acceptableAlternatives: ['The tables give no cause for the shift, only the figures.', 'table কোনো কারণ দেয় না, শুধু figure দেয়।'],
    belongsIn: 'body',
  },
  {
    id: 'tm4-body-percentage-as-count', order: 5,
    prompt: 'A student wrote: "81 people out of every district lived outside Manhattan in 2000." What is wrong?',
    modelAnswer: 'This confuses a PERCENTAGE with a literal headcount — 81% means 81 out of every 100 people, not 81 people from "every district"; the figure is a share of the whole city\'s population, not a count tied to each district.',
    acceptableAlternatives: ['It misreads 81% as a literal count of people rather than a percentage of the total.', 'এটা ভুল, ৮১% মানে প্রতি ১০০ জনে ৮১ জন, "প্রতি district থেকে ৮১ জন" না।'],
    belongsIn: 'body',
  },
];
