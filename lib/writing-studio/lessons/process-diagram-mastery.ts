import type { Lesson } from '../types';
import {
  MINO_PD01_BOTTLED_WATER_PROCESS,
  PD_PASSIVE_TASKS,
  PD_SEQUENCE_TASKS,
  PD_UNDERSTAND_TASKS,
  PD_WRITING_TASKS,
} from '../process-diagrams';

/**
 * Process Diagrams Mastery — Lesson 01: "Reading a Process Diagram". First
 * lesson of the Process Diagrams course (previously an honest "coming soon"
 * placeholder — TASK1_VISUALS['process-diagrams'] had no courseLessonId/
 * dataset/lesson file at all). Uses an original MINO-drawn linear process
 * (see lib/writing-studio/process-diagrams.ts for the same no-false-
 * Cambridge-attribution policy as the Maps and Mixed Charts courses).
 * Reuses the same shared Mino AI chart-answer evaluator and the same
 * ChartAnalysisBoard/chart-board infrastructure as every other Writing
 * Studio chart-type course; no new evaluation engine, no lesson-specific
 * component — only a new 'process' ChartDataset kind rendered by WSChart.
 */
export const processDiagramMasteryLesson: Lesson = {
  id: 'process-diagram-mastery-01-reading-a-process-diagram',
  task: 'task1',
  moduleId: 'task1-visual-process-diagrams',
  title: 'Reading a Process Diagram',
  objective: {
    en: 'Read a Task 1 process diagram: identify the stages and their order, describe the sequence using connectors (first, next, after that, finally), use passive voice for stages with no named agent, and write an accurate overview of the whole process.',
    bn: 'একটা Task 1 process diagram পড়া: stage আর তাদের order চিহ্নিত করা, sequence connector (first, next, after that, finally) দিয়ে sequence বর্ণনা করা, named agent না থাকা stage-এ passive voice ব্যবহার করা, আর পুরো process-এর একটা নির্ভুল overview লেখা।',
  },
  estMinutes: 40,
  steps: [
    {
      id: 'welcome',
      kind: 'intro',
      title: { en: 'Welcome to Process Diagrams', bn: 'Process Diagrams-এ স্বাগতম' },
      trainerMessage: {
        en: 'A process diagram shows a sequence of stages, usually with no named person doing each step. The two key language skills are sequence connectors and passive voice.',
        bn: 'একটা process diagram stage-এর একটা sequence দেখায়, সাধারণত প্রতিটা step কে করছে তার নাম না থেকে। মূল দুটো language skill হলো sequence connector আর passive voice।',
      },
    },
    {
      id: 'understand-stages',
      kind: 'guided',
      title: { en: 'Understand the Stages', bn: 'Stage বোঝা' },
      trainerMessage: {
        en: 'Look at the diagram above. Before describing anything, be sure how many stages there are and which is first and last.',
        bn: 'উপরের diagram-টা দেখুন। কিছু বর্ণনা করার আগে, নিশ্চিত হোন কয়টা stage আছে আর কোনটা প্রথম আর শেষ।',
      },
      material: { type: 'chart-board', dataset: MINO_PD01_BOTTLED_WATER_PROCESS, tasks: PD_UNDERSTAND_TASKS },
    },
    {
      id: 'sequence-practice',
      kind: 'guided',
      title: { en: 'Sequence Connectors', bn: 'Sequence Connector' },
      trainerMessage: {
        en: 'Describe the stages in order, using words like first, next, after that and finally to show the sequence clearly.',
        bn: 'First, next, after that, finally-র মতো শব্দ ব্যবহার করে stage-গুলো ক্রমানুসারে বর্ণনা করুন যাতে sequence স্পষ্ট হয়।',
      },
      material: { type: 'chart-board', dataset: MINO_PD01_BOTTLED_WATER_PROCESS, tasks: PD_SEQUENCE_TASKS },
    },
    {
      id: 'passive-voice',
      kind: 'explain',
      title: { en: 'Passive Voice for Process Diagrams', bn: 'Process Diagram-এর জন্য Passive Voice' },
      trainerMessage: {
        en: 'The single most common process-diagram mistake: inventing an agent ("workers do X") that the diagram never actually names.',
        bn: 'Process-diagram-এর সবচেয়ে common ভুল: এমন একটা agent ("workers do X") বানানো যা diagram-এ আসলে কখনো নাম বলা নেই।',
      },
      material: {
        type: 'text',
        paragraphs: [
          'Active: "Someone fills the bottles." Passive: "The bottles are filled." Only the passive version matches what the diagram actually shows.',
          { en: 'Use "is/are + past participle" for each stage: is filtered, is disinfected, are sealed, are packaged.', bn: 'প্রতিটা stage-এর জন্য "is/are + past participle" ব্যবহার করুন: is filtered, is disinfected, are sealed, are packaged।' },
        ],
      },
    },
    {
      id: 'passive-practice',
      kind: 'guided',
      title: { en: 'Practise Passive Voice', bn: 'Passive Voice Practice করুন' },
      trainerMessage: {
        en: 'Now practise explaining and producing passive voice for this process.',
        bn: 'এখন এই process-এর জন্য passive voice ব্যাখ্যা করা আর তৈরি করা practice করুন।',
      },
      material: { type: 'chart-board', dataset: MINO_PD01_BOTTLED_WATER_PROCESS, tasks: PD_PASSIVE_TASKS },
    },
    {
      id: 'overview-writing',
      kind: 'independent',
      title: { en: 'Write the Overview', bn: 'Overview লিখুন' },
      trainerMessage: {
        en: 'An overview sentence summarises the shape of the whole process — it never lists every individual stage in full detail.',
        bn: 'একটা overview sentence পুরো process-এর shape summarise করে — এটা কখনো প্রতিটা stage পুরোপুরি detail সহ তালিকা করে না।',
      },
      material: { type: 'chart-board', dataset: MINO_PD01_BOTTLED_WATER_PROCESS, tasks: PD_WRITING_TASKS },
    },
    {
      id: 'review',
      kind: 'review',
      title: { en: 'Review', bn: 'Review' },
      trainerMessage: {
        en: 'You can now read a process diagram, use sequence connectors, use passive voice correctly, and write a genuine overview. The next Process Diagrams lesson builds on this with a cyclic (repeating) process.',
        bn: 'এখন আপনি একটা process diagram পড়তে পারেন, sequence connector ব্যবহার করতে পারেন, সঠিকভাবে passive voice ব্যবহার করতে পারেন, আর একটা real overview লিখতে পারেন। পরের Process Diagrams lesson একটা cyclic (repeating) process নিয়ে এর উপর ভিত্তি করে তৈরি হবে।',
      },
    },
  ],
  finalPrompt: {
    title: { en: 'Your Turn — Write the Report', bn: 'আপনার পালা — Report লিখুন' },
    instructions: {
      en: 'The diagram below shows the process of producing bottled drinking water. Summarise the information by selecting and reporting the main stages, and make comparisons where relevant. Write at least 150 words.',
      bn: 'নিচের diagram-এ bottled drinking water তৈরির process দেখানো হয়েছে। তথ্যগুলো বেছে নিয়ে আর main stage report করে summarise করুন, আর যেখানে প্রয়োজন সেখানে comparison করুন। অন্তত ১৫০ শব্দ লিখুন।',
    },
    minWords: 150,
    chartId: 'mino-pd01-bottled-water-process',
  },
};
