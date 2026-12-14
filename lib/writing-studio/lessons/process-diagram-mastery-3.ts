import type { Lesson } from '../types';
import {
  MINO_PD03_GLASS_RECYCLING_PROCESS,
  PD3_CHALLENGE_TASKS,
  PD3_WRITING_TASKS,
} from '../process-diagrams';

/**
 * Process Diagrams Mastery — Lesson 03 (capstone): "Process Diagrams
 * Mastery Challenge". No new teaching — combines Lesson 01's sequence-
 * connector/passive-voice skill and Lesson 02's cyclic-language skill on
 * an unseen glass-recycling process diagram.
 */
export const processDiagramMasteryLesson3: Lesson = {
  id: 'process-diagram-mastery-03-challenge',
  task: 'task1',
  moduleId: 'task1-visual-process-diagrams',
  title: 'Process Diagrams Mastery Challenge',
  objective: {
    en: 'Apply every Process Diagrams skill — identifying linear vs cyclic, sequence connectors, passive voice, and cyclic language — on an unseen diagram, and write a full overview.',
    bn: 'একটা নতুন diagram-এ Process Diagrams-এর সব skill apply করা — linear বনাম cyclic চিহ্নিত করা, sequence connector, passive voice, আর cyclic language — আর একটা পূর্ণ overview লেখা।',
  },
  estMinutes: 35,
  steps: [
    {
      id: 'welcome',
      kind: 'intro',
      title: { en: 'The Process Diagrams Challenge', bn: 'Process Diagrams Challenge' },
      trainerMessage: {
        en: 'This is a new, unseen process diagram — no new teaching this time. Use everything from the first two Process Diagrams lessons.',
        bn: 'এটা একটা নতুন, আগে না-দেখা process diagram — এবার নতুন কোনো শেখানো নেই। প্রথম দুটো Process Diagrams lesson থেকে সবকিছু ব্যবহার করুন।',
      },
    },
    {
      id: 'challenge-practice',
      kind: 'guided',
      title: { en: 'Apply What You Know', bn: 'যা জানেন তা Apply করুন' },
      trainerMessage: {
        en: 'Decide whether this process is linear or cyclic, then describe it using sequence connectors and passive voice.',
        bn: 'ঠিক করুন এই process-টা linear নাকি cyclic, তারপর sequence connector আর passive voice ব্যবহার করে এটা বর্ণনা করুন।',
      },
      material: { type: 'chart-board', dataset: MINO_PD03_GLASS_RECYCLING_PROCESS, tasks: PD3_CHALLENGE_TASKS },
    },
    {
      id: 'overview-writing',
      kind: 'independent',
      title: { en: 'Write the Overview', bn: 'Overview লিখুন' },
      trainerMessage: {
        en: 'Write an overview that correctly shows this process is cyclic, without listing every stage.',
        bn: 'এমন একটা overview লিখুন যা সঠিকভাবে দেখায় এই process cyclic, প্রতিটা stage তালিকা না করে।',
      },
      material: { type: 'chart-board', dataset: MINO_PD03_GLASS_RECYCLING_PROCESS, tasks: PD3_WRITING_TASKS },
    },
    {
      id: 'review',
      kind: 'review',
      title: { en: 'Review', bn: 'Review' },
      trainerMessage: {
        en: 'You have completed Process Diagrams Mastery: sequence connectors, passive voice, and recognising linear vs cyclic processes. All four Visual Training courses with a built lesson are now complete — next is Writing Task 2.',
        bn: 'আপনি Process Diagrams Mastery শেষ করেছেন: sequence connector, passive voice, আর linear বনাম cyclic process চেনা। Lesson-সহ চারটা Visual Training course-ই এখন সম্পূর্ণ — পরেরটা Writing Task 2।',
      },
    },
  ],
  finalPrompt: {
    title: { en: 'Your Turn — Write the Report', bn: 'আপনার পালা — Report লিখুন' },
    instructions: {
      en: 'The diagram below shows the glass bottle recycling process. Summarise the information by selecting and reporting the main stages, and make comparisons where relevant. Write at least 150 words.',
      bn: 'নিচের diagram-এ glass bottle recycling process দেখানো হয়েছে। তথ্যগুলো বেছে নিয়ে আর main stage report করে summarise করুন, আর যেখানে প্রয়োজন সেখানে comparison করুন। অন্তত ১৫০ শব্দ লিখুন।',
    },
    minWords: 150,
    chartId: 'mino-pd03-glass-recycling-process',
  },
};
