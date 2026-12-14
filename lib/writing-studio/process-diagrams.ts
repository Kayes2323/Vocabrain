// Process Diagrams Mastery — Lesson 01: "Reading a Process Diagram".
//
// This is an ORIGINAL MINO-authored practice process, not a reproduction of
// any Cambridge/IELTS exam diagram (same no-false-Cambridge-attribution
// policy as maps.ts and mixed-charts.ts).
//
// The skill a process-diagram Task 1 task tests: describing a sequence of
// stages using sequence connectors (first, next, after that, finally) and,
// because most process-diagram stages have no specific human agent doing
// them, passive voice ("the water is filtered") rather than active voice
// ("someone filters the water").

import type { ChartBoardTask, ChartDataset } from './types';

export const MINO_PD01_BOTTLED_WATER_PROCESS: ChartDataset = {
  id: 'mino-pd01-bottled-water-process',
  kind: 'process',
  title: 'The process of producing bottled drinking water',
  unit: '',
  categories: [],
  series: [],
  processStages: [
    { id: 'pd01-s1', order: 1, label: 'Extraction', description: 'Water is extracted from an underground spring.' },
    { id: 'pd01-s2', order: 2, label: 'Filtration', description: 'The water is filtered to remove impurities.' },
    { id: 'pd01-s3', order: 3, label: 'Disinfection', description: 'It is then disinfected using UV light.' },
    { id: 'pd01-s4', order: 4, label: 'Storage', description: 'The water is pumped into a storage tank.' },
    { id: 'pd01-s5', order: 5, label: 'Bottling', description: 'Bottles are filled and sealed automatically.' },
    { id: 'pd01-s6', order: 6, label: 'Packaging', description: 'The sealed bottles are labelled and packaged for distribution.' },
  ],
  note: 'Original MINO practice process diagram (not a reproduction of any Cambridge/IELTS exam diagram). A one-off linear process — it ends at Packaging, it does not loop back to Extraction.',
};

// ---------------------------------------------------------------- Step: understand the stages
export const PD_UNDERSTAND_TASKS: ChartBoardTask[] = [
  {
    id: 'pd-understand-stage-count', order: 1,
    prompt: 'How many stages does this process have?',
    modelAnswer: 'Six stages.',
    acceptableAlternatives: ['Six.', '6.', 'ছয়টা ধাপ।'],
    belongsIn: 'introduction',
  },
  {
    id: 'pd-understand-first-last', order: 2,
    prompt: 'What is the first stage, and what is the last stage?',
    modelAnswer: 'The process begins with Extraction and ends with Packaging.',
    acceptableAlternatives: ['First: Extraction. Last: Packaging.', 'শুরু হয় Extraction দিয়ে, শেষ হয় Packaging দিয়ে।'],
    belongsIn: 'introduction',
  },
];

// ---------------------------------------------------------------- Step: sequence connectors
export const PD_SEQUENCE_TASKS: ChartBoardTask[] = [
  {
    id: 'pd-sequence-first-three', order: 1,
    prompt: 'Describe the first three stages in order, using sequence connectors.',
    modelAnswer: 'First, water is extracted from an underground spring. Next, it is filtered to remove impurities. After that, it is disinfected using UV light.',
    acceptableAlternatives: ['First, the water is extracted. Then it is filtered. After that it is disinfected.'],
    belongsIn: 'body',
    requiredLanguage: 'en',
    evaluationCriteria: ['Uses at least two distinct sequence connectors (first, next, after that, then, finally).'],
  },
];

// ---------------------------------------------------------------- Step: passive voice
export const PD_PASSIVE_TASKS: ChartBoardTask[] = [
  {
    id: 'pd-passive-why', order: 1,
    prompt: 'Why is passive voice ("the water is filtered") usually better than active voice ("someone filters the water") for a process diagram?',
    modelAnswer: 'A process diagram usually does not name who performs each stage, so passive voice keeps the focus on the process itself rather than an unnamed, unimportant agent.',
    acceptableAlternatives: ['Because the diagram does not say who does each step, so passive voice avoids inventing an agent.', 'কারণ diagram-এ বলা নেই কে প্রতিটা ধাপ করে, তাই passive voice ব্যবহার করলে একটা অজানা agent বানাতে হয় না।'],
    belongsIn: 'body',
  },
  {
    id: 'pd-passive-rewrite', order: 2,
    prompt: 'Rewrite this in passive voice: "Workers seal the bottles automatically."',
    modelAnswer: 'The bottles are sealed automatically.',
    acceptableAlternatives: ['Bottles are sealed automatically.'],
    belongsIn: 'body',
    requiredLanguage: 'en',
    evaluationCriteria: ['Correctly converts the active sentence into passive voice, keeping the same meaning.'],
  },
];

// ---------------------------------------------------------------- Step: overview
export const PD_WRITING_TASKS: ChartBoardTask[] = [
  {
    id: 'pd-writing-overview', order: 1,
    prompt: 'Write an overview sentence (1-2 sentences) that summarises the whole process.',
    modelAnswer: 'Overall, the process shows how water is taken from a natural source, treated and disinfected, and then bottled and packaged for sale, in six clearly defined stages.',
    acceptableAlternatives: ['Overall, the diagram shows six stages that turn spring water into packaged bottled water, from extraction to final packaging.'],
    belongsIn: 'overview',
    requiredLanguage: 'en',
    evaluationCriteria: ['States the overall shape of the process without listing every individual stage in full detail.'],
  },
];
