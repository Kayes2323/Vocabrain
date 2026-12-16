import type { Bilingual, SourceRef } from '@/lib/models';
import type { CountryUniversityLayer, DataStatus, IntakeInfo, SourcedText, UniversityProfile } from '@/lib/abroad/university-layer';
import {
  MT_IDENTITA_BRANCHES,
  MT_MCAST_FEES_NON_EU,
  MT_MCAST_PAYMENT_SCHEDULE,
  MT_QS_SEARCH,
  MT_READ,
  MT_UM_BANGLADESH,
  MT_UM_DATES_DEADLINES,
  MT_UM_DOCTORAL_SCHOLARSHIPS,
  MT_UM_ENGLISH,
  MT_UM_FEES_NON_EU,
  MT_UM_QS,
  MT_UM_SCHOLARSHIPS,
  MT_UM_TUITION_FEES,
} from './mt-sources';

/**
 * Malta: university → program layer, built the same way as Poland's and
 * Malaysia's (lib/content/pl-unis.ts, my-unis.ts). The ranking is QS World
 * University Rankings 2027 as printed on the University of Malta's
 * topuniversities.com profile; MCAST was not found listed in that edition's
 * search, so its rank is honestly recorded as null. Anything that could not
 * be verified on an official page is left marked not-verified — never
 * guessed.
 */

const READ = MT_READ;
const b = (en: string, bn: string): Bilingual => ({ en, bn });
const txt = (en: string, bn: string, status: DataStatus, sources: SourceRef[], extra: Partial<SourcedText> = {}): SourcedText => ({ text: b(en, bn), status, sources, lastVerified: READ, ...extra });
const intake = (status: IntakeInfo['status'], sources: SourceRef[], value?: Bilingual): IntakeInfo => ({ status, sources, lastVerified: READ, ...(value ? { value } : {}) });

const NOT_VERIFIED_FEE = (sources: SourceRef[]) => txt('Not verified — check the institution’s official admissions page.', 'যাচাই হয়নি — institution-এর official admissions page দেখুন।', 'not-verified', sources);
const VISA_STEP = {
  title: b('Get a Type D national visa if needed, then apply in person for a study residence permit', 'প্রয়োজনে একটি Type D national visa নিন, তারপর সশরীরে একটি study residence permit-এর জন্য আবেদন করুন'),
  body: b('Lodge the National Long-Stay (Type D) study visa at VFS Global Malta, Borak Mehnur 51/B, 8th Floor, Kemal Ataturk Avenue, Banani, Dhaka-1213 (EUR 100 + BDT 13,935 standard; Identità decides in about eight weeks). After arriving in Malta, apply online through Identità’s Expatriates Portal for the study residence permit (EUR 50) plus biometrics. See the Malta visa section.', 'National Long-Stay (Type D) study visa জমা দিন VFS Global Malta, Borak Mehnur 51/B, 8th Floor, Kemal Ataturk Avenue, Banani, Dhaka-1213-তে (standard EUR 100 + BDT 13,935; Identità প্রায় আট সপ্তাহে সিদ্ধান্ত নেয়)। Malta-এ পৌঁছানোর পর Identità-র Expatriates Portal-এ study residence permit-এর (EUR 50) আবেদন করুন, biometrics সহ। Malta visa অংশ দেখুন।'),
};

// ------------------------------------------------------------------ universities

