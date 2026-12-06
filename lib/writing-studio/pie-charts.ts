// Pie Chart Mastery — Lesson 01: Cambridge IELTS 14 Academic, Test 1, Writing
// Task 1. Three separate pie charts (sodium, saturated fat, added sugar),
// each over the same four meal categories, each its own 100% whole. The
// authentic task and chart data are from the Cambridge source; the teaching
// explanations, practice questions and model answer below are original Mino
// instructional content, never attributed to Cambridge as an official answer.
//
// CRITICAL DATA-POLICY NOTE (do not relax when editing): each series value is
// the share of that nutrient's OVERALL intake associated with a meal
// category — never the composition of the meal itself, never a gram amount,
// and never a share of people. "43% of sodium intake is associated with
// dinner" is correct; "dinner contains 43% sodium" is a core misunderstanding
// this lesson exists to prevent. See Part 3 of the spec.

import type { ChartBoardTask, ChartDataset } from './types';

export const CAMBRIDGE_14_T1_THREE_NUTRIENTS: ChartDataset = {
  id: 'cambridge-14-t1-three-nutrients',
  kind: 'pie',
  title: 'Average percentages of nutrients in typical American meals',
  unit: '%',
  categories: ['Breakfast', 'Lunch', 'Dinner', 'Snacks'],
  series: [
    { name: 'Sodium', color: 'var(--chart-1)', values: [14, 29, 43, 14] },
    { name: 'Saturated fat', color: 'var(--chart-2)', values: [16, 26, 37, 21] },
    { name: 'Added sugar', color: 'var(--chart-3)', values: [16, 19, 23, 42] },
  ],
  note: 'Source: Cambridge IELTS 14 Academic, Test 1, Writing Task 1. Each pie chart is its own complete 100% whole — the three charts are not parts of one combined total, and the figures are a share of each nutrient\'s intake, not the composition of any meal.',
};

// ---------------------------------------------------------------- Stage 1: meet the pie chart (concept, Mode 1)
export const PIE_INTRO_TASKS: ChartBoardTask[] = [
  {
    id: 'pie-s1-whole', order: 1,
    prompt: 'If all slices in a pie chart represent a complete whole, what should their total be?',
    modelAnswer: '100%.',
    acceptableAlternatives: ['100 percent', '100', 'এক শ শতাংশ।', 'শতভাগ।'],
    belongsIn: 'introduction',
  },
];

// ---------------------------------------------------------------- Stage 3: main features per chart (Mode 1)
export const PIE_MAIN_FEATURE_TASKS: ChartBoardTask[] = [
  {
    id: 'pie-s3-q1-sodium-largest', order: 1,
    prompt: 'Which meal accounts for the largest share of sodium?',
    modelAnswer: 'Dinner.',
    acceptableAlternatives: ['Dinner, at 43%.', 'ডিনার।'],
    belongsIn: 'body',
  },
  {
    id: 'pie-s3-q2-sodium-equal', order: 2,
    prompt: 'Which two meals have equal sodium proportions?',
    modelAnswer: 'Breakfast and snacks.',
    acceptableAlternatives: ['Both breakfast and snacks have 14%.', 'সকালের নাশতা ও snacks দুটিতেই ১৪%।'],
    belongsIn: 'body',
  },
  {
    id: 'pie-s3-q3-fat-largest', order: 3,
    prompt: 'Which meal accounts for the largest share of saturated fat?',
    modelAnswer: 'Dinner.',
    acceptableAlternatives: ['Dinner, at 37%.', 'ডিনার।'],
    belongsIn: 'body',
  },
  {
    id: 'pie-s3-q4-fat-smallest', order: 4,
    prompt: 'Which meal has the lowest share of saturated fat?',
    modelAnswer: 'Breakfast.',
    acceptableAlternatives: ['Breakfast, at 16%.', 'সকালের নাশতা।'],
    belongsIn: 'body',
  },
  {
    id: 'pie-s3-q5-sugar-largest', order: 5,
    prompt: 'Which meal has the largest share of added sugar?',
    modelAnswer: 'Snacks.',
    acceptableAlternatives: ['Snacks, at 42%.', 'Snacks।'],
    belongsIn: 'body',
  },
  {
    id: 'pie-s3-q6-sugar-smallest', order: 6,
    prompt: 'Which meal has the lowest share of added sugar?',
    modelAnswer: 'Breakfast.',
    acceptableAlternatives: ['Breakfast, at 16%.', 'সকালের নাশতা।'],
    belongsIn: 'body',
  },
  {
    id: 'pie-s3-q7-dinner-vs-lunch', order: 7,
    prompt: 'Is dinner\'s share higher than lunch\'s for all three nutrients?',
    modelAnswer: 'Yes — dinner (43%, 37%, 23%) is higher than lunch (29%, 26%, 19%) for sodium, saturated fat and added sugar alike.',
    acceptableAlternatives: ['Yes, dinner beats lunch in all three charts.', 'হ্যাঁ, তিনটা chart-এই dinner lunch-এর চেয়ে বেশি।'],
    evaluationCriteria: ['Answers yes and shows awareness that this holds for all three nutrients, not just one'],
    belongsIn: 'overview',
  },
  {
    id: 'pie-s3-q8-sugar-different', order: 8,
    prompt: 'Does added sugar follow the same distribution pattern as sodium and saturated fat?',
    modelAnswer: 'No — sodium and saturated fat both peak at dinner, but added sugar peaks at snacks instead.',
    acceptableAlternatives: ['No, added sugar is different — its biggest share is snacks, not dinner.', 'না, added sugar আলাদা — এর largest share snacks-এ, dinner-এ না।'],
    evaluationCriteria: ['Says no and names snacks as added sugar\'s peak (the actual contrast), not just "it\'s different"'],
    belongsIn: 'overview',
  },
];

