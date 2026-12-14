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

// =================================================================
// Maps Mastery — Lesson 02: "Describing Change Between Two Maps".
// An original MINO-authored before/after village map (same policy as
// Lesson 01's dataset: an invented, self-consistent practice map, not a
// reproduction of a specific Cambridge test). Teaches the two things a
// single-map lesson cannot: passive voice for change ("was built",
// "has been replaced by") and matching the verb tense to whether the map
// gives specific years (simple past) or not (present perfect).
// =================================================================

export const MINO_M02_ELMBRIDGE_BEFORE_AFTER: ChartDataset = {
  id: 'mino-m02-elmbridge-before-after',
  kind: 'map',
  title: 'The village of Elmbridge in 2005 and in 2020',
  unit: '',
  categories: [],
  series: [],
  note: 'Original MINO practice map (not a reproduction of any Cambridge/IELTS exam map).',
  mapBeforeLabel: '2005',
  mapSites: [
    { id: 'farm', label: 'Farm', x: 30, y: 60, description: 'A farm occupied the land south of the village in 2005.' },
    { id: 'field', label: 'Field', x: 65, y: 65, description: 'An open field lay east of the farm in 2005.' },
  ],
  mapFeatures: [
    { id: 'road-2005', kind: 'road', label: 'Village road', points: [{ x: 10, y: 30 }, { x: 90, y: 30 }] },
    { id: 'village-2005', kind: 'area', label: 'Village', rect: { x: 10, y: 10, width: 80, height: 18 } },
  ],
  mapAfter: {
    label: '2020',
    sites: [
      { id: 'supermarket', label: 'Supermarket', x: 30, y: 60, description: 'A supermarket was built on the site of the old farm by 2020.' },
      { id: 'estate', label: 'Housing estate', x: 65, y: 65, description: 'A housing estate replaced the open field by 2020.' },
    ],
    features: [
      { id: 'road-2020', kind: 'road', label: 'Village road', points: [{ x: 10, y: 30 }, { x: 90, y: 30 }] },
      { id: 'bypass-2020', kind: 'road', label: 'Bypass', points: [{ x: 10, y: 85 }, { x: 90, y: 55 }] },
      { id: 'village-2020', kind: 'area', label: 'Village', rect: { x: 10, y: 10, width: 80, height: 18 } },
    ],
  },
};

// ---------------------------------------------------------------- Step: understand the two maps (concept)
export const MM2_UNDERSTAND_TASKS: ChartBoardTask[] = [
  {
    id: 'mm2-understand-years', order: 1,
    prompt: 'What two years does this pair of maps compare?',
    modelAnswer: '2005 and 2020.',
    acceptableAlternatives: ['The maps show 2005 and 2020.', '২০০৫ আর ২০২০।'],
    belongsIn: 'introduction',
  },
  {
    id: 'mm2-understand-task-type', order: 2,
    prompt: 'Since this task gives two specific years rather than saying "in the future", which verb tense is required for the changes — present perfect, or simple past?',
    modelAnswer: 'Simple past, because the map gives two specific completed years (2005 and 2020), not an unspecified "up to now" period.',
    acceptableAlternatives: ['Simple past — two named years means the change is finished and dated, so present perfect is not needed.', 'Simple past, কারণ দুটো নির্দিষ্ট বছর দেওয়া আছে।'],
    belongsIn: 'introduction',
  },
];