const UM: UniversityProfile = {
  id: 'mt-um',
  countryCode: 'MT',
  name: 'University of Malta',
  city: 'Msida',
  ownership: 'public',
  officialUrl: 'https://www.um.edu.mt/',
  admissionsUrl: MT_UM_TUITION_FEES.url,
  ranking: { provider: 'QS World University Rankings', year: 2027, rank: '=696', sourceUrl: MT_UM_QS.url!, lastVerified: READ, status: 'verified' },
  overview: b(
    'Malta’s only public university and the country’s highest-ranked institution in the QS World University Rankings 2027 (joint 696th), based in Msida, teaching entirely in English and running a dedicated International School for Foundation Studies for overseas applicants, including from Bangladesh, who hold a secondary qualification not directly accepted for undergraduate entry.',
    'Malta-এর একমাত্র public university আর QS World University Rankings 2027-এ (joint 696th) দেশের সর্বোচ্চ rank পাওয়া institution, Msida-তে, সম্পূর্ণভাবে English-এ পড়ায় আর বিদেশি আবেদনকারীদের জন্য, Bangladesh থেকেও, যাদের secondary qualification সরাসরি undergraduate ভর্তির জন্য গ্রহণযোগ্য নয়, একটি নিবেদিত International School for Foundation Studies চালায়।',
  ),
  tuition: {
    ...txt(
      'UM’s own non-EU/non-EEA fee schedule sets an annual fee per programme category, not a single nationwide figure — e.g. arts-based and business-related undergraduate programmes EUR 8,500/year, science-based undergraduate programmes EUR 10,800/year, arts/business postgraduate (Certificate/Diploma/Master’s, except the Executive MBA) EUR 10,800/year, science-based postgraduate EUR 13,400/year, the Executive MBA EUR 14,400/year, doctoral programmes EUR 11,000/year full-time (EUR 5,500/year part-time), and Doctor of Medicine and Surgery or Master of Dental Surgery EUR 26,000/year. Certain programmes may also carry additional bench fees, decided case by case.',
      'UM-এর নিজের non-EU/non-EEA fee schedule প্রতি programme category অনুযায়ী একটি বার্ষিক fee ঠিক করে, একক জাতীয় সংখ্যা না — যেমন arts-based আর business-related undergraduate programme বছরে EUR 8,500, science-based undergraduate programme বছরে EUR 10,800, arts/business postgraduate (Certificate/Diploma/Master\'s, Executive MBA ছাড়া) বছরে EUR 10,800, science-based postgraduate বছরে EUR 13,400, Executive MBA বছরে EUR 14,400, doctoral programme বছরে EUR 11,000 full-time (part-time বছরে EUR 5,500), আর Doctor of Medicine and Surgery বা Master of Dental Surgery বছরে EUR 26,000। কিছু programme-এ অতিরিক্ত bench fee-ও লাগতে পারে, case by case ঠিক হয়।',
      'verified',
      [MT_UM_FEES_NON_EU],
    ),
    money: { amount: 8500, max: 26000, currency: 'EUR', period: 'year' },
  },
  deadlines: txt(
    'October 2027 (partly-verified 2026-12-14; UM page returned 429 that day): non-EU visa applicants by 1 July 2027, 14:00; general 21 July 2027, 14:00; late to 15 September 2027, 14:00. February intake is not open to non-EU applicants residing outside the EU. Confirm on UM’s dates page before applying.',
    'October 2027 (2026-12-14-এ partly-verified; ওই দিন UM page 429 দিয়েছে): visa লাগা non-EU আবেদনকারী 1 July 2027, 14:00-এর মধ্যে; সাধারণ 21 July 2027, 14:00; late 15 September 2027, 14:00 পর্যন্ত। EU-র বাইরে থাকা non-EU আবেদনকারীদের জন্য February intake খোলা নয়। আবেদনের আগে UM-এর dates page-এ নিশ্চিত করুন।',
    'partly-verified',
    [MT_UM_DATES_DEADLINES],
  ),
  nextIntake: intake('confirmed', [MT_UM_DATES_DEADLINES], b('October 2027 main intake (apply from November 2026); February not for non-EU residing outside EU', 'October 2027 মূল intake (November 2026 থেকে আবেদন); EU-র বাইরে থাকা non-EU-এর জন্য February নয়')),
  admission: txt(
    'UM’s own Bangladesh country-specific page states that applicants holding the Higher Secondary Certificate (HSC) are offered pathway programmes at UM’s own International School for Foundation Studies to develop the skills needed for undergraduate entry, with entry into those programmes at that school’s sole discretion; Master’s applicants are assessed case by case against each course’s own classification/GPA requirement on UM’s Course Finder.',
    'UM-এর নিজের Bangladesh country-specific page বলে Higher Secondary Certificate (HSC) থাকা আবেদনকারীদের undergraduate ভর্তির জন্য প্রয়োজনীয় দক্ষতা তৈরি করতে UM-এর নিজের International School for Foundation Studies-এ pathway programme দেওয়া হয়, এই programme-এ ভর্তি সেই school-এর একক বিচারে; Master\'s আবেদনকারীদের UM-এর Course Finder-এ প্রতিটি course-এর নিজস্ব classification/GPA শর্তের বিরুদ্ধে case by case মূল্যায়ন করা হয়।',
    'verified',
    [MT_UM_BANGLADESH],
  ),
  english: txt(
    'UM’s own English Language Requirements page requires applicants who completed secondary education overseas to present a Secure English Language Test (SELT) result — e.g. Academic IELTS 6.0 overall (6.0 writing, 5.5 reading/listening/speaking) for an undergraduate course, or 6.5 overall (6.0 in each skill) for a postgraduate/doctoral course; TOEFL iBT, Cambridge certificates, Pearson PTE Academic, Trinity ISE and UM’s own International Student English Test (ISET) are also accepted, each at its own stated level. Foundation Studies IELTS 5.5 (partly-verified). SELT by 1 July for October visa applicants; result within 2 years of course start.',
    'UM-এর নিজের English Language Requirements page overseas-এ secondary education শেষ করা আবেদনকারীদের একটি Secure English Language Test (SELT) result জমা দিতে বলে — যেমন undergraduate course-এর জন্য Academic IELTS 6.0 overall (6.0 writing, 5.5 reading/listening/speaking), বা postgraduate/doctoral course-এর জন্য 6.5 overall (প্রতি skill-এ 6.0); TOEFL iBT, Cambridge certificate, Pearson PTE Academic, Trinity ISE, আর UM-এর নিজের International Student English Test (ISET)-ও গ্রহণযোগ্য, প্রতিটি নিজস্ব ঠিক করা level-এ। Foundation Studies IELTS 5.5 (partly-verified)। October visa আবেদনকারীদের SELT 1 July-এর মধ্যে; result course শুরুর 2 বছরের মধ্যে।',
    'verified',
    [MT_UM_ENGLISH],
  ),
  documents: { required: [], mayBeRequired: [], status: 'not-verified', sources: [MT_UM_TUITION_FEES] },
  applicationFee: txt('Overseas-qualification processing fee EUR 100 until the first deadline (EUR 200 late) — partly-verified 2026-12-14, confirm in the application portal before paying.', 'Overseas-qualification processing fee প্রথম deadline পর্যন্ত EUR 100 (late EUR 200) — 2026-12-14-এ partly-verified, দেওয়ার আগে application portal-এ নিশ্চিত করুন।', 'partly-verified', [MT_UM_DATES_DEADLINES]),
  scholarships: txt(
    'UM’s own Scholarships page (International Office), as read for this guide, states plainly: "Currently there are no scholarships available at the UM." The Doctoral School’s own Scholarships and Grants page separately lists "Funded studentships" (specific, project-tied PhD positions) and points to the same non-EU/EEA scholarships page; specific Master-by-Research calls mention a possible 40%–100% fee waiver after acceptance — a discrepancy; ask UM in writing, do not budget on it.',
    'UM-এর নিজের Scholarships page (International Office), এই guide-এর জন্য পড়া অনুযায়ী, সরাসরি বলে: "Currently there are no scholarships available at the UM।" Doctoral School-এর নিজের Scholarships and Grants page আলাদাভাবে "Funded studentships" (নির্দিষ্ট, project-ভিত্তিক PhD position) তালিকাভুক্ত করে আর একই non-EU/EEA scholarships page-এর দিকে নির্দেশ করে; নির্দিষ্ট Master-by-Research call-এ ভর্তির পর সম্ভাব্য 40%–100% fee waiver-এর কথা আছে — একটি দ্বিমত; UM-কে লিখিতভাবে জিজ্ঞাসা করুন, এর ওপর বাজেট করবেন না।',
    'partly-verified',
    [MT_UM_SCHOLARSHIPS, MT_UM_DOCTORAL_SCHOLARSHIPS],
  ),
  applicationRoute: txt('Online via UM’s own Course Finder / application portal (um.edu.mt/courses), as described on UM’s own dates-and-deadlines page.', 'UM-এর নিজস্ব Course Finder / application portal (um.edu.mt/courses)-এর মাধ্যমে online, UM-এর নিজের dates-and-deadlines page-এ বর্ণিত।', 'partly-verified', [MT_UM_DATES_DEADLINES]),
  steps: {
    items: [
      { title: b('Check your programme’s fee category and SELT deadline', 'আপনার programme-এর fee category আর SELT deadline দেখুন'), body: b('Non-EU fees are set per programme category on UM’s own fee schedule, and the English-test deadline is earlier for applicants who need a visa.', 'Non-EU fee UM-এর নিজের fee schedule-এ প্রতি programme category অনুযায়ী ঠিক হয়, আর visa লাগা আবেদনকারীদের জন্য English-test deadline আগে।') },
      { title: b('Apply online via UM’s Course Finder before the visa-applicant deadline', 'Visa-applicant deadline-এর আগে UM-এর Course Finder-এর মাধ্যমে অনলাইনে আবেদন করুন'), body: b('Non-EU applicants who need a visa to travel to Malta face an earlier cut-off than other applicants, per UM’s own dates-and-deadlines page.', 'UM-এর নিজের dates-and-deadlines page অনুযায়ী, Malta-এ যাওয়ার জন্য visa লাগা non-EU আবেদনকারীদের অন্য আবেদনকারীদের তুলনায় আগে deadline।') },
      VISA_STEP,
    ],
    status: 'partly-verified',
    sources: [MT_UM_TUITION_FEES, MT_UM_DATES_DEADLINES, MT_IDENTITA_BRANCHES],
  },
  programs: [],
  lastVerified: READ,
};