// ---------------------------------------------------------------- Stage 4: cross-chart comparison (Mode 1)
export const PIE_CROSS_CHART_TASKS: ChartBoardTask[] = [
  {
    id: 'pie-s4-dinner-across', order: 1,
    prompt: 'Compare dinner\'s share across all three nutrients. Which is highest and which is lowest for dinner?',
    modelAnswer: 'For dinner, sodium (43%) is highest, saturated fat (37%) is second, and added sugar (23%) is considerably lower than the other two.',
    acceptableAlternatives: ['Dinner is highest in sodium, then saturated fat, then added sugar is much lower.'],
    evaluationCriteria: ['Correctly orders dinner\'s three figures (43% > 37% > 23%)'],
    belongsIn: 'body',
  },
  {
    id: 'pie-s4-sugar-across', order: 2,
    prompt: 'Compare added sugar across all four meals. Which meal is nearly twice as high as dinner\'s figure?',
    modelAnswer: 'Snacks, at 42%, is almost twice dinner\'s 23% for added sugar.',
    acceptableAlternatives: ['Snacks (42%) is nearly double dinner (23%) for added sugar.'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Stage 5: percentage points vs percentage change (critical skill)
export const PIE_PERCENTAGE_POINT_TASKS: ChartBoardTask[] = [
  {
    id: 'pie-s5-dinner-lunch-sodium', order: 1,
    prompt: 'What is the difference in percentage points between dinner and lunch for sodium?',
    modelAnswer: '14 percentage points.',
    acceptableAlternatives: ['14 points', '14 percentage point difference', '১৪ percentage points।'],
    evaluationCriteria: ['States 14 and uses "percentage points", not "percent" or "%" — a "14% higher" framing is the exact mistake this question tests for'],
    belongsIn: 'body',
  },
  {
    id: 'pie-s5-sugar-snacks-dinner', order: 2,
    prompt: 'What is the difference between 42% and 23% (snacks and dinner for added sugar)?',
    modelAnswer: '19 percentage points.',
    acceptableAlternatives: ['19 points', '১৯ percentage points।'],
    evaluationCriteria: ['States 19 in percentage points; rejects/does not use "19% increase" framing'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Formative test: 12 questions (Part 12 of the spec)
export const PIE_FORMATIVE_TEST: ChartBoardTask[] = [
  {
    id: 'pie-f-q1-whole', order: 1,
    prompt: 'What is the total percentage represented by each pie chart?',
    modelAnswer: '100%.',
    acceptableAlternatives: ['100 percent', '100'],
    belongsIn: 'introduction',
  },
  {
    id: 'pie-f-q2-sodium-largest', order: 2,
    prompt: 'Which meal accounts for the largest share of sodium?',
    modelAnswer: 'Dinner.',
    acceptableAlternatives: ['Dinner'],
    belongsIn: 'body',
  },
  {
    id: 'pie-f-q3-sodium-equal', order: 3,
    prompt: 'Which two meals have equal sodium proportions?',
    modelAnswer: 'Breakfast and snacks.',
    acceptableAlternatives: ['Breakfast and snacks'],
    belongsIn: 'body',
  },
  {
    id: 'pie-f-q4-fat-largest', order: 4,
    prompt: 'Which meal accounts for the largest share of saturated fat?',
    modelAnswer: 'Dinner.',
    acceptableAlternatives: ['Dinner'],
    belongsIn: 'body',
  },
  {
    id: 'pie-f-q5-sugar-largest', order: 5,
    prompt: 'Which meal has the largest share of added sugar?',
    modelAnswer: 'Snacks.',
    acceptableAlternatives: ['Snacks'],
    belongsIn: 'body',
  },
  {
    id: 'pie-f-q6-lunch-sodium', order: 6,
    prompt: 'What percentage of sodium intake is associated with lunch?',
    modelAnswer: '29%.',
    acceptableAlternatives: ['29', '29 percent'],
    belongsIn: 'body',
  },
  {
    id: 'pie-f-q7-dinner-lunch-points', order: 7,
    prompt: 'What is the difference in percentage points between dinner and lunch for sodium?',
    modelAnswer: '14 percentage points.',
    acceptableAlternatives: ['14 points', '14'],
    evaluationCriteria: ['States the difference in percentage points, not percent'],
    belongsIn: 'body',
  },
  {
    id: 'pie-f-q8-snacks-highest-nutrient', order: 8,
    prompt: 'Which nutrient has the highest share associated with snacks?',
    modelAnswer: 'Added sugar.',
    acceptableAlternatives: ['Added sugar'],
    belongsIn: 'body',
  },
  {
    id: 'pie-f-q9-fat-lowest', order: 9,
    prompt: 'Which meal has the lowest share of saturated fat?',
    modelAnswer: 'Breakfast.',
    acceptableAlternatives: ['Breakfast'],
    belongsIn: 'body',
  },
  {
    id: 'pie-f-q10-strongest-contrast', order: 10,
    prompt: 'What is the strongest overall contrast across the charts?',
    modelAnswer: 'Dinner leads in sodium and saturated fat, while snacks lead in added sugar.',
    acceptableAlternatives: ['Dinner is highest for sodium and fat, but snacks is highest for sugar.'],
    evaluationCriteria: ['Names dinner leading sodium/fat AND snacks leading sugar — both halves of the contrast'],
    belongsIn: 'overview',
  },
  {
    id: 'pie-f-q11-not-by-weight', order: 11,
    prompt: 'Does the chart prove that snacks contain 42% sugar by weight?',
    modelAnswer: 'No — the 42% is the share of overall added sugar intake associated with snacks, not the composition of snacks.',
    acceptableAlternatives: ['No, it\'s a share of intake, not how much sugar is physically in snacks.', 'না, এটা snacks-এর composition না, added sugar intake-এর share।'],
    evaluationCriteria: ['Clearly says no and explains the intake-vs-composition distinction, not just "no"'],
    belongsIn: 'overview',
  },
  {
    id: 'pie-f-q12-not-a-trend', order: 12,
    prompt: 'Is it accurate to say the figures increased over time?',
    modelAnswer: 'No — all three charts show static data for meal categories, not changes over time.',
    acceptableAlternatives: ['No, there\'s no time dimension here, just four categories.', 'না, এখানে কোনো সময়ের ধারা নেই, এটা static data।'],
    evaluationCriteria: ['Clearly says no and identifies the data as static/categorical, not a time series'],
    belongsIn: 'overview',
  },
];

// ---------------------------------------------------------------- Data interpretation challenge: 5 short-answer (Part 13)
export const PIE_INTERPRETATION_CHALLENGE: ChartBoardTask[] = [
  {
    id: 'pie-i1-why-dinner-key', order: 1,
    prompt: 'Explain why dinner is a key feature in the overview.',
    modelAnswer: 'Dinner records the highest share of both sodium (43%) and saturated fat (37%), the largest single figure in either of those two charts.',
    acceptableAlternatives: ['Because it\'s the top meal for two of the three nutrients.'],
    belongsIn: 'overview',
  },
  {
    id: 'pie-i2-why-sugar-separate', order: 2,
    prompt: 'Explain why added sugar needs separate treatment from the other two nutrients.',
    modelAnswer: 'Added sugar peaks at snacks (42%), not dinner, so grouping it with sodium and saturated fat (which both peak at dinner) would hide this contrast.',
    acceptableAlternatives: ['Because its pattern is different — it peaks at a different meal than the other two.'],
    belongsIn: 'overview',
  },
  {
    id: 'pie-i3-breakfast-vs-snacks-sodium', order: 3,
    prompt: 'Compare breakfast and snacks in terms of sodium.',
    modelAnswer: 'Breakfast and snacks are identical for sodium, both at 14%.',
    acceptableAlternatives: ['They\'re equal — 14% each.'],
    belongsIn: 'body',
  },
  {
    id: 'pie-i4-dinner-vs-lunch-fat', order: 4,
    prompt: 'Compare dinner and lunch for saturated fat.',
    modelAnswer: 'Dinner (37%) is 11 percentage points higher than lunch (26%) for saturated fat.',
    acceptableAlternatives: ['Dinner is higher, 37% vs 26%, an 11-point gap.'],
    belongsIn: 'body',
  },
  {
    id: 'pie-i5-points-42-23', order: 5,
    prompt: 'Explain the difference between 42% and 23% in percentage points.',
    modelAnswer: 'The difference is 19 percentage points (42 − 23 = 19), not a 19% increase.',
    acceptableAlternatives: ['19 percentage points, calculated by subtracting, not as a relative percent change.'],
    evaluationCriteria: ['States 19 and explains it is a subtraction (percentage points), not a relative percent change'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Writing practice (Part 14, English only)
export const PIE_WRITING_TASKS: ChartBoardTask[] = [
  {
    id: 'pie-w-introduction', order: 1,
    prompt: 'Write your own introduction for these three charts (1-2 sentences). Paraphrase — do not copy the model sentence.',
    modelAnswer: 'The pie charts compare the proportions of sodium, saturated fat and added sugar associated with four typical meals in the United States.',
    requiredLanguage: 'en',
    evaluationCriteria: [
      'Names all three nutrients (sodium, saturated fat, added sugar)',
      'Names the four meals, or "four typical meals"',
      'Uses "associated with" or similar — never implies the charts show meal composition',
      'Does not add any data, trend or opinion — that belongs later',
      'Grammatically correct, natural paraphrasing',
    ],
    belongsIn: 'introduction',
  },
  {
    id: 'pie-w-overview', order: 2,
    prompt: 'Write a two-sentence overview: the dinner pattern, the snacks/sugar contrast, and the breakfast pattern — not every figure.',
    modelAnswer: 'Overall, dinner accounted for the largest proportions of sodium and saturated fat, whereas snacks contributed the greatest share of added sugar. Breakfast generally represented the smallest proportion of the three nutrients, although its sodium share was equal to that of snacks.',
    requiredLanguage: 'en',
    evaluationCriteria: [
      'States dinner leading sodium and saturated fat',
      'States snacks leading added sugar',
      'Mentions breakfast\'s generally low share',
      'Does not list every individual figure',
      'Grammatically correct English',
    ],
    belongsIn: 'overview',
  },
  {
    id: 'pie-w-body1', order: 3,
    prompt: 'Body Paragraph 1 — sodium and saturated fat: report dinner, lunch, breakfast and snacks for both nutrients.',
    modelAnswer: 'Regarding sodium, dinner made up the highest proportion, at 43%, followed by lunch at 29%. Breakfast and snacks each accounted for 14%. A similar pattern can be seen in saturated fat intake, with dinner again ranking first at 37%, while lunch represented 26%. The figures for snacks and breakfast were lower, at 21% and 16%, respectively.',
    requiredLanguage: 'en',
    evaluationCriteria: [
      'Reports sodium: dinner 43%, lunch 29%, breakfast/snacks 14% each',
      'Reports saturated fat: dinner 37%, lunch 26%, snacks 21%, breakfast 16%',
      'Groups the two nutrients together rather than treating them as unrelated lists',
    ],
    belongsIn: 'body',
  },
  {
    id: 'pie-w-body2', order: 4,
    prompt: 'Body Paragraph 2 — added sugar: report all four meals and contrast the distribution with sodium/saturated fat.',
    modelAnswer: 'The distribution of added sugar was noticeably different. Snacks accounted for the largest share, at 42%, almost twice the figure for dinner, which stood at 23%. Lunch and breakfast contributed smaller proportions, at 19% and 16%, respectively. Notably, breakfast recorded the lowest share of added sugar, while snacks had the highest, contrasting with their equal contributions to sodium intake.',
    requiredLanguage: 'en',
    evaluationCriteria: [
      'Reports added sugar: snacks 42%, dinner 23%, lunch 19%, breakfast 16%',
      'Signals the contrast with the sodium/saturated fat pattern (e.g. "different", "by contrast")',
    ],
    belongsIn: 'body',
  },
];

// ====================================================================
// Lesson 02 — Cambridge IELTS 9 Academic, Test 3, Writing Task 1 (printed
// page 76). Four pie charts: two countries (Yemen, Italy) x two years (an
// actual 2000 and a PROJECTED 2050), each over the same three age groups.
// Unlike Lesson 01's single-year, four-category comparison, this lesson's
// core skill is cross-country AND historical-vs-projected comparison at
// once, so its data policy has an extra rule: 2050 is a projection, never
// reported as settled fact, and the two countries' patterns are not
// assumed to move the same way (Yemen's elderly share also rises, even
// though its story is "getting younger" overall).
// ====================================================================

export const CAMBRIDGE_9_T3_YEMEN_ITALY_POPULATION: ChartDataset = {
  id: 'cambridge-9-t3-yemen-italy-population',
  kind: 'pie',
  title: 'Population age distribution: Yemen and Italy, 2000 and 2050 (projected)',
  unit: '%',
  categories: ['0-14 years', '15-59 years', '60 years and over'],
  series: [
    { name: 'Yemen 2000', color: 'var(--chart-1)', values: [50.1, 46.3, 3.6] },
    { name: 'Yemen 2050 (projected)', color: 'var(--chart-2)', values: [37.0, 57.3, 5.7] },
    { name: 'Italy 2000', color: 'var(--chart-3)', values: [14.3, 61.6, 24.1] },
    { name: 'Italy 2050 (projected)', color: 'var(--chart-4)', values: [11.5, 46.2, 42.3] },
  ],
  note: 'Source: Cambridge IELTS 9 Academic, Test 3, Writing Task 1 (printed page 76). The 2000 figures are historical; the 2050 figures are projections and must never be described as settled fact. Each pie is its own 100% whole — the figures are a percentage SHARE of each country\'s population, not an absolute population count.',
};

// ---------------------------------------------------------------- Stage 1: understand the visual (Mode 1)
export const YI_INTRO_TASKS: ChartBoardTask[] = [
  {
    id: 'yi-s1-represents', order: 1,
    prompt: 'What does each pie chart represent?',
    modelAnswer: 'The percentage distribution of a country\'s population across three age groups, in one year.',
    acceptableAlternatives: ['The age breakdown of one country\'s population as a percentage, for one year.', 'একটা দেশের জনসংখ্যা তিনটা age group-এ কীভাবে ভাগ হয়েছে, percentage-এ, এক বছরের জন্য।'],
    belongsIn: 'introduction',
  },
  {
    id: 'yi-s1-elderly-count', order: 2,
    prompt: 'Does the chart show the actual number of elderly people in Italy?',
    modelAnswer: 'No. It shows their percentage share of the total population, not an absolute count.',
    acceptableAlternatives: ['No, it\'s a percentage share, not a headcount.', 'না, এটা percentage share দেখায়, সংখ্যা না।'],
    evaluationCriteria: ['Clearly says no and distinguishes percentage share from an absolute population count'],
    belongsIn: 'introduction',
  },
];

// ---------------------------------------------------------------- Stage 2: read each country (Mode 1)
export const YI_READ_COUNTRY_TASKS: ChartBoardTask[] = [
  {
    id: 'yi-s2-yemen-largest-2000', order: 1,
    prompt: 'In Yemen in 2000, which age group was largest?',
    modelAnswer: 'Children (0-14), at 50.1%.',
    acceptableAlternatives: ['0-14 years', 'Children, 50.1%.'],
    belongsIn: 'body',
  },
  {
    id: 'yi-s2-yemen-largest-2050', order: 2,
    prompt: 'In Yemen\'s 2050 projection, which age group is largest?',
    modelAnswer: 'The working-age group (15-59), at 57.3%.',
    acceptableAlternatives: ['15-59 years', 'Working-age adults, 57.3%.'],
    belongsIn: 'body',
  },
  {
    id: 'yi-s2-italy-largest-2000', order: 3,
    prompt: 'In Italy in 2000, which age group was largest?',
    modelAnswer: 'The working-age group (15-59), at 61.6%.',
    acceptableAlternatives: ['15-59 years', 'Working-age adults, 61.6%.'],
    belongsIn: 'body',
  },
  {
    id: 'yi-s2-italy-elderly-2050', order: 4,
    prompt: 'What is Italy\'s projected elderly (60+) share in 2050?',
    modelAnswer: '42.3%.',
    acceptableAlternatives: ['42.3', '42.3 percent'],
    belongsIn: 'body',
  },
  {
    id: 'yi-s2-yemen-not-younger-everywhere', order: 5,
    prompt: 'True or false: Yemen\'s population becomes younger in every respect by 2050. Explain.',
    modelAnswer: 'False — Yemen\'s elderly share also rises, from 3.6% to 5.7%, even though its child share falls and its working-age share becomes the largest.',
    acceptableAlternatives: ['False, because the elderly share increases too, just by a small amount.', 'ভুল, কারণ elderly share-ও বাড়ে, 3.6% থেকে 5.7%-এ।'],
    evaluationCriteria: ['Says false/no and specifically names the elderly share rising as the reason, not just a vague "it\'s more complex"'],
    belongsIn: 'overview',
  },
];

// ---------------------------------------------------------------- Stage 3: main features (Mode 1)
export const YI_MAIN_FEATURE_TASKS: ChartBoardTask[] = [
  {
    id: 'yi-s3-f1-yemen-youthful', order: 1,
    prompt: 'What was distinctive about Yemen\'s population in 2000?',
    modelAnswer: 'It was youthful — children (0-14) made up the largest share, at 50.1%.',
    acceptableAlternatives: ['It was young, with children as the biggest group at 50.1%.'],
    belongsIn: 'overview',
  },
  {
    id: 'yi-s3-f3-italy-older', order: 2,
    prompt: 'How did Italy\'s 2000 age profile compare with Yemen\'s?',
    modelAnswer: 'Italy had a much older population profile than Yemen in 2000 — its elderly share (24.1%) was far higher than Yemen\'s (3.6%).',
    acceptableAlternatives: ['Italy was much older — far more elderly people proportionally than Yemen.'],
    belongsIn: 'overview',
  },
  {
    id: 'yi-s3-f6-opposite-working-age', order: 3,
    prompt: 'How does the working-age share change differently in the two countries?',
    modelAnswer: 'It increases in Yemen (46.3% to 57.3%) but decreases in Italy (61.6% to 46.2%) — the two countries move in opposite directions.',
    acceptableAlternatives: ['It goes up in Yemen and down in Italy — opposite trends.', 'Yemen-এ বাড়ে, Italy-তে কমে — বিপরীত দিকে।'],
    evaluationCriteria: ['States both directions correctly (Yemen up, Italy down) — stating only one direction is incomplete'],
    belongsIn: 'overview',
  },
];

// ---------------------------------------------------------------- Stage 4: cross-country comparison (Mode 1)
export const YI_CROSS_COUNTRY_TASKS: ChartBoardTask[] = [
  {
    id: 'yi-s4-children-compare', order: 1,
    prompt: 'Compare the child share between Yemen and Italy, in both years.',
    modelAnswer: 'Children were a much larger share in Yemen than in Italy in both years: 50.1% vs 14.3% in 2000, and a projected 37.0% vs 11.5% in 2050.',
    acceptableAlternatives: ['Yemen has far more children proportionally than Italy, in both 2000 and 2050.'],
    belongsIn: 'body',
  },
  {
    id: 'yi-s4-elderly-compare', order: 2,
    prompt: 'Compare the elderly share growth between Yemen and Italy.',
    modelAnswer: 'The elderly population is projected to grow in both countries, but the increase is far more pronounced in Italy (24.1% to 42.3%) than in Yemen (3.6% to 5.7%).',
    acceptableAlternatives: ['Both increase, but Italy\'s rise is much bigger than Yemen\'s.'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Stage 5: percentage points (critical skill)
export const YI_PERCENTAGE_POINT_TASKS: ChartBoardTask[] = [
  {
    id: 'yi-s5-italy-elderly-points', order: 1,
    prompt: 'What is the percentage-point increase in Italy\'s elderly share, from 2000 to 2050?',
    modelAnswer: '18.2 percentage points (42.3 minus 24.1).',
    acceptableAlternatives: ['18.2 points', '১৮.২ percentage points।'],
    evaluationCriteria: ['States 18.2 and uses "percentage points", not "percent" or "%"'],
    belongsIn: 'body',
  },
  {
    id: 'yi-s5-not-millions', order: 2,
    prompt: 'Does an 18.2 percentage-point rise mean the elderly population increased by 18.2 million people?',
    modelAnswer: 'No. Percentages, percentage points and absolute population numbers are different measurements — the chart gives no population counts at all.',
    acceptableAlternatives: ['No, the chart doesn\'t give any absolute numbers, only percentage shares.', 'না, chart-এ কোনো absolute number নেই, শুধু percentage share।'],
    evaluationCriteria: ['Clearly says no and explains that percentage points and absolute counts are different measurements'],
    belongsIn: 'body',
  },
  {
    id: 'yi-s5-yemen-children-points', order: 3,
    prompt: 'What is the percentage-point change in Yemen\'s child share, from 2000 to 2050?',
    modelAnswer: 'A fall of 13.1 percentage points (50.1 minus 37.0).',
    acceptableAlternatives: ['13.1 points, a decrease.', '১৩.১ percentage points কমে।'],
    evaluationCriteria: ['States 13.1 in percentage points and the correct direction (a fall)'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Stage 6: actual data vs projections (Mode 1 concept check)
export const YI_PROJECTION_LANGUAGE_TASKS: ChartBoardTask[] = [
  {
    id: 'yi-s6-2050-is-projection', order: 1,
    prompt: 'Are the 2050 figures historical facts?',
    modelAnswer: 'No, they are projections — forecasts, not observed historical data.',
    acceptableAlternatives: ['No, they\'re a forecast, not confirmed fact.', 'না, এগুলো projection, confirmed fact না।'],
    evaluationCriteria: ['Clearly says no and uses "projection"/"forecast" rather than treating 2050 as settled'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Formative test: 14 questions (Part 17)
export const YI_FORMATIVE_TEST: ChartBoardTask[] = [
  {
    id: 'yi-f-q1-age-groups', order: 1,
    prompt: 'How many age groups are shown?',
    modelAnswer: 'Three.',
    acceptableAlternatives: ['3'],
    belongsIn: 'introduction',
  },
  {
    id: 'yi-f-q2-youngest-group', order: 2,
    prompt: 'What is the youngest age group?',
    modelAnswer: '0-14 years.',
    acceptableAlternatives: ['0 to 14', 'Children.'],
    belongsIn: 'body',
  },
  {
    id: 'yi-f-q3-more-children-2000', order: 3,
    prompt: 'Which country had the larger proportion of children in 2000?',
    modelAnswer: 'Yemen.',
    acceptableAlternatives: ['Yemen'],
    belongsIn: 'body',
  },
  {
    id: 'yi-f-q4-yemen-elderly-2000', order: 4,
    prompt: 'What percentage of Yemen\'s population was aged 60 or over in 2000?',
    modelAnswer: '3.6%.',
    acceptableAlternatives: ['3.6', '3.6 percent'],
    belongsIn: 'body',
  },
  {
    id: 'yi-f-q5-italy-largest-2000', order: 5,
    prompt: 'Which age group was largest in Italy in 2000?',
    modelAnswer: '15-59 years.',
    acceptableAlternatives: ['15 to 59', 'Working-age adults.'],
    belongsIn: 'body',
  },
  {
    id: 'yi-f-q6-yemen-largest-2050', order: 6,
    prompt: 'Which age group is projected to be largest in Yemen in 2050?',
    modelAnswer: '15-59 years.',
    acceptableAlternatives: ['15 to 59', 'Working-age adults.'],
    belongsIn: 'body',
  },
  {
    id: 'yi-f-q7-italy-elderly-2050', order: 7,
    prompt: 'What is the projected elderly share in Italy in 2050?',
    modelAnswer: '42.3%.',
    acceptableAlternatives: ['42.3', '42.3 percent'],
    belongsIn: 'body',
  },
  {
    id: 'yi-f-q8-higher-elderly-2050', order: 8,
    prompt: 'Which country has the higher elderly share in 2050?',
    modelAnswer: 'Italy.',
    acceptableAlternatives: ['Italy'],
    belongsIn: 'body',
  },
  {
    id: 'yi-f-q9-children-both-countries', order: 9,
    prompt: 'What happens to the proportion of children in both countries?',
    modelAnswer: 'It declines.',
    acceptableAlternatives: ['It falls/decreases in both.'],
    belongsIn: 'overview',
  },
  {
    id: 'yi-f-q10-yemen-working-age', order: 10,
    prompt: 'What happens to Yemen\'s working-age share?',
    modelAnswer: 'It increases.',
    acceptableAlternatives: ['It rises.'],
    belongsIn: 'overview',
  },
  {
    id: 'yi-f-q11-italy-working-age', order: 11,
    prompt: 'What happens to Italy\'s working-age share?',
    modelAnswer: 'It decreases.',
    acceptableAlternatives: ['It falls.'],
    belongsIn: 'overview',
  },
  {
    id: 'yi-f-q12-italy-elderly-points', order: 12,
    prompt: 'What is the percentage-point increase in Italy\'s elderly share?',
    modelAnswer: '18.2 percentage points.',
    acceptableAlternatives: ['18.2 points'],
    evaluationCriteria: ['States the figure in percentage points, not percent'],
    belongsIn: 'body',
  },
  {
    id: 'yi-f-q13-2050-historical', order: 13,
    prompt: 'Are the 2050 figures historical facts?',
    modelAnswer: 'No, they are projections.',
    acceptableAlternatives: ['No, they\'re forecasts.'],
    belongsIn: 'body',
  },
  {
    id: 'yi-f-q14-higher-percent-proves-count', order: 14,
    prompt: 'Does a higher elderly percentage necessarily prove that the absolute number of elderly people is higher?',
    modelAnswer: 'No. The chart gives percentages, not absolute population counts.',
    acceptableAlternatives: ['No, it\'s a share, not a headcount — the two countries could have very different total populations.'],
    evaluationCriteria: ['Clearly says no and distinguishes percentage share from absolute population count'],
    belongsIn: 'overview',
  },
];

// ---------------------------------------------------------------- Data interpretation challenge: 6 short-answer (Part 18)
export const YI_INTERPRETATION_CHALLENGE: ChartBoardTask[] = [
  {
    id: 'yi-i1-why-yemen-younger', order: 1,
    prompt: 'Why can Yemen be described as having a younger population profile?',
    modelAnswer: 'Because children made up over half (50.1%) of its population in 2000, far more than Italy\'s 14.3%, and its elderly share was tiny at 3.6%.',
    acceptableAlternatives: ['Because its child share is much bigger and its elderly share much smaller than Italy\'s.'],
    belongsIn: 'overview',
  },
  {
    id: 'yi-i2-why-italy-ages-more', order: 2,
    prompt: 'Why is Italy expected to experience a more pronounced ageing pattern?',
    modelAnswer: 'Because Italy\'s elderly share is projected to rise by 18.2 percentage points (24.1% to 42.3%), far more than Yemen\'s 2.1-point rise (3.6% to 5.7%).',
    acceptableAlternatives: ['Italy\'s elderly share grows much faster and much further than Yemen\'s.'],
    belongsIn: 'overview',
  },
  {
    id: 'yi-i3-working-age-compare', order: 3,
    prompt: 'Compare the working-age group in the two countries.',
    modelAnswer: 'Yemen\'s working-age share is projected to rise (46.3% to 57.3%), while Italy\'s is projected to fall (61.6% to 46.2%) — opposite directions.',
    acceptableAlternatives: ['Yemen\'s goes up, Italy\'s goes down.'],
    belongsIn: 'body',
  },
  {
    id: 'yi-i4-yemen-largest-group-change', order: 4,
    prompt: 'Explain the change in Yemen\'s largest age group.',
    modelAnswer: 'In 2000, children were Yemen\'s largest group (50.1%); by 2050, the working-age group is projected to overtake them, becoming largest at 57.3% as the child share falls to 37%.',
    acceptableAlternatives: ['It shifts from children being largest to working-age adults being largest.'],
    belongsIn: 'body',
  },
  {
    id: 'yi-i5-calculate-italy-elderly-points', order: 5,
    prompt: 'Calculate the percentage-point increase in Italy\'s elderly share.',
    modelAnswer: '42.3 minus 24.1 equals 18.2 percentage points.',
    acceptableAlternatives: ['18.2 percentage points (42.3 - 24.1).'],
    belongsIn: 'body',
  },
  {
    id: 'yi-i6-why-projection', order: 6,
    prompt: 'Why should the 2050 figures be described as projections?',
    modelAnswer: 'Because 2050 has not happened yet — the figures are a forecast, not data that has actually been observed.',
    acceptableAlternatives: ['Because it\'s in the future, so it\'s a forecast, not a measured fact.'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Writing practice (Part 19, English only)
export const YI_WRITING_TASKS: ChartBoardTask[] = [
  {
    id: 'yi-w-introduction', order: 1,
    prompt: 'Write your own introduction for these four charts (1-2 sentences). Paraphrase — do not copy the model sentence.',
    modelAnswer: 'The pie charts compare the age distribution of the populations of Yemen and Italy in 2000 and provide projections for 2050.',
    requiredLanguage: 'en',
    evaluationCriteria: [
      'Names both countries (Yemen and Italy)',
      'Names both years (2000 and 2050)',
      'Signals that 2050 is a projection, not confirmed data',
      'Does not add any data, trend or opinion — that belongs later',
      'Grammatically correct, natural paraphrasing',
    ],
    belongsIn: 'introduction',
  },
  {
    id: 'yi-w-overview', order: 2,
    prompt: 'Write a two-sentence overview: the Yemen/Italy age contrast, and the opposite working-age trend or Italy\'s ageing pattern — not every figure.',
    modelAnswer: 'Overall, Yemen had a considerably younger population than Italy in 2000, and this contrast is expected to remain in 2050. While the proportion of working-age people is projected to increase in Yemen, Italy is expected to experience a marked rise in its elderly population.',
    requiredLanguage: 'en',
    evaluationCriteria: [
      'States Yemen as younger than Italy',
      'States the contrast persists into 2050',
      'Mentions the opposite working-age trend or Italy\'s elderly rise',
      'Does not list every individual figure',
      'Grammatically correct English, using projection language for 2050',
    ],
    belongsIn: 'overview',
  },
  {
    id: 'yi-w-body-yemen', order: 3,
    prompt: 'Body Paragraph — Yemen: report all three age groups for both 2000 and 2050.',
    modelAnswer: 'In Yemen, children aged 0-14 accounted for the largest share in 2000, at 50.1%, followed closely by those aged 15-59, at 46.3%. Only 3.6% of the population were aged 60 or over. By 2050, however, the working-age group is projected to become the largest category, rising to 57.3%, while the proportion of children is expected to fall to 37%. The elderly share is also forecast to increase slightly, to 5.7%.',
    requiredLanguage: 'en',
    evaluationCriteria: [
      'Reports Yemen 2000: children 50.1%, working-age 46.3%, elderly 3.6%',
      'Reports Yemen 2050 projection: working-age 57.3%, children 37%, elderly 5.7%',
      'Uses past tense for 2000 and projection language ("is projected to", "is expected to") for 2050',
    ],
    belongsIn: 'body',
  },
  {
    id: 'yi-w-body-italy', order: 4,
    prompt: 'Body Paragraph — Italy: report all three age groups for both 2000 and 2050.',
    modelAnswer: 'Italy had a very different age profile. In 2000, the 15-59 group represented 61.6% of the population, compared with 24.1% for those aged 60 and above and 14.3% for children. By 2050, the elderly proportion is projected to rise substantially to 42.3%, while the working-age share is expected to decline to 46.2%. The proportion of children is also forecast to fall slightly, to 11.5%.',
    requiredLanguage: 'en',
    evaluationCriteria: [
      'Reports Italy 2000: working-age 61.6%, elderly 24.1%, children 14.3%',
      'Reports Italy 2050 projection: elderly 42.3%, working-age 46.2%, children 11.5%',
      'Uses past tense for 2000 and projection language for 2050',
    ],
    belongsIn: 'body',
  },
];

// ====================================================================
// Lesson 03 — Cambridge IELTS 11 Academic, Test 2, Writing Task 1 (printed
// page 54). Two pie charts, six categories, one country, two years — the
// skill here is different from both earlier lessons: grouping SIX
// categories by direction of change (increased/decreased/unchanged)
// instead of comparing across countries (Lesson 02) or across different
// nutrients (Lesson 01). Figures are percentages of students, never
// absolute student counts or a time trend beyond the two given years.
// ====================================================================

export const CAMBRIDGE_11_T2_ADDITIONAL_LANGUAGES: ChartDataset = {
  id: 'cambridge-11-t2-additional-languages',
  kind: 'pie',
  title: 'British students at one university in England able to speak languages in addition to English, 2000 and 2010',
  unit: '%',
  categories: ['No other language', 'French only', 'German only', 'Spanish only', 'Another language', 'Two other languages'],
  series: [
    { name: '2000', color: 'var(--chart-1)', values: [20, 15, 10, 30, 15, 10] },
    { name: '2010', color: 'var(--chart-2)', values: [10, 10, 10, 35, 20, 15] },
  ],
  note: 'Source: Cambridge IELTS 11 Academic, Test 2, Writing Task 1 (printed page 54). The figures are percentages of students, not absolute student counts, and the chart gives no reason for any change — never attribute a change to a policy, cause or education improvement that the chart does not state.',
};

/** Stage 1 — understand the task (concept, Mode 1). */
export const AL_INTRO_TASKS: ChartBoardTask[] = [
  {
    id: 'al-s1-what-asking', order: 1,
    prompt: 'What is this chart comparing?',
    modelAnswer: 'The proportions of British students at one university who could speak languages other than English, in 2000 compared with 2010.',
    acceptableAlternatives: ['How many students spoke extra languages, in 2000 vs 2010.', 'একটা university-র British student-দের মধ্যে extra language speaking-এর proportion, 2000 আর 2010-এ।'],
    belongsIn: 'introduction',
  },
  {
    id: 'al-s1-not-counts', order: 2,
    prompt: 'Does the chart show the actual number of students, or a percentage?',
    modelAnswer: 'A percentage — the figures are proportions of students, not a headcount.',
    acceptableAlternatives: ['Percentage, not a count of students.', 'Percentage, student-এর সংখ্যা না।'],
    evaluationCriteria: ['Clearly identifies percentage/proportion, not an absolute count'],
    belongsIn: 'introduction',
  },
];

/** Stage 2 — read the two pie charts (Mode 1, the five explicit questions from the spec). */
export const AL_READ_CHART_TASKS: ChartBoardTask[] = [
  {
    id: 'al-s2-q1-largest-2000', order: 1,
    prompt: 'Which category had the highest proportion in 2000?',
    modelAnswer: 'Spanish only, at 30%.',
    acceptableAlternatives: ['Spanish only', 'Spanish, 30%.'],
    belongsIn: 'body',
  },
  {
    id: 'al-s2-q2-largest-2010', order: 2,
    prompt: 'Which category had the highest proportion in 2010?',
    modelAnswer: 'Spanish only, at 35%.',
    acceptableAlternatives: ['Spanish only', 'Spanish, 35%.'],
    belongsIn: 'body',
  },
  {
    id: 'al-s2-q3-unchanged', order: 3,
    prompt: 'Which category remained unchanged?',
    modelAnswer: 'German only, at 10% in both years.',
    acceptableAlternatives: ['German only', 'German, unchanged at 10%.'],
    belongsIn: 'overview',
  },
  {
    id: 'al-s2-q4-largest-decrease', order: 4,
    prompt: 'Which category experienced the largest decrease?',
    modelAnswer: 'No other language, falling from 20% to 10%.',
    acceptableAlternatives: ['No other language', 'No other language, a 10-point fall.'],
    belongsIn: 'overview',
  },
  {
    id: 'al-s2-q5-increased-five-points', order: 5,
    prompt: 'Which category increased by five percentage points?',
    modelAnswer: 'Spanish only (30% to 35%) — Another language (15% to 20%) and Two other languages (10% to 15%) also increased by five points.',
    acceptableAlternatives: ['Spanish only, or Another language, or Two other languages — all rose by 5 points.', 'Spanish only.', 'Another language.', 'Two other languages.'],
    evaluationCriteria: ['Names at least one of the three categories that rose by exactly 5 percentage points (Spanish only, Another language, Two other languages)'],
    belongsIn: 'body',
  },
];

/** Stage 3 — group the data by direction of change (Mode 1). */
export const AL_GROUPING_TASKS: ChartBoardTask[] = [
  {
    id: 'al-s3-why-group', order: 1,
    prompt: 'Why does grouping by direction of change make a report clearer than describing the 2000 chart completely and then the 2010 chart completely?',
    modelAnswer: 'Because grouping by direction (increased/decreased/unchanged) highlights the actual pattern of change, while describing each chart in full just repeats six numbers twice without showing what changed.',
    acceptableAlternatives: ['Because it shows the real pattern instead of just listing the same six numbers twice.', 'কারণ এটা আসল পরিবর্তনের pattern দেখায়, শুধু ছয়টা সংখ্যা দুইবার তালিকা না করে।'],
    belongsIn: 'overview',
  },
];

/** Stage 4 — percentage points (critical skill). */
export const AL_PERCENTAGE_POINT_TASKS: ChartBoardTask[] = [
  {
    id: 'al-s4-spanish-points', order: 1,
    prompt: 'By how many percentage points did the Spanish-only category increase?',
    modelAnswer: '5 percentage points (30% to 35%).',
    acceptableAlternatives: ['5 points', '৫ percentage points।'],
    evaluationCriteria: ['States 5 in percentage points, not percent'],
    belongsIn: 'body',
  },
  {
    id: 'al-s4-no-other-points', order: 2,
    prompt: 'By how many percentage points did the "no other language" category fall?',
    modelAnswer: '10 percentage points (20% to 10%).',
    acceptableAlternatives: ['10 points', '১০ percentage points।'],
    evaluationCriteria: ['States 10 in percentage points, not percent, and not "halved" alone without the point figure'],
    belongsIn: 'body',
  },
  {
    id: 'al-s4-not-same-as-percent', order: 3,
    prompt: 'Does "increased by 5%" always mean the same thing as "increased by 5 percentage points"?',
    modelAnswer: 'No — "5 percentage points" is a direct subtraction (30 to 35), while "5%" could be misread as a relative increase, which would be a different, larger figure.',
    acceptableAlternatives: ['No, they can mean different things — percentage points is the direct subtraction.', 'না, percentage points মানে সরাসরি বিয়োগ, relative percent increase আলাদা।'],
    evaluationCriteria: ['Clearly says no and explains the distinction, not just restating the numbers'],
    belongsIn: 'body',
  },
];

/** Stage 9 — guided practice: identify unsupported claims, correct a misleading sentence, group logically (free-text types the MCQ checks below don't cover). */
export const AL_UNSUPPORTED_CLAIM_TASKS: ChartBoardTask[] = [
  {
    id: 'al-s9-unsupported-claim', order: 1,
    prompt: 'Is this statement supported by the chart? "More students became multilingual because of better language teaching at the university." Explain.',
    modelAnswer: 'No — the chart only shows percentages for two years; it gives no reason or cause for the change, so attributing it to better teaching is an unsupported claim.',
    acceptableAlternatives: ['No, the chart doesn\'t explain why — that\'s an invented cause.', 'না, chart কোনো কারণ দেখায় না — এটা একটা বানানো কারণ।'],
    evaluationCriteria: ['Clearly says the claim is unsupported and explains that the chart gives no causal information'],
    belongsIn: 'overview',
  },
  {
    id: 'al-s9-misleading-sentence', order: 2,
    prompt: 'Correct this misleading sentence: "The number of students who speak Spanish doubled between 2000 and 2010."',
    modelAnswer: 'Incorrect — Spanish only rose from 30% to 35%, a rise in percentage share, not a doubling, and the chart gives no absolute student numbers at all.',
    acceptableAlternatives: ['Wrong — it only rose 5 percentage points, not doubled, and there\'s no actual student count given.', 'ভুল — এটা মাত্র ৫ percentage points বেড়েছে, দ্বিগুণ হয়নি, আর কোনো actual সংখ্যা দেওয়া নেই।'],
    evaluationCriteria: ['Identifies the sentence as wrong, states the real change (30% to 35%), and notes the chart has no absolute counts'],
    belongsIn: 'body',
  },
  {
    id: 'al-s9-group-logically', order: 3,
    prompt: 'Which categories would you put in Body Paragraph 1, and which in Body Paragraph 2? Explain your grouping.',
    modelAnswer: 'Paragraph 1: No other language, Spanish only, French only, German only. Paragraph 2: Another language, Two other languages, plus the combined comparison of at-least-one-additional-language (80% to 90%).',
    acceptableAlternatives: ['Split the single named languages into one paragraph and the "another"/"two other" categories into the second, with the 80%-to-90% combined figure.'],
    evaluationCriteria: ['Any coherent grouping is acceptable if every category is covered exactly once'],
    belongsIn: 'overview',
  },
];

/** Writing practice (English only). */
export const AL_WRITING_TASKS: ChartBoardTask[] = [
  {
    id: 'al-w-introduction', order: 1,
    prompt: 'Write your own introduction for these two charts (1-2 sentences). Paraphrase — do not copy the model sentence.',
    modelAnswer: 'The two pie charts compare the proportions of British students at a university in England who were able to speak languages other than English in 2000 and 2010.',
    requiredLanguage: 'en',
    evaluationCriteria: [
      'Names the subject (students speaking additional languages)',
      'Names both years (2000 and 2010)',
      'Does not change the location (a university in England)',
      'Does not add any data, trend or opinion — that belongs later',
      'Grammatically correct, natural paraphrasing',
    ],
    belongsIn: 'introduction',
  },
  {
    id: 'al-w-overview', order: 2,
    prompt: 'Write a two-to-three sentence overview: Spanish as the largest category in both years, the decline in "no other language", and the stability/increases elsewhere — not every figure.',
    modelAnswer: 'Overall, Spanish was the most common additional language in both years, and its proportion increased slightly. The share of students who spoke no other language declined, while German remained unchanged. Meanwhile, the proportions speaking another language or two additional languages both increased.',
    requiredLanguage: 'en',
    evaluationCriteria: [
      'States Spanish as the largest category in both years',
      'States the decline in "no other language"',
      'Mentions German\'s stability or the other categories\' increases',
      'Does not list every individual figure',
      'Grammatically correct English',
    ],
    belongsIn: 'overview',
  },
  {
    id: 'al-w-body1', order: 3,
    prompt: 'Body Paragraph 1 — No other language, Spanish only, French only, German only: report both years for each.',
    modelAnswer: 'In 2000, Spanish-only speakers accounted for the largest proportion, at 30%, followed by students who spoke no other language, at 20%. French-only speakers and those speaking another language each represented 15%, while German-only speakers and students who could speak two other languages both accounted for 10%. By 2010, the proportion speaking Spanish only had risen to 35%, whereas the figure for students speaking no other language had halved to 10%. French also declined to 10%, while German remained stable at the same percentage.',
    requiredLanguage: 'en',
    evaluationCriteria: [
      'Reports 2000: Spanish 30%, no other language 20%, French 15%, German 10%',
      'Reports 2010: Spanish 35%, no other language 10%, French 10%, German unchanged at 10%',
      'Groups these four categories together rather than treating them as unrelated',
    ],
    belongsIn: 'body',
  },
  {
    id: 'al-w-body2', order: 4,
    prompt: 'Body Paragraph 2 — Another language, Two other languages, and the combined "at least one additional language" figure.',
    modelAnswer: 'In contrast, the proportion of students speaking another language increased from 15% to 20%, and the figure for those able to speak two other languages rose from 10% to 15%. Overall, the share of students who could speak at least one language in addition to English increased from 80% to 90%.',
    requiredLanguage: 'en',
    evaluationCriteria: [
      'Reports "another language" rising from 15% to 20%',
      'Reports "two other languages" rising from 10% to 15%',
      'Reports the combined at-least-one figure rising from 80% to 90%',
    ],
    belongsIn: 'body',
  },
];

// ====================================================================
// Lesson 04 — Cambridge IELTS 11 Academic, Test 1, Writing Task 1
// (printed page 30). Six pie charts, three categories each, six world
// regions, one point in time. The skill here is different again: there is
// no "before/after" or cross-year comparison at all — the task is purely
// grouping SIX regions by which category dominates their water use, then
// comparing the outliers. Figures are each region's OWN percentage split
// (e.g. "88% of Central Asia's water use was agricultural"), never a share
// of total world water use — the single most important interpretation
// rule for this lesson.
// ====================================================================

export const CAMBRIDGE_11_T1_WATER_USE_REGIONS: ChartDataset = {
  id: 'cambridge-11-t1-water-use-regions',
  kind: 'pie',
  title: 'Percentage of water used for different purposes in six areas of the world',
  unit: '%',
  categories: ['Industrial use', 'Agricultural use', 'Domestic use'],
  series: [
    { name: 'North America', color: 'var(--chart-1)', values: [48, 39, 13] },
    { name: 'South America', color: 'var(--chart-2)', values: [10, 71, 19] },
    { name: 'Europe', color: 'var(--chart-3)', values: [53, 32, 15] },
    { name: 'Africa', color: 'var(--chart-4)', values: [7, 84, 9] },
    { name: 'Central Asia', color: 'var(--chart-5)', values: [5, 88, 7] },
    { name: 'South East Asia', color: 'var(--chart-1)', values: [12, 81, 7] },
  ],
  note: 'Source: Cambridge IELTS 11 Academic, Test 1, Writing Task 1 (printed page 30). Each region\'s three figures are a percentage split of THAT region\'s OWN water use — never a share of the world\'s total water use. "88% agricultural in Central Asia" means 88% of Central Asia\'s water went to agriculture, not that Central Asia used 88% of the world\'s agricultural water.',
};

/** Stage 1 — understand the task (concept, Mode 1). */
export const WU_INTRO_TASKS: ChartBoardTask[] = [
  {
    id: 'wu-s1-what-shows', order: 1,
    prompt: 'What do these six charts show?',
    modelAnswer: 'How each region\'s own water use is divided among three purposes: industrial, agricultural and domestic.',
    acceptableAlternatives: ['How water is split between industry, agriculture and domestic use, within each region.', 'প্রতিটা region-এর নিজের water use কীভাবে তিনটা purpose-এ ভাগ হয়েছে।'],
    belongsIn: 'introduction',
  },
  {
    id: 'wu-s1-not-global-share', order: 2,
    prompt: 'Is "88% agricultural use in Central Asia" the same as "Central Asia uses 88% of the world\'s agricultural water"?',
    modelAnswer: 'No — the 88% is Central Asia\'s own water split (88% of ITS water went to agriculture), not a share of the world\'s total agricultural water.',
    acceptableAlternatives: ['No, it\'s a percentage within that region only, not a world share.', 'না, এটা ওই region-এর নিজের মধ্যে percentage, world-এর share না।'],
    evaluationCriteria: ['Clearly says no and explains the within-region vs world-share distinction'],
    belongsIn: 'introduction',
  },
];

/** Stage 2 — read the six pie charts (Mode 1, the explicit questions from the spec). */
export const WU_READ_CHART_TASKS: ChartBoardTask[] = [
  {
    id: 'wu-s2-q1-highest-industrial', order: 1,
    prompt: 'Which region has the highest industrial-use proportion?',
    modelAnswer: 'Europe, at 53%.',
    acceptableAlternatives: ['Europe', 'Europe, 53%.'],
    belongsIn: 'body',
  },
  {
    id: 'wu-s2-q2-highest-agricultural', order: 2,
    prompt: 'Which region has the highest agricultural-use proportion?',
    modelAnswer: 'Central Asia, at 88%.',
    acceptableAlternatives: ['Central Asia', 'Central Asia, 88%.'],
    belongsIn: 'body',
  },
  {
    id: 'wu-s2-q3-highest-domestic', order: 3,
    prompt: 'Which region has the highest domestic-use proportion?',
    modelAnswer: 'South America, at 19%.',
    acceptableAlternatives: ['South America', 'South America, 19%.'],
    belongsIn: 'body',
  },
  {
    id: 'wu-s2-q4-agriculture-dominant', order: 4,
    prompt: 'Which regions have agriculture as their largest category?',
    modelAnswer: 'South America, Africa, Central Asia and South East Asia.',
    acceptableAlternatives: ['South America, Africa, Central Asia, South East Asia.'],
    evaluationCriteria: ['Names all four agriculture-dominant regions, not just one'],
    belongsIn: 'overview',
  },
  {
    id: 'wu-s2-q5-industry-dominant', order: 5,
    prompt: 'Which regions have industry as their largest category?',
    modelAnswer: 'North America and Europe.',
    acceptableAlternatives: ['Europe and North America.'],
    evaluationCriteria: ['Names both industry-dominant regions'],
    belongsIn: 'overview',
  },
  {
    id: 'wu-s2-q6-same-domestic', order: 6,
    prompt: 'Which regions share the same domestic-use percentage?',
    modelAnswer: 'Central Asia and South East Asia, both at 7%.',
    acceptableAlternatives: ['Central Asia and South East Asia.'],
    belongsIn: 'body',
  },
];

/** Stage 3 — find the dominant patterns (grouping, Mode 1). */
export const WU_DOMINANT_PATTERN_TASKS: ChartBoardTask[] = [
  {
    id: 'wu-s3-why-group', order: 1,
    prompt: 'Why is grouping regions by their dominant purpose more effective than writing six separate, disconnected descriptions?',
    modelAnswer: 'Because grouping by dominant purpose (agriculture-dominant vs industry-dominant) reveals the real pattern across regions, while six separate descriptions just repeat the same three categories six times with no comparison.',
    acceptableAlternatives: ['Because it shows the actual pattern instead of just listing the same three numbers six times.', 'কারণ এটা আসল pattern দেখায়, ছয়বার একই তিনটা সংখ্যা তালিকা না করে।'],
    belongsIn: 'overview',
  },
];

/** Stage 4 — extremes and outliers (Mode 1). */
export const WU_OUTLIER_TASKS: ChartBoardTask[] = [
  {
    id: 'wu-s4-lowest-industrial', order: 1,
    prompt: 'Which region has the lowest industrial-use share?',
    modelAnswer: 'Central Asia, at 5%.',
    acceptableAlternatives: ['Central Asia', 'Central Asia, 5%.'],
    belongsIn: 'body',
  },
  {
    id: 'wu-s4-highest-vs-largest', order: 2,
    prompt: 'Explain the difference between "the highest value across all regions" and "the largest category within one region\'s own chart".',
    modelAnswer: '"Highest value across regions" compares the same category between regions (e.g. Central Asia\'s 88% is the highest agricultural figure of all six); "largest category within a region" compares the three categories inside one region\'s own chart (e.g. agriculture is Central Asia\'s own largest category).',
    acceptableAlternatives: ['One compares across regions, the other compares within one region\'s own three categories.', 'একটা region-এর মধ্যে তুলনা, আরেকটা region-এর মধ্যে তুলনা।'],
    evaluationCriteria: ['Distinguishes a cross-region comparison from a within-region comparison, with an example'],
    belongsIn: 'overview',
  },
];

/** Formative/guided practice — 14 questions across the ten types the spec lists (Stage 10). */
export const WU_GUIDED_PRACTICE: ChartBoardTask[] = [
  {
    id: 'wu-gp-q1-dominant-category-europe', order: 1,
    prompt: 'What is the dominant (largest) category in Europe?',
    modelAnswer: 'Industrial use, at 53%.',
    acceptableAlternatives: ['Industrial use', 'Industry.'],
    belongsIn: 'body',
  },
  {
    id: 'wu-gp-q2-highest-industrial', order: 2,
    prompt: 'Which region has the highest industrial share, and what is it?',
    modelAnswer: 'Europe, at 53%.',
    acceptableAlternatives: ['Europe, 53%.'],
    belongsIn: 'body',
  },
  {
    id: 'wu-gp-q3-highest-agricultural', order: 3,
    prompt: 'Which region has the highest agricultural share, and what is it?',
    modelAnswer: 'Central Asia, at 88%.',
    acceptableAlternatives: ['Central Asia, 88%.'],
    belongsIn: 'body',
  },
  {
    id: 'wu-gp-q4-highest-domestic', order: 4,
    prompt: 'Which region has the highest domestic share, and what is it?',
    modelAnswer: 'South America, at 19%.',
    acceptableAlternatives: ['South America, 19%.'],
    belongsIn: 'body',
  },
  {
    id: 'wu-gp-q5-lowest-industrial', order: 5,
    prompt: 'Which region has the lowest industrial share, and what is it?',
    modelAnswer: 'Central Asia, at 5%.',
    acceptableAlternatives: ['Central Asia, 5%.'],
    belongsIn: 'body',
  },
  {
    id: 'wu-gp-q6-compare-two-regions', order: 6,
    prompt: 'Compare the agricultural-use share of Africa and South America.',
    modelAnswer: 'Africa\'s agricultural share (84%) was higher than South America\'s (71%), a difference of 13 percentage points.',
    acceptableAlternatives: ['Africa was higher — 84% vs 71%.'],
    belongsIn: 'body',
  },
  {
    id: 'wu-gp-q7-agriculture-dominant-list', order: 7,
    prompt: 'List all the agriculture-dominant regions.',
    modelAnswer: 'South America, Africa, Central Asia and South East Asia.',
    acceptableAlternatives: ['South America, Africa, Central Asia, South East Asia.'],
    evaluationCriteria: ['Names all four'],
    belongsIn: 'overview',
  },
  {
    id: 'wu-gp-q8-industry-dominant-list', order: 8,
    prompt: 'List all the industry-dominant regions.',
    modelAnswer: 'North America and Europe.',
    acceptableAlternatives: ['Europe and North America.'],
    belongsIn: 'overview',
  },
  {
    id: 'wu-gp-q9-find-incorrect', order: 9,
    prompt: 'Is this statement correct? "South America had the highest agricultural proportion of all six regions." Explain.',
    modelAnswer: 'Incorrect — Central Asia has the highest agricultural proportion, at 88%, higher than South America\'s 71%.',
    acceptableAlternatives: ['No, Central Asia (88%) is higher than South America (71%).'],
    belongsIn: 'body',
  },
  {
    id: 'wu-gp-q10-strongest-overview', order: 10,
    prompt: 'Which overview is strongest: (A) "The charts show percentages for six regions." or (B) "Agriculture dominated water use in four regions, while industry was the largest category in Europe and North America, with domestic use generally smallest."? Explain.',
    modelAnswer: 'B is stronger — it identifies the real pattern (agriculture vs industry dominance, domestic generally smallest) instead of just restating the topic.',
    acceptableAlternatives: ['B, because it names the actual pattern instead of just describing the topic.'],
    belongsIn: 'overview',
  },
  {
    id: 'wu-gp-q11-correct-comparison', order: 11,
    prompt: 'Correct this inaccurate comparison: "Domestic use was highest in Central Asia."',
    modelAnswer: 'Incorrect — domestic use was highest in South America (19%); Central Asia\'s domestic share was only 7%, among the lowest.',
    acceptableAlternatives: ['Wrong — South America (19%) had the highest domestic share, not Central Asia (7%).'],
    belongsIn: 'body',
  },
  {
    id: 'wu-gp-q12-unsupported-claim', order: 12,
    prompt: 'Is this claim supported by the chart? "Central Asia consumes the largest total volume of water in the world." Explain.',
    modelAnswer: 'No — the chart gives percentages within each region, never absolute water volumes, so no claim about total world water consumption can be made from it.',
    acceptableAlternatives: ['No, there\'s no volume data at all, only percentage splits.', 'না, chart-এ কোনো volume data নেই, শুধু percentage split।'],
    evaluationCriteria: ['Clearly says the claim is unsupported and explains the chart has no absolute volume data'],
    belongsIn: 'overview',
  },
  {
    id: 'wu-gp-q13-best-grouping', order: 13,
    prompt: 'Which body-paragraph grouping makes more sense: grouping by dominant purpose (industry-dominant vs agriculture-dominant), or describing the six regions in alphabetical order? Explain.',
    modelAnswer: 'Grouping by dominant purpose, because it connects regions that share a real pattern, while alphabetical order is arbitrary and groups together regions with nothing in common.',
    acceptableAlternatives: ['By dominant purpose — alphabetical order has no connection to the actual data pattern.'],
    belongsIn: 'overview',
  },
  {
    id: 'wu-gp-q14-regional-vs-global', order: 14,
    prompt: 'Does "88% agricultural use in Central Asia" tell you Central Asia\'s share of the world\'s total agricultural water? Explain.',
    modelAnswer: 'No — it only tells you how Central Asia\'s own water is split; the chart gives no information about global water-use shares at all.',
    acceptableAlternatives: ['No, it\'s only about that region\'s own water split, not a world share.', 'না, এটা শুধু ওই region-এর নিজের water split, world share না।'],
    evaluationCriteria: ['Clearly says no and reaffirms the regional-vs-global distinction'],
    belongsIn: 'overview',
  },
];

/** Writing practice (English only). */
export const WU_WRITING_TASKS: ChartBoardTask[] = [
  {
    id: 'wu-w-introduction', order: 1,
    prompt: 'Write your own introduction for these six charts (1-2 sentences). Paraphrase — do not copy the model sentence.',
    modelAnswer: 'The six pie charts illustrate how water was allocated to industrial, agricultural and domestic purposes across six regions of the world.',
    requiredLanguage: 'en',
    evaluationCriteria: [
      'Names the three purposes (industrial, agricultural, domestic)',
      'Mentions six regions',
      'Does not add any data, trend or opinion — that belongs later',
      'Does not claim the charts show global/world shares',
      'Grammatically correct, natural paraphrasing',
    ],
    belongsIn: 'introduction',
  },
  {
    id: 'wu-w-overview', order: 2,
    prompt: 'Write a two-to-three sentence overview: which regions are agriculture-dominant, which are industry-dominant, and the general pattern for domestic use — not every figure.',
    modelAnswer: 'Agriculture is the dominant purpose of water use in four regions: South America, Africa, Central Asia and South East Asia. By contrast, industrial use accounts for the largest share in Europe and North America. Domestic use represents the smallest proportion in most regions, although South America\'s domestic share is comparatively higher.',
    requiredLanguage: 'en',
    evaluationCriteria: [
      'States agriculture as dominant in four named or described regions',
      'States industry as dominant in Europe and North America',
      'Mentions domestic use generally being smallest, with South America as an exception',
      'Does not list every individual figure',
      'Grammatically correct English',
    ],
    belongsIn: 'overview',
  },
  {
    id: 'wu-w-body1', order: 3,
    prompt: 'Body Paragraph 1 — the two industry-dominant regions (Europe, North America): report all three categories for both.',
    modelAnswer: 'Looking first at the two regions where industry was the leading category, Europe allocated 53% of its water to industrial activities, compared with 48% in North America. Agricultural use represented 32% and 39% in these regions respectively, while domestic consumption accounted for relatively small shares of 15% and 13%.',
    requiredLanguage: 'en',
    evaluationCriteria: [
      'Reports Europe: industrial 53%, agricultural 32%, domestic 15%',
      'Reports North America: industrial 48%, agricultural 39%, domestic 13%',
      'Groups the two regions together as sharing industrial dominance',
    ],
    belongsIn: 'body',
  },
  {
    id: 'wu-w-body2', order: 4,
    prompt: 'Body Paragraph 2 — the four agriculture-dominant regions (South America, Africa, Central Asia, South East Asia): report the agricultural shares and the notable outliers.',
    modelAnswer: 'In the remaining four regions, agriculture was by far the largest category. The proportion reached 88% in Central Asia and 84% in Africa, compared with 81% in South East Asia and 71% in South America. Industrial use was particularly low in Central Asia, at just 5%, while South America had the highest domestic share among all six regions, at 19%. The corresponding figures for domestic use in Africa and South East Asia were 9% and 7% respectively.',
    requiredLanguage: 'en',
    evaluationCriteria: [
      'Reports agricultural shares: Central Asia 88%, Africa 84%, South East Asia 81%, South America 71%',
      'Notes Central Asia\'s low industrial share (5%) as an outlier',
      'Notes South America\'s high domestic share (19%) as an outlier',
    ],
    belongsIn: 'body',
  },
];

/** Pie Chart Mastery — Lesson 05 dataset: UK school spending, three years, five categories. */
export const CAMBRIDGE_8_T2_UK_SCHOOL_SPENDING: ChartDataset = {
  id: 'cambridge-8-t2-uk-school-spending',
  kind: 'pie',
  title: 'Changes in annual spending by a particular UK school in 1981, 1991 and 2001',
  unit: '%',
  categories: ['Teachers\' salaries', 'Other workers\' salaries', 'Resources (e.g. books)', 'Furniture and equipment', 'Insurance'],
  series: [
    { name: '1981', color: 'var(--chart-1)', values: [40, 28, 15, 15, 2] },
    { name: '1991', color: 'var(--chart-2)', values: [50, 22, 20, 5, 3] },
    { name: '2001', color: 'var(--chart-3)', values: [45, 15, 9, 23, 8] },
  ],
  note: 'Source: Cambridge IELTS 8 Academic, Test 2, Writing Task 1 (printed page 53). Each pie shows the percentage split of that year\'s TOTAL annual spending — the charts give no total budget figure, so no actual amount of money can be calculated from them.',
};

/** Stage 1 — understand the task (concept, Mode 1). */
export const SS_INTRO_TASKS: ChartBoardTask[] = [
  {
    id: 'ss-s1-what-shows', order: 1,
    prompt: 'What do these three pie charts show?',
    modelAnswer: 'How a UK school\'s annual spending was split among five categories in 1981, 1991 and 2001.',
    acceptableAlternatives: ['How the school divided its yearly spending across five categories, in three different years.', 'একটা UK school-এর annual spending কীভাবে পাঁচটা category-তে ভাগ হয়েছে, ১৯৮১, ১৯৯১ আর ২০০১ সালে।'],
    belongsIn: 'introduction',
  },
  {
    id: 'ss-s1-not-money', order: 2,
    prompt: 'Can you calculate the actual amount of money spent on teachers\' salaries from these charts?',
    modelAnswer: 'No — the charts only show percentages of each year\'s total spending; no total budget figure is given, so no actual amount of money can be calculated.',
    acceptableAlternatives: ['No, there\'s no total budget figure, only percentages.', 'না, কোনো total budget figure নেই, শুধু percentage।'],
    evaluationCriteria: ['Clearly says no and explains that no total budget figure is given'],
    belongsIn: 'introduction',
  },
];

/** Stage 2 — read the three pie charts (Mode 1, the explicit questions from the spec). */
export const SS_READ_CHART_TASKS: ChartBoardTask[] = [
  {
    id: 'ss-s2-q1-largest-1981', order: 1,
    prompt: 'Which category accounted for the largest share in 1981?',
    modelAnswer: 'Teachers\' salaries, at 40%.',
    acceptableAlternatives: ['Teachers\' salaries', 'Teachers\' salaries, 40%.'],
    belongsIn: 'body',
  },
  {
    id: 'ss-s2-q2-largest-1991', order: 2,
    prompt: 'Which category was largest in 1991?',
    modelAnswer: 'Teachers\' salaries, at 50%.',
    acceptableAlternatives: ['Teachers\' salaries', 'Teachers\' salaries, 50%.'],
    belongsIn: 'body',
  },
  {
    id: 'ss-s2-q3-largest-2001', order: 3,
    prompt: 'Which category was largest in 2001?',
    modelAnswer: 'Teachers\' salaries, at 45%.',
    acceptableAlternatives: ['Teachers\' salaries', 'Teachers\' salaries, 45%.'],
    belongsIn: 'body',
  },
  {
    id: 'ss-s2-q4-smallest-throughout', order: 4,
    prompt: 'Which category remained the smallest throughout all three years?',
    modelAnswer: 'Insurance — 2% in 1981, 3% in 1991 and 8% in 2001.',
    acceptableAlternatives: ['Insurance', 'Insurance, the whole time.'],
    belongsIn: 'overview',
  },
  {
    id: 'ss-s2-q5-highest-1991', order: 5,
    prompt: 'Which category had the highest proportion in 1991?',
    modelAnswer: 'Teachers\' salaries, at 50% — the highest figure of any category in any of the three years.',
    acceptableAlternatives: ['Teachers\' salaries, 50%.'],
    belongsIn: 'body',
  },
  {
    id: 'ss-s2-q6-largest-increase', order: 6,
    prompt: 'Which category experienced the largest overall increase from 1981 to 2001?',
    modelAnswer: 'Furniture and equipment, rising from 15% to 23%, an increase of 8 percentage points.',
    acceptableAlternatives: ['Furniture and equipment, up 8 percentage points.'],
    evaluationCriteria: ['Names furniture and equipment, not insurance (6 points) or teachers\' salaries (5 points)'],
    belongsIn: 'overview',
  },
  {
    id: 'ss-s2-q7-largest-decrease', order: 7,
    prompt: 'Which category experienced the largest overall decrease?',
    modelAnswer: 'Other workers\' salaries, falling from 28% to 15%, a decrease of 13 percentage points.',
    acceptableAlternatives: ['Other workers\' salaries, down 13 percentage points.'],
    belongsIn: 'overview',
  },
];

/** Stage 4 — fluctuations and reversals (Mode 1). */
export const SS_FLUCTUATION_TASKS: ChartBoardTask[] = [
  {
    id: 'ss-s4-teachers-pattern', order: 1,
    prompt: 'Describe the pattern teachers\' salaries followed across the three years.',
    modelAnswer: 'Teachers\' salaries increased from 40% in 1981 to a peak of 50% in 1991, then fell slightly to 45% in 2001.',
    acceptableAlternatives: ['Rose to a peak in 1991, then fell slightly by 2001.', '১৯৯১ সালে peak-এ পৌঁছে, তারপর ২০০১ সালে একটু কমে গেছে।'],
    belongsIn: 'body',
  },
  {
    id: 'ss-s4-resources-pattern', order: 2,
    prompt: 'Describe the pattern resources followed across the three years.',
    modelAnswer: 'Resources increased from 15% in 1981 to a peak of 20% in 1991, then fell considerably to 9% in 2001.',
    acceptableAlternatives: ['Rose to a peak in 1991, then fell considerably by 2001.'],
    belongsIn: 'body',
  },
  {
    id: 'ss-s4-furniture-pattern', order: 3,
    prompt: 'Describe the pattern furniture and equipment followed across the three years.',
    modelAnswer: 'Furniture and equipment fell sharply from 15% in 1981 to a low of 5% in 1991, then rose substantially to 23% in 2001.',
    acceptableAlternatives: ['Fell sharply to a low point in 1991, then rose substantially by 2001.'],
    belongsIn: 'body',
  },
];

/** Stage 6 — percentage-point calculations (Mode 1). */
export const SS_PERCENTAGE_POINT_TASKS: ChartBoardTask[] = [
  {
    id: 'ss-s6-teachers-pp', order: 1,
    prompt: 'By how many percentage points did teachers\' salaries change overall, from 1981 to 2001?',
    modelAnswer: 'An increase of 5 percentage points (40% to 45%).',
    acceptableAlternatives: ['Up 5 percentage points.'],
    evaluationCriteria: ['Says "percentage points", not "percent"'],
    belongsIn: 'body',
  },
  {
    id: 'ss-s6-other-workers-pp', order: 2,
    prompt: 'By how many percentage points did other workers\' salaries change overall, from 1981 to 2001?',
    modelAnswer: 'A decrease of 13 percentage points (28% to 15%).',
    acceptableAlternatives: ['Down 13 percentage points.'],
    evaluationCriteria: ['Says "percentage points", not "percent"'],
    belongsIn: 'body',
  },
  {
    id: 'ss-s6-insurance-pp', order: 3,
    prompt: 'By how many percentage points did insurance change overall, from 1981 to 2001?',
    modelAnswer: 'An increase of 6 percentage points (2% to 8%).',
    acceptableAlternatives: ['Up 6 percentage points.'],
    evaluationCriteria: ['Says "percentage points", not "percent"'],
    belongsIn: 'body',
  },
  {
    id: 'ss-s6-furniture-pp', order: 4,
    prompt: 'By how many percentage points did furniture and equipment change overall, from 1981 to 2001?',
    modelAnswer: 'An increase of 8 percentage points (15% to 23%).',
    acceptableAlternatives: ['Up 8 percentage points.'],
    evaluationCriteria: ['Says "percentage points", not "percent"'],
    belongsIn: 'body',
  },
  {
    id: 'ss-s6-percent-vs-point', order: 5,
    prompt: 'Explain why "increased by 8%" and "increased by 8 percentage points" are not interchangeable for furniture and equipment (15% to 23%).',
    modelAnswer: 'An increase of 8 percentage points (15% to 23%) is a direct subtraction; "increased by 8%" could be misread as a relative increase of 8% of the original 15%, which would be a much smaller change.',
    acceptableAlternatives: ['One is a direct subtraction, the other is a relative increase — they give very different numbers here.', 'একটা direct subtraction, আরেকটা relative increase — দুটো আলাদা সংখ্যা।'],
    evaluationCriteria: ['Clearly distinguishes a direct point subtraction from a relative percent increase'],
    belongsIn: 'overview',
  },
];

/** Formative/guided practice — 15 questions across the ten types the spec lists (Stage 11). */
export const SS_GUIDED_PRACTICE: ChartBoardTask[] = [
  {
    id: 'ss-gp-q1-largest-1981', order: 1,
    prompt: 'Identify the largest category in 1981.',
    modelAnswer: 'Teachers\' salaries, at 40%.',
    acceptableAlternatives: ['Teachers\' salaries, 40%.'],
    belongsIn: 'body',
  },
  {
    id: 'ss-gp-q2-largest-1991', order: 2,
    prompt: 'Identify the largest category in 1991.',
    modelAnswer: 'Teachers\' salaries, at 50%.',
    acceptableAlternatives: ['Teachers\' salaries, 50%.'],
    belongsIn: 'body',
  },
  {
    id: 'ss-gp-q3-smallest-2001', order: 3,
    prompt: 'Identify the smallest category in 2001.',
    modelAnswer: 'Insurance, at 8% — slightly below resources at 9%.',
    acceptableAlternatives: ['Insurance, 8%.'],
    belongsIn: 'body',
  },
  {
    id: 'ss-gp-q4-continuous-increase', order: 4,
    prompt: 'Identify the continuously increasing category.',
    modelAnswer: 'Insurance — 2% to 3% to 8%.',
    acceptableAlternatives: ['Insurance.'],
    belongsIn: 'overview',
  },
  {
    id: 'ss-gp-q5-continuous-decrease', order: 5,
    prompt: 'Identify the continuously decreasing category.',
    modelAnswer: 'Other workers\' salaries — 28% to 22% to 15%.',
    acceptableAlternatives: ['Other workers\' salaries.'],
    belongsIn: 'overview',
  },
  {
    id: 'ss-gp-q6-peaked-1991', order: 6,
    prompt: 'Name the two categories that peaked in 1991 (their highest value of all three years).',
    modelAnswer: 'Teachers\' salaries (50%) and resources (20%) both peaked in 1991.',
    acceptableAlternatives: ['Teachers\' salaries and resources.'],
    evaluationCriteria: ['Names both categories, not just one'],
    belongsIn: 'overview',
  },
  {
    id: 'ss-gp-q7-low-1991', order: 7,
    prompt: 'Identify the category that reached its lowest point in 1991.',
    modelAnswer: 'Furniture and equipment, at 5%.',
    acceptableAlternatives: ['Furniture and equipment, 5%.'],
    belongsIn: 'body',
  },
  {
    id: 'ss-gp-q8-calc-increase', order: 8,
    prompt: 'Calculate the overall percentage-point increase for furniture and equipment, 1981 to 2001.',
    modelAnswer: '8 percentage points (15% to 23%).',
    acceptableAlternatives: ['Up 8 percentage points.'],
    belongsIn: 'body',
  },
  {
    id: 'ss-gp-q9-calc-decrease', order: 9,
    prompt: 'Calculate the overall percentage-point decrease for other workers\' salaries, 1981 to 2001.',
    modelAnswer: '13 percentage points (28% to 15%).',
    acceptableAlternatives: ['Down 13 percentage points.'],
    belongsIn: 'body',
  },
  {
    id: 'ss-gp-q10-choose-trend', order: 10,
    prompt: 'Which best describes insurance\'s trend across the three years: continuous increase, continuous decrease, or fluctuation?',
    modelAnswer: 'Continuous increase — 2% to 3% to 8%.',
    acceptableAlternatives: ['Continuous increase.'],
    belongsIn: 'overview',
  },
  {
    id: 'ss-gp-q11-find-inaccurate', order: 11,
    prompt: 'Is this statement accurate? "Furniture and equipment increased continuously from 1981 to 2001." Explain.',
    modelAnswer: 'No — it fell first, from 15% to 5% in 1991, then rose to 23% in 2001; that is a reversal, not a continuous increase.',
    acceptableAlternatives: ['No, it fell then rose — that\'s a fluctuation, not a continuous increase.', 'না, এটা প্রথমে কমে তারপর বেড়েছে — fluctuation, continuous increase না।'],
    evaluationCriteria: ['Clearly says no and explains the fall-then-rise pattern'],
    belongsIn: 'body',
  },
  {
    id: 'ss-gp-q12-correct-misleading', order: 12,
    prompt: 'Correct this misleading sentence: "Teachers\' salaries were highest in 2001 at 50%."',
    modelAnswer: 'Incorrect — teachers\' salaries peaked at 50% in 1991, not 2001; the 2001 figure was 45%.',
    acceptableAlternatives: ['Wrong — the 50% peak was in 1991; 2001 was only 45%.'],
    belongsIn: 'body',
  },
  {
    id: 'ss-gp-q13-strongest-overview', order: 13,
    prompt: 'Which overview is strongest: (A) "The charts show percentages for three years." or (B) "Teachers\' salaries remained the largest category throughout, while insurance stayed the smallest and other workers\' salaries declined steadily."? Explain.',
    modelAnswer: 'B is stronger — it identifies the real patterns (largest/smallest categories, steady decline) instead of just restating the topic.',
    acceptableAlternatives: ['B, because it names the actual patterns instead of just describing the topic.'],
    belongsIn: 'overview',
  },
  {
    id: 'ss-gp-q14-unsupported-money', order: 14,
    prompt: 'Is this claim supported by the chart? "The school spent £50,000 on teachers in 1991." Explain.',
    modelAnswer: 'No — the charts show percentages of total spending only; no absolute budget figures are given, so no actual amount of money can be calculated from them.',
    acceptableAlternatives: ['No, there\'s no money figure at all, only percentage splits.', 'না, chart-এ কোনো money figure নেই, শুধু percentage split।'],
    evaluationCriteria: ['Clearly says the claim is unsupported and explains the chart has no absolute budget data'],
    belongsIn: 'overview',
  },
  {
    id: 'ss-gp-q15-best-grouping', order: 15,
    prompt: 'Which body-paragraph grouping makes more sense: salaries together (teachers\' + other workers\') and non-salary spending together (resources, furniture, insurance), or listing all five categories in a fixed arbitrary order? Explain.',
    modelAnswer: 'Grouping by salaries vs non-salary spending, because it connects categories that share a logical relationship, while an arbitrary order has no connection to the actual data pattern.',
    acceptableAlternatives: ['By salaries vs non-salary spending — arbitrary order has no connection to the data.'],
    belongsIn: 'overview',
  },
];

/** Writing practice (English only). */
export const SS_WRITING_TASKS: ChartBoardTask[] = [
  {
    id: 'ss-w-introduction', order: 1,
    prompt: 'Write your own introduction for these three charts (1-2 sentences). Paraphrase — do not copy the model sentence.',
    modelAnswer: 'The three pie charts illustrate how a particular school in the UK distributed its annual expenditure among five categories in 1981, 1991 and 2001.',
    requiredLanguage: 'en',
    evaluationCriteria: [
      'Names the five categories or "five categories"',
      'Mentions all three years (1981, 1991, 2001)',
      'Does not add any data, trend or opinion — that belongs later',
      'Does not claim the charts show actual money amounts',
      'Grammatically correct, natural paraphrasing',
    ],
    belongsIn: 'introduction',
  },
  {
    id: 'ss-w-overview', order: 2,
    prompt: 'Write a two-to-three sentence overview: the category that was largest throughout, the one that was smallest throughout, and the general pattern of change for the rest — not every figure.',
    modelAnswer: 'Teachers\' salaries accounted for the largest proportion of spending in all three years, whereas insurance consistently represented the smallest share. Other workers\' salaries declined steadily, while furniture and equipment experienced a considerable fall followed by a sharp increase.',
    requiredLanguage: 'en',
    evaluationCriteria: [
      'States teachers\' salaries as largest throughout',
      'States insurance as smallest throughout',
      'Mentions other workers\' salaries declining steadily',
      'Mentions furniture and equipment\'s fall-then-rise reversal',
      'Does not list every individual figure',
      'Grammatically correct English',
    ],
    belongsIn: 'overview',
  },
  {
    id: 'ss-w-body1', order: 3,
    prompt: 'Body Paragraph 1 — the two salary categories (teachers\' salaries, other workers\' salaries): report all three years for both.',
    modelAnswer: 'In 1981, teachers\' salaries made up 40% of the school\'s budget, compared with 28% for other workers\' salaries. The proportion allocated to teachers rose to 50% in 1991 before falling slightly to 45% in 2001. By contrast, spending on other workers\' salaries decreased continuously, from 28% to 22% and then to 15%.',
    requiredLanguage: 'en',
    evaluationCriteria: [
      'Reports teachers\' salaries: 40%, 50%, 45%',
      'Reports other workers\' salaries: 28%, 22%, 15%',
      'Groups the two salary categories together',
    ],
    belongsIn: 'body',
  },
  {
    id: 'ss-w-body2', order: 4,
    prompt: 'Body Paragraph 2 — the three non-salary categories (resources, furniture and equipment, insurance): report all three years and the notable reversal.',
    modelAnswer: 'Among the remaining categories, resources accounted for 15% of expenditure in 1981 and increased to 20% in 1991, before dropping to 9% in 2001. Furniture and equipment followed the opposite pattern, falling from 15% to just 5% in 1991, then rising markedly to 23% by 2001. Finally, insurance expenditure increased steadily, from 2% in the first year to 3% in 1991 and 8% in the final year.',
    requiredLanguage: 'en',
    evaluationCriteria: [
      'Reports resources: 15%, 20%, 9%',
      'Reports furniture and equipment: 15%, 5%, 23%, and notes the reversal',
      'Reports insurance: 2%, 3%, 8%, and notes the continuous increase',
    ],
    belongsIn: 'body',
  },
];
