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

// ================================================================
// Process Diagrams Mastery — Lesson 02: "A Cyclic Process".
//
// Same no-false-Cambridge-attribution policy as Lesson 01. New skill: a
// CYCLIC process (unlike Lesson 01's one-off linear process) loops back to
// its first stage, so the overview must say the cycle repeats/continues —
// never "finally" or "the process ends", which belong only to a linear
// process.
// ================================================================

export const MINO_PD02_PAPER_RECYCLING_PROCESS: ChartDataset = {
  id: 'mino-pd02-paper-recycling-process',
  kind: 'process',
  title: 'The paper recycling process',
  unit: '',
  categories: [],
  series: [],
  processCyclic: true,
  processStages: [
    { id: 'pd02-s1', order: 1, label: 'Collection', description: 'Used paper is collected from households and offices.' },
    { id: 'pd02-s2', order: 2, label: 'Sorting', description: 'The paper is sorted and sent to a recycling plant.' },
    { id: 'pd02-s3', order: 3, label: 'Pulping', description: 'It is shredded and mixed with water to form pulp.' },
    { id: 'pd02-s4', order: 4, label: 'Cleaning', description: 'The pulp is cleaned and de-inked.' },
    { id: 'pd02-s5', order: 5, label: 'Papermaking', description: 'New paper sheets are produced from the pulp.' },
    { id: 'pd02-s6', order: 6, label: 'Re-use', description: 'The new paper is used again, and eventually collected as waste paper once more.' },
  ],
  note: 'Original MINO practice process diagram (not a reproduction of any Cambridge/IELTS exam diagram). A cyclic process — Re-use loops back into Collection, so it never "ends".',
};

// ---------------------------------------------------------------- Step: understand the cycle
export const PD2_UNDERSTAND_TASKS: ChartBoardTask[] = [
  {
    id: 'pd2-understand-stage-count', order: 1,
    prompt: 'How many stages does this process have?',
    modelAnswer: 'Six stages.',
    acceptableAlternatives: ['Six.', '6.', 'ছয়টা ধাপ।'],
    belongsIn: 'introduction',
  },
  {
    id: 'pd2-understand-cyclic', order: 2,
    prompt: 'Does this process end at the last stage, or does it go back to the start? How do you know?',
    modelAnswer: 'It goes back to the start — the Re-use stage leads back into Collection, so the process is a continuous cycle, not a one-off sequence.',
    acceptableAlternatives: ['It loops back to the beginning — Re-use connects back to Collection.', 'এটা শুরুতে ফিরে যায় — Re-use stage আবার Collection-এ যুক্ত হয়।'],
    belongsIn: 'introduction',
    evaluationCriteria: ['Correctly identifies the diagram as cyclic rather than linear.'],
  },
];

// ---------------------------------------------------------------- Step: cyclic language
export const PD2_CYCLIC_TASKS: ChartBoardTask[] = [
  {
    id: 'pd2-cyclic-why-no-finally', order: 1,
    prompt: 'Why would it be WRONG to write "Finally, the process ends with re-use" for this diagram?',
    modelAnswer: '"Finally" and "ends" are for a linear process that stops — this process is cyclic, so re-use leads straight back into collection and the cycle continues indefinitely.',
    acceptableAlternatives: ['Because the process does not end — it goes back to the first stage and repeats.', 'কারণ process শেষ হয় না — এটা আবার প্রথম stage-এ ফিরে যায় আর repeat করে।'],
    belongsIn: 'body',
    evaluationCriteria: ['Correctly explains that "finally"/"ends" misrepresents a cyclic process.'],
  },
  {
    id: 'pd2-cyclic-describe-loop', order: 2,
    prompt: 'Describe the final stage and what happens after it, using cyclic language.',
    modelAnswer: 'Finally, the new paper is used again, after which it is collected once more as waste paper and the whole cycle repeats.',
    acceptableAlternatives: ['The paper is used again and then collected once more, and the cycle starts over.'],
    belongsIn: 'body',
    requiredLanguage: 'en',
    evaluationCriteria: ['Uses cyclic language ("the cycle repeats", "the process begins again") rather than ending language.'],
  },
];

// ---------------------------------------------------------------- Step: passive voice (reapplied, not retaught)
export const PD2_PASSIVE_TASKS: ChartBoardTask[] = [
  {
    id: 'pd2-passive-rewrite', order: 1,
    prompt: 'Rewrite this in passive voice: "Workers sort the paper at the recycling plant."',
    modelAnswer: 'The paper is sorted at the recycling plant.',
    acceptableAlternatives: ['Paper is sorted at the recycling plant.'],
    belongsIn: 'body',
    requiredLanguage: 'en',
    evaluationCriteria: ['Correctly converts the active sentence into passive voice, keeping the same meaning.'],
  },
];