// ---------------------------------------------------------------- Step: identify the changes
export const MM2_CHANGE_TASKS: ChartBoardTask[] = [
  {
    id: 'mm2-change-farm', order: 1,
    prompt: 'What happened to the farm between 2005 and 2020?',
    modelAnswer: 'The farm was replaced by a supermarket.',
    acceptableAlternatives: ['A supermarket was built where the farm used to be.', 'খামারের জায়গায় একটা supermarket তৈরি হয়েছে।'],
    belongsIn: 'body',
  },
  {
    id: 'mm2-change-field', order: 2,
    prompt: 'What happened to the field between 2005 and 2020?',
    modelAnswer: 'The field was replaced by a housing estate.',
    acceptableAlternatives: ['A housing estate was built on the field.', 'মাঠের জায়গায় একটা housing estate হয়েছে।'],
    belongsIn: 'body',
  },
  {
    id: 'mm2-change-bypass', order: 3,
    prompt: 'What new feature appears south of the village in 2020 that was not there in 2005?',
    modelAnswer: 'A bypass road was built to the south of the village.',
    acceptableAlternatives: ['A new bypass road appeared south of the village.', 'গ্রামের দক্ষিণে একটা নতুন bypass road হয়েছে।'],
    belongsIn: 'body',
  },
  {
    id: 'mm2-change-unchanged', order: 4,
    prompt: 'Name one feature that stayed exactly the same between 2005 and 2020.',
    modelAnswer: 'The village road running through the centre of the village stayed the same.',
    acceptableAlternatives: ['The village itself, and the village road through it, remained unchanged.', 'গ্রামের মাঝের road একই রয়ে গেছে।'],
    evaluationCriteria: ['Names a feature that is genuinely unchanged on both maps (the village road or the village area), not an invented one'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Step: passive voice for change
export const MM2_PASSIVE_TASKS: ChartBoardTask[] = [
  {
    id: 'mm2-passive-rewrite', order: 1,
    prompt: 'Rewrite this sentence in the passive voice, the usual IELTS map style: "Someone built a supermarket on the old farm site."',
    modelAnswer: 'A supermarket was built on the old farm site.',
    requiredLanguage: 'en',
    acceptableAlternatives: ['A supermarket was constructed on the site of the old farm.'],
    evaluationCriteria: ['Uses the passive voice ("was built"), not the active voice', 'Keeps the simple past tense'],
    belongsIn: 'body',
  },
];

export const MM2_WRITING_TASKS: ChartBoardTask[] = [
  {
    id: 'mm2-writing-overview', order: 1,
    prompt: 'Write one overview sentence summarising the overall pattern of change from 2005 to 2020, without listing every individual change.',
    modelAnswer: 'Overall, Elmbridge changed from a farming village into a more residential and connected one, with new housing and a bypass road replacing the farm, field and open land.',
    requiredLanguage: 'en',
    acceptableAlternatives: [
      'In general, the village became more built-up and better connected by road, as the farm and field gave way to housing and a supermarket, and a new bypass was added.',
    ],
    evaluationCriteria: ['Is a genuine overview sentence (names the overall pattern of change, not a list of every individual change)', 'Uses the past tense throughout'],
    belongsIn: 'overview',
  },
];

// =================================================================
// Maps Mastery — Lesson 03: "A Proposed Future Plan".
// An original MINO-authored now/planned park-redevelopment map. Reuses the
// same before/after rendering as Lesson 02 (components/writing-studio/
// WSChart.tsx's WSMap), but now the "after" panel is a PROPOSAL, not a
// completed historical fact — so it teaches the future passive ("will be
// built", "is to be replaced by"), never the simple past Lesson 02 taught.
// =================================================================

export const MINO_M03_RIVERSIDE_PARK_PLAN: ChartDataset = {
  id: 'mino-m03-riverside-park-plan',
  kind: 'map',
  title: 'Riverside Park: now, and a council proposal for the future',
  unit: '',
  categories: [],
  series: [],
  note: 'Original MINO practice map (not a reproduction of any Cambridge/IELTS exam map).',
  mapBeforeLabel: 'Now',
  mapSites: [
    { id: 'car-park', label: 'Car park', x: 30, y: 60, description: 'A car park currently occupies the south-west corner of the park.' },
    { id: 'open-grass', label: 'Open grass', x: 65, y: 65, description: 'An area of open grass currently lies in the south-east corner of the park, with no facilities on it.' },
  ],
  mapFeatures: [
    { id: 'path-now', kind: 'road', label: 'Path', points: [{ x: 10, y: 30 }, { x: 90, y: 30 }] },
    { id: 'river-now', kind: 'river', label: 'River', points: [{ x: 5, y: 10 }, { x: 95, y: 10 }] },
  ],
  mapAfter: {
    label: 'Proposed',
    sites: [
      { id: 'garden', label: 'Garden', x: 30, y: 60, description: 'Under the proposal, the car park will be replaced by a garden.' },
      { id: 'playground', label: 'Playground and café', x: 65, y: 65, description: 'Under the proposal, a playground and a café will be built on the current open-grass area.' },
    ],
    features: [
      { id: 'path-proposed', kind: 'road', label: 'Path', points: [{ x: 10, y: 30 }, { x: 90, y: 30 }] },
      { id: 'river-proposed', kind: 'river', label: 'River', points: [{ x: 5, y: 10 }, { x: 95, y: 10 }] },
      { id: 'extended-path-proposed', kind: 'road', label: 'New path', points: [{ x: 50, y: 30 }, { x: 65, y: 65 }] },
    ],
  },
};

// ---------------------------------------------------------------- Step: understand the proposal (concept)
export const MM3_UNDERSTAND_TASKS: ChartBoardTask[] = [
  {
    id: 'mm3-understand-is-it-done', order: 1,
    prompt: 'Has the "Proposed" map already happened, or is it a plan for the future?',
    modelAnswer: 'It is a plan for the future — it has not happened yet.',
    acceptableAlternatives: ['It is only a proposal; none of it has been built yet.', 'এটা ভবিষ্যতের একটা পরিকল্পনা, এখনো হয়নি।'],
    belongsIn: 'introduction',
  },
  {
    id: 'mm3-understand-tense', order: 2,
    prompt: 'Since the second map is a plan, not a finished fact, which tense is required for its changes — simple past, or future (will/is to be)?',
    modelAnswer: 'The future tense (will be / is to be), because nothing in the proposal has happened yet.',
    acceptableAlternatives: ['Future tense, using "will be" or "is to be" — simple past would wrongly claim it already happened.', 'Future tense, কারণ এটা এখনো ঘটেনি।'],
    belongsIn: 'introduction',
  },
];

// ---------------------------------------------------------------- Step: identify the proposed changes
export const MM3_PLAN_TASKS: ChartBoardTask[] = [
  {
    id: 'mm3-plan-carpark', order: 1,
    prompt: 'What will happen to the car park, according to the proposal?',
    modelAnswer: 'The car park will be replaced by a garden.',
    acceptableAlternatives: ['A garden will be built where the car park currently is.', 'Car park-এর জায়গায় একটা garden হবে।'],
    belongsIn: 'body',
  },
  {
    id: 'mm3-plan-grass', order: 2,
    prompt: 'What will happen to the open grass area, according to the proposal?',
    modelAnswer: 'A playground and a café will be built on the open grass area.',
    acceptableAlternatives: ['The open grass will have a playground and café added to it.', 'খোলা মাঠের জায়গায় একটা playground আর café হবে।'],
    belongsIn: 'body',
  },
  {
    id: 'mm3-plan-unchanged', order: 3,
    prompt: 'Name one feature of the park that will stay the same under the proposal.',
    modelAnswer: 'The river and the path running along it will stay the same.',
    acceptableAlternatives: ['The existing path and the river remain unchanged in the proposal.', 'River আর path একই থাকবে।'],
    evaluationCriteria: ['Names a feature genuinely identical in both panels (the river or the original path), not an invented one'],
    belongsIn: 'body',
  },
];

// ---------------------------------------------------------------- Step: future-tense accuracy
export const MM3_FUTURE_TENSE_TASKS: ChartBoardTask[] = [
  {
    id: 'mm3-future-rewrite', order: 1,
    prompt: 'This sentence wrongly describes the proposal as already finished: "The car park was replaced by a garden." Rewrite it correctly for a plan that has not happened yet.',
    modelAnswer: 'The car park will be replaced by a garden.',
    requiredLanguage: 'en',
    acceptableAlternatives: ['The car park is to be replaced by a garden.'],
    evaluationCriteria: ['Uses a future form ("will be" or "is to be"), never the simple past', 'Keeps the passive voice'],
    belongsIn: 'body',
  },
];

export const MM3_WRITING_TASKS: ChartBoardTask[] = [
  {
    id: 'mm3-writing-overview', order: 1,
    prompt: 'Write one overview sentence summarising the overall purpose of the proposed changes, without listing every individual change.',
    modelAnswer: 'Overall, the proposal would make the park more family-friendly, replacing car parking and unused open grass with a garden, a playground and a café.',
    requiredLanguage: 'en',
    acceptableAlternatives: [
      'In general, the plan turns car parking and empty grass into leisure facilities for families, while keeping the river and the main path as they are.',
    ],
    evaluationCriteria: ['Is a genuine overview sentence (names the overall purpose/direction of the plan, not a list of every change)', 'Does not claim the changes have already happened'],
    belongsIn: 'overview',
  },
];

// =================================================================
// Maps Mastery — Lesson 04 (capstone): "Maps Mastery Challenge".
// An original MINO-authored, unseen map combining every skill from
// Lessons 01-03 in one task: compass direction + preposition accuracy
// (Lesson 01), identifying what stays the same vs what changes (Lesson 02),
// and the future passive for an unrealised proposal (Lesson 03) — since
// this capstone's "after" panel is itself a proposal, the required tense
// is future, not simple past, testing that the learner has NOT
// overgeneralised Lesson 02's simple-past rule to every before/after map.
// =================================================================

export const MINO_M04_ELMSWORTH_CAPSTONE: ChartDataset = {
  id: 'mino-m04-elmsworth-capstone',
  kind: 'map',
  title: 'Elmsworth town centre: now, and a proposed redevelopment',
  unit: '',
  categories: [],
  series: [],
  note: 'Original MINO practice map (not a reproduction of any Cambridge/IELTS exam map).',
  mapBeforeLabel: 'Now',
  mapSites: [
    { id: 'bus-station', label: 'Bus station', x: 22, y: 70, description: 'The bus station is to the south-west of the town centre.' },
    { id: 'warehouse', label: 'Disused warehouse', x: 75, y: 20, description: 'A disused warehouse stands to the north-east of the town centre.' },
  ],
  mapFeatures: [
    { id: 'main-street-now', kind: 'road', label: 'Main Street', points: [{ x: 10, y: 45 }, { x: 90, y: 45 }] },
    { id: 'town-centre-now', kind: 'area', label: 'Town centre', rect: { x: 35, y: 38, width: 30, height: 14 } },
  ],
  mapAfter: {
    label: 'Proposed',
    sites: [
      { id: 'shopping-mall', label: 'Shopping mall', x: 22, y: 70, description: 'Under the proposal, the bus station will be replaced by a shopping mall.' },
      { id: 'library-park', label: 'Library and park', x: 75, y: 20, description: 'Under the proposal, a library and a park will be built on the site of the disused warehouse.' },
    ],
    features: [
      { id: 'main-street-proposed', kind: 'road', label: 'Main Street', points: [{ x: 10, y: 45 }, { x: 90, y: 45 }] },
      { id: 'town-centre-proposed', kind: 'area', label: 'Town centre', rect: { x: 35, y: 38, width: 30, height: 14 } },
      { id: 'new-bus-stop-proposed', kind: 'road', label: 'New bus stop', points: [{ x: 35, y: 45 }, { x: 35, y: 55 }] },
    ],
  },
};

// ---------------------------------------------------------------- Step: combined location + change check
export const MM4_CHALLENGE_TASKS: ChartBoardTask[] = [
  {
    id: 'mm4-challenge-location', order: 1,
    prompt: 'Describe the current location of the disused warehouse, using a compass direction and the correct preposition.',
    modelAnswer: 'The disused warehouse is to the north-east of the town centre.',
    acceptableAlternatives: ['The warehouse is located to the north-east of the town centre.', 'Warehouse-টা town centre-র উত্তর-পূর্বে অবস্থিত।'],
    evaluationCriteria: ['Uses a compass direction (north-east)', 'Uses "to the north-east of" correctly'],
    belongsIn: 'body',
  },
  {
    id: 'mm4-challenge-tense', order: 2,
    prompt: 'Is this redevelopment a completed fact or a proposal — and which tense does that require?',
    modelAnswer: 'It is a proposal, not a completed fact, so every change sentence needs the future passive ("will be built"/"is to be replaced by"), not the simple past.',
    acceptableAlternatives: ['It is still only proposed, so the future tense is required, never the simple past.', 'এটা শুধু proposal, তাই future tense লাগবে, simple past না।'],
    evaluationCriteria: ['Correctly identifies this as a proposal, not a completed change', 'Names the future passive as the required tense'],
    belongsIn: 'introduction',
  },
  {
    id: 'mm4-challenge-change-1', order: 3,
    prompt: 'What will happen to the bus station, according to the proposal?',
    modelAnswer: 'The bus station will be replaced by a shopping mall.',
    acceptableAlternatives: ['A shopping mall will be built where the bus station currently is.', 'Bus station-এর জায়গায় একটা shopping mall হবে।'],
    belongsIn: 'body',
  },
  {
    id: 'mm4-challenge-change-2', order: 4,
    prompt: 'What will happen to the disused warehouse, according to the proposal?',
    modelAnswer: 'A library and a park will be built on the site of the disused warehouse.',
    acceptableAlternatives: ['The warehouse will be replaced by a library and a park.', 'Warehouse-এর জায়গায় একটা library আর park হবে।'],
    belongsIn: 'body',
  },
  {
    id: 'mm4-challenge-unchanged', order: 5,
    prompt: 'Name one feature that will stay the same under the proposal.',
    modelAnswer: 'Main Street and the town centre itself will stay the same.',
    acceptableAlternatives: ['Main Street remains unchanged in the proposal.', 'Main Street একই থাকবে।'],
    evaluationCriteria: ['Names a feature genuinely identical in both panels (Main Street or the town centre), not an invented one'],
    belongsIn: 'body',
  },
];

export const MM4_WRITING_TASKS: ChartBoardTask[] = [
  {
    id: 'mm4-writing-overview', order: 1,
    prompt: 'Write one overview sentence that combines both skills: the overall location pattern of the two sites, and the overall purpose of the proposed changes.',
    modelAnswer: 'Overall, the proposal would bring new shopping and leisure facilities to the edges of the town centre, replacing the bus station in the south-west and the disused warehouse in the north-east.',
    requiredLanguage: 'en',
    acceptableAlternatives: [
      'In general, the plan adds shopping and leisure facilities at the south-west and north-east edges of the town, where the bus station and warehouse currently stand.',
    ],
    evaluationCriteria: ['Mentions at least one compass direction (south-west and/or north-east)', 'Names the overall purpose of the plan, not a list of every change', 'Does not claim the changes have already happened'],
    belongsIn: 'overview',
  },
];
