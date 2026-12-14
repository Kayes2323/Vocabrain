// Mixed Charts Mastery — Lesson 01: "Reading Two Charts Together".
//
// This is an ORIGINAL MINO-authored practice chart pair, not a reproduction
// of any Cambridge/IELTS exam chart (see maps.ts for the same policy and the
// reasoning behind it, applied the same way here — a combined chart task
// invented for this lesson is safer than risking a wrong "fact" taught under
// a false Cambridge attribution).
//
// The skill a "mixed chart" Task 1 task tests: the two visuals describe the
// SAME underlying topic from two different angles, usually sharing one data
// point (here, 2020). A strong response treats them as one connected report,
// not two separate descriptions — and never uses change language ("rose",
// "increased") for a pie chart, because a pie chart is a single point in
// time with no "before" to compare against.

import type { ChartBoardTask, ChartDataset } from './types';

export const MINO_MX01_SCHOOL_SPENDING_BAR: ChartDataset = {
  id: 'mino-mx01-school-spending-bar',
  kind: 'bar',
  title: "Spending on extracurricular activities at a UK school, 2010 and 2020 (£'000)",
  unit: "£'000",
  categories: ['Sports', 'Music', 'Drama', 'Art'],
  series: [
    { name: '2010', color: 'var(--chart-1)', values: [25, 15, 8, 12] },
    { name: '2020', color: 'var(--chart-2)', values: [50, 20, 12, 18] },
  ],
  note: "Total spending: £60,000 in 2010, £100,000 in 2020.",
};

export const MINO_MX01_SCHOOL_SPENDING_PIE: ChartDataset = {
  id: 'mino-mx01-school-spending-pie-2020',
  kind: 'pie',
  title: 'Breakdown of 2020 spending by activity',
  unit: '%',
  categories: ['Sports', 'Music', 'Drama', 'Art'],
  series: [{ name: '2020 spending', color: 'var(--chart-1)', values: [50, 20, 12, 18] }],
  note: "These percentages are the same 2020 figures as the bar chart (total £100,000), shown as a share of the whole instead of in pounds.",
};

export const MINO_MX01_SCHOOL_SPENDING_MIXED: ChartDataset = {
  id: 'mino-mx01-school-spending-mixed',
  kind: 'mixed',
  title: 'Spending on extracurricular activities at a UK school',
  unit: '',
  categories: [],
  series: [],
  mixedCharts: [
    { label: "Spending by activity, 2010 and 2020 (£'000)", dataset: MINO_MX01_SCHOOL_SPENDING_BAR },
    { label: 'Breakdown of 2020 spending by activity', dataset: MINO_MX01_SCHOOL_SPENDING_PIE },
  ],
  note: 'Original MINO practice chart pair (not a reproduction of any Cambridge/IELTS exam chart). The pie chart breaks down only the 2020 bar-chart figures — the two charts describe the same underlying data from two different angles, which is the defining feature of a "mixed chart" Task 1 task.',
};

// ---------------------------------------------------------------- Step: understand how the two charts relate
export const MX_UNDERSTAND_TASKS: ChartBoardTask[] = [
  {
    id: 'mx-understand-two-charts', order: 1,
    prompt: 'How many charts are shown here, and what type is each one?',
    modelAnswer: 'Two charts — a bar chart and a pie chart.',
    acceptableAlternatives: ['A bar chart and a pie chart.', 'দুইটা chart — একটা bar chart আর একটা pie chart।'],
    belongsIn: 'introduction',
  },
  {
    id: 'mx-understand-shared-year', order: 2,
    prompt: 'Which year appears in BOTH charts?',
    modelAnswer: '2020.',
    acceptableAlternatives: ['The year 2020.', '২০২০।'],
    belongsIn: 'introduction',
  },
  {
    id: 'mx-understand-what-links-them', order: 3,
    prompt: 'What is the connection between the two charts?',
    modelAnswer: "The pie chart breaks down the same 2020 figures from the bar chart into percentages of the total.",
    acceptableAlternatives: ['The pie chart shows the 2020 bar chart data as percentages.', 'Pie chart-টা bar chart-এর ২০২০ সালের একই data-কে percentage হিসেবে দেখাচ্ছে।'],
    belongsIn: 'introduction',
  },
];