// ---------------------------------------------------------------- Step: overview
export const PD2_WRITING_TASKS: ChartBoardTask[] = [
  {
    id: 'pd2-writing-overview', order: 1,
    prompt: 'Write an overview sentence (1-2 sentences) that summarises the whole process, making clear that it is cyclic.',
    modelAnswer: 'Overall, this is a continuous, six-stage cycle in which used paper is collected, processed into new paper, and eventually re-used and collected again, rather than a process with a final stage.',
    acceptableAlternatives: ['Overall, the diagram shows a six-stage cycle of collecting, processing and reusing paper, which repeats rather than ending.'],
    belongsIn: 'overview',
    requiredLanguage: 'en',
    evaluationCriteria: ['States the overall shape of the process without listing every individual stage.', 'Makes clear the process is cyclic, not linear.'],
  },
];

// ================================================================
// Process Diagrams Mastery — Lesson 03 (capstone): "Process Diagrams
// Mastery Challenge". No new teaching — combines Lesson 01's sequence-
// connector/passive-voice skill and Lesson 02's cyclic-language skill on
// an unseen process diagram.
// ================================================================

export const MINO_PD03_GLASS_RECYCLING_PROCESS: ChartDataset = {
  id: 'mino-pd03-glass-recycling-process',
  kind: 'process',
  title: 'The glass bottle recycling process',
  unit: '',
  categories: [],
  series: [],
  processCyclic: true,
  processStages: [
    { id: 'pd03-s1', order: 1, label: 'Collection', description: 'Used glass bottles are collected from recycling bins.' },
    { id: 'pd03-s2', order: 2, label: 'Sorting', description: 'The glass is sorted by colour and transported to a processing plant.' },
    { id: 'pd03-s3', order: 3, label: 'Crushing', description: 'It is crushed into small pieces known as cullet.' },
    { id: 'pd03-s4', order: 4, label: 'Melting', description: 'The cullet is melted in a furnace at high temperature.' },
    { id: 'pd03-s5', order: 5, label: 'Moulding', description: 'The molten glass is moulded into new bottles.' },
    { id: 'pd03-s6', order: 6, label: 'Re-use', description: 'The new bottles are used again, and eventually collected for recycling once more.' },
  ],
  note: 'Original MINO practice process diagram (not a reproduction of any Cambridge/IELTS exam diagram). A cyclic process, like Lesson 02 — Re-use loops back into Collection.',
};

export const PD3_CHALLENGE_TASKS: ChartBoardTask[] = [
  {
    id: 'pd3-challenge-cyclic-or-linear', order: 1,
    prompt: 'Is this process linear or cyclic? How do you know?',
    modelAnswer: 'It is cyclic — the Re-use stage leads back into Collection, so the glass is recycled repeatedly rather than the process ending.',
    acceptableAlternatives: ['Cyclic, because Re-use connects back to Collection.'],
    belongsIn: 'introduction',
    evaluationCriteria: ['Correctly identifies the diagram as cyclic.'],
  },
  {
    id: 'pd3-challenge-sequence-with-passive', order: 2,
    prompt: 'Describe the middle three stages (Sorting, Crushing, Melting) in order, using sequence connectors AND passive voice.',
    modelAnswer: 'Next, the glass is sorted by colour and transported to a processing plant. After that, it is crushed into small pieces called cullet. It is then melted in a furnace at high temperature.',
    acceptableAlternatives: ['First it is sorted by colour, then it is crushed into cullet, and after that it is melted at high temperature.'],
    belongsIn: 'body',
    requiredLanguage: 'en',
    evaluationCriteria: ['Uses at least two sequence connectors.', 'Uses passive voice throughout.'],
  },
  {
    id: 'pd3-challenge-no-finally', order: 3,
    prompt: 'Describe the final stage, making sure NOT to use ending language like "finally, the process ends".',
    modelAnswer: 'The new bottles are used again before eventually being collected for recycling once more, continuing the cycle indefinitely.',
    acceptableAlternatives: ['The bottles are reused and then collected again, so the cycle continues.'],
    belongsIn: 'body',
    requiredLanguage: 'en',
    evaluationCriteria: ['Avoids ending language and correctly conveys that the cycle continues.'],
  },
];

export const PD3_WRITING_TASKS: ChartBoardTask[] = [
  {
    id: 'pd3-writing-overview', order: 1,
    prompt: 'Write an overview sentence (1-2 sentences) that summarises the whole process, making clear that it is cyclic.',
    modelAnswer: 'Overall, this is a continuous, six-stage cycle in which used glass bottles are collected, processed into new bottles, and eventually re-used and collected again, rather than a process that ends.',
    acceptableAlternatives: ['Overall, the diagram shows a six-stage recycling cycle for glass bottles that repeats rather than ending.'],
    belongsIn: 'overview',
    requiredLanguage: 'en',
    evaluationCriteria: ['States the overall shape of the process without listing every individual stage.', 'Makes clear the process is cyclic, not linear.'],
  },
];
