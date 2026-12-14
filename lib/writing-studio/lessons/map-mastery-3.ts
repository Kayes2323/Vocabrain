import type { Lesson } from '../types';
import {
  MINO_M03_RIVERSIDE_PARK_PLAN,
  MM3_FUTURE_TENSE_TASKS,
  MM3_PLAN_TASKS,
  MM3_UNDERSTAND_TASKS,
  MM3_WRITING_TASKS,
} from '../maps';

/**
 * Maps Mastery — Lesson 03: "A Proposed Future Plan". Third lesson of the
 * Maps course. Reuses Lesson 02's before/after rendering (WSChart.tsx's
 * WSMap, mapAfter panel), but the "after" panel here is a PROPOSAL, not a
 * completed fact, so the required tense is the future passive ("will be
 * built", "is to be replaced by") rather than Lesson 02's simple past —
 * the single most common tense error on a real "proposed plan" map task.
 * Original MINO-drawn map (see lib/writing-studio/maps.ts for why this is
 * not attributed to a specific Cambridge test).
 */
export const mapMasteryLesson3: Lesson = {
  id: 'map-mastery-03-proposed-plan',
  task: 'task1',
  moduleId: 'task1-visual-maps',
  title: 'A Proposed Future Plan',
  objective: {
    en: 'Read a proposed-plan map task: recognise that the second map has not happened yet, use the future passive ("will be built", "is to be replaced by") rather than the simple past, identify what will change and what will stay the same, and write an overview sentence naming the plan\'s overall purpose.',
    bn: 'একটা proposed-plan map task পড়া: চিনতে পারা যে দ্বিতীয় map এখনো ঘটেনি, simple past না, future passive ব্যবহার করা ("will be built", "is to be replaced by"), কী change হবে আর কী একই থাকবে চিহ্নিত করা, আর plan-এর overall purpose বলে একটা overview sentence লেখা।',
  },
  estMinutes: 35,
  steps: [
    {
      id: 'welcome',
      kind: 'intro',
      title: { en: 'Welcome Back to Maps', bn: 'Map-এ আবার স্বাগতম' },
      trainerMessage: {
        en: 'This map task looks exactly like Lesson 02\'s before/after task, with one crucial difference: the second map is only a proposal. Using the wrong tense here is the single most common mistake in this task type.',
        bn: 'এই map task দেখতে ঠিক Lesson 02-এর before/after task-এর মতো, কিন্তু একটা গুরুত্বপূর্ণ পার্থক্য আছে: দ্বিতীয় map শুধু একটা proposal। এখানে ভুল tense ব্যবহার করা এই task type-এর সবচেয়ে common ভুল।',
      },
    },
    {
      id: 'understand-plan',
      kind: 'guided',
      title: { en: 'Understand the Proposal', bn: 'Proposal বোঝা' },
      trainerMessage: {
        en: 'Before describing any change, confirm whether the second map shows something that already happened or something only planned.',
        bn: 'কোনো change বর্ণনা করার আগে, নিশ্চিত হোন দ্বিতীয় map এমন কিছু দেখাচ্ছে যা ইতিমধ্যে ঘটেছে, না শুধু planned।',
      },
      material: { type: 'chart-board', dataset: MINO_M03_RIVERSIDE_PARK_PLAN, tasks: MM3_UNDERSTAND_TASKS },
    },
    {
      id: 'identify-plan-changes',
      kind: 'guided',
      title: { en: 'Identify the Proposed Changes', bn: 'Proposed Change চিহ্নিত করুন' },
      trainerMessage: {
        en: 'Compare "Now" with "Proposed" feature by feature — and again, name at least one feature that the plan leaves unchanged.',
        bn: '"Now" আর "Proposed" feature-ভেদে compare করুন — আর আবার, অন্তত একটা feature-এর নাম বলুন যা plan অপরিবর্তিত রাখে।',
      },
      material: { type: 'chart-board', dataset: MINO_M03_RIVERSIDE_PARK_PLAN, tasks: MM3_PLAN_TASKS },
    },
    {
      id: 'future-tense',
      kind: 'explain',
      title: { en: 'The Future Passive', bn: 'Future Passive' },
      trainerMessage: {
        en: 'A proposal has not happened, so describing it in the simple past makes a false claim.',
        bn: 'একটা proposal এখনো ঘটেনি, তাই এটা simple past-এ বর্ণনা করলে একটা ভুল দাবি করা হয়।',
      },
      material: {
        type: 'text',
        paragraphs: [
          'Wrong (claims it already happened): "The car park was replaced by a garden."',
          'Correct — future passive: "The car park will be replaced by a garden." / "A garden is to be built where the car park currently is."',
          { en: 'Rule of thumb: if the map or prompt uses the word "proposed", "planned" or "will", every change sentence needs a future form — never the simple past Lesson 02 taught for a completed before/after.', bn: 'সহজ নিয়ম: যদি map বা prompt-এ "proposed", "planned" বা "will" শব্দ থাকে, প্রতিটা change sentence-এ একটা future form লাগবে — Lesson 02-এ শেখা simple past কখনো না, কারণ এটা একটা সম্পন্ন before/after না।' },
        ],
      },
    },
    {
      id: 'future-tense-practice',
      kind: 'guided',
      title: { en: 'Fix the Tense', bn: 'Tense ঠিক করুন' },
      trainerMessage: {
        en: 'Now correct a sentence that wrongly uses the simple past for a proposal.',
        bn: 'এখন একটা sentence ঠিক করুন যেটা ভুলভাবে একটা proposal-এর জন্য simple past ব্যবহার করেছে।',
      },
      material: { type: 'chart-board', dataset: MINO_M03_RIVERSIDE_PARK_PLAN, tasks: MM3_FUTURE_TENSE_TASKS },
    },
    {
      id: 'overview-writing',
      kind: 'independent',
      title: { en: 'Write the Overview', bn: 'Overview লিখুন' },
      trainerMessage: {
        en: 'An overview sentence for a proposal names its overall purpose (e.g. "make the park more family-friendly") — and never claims the plan has already happened.',
        bn: 'একটা proposal-এর overview sentence এর overall purpose-এর নাম বলে (যেমন "make the park more family-friendly") — আর কখনো দাবি করে না যে plan-টা ইতিমধ্যে ঘটে গেছে।',
      },
      material: { type: 'chart-board', dataset: MINO_M03_RIVERSIDE_PARK_PLAN, tasks: MM3_WRITING_TASKS },
    },
    {
      id: 'review',
      kind: 'review',
      title: { en: 'Review', bn: 'Review' },
      trainerMessage: {
        en: 'You can now tell a completed before/after map (Lesson 02, simple past) apart from a proposed-plan map (this lesson, future passive), and write an accurate overview for either. The Maps course capstone combines everything you have learned so far into one full, independent report.',
        bn: 'এখন আপনি একটা completed before/after map (Lesson 02, simple past) আর একটা proposed-plan map (এই lesson, future passive) আলাদা করতে পারেন, আর দুটোর জন্যই একটা নির্ভুল overview লিখতে পারেন। Maps course-এর capstone আপনার শেখা সবকিছু একটা সম্পূর্ণ, independent report-এ একসাথে করবে।',
      },
    },
  ],
  finalPrompt: {
    title: { en: 'Your Turn — Write the Report', bn: 'আপনার পালা — Report লিখুন' },
    instructions: {
      en: 'The maps below show Riverside Park now, and a council proposal for its future. Summarise the information by selecting and reporting the main proposed changes, and make comparisons where relevant. Write at least 150 words.',
      bn: 'নিচের map-এ Riverside Park বর্তমানে আর এর ভবিষ্যতের জন্য একটা council proposal দেখানো হয়েছে। তথ্যগুলো বেছে নিয়ে আর main proposed change report করে summarise করুন, আর যেখানে প্রয়োজন সেখানে comparison করুন। অন্তত ১৫০ শব্দ লিখুন।',
    },
    minWords: 150,
    chartId: 'mino-m03-riverside-park-plan',
  },
};
