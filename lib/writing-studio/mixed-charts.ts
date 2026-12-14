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

// ================================================================
// Mixed Charts Mastery — Lesson 02: "Line Graph + Pie Chart".
//
// Same no-false-Cambridge-attribution policy as Lesson 01. New skill: a
// line graph (unlike Lesson 01's two-year bar chart) gives several data
// points, so a strong description identifies the overall direction AND a
// turning point where the rate of change itself changed (e.g. "growth
// accelerated after 2010") — not just a start/end comparison.
// ================================================================

export const MINO_MX02_INTERNET_USE_LINE: ChartDataset = {
  id: 'mino-mx02-internet-use-line',
  kind: 'line',
  title: 'Percentage of adults using the internet daily, 2000-2020',
  unit: '%',
  categories: ['2000', '2005', '2010', '2015', '2020'],
  series: [{ name: 'Daily internet use', color: 'var(--chart-1)', values: [8, 22, 45, 68, 82] }],
  note: 'Growth was fastest between 2005 and 2015 (22% to 68%) and slowed after 2015 (68% to 82%).',
};

export const MINO_MX02_DEVICE_BREAKDOWN_PIE: ChartDataset = {
  id: 'mino-mx02-device-breakdown-pie',
  kind: 'pie',
  title: 'Breakdown of internet access by device, 2020',
  unit: '%',
  categories: ['Mobile', 'Desktop', 'Tablet', 'Smart TV'],
  series: [{ name: '2020 access share', color: 'var(--chart-1)', values: [55, 25, 12, 8] }],
  note: 'These are the device shares among the 82% of adults who used the internet daily in 2020 (the line graph\'s final data point) — not a share of the whole population.',
};

export const MINO_MX02_INTERNET_USE_MIXED: ChartDataset = {
  id: 'mino-mx02-internet-use-mixed',
  kind: 'mixed',
  title: 'Internet use and access by device',
  unit: '',
  categories: [],
  series: [],
  mixedCharts: [
    { label: 'Daily internet use, 2000-2020 (%)', dataset: MINO_MX02_INTERNET_USE_LINE },
    { label: 'Device breakdown, 2020 (%)', dataset: MINO_MX02_DEVICE_BREAKDOWN_PIE },
  ],
  note: 'Original MINO practice chart pair (not a reproduction of any Cambridge/IELTS exam chart). The pie chart breaks down device access only among the daily users shown in the line graph\'s 2020 data point.',
};

// ---------------------------------------------------------------- Step: understand how the two charts relate
export const MX2_UNDERSTAND_TASKS: ChartBoardTask[] = [
  {
    id: 'mx2-understand-two-charts', order: 1,
    prompt: 'How many charts are shown here, and what type is each one?',
    modelAnswer: 'Two charts — a line graph and a pie chart.',
    acceptableAlternatives: ['A line graph and a pie chart.', 'দুইটা chart — একটা line graph আর একটা pie chart।'],
    belongsIn: 'introduction',
  },
  {
    id: 'mx2-understand-shared-year', order: 2,
    prompt: 'Which year from the line graph does the pie chart zoom in on?',
    modelAnswer: '2020.',
    acceptableAlternatives: ['The year 2020.', '২০২০।'],
    belongsIn: 'introduction',
  },
];

// ---------------------------------------------------------------- Step: describing the line graph's multi-point trend
export const MX2_LINE_TASKS: ChartBoardTask[] = [
  {
    id: 'mx2-line-overall-direction', order: 1,
    prompt: 'What was the overall trend in daily internet use from 2000 to 2020?',
    modelAnswer: 'Daily internet use rose steadily throughout the period, from just 8% in 2000 to 82% in 2020.',
    acceptableAlternatives: ['It increased steadily from 8% to 82%.'],
    belongsIn: 'body',
    requiredLanguage: 'en',
  },
  {
    id: 'mx2-line-turning-point', order: 2,
    prompt: 'Did the rate of growth stay the same throughout, or did it change? Describe what happened.',
    modelAnswer: 'Growth was fastest between 2005 and 2015, when usage jumped from 22% to 68%, before slowing considerably in the final five years.',
    acceptableAlternatives: ['Growth was quickest from 2005 to 2015 and then slowed down after 2015.'],
    belongsIn: 'body',
    requiredLanguage: 'en',
    evaluationCriteria: ['Identifies a turning point in the rate of change, not just the start and end values — this is the skill a two-point bar chart (Lesson 01) cannot test.'],
  },
];

