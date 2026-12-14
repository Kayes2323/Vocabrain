import type { Lesson } from '../types';
import {
  MINO_PD02_PAPER_RECYCLING_PROCESS,
  PD2_CYCLIC_TASKS,
  PD2_PASSIVE_TASKS,
  PD2_UNDERSTAND_TASKS,
  PD2_WRITING_TASKS,
} from '../process-diagrams';

/**
 * Process Diagrams Mastery — Lesson 02: "A Cyclic Process". Second lesson
 * of the Process Diagrams course. New skill beyond Lesson 01: a CYCLIC
 * process loops back to its first stage, so the overview must say the
 * cycle repeats/continues — never "finally"/"the process ends", which
 * misrepresent it as linear. Lesson 01's passive-voice skill is reapplied,
 * not retaught from scratch.
 */
export const processDiagramMasteryLesson2: Lesson = {
  id: 'process-diagram-mastery-02-a-cyclic-process',
  task: 'task1',
  moduleId: 'task1-visual-process-diagrams',
  title: 'A Cyclic Process',
  objective: {
    en: 'Read a cyclic Task 1 process diagram: recognise that it loops back to its first stage, use cyclic language instead of ending language, apply passive voice, and write an overview that makes the cyclic nature clear.',
    bn: 'একটা cyclic Task 1 process diagram পড়া: এটা যে প্রথম stage-এ ফিরে যায় তা চিহ্নিত করা, ending language-এর বদলে cyclic language ব্যবহার করা, passive voice apply করা, আর এমন একটা overview লেখা যেটা cyclic nature স্পষ্ট করে।',
  },
  estMinutes: 40,
  steps: [
    {
      id: 'welcome',
      kind: 'intro',
      title: { en: 'A New Kind of Process', bn: 'এক নতুন ধরনের Process' },
      trainerMessage: {
        en: 'This process diagram is different from Lesson 1\'s — it loops back to the start instead of ending. That changes the language you need.',
        bn: 'এই process diagram Lesson 1-এর থেকে আলাদা — এটা শেষ হওয়ার বদলে আবার শুরুতে ফিরে যায়। এটা আপনার প্রয়োজনীয় language বদলে দেয়।',
      },
    },
    {
      id: 'understand-cycle',
      kind: 'guided',
      title: { en: 'Understand the Cycle', bn: 'Cycle বোঝা' },
      trainerMessage: {
        en: 'Look at the diagram above. Before describing anything, be sure whether this process ends or loops back to the start.',
        bn: 'উপরের diagram-টা দেখুন। কিছু বর্ণনা করার আগে, নিশ্চিত হোন এই process শেষ হয় নাকি আবার শুরুতে ফিরে যায়।',
      },
      material: { type: 'chart-board', dataset: MINO_PD02_PAPER_RECYCLING_PROCESS, tasks: PD2_UNDERSTAND_TASKS },
    },
    {
      id: 'cyclic-language',
      kind: 'explain',
      title: { en: 'Cyclic Language', bn: 'Cyclic Language' },
      trainerMessage: {
        en: 'The single most common cyclic-process mistake: writing "finally, the process ends" for a diagram that actually loops back to the start.',
        bn: 'Cyclic-process-এর সবচেয়ে common ভুল: এমন একটা diagram-এর জন্য "finally, the process ends" লেখা যেটা আসলে আবার শুরুতে ফিরে যায়।',
      },
      material: {
        type: 'text',
        paragraphs: [
          'For a linear process (Lesson 1): "Finally, the bottles are packaged for distribution." — this process really does end.',
          { en: 'For a cyclic process (this lesson): "...after which the cycle repeats" or "...and the process begins again" — never "finally, it ends".', bn: 'একটা cyclic process-এর জন্য (এই lesson): "...after which the cycle repeats" বা "...and the process begins again" — কখনো "finally, it ends" না।' },
        ],
      },
    },
    {
      id: 'cyclic-practice',
      kind: 'guided',
      title: { en: 'Describe the Cycle', bn: 'Cycle বর্ণনা করুন' },
      trainerMessage: {
        en: 'Now practise explaining why this is cyclic and describing the loop back to the start.',
        bn: 'এখন কেন এটা cyclic আর শুরুতে ফিরে যাওয়া loop বর্ণনা করা practice করুন।',
      },
      material: { type: 'chart-board', dataset: MINO_PD02_PAPER_RECYCLING_PROCESS, tasks: PD2_CYCLIC_TASKS },
    },
    {
      id: 'passive-practice',
      kind: 'guided',
      title: { en: 'Passive Voice, Again', bn: 'আবার Passive Voice' },
      trainerMessage: {
        en: 'The passive-voice rule from Lesson 1 still applies here — practise it again on this new process.',
        bn: 'Lesson 1-এর passive-voice rule এখানেও প্রযোজ্য — এই নতুন process-এ আবার practice করুন।',
      },
      material: { type: 'chart-board', dataset: MINO_PD02_PAPER_RECYCLING_PROCESS, tasks: PD2_PASSIVE_TASKS },
    },
    {
      id: 'overview-writing',
      kind: 'independent',
      title: { en: 'Write the Overview', bn: 'Overview লিখুন' },
      trainerMessage: {
        en: 'Write an overview that makes clear this is a repeating cycle, not a process with a final stage.',
        bn: 'এমন একটা overview লিখুন যা স্পষ্ট করে এটা একটা repeating cycle, শেষ stage-সহ কোনো process না।',
      },
      material: { type: 'chart-board', dataset: MINO_PD02_PAPER_RECYCLING_PROCESS, tasks: PD2_WRITING_TASKS },
    },
    {
      id: 'review',
      kind: 'review',
      title: { en: 'Review', bn: 'Review' },
      trainerMessage: {
        en: 'You can now recognise a cyclic process, use cyclic language instead of ending language, and apply passive voice. The final Process Diagrams lesson combines everything on an unseen diagram.',
        bn: 'এখন আপনি একটা cyclic process চিনতে পারেন, ending language-এর বদলে cyclic language ব্যবহার করতে পারেন, আর passive voice apply করতে পারেন। শেষ Process Diagrams lesson একটা নতুন diagram-এ সবকিছু combine করে।',
      },
    },
  ],
  finalPrompt: {
    title: { en: 'Your Turn — Write the Report', bn: 'আপনার পালা — Report লিখুন' },
    instructions: {
      en: 'The diagram below shows the paper recycling process. Summarise the information by selecting and reporting the main stages, and make comparisons where relevant. Write at least 150 words.',
      bn: 'নিচের diagram-এ paper recycling process দেখানো হয়েছে। তথ্যগুলো বেছে নিয়ে আর main stage report করে summarise করুন, আর যেখানে প্রয়োজন সেখানে comparison করুন। অন্তত ১৫০ শব্দ লিখুন।',
    },
    minWords: 150,
    chartId: 'mino-pd02-paper-recycling-process',
  },
};