// ---------------------------------------------------------------- Step: describing the bar chart (change over time)
export const MX_BAR_TASKS: ChartBoardTask[] = [
  {
    id: 'mx-bar-sports-change', order: 1,
    prompt: 'How did spending on sports change between 2010 and 2020?',
    modelAnswer: 'Spending on sports doubled, rising from £25,000 in 2010 to £50,000 in 2020.',
    acceptableAlternatives: ['Sports spending doubled from £25,000 to £50,000.', '২০১০ থেকে ২০২০ পর্যন্ত sports-এ খরচ দ্বিগুণ হয়েছে, £25,000 থেকে £50,000।'],
    belongsIn: 'body',
    requiredLanguage: 'en',
    evaluationCriteria: ['Uses change/trend language (rose, doubled, increased) appropriate for a bar chart comparing two time points.'],
  },
  {
    id: 'mx-bar-smallest-category-2010', order: 2,
    prompt: 'Which activity had the lowest spending in 2010?',
    modelAnswer: 'Drama had the lowest spending in 2010, at £8,000.',
    acceptableAlternatives: ['Drama, at £8,000.', 'Drama-র খরচ সবচেয়ে কম ছিলো, £8,000।'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Step: describing the pie chart (proportion, not change)
export const MX_PIE_TASKS: ChartBoardTask[] = [
  {
    id: 'mx-pie-largest-share', order: 1,
    prompt: 'According to the pie chart, which activity accounted for the largest share of 2020 spending?',
    modelAnswer: 'Sports accounted for the largest share of 2020 spending, at 50%.',
    acceptableAlternatives: ['Sports, at 50%.', 'Sports ২০২০ সালের খরচের সবচেয়ে বড় অংশ ছিলো, 50%।'],
    belongsIn: 'body',
  },
  {
    id: 'mx-pie-no-change-language', order: 2,
    prompt: 'Why would it be WRONG to write "spending on sports increased to 50% in the pie chart"?',
    modelAnswer: 'A pie chart shows only one point in time, so it has no earlier figure to increase from — "increased" needs a before-and-after comparison, which only the bar chart provides.',
    acceptableAlternatives: ['Because a pie chart is just one year — there is no previous percentage to compare it to.', 'কারণ pie chart শুধু এক বছরের তথ্য দেখায় — compare করার মতো আগের কোনো percentage নেই।'],
    belongsIn: 'body',
    evaluationCriteria: ['Correctly explains that a single pie chart cannot show change over time.'],
  },
];

// ---------------------------------------------------------------- Step: connecting the two charts in one sentence
export const MX_LINK_TASKS: ChartBoardTask[] = [
  {
    id: 'mx-link-sports-both-charts', order: 1,
    prompt: 'Write one sentence that uses BOTH charts to describe sports spending.',
    modelAnswer: 'Sports spending, which doubled between 2010 and 2020, also made up the largest single share of the 2020 total, at 50%.',
    acceptableAlternatives: ['Sports spending doubled from 2010 to 2020 and also had the biggest share of the 2020 total, 50%.'],
    belongsIn: 'body',
    requiredLanguage: 'en',
    evaluationCriteria: ['Combines a change fact from the bar chart with a proportion fact from the pie chart in a single, connected sentence.'],
  },
];

// ---------------------------------------------------------------- Step: overview
export const MX_WRITING_TASKS: ChartBoardTask[] = [
  {
    id: 'mx-writing-overview', order: 1,
    prompt: 'Write an overview sentence (1-2 sentences) that summarises the main trend across BOTH charts.',
    modelAnswer: 'Overall, spending on all four activities rose between 2010 and 2020, and sports remained the largest category throughout, accounting for half of the total budget by 2020.',
    acceptableAlternatives: ['Overall, spending increased across all activities from 2010 to 2020, with sports the largest category in both years.'],
    belongsIn: 'overview',
    requiredLanguage: 'en',
    evaluationCriteria: ['States the overall trend without quoting every individual figure.', 'Draws on information from both charts rather than only one.'],
  },
];