// ---------------------------------------------------------------- Step: describing the pie chart (proportion, not change) — applying the Lesson 01 rule to a new chart
export const MX2_PIE_TASKS: ChartBoardTask[] = [
  {
    id: 'mx2-pie-largest-share', order: 1,
    prompt: 'According to the pie chart, which device accounted for the largest share of 2020 internet access?',
    modelAnswer: 'Mobile devices accounted for the largest share, at 55%.',
    acceptableAlternatives: ['Mobile, at 55%.'],
    belongsIn: 'body',
  },
  {
    id: 'mx2-pie-apply-no-change-rule', order: 2,
    prompt: 'This pie chart has only one year of data, just like the pie chart in the Mixed Charts Lesson 1. What kind of language should you avoid when describing it?',
    modelAnswer: 'Change language such as "increased" or "grew" — a single pie chart has no earlier figure to compare against.',
    acceptableAlternatives: ['Words like "increased" or "rose", because there is nothing earlier to compare it to.', 'যেমন "increased" বা "rose" — কারণ compare করার মতো আগের কোনো তথ্য নেই।'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Step: connecting the two charts in one sentence
export const MX2_LINK_TASKS: ChartBoardTask[] = [
  {
    id: 'mx2-link-mobile-and-growth', order: 1,
    prompt: 'Write one sentence that uses BOTH charts to describe the overall picture in 2020.',
    modelAnswer: 'By 2020, daily internet use had reached 82% of adults, more than half of whom accessed the internet primarily by mobile device.',
    acceptableAlternatives: ['By 2020, 82% of adults used the internet daily, and over half of them did so mainly on mobile.'],
    belongsIn: 'body',
    requiredLanguage: 'en',
    evaluationCriteria: ['Combines the line graph\'s 2020 figure with the pie chart\'s device breakdown in a single, connected sentence.'],
  },
];

// ---------------------------------------------------------------- Step: overview
export const MX2_WRITING_TASKS: ChartBoardTask[] = [
  {
    id: 'mx2-writing-overview', order: 1,
    prompt: 'Write an overview sentence (1-2 sentences) that summarises the main trend across BOTH charts.',
    modelAnswer: 'Overall, daily internet use rose sharply over the two decades, and by 2020 mobile devices had become the dominant way adults went online.',
    acceptableAlternatives: ['Overall, internet use increased a great deal from 2000 to 2020, with mobile the main device used by 2020.'],
    belongsIn: 'overview',
    requiredLanguage: 'en',
    evaluationCriteria: ['States the overall trend without quoting every individual figure.', 'Draws on information from both charts rather than only one.'],
  },
];

// ================================================================
// Mixed Charts Mastery — Lesson 03 (capstone): "Mixed Charts Mastery
// Challenge". No new teaching — combines Lesson 01's bar+pie connection
// skill and Lesson 02's multi-point trend/turning-point skill on an unseen
// chart pair, including a category whose share FALLS (not just rises).
// ================================================================

export const MINO_MX03_LIBRARY_VISITS_BAR: ChartDataset = {
  id: 'mino-mx03-library-visits-bar',
  kind: 'bar',
  title: 'Share of public library visits by age group, 2000, 2010 and 2020',
  unit: '%',
  categories: ['Children', 'Teens', 'Adults', 'Seniors'],
  series: [
    { name: '2000', color: 'var(--chart-1)', values: [30, 20, 35, 15] },
    { name: '2010', color: 'var(--chart-2)', values: [25, 22, 33, 20] },
    { name: '2020', color: 'var(--chart-3)', values: [20, 18, 32, 30] },
  ],
  note: 'Each year\'s four figures sum to 100% of that year\'s library visits.',
};

export const MINO_MX03_LIBRARY_VISITS_PIE: ChartDataset = {
  id: 'mino-mx03-library-visits-pie-2020',
  kind: 'pie',
  title: 'Breakdown of 2020 library visits by age group',
  unit: '%',
  categories: ['Children', 'Teens', 'Adults', 'Seniors'],
  series: [{ name: '2020 visits', color: 'var(--chart-1)', values: [20, 18, 32, 30] }],
  note: 'These percentages are the same 2020 figures as the bar chart\'s 2020 series.',
};

export const MINO_MX03_LIBRARY_VISITS_MIXED: ChartDataset = {
  id: 'mino-mx03-library-visits-mixed',
  kind: 'mixed',
  title: 'Public library visits by age group',
  unit: '',
  categories: [],
  series: [],
  mixedCharts: [
    { label: 'Share of visits by age group, 2000/2010/2020 (%)', dataset: MINO_MX03_LIBRARY_VISITS_BAR },
    { label: 'Breakdown of 2020 visits by age group', dataset: MINO_MX03_LIBRARY_VISITS_PIE },
  ],
  note: 'Original MINO practice chart pair (not a reproduction of any Cambridge/IELTS exam chart). Unlike Lesson 01 and Lesson 02, one category\'s share falls (Children) while another rises sharply (Seniors), over three data points rather than two.',
};

export const MX3_CHALLENGE_TASKS: ChartBoardTask[] = [
  {
    id: 'mx3-challenge-seniors-trend', order: 1,
    prompt: 'How did the Seniors\' share of library visits change from 2000 to 2020?',
    modelAnswer: 'The Seniors\' share doubled, rising steadily from 15% in 2000 to 30% in 2020.',
    acceptableAlternatives: ['It doubled, from 15% to 30%.'],
    belongsIn: 'body',
    requiredLanguage: 'en',
  },
  {
    id: 'mx3-challenge-children-trend', order: 2,
    prompt: 'How did the Children\'s share of library visits change over the same period?',
    modelAnswer: 'The Children\'s share fell steadily, from 30% in 2000 to just 20% by 2020.',
    acceptableAlternatives: ['It fell from 30% to 20%.'],
    belongsIn: 'body',
    requiredLanguage: 'en',
    evaluationCriteria: ['Uses falling/declining language, not rising language — this dataset deliberately includes a category that falls, unlike every earlier Mixed Charts lesson.'],
  },
  {
    id: 'mx3-challenge-pie-no-change', order: 3,
    prompt: 'Using only the pie chart, which age group accounted for the largest share of 2020 visits, and is it correct to say this share "increased" based on the pie chart alone?',
    modelAnswer: 'Adults accounted for the largest share, at 32%; it would be wrong to say this "increased" based on the pie chart alone, since the pie chart shows only 2020.',
    acceptableAlternatives: ['Adults, at 32% — and no, "increased" cannot be concluded from the pie chart by itself.'],
    belongsIn: 'body',
    evaluationCriteria: ['Correctly identifies the largest 2020 share AND correctly rejects change language based on the pie chart alone, combining both earlier lessons\' core rules.'],
  },
];

export const MX3_WRITING_TASKS: ChartBoardTask[] = [
  {
    id: 'mx3-writing-overview', order: 1,
    prompt: 'Write an overview sentence (1-2 sentences) that summarises the main trend across BOTH charts.',
    modelAnswer: 'Overall, the age profile of library visitors shifted considerably between 2000 and 2020, with seniors\' share doubling and children\'s share falling, so that by 2020 adults and seniors together accounted for the majority of visits.',
    acceptableAlternatives: ['Overall, the share of visits by seniors rose while the share by children fell from 2000 to 2020, and adults made up the largest group by 2020.'],
    belongsIn: 'overview',
    requiredLanguage: 'en',
    evaluationCriteria: ['States the overall trend without quoting every individual figure.', 'Draws on information from both charts rather than only one.', 'Correctly describes both a rising AND a falling category.'],
  },
];
