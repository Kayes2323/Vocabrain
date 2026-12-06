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