const MCAST: UniversityProfile = {
  id: 'mt-mcast',
  countryCode: 'MT',
  name: 'Malta College of Arts, Science and Technology (MCAST)',
  city: 'Paola',
  ownership: 'public',
  officialUrl: 'https://mcast.edu.mt/',
  admissionsUrl: MT_MCAST_FEES_NON_EU.url,
  ranking: { provider: 'QS World University Rankings', year: 2027, rank: null, sourceUrl: MT_QS_SEARCH.url!, lastVerified: READ, status: 'verified' },
  overview: b(
    'Malta’s state vocational and applied-higher-education college, teaching in English from certificate level up to Doctoral degrees (MQF Levels 1–8), with its own international office and non-EU fee schedule; not listed in the QS World University Rankings 2027.',
    'Malta-এর রাষ্ট্রীয় vocational আর applied-higher-education college, certificate level থেকে Doctoral degree (MQF Level 1–8) পর্যন্ত English-এ পড়ায়, নিজস্ব international office আর non-EU fee schedule সহ; QS World University Rankings 2027-এ তালিকাভুক্ত না।',
  ),
  tuition: {
    ...txt('MCAST 2026/2027 non-EU payment schedule: MQF 6 Bachelor’s EUR 6,500/year in years 1–2, no final-year payment (payable EUR 13,000/3 years, EUR 17,350/4 years; first instalment EUR 4,250); MQF 5 EUR 6,700 (1 year)/EUR 9,000 (2 years); MQF 7 Master’s EUR 7,900 (18 months)/EUR 10,000 (2 years). Confirm your intake schedule with MG2i in writing.', 'MCAST 2026/2027 non-EU payment schedule: MQF 6 Bachelor’s 1–2 বছরে EUR 6,500 করে, শেষ বছরে payment নেই (দিতে হয় EUR 13,000/3 বছর, EUR 17,350/4 বছর; প্রথম কিস্তি EUR 4,250); MQF 5 EUR 6,700 (1 বছর)/EUR 9,000 (2 বছর); MQF 7 Master’s EUR 7,900 (18 মাস)/EUR 10,000 (2 বছর)। আপনার intake-এর schedule MG2i থেকে লিখিতভাবে নিশ্চিত করুন।', 'verified', [MT_MCAST_PAYMENT_SCHEDULE]),
    money: { amount: 6500, max: 6500, currency: 'EUR', period: 'year' },
  },
  deadlines: txt(
    'Discrepancy: MCAST programme pages say full-time international applications by end of June; its fee page says April to mid-August and visa at least 75 days before start, first instalment before visa documents. Safe path: complete by end of June 2027 (estimate) and get the exact October 2027 date from MG2i in writing.',
    'দ্বিমত: MCAST programme page বলে full-time international application June-এর শেষে; fee page বলে April থেকে mid-August আর শুরুর অন্তত 75 দিন আগে visa, visa document-এর আগে প্রথম কিস্তি। নিরাপদ পথ: June 2027-এর শেষে (estimate) সম্পূর্ণ করুন এবং MG2i থেকে October 2027-এর সঠিক তারিখ লিখিতভাবে নিন।',
    'partly-verified',
    [MT_MCAST_FEES_NON_EU],
  ),
  nextIntake: intake('varies', [MT_MCAST_FEES_NON_EU], b('October intake; complete by end of June 2027 (estimate, confirm with MG2i)', 'October intake; June 2027-এর শেষে সম্পূর্ণ করুন (estimate, MG2i দিয়ে নিশ্চিত করুন)')),
  admission: txt('No Bangladesh HSC rule published. Ask MG2i (applyinternational@mcast.edu.mt) in writing: "With a Bangladeshi HSC and an MQRIC statement, can I enter [programme] directly, and what IELTS do I need?" Per-course entry (e.g. A-Level/Advanced Diploma) applies.', 'Bangladesh HSC-র নিয়ম প্রকাশিত নয়। MG2i-কে (applyinternational@mcast.edu.mt) লিখিতভাবে জিজ্ঞাসা করুন: "Bangladeshi HSC আর MQRIC statement দিয়ে আমি কি [programme]-এ সরাসরি ঢুকতে পারব, আর IELTS কত লাগবে?" Course অনুযায়ী ভর্তি (যেমন A-Level/Advanced Diploma) প্রযোজ্য।', 'partly-verified', [MT_MCAST_FEES_NON_EU]),
  english: txt('Instruction in English; MCAST degree/Master/Higher Diploma IELTS 5.5 (CEFR B2) reported in its English-requirements document — partly-verified 2026-12-14. Safe target 6.0 if also applying to UM.', 'পড়ানো English-এ; MCAST degree/Master/Higher Diploma IELTS 5.5 (CEFR B2) এর English-requirements document-এ বলা — 2026-12-14-এ partly-verified। UM-এও আবেদন করলে নিরাপদ লক্ষ্য 6.0।', 'partly-verified', [MT_MCAST_FEES_NON_EU]),
  documents: { required: [], mayBeRequired: [], status: 'not-verified', sources: [MT_MCAST_FEES_NON_EU] },
  applicationFee: txt('EUR 150 non-refundable after conditional offer, reported not applicable to October-start programmes — partly-verified; confirm with MG2i before paying.', 'Conditional offer-এর পর EUR 150 ফেরত হয় না, October-start programme-এ প্রযোজ্য নয় বলে বলা — partly-verified; দেওয়ার আগে MG2i দিয়ে নিশ্চিত করুন।', 'partly-verified', [MT_MCAST_FEES_NON_EU]),
  scholarships: txt('MCAST’s own fee-and-payments page describes a Bachelor’s-level scholarship exempting students from fees for their final year of a 3- or 4-year degree (forfeited if the student must repeat a year), plus a separate 70% tax-rebate funding opportunity (Malta’s Get Qualified scheme) available to students who pay tax in Malta after graduating. Quantified 2026/2027: payable EUR 13,000 (3-year) / EUR 17,350 (4-year). No upfront Bangladesh scholarship.', 'MCAST-এর নিজের fee-and-payments page একটি Bachelor\'s-level scholarship বর্ণনা করে যা 3- বা 4-বছরের degree-র শেষ বছরের fee থেকে exempt করে (একটি বছর repeat করতে হলে বাতিল হয়), সঙ্গে একটি আলাদা 70% tax-rebate funding সুযোগ (Malta-র Get Qualified scheme) যা গ্র্যাজুয়েশনের পর Malta-তে tax দেওয়া student-দের জন্য পাওয়া যায়। 2026/2027-এ অঙ্কসহ: দিতে হয় EUR 13,000 (3-বছর) / EUR 17,350 (4-বছর)। আগাম Bangladesh scholarship নেই।', 'partly-verified', [MT_MCAST_FEES_NON_EU]),
  applicationRoute: txt('Online, after a non-EU candidate requests an account; MCAST’s own international team (applyinternational@mcast.edu.mt / MG2i International) handles identity verification before the application proceeds.', 'অনলাইনে, একজন non-EU candidate account-এর জন্য request করার পর; MCAST-এর নিজের international team (applyinternational@mcast.edu.mt / MG2i International) application এগোনোর আগে identity verification করে।', 'partly-verified', [MT_MCAST_FEES_NON_EU]),
  steps: {
    items: [
      { title: b('Request an online account; complete by end of June (confirm exact date)', 'একটি অনলাইন account-এর জন্য request করুন; June-এর শেষে সম্পূর্ণ করুন (সঠিক তারিখ নিশ্চিত করুন)'), body: b('MCAST’s own international team verifies identity and basic data before the application can proceed.', 'MCAST-এর নিজের international team application এগোনোর আগে identity আর basic data verify করে।') },
      { title: b('Pay the first tuition instalment to receive visa-supporting documents', 'Visa-সহায়ক document পেতে প্রথম tuition কিস্তি পরিশোধ করুন'), body: b('Apply for your student visa at least 75 days before the course start date, per MCAST’s own guidance.', 'MCAST-এর নিজের পরামর্শ অনুযায়ী, course শুরুর তারিখের অন্তত 75 দিন আগে আপনার student visa-র জন্য আবেদন করুন।') },
      VISA_STEP,
    ],
    status: 'partly-verified',
    sources: [MT_MCAST_FEES_NON_EU],
  },
  programs: [],
  lastVerified: READ,
};

