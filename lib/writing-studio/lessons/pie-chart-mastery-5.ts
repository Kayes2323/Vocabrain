import type { Lesson } from '../types';
import {
  CAMBRIDGE_8_T2_UK_SCHOOL_SPENDING,
  SS_FLUCTUATION_TASKS,
  SS_GUIDED_PRACTICE,
  SS_INTRO_TASKS,
  SS_PERCENTAGE_POINT_TASKS,
  SS_READ_CHART_TASKS,
  SS_WRITING_TASKS,
} from '../pie-charts';

/**
 * Pie Chart Mastery — Lesson 05: "A School's Spending Over Twenty Years".
 * Cambridge IELTS 8 Academic, Test 2, Writing Task 1 (printed page 53).
 * Three pie charts, five categories, three points in time (1981, 1991,
 * 2001) — unlike Lesson 04's single-point-in-time grouping, the skill
 * here is distinguishing continuous trends from fluctuations/reversals
 * across three years and reporting overall vs. intermediate change.
 * Reuses the same Mino AI chart-answer evaluator; no new evaluation
 * engine.
 */
export const pieChartMasteryLesson5: Lesson = {
  id: 'pie-chart-school-spending-cambridge-8-t2',
  task: 'task1',
  moduleId: 'task1-visual-pie-charts',
  title: 'A School\'s Spending Over Twenty Years',
  objective: {
    en: 'Compare three related pie charts across time: distinguish continuous trends from fluctuations and reversals, identify peaks and low points, calculate overall vs. intermediate percentage-point change, and write a complete, accurate Task 1 report from a real Cambridge IELTS chart.',
    bn: 'তিনটা সম্পর্কিত pie chart সময়ের সাথে compare করা: continuous trend আর fluctuation/reversal আলাদা করা, peak আর low point চিহ্নিত করা, overall বনাম intermediate percentage-point change হিসাব করা, আর একটা real Cambridge IELTS chart থেকে একটা সম্পূর্ণ, নির্ভুল Task 1 report লেখা।',
  },
  estMinutes: 55,
  steps: [
    // ---------------------------------------------------------------- 1. welcome
    {
      id: 'welcome',
      kind: 'intro',
      title: { en: 'Twenty Years, Five Categories', bn: 'বিশ বছর, পাঁচটা Category' },
      trainerMessage: {
        en: "Welcome back to Pie Chart Mastery! Today's chart compares THREE pie charts across time: a UK school's spending in 1981, 1991 and 2001. Every chart still has the same five categories and sums to 100%. The real skill is telling the difference between a category that changed in one direction the whole time, and one that rose then fell (or fell then rose) along the way. Let's start with exactly what these charts show.",
        bn: 'Pie Chart Mastery-তে আবার স্বাগতম! আজকের chart-এ সময়ের সাথে তিনটা pie chart compare করা হয়েছে: একটা UK school-এর spending, ১৯৮১, ১৯৯১ আর ২০০১ সালে। প্রতিটা chart-এ একই পাঁচটা category আছে আর যোগফল ১০০%। আসল skill হলো পার্থক্য বোঝা — কোন category একদিকে পুরো সময় বদলেছে, আর কোনটা মাঝে বেড়ে তারপর কমেছে (বা কমে তারপর বেড়েছে)। চলুন শুরু করি, এই chart-গুলো আসলে কী দেখাচ্ছে তা দিয়ে।',
      },
    },

    // ---------------------------------------------------------------- 2. understand the task
    {
      id: 'understand-task',
      kind: 'guided',
      title: { en: 'What Do These Charts Show?', bn: 'এই Chart-গুলো কী দেখাচ্ছে?' },
      trainerMessage: {
        en: 'Each pie shows how that YEAR\'s total spending was split across five categories. The charts give no total budget figure, so you can never calculate an actual amount of money from them — only percentages.',
        bn: 'প্রতিটা pie দেখায় সেই বছরের total spending কীভাবে পাঁচটা category-তে ভাগ হয়েছে। Chart-গুলোতে কোনো total budget figure নেই, তাই আপনি কখনো এগুলো থেকে একটা actual amount of money হিসাব করতে পারবেন না — শুধু percentage।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_8_T2_UK_SCHOOL_SPENDING, tasks: SS_INTRO_TASKS },
    },

    // ---------------------------------------------------------------- 3. read the three pie charts
    {
      id: 'read-charts',
      kind: 'guided',
      title: { en: 'Read the Three Pie Charts', bn: 'তিনটা Pie Chart পড়ুন' },
      trainerMessage: {
        en: 'Find the largest and smallest category in each year, then find which category changed the most overall.',
        bn: 'প্রতি বছরে সবচেয়ে বড় আর সবচেয়ে ছোট category খুঁজুন, তারপর কোন category overall সবচেয়ে বেশি বদলেছে তা খুঁজুন।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_8_T2_UK_SCHOOL_SPENDING, tasks: SS_READ_CHART_TASKS },
    },

    // ---------------------------------------------------------------- 4. continuous trends
    {
      id: 'continuous-trends',
      kind: 'explain',
      title: { en: 'Continuous Trends', bn: 'Continuous Trend' },
      trainerMessage: {
        en: 'A continuous trend moves the same direction every time: insurance (2% → 3% → 8%) only ever increased; other workers\' salaries (28% → 22% → 15%) only ever decreased.',
        bn: 'একটা continuous trend সবসময় একই দিকে যায়: insurance (2% → 3% → 8%) শুধু বেড়েছে; other workers\' salaries (28% → 22% → 15%) শুধু কমেছে।',
      },
      material: {
        type: 'text',
        paragraphs: [
          'Insurance expenditure increased steadily throughout the period, from 2% in 1981 to 3% in 1991 and 8% in 2001.',
          'Other workers\' salaries declined consistently over the same period, falling from 28% to 22% and then to 15%.',
          { en: '"Steadily" describes the direction of change, not that the changes were equal in size — insurance\'s rise accelerated (a 1-point rise, then a 5-point rise), but it is still accurately called "steady" because it never reversed direction.', bn: '"Steadily" change-এর দিক বর্ণনা করে, মানে বদল একই আকারের তা না — insurance-এর বৃদ্ধি দ্রুত হয়েছে (প্রথমে 1-point, তারপর 5-point), কিন্তু এটা এখনও "steady" বলা যায় কারণ দিক কখনো উল্টায়নি।' },
          'Useful language: increased steadily, rose consistently, declined steadily, fell gradually, decreased throughout the period.',
        ],
      },
    },

    // ---------------------------------------------------------------- 5. fluctuations and reversals
    {
      id: 'fluctuations',
      kind: 'guided',
      title: { en: 'Fluctuations and Reversals', bn: 'Fluctuation আর Reversal' },
      trainerMessage: {
        en: 'A fluctuating category changes direction at least once. Teachers\' salaries and resources both rose, then fell; furniture and equipment fell, then rose — the opposite reversal.',
        bn: 'একটা fluctuating category অন্তত একবার direction বদলায়। Teachers\' salaries আর resources দুটোই বেড়েছে, তারপর কমেছে; furniture and equipment কমেছে, তারপর বেড়েছে — opposite reversal।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_8_T2_UK_SCHOOL_SPENDING, tasks: SS_FLUCTUATION_TASKS },
      hint: {
        en: 'Useful language: fluctuated, peaked at, reached a low of, rose before falling, fell before recovering, reversed its earlier trend. "Recovered" means rose after a fall — it does not mean the category returned to its original level.',
        bn: 'কাজের ভাষা: fluctuated, peaked at, reached a low of, rose before falling, fell before recovering, reversed its earlier trend। "Recovered" মানে পড়ার পর বেড়েছে — এটা মানে না যে category তার আসল level-এ ফিরে গেছে।',
      },
    },

    // ---------------------------------------------------------------- 6. overall vs intermediate change
    {
      id: 'overall-vs-intermediate',
      kind: 'explain',
      title: { en: 'Overall Change vs. Intermediate Change', bn: 'Overall Change বনাম Intermediate Change' },
      trainerMessage: {
        en: 'Always be clear about which TWO years you are comparing: 1981 to 2001 (overall), 1981 to 1991 (first half), or 1991 to 2001 (second half) — they can tell very different stories.',
        bn: 'সবসময় স্পষ্ট থাকুন কোন দুটো বছর compare করছেন: ১৯৮১ থেকে ২০০১ (overall), ১৯৮১ থেকে ১৯৯১ (প্রথম অর্ধেক), বা ১৯৯১ থেকে ২০০১ (দ্বিতীয় অর্ধেক) — এগুলো খুব আলাদা গল্প বলতে পারে।',
      },
      material: {
        type: 'text',
        paragraphs: [
          'Furniture and equipment fell from 15% in 1981 to 5% in 1991, before rising to 23% in 2001.',
          'Although teachers\' salaries peaked at 50% in 1991, the figure ended the period at 45%.',
          'Insurance increased throughout the period, from 2% to 8%.',
          { en: 'Notice: furniture and equipment\'s overall change (1981 to 2001) is a rise of 8 percentage points, but that single number hides the sharp fall in between — always mention the intermediate year when a category reversed direction.', bn: 'লক্ষ্য করুন: furniture and equipment-এর overall change (১৯৮১ থেকে ২০০১) ৮ percentage point বৃদ্ধি, কিন্তু এই একটা সংখ্যা মাঝের sharp fall-টা ঢেকে দেয় — একটা category যখন direction reverse করে তখন সবসময় intermediate year উল্লেখ করুন।' },
        ],
      },
    },

    // ---------------------------------------------------------------- 7. percentage points
    {
      id: 'percentage-points',
      kind: 'guided',
      title: { en: 'Percentage Points', bn: 'Percentage Point' },
      trainerMessage: {
        en: '"Increased by 8%" and "increased by 8 percentage points" are NOT the same number. Always say "percentage points" for a direct subtraction between two years.',
        bn: '"Increased by 8%" আর "increased by 8 percentage points" একই সংখ্যা না। দুই বছরের মধ্যে direct subtraction-এর জন্য সবসময় "percentage points" বলুন।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_8_T2_UK_SCHOOL_SPENDING, tasks: SS_PERCENTAGE_POINT_TASKS },
    },

    // ---------------------------------------------------------------- 8-9. writing practice
    {
      id: 'write-introduction',
      kind: 'guided',
      title: { en: 'Write the Introduction', bn: 'Introduction লিখুন' },
      trainerMessage: {
        en: 'Name all five categories (or say "five categories") and all three years. Do not list every number, and never imply the charts show actual money amounts.',
        bn: 'পাঁচটা category-র নাম বলুন (বা "five categories" বলুন) আর তিনটা বছর উল্লেখ করুন। প্রতিটা number তালিকা করবেন না, আর কখনো বোঝাবেন না chart actual money amount দেখাচ্ছে।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_8_T2_UK_SCHOOL_SPENDING, tasks: [SS_WRITING_TASKS[0]] },
    },
    {
      id: 'write-overview',
      kind: 'guided',
      title: { en: 'Write the Overview', bn: 'Overview লিখুন' },
      trainerMessage: {
        en: 'Cover the category that was largest throughout, the one that was smallest throughout, and the general pattern of change for the rest — in two or three sentences, in English.',
        bn: 'যেটা পুরো সময় সবচেয়ে বড় ছিল, যেটা পুরো সময় সবচেয়ে ছোট ছিল, আর বাকিদের general change pattern কভার করুন — দুই-তিন বাক্যে, English-এ।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_8_T2_UK_SCHOOL_SPENDING, tasks: [SS_WRITING_TASKS[1]] },
    },

    // ---------------------------------------------------------------- 10. body paragraph planning
    {
      id: 'body-paragraph-planning',
      kind: 'explain',
      title: { en: 'Plan the Body Paragraphs', bn: 'Body Paragraph প্ল্যান করুন' },
      trainerMessage: {
        en: 'A useful structure: Body Paragraph 1 covers the two salary categories (teachers\' salaries, other workers\' salaries); Body Paragraph 2 covers the three non-salary categories (resources, furniture and equipment, insurance). This is one effective strategy, not the only acceptable one.',
        bn: 'একটা কাজের structure: Body Paragraph 1-এ দুটো salary category (teachers\' salaries, other workers\' salaries); Body Paragraph 2-এ তিনটা non-salary category (resources, furniture and equipment, insurance)। এটা একটা কাজের strategy, একমাত্র গ্রহণযোগ্য উপায় না।',
      },
      material: {
        type: 'text',
        paragraphs: [
          'Body Paragraph 1 — Salaries: teachers\' salaries, other workers\' salaries. Compare the largest and continuously declining salary categories.',
          'Body Paragraph 2 — Non-salary spending: resources, furniture and equipment, insurance. Compare the fluctuations and the continuous increase.',
        ],
      },
    },
    {
      id: 'write-body1',
      kind: 'guided',
      title: { en: 'Body Paragraph 1 — Salaries', bn: 'Body Paragraph 1 — Salary' },
      trainerMessage: {
        en: 'Report all three years for both salary categories, and note that they moved in opposite overall directions.',
        bn: 'দুটো salary category-র জন্যই তিনটা বছর report করুন, আর লক্ষ্য করুন তারা overall opposite direction-এ গেছে।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_8_T2_UK_SCHOOL_SPENDING, tasks: [SS_WRITING_TASKS[2]] },
    },
    {
      id: 'write-body2',
      kind: 'guided',
      title: { en: 'Body Paragraph 2 — Non-Salary Spending', bn: 'Body Paragraph 2 — Non-Salary Spending' },
      trainerMessage: {
        en: 'Report all three years for resources, furniture and equipment, and insurance, and highlight the reversal in furniture and equipment.',
        bn: 'Resources, furniture and equipment, আর insurance-এর জন্য তিনটা বছর report করুন, আর furniture and equipment-এর reversal তুলে ধরুন।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_8_T2_UK_SCHOOL_SPENDING, tasks: [SS_WRITING_TASKS[3]] },
    },

    // ---------------------------------------------------------------- 11. model answer
    {
      id: 'model-answer',
      kind: 'review',
      title: { en: 'Mino Model Answer — Original Instructional Example', bn: 'Mino Model Answer — মূল Instructional উদাহরণ' },
      trainerMessage: {
        en: 'Compare this complete response with the three charts above. This is a Mino-authored teaching answer, not an official Cambridge response, and it does not guarantee any particular IELTS band — use it to see how continuous trends and reversals are described, never to copy word for word.',
        bn: 'উপরের তিনটা chart-এর সাথে এই সম্পূর্ণ response-টা মিলিয়ে দেখুন। এটা Mino-র তৈরি একটা teaching answer, কোনো official Cambridge response না, আর এটা কোনো নির্দিষ্ট IELTS band guarantee করে না — এটা দিয়ে দেখুন continuous trend আর reversal কীভাবে বর্ণনা করা হয়, হুবহু copy করার জন্য না।',
      },
      material: {
        type: 'text',
        paragraphs: [
          'The three pie charts illustrate how a particular school in the UK allocated its annual expenditure across five categories in 1981, 1991 and 2001.',
          'Overall, teachers\' salaries accounted for the largest proportion of spending in all three years, whereas insurance consistently represented the smallest share. Other workers\' salaries declined steadily, while furniture and equipment experienced a considerable fall followed by a sharp increase.',
          'In 1981, teachers\' salaries made up 40% of the school\'s budget, compared with 28% for other workers\' salaries. The proportion allocated to teachers rose to 50% in 1991 before falling slightly to 45% in 2001. By contrast, spending on other workers\' salaries decreased continuously, from 28% to 22% and then to 15%.',
          'Among the remaining categories, resources accounted for 15% of expenditure in 1981 and increased to 20% in 1991, before dropping to 9% in 2001. Furniture and equipment followed the opposite pattern, falling from 15% to just 5% in 1991, then rising markedly to 23% by 2001. Finally, insurance expenditure increased steadily, from 2% in the first year to 3% in 1991 and 8% in the final year.',
          { en: 'Word count: 182 words. Notice the grouping: Body Paragraph 1 covers the two salary categories, Body Paragraph 2 covers the three non-salary categories — and notice how the fall-then-rise reversal in furniture and equipment is described with both the intermediate low point (5% in 1991) and the final figure (23% in 2001), not just the overall change.', bn: 'Word count: ১৮২ শব্দ। Grouping লক্ষ্য করুন: Body Paragraph 1 দুটো salary category কভার করে, Body Paragraph 2 তিনটা non-salary category কভার করে — আর লক্ষ্য করুন furniture and equipment-এর fall-then-rise reversal কীভাবে intermediate low point (৫% ১৯৯১-এ) আর final figure (২৩% ২০০১-এ) দুটো দিয়েই বর্ণনা করা হয়েছে, শুধু overall change না।' },
        ],
      },
    },

    // ---------------------------------------------------------------- 12. guided practice (15 questions)
    {
      id: 'guided-practice',
      kind: 'guided',
      title: { en: 'Guided Practice — 15 Questions', bn: 'Guided Practice — ১৫টা প্রশ্ন' },
      trainerMessage: {
        en: 'Answer in Bangla or English — these cover identifying the largest/smallest categories, continuous trends, peaks and low points, percentage-point calculations, spotting incorrect statements and unsupported money claims, and choosing the best grouping.',
        bn: 'বাংলা বা English-এ উত্তর দিন — এগুলো largest/smallest category চিহ্নিত করা, continuous trend, peak আর low point, percentage-point হিসাব, incorrect statement আর unsupported money claim ধরা, আর ভালো grouping বেছে নেওয়া কভার করে।',
      },
      material: { type: 'chart-board', dataset: CAMBRIDGE_8_T2_UK_SCHOOL_SPENDING, tasks: SS_GUIDED_PRACTICE },
    },

    // ---------------------------------------------------------------- 13. readiness
    {
      id: 'readiness',
      kind: 'independent',
      title: { en: 'Your Turn — Write the Full Report', bn: 'আপনার পালা — সম্পূর্ণ Report লিখুন' },
      trainerMessage: {
        en: 'এবার আপনি নিজে সম্পূর্ণ Task 1 report লিখুন। আপনার উত্তর অন্তত 150 শব্দের হতে হবে। প্রথমে Introduction, তারপর Overview, তারপর দুটি Body Paragraph লিখুন — salary আর non-salary category আলাদা group করুন, continuous trend আর fluctuation স্পষ্টভাবে আলাদা করুন। কখনো বলবেন না chart actual money amount দেখাচ্ছে, আর কোনো কারণ বানাবেন না। সময় ধরে practice করতে চাইলে 20 মিনিট ব্যবহার করতে পারেন।',
        bn: 'এবার আপনি নিজে সম্পূর্ণ Task 1 report লিখুন। আপনার উত্তর অন্তত 150 শব্দের হতে হবে। প্রথমে Introduction, তারপর Overview, তারপর দুটি Body Paragraph লিখুন — salary আর non-salary category আলাদা group করুন, continuous trend আর fluctuation স্পষ্টভাবে আলাদা করুন। কখনো বলবেন না chart actual money amount দেখাচ্ছে, আর কোনো কারণ বানাবেন না। সময় ধরে practice করতে চাইলে 20 মিনিট ব্যবহার করতে পারেন।',
      },
    },
  ],
  finalPrompt: {
    // The original Cambridge task-prompt wording, as supplied in the spec.
    title: { en: 'Your Turn — Write the Complete Report', bn: 'আপনার পালা — সম্পূর্ণ Report লিখুন' },
    instructions: {
      en: 'The three pie charts below show the changes in annual spending by a particular UK school in 1981, 1991 and 2001. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.',
      bn: 'নিচের তিনটা pie chart দেখায় একটা UK school-এর annual spending-এ পরিবর্তন, ১৯৮১, ১৯৯১ আর ২০০১ সালে। তথ্যগুলো বেছে নিয়ে আর main feature report করে summarise করুন, আর যেখানে প্রয়োজন সেখানে comparison করুন। অন্তত ১৫০ শব্দ লিখুন।',
    },
    minWords: 150,
    chartId: 'cambridge-8-t2-uk-school-spending',
  },
};
