// Maps Mastery — Lesson 01: "Reading a Map".
//
// This is an ORIGINAL MINO-authored practice map, not a reproduction of any
// Cambridge/IELTS exam map. (A web cross-check of the commonly-cited
// "Garlsdon supermarket" IELTS map found real published sources disagreeing
// on several map details — the access road vs motorway, which site has rail
// access, and the exact distances — so it could not be taught here under a
// specific Cambridge-book claim without risking teaching a wrong detail as
// fact. This dataset is deliberately simple and self-consistent instead.)
//
// The skill taught — reading a static map, describing location with compass
// direction + preposition ("in the north of" vs "to the north of"), and
// comparing two proposed sites by their access routes — is the same skill a
// real IELTS map task tests.

import type { ChartBoardTask, ChartDataset } from './types';

export const MINO_M01_TOWN_MAP: ChartDataset = {
  id: 'mino-m01-hamley-town-map',
  kind: 'map',
  title: 'The town of Hamley — two proposed sites for a new sports centre',
  unit: '',
  categories: [],
  series: [],
  note: 'Original MINO practice map (not a reproduction of any Cambridge/IELTS exam map).',
  mapSites: [
    { id: 'S1', label: 'S1', x: 20, y: 25, description: 'In the north-west of Hamley, in the countryside, next to the main road to Oakford and close to the railway line.' },
    { id: 'S2', label: 'S2', x: 55, y: 68, description: 'In the town centre of Hamley, surrounded by the residential area, south of the railway line.' },
  ],
  mapFeatures: [
    { id: 'railway', kind: 'railway', label: 'Railway', points: [{ x: 5, y: 10 }, { x: 95, y: 60 }] },
    { id: 'main-road', kind: 'road', label: 'Main road to Oakford', points: [{ x: 5, y: 35 }, { x: 95, y: 15 }] },
    { id: 'river', kind: 'river', label: 'River Ham', points: [{ x: 10, y: 90 }, { x: 60, y: 55 }, { x: 95, y: 40 }] },
    { id: 'town-centre', kind: 'area', label: 'Town centre', rect: { x: 40, y: 55, width: 30, height: 25 } },
    { id: 'residential', kind: 'area', label: 'Residential area', rect: { x: 40, y: 80, width: 50, height: 15 } },
  ],
};

// ---------------------------------------------------------------- Step: understand the map (concept)
export const MM_UNDERSTAND_TASKS: ChartBoardTask[] = [
  {
    id: 'mm-understand-two-sites', order: 1,
    prompt: 'How many possible sites are shown for the new sports centre, and what are they called?',
    modelAnswer: 'Two — Site S1 and Site S2.',
    acceptableAlternatives: ['Two sites, S1 and S2.', 'দুইটা — S1 আর S2।'],
    belongsIn: 'introduction',
  },
  {
    id: 'mm-understand-what-map-shows', order: 2,
    prompt: 'What does this map show?',
    modelAnswer: 'The town of Hamley, with two proposed sites for a new sports centre.',
    acceptableAlternatives: ['Hamley town and two possible locations for a new sports centre.', 'Hamley শহর, আর নতুন sports centre-এর জন্য দুটো সম্ভাব্য জায়গা।'],
    belongsIn: 'introduction',
  },
];

// ---------------------------------------------------------------- Step: compass + preposition accuracy
export const MM_LOCATION_TASKS: ChartBoardTask[] = [
  {
    id: 'mm-location-s1', order: 1,
    prompt: 'Describe where Site S1 is, using a compass direction and the correct preposition.',
    modelAnswer: 'Site S1 is to the north-west of Hamley, in the countryside.',
    acceptableAlternatives: ['S1 is located to the north-west of the town, outside Hamley in the countryside.', 'S1 হামলির উত্তর-পশ্চিমে, গ্রামাঞ্চলে অবস্থিত।'],
    evaluationCriteria: ['Uses a compass direction (north-west)', 'Uses "to the north-west of" (outside the town) rather than "in the north-west of" (which would mean inside it)'],
    belongsIn: 'body',
  },
  {
    id: 'mm-location-s2', order: 2,
    prompt: 'Describe where Site S2 is, using a compass direction and the correct preposition.',
    modelAnswer: 'Site S2 is in the town centre of Hamley, in the south of the town.',
    acceptableAlternatives: ['S2 is located in the south of Hamley, in the town centre.', 'S2 হামলির দক্ষিণে, town centre-এ অবস্থিত।'],
    evaluationCriteria: ['Uses a compass direction (south)', 'Uses "in the south of" (inside the town) correctly, since S2 is inside Hamley'],
    belongsIn: 'body',
  },
  {
    id: 'mm-location-preposition-check', order: 3,
    prompt: 'Explain the difference in meaning between "in the north of the town" and "to the north of the town".',
    modelAnswer: '"In the north of the town" means inside the town, in its northern part. "To the north of the town" means outside the town, to the north of its border.',
    acceptableAlternatives: ['"In the north of" = inside the town\'s own northern area. "To the north of" = outside the town, further north.', '"in the north of" মানে শহরের ভেতরে, উত্তর অংশে। "to the north of" মানে শহরের বাইরে, উত্তরে।'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Step: access routes
export const MM_ACCESS_TASKS: ChartBoardTask[] = [
  {
    id: 'mm-access-s1', order: 1,
    prompt: 'What access does Site S1 have?',
    modelAnswer: 'Site S1 is next to the main road to Oakford and close to the railway line.',
    acceptableAlternatives: ['S1 has direct access to the main road and is near the railway.', 'S1-এর পাশে main road আছে, আর railway-র কাছাকাছি।'],
    belongsIn: 'body',
  },
  {
    id: 'mm-access-s2', order: 2,
    prompt: 'What access does Site S2 have?',
    modelAnswer: 'Site S2 is in the town centre, surrounded by the residential area, just south of the railway line.',
    acceptableAlternatives: ['S2 is within the residential area in the town centre, south of the railway.', 'S2 residential area-র মধ্যে town centre-এ, railway-র দক্ষিণে।'],
    belongsIn: 'body',
  },
  {
    id: 'mm-access-compare', order: 3,
    prompt: 'Which site would be easier for most Hamley residents to reach on foot, and why?',
    modelAnswer: 'Site S2, because it is in the town centre, inside the residential area where most people live — Site S1 is outside the town and would need transport.',
    acceptableAlternatives: ['S2, since it sits inside the residential area; S1 is in the countryside and needs a car or train.', 'S2, কারণ এটা residential area-র ভেতরে; S1 শহরের বাইরে, যেতে গাড়ি/ট্রেন লাগবে।'],
    evaluationCriteria: ['Correctly identifies S2 (inside the residential area) as more walkable', 'Gives a reason based on the map, not an invented fact'],
    belongsIn: 'body',
  },
];

export const MM_WRITING_TASKS: ChartBoardTask[] = [
  {
    id: 'mm-writing-overview', order: 1,
    prompt: 'Write one overview sentence comparing the two sites, without giving every detail.',
    modelAnswer: 'Overall, Site S1 lies outside Hamley with road and rail access, while Site S2 is within the town centre, closer to most residents.',
    requiredLanguage: 'en',
    acceptableAlternatives: [
      'In general, S1 is located in the countryside near the main road and railway, whereas S2 is in the town centre surrounded by housing.',
    ],
    evaluationCriteria: ['Is a genuine overview sentence (compares both sites in one sentence, not a list of every feature)', 'Uses "while"/"whereas" or an equivalent contrast word'],
    belongsIn: 'overview',
  },
];