export const MT_UNI_LAYER: CountryUniversityLayer = {
  code: 'MT',
  universities: [MCAST, UM],
  visaStats: [],
  unverified: [
    {
      id: 'mt-bd-visa-approval-rate',
      label: b('Bangladesh-specific visa/residence-permit approval or refusal rate', 'বাংলাদেশ-নির্দিষ্ট visa/residence-permit অনুমোদন বা প্রত্যাখ্যানের হার'),
      status: 'not-verified',
      note: 'No official, Bangladesh-specific study-visa or study-residence-permit approval-rate figure, or a verified Malta-wide international-student headcount broken down by nationality from an official Maltese source, was found on the pages read, so none is shown as a visa statistic.',
    },
    {
      id: 'mt-minimum-funds-figure',
      label: b('Exact euro amount of the "60% of national minimum wage or poverty line" funds threshold', '"জাতীয় minimum wage বা poverty line-এর 60%" funds-এর সীমার সঠিক euro পরিমাণ'),
      status: 'not-verified',
      note: 'Re-verified 2026-12-14: D-visa funds 75% of minimum wage/month (DIER 2026 wage EUR 229.44/week gives about EUR 746/month, labelled calculation in guide); residence-permit 60% formula stated as minimum-wage/poverty-line (FAQ) vs equivalised income threshold (Form N.01/N.03), no single official euro figure printed.',
    },
    {
      id: 'mt-um-postgrad-fee-waiver-detail',
      label: b('University of Malta non-EU/EEA Master-by-Research/PhD fee-waiver scheme (40%–100%)', 'University of Malta-র non-EU/EEA Master-by-Research/PhD fee-waiver scheme (40%–100%)'),
      status: 'needs-review',
      note: 'Updated 2026-12-14: an official UM MSc-by-Research call (2026) mentions non-EU/EEA applicants may apply for a 40%-100% tuition fee waiver after acceptance, while UM general Scholarships page says none currently available; direct UM pages returned 429 that day, so current call/deadline/bands remain needs-review. Ask UM in writing after an unconditional research offer.',
    },
  ],
  lastVerified: READ,
};
