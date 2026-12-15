/**
 * The one shared error taxonomy for Listening, Reading, Writing, Speaking and vocabulary. Every evaluator emits codes from this
 * list and nothing else, so a mistake made in one place can be recognised, counted and revised in another. Add a code here
 * (with its Bangla wording) before using it; do not invent near-duplicates per skill.
 *
 * Learners never see the code itself, only `bn` (a short name) and `explainBn` (what it means and what to do), in plain Bangla
 * addressed as "আপনি", with IELTS terms left in English.
 */
export type SkillId = 'listening' | 'reading' | 'writing' | 'speaking' | 'vocabulary';

export interface ErrorCodeDef {
  code: string;
  skill: SkillId;
  /** IELTS criterion this error weighs on (Writing and Speaking). */
  criterion?: 'TA' | 'TR' | 'CC' | 'LR' | 'GRA' | 'FC' | 'PRON';
  /** Short Bangla name shown to the learner. */
  bn: string;
  /** One or two Bangla sentences: what the error is and how to avoid it. */
  explainBn: string;
}

export const ERROR_CODES: readonly ErrorCodeDef[] = [
  // ---- Listening
  { code: 'L-DISTRACTOR', skill: 'listening', bn: 'ভুল উত্তরে টানা', explainBn: 'আপনি এমন একটা তথ্য ধরেছেন যা বলা হয়েছিল, কিন্তু প্রশ্নের উত্তর নয়। প্রশ্ন কী জানতে চাইছে আগে দেখুন, তারপর শুনুন।' },
  { code: 'L-MISSED-CORRECTION', skill: 'listening', bn: 'বক্তার সংশোধন মিস', explainBn: 'বক্তা আগের কথা বদলে নতুন তথ্য দিয়েছেন। "actually", "sorry", "I mean" শুনলে শেষ তথ্যটাই ধরুন।' },
  { code: 'L-PARAPHRASE', skill: 'listening', bn: 'অন্য শব্দে বলা কথা ধরতে না পারা', explainBn: 'প্রশ্নে একটা শব্দ থাকলেও অডিওতে একই অর্থ অন্য শব্দে বলা হয়। প্রশ্নের শব্দের সমার্থক শব্দ খুঁজুন।' },
  { code: 'L-SPELLING', skill: 'listening', bn: 'বানান ভুল', explainBn: 'উত্তর ঠিক শুনেছেন, কিন্তু বানান ভুল। IELTS-এ বানান ভুল হলে নম্বর কাটে।' },
  { code: 'L-WORD-LIMIT', skill: 'listening', bn: 'শব্দসীমা ছাড়িয়ে যাওয়া', explainBn: 'প্রশ্নে যত শব্দ বলা আছে তার বেশি লিখেছেন। নির্দেশনার শব্দসীমা আগে পড়ুন।' },
  { code: 'L-NUMBER-FORMAT', skill: 'listening', bn: 'সংখ্যা বা তারিখ ভুল লেখা', explainBn: 'সংখ্যা, তারিখ বা ফোন নম্বর শুনে ঠিকভাবে লিখুন। ১৩ আর ৩০ এর উচ্চারণ আলাদা করে শুনুন।' },
  // ---- Reading
  { code: 'R-NOT-GIVEN', skill: 'reading', bn: 'Not Given বনাম False', explainBn: 'অনুচ্ছেদে তথ্যটা একেবারেই না থাকলে Not Given। উল্টো কথা থাকলে False। নিজের জানা থেকে উত্তর দেবেন না।' },
  { code: 'R-EVIDENCE-LOCATION', skill: 'reading', bn: 'প্রমাণের জায়গা না পাওয়া', explainBn: 'উত্তরটা অনুচ্ছেদের কোন বাক্যে আছে তা আগে খুঁজুন, তারপর উত্তর দিন।' },
  { code: 'R-PARAPHRASE', skill: 'reading', bn: 'অন্য শব্দে লেখা অংশ না ধরা', explainBn: 'প্রশ্নের শব্দ অনুচ্ছেদে হুবহু থাকে না। সমার্থক শব্দ আর বাক্যের গঠন বদলে যাওয়া অংশ খুঁজুন।' },
  { code: 'R-HEADING-SCOPE', skill: 'reading', bn: 'শিরোনাম খুব সংকীর্ণ বা খুব বিস্তৃত', explainBn: 'শিরোনাম অনুচ্ছেদের মূল ভাবের সাথে মিলতে হবে, শুধু একটা উদাহরণের সাথে নয়।' },
  { code: 'R-WORD-LIMIT', skill: 'reading', bn: 'শব্দসীমা ছাড়িয়ে যাওয়া', explainBn: 'অনুচ্ছেদ থেকে হুবহু শব্দ নিন, আর নির্দেশনার শব্দসীমার মধ্যে থাকুন।' },
  { code: 'R-SPELLING', skill: 'reading', bn: 'বানান ভুল', explainBn: 'অনুচ্ছেদ থেকে শব্দ কপি করার সময় বানান মিলিয়ে নিন।' },
  // ---- Writing
  { code: 'W-TA-OVERVIEW', skill: 'writing', criterion: 'TA', bn: 'Overview নেই বা অস্পষ্ট', explainBn: 'Task 1-এ মূল প্রবণতা বা বড় পার্থক্য এক-দুই বাক্যে আলাদা করে লিখুন, সংখ্যা ছাড়া।' },
  { code: 'W-TA-DATA-ACCURACY', skill: 'writing', criterion: 'TA', bn: 'চার্টের তথ্য ভুল', explainBn: 'যে সংখ্যা বা তুলনা লিখেছেন তা চার্টের সাথে মিলিয়ে নিন। ঠিক সংখ্যা ভুল তুলনার সাথে লিখলেও ভুল হয়।' },
  { code: 'W-TA-KEY-FEATURES', skill: 'writing', criterion: 'TA', bn: 'মূল বৈশিষ্ট্য বাছাই', explainBn: 'সব সংখ্যা না লিখে সবচেয়ে গুরুত্বপূর্ণ বৈশিষ্ট্যগুলো বেছে তুলনা করুন।' },
  { code: 'W-TR-POSITION', skill: 'writing', criterion: 'TR', bn: 'আপনার অবস্থান স্পষ্ট নয়', explainBn: 'প্রশ্ন যা জানতে চায় তার উত্তরে আপনার অবস্থান ভূমিকায় পরিষ্কার লিখুন এবং শেষ পর্যন্ত একই রাখুন।' },
  { code: 'W-TR-OFF-TOPIC', skill: 'writing', criterion: 'TR', bn: 'প্রশ্নের বাইরে লেখা', explainBn: 'প্রশ্নে বিষয় আর আসলে কী জানতে চাওয়া হয়েছে আলাদা করে চিনুন, তারপর শুধু তার উত্তর দিন।' },
  { code: 'W-TR-IDEA-DEVELOPMENT', skill: 'writing', criterion: 'TR', bn: 'ধারণা বিকাশ কম', explainBn: 'একটা ধারণা বলে তার কারণ ও একটা নির্দিষ্ট উদাহরণ দিন, তারপর পরের ধারণায় যান।' },
  { code: 'W-TR-UNSUPPORTED', skill: 'writing', criterion: 'TR', bn: 'প্রমাণহীন বা বানানো দাবি', explainBn: 'যা চার্টে বা আপনার যুক্তিতে নেই, তা সত্যি হিসেবে লিখবেন না। কারণ জানা না থাকলে অনুমান বলে স্পষ্ট করুন।' },
  { code: 'W-CC-PROGRESSION', skill: 'writing', criterion: 'CC', bn: 'ধারণার ক্রম', explainBn: 'প্রতিটি অনুচ্ছেদে একটা মূল ভাব রাখুন, আর বাক্যগুলো একটার পর একটা যুক্তির ধারায় সাজান।' },
  { code: 'W-CC-LINKER', skill: 'writing', criterion: 'CC', bn: 'সংযোগকারী শব্দের ব্যবহার', explainBn: 'সংযোগকারী শব্দ তখনই দিন যখন দুই ধারণার সম্পর্ক সত্যিই সেটা। বেশি বা ভুল জায়গায় দিলে পড়া কঠিন হয়।' },
  { code: 'W-CC-REFERENCE', skill: 'writing', criterion: 'CC', bn: 'শব্দ পুনরাবৃত্তি বা অস্পষ্ট নির্দেশ', explainBn: 'একই শব্দ বারবার না লিখে "this", "they" বা সমার্থক শব্দ ব্যবহার করুন, তবে কাকে বোঝাচ্ছেন তা পরিষ্কার রাখুন।' },
  { code: 'W-LEX-COLLOCATION', skill: 'writing', criterion: 'LR', bn: 'শব্দের স্বাভাবিক জোড়া (collocation)', explainBn: 'ইংরেজিতে কিছু শব্দ একসাথে স্বাভাবিক শোনায়। যেমন "make a decision", "do a decision" নয়।' },
  { code: 'W-LEX-PRECISION', skill: 'writing', criterion: 'LR', bn: 'শব্দ নির্ভুল নয়', explainBn: 'অর্থ ঠিক মেলে এমন শব্দ বাছুন। কঠিন শব্দের বদলে সঠিক শব্দ বেশি নম্বর দেয়।' },
  { code: 'W-LEX-SPELLING', skill: 'writing', criterion: 'LR', bn: 'বানান বা শব্দ গঠন', explainBn: 'বানান ও শব্দের রূপ (noun, verb, adjective) মিলিয়ে নিন।' },
  { code: 'W-LEX-REPEAT', skill: 'writing', criterion: 'LR', bn: 'একই শব্দ বারবার', explainBn: 'একই শব্দ বারবার এলে অন্য সঠিক শব্দ বা বাক্যের গঠন ব্যবহার করুন।' },
  { code: 'W-GRA-SVA', skill: 'writing', criterion: 'GRA', bn: 'Subject-verb agreement', explainBn: 'কর্তা এক বা বহু বচন অনুযায়ী ক্রিয়ার রূপ মেলান। যেমন "the number of people has".' },
  { code: 'W-GRA-TENSE', skill: 'writing', criterion: 'GRA', bn: 'Tense', explainBn: 'চার্টের সময় অনুযায়ী tense বাছুন। অতীতের তথ্যে past tense, ভবিষ্যৎ অনুমানে future রূপ।' },
  { code: 'W-GRA-ARTICLE', skill: 'writing', criterion: 'GRA', bn: 'Article (a, an, the)', explainBn: 'নির্দিষ্ট কিছুর আগে "the", প্রথমবার বা সাধারণ বোঝালে "a/an", বহুবচন সাধারণ হলে article নয়।' },
  { code: 'W-GRA-PUNCT', skill: 'writing', criterion: 'GRA', bn: 'যতিচিহ্ন ও বাক্য গঠন', explainBn: 'এক বাক্যে দুটো পূর্ণ বাক্য জুড়ে দিলে কমা নয়, দাঁড়ি বা সংযোজক ব্যবহার করুন।' },
  { code: 'W-GRA-RANGE', skill: 'writing', criterion: 'GRA', bn: 'বাক্যের গঠনে বৈচিত্র্য কম', explainBn: 'সব বাক্য একই রকম শুরু বা গঠন না করে, কিছু বাক্যে "while", "although" বা relative clause ব্যবহার করুন।' },
  { code: 'W-TEMPLATE-FILLER', skill: 'writing', bn: 'যেকোনো বিষয়ে বসানো যায় এমন বাক্য', explainBn: 'এই বাক্যটা যেকোনো বিষয়ের লেখায় বসানো যায়। এখানে আপনার বিষয়ের নির্দিষ্ট তথ্য বা যুক্তি দিন।' },
  // ---- Speaking
  { code: 'S-FLU-HESITATION', skill: 'speaking', criterion: 'FC', bn: 'থেমে যাওয়া ও দ্বিধা', explainBn: 'ভাবতে সময় লাগলে একটা ছোট বাক্য দিয়ে সময় নিন ("Let me think"), তারপর এক মূল ধারণা, ব্যাখ্যা ও উদাহরণ দিন।' },
  { code: 'S-FC-DEVELOPMENT', skill: 'speaking', criterion: 'FC', bn: 'উত্তর খুব ছোট', explainBn: 'এক বাক্যে থামবেন না। কারণ বা একটা উদাহরণ যোগ করুন।' },
  { code: 'S-LEX-PRECISION', skill: 'speaking', criterion: 'LR', bn: 'শব্দ নির্ভুল নয়', explainBn: 'যা বলতে চান তার সঠিক শব্দ ব্যবহার করুন। সহজ কিন্তু ঠিক শব্দ ভালো।' },
  { code: 'S-GRA-TENSE', skill: 'speaking', criterion: 'GRA', bn: 'Tense মিল', explainBn: 'অতীত, বর্তমান ও ভবিষ্যতের কথা বলার সময় ক্রিয়ার রূপ বদলান।' },
  { code: 'S-GRA-RANGE', skill: 'speaking', criterion: 'GRA', bn: 'একই ধরনের বাক্য', explainBn: 'একই গঠনের ছোট বাক্যের বদলে মাঝেমধ্যে জটিল বাক্যে একই ধারণা বলুন।' },
  { code: 'S-PRON-STRESS', skill: 'speaking', criterion: 'PRON', bn: 'শব্দ ও বাক্যের stress', explainBn: 'গুরুত্বপূর্ণ শব্দে জোর দিন। এটা শুধু পরিষ্কার রেকর্ডিং থেকে বিচার করা যায়।' },
  // ---- Vocabulary
  { code: 'VOC-RECALL', skill: 'vocabulary', bn: 'শব্দ মনে করতে না পারা', explainBn: 'শব্দটা আবার মনে করার চেষ্টা করুন, আর নিজের একটা বাক্যে ব্যবহার করুন।' },
  { code: 'VOC-USE', skill: 'vocabulary', bn: 'শব্দ ব্যবহারে ভুল', explainBn: 'শব্দের অর্থ জানা আছে, কিন্তু বাক্যে ব্যবহার স্বাভাবিক নয়। উদাহরণ বাক্য দেখে নিজের বাক্য লিখুন।' },
] as const;

const BY_CODE = new Map(ERROR_CODES.map((c) => [c.code, c]));

export const getErrorCode = (code: string): ErrorCodeDef | undefined => BY_CODE.get(code);
export const isErrorCode = (code: string): boolean => BY_CODE.has(code);
export const errorCodesFor = (skill: SkillId): ErrorCodeDef[] => ERROR_CODES.filter((c) => c.skill === skill);

/** The local Writing checker's categories, mapped to the shared codes (the checker cannot tell finer errors apart). */
export const CODE_FOR_LOCAL_CATEGORY: Record<string, string> = {
  'Task response': 'W-TR-IDEA-DEVELOPMENT',
  'Coherence & cohesion': 'W-CC-PROGRESSION',
  Grammar: 'W-GRA-SVA',
  Vocabulary: 'W-LEX-PRECISION',
  Mechanics: 'W-GRA-PUNCT',
};
