import type { Bilingual, SourceRef } from '@/lib/models';
import type { CountryGuide, DegreeGuide, GuideAnswer, GuideCost, GuideDocument, GuideKind, GuideStatus } from '@/lib/abroad/guides';
import {
  SI_EC_STUDENT,
  SI_EMBASSY_ND,
  SI_ESTUDENT,
  SI_GOV_BD,
  SI_HCCH_APOSTILLE,
  SI_INFOTUJCI_FAMILY,
  SI_INFOTUJCI_JOBSEEKER,
  SI_INFOTUJCI_STUDY,
  SI_READ,
  SI_SRIPS_ADFUTURA,
  SI_STUDYIN_HEALTH,
  SI_STUDYIN_TUITION,
  SI_STUDYIN_VISA,
  SI_STUDYIN_WORK,
  SI_UM_ADMISSION,
  SI_UL_ENROLMENT,
  SI_UL_LIVING,
  SI_UL_TUITION,
  SI_SWEDEN_DHAKA,
  SI_UNG_ADMISSION,
  SI_UP_TUITION,
} from './si-sources';

/**
 * Slovenia reading guide, researched on its own from Slovenian official
 * sources (the Ministry of the Interior's Infotujci portal for
 * third-country nationals — infotujci.si, the European Commission's
 * Migration and Home Affairs "Student in Slovenia" summary of the same
 * Slovenian rules, the Public Scholarship, Development, Disability and
 * Maintenance Fund of the Republic of Slovenia — srips-rs.si, the
 * government-backed Study in Slovenia portal run by CMEPIUS, and university
 * pages). Nothing is taken from another country's guide. Amounts stay in
 * euros exactly as each source states them and are never converted. It
 * covers English-taught programmes for non-EU/EEA (Bangladeshi) students;
 * Slovenia is an EU/Schengen member, so EU/EEA/Switzerland citizens follow a
 * separate, much lighter route noted where relevant.
 */

const b = (en: string, bn: string): Bilingual => ({ en, bn });

interface Opts {
  list?: Bilingual[];
  status?: GuideStatus;
  kind?: GuideKind;
  discrepancy?: Bilingual;
  allDegrees?: boolean;
}
function qa(id: string, q: Bilingual, a: Bilingual[], sources: SourceRef[], o: Opts = {}): GuideAnswer {
  return {
    id,
    q,
    a,
    sources,
    confidence: 'high',
    ...(o.list ? { list: o.list } : {}),
    ...(o.status ? { status: o.status } : {}),
    ...(o.kind ? { kind: o.kind } : {}),
    ...(o.discrepancy ? { discrepancy: o.discrepancy } : {}),
    ...(o.allDegrees ? { allDegrees: true } : {}),
  };
}

const CHECK_UNI = b(
  'Slovenian public universities are not identical: each one, and often each faculty, sets its own English-taught programmes, tuition fee, deadline and entrance requirements. Always check the exact programme on the university\'s (or faculty\'s) own admissions page.',
  'Slovenia-এর public university-গুলো একরকম না: প্রতিটি university, আর প্রায়ই প্রতিটি faculty, নিজের ইংরেজি-মাধ্যম programme, tuition fee, deadline আর ভর্তির শর্ত ঠিক করে। প্রতিটি programme-এর জন্য university-র (বা faculty-র) নিজের admissions page অবশ্যই দেখে নিন।',
);

// ------------------------------------------------------------------ shared answers

const visa = (id: string) =>
  qa(
    id,
    b('What do you need for a Slovenian student residence permit?', 'Slovenian student residence permit-এর জন্য কী কী লাগে?'),
    [
      b(
        'Non-EU/EEA students coming to Slovenia for a full degree apply for a temporary residence permit for the purpose of studies, not a long-stay visa (Slovenia only issues its long-stay "visa D" to mobile/exchange students on programmes of up to two semesters). The general conditions (Article 33 of the Foreigners Act, ZTuj-2) are: a valid passport, adequate health insurance, sufficient means of subsistence, and no security-related grounds for refusal; the special condition for study purposes is a certificate of enrolment or admission to an educational institution in Slovenia. You must also submit a personal photo, your passport, a certificate from your home country\'s criminal record, and proof of acceptance issued by the educational institution.',
        'Slovenia-তে পূর্ণ degree-র জন্য EU/EEA-র বাইরের student-রা long-stay visa নেন না, বরং পড়ার জন্য একটি temporary residence permit-এর আবেদন করেন (Slovenia তার long-stay "visa D" শুধু দুই সেমিস্টার পর্যন্ত mobile/exchange student-দের দেয়)। সাধারণ শর্ত (Foreigners Act, ZTuj-2-র Article 33): valid passport, উপযুক্ত health insurance, থাকার জন্য পর্যাপ্ত টাকা, আর কোনো security-সম্পর্কিত কারণে প্রত্যাখ্যানের ভিত্তি না থাকা; পড়ার জন্য বিশেষ শর্ত হলো Slovenia-র একটি শিক্ষা প্রতিষ্ঠানে ভর্তি বা enrolment-এর সনদ। সাথে একটি personal photo, passport, নিজ দেশের অপরাধমুক্ত থাকার সনদ, আর শিক্ষা প্রতিষ্ঠানের ইস্যু করা ভর্তির প্রমাণও জমা দিতে হয়।',
      ),
      b(
        'Where you lodge from Bangladesh (checked 14 December 2026): Slovenia has no embassy in Dhaka. The Embassy of Sweden in Dhaka represents Slovenia only for short-stay Schengen (C) visas — Sweden states it does not represent Slovenia for national visas or residence permits, so a study residence-permit file cannot be completed at the Dhaka VFS centre. Slovenia is accredited to Bangladesh from its Embassy in New Delhi, so plan on lodging the first permit there in person (fingerprints are taken at submission), unless the embassy confirms another route in writing. Study in Slovenia advises applying as soon as you are enrolled, preferably 3–6 months before arrival. If you already legally reside in Slovenia (for example on another EU state\'s permit or a Schengen visa C) you may instead apply at an administrative unit inside Slovenia before that lawful stay expires. Fees: EUR 102 if lodged at an embassy abroad; in Slovenia EUR 50 (issue/renewal) + EUR 4.50 application fee + EUR 15.47 card printing. Register your place of residence at the nearest administrative unit within 3 days of entering Slovenia. What you do now: before paying any agent, email the New Delhi embassy and ask exactly: (1) Do Bangladeshi residents lodge the study residence permit with you in person, and how is the appointment booked? (2) What Indian visa do I need to attend, and must I travel twice (lodging and card collection)? (3) What is the exact fee and how is it paid from Bangladesh? Do not book flights until you have the written reply.',
        'Bangladesh থেকে কোথায় জমা দেবেন (14 December 2026-এ যাচাই): ঢাকায় Slovenia-র কোনো embassy নেই। ঢাকায় Sweden-এর Embassy Slovenia-র হয়ে শুধু short-stay Schengen (C) visa দেখে — Sweden নিজে বলে national visa বা residence permit-এর জন্য তারা Slovenia-র প্রতিনিধি নয়, তাই পড়ার residence-permit ফাইল ঢাকার VFS centre-এ শেষ করা যায় না। Bangladesh-এর জন্য Slovenia accredited তার New Delhi Embassy থেকে, তাই প্রথম permit সেখানে সশরীরে জমা দেওয়ার পরিকল্পনা করুন (জমার সময় fingerprint নেওয়া হয়), যদি না embassy লিখিতভাবে অন্য পথ নিশ্চিত করে। Study in Slovenia বলে ভর্তি হওয়ার সঙ্গে সঙ্গে, ভালো হয় পৌঁছানোর 3–6 মাস আগে আবেদন করতে। আপনি আগে থেকেই Slovenia-তে আইনিভাবে থাকলে (যেমন অন্য EU দেশের permit বা Schengen visa C-তে) এর বদলে সেই বৈধ থাকা শেষ হওয়ার আগে Slovenia-র administrative unit-এ আবেদন করতে পারেন। Fee: বিদেশে embassy-তে জমা দিলে EUR 102; Slovenia-তে EUR 50 (issue/renewal) + EUR 4.50 application fee + EUR 15.47 card printing। Slovenia-তে ঢোকার 3 দিনের মধ্যে কাছের administrative unit-এ থাকার জায়গা register করুন। আপনি এখন যা করবেন: কোনো agent-কে টাকা দেওয়ার আগে New Delhi embassy-কে email করে হুবহু জিজ্ঞাসা করুন: (1) Bangladesh-এ থাকা আবেদনকারী কি পড়ার residence permit আপনাদের কাছে সশরীরে জমা দেন, আর appointment কীভাবে নিতে হয়? (2) উপস্থিত হতে আমার কোন Indian visa লাগবে, আর দুবার যেতে হবে কি (জমা আর card সংগ্রহ)? (3) সঠিক fee কত আর Bangladesh থেকে কীভাবে দেওয়া যায়? লিখিত উত্তর না পাওয়া পর্যন্ত flight book করবেন না।',
      ),
    ],
    [SI_INFOTUJCI_STUDY, SI_SWEDEN_DHAKA, SI_EMBASSY_ND, SI_STUDYIN_VISA],
    { allDegrees: true, status: 'partly-verified' },
  );

const extension = (id: string) =>
  qa(
    id,
    b('What happens when your permit is about to expire?', 'Permit-এর মেয়াদ শেষ হওয়ার কাছাকাছি হলে কী হয়?'),
    [
      b(
        'A temporary residence permit for the purpose of studies is issued for the duration of the course but for a maximum of one year at a time; if your studies last longer than a year, you must apply for an extension annually, under the same conditions as the original permit, before it expires. If you interrupt, finish or withdraw from your studies, you must report this to the administrative unit immediately.',
        'পড়ার জন্য temporary residence permit পড়ার সময়ের জন্য ইস্যু হয়, কিন্তু একবারে সর্বোচ্চ এক বছরের জন্য; পড়া এক বছরের বেশি হলে, মেয়াদ শেষ হওয়ার আগে একই শর্তে প্রতি বছর extension-এর আবেদন করতে হয়। পড়া বন্ধ, শেষ বা ছেড়ে দিলে, এটা সঙ্গে সঙ্গে administrative unit-কে জানাতে হয়।',
      ),
    ],
    [SI_INFOTUJCI_STUDY],
    { allDegrees: true },
  );

const funds = (id: string) =>
  qa(
    id,
    b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'),
    [
      b(
        'Current legal amount (14 December 2026): EUR 507.43 a month — Slovenia\'s basic minimum income from 1 March 2026 — for every month of your stay (12 months = EUR 6,089.16). That is the figure to budget and show. Separate warning, not the current rule: two official pages still show older figures (Study in Slovenia\'s permit page EUR 484.88; earlier EUR 494.09), and an October 2026 government-approved draft amendment would raise the level (reports differ: 1.4× = EUR 710.40 or 2× = EUR 1,014.86 a month) but was not yet law in the reports read. The amount is re-indexed every year, so before lodging ask the embassy exactly: "What monthly means amount applies to a study-permit application lodged on my date?" Proof can be bank funds in Slovenia or abroad, a scholarship/grant, work income, or — if your parents are legally obliged to support you under Bangladeshi law — a certified and translated written parental statement. This is money to show, not a fee; but it is also close to real living costs, so do not plan to live on much less.',
        'বর্তমান আইনি অঙ্ক (14 December 2026): মাসে EUR 507.43 — 1 March 2026 থেকে Slovenia-র basic minimum income — থাকার প্রতিটি মাসের জন্য (12 মাসে EUR 6,089.16)। এই অঙ্ক ধরেই বাজেট করুন আর দেখান। আলাদা সতর্কতা, বর্তমান নিয়ম নয়: দুটি official page-এ এখনো পুরনো অঙ্ক আছে (Study in Slovenia-র permit page-এ EUR 484.88; আগের EUR 494.09), আর October 2026-এ সরকার-অনুমোদিত খসড়া সংশোধনীতে অঙ্ক বাড়তে পারে (খবরে দ্বিমত: 1.4 গুণ = EUR 710.40, না 2 গুণ = EUR 1,014.86/মাস) কিন্তু পড়া খবর অনুযায়ী তা তখনো আইন হয়নি। অঙ্কটা প্রতি বছর বদলায়, তাই জমার আগে embassy-কে হুবহু জিজ্ঞাসা করুন: "আমার জমার তারিখে study-permit আবেদনে মাসিক কত টাকার অঙ্ক চলবে?" প্রমাণ হতে পারে Slovenia বা বিদেশের bank-এর টাকা, scholarship/grant, কাজের আয়, বা — Bangladesh-এর আইনে পিতা-মাতার সহায়তার বাধ্যবাধকতা থাকলে — certified ও translated লিখিত parental statement। এটা দেখানোর টাকা, fee নয়; কিন্তু আসল থাকা-খাওয়ার খরচের কাছাকাছি, তাই এর চেয়ে অনেক কমে চলার পরিকল্পনা করবেন না।',
      ),
    ],
    [SI_INFOTUJCI_STUDY, SI_STUDYIN_VISA],
    { allDegrees: true, status: 'partly-verified' },
  );

const insurance = (id: string) =>
  qa(
    id,
    b('What insurance do you need?', 'কী insurance লাগে?'),
    [
      b(
        'For the residence permit itself you need proof of adequate health insurance covering at least emergency medical services in Slovenia, if you state you are not compulsorily insured in Slovenia. Once studying, students from countries without an EU/EEA/Switzerland/Australia card or a Slovenian bilateral social-insurance agreement (Bosnia and Herzegovina, North Macedonia, Serbia, Montenegro) may join Slovenia\'s compulsory health insurance if they hold a valid certificate of enrolment and are not otherwise insured. International exchange students outside those groups must arrange this insurance themselves at the regional office of the Health Insurance Institute of Slovenia (ZZZS); Study in Slovenia states the current monthly contribution at EUR 126.33 (8.2% of the average gross earnings in Slovenia for the preceding October), and recommends adding commercial insurance to cover the gap, since compulsory insurance covers only part of the cost of care. How this figure applies to a Bangladeshi degree-seeking student (rather than a short-term exchange student) is not itemised on the page read (14 December 2026). What you do now: ask your faculty in writing before you buy any policy: (1) Which insurance must I show at the embassy for the first permit, and for what period? (2) After arrival, do I join ZZZS basis 43 at EUR 126.33/month, or another basis? (3) Is additional commercial insurance required by the faculty?',
        'Residence permit-এর জন্য নিজেই Slovenia-তে অন্তত emergency medical service কভার করা উপযুক্ত health insurance-এর প্রমাণ লাগে, যদি বলেন আপনি Slovenia-তে compulsory insured নন। পড়া শুরু হলে, EU/EEA/Switzerland/Australia card বা Slovenia-র bilateral social-insurance agreement (Bosnia and Herzegovina, North Macedonia, Serbia, Montenegro) ছাড়া অন্য দেশের student-রা valid enrolment সনদ থাকলে আর অন্যভাবে insured না থাকলে Slovenia-র compulsory health insurance-এ যুক্ত হতে পারেন। এই গ্রুপের বাইরের international exchange student-দের নিজেরাই Health Insurance Institute of Slovenia (ZZZS)-র regional office-এ এই insurance ঠিক করতে হয়; Study in Slovenia বর্তমান মাসিক contribution EUR 126.33 বলে (আগের October-এর গড় gross income-এর 8.2%), আর commercial insurance যুক্ত করার পরামর্শ দেয়, কারণ compulsory insurance চিকিৎসার খরচের একটা অংশই কভার করে। এই অঙ্ক Bangladesh-এর degree-seeking student-এর জন্য (short-term exchange student-এর বদলে) ঠিক কীভাবে প্রযোজ্য, পড়া page-এ (14 December 2026) আলাদা করে বলা নেই। আপনি এখন যা করবেন: কোনো policy কেনার আগে faculty-কে লিখে জিজ্ঞাসা করুন: (1) প্রথম permit-এর জন্য embassy-তে কোন insurance, কত দিনের জন্য দেখাতে হবে? (2) পৌঁছানোর পর কি ZZZS basis 43-তে মাসে EUR 126.33 দিতে হবে, না অন্য basis? (3) Faculty কি additional commercial insurance চায়?',
      ),
    ],
    [SI_INFOTUJCI_STUDY, SI_STUDYIN_HEALTH],
    { allDegrees: true, status: 'partly-verified' },
  );

const work = (id: string) =>
  qa(
    id,
    b('Can you work while studying in Slovenia?', 'Slovenia-তে পড়ার পাশাপাশি কাজ করা যায়?'),
    [
      b(
        'Yes: a third-country national holding a temporary residence permit for study purposes may take up employment or perform work in Slovenia during the permit\'s validity, under the Acts governing employment relationships and student work. In practice, students (Slovenian and international, including those on exchange or a residence permit) typically work through "Student Work": you enrol with a Student Service agency (needs an ID document, a Slovenian bank account, a Slovenian tax number, and your certificate of enrolment), and the agency issues referral forms ("napotnice") for available jobs that you give to employers. From 5 February 2026 the legal minimum student-work rate is EUR 8.98 gross per hour (EUR 7.73 net after the 13.95% pension contribution, per e-Študentski Servis; Study in Slovenia\'s older page says 15.5% is deducted — the two pages differ, so check your payslip). Foreign students also have 22.5% deducted as an income-tax prepayment, refundable only where a double-taxation treaty exists; no Bangladesh–Slovenia treaty was found on Bangladesh\'s National Board of Revenue list, so do not budget on getting the 22.5% back — confirm with Slovenia\'s Financial Administration. Net example (estimate, arithmetic only): EUR 8.98 gross − 13.95% pension = EUR 7.73; minus 22.5% of the gross payment (EUR 2.02) leaves about EUR 5.71 an hour in hand (about EUR 343 for 60 hours in a month). If the older 15.5% pension rate applied instead, in-hand would be about EUR 5.57 an hour — check your first payslip and ask the agency which base the 22.5% is taken from. Hours cap: no student-specific weekly cap is published on the official pages read (14 December 2026) — treat any agent figure as unverified; general full-time work is 40 hours a week, and e-Študentski Servis says there is no monthly/annual earnings limit through the service. Do not fund tuition from hoped-for student work: jobs, hours and Slovene-language demands vary by city.',
        'হ্যাঁ: পড়ার জন্য temporary residence permit থাকা non-EU নাগরিক permit-এর মেয়াদকালে Slovenia-তে চাকরি বা কাজ করতে পারেন, employment relationships আর student work নিয়ন্ত্রণ করা আইন অনুযায়ী। বাস্তবে, student-রা (Slovenian আর international, exchange বা residence permit-এ থাকা সবাই) সাধারণত "Student Work"-এর মাধ্যমে কাজ করেন: একটি Student Service agency-তে enrol করতে হয় (লাগে ID document, Slovenian bank account, Slovenian tax number, আর enrolment সনদ), আর agency পাওয়া যায় এমন চাকরির জন্য referral form ("napotnice") দেয় যা employer-কে দিতে হয়। 5 February 2026 থেকে student work-এর আইনি ন্যূনতম rate ঘণ্টায় EUR 8.98 gross (13.95% pension contribution কাটার পর EUR 7.73 net, e-Študentski Servis অনুযায়ী; Study in Slovenia-র পুরনো page বলে 15.5% কাটা হয় — দুই page-এ দ্বিমত, তাই payslip দেখে নিন)। Foreign student-দের থেকে আরও 22.5% income-tax prepayment হিসেবে কাটা হয়, যা শুধু double-taxation treaty থাকলেই ফেরত পাওয়া যায়; Bangladesh-এর National Board of Revenue-র তালিকায় Bangladesh–Slovenia treaty পাওয়া যায়নি, তাই 22.5% ফেরত পাওয়ার ওপর বাজেট করবেন না — Slovenia-র Financial Administration থেকে নিশ্চিত করুন। Net হিসাবের উদাহরণ (estimate, শুধু অঙ্ক): EUR 8.98 gross − 13.95% pension = EUR 7.73; gross পেমেন্টের 22.5% (EUR 2.02) বাদ দিলে হাতে থাকে ঘণ্টায় প্রায় EUR 5.71 (মাসে 60 ঘণ্টায় প্রায় EUR 343)। পুরনো 15.5% pension rate চললে হাতে থাকত ঘণ্টায় প্রায় EUR 5.57 — প্রথম payslip দেখুন আর agency-কে জিজ্ঞাসা করুন 22.5% কোন অঙ্কের ওপর কাটা হয়। ঘণ্টার সীমা: পড়া official page-এ (14 December 2026) student-দের নির্দিষ্ট সাপ্তাহিক সীমা প্রকাশিত নেই — agent-এর বলা অঙ্ক অযাচাই ধরুন; সাধারণ full-time কাজ সপ্তাহে 40 ঘণ্টা, আর e-Študentski Servis বলে service-এর মাধ্যমে মাসিক/বার্ষিক আয়ের সীমা নেই। আশা করা student work দিয়ে tuition-এর বাজেট করবেন না: চাকরি, ঘণ্টা আর Slovene ভাষার চাহিদা শহর অনুযায়ী বদলায়।',
      ),
    ],
    [SI_INFOTUJCI_STUDY, SI_STUDYIN_WORK, SI_ESTUDENT],
    { allDegrees: true, status: 'partly-verified' },
  );

const after = (id: string) =>
  qa(
    id,
    b('Can you stay in Slovenia after graduating?', 'পড়া শেষে Slovenia-তে থাকা যায়?'),
    [
      b(
        'Yes, two routes: if a future employer starts an application for your employment permit, you can apply in-country for a further residence permit on that basis. Alternatively, you can apply for a temporary residence permit for the purpose of seeking employment or self-employment: it is open to third-country nationals who completed studies in Slovenia within the last two years and obtained at least a tertiary qualification, is valid for up to 9 months, cannot be extended, and does not itself allow you to work — only to search for work or start a sole-trader business. You must apply in person at any administrative unit, before your current permit expires; after it expires without a new lawful basis, you must leave Slovenia. The procedure is not free (administrative fee plus card), but the exact fee for this permit type was not itemised on the page read — ask the administrative unit. Note also: years on a study permit count as half when later applying for permanent residence after five continuous years (European Commission summary).',
        'হ্যাঁ, দুটি পথ আছে: কোনো ভবিষ্যৎ employer আপনার employment permit-এর আবেদন শুরু করলে, তার ভিত্তিতে Slovenia-র ভেতর থেকেই নতুন residence permit-এর আবেদন করা যায়। বিকল্পভাবে, চাকরি খোঁজা বা self-employment-এর জন্য temporary residence permit-এর আবেদন করা যায়: এটা শেষ দুই বছরে Slovenia-তে পড়া শেষ করে অন্তত একটি tertiary যোগ্যতা পাওয়া non-EU নাগরিকদের জন্য খোলা, সর্বোচ্চ ৯ মাস বৈধ, extend করা যায় না, আর নিজেই কাজের অনুমতি দেয় না — শুধু চাকরি খোঁজা বা একক ব্যবসা শুরুর অনুমতি দেয়। বর্তমান permit শেষ হওয়ার আগে কোনো administrative unit-এ সশরীরে আবেদন করতে হয়; নতুন কোনো আইনি ভিত্তি ছাড়া মেয়াদ শেষ হলে Slovenia ছাড়তে হয়। প্রক্রিয়াটি বিনামূল্যে নয় (administrative fee আর card), কিন্তু এই permit-এর সঠিক fee পড়া page-এ তালিকাভুক্ত ছিল না — administrative unit-কে জিজ্ঞাসা করুন। আরও জানুন: পরে পাঁচ বছর টানা থাকার পর permanent residence-এর আবেদনে study permit-এর বছরগুলো অর্ধেক হিসেবে গণনা হয় (European Commission-এর summary)।',
      ),
    ],
    [SI_INFOTUJCI_JOBSEEKER, SI_EC_STUDENT],
    { status: 'partly-verified' },
  );

const scholarships = (id: string) =>
  qa(
    id,
    b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'),
    [
      b(
        'The main Slovenian government scholarship programme for foreign nationals, Ad Futura, run by the Public Scholarship, Development, Disability and Maintenance Fund of the Republic of Slovenia, is explicitly restricted to nationals of Western Balkan states (its official page names postgraduate — master\'s or doctoral — study at Slovenian educational institutions for that group specifically). Bangladesh is not a Western Balkan state and is not named as eligible for this scholarship. The 2026 call (380th call) is likewise for Western Balkan citizens, for postgraduate master\'s study in selected fields. No other verified Slovenian government scholarship open to Bangladeshi degree students was found on the official pages read (14 December 2026); CMEPIUS bilateral scholarships are short study/research stays (not full degrees) for countries with a bilateral agreement with Slovenia, and Bangladesh was not on the country lists read. Budget as fully self-funded; if a faculty offers a discount, get the amount and conditions in the study agreement before paying. Holding a CMEPIUS/Ad Futura scholarship (where eligible) does exempt a student from tuition fees at Slovenian public universities.',
        'বিদেশি নাগরিকদের জন্য Slovenia সরকারের মূল scholarship programme, Ad Futura, যা Public Scholarship, Development, Disability and Maintenance Fund of the Republic of Slovenia চালায়, স্পষ্টভাবে Western Balkan states-এর নাগরিকদের জন্য সীমিত (এর official page বিশেষভাবে এই গ্রুপের জন্য Slovenian শিক্ষা প্রতিষ্ঠানে postgraduate — master\'s বা doctoral — পড়ার কথা বলে)। Bangladesh একটি Western Balkan state না, আর এই scholarship-এর জন্য যোগ্য বলে নামও নেই। 2026-এর call-ও (380th call) Western Balkan নাগরিকদের জন্য, বাছা কিছু বিষয়ে postgraduate master\'s পড়ার জন্য। Bangladesh-এর degree student-দের জন্য খোলা অন্য কোনো যাচাই করা Slovenian সরকারের scholarship পড়া official page-এ (14 December 2026) পাওয়া যায়নি; CMEPIUS bilateral scholarship হলো Slovenia-র সাথে bilateral agreement থাকা দেশের জন্য ছোট study/research stay (পূর্ণ degree নয়), আর পড়া দেশের তালিকায় Bangladesh ছিল না। পুরোপুরি নিজের টাকায় পড়ার বাজেট করুন; faculty ছাড় দিলে টাকা দেওয়ার আগে অঙ্ক আর শর্ত study agreement-এ লিখিয়ে নিন। যোগ্য হলে CMEPIUS/Ad Futura scholarship থাকা student Slovenian public university-তে tuition fee থেকে exempt হন।',
      ),
    ],
    [SI_SRIPS_ADFUTURA, SI_STUDYIN_TUITION],
  );

const apply = (id: string) =>
  qa(
    id,
    b('When and how do you apply?', 'কখন আর কীভাবে আবেদন করবেন?'),
    [
      b(
        'Applications go electronically through the national eVŠ portal (portal.evs.gov.si); your eVŠ application also starts the recognition of your foreign certificate. Deadline status in one place: for October 2027 entry, the 2027/28 Call for Enrolment was unpublished when checked on 14 December 2026, so no confirmed national deadline exists yet — ask your faculty exactly: "What is the 2027/28 non-EU application deadline for this programme, and when will the call be published?" — in 2026/27 the non-EU first period ran 18 February–18 March 2026, with later rounds in summer/September for remaining places (University of Nova Gorica\'s 2027/28 page already lists 18 February–18 March as its first round, then 1 April–1 June and 1 August–1 September for non-EU citizens). Plan on the February–March window and check the call in January–February 2027; do not rely on a second round, and leave months afterwards for the New Delhi permit process. Under the Higher Education Act (ZViS-1), applicants from countries whose nationals need a Schengen visa — including Bangladesh — must pass a direct suitability interview; faculties charge their own interview fee (University of Nova Gorica: EUR 30 per programme; ask your faculty for its fee and whether failing can be appealed). Once admitted you receive a decision on acceptance for the residence-permit application. What you do now: (1) shortlist English-taught programmes and email each faculty the HSC/English questions below before the call opens; (2) prepare apostilled certificates and translations; (3) apply in the first round.',
        'আবেদন জাতীয় eVŠ portal-এ (portal.evs.gov.si) electronically জমা দিতে হয়; আপনার eVŠ আবেদনেই বিদেশি সনদের recognition শুরু হয়। Deadline-এর অবস্থা এক জায়গায়: October 2027-এ ভর্তির জন্য 2027/28 Call for Enrolment 14 December 2026-এ দেখার সময় অপ্রকাশিত ছিল, তাই নিশ্চিত জাতীয় deadline এখনো নেই — faculty-কে হুবহু জিজ্ঞাসা করুন: "এই programme-এর 2027/28 non-EU আবেদনের শেষ তারিখ কবে, আর call কবে প্রকাশিত হবে?" — 2026/27-এ non-EU প্রথম সময় ছিল 18 February–18 March 2026, পরে গ্রীষ্ম/September-এ বাকি জায়গার round ছিল (University of Nova Gorica-র 2027/28 page-এ ইতিমধ্যে প্রথম round 18 February–18 March, তারপর non-EU নাগরিকদের জন্য 1 April–1 June আর 1 August–1 September দেওয়া আছে)। February–March window ধরে পরিকল্পনা করুন আর January–February 2027-এ call দেখুন; দ্বিতীয় round-এর ওপর ভরসা করবেন না, আর তারপর New Delhi permit প্রক্রিয়ার জন্য মাসের পর মাস সময় রাখুন। Higher Education Act (ZViS-1) অনুযায়ী Schengen visa লাগে এমন দেশের আবেদনকারীকে — Bangladesh-সহ — সরাসরি suitability interview-তে পাস করতে হয়; faculty নিজের interview fee নেয় (University of Nova Gorica: প্রতি programme EUR 30; আপনার faculty-র fee কত আর fail করলে appeal করা যায় কিনা জিজ্ঞাসা করুন)। ভর্তি হলে residence-permit আবেদনের জন্য decision on acceptance পাবেন। আপনি এখন যা করবেন: (1) English-taught programme বাছুন আর call খোলার আগে প্রতিটি faculty-কে নিচের HSC/English প্রশ্ন email করুন; (2) apostille করা সনদ আর translation তৈরি রাখুন; (3) প্রথম round-এই আবেদন করুন।',
      ),
    ],
    [SI_UL_ENROLMENT, SI_UM_ADMISSION, SI_UNG_ADMISSION],
    { kind: 'guidance', status: 'partly-verified' },
  );

// ------------------------------------------------------------------ documents

const MOI = b('The Ministry of the Interior / administrative units (infotujci.si).', 'Ministry of the Interior আর administrative unit (infotujci.si)।');

export const SI_DOCUMENTS: GuideDocument[] = [
  {
    id: 'passport',
    name: b('Passport', 'Passport (পাসপোর্ট)'),
    why: b('Needed for the university application and as your identity document for the residence-permit application.', 'University-র আবেদনে আর residence-permit আবেদনে পরিচয়ের document হিসেবে লাগে।'),
    who: MOI,
    when: b('From the application through the whole residence-permit process.', 'আবেদন থেকে পুরো residence-permit প্রক্রিয়া পর্যন্ত।'),
    where: b('Submitted at the diplomatic mission (if applying abroad) or the administrative unit (if applying in Slovenia).', 'বিদেশে আবেদন করলে diplomatic mission-এ, Slovenia-তে করলে administrative unit-এ জমা দিতে হয়।'),
    prepare: b('Keep it valid for at least three months beyond your intended stay.', 'প্রত্যাশিত থাকার সময়ের চেয়ে অন্তত তিন মাস বেশি valid রাখুন।'),
    groups: ['general', 'visa'],
    sources: [SI_EC_STUDENT],
  },
  {
    id: 'acceptance',
    name: b('Evidence of enrolment / acceptance to study', 'ভর্তি / পড়ার acceptance-এর প্রমাণ'),
    why: b('Proves your purpose of stay for the residence-permit application; issued once your university admits you.', 'Residence-permit আবেদনে আপনার থাকার উদ্দেশ্য প্রমাণ করে; university ভর্তি করার পর ইস্যু হয়।'),
    who: b('The university or faculty you apply to.', 'যে university বা faculty-তে আবেদন করছেন।'),
    when: b('After admission, before you submit the residence-permit application.', 'ভর্তির পর, residence-permit আবেদনের আগে।'),
    where: b('Submitted with the residence-permit application.', 'Residence-permit আবেদনের সঙ্গে জমা দিতে হয়।'),
    prepare: b('An original or certified copy is required; keep a copy for your own records.', 'একটি original বা certified copy লাগে; নিজের কাছে একটি copy রাখুন।'),
    groups: ['general', 'visa'],
    sources: [SI_INFOTUJCI_STUDY],
  },
  {
    id: 'academic',
    name: b('Secondary-school or prior-degree certificates (and recognition decision)', 'Secondary-school বা আগের degree-র সনদ (আর recognition decision)'),
    why: b('University document (before admission): shows your previous education; foreign-issued certificates go through a recognition procedure at the university you apply to.', 'University-র document (ভর্তির আগে): আগের পড়া দেখায়; বিদেশে ইস্যু করা সনদ যে university-তে আবেদন করছেন তার recognition procedure-এর মধ্য দিয়ে যায়।'),
    who: b('The university/faculty you apply to.', 'যে university/faculty-তে আবেদন করছেন।'),
    when: b('With your application, by the university\'s own deadline.', 'University-র নিজস্ব শেষ তারিখের মধ্যে আবেদনের সঙ্গে।'),
    where: b('Uploaded to the national eVŠ e-application portal.', 'জাতীয় eVŠ e-application portal-এ upload করতে হয়।'),
    prepare: b('Correction (14 December 2026): the Hague Apostille Convention has been in force for Bangladesh since 30 March 2025 (HCCH), and Slovenia is not among the states that objected to Bangladesh\'s accession — so a Bangladeshi public document should need an apostille from Bangladesh\'s Ministry of Foreign Affairs, not the old embassy legalisation chain. Still ask your faculty exactly which documents need apostille and court-certified translation into Slovene or English, because faculty practice may lag the law.', 'সংশোধন (14 December 2026): Hague Apostille Convention Bangladesh-এর জন্য 30 March 2025 থেকে কার্যকর (HCCH), আর Bangladesh-এর যোগদানে আপত্তি দেওয়া দেশের মধ্যে Slovenia নেই — তাই Bangladesh-এর public document-এ পুরনো embassy legalisation chain নয়, Bangladesh-এর Ministry of Foreign Affairs-এর apostille লাগার কথা। তবু faculty-কে হুবহু জিজ্ঞাসা করুন কোন document-এ apostille আর Slovene বা English-এ court-certified translation লাগবে, কারণ faculty-র অভ্যাস আইনের পেছনে থাকতে পারে।'),
    groups: ['general', 'program', 'bangladesh'],
    status: 'partly-verified',
    sources: [SI_UM_ADMISSION, SI_HCCH_APOSTILLE],
  },
  {
    id: 'english',
    name: b('English proficiency proof', 'ইংরেজি দক্ষতার প্রমাণ'),
    why: b('University document for English-taught programmes; accepted tests and minimum scores are set by each university/faculty.', 'ইংরেজি-মাধ্যম programme-এর university document; গ্রহণযোগ্য test আর ন্যূনতম score প্রতিটি university/faculty ঠিক করে।'),
    who: b('The university/faculty you apply to.', 'যে university/faculty-তে আবেদন করছেন।'),
    when: b('By the programme\'s deadline.', 'Programme-এর শেষ তারিখের মধ্যে।'),
    where: b('As instructed by the faculty\'s own admissions page.', 'Faculty-র নিজস্ব admissions page-এর নির্দেশ অনুযায়ী।'),
    prepare: b('Not verified as a single national minimum — only a few faculty-specific examples were read; check your own programme.', 'একটি একক জাতীয় ন্যূনতম হিসেবে যাচাই হয়নি — কেবল কিছু faculty-specific উদাহরণ পড়া হয়েছে; আপনার নিজের programme দেখুন।'),
    groups: ['program'],
    status: 'not-verified',
    sources: [SI_UM_ADMISSION],
  },
  {
    id: 'funds',
    name: b('Proof of sufficient means', 'পর্যাপ্ত টাকার প্রমাণ'),
    why: b('Residence-permit requirement: a bank statement, a certified parental statement, or other guarantee showing at least the Slovenian basic minimum income every month of your stay (EUR 507.43/month from 1 March 2026; older official pages still show EUR 484.88/494.09).', 'Residence-permit-এর শর্ত: bank statement, certified parental statement, বা থাকার প্রতিটি মাসের জন্য অন্তত Slovenia-র basic minimum income (1 March 2026 থেকে EUR 507.43/মাস; পুরনো official page-এ এখনো EUR 484.88/494.09 আছে) দেখানো আরেকটি নিশ্চয়তা।'),
    who: MOI,
    when: b('When you submit the application.', 'আবেদন জমার সময়।'),
    where: b('Submitted with the residence-permit application.', 'Residence-permit আবেদনের সঙ্গে জমা দিতে হয়।'),
    prepare: b('A certified and translated written statement from a legally obliged parent is accepted in place of bank statements where your home country\'s law requires parental support.', 'নিজ দেশের আইন অনুযায়ী পিতা-মাতার আইনি সহায়তার বাধ্যবাধকতা থাকলে, bank statement-এর বদলে একটি certified আর translated লিখিত parental statement গ্রহণযোগ্য।'),
    groups: ['visa', 'bangladesh'],
    status: 'partly-verified',
    sources: [SI_INFOTUJCI_STUDY, SI_STUDYIN_VISA],
  },
  {
    id: 'insurance',
    name: b('Health insurance document', 'Health insurance-এর document'),
    why: b('Residence-permit requirement: proof of adequate health insurance covering at least emergency medical services in Slovenia, if you are not already compulsorily insured there.', 'Residence-permit-এর শর্ত: Slovenia-তে compulsory insured না থাকলে, অন্তত emergency medical service কভার করা উপযুক্ত health insurance-এর প্রমাণ।'),
    who: MOI,
    when: b('When you submit the application.', 'আবেদন জমার সময়।'),
    where: b('Submitted with the residence-permit application; exchange students outside bilateral-agreement countries later arrange compulsory insurance at a ZZZS regional office.', 'Residence-permit আবেদনের সঙ্গে জমা দিতে হয়; bilateral-agreement দেশের বাইরের exchange student-রা পরে একটি ZZZS regional office-এ compulsory insurance ঠিক করেন।'),
    prepare: b('Check whether your home cover (EHIC-equivalent or bilateral-agreement form) is accepted, or whether you must join Slovenia\'s compulsory scheme and add commercial insurance for the gap.', 'আপনার নিজ দেশের insurance (EHIC-সমতুল্য বা bilateral-agreement form) গ্রহণযোগ্য কিনা, বা Slovenia-র compulsory scheme-এ যুক্ত হয়ে বাকি অংশের জন্য commercial insurance যুক্ত করতে হবে কিনা দেখুন।'),
    groups: ['visa', 'arrival'],
    status: 'partly-verified',
    sources: [SI_INFOTUJCI_STUDY, SI_STUDYIN_HEALTH],
  },
  {
    id: 'criminal-record',
    name: b('Criminal record document', 'অপরাধমুক্ত থাকার document'),
    why: b('Residence-permit requirement: a certificate from the criminal record of your home country.', 'Residence-permit-এর শর্ত: নিজ দেশের criminal record থেকে একটি সনদ।'),
    who: b('An authority of your home country (Bangladesh).', 'নিজ দেশের (Bangladesh) একটি কর্তৃপক্ষ।'),
    when: b('With the residence-permit application.', 'Residence-permit আবেদনের সঙ্গে।'),
    where: b('Submitted at the diplomatic mission or administrative unit.', 'Diplomatic mission-এ বা administrative unit-এ জমা দিতে হয়।'),
    prepare: b('Study in Slovenia: not older than three months, officially translated into Slovene, and apostilled or certified if applicable. Time it so it is still within three months when you lodge in New Delhi; confirm the exact form with the embassy.', 'Study in Slovenia অনুযায়ী: তিন মাসের বেশি পুরনো নয়, Slovene-এ official translation, আর প্রযোজ্য হলে apostille বা certified। এমনভাবে সময় মেলান যাতে New Delhi-তে জমার সময় তা তিন মাসের মধ্যে থাকে; সঠিক form embassy থেকে নিশ্চিত করুন।'),
    groups: ['visa', 'bangladesh'],
    status: 'partly-verified',
    sources: [SI_INFOTUJCI_STUDY, SI_STUDYIN_VISA],
  },
  {
    id: 'interview',
    name: b('Admission interview (higher-migration-risk countries)', 'ভর্তির interview (higher-migration-risk দেশ)'),
    why: b('A new rule (Higher Education Act, ZVIS-1, from 2025) requires a direct interview with applicants who are citizens of a country whose nationals need a Schengen visa, to assess suitability for the programme; the University of Maribor\'s own page describes this explicitly for its applicants.', 'একটি নতুন নিয়ম (Higher Education Act, ZVIS-1, 2025 থেকে) এমন আবেদনকারীর সাথে সরাসরি interview চায় যিনি Schengen visa লাগে এমন দেশের নাগরিক, programme-এর উপযুক্ততা যাচাই করতে; University of Maribor-এর নিজস্ব page তার আবেদনকারীদের জন্য এটা স্পষ্টভাবে বলে।'),
    who: b('The university/faculty you apply to.', 'যে university/faculty-তে আবেদন করছেন।'),
    when: b('During the application and selection procedure, before a decision is issued.', 'আবেদন আর নির্বাচন প্রক্রিয়ার সময়, decision ইস্যুর আগে।'),
    where: b('At the university/faculty, as scheduled by the admissions office.', 'University/faculty-তে, admissions office-এর ঠিক করা সময়ে।'),
    prepare: b('The fee is set per faculty (University of Nova Gorica charges EUR 30 per programme). Ask your faculty: fee, online or in person, language, and what happens if you fail.', 'Fee প্রতি faculty ঠিক করে (University of Nova Gorica প্রতি programme EUR 30 নেয়)। আপনার faculty-কে জিজ্ঞাসা করুন: fee কত, online না সশরীরে, কোন ভাষায়, আর fail করলে কী হয়।'),
    groups: ['program', 'bangladesh'],
    status: 'partly-verified',
    sources: [SI_UM_ADMISSION],
  },
  {
    id: 'residence-registration',
    name: b('Registration of place of residence', 'থাকার জায়গার registration'),
    why: b('A legal obligation after arrival: register your place of residence at the nearest administrative unit within 3 days of entering Slovenia.', 'পৌঁছানোর পরে একটি আইনি বাধ্যবাধকতা: Slovenia-তে ঢোকার ৩ দিনের মধ্যে কাছের administrative unit-এ থাকার জায়গা register করা।'),
    who: b('The nearest administrative unit.', 'কাছের administrative unit।'),
    when: b('Within 3 days of entering Slovenia.', 'Slovenia-তে ঢোকার ৩ দিনের মধ্যে।'),
    where: b('At the administrative unit for your place of residence.', 'আপনার থাকার জায়গার administrative unit-এ।'),
    prepare: b('Bring proof of your accommodation (rent contract, landlord\'s statement or proof of ownership).', 'থাকার জায়গার প্রমাণ (rent contract, landlord-এর statement, বা ownership-এর প্রমাণ) সাথে আনুন।'),
    groups: ['visa', 'arrival'],
    sources: [SI_EC_STUDENT],
  },
];

// ------------------------------------------------------------------ costs (EUR, never converted)

const APP_FEE: GuideCost = { id: 'application-fee', label: b('Residence-permit fee (first permit)', 'Residence-permit fee (প্রথম permit)'), value: b('EUR 102 at an embassy abroad (the New Delhi route from Bangladesh); in Slovenia EUR 50 + EUR 4.50 application fee + EUR 15.47 card printing = EUR 69.97', 'বিদেশে embassy-তে EUR 102 (Bangladesh থেকে New Delhi পথ); Slovenia-তে EUR 50 + EUR 4.50 application fee + EUR 15.47 card printing = EUR 69.97'), status: 'partly-verified', amount: { value: 69.97, max: 102, currency: 'EUR', period: 'one-time' }, source: SI_STUDYIN_VISA };
const FUNDS: GuideCost = { id: 'funds-living', label: b('Funds to show (per month, not a fee)', 'দেখানোর টাকা (প্রতি মাস, fee নয়)'), value: b('At least EUR 507.43 a month from 1 March 2026 (12 months = EUR 6,089.16); older official pages still show EUR 484.88/494.09 — confirm before lodging', '1 March 2026 থেকে অন্তত মাসে EUR 507.43 (12 মাসে EUR 6,089.16); পুরনো official page-এ এখনো EUR 484.88/494.09 আছে — জমার আগে নিশ্চিত করুন'), status: 'partly-verified', amount: { value: 507.43, currency: 'EUR', period: 'month' }, source: SI_STUDYIN_VISA };
const LIVING: GuideCost = { id: 'living-estimate', label: b('Living costs, Ljubljana (estimate, not a bill)', 'থাকা-খাওয়ার খরচ, Ljubljana (estimate, bill নয়)'), value: b('University of Ljubljana advises at least about EUR 600 a month above tuition; smaller cities (Maribor, Koper, Nova Gorica) are usually cheaper, but no single official figure was verified for them', 'University of Ljubljana tuition-এর বাইরে মাসে অন্তত প্রায় EUR 600 রাখার পরামর্শ দেয়; ছোট শহরে (Maribor, Koper, Nova Gorica) সাধারণত কম, কিন্তু তাদের জন্য একক official অঙ্ক যাচাই হয়নি'), status: 'partly-verified', amount: { value: 600, currency: 'EUR', period: 'month' }, source: SI_UL_LIVING };
const FIRST_YEAR: GuideCost = { id: 'first-year-example', label: b('First year total, Bachelor example (estimate)', 'প্রথম বছর মোট, Bachelor উদাহরণ (estimate)'), value: b('University of Primorska bachelor tuition EUR 2,500–3,850 (2026/27) + permit EUR 102 + living estimate EUR 600×12 = EUR 7,200 → about EUR 9,802–11,152. Outside this (unknown/separate): interview fee, apostille/translation, Indian visa and New Delhi travel, flight, insurance, housing deposit. The EUR 6,089.16 funds proof is not an extra cost added to it.', 'University of Primorska bachelor tuition EUR 2,500–3,850 (2026/27) + permit EUR 102 + থাকা-খাওয়ার estimate EUR 600×12 = EUR 7,200 → প্রায় EUR 9,802–11,152। এর বাইরে (অজানা/আলাদা): interview fee, apostille/translation, Indian visa ও New Delhi যাওয়া, বিমান, insurance, বাসার deposit। EUR 6,089.16 দেখানো প্রমাণ, বাড়তি খরচ নয়।'), status: 'partly-verified', amount: { value: 9802, max: 11152, currency: 'EUR', period: 'year' }, source: SI_UP_TUITION };
const TUITION_BACHELORS: GuideCost = { id: 'tuition', label: b("Tuition — Bachelor's (non-EU, English- or Slovene-taught)", "Tuition — Bachelor's (non-EU, ইংরেজি বা Slovene-মাধ্যম)"), value: b('Typically EUR 2,000–11,000 a year, depending on the programme and institution', 'সাধারণত programme আর institution অনুযায়ী বছরে EUR 2,000–11,000'), status: 'partly-verified', amount: { value: 2000, max: 11000, currency: 'EUR', period: 'year' }, source: SI_STUDYIN_TUITION };
const TUITION_MASTERS: GuideCost = { id: 'tuition', label: b("Tuition — Master's (non-EU, English- or Slovene-taught)", "Tuition — Master's (non-EU, ইংরেজি বা Slovene-মাধ্যম)"), value: b('Typically EUR 2,000–15,000 a year, depending on the programme and institution', 'সাধারণত programme আর institution অনুযায়ী বছরে EUR 2,000–15,000'), status: 'partly-verified', amount: { value: 2000, max: 15000, currency: 'EUR', period: 'year' }, source: SI_STUDYIN_TUITION };
const TUITION_PHD: GuideCost = { id: 'tuition', label: b('Tuition — PhD (non-EU)', 'Tuition — PhD (non-EU)'), value: b('Typically EUR 2,000–6,000 a year, depending on the programme and institution', 'সাধারণত programme আর institution অনুযায়ী বছরে EUR 2,000–6,000'), status: 'partly-verified', amount: { value: 2000, max: 6000, currency: 'EUR', period: 'year' }, source: SI_STUDYIN_TUITION };
const FIRST_YEAR_MASTERS: GuideCost = { id: 'first-year-example-masters', label: b('First year total, Master example (estimate)', 'প্রথম বছর মোট, Master উদাহরণ (estimate)'), value: b('University of Primorska master tuition EUR 2,998–4,400 (2026/27) + permit EUR 102 + living estimate EUR 600×12 = EUR 7,200 → about EUR 10,300–11,702. Outside this (unknown/separate): interview fee, apostille/translation, Indian visa and New Delhi travel, flight, insurance, housing deposit. The EUR 6,089.16 funds proof is not an extra cost added to it.', 'University of Primorska master tuition EUR 2,998–4,400 (2026/27) + permit EUR 102 + থাকা-খাওয়ার estimate EUR 600×12 = EUR 7,200 → প্রায় EUR 10,300–11,702। এর বাইরে (অজানা/আলাদা): interview fee, apostille/translation, Indian visa ও New Delhi যাওয়া, বিমান, insurance, বাসার deposit। EUR 6,089.16 দেখানো প্রমাণ, বাড়তি খরচ নয়।'), status: 'partly-verified', amount: { value: 10300, max: 11702, currency: 'EUR', period: 'year' }, source: SI_UP_TUITION };
const FIRST_YEAR_PHD: GuideCost = { id: 'first-year-example-phd', label: b('First year total, PhD example (estimate)', 'প্রথম বছর মোট, PhD উদাহরণ (estimate)'), value: b('University of Primorska doctoral tuition EUR 1,000–5,800 (2026/27; University of Nova Gorica doctoral EUR 4,000) + permit EUR 102 + living estimate EUR 600×12 = EUR 7,200 → about EUR 8,302–13,102. Outside this (unknown/separate): interview fee, apostille/translation, Indian visa and New Delhi travel, flight, insurance, housing deposit, research costs. The EUR 6,089.16 funds proof is not an extra cost added to it.', 'University of Primorska doctoral tuition EUR 1,000–5,800 (2026/27; University of Nova Gorica doctoral EUR 4,000) + permit EUR 102 + থাকা-খাওয়ার estimate EUR 600×12 = EUR 7,200 → প্রায় EUR 8,302–13,102। এর বাইরে (অজানা/আলাদা): interview fee, apostille/translation, Indian visa ও New Delhi যাওয়া, বিমান, insurance, বাসার deposit, গবেষণার খরচ। EUR 6,089.16 দেখানো প্রমাণ, বাড়তি খরচ নয়।'), status: 'partly-verified', amount: { value: 8302, max: 13102, currency: 'EUR', period: 'year' }, source: SI_UP_TUITION };
const UNVERIFIED: GuideCost[] = [
  LIVING,
  { id: 'rent', label: b('Accommodation', 'বাসাভাড়া'), value: b('Not verified — depends on the city and whether you choose a student dormitory or private housing', 'যাচাই হয়নি — শহর আর student dormitory বা private housing বাছা তার উপর নির্ভর করে'), status: 'not-verified', source: SI_STUDYIN_VISA },
];

// ------------------------------------------------------------------ common sections

const commonTail = () => [
  { id: 'costs', title: b('Costs', 'খরচ'), items: [{ embed: 'costs' as const }, funds('funds')] },
  { id: 'documents', title: b('Documents', 'Documents'), items: [{ embed: 'documents' as const }] },
  {
    id: 'universities',
    title: b('Universities', 'University'),
    items: [
      qa('types', b('Which universities are there?', 'কোন কোন university আছে?'), [b('The examples below are Slovenian universities, listed alphabetically, not ordered by quality. Tuition, entry requirements and scholarships differ at each one — and often at each faculty — so check the official page.', 'নিচের উদাহরণগুলো Slovenian university, বর্ণানুক্রমে, মান অনুযায়ী নয়। Tuition, ভর্তির শর্ত আর scholarship প্রতিটিতে — আর প্রায়ই প্রতিটি faculty-তে — আলাদা, তাই official page দেখুন।')], [SI_STUDYIN_TUITION]),
      { embed: 'universities' as const },
    ],
  },
  { id: 'work', title: b('Working while studying', 'পড়ার সময় কাজ'), items: [work('work')] },
  { id: 'visa', title: b('Residence permit', 'Residence permit'), items: [visa('visa'), extension('extension'), insurance('insurance')] },
  { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [after('after')] },
];

// ------------------------------------------------------------------ Bachelor's

const BACHELORS: DegreeGuide = {
  level: 'bachelors',
  card: b('Apply through the national eVŠ portal · tuition for non-EU students in most cases', 'জাতীয় eVŠ portal-এ আবেদন · বেশিরভাগ ক্ষেত্রে non-EU student-দের tuition লাগে'),
  intro: b(
    "For an English-taught bachelor's in Slovenia you need a secondary-school certificate that qualifies you for higher education (recognised through the university's own recognition procedure), plus the university's (often faculty's) own entrance requirements (an entrance test for some programmes, an English proof for English-taught ones, possibly an admission interview). You apply through the national eVŠ e-application portal within the national application periods, pay tuition (most non-EU students are not exempt), and then apply for a temporary residence permit for studies.",
    "Slovenia-তে ইংরেজি-মাধ্যম bachelor's-এর জন্য লাগে উচ্চশিক্ষার যোগ্যতা দেয় এমন secondary-school সনদ (university-র নিজস্ব recognition procedure-এর মাধ্যমে স্বীকৃত), সঙ্গে university-র (প্রায়ই faculty-র) নিজস্ব ভর্তির শর্ত (কিছু programme-এ entrance test, ইংরেজি-মাধ্যমে English প্রমাণ, সম্ভবত একটি ভর্তির interview)। জাতীয় আবেদনের সময়ের মধ্যে জাতীয় eVŠ e-application portal-এ আবেদন করতে হয়, tuition দিতে হয় (অধিকাংশ non-EU student exempt নন), আর তারপর পড়ার জন্য temporary residence permit-এর আবেদন করতে হয়।",
  ),
  costs: { official: [APP_FEE, FUNDS], estimates: [TUITION_BACHELORS, FIRST_YEAR, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Most asked: requirements and HSC', 'সবচেয়ে বেশি জিজ্ঞাসা: শর্ত আর HSC'),
      items: [
        qa(
          'requirements',
          b("What do you need to study a Bachelor's in Slovenia from Bangladesh?", "Bangladesh থেকে Slovenia-তে Bachelor's পড়তে কী কী লাগে?"),
          [b('A secondary-school certificate that qualifies you for higher education, a recognition decision for that certificate from the university\'s recognition procedure, the university/faculty\'s own entrance requirements (possibly an entrance test or an admission interview, since Bangladesh is a country whose nationals need a Schengen visa), an English-proficiency proof for English-taught programmes, tuition paid once admitted, proof of sufficient funds, insurance, and a temporary residence permit for studies lodged in New Delhi (EUR 102; there is no Dhaka desk for it).', 'উচ্চশিক্ষার যোগ্যতা দেয় এমন secondary-school সনদ, university-র recognition procedure থেকে সেই সনদের recognition decision, university/faculty-র নিজস্ব ভর্তির শর্ত (সম্ভবত একটি entrance test বা ভর্তির interview, কারণ Bangladesh Schengen visa লাগে এমন দেশ), ইংরেজি-মাধ্যম programme-এর জন্য English-proficiency-র প্রমাণ, ভর্তির পর tuition দেওয়া, পর্যাপ্ত টাকার প্রমাণ, insurance, আর New Delhi-তে জমা দেওয়া পড়ার temporary residence permit (EUR 102; ঢাকায় এর কোনো desk নেই)।'), CHECK_UNI],
          [SI_UM_ADMISSION, SI_INFOTUJCI_STUDY],
          { status: 'partly-verified' },
        ),
        qa(
          'hsc',
          b("Can you go straight into a Bachelor's after HSC?", "HSC শেষ করে কি সরাসরি Bachelor's-এ যাওয়া যায়?"),
          [b('Not verified yet for Bangladesh specifically (14 December 2026): universities ask for completed secondary education with a recognised national exit exam and a recognition decision for certificates issued abroad, but no official page read says how the Bangladeshi HSC (12 years) is assessed, what grade conversion is used, or whether a foundation year is needed. English-taught bachelor choice is also narrow — most bachelor teaching is in Slovene; one widely-known example of an English bachelor’s is Business and Economics at the University of Ljubljana. What you do now: before paying any fee, email the faculty with your HSC year, GPA and subjects and ask exactly: (1) Does Bangladeshi HSC qualify me directly for this programme? (2) How is my GPA converted? (3) Do I need a foundation year or extra exams? Keep the written reply.', 'Bangladesh-এর জন্য নির্দিষ্টভাবে এখনো যাচাই হয়নি (14 December 2026): university-গুলো স্বীকৃত জাতীয় exit exam-সহ সম্পন্ন secondary education আর বিদেশে ইস্যু করা সনদের recognition decision চায়, কিন্তু পড়া কোনো official page-এ বলা নেই Bangladesh-এর HSC (12 বছর) কীভাবে মূল্যায়ন হয়, grade conversion কী, বা foundation year লাগে কিনা। English-taught bachelor-এর পছন্দও কম — অধিকাংশ bachelor পড়ানো Slovene-এ; সবচেয়ে পরিচিত English bachelor University of Ljubljana-তে Business and Economics। আপনি এখন যা করবেন: কোনো fee দেওয়ার আগে HSC-র বছর, GPA আর বিষয়সহ faculty-কে email করে হুবহু জিজ্ঞাসা করুন: (1) এই programme-এ Bangladesh-এর HSC দিয়ে সরাসরি ভর্তি হওয়া যাবে কি? (2) আমার GPA কীভাবে convert হবে? (3) Foundation year বা বাড়তি exam লাগবে কি? লিখিত উত্তর রেখে দিন।')],
          [SI_UM_ADMISSION],
          { status: 'not-verified' },
        ),
      ],
    },
    { id: 'apply', title: b('Applying', 'আবেদন'), items: [apply('process')] },
    {
      id: 'language',
      title: b('English and Slovene', 'ইংরেজি আর Slovene'),
      items: [
        qa(
          'english',
          b("How much IELTS do you need for a Bachelor's in Slovenia?", "Slovenia-তে Bachelor's-এ IELTS কত লাগে?"),
          [b('There is no single national IELTS minimum; each faculty sets its own. Examples read: University of Maribor Faculty of Logistics English programme — B2 English; University of Ljubljana Business and Economics (English) — B2 English (for example TOEFL iBT 72–93 or schooling in English). Slovene-taught programmes usually need Slovene B2. Safe planning target if you have not chosen a faculty: IELTS 6.0, and confirm the exact test, score and validity with the faculty in writing — an IELTS figure from an agent is not a rule.', 'একক জাতীয় IELTS ন্যূনতম নেই; প্রতিটি faculty নিজেরটা ঠিক করে। পড়া উদাহরণ: University of Maribor Faculty of Logistics-এর English programme — B2 English; University of Ljubljana Business and Economics (English) — B2 English (যেমন TOEFL iBT 72–93 বা English-এ পড়াশোনা)। Slovene-taught programme-এ সাধারণত Slovene B2 লাগে। Faculty না বাছলে নিরাপদ পরিকল্পনার লক্ষ্য: IELTS 6.0, আর সঠিক test, score ও মেয়াদ faculty থেকে লিখিতভাবে নিশ্চিত করুন — agent-এর বলা IELTS অঙ্ক কোনো নিয়ম নয়।'), CHECK_UNI],
          [SI_UM_ADMISSION],
          { status: 'partly-verified' },
        ),
      ],
    },
    {
      id: 'tuition',
      title: b('Tuition and scholarships', 'Tuition আর scholarship'),
      items: [
        qa(
          'tuition',
          b("How much is a Bachelor's in Slovenia?", "Slovenia-তে Bachelor's-এ খরচ কত?"),
          [b('Non-EU/EEA students without permanent residence in Slovenia pay tuition in most cases for full-time bachelor\'s programmes: Study in Slovenia states a typical range of EUR 2,000–11,000 a year depending on the programme and institution. Tuition is waived for EU/EEA/Switzerland/Norway/Iceland/Liechtenstein citizens, citizens of Bosnia and Herzegovina, North Macedonia, Montenegro, Kosovo and Serbia (bilateral agreement), permanent residents who are tax residents of Slovenia, people with international/temporary protection, CMEPIUS/Ad Futura scholarship holders, and exchange students — none of which applies to a Bangladeshi degree-seeking applicant on the facts read. Concrete 2026/27 examples: University of Primorska bachelor EUR 2,500–3,850/year, University of Nova Gorica EUR 2,800–3,500/year; some Ljubljana programmes (for example Medicine, Music) can exceed the national EUR 11,000 upper range, so the faculty price list for your programme is the only safe figure.', 'Slovenia-তে স্থায়ী বসবাস না থাকা non-EU/EEA student-রা বেশিরভাগ ক্ষেত্রে full-time bachelor\'s programme-এর tuition দেন: Study in Slovenia বলে programme আর institution অনুযায়ী সাধারণ range বছরে EUR 2,000–11,000। EU/EEA/Switzerland/Norway/Iceland/Liechtenstein নাগরিক, Bosnia and Herzegovina, North Macedonia, Montenegro, Kosovo আর Serbia-র নাগরিক (bilateral agreement), Slovenia-র tax resident permanent resident, international/temporary protection পাওয়া মানুষ, CMEPIUS/Ad Futura scholarship holder, আর exchange student-দের জন্য tuition মাফ — পড়া তথ্য অনুযায়ী এর কোনোটিই Bangladesh-এর degree-seeking আবেদনকারীর জন্য প্রযোজ্য নয়। 2026/27-এর নির্দিষ্ট উদাহরণ: University of Primorska bachelor বছরে EUR 2,500–3,850, University of Nova Gorica বছরে EUR 2,800–3,500; Ljubljana-র কিছু programme (যেমন Medicine, Music) জাতীয় range-এর উপরের EUR 11,000 ছাড়াতে পারে, তাই আপনার programme-এর faculty price list-ই একমাত্র নিরাপদ অঙ্ক।')],
          [SI_STUDYIN_TUITION, SI_UL_TUITION],
          { kind: 'estimate', status: 'partly-verified' },
        ),
        scholarships('scholarships'),
      ],
    },
    ...commonTail(),
  ],
};

// ------------------------------------------------------------------ Master's

const MASTERS: DegreeGuide = {
  level: 'masters',
  card: b("Bachelor's needed · the main foreign-nationals scholarship (Ad Futura) does not name Bangladesh", "Bachelor's লাগে · মূল বিদেশি-নাগরিক scholarship (Ad Futura)-তে Bangladesh নেই"),
  intro: b(
    "A Slovenian master's needs a recognised bachelor's degree plus the university/faculty's own requirements. Each university applies through the same national eVŠ portal but sets its own tuition for non-exempt students (typically EUR 2,000–15,000 a year by programme). The Ad Futura scholarship for foreign nationals, run by the Public Scholarship, Development, Disability and Maintenance Fund of the Republic of Slovenia, covers postgraduate study but is explicitly restricted to nationals of Western Balkan states — it does not name Bangladesh.",
    "Slovenia-র master's-এ লাগে স্বীকৃত bachelor's degree সঙ্গে university/faculty-র নিজস্ব শর্ত। প্রতিটি university একই জাতীয় eVŠ portal-এ আবেদন করায়, কিন্তু exempt না থাকা student-দের নিজস্ব tuition ঠিক করে (সাধারণত programme অনুযায়ী বছরে EUR 2,000–15,000)। বিদেশি নাগরিকদের জন্য Ad Futura scholarship, যা Public Scholarship, Development, Disability and Maintenance Fund of the Republic of Slovenia চালায়, postgraduate পড়া কভার করে কিন্তু স্পষ্টভাবে Western Balkan states-এর নাগরিকদের জন্য সীমিত — এতে Bangladesh নেই।",
  ),
  costs: { official: [APP_FEE, FUNDS], estimates: [TUITION_MASTERS, FIRST_YEAR_MASTERS, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'bachelor',
          b("What do you need for a Master's in Slovenia?", "Slovenia-তে Master's-এ কী লাগে?"),
          [b("Not verified yet: how a Bangladeshi bachelor's degree is assessed for access to a Slovenian master's programme was not read on an official page (14 December 2026). A bachelor's degree (or equivalent) recognised through the university's recognition procedure as giving access to the programme is required, plus the university/faculty's own requirements (English proof, sometimes an entrance test or interview). Email the faculty with your university, CGPA and transcript and ask whether it qualifies directly and how grades convert, before paying any fee.", "এখনো যাচাই হয়নি: Bangladesh-এর bachelor's degree Slovenia-র master's programme-এ ভর্তির জন্য কীভাবে মূল্যায়ন হয়, তা কোনো official page-এ পড়া হয়নি (14 December 2026)। University-র recognition procedure-এর মাধ্যমে programme-এর যোগ্যতা দেয় বলে স্বীকৃত bachelor's degree (বা সমমান) লাগে, সঙ্গে university/faculty-র নিজস্ব শর্ত (English প্রমাণ, কখনো entrance test বা interview)। Fee দেওয়ার আগে university, CGPA আর transcript-সহ faculty-কে email করে জিজ্ঞাসা করুন সরাসরি যোগ্য কিনা আর grade কীভাবে convert হয়।"), CHECK_UNI],
          [SI_UM_ADMISSION],
          { status: 'not-verified' },
        ),
      ],
    },
    { id: 'apply', title: b('Applying', 'আবেদন'), items: [apply('process')] },
    {
      id: 'language',
      title: b('English and IELTS', 'ইংরেজি আর IELTS'),
      items: [
        qa(
          'english',
          b("How much IELTS do you need for a Master's?", "Master's-এ IELTS কত লাগে?"),
          [b('No single national minimum; each faculty sets its own. Example read: University of Ljubljana School of Economics and Business master programmes ask B2 English (IELTS 6 / TOEFL iBT 79 in the listing read). Safe planning target: IELTS 6.0–6.5, confirmed with your faculty in writing.', 'একক জাতীয় ন্যূনতম নেই; প্রতিটি faculty নিজেরটা ঠিক করে। পড়া উদাহরণ: University of Ljubljana School of Economics and Business-এর master programme-এ B2 English লাগে (পড়া listing-এ IELTS 6 / TOEFL iBT 79)। নিরাপদ পরিকল্পনার লক্ষ্য: IELTS 6.0–6.5, faculty থেকে লিখিতভাবে নিশ্চিত করে।'), CHECK_UNI],
          [SI_UM_ADMISSION],
          { status: 'partly-verified' },
        ),
      ],
    },
    {
      id: 'tuition',
      title: b('Tuition and scholarships', 'Tuition আর scholarship'),
      items: [
        qa(
          'tuition',
          b("How much is a Master's in Slovenia?", "Slovenia-তে Master's-এ খরচ কত?"),
          [b("Study in Slovenia states a typical master's tuition range of EUR 2,000–15,000 a year depending on the programme and institution, for non-exempt (including Bangladeshi) students. The same exemption list as bachelor's level applies, and none of it covers a Bangladeshi applicant on the facts read.", "Study in Slovenia বলে non-exempt (Bangladesh-সহ) student-দের জন্য master's tuition-এর সাধারণ range programme আর institution অনুযায়ী বছরে EUR 2,000–15,000। Bachelor's level-এর একই exemption তালিকা এখানেও প্রযোজ্য, আর পড়া তথ্য অনুযায়ী এর কোনোটিই Bangladesh-এর আবেদনকারীর জন্য কভার করে না।")],
          [SI_STUDYIN_TUITION, SI_UL_TUITION],
          { kind: 'estimate', status: 'partly-verified' },
        ),
        scholarships('scholarships'),
      ],
    },
    ...commonTail(),
  ],
};

// ------------------------------------------------------------------ PhD

const PHD: DegreeGuide = {
  level: 'phd',
  card: b('A recognised master\'s needed · doctoral tuition typically EUR 2,000–6,000/year', 'স্বীকৃত master\'s লাগে · doctoral tuition সাধারণত বছরে EUR 2,000–6,000'),
  intro: b(
    "A Slovenian PhD needs a recognised master's degree. Doctoral tuition for non-exempt students typically runs EUR 2,000–6,000 a year, by programme and institution. The Ad Futura scholarship for foreign nationals can cover doctoral study, but only for nationals of Western Balkan states — not Bangladesh. Admission, supervision and funding are otherwise arranged with each university's own doctoral school.",
    "Slovenia-র PhD-তে লাগে স্বীকৃত master's degree। Non-exempt student-দের doctoral tuition সাধারণত programme আর institution অনুযায়ী বছরে EUR 2,000–6,000। বিদেশি নাগরিকদের জন্য Ad Futura scholarship doctoral পড়া কভার করতে পারে, কিন্তু শুধু Western Balkan states-এর নাগরিকদের জন্য — Bangladesh-এর জন্য নয়। ভর্তি, supervision আর funding অন্যথায় প্রতিটি university-র নিজস্ব doctoral school-এর সঙ্গে ঠিক হয়।",
  ),
  costs: { official: [APP_FEE, FUNDS], estimates: [TUITION_PHD, FIRST_YEAR_PHD, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'position',
          b('How do you get a PhD in Slovenia?', 'Slovenia-তে কীভাবে PhD পাওয়া যায়?'),
          [
            b('You need a recognised master\'s degree. Apply through the national eVŠ portal to a university\'s own doctoral school; entry requirements, application rounds and supervisor arrangements beyond the general admission rules are set by each university\'s own doctoral school and were not verified here as general rules. Bangladeshi applicants are not eligible for the Ad Futura foreign-nationals scholarship, which is limited to Western Balkan states.', 'লাগে স্বীকৃত master\'s degree। জাতীয় eVŠ portal-এর মাধ্যমে university-র নিজস্ব doctoral school-এ আবেদন করুন; সাধারণ ভর্তির নিয়মের বাইরে ভর্তির শর্ত, আবেদনের সময় আর supervisor-এর ব্যবস্থা প্রতিটি university-র নিজস্ব doctoral school ঠিক করে, সাধারণ নিয়ম হিসেবে এখানে যাচাই হয়নি। Bangladesh-এর আবেদনকারীরা Ad Futura foreign-nationals scholarship-এর জন্য যোগ্য নন, যা Western Balkan states-এর জন্য সীমিত।'),
            CHECK_UNI,
          ],
          [SI_SRIPS_ADFUTURA, SI_UM_ADMISSION],
          { status: 'partly-verified' },
        ),
      ],
    },
    {
      id: 'language',
      title: b('English and IELTS', 'ইংরেজি আর IELTS'),
      items: [
        qa(
          'english',
          b('How much IELTS do you need for a PhD?', 'PhD-তে IELTS কত লাগে?'),
          [b('Not verified yet as a general rule: each university\'s doctoral school states its own English requirement.', 'সাধারণ নিয়ম হিসেবে এখনো যাচাই হয়নি: প্রতিটি university-র doctoral school নিজের ইংরেজি শর্ত দেয়।')],
          [SI_UM_ADMISSION],
          { status: 'not-verified' },
        ),
      ],
    },
    ...commonTail(),
  ],
};

// ------------------------------------------------------------------ the country

export const SI_GUIDE: CountryGuide = {
  code: 'SI',
  checkedAt: SI_READ,
  sourcesPerSection: true,
  intro: b(
    "Slovenia (EU/Schengen) in one picture, checked 14 December 2026: apply through the national eVŠ portal, normally in a February–March first round (the 2027/28 call was not yet published; University of Nova Gorica already lists 18 February–18 March 2027). Bangladeshi applicants must also pass a mandatory suitability interview. There is no Slovenian embassy in Dhaka and the Swedish Embassy/VFS in Dhaka handles only short-stay Schengen (C) visas for Slovenia — the study residence permit (EUR 102) is lodged in person at the Slovenian Embassy in New Delhi, so plan the Indian trip and apply 3–6 months before arrival. Show funds of EUR 507.43 a month (12 months = EUR 6,089.16; older official pages still show EUR 484.88/494.09, and a draft law could raise the amount). Tuition for Bangladeshi students: national range EUR 2,000–11,000/year bachelor, with 2026/27 examples Primorska EUR 2,500–3,850 and Nova Gorica EUR 2,800–3,500; living in Ljubljana at least about EUR 600/month (estimate). First-year example about EUR 9,802–11,152 before travel/insurance/interview costs. No Slovenian government scholarship open to Bangladesh was found: Ad Futura is Western Balkan postgraduate only and CMEPIUS bilateral stays do not list Bangladesh. Student work minimum EUR 8.98 gross/hour from 5 February 2026, with 22.5% tax prepayment that Bangladeshis likely cannot reclaim (no treaty found). After graduating, a one-time 9-month job-seeking permit (no work right itself). Family reunification normally only after one year of residence (a draft would make it three). Apostille now works for Bangladeshi documents (in force 30 March 2025; Slovenia did not object).",
    "Slovenia (EU/Schengen) এক নজরে, 14 December 2026-এ যাচাই: জাতীয় eVŠ portal-এ আবেদন, সাধারণত February–March প্রথম round-এ (2027/28 call তখনো প্রকাশিত হয়নি; University of Nova Gorica ইতিমধ্যে 18 February–18 March 2027 দিয়েছে)। Bangladesh-এর আবেদনকারীকে বাধ্যতামূলক suitability interview-তেও পাস করতে হয়। ঢাকায় Slovenia-র embassy নেই, আর ঢাকায় Swedish Embassy/VFS Slovenia-র হয়ে শুধু short-stay Schengen (C) visa দেখে — পড়ার residence permit (EUR 102) New Delhi-তে Slovenian Embassy-তে সশরীরে জমা দিতে হয়, তাই India যাওয়ার পরিকল্পনা করুন আর পৌঁছানোর 3–6 মাস আগে আবেদন করুন। টাকা দেখান মাসে EUR 507.43 (12 মাসে EUR 6,089.16; পুরনো official page-এ এখনো EUR 484.88/494.09 আছে, আর খসড়া আইনে অঙ্ক বাড়তে পারে)। Bangladesh-এর student-দের tuition: জাতীয় range bachelor-এ বছরে EUR 2,000–11,000, 2026/27 উদাহরণ Primorska EUR 2,500–3,850 আর Nova Gorica EUR 2,800–3,500; Ljubljana-তে থাকা-খাওয়া মাসে অন্তত প্রায় EUR 600 (estimate)। প্রথম বছর উদাহরণ প্রায় EUR 9,802–11,152, যাওয়া/insurance/interview খরচ ছাড়া। Bangladesh-এর জন্য খোলা Slovenian সরকারের scholarship পাওয়া যায়নি: Ad Futura শুধু Western Balkan postgraduate, আর CMEPIUS bilateral stay-র তালিকায় Bangladesh নেই। Student work-এর ন্যূনতম 5 February 2026 থেকে ঘণ্টায় EUR 8.98 gross, সাথে 22.5% tax prepayment যা Bangladeshi-রা সম্ভবত ফেরত পাবেন না (treaty পাওয়া যায়নি)। পড়া শেষে একবারের 9-মাসের job-seeking permit (নিজে কাজের অধিকার নয়)। পরিবার আনা সাধারণত এক বছর থাকার পর (খসড়ায় তিন বছর হতে পারে)। Bangladesh-এর document-এ এখন apostille চলবে (30 March 2025 থেকে কার্যকর; Slovenia আপত্তি দেয়নি)।",
  ),
  overview: [
    qa(
      'mistakes',
      b('Which mistakes should you avoid?', 'কোন ভুলগুলো এড়াবেন?'),
      [b('Points from the official sources:', 'Official source থেকে:')],
      [SI_INFOTUJCI_STUDY, SI_STUDYIN_TUITION, SI_SRIPS_ADFUTURA, SI_STUDYIN_WORK, SI_SWEDEN_DHAKA, SI_HCCH_APOSTILLE],
      {
        kind: 'guidance',
        list: [
          b('Assuming Slovenia issues a long-stay "visa D" to degree-seeking students — it only issues that visa to mobile/exchange students on programmes up to two semesters; degree-seekers need the temporary residence permit for studies instead.', 'ধরে নেওয়া যে Slovenia degree-seeking student-দের long-stay "visa D" দেয় — এটা শুধু দুই সেমিস্টার পর্যন্ত mobile/exchange student-দের দেয়; degree-seeker-দের বদলে পড়ার জন্য temporary residence permit লাগে।'),
          b('Assuming tuition is free everywhere in Slovenia like it is for EU citizens — most non-EU/EEA students, Bangladesh included, pay tuition (typically EUR 2,000–11,000/year for a bachelor\'s).', 'ধরে নেওয়া যে EU নাগরিকদের মতো Slovenia-তে সবার জন্য tuition বিনামূল্যে — Bangladesh-সহ অধিকাংশ non-EU/EEA student tuition দেন (bachelor\'s-এর জন্য সাধারণত বছরে EUR 2,000–11,000)।'),
          b('Assuming the Ad Futura scholarship (Slovenia\'s main foreign-nationals scholarship) is open to any developing country — it is explicitly limited to Western Balkan states and does not name Bangladesh.', 'ধরে নেওয়া যে Ad Futura scholarship (Slovenia-র মূল বিদেশি-নাগরিক scholarship) কোনো developing country-র জন্য খোলা — এটা স্পষ্টভাবে Western Balkan states-এর জন্য সীমিত আর Bangladesh-কে নামে না।'),
          b('Forgetting that Bangladesh is a country whose nationals need a Schengen visa, which (at the University of Maribor, confirmed on its own page) triggers a mandatory admission interview under the 2025 Higher Education Act.', 'ভুলে যাওয়া যে Bangladesh এমন একটি দেশ যার নাগরিকদের Schengen visa লাগে, যা (University of Maribor-এ, এর নিজস্ব page-এ নিশ্চিত) 2025 Higher Education Act-এর অধীনে একটি বাধ্যতামূলক ভর্তির interview তৈরি করে।'),
          b('Missing the 3-day deadline to register your place of residence at the administrative unit after entering Slovenia.', 'Slovenia-তে ঢোকার পর administrative unit-এ থাকার জায়গা register করার 3-দিনের শেষ তারিখ মিস করা।'),
          b('Believing an agent who says the study permit can be finished in Dhaka — Sweden/VFS Dhaka handles only short-stay Schengen (C) visas for Slovenia; the study residence permit is lodged in New Delhi (confirm in writing with the embassy).', 'Agent-এর কথা বিশ্বাস করা যে পড়ার permit ঢাকায় শেষ করা যাবে — Sweden/VFS Dhaka Slovenia-র হয়ে শুধু short-stay Schengen (C) visa দেখে; পড়ার residence permit New Delhi-তে জমা দিতে হয় (embassy থেকে লিখিতভাবে নিশ্চিত করুন)।'),
          b('Budgeting with the old funds figures EUR 484.88/494.09 a month — plan with EUR 507.43 a month and ask about the draft increase before lodging.', 'পুরনো funds অঙ্ক মাসে EUR 484.88/494.09 ধরে বাজেট করা — মাসে EUR 507.43 ধরে পরিকল্পনা করুন আর জমার আগে খসড়া বাড়তির কথা জিজ্ঞাসা করুন।'),
          b('Paying for the old embassy legalisation chain — apostille has applied to Bangladesh since 30 March 2025 and Slovenia did not object; ask the faculty which documents need apostille/translation.', 'পুরনো embassy legalisation chain-এর জন্য টাকা দেওয়া — 30 March 2025 থেকে Bangladesh-এ apostille চলছে আর Slovenia আপত্তি দেয়নি; কোন document-এ apostille/translation লাগবে faculty-কে জিজ্ঞাসা করুন।'),
        ],
      },
    ),
  ],
  faqs: [
    qa('requirements', b("What do you need to study a Bachelor's in Slovenia from Bangladesh?", "Bangladesh থেকে Slovenia-তে Bachelor's পড়তে কী কী লাগে?"), [b('A secondary-school certificate that qualifies you for higher education and its recognition decision, the university/faculty\'s own entrance requirements (possibly an entrance test or an admission interview, since Bangladesh needs a Schengen visa), an English proof for English-taught programmes, tuition paid once admitted, proof of sufficient funds, insurance, and a temporary residence permit for studies lodged in New Delhi (EUR 102).', 'উচ্চশিক্ষার যোগ্যতা দেয় এমন secondary-school সনদ আর তার recognition decision, university/faculty-র নিজস্ব ভর্তির শর্ত (সম্ভবত entrance test বা ভর্তির interview, কারণ Bangladesh-এর Schengen visa লাগে), ইংরেজি-মাধ্যম programme-এর জন্য English প্রমাণ, ভর্তির পর tuition দেওয়া, পর্যাপ্ত টাকার প্রমাণ, insurance, আর New Delhi-তে জমা দেওয়া পড়ার temporary residence permit (EUR 102)।')], [SI_UM_ADMISSION, SI_INFOTUJCI_STUDY], { status: 'partly-verified' }),
    qa('hsc', b("Can you go straight into a Bachelor's after HSC?", "HSC শেষ করে কি সরাসরি Bachelor's-এ যাওয়া যায়?"), [b('Not verified yet for Bangladesh specifically (14 December 2026): a recognised national exit exam and a recognition decision are required, but no official page read says how Bangladeshi HSC is assessed or converted. Email the faculty your HSC year/GPA/subjects and ask whether HSC qualifies directly, how GPA converts, and whether a foundation year is needed — before paying any fee.', 'Bangladesh-এর জন্য নির্দিষ্টভাবে এখনো যাচাই হয়নি (14 December 2026): স্বীকৃত জাতীয় exit exam আর recognition decision লাগে, কিন্তু পড়া কোনো official page-এ বলা নেই Bangladesh-এর HSC কীভাবে মূল্যায়ন বা convert হয়। HSC-র বছর/GPA/বিষয়সহ faculty-কে email করে জিজ্ঞাসা করুন HSC দিয়ে সরাসরি হবে কিনা, GPA কীভাবে convert হয়, foundation year লাগবে কিনা — কোনো fee দেওয়ার আগে।')], [SI_UM_ADMISSION], { status: 'not-verified' }),
    qa('cost', b('How much does it cost to study in Slovenia?', 'Slovenia-তে পড়াশোনার খরচ কত?'), [b('Non-EU students, Bangladesh included, typically pay EUR 2,000–11,000 a year for a bachelor\'s, EUR 2,000–15,000 for a master\'s and EUR 2,000–6,000 for a PhD, by programme and institution. Examples 2026/27: Primorska bachelor EUR 2,500–3,850, Nova Gorica EUR 2,800–3,500. Funds to show EUR 507.43/month (EUR 6,089.16 for 12 months), permit EUR 102 in New Delhi, living Ljubljana at least about EUR 600/month (estimate). First-year example about EUR 9,802–11,152 before travel, insurance and interview costs.', 'Bangladesh-সহ non-EU student-রা সাধারণত bachelor\'s-এর জন্য বছরে EUR 2,000–11,000, master\'s-এর জন্য EUR 2,000–15,000, আর PhD-র জন্য EUR 2,000–6,000 দেন, programme আর institution অনুযায়ী। 2026/27 উদাহরণ: Primorska bachelor EUR 2,500–3,850, Nova Gorica EUR 2,800–3,500। দেখানোর টাকা মাসে EUR 507.43 (12 মাসে EUR 6,089.16), New Delhi-তে permit EUR 102, Ljubljana-তে থাকা-খাওয়া মাসে অন্তত প্রায় EUR 600 (estimate)। প্রথম বছর উদাহরণ প্রায় EUR 9,802–11,152, যাওয়া, insurance আর interview খরচ ছাড়া।')], [SI_STUDYIN_TUITION, SI_INFOTUJCI_STUDY], { status: 'partly-verified' }),
    qa('ielts', b('How much IELTS do you need for Slovenia?', 'Slovenia-তে IELTS কত লাগে?'), [b('No single national minimum; each faculty sets its own (examples: B2 English; Ljubljana SEB master IELTS 6 in the listing read). Safe planning target IELTS 6.0–6.5, confirmed with your faculty in writing.', 'একক জাতীয় ন্যূনতম নেই; প্রতিটি faculty নিজেরটা ঠিক করে (উদাহরণ: B2 English; পড়া listing-এ Ljubljana SEB master-এ IELTS 6)। নিরাপদ পরিকল্পনার লক্ষ্য IELTS 6.0–6.5, faculty থেকে লিখিতভাবে নিশ্চিত করে।')], [SI_UM_ADMISSION], { status: 'partly-verified' }),
    qa('visa', b('What do you need for the residence permit?', 'Residence permit-এর জন্য কী কী লাগে?'), [b('Decision on acceptance, proof of funds EUR 507.43/month, health insurance covering at least emergency care, criminal-record certificate not older than three months with Slovene translation and apostille if applicable, photo and passport. Lodge in person in New Delhi (EUR 102) — Dhaka Sweden/VFS is short-stay C only. Apply 3–6 months before arrival and confirm appointment, Indian visa and payment method with the embassy in writing first.', 'Decision on acceptance, মাসে EUR 507.43 টাকার প্রমাণ, অন্তত emergency care কভার করা health insurance, তিন মাসের বেশি পুরনো নয় এমন criminal-record certificate Slovene translation আর প্রযোজ্য হলে apostille-সহ, photo আর passport। New Delhi-তে সশরীরে জমা দিন (EUR 102) — ঢাকায় Sweden/VFS শুধু short-stay C-র জন্য। পৌঁছানোর 3–6 মাস আগে আবেদন করুন আর আগে appointment, Indian visa ও payment পদ্ধতি embassy থেকে লিখিতভাবে নিশ্চিত করুন।')], [SI_INFOTUJCI_STUDY], { status: 'partly-verified' }),
    qa('work', b('Can you work while studying in Slovenia?', 'Slovenia-তে পড়ার পাশাপাশি কাজ করা যায়?'), [b('Yes, through Student Service agencies (napotnica referral). Minimum EUR 8.98 gross/hour from 5 February 2026. Net example (estimate): EUR 8.98 − 13.95% pension = EUR 7.73, minus 22.5% tax prepayment on the gross (EUR 2.02) leaves about EUR 5.71/hour in hand (about EUR 343 for 60 hours/month); with the older 15.5% pension figure it would be about EUR 5.57/hour. The 22.5% is likely not refundable for Bangladeshis (no treaty found). No student weekly hours cap is published on official pages read — agent figures are unverified.', 'হ্যাঁ, Student Service agency-র মাধ্যমে (napotnica referral)। 5 February 2026 থেকে ন্যূনতম ঘণ্টায় EUR 8.98 gross। Net উদাহরণ (estimate): EUR 8.98 − 13.95% pension = EUR 7.73, gross-এর ওপর 22.5% tax prepayment (EUR 2.02) বাদ দিলে হাতে থাকে ঘণ্টায় প্রায় EUR 5.71 (মাসে 60 ঘণ্টায় প্রায় EUR 343); পুরনো 15.5% pension অঙ্কে হতো ঘণ্টায় প্রায় EUR 5.57। 22.5% Bangladeshi-দের জন্য সম্ভবত ফেরত নয় (treaty পাওয়া যায়নি)। পড়া official page-এ student-দের সাপ্তাহিক ঘণ্টার সীমা প্রকাশিত নেই — agent-এর অঙ্ক অযাচাই।')], [SI_STUDYIN_WORK], { status: 'partly-verified' }),
    qa('scholarships', b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'), [b('Not from Ad Futura, Slovenia\'s main foreign-nationals scholarship: its own official page restricts it to nationals of Western Balkan states for postgraduate study, and Bangladesh is not named as eligible. No other verified Slovenian government scholarship open to Bangladeshi students was found on the official pages read.', 'Ad Futura, Slovenia-র মূল বিদেশি-নাগরিক scholarship থেকে না: এর নিজস্ব official page একে postgraduate পড়ার জন্য Western Balkan states-এর নাগরিকদের জন্য সীমিত করে, আর Bangladesh-কে যোগ্য বলে নামে না। Bangladesh-এর student-দের জন্য খোলা অন্য কোনো যাচাই করা Slovenian সরকারের scholarship পড়া official page-এ পাওয়া যায়নি।')], [SI_SRIPS_ADFUTURA]),
    qa('after', b('Can you stay in Slovenia after graduating?', 'পড়া শেষে Slovenia-তে থাকা যায়?'), [b('Yes: a 9-month residence permit (not extendable) to look for work or start a business, for those who completed Slovenian tertiary studies within the last two years; it does not itself allow you to work, and you must apply in person before your current permit expires.', 'হ্যাঁ: যারা শেষ দুই বছরে Slovenia-তে tertiary পড়া শেষ করেছেন তাদের জন্য কাজ খোঁজা বা ব্যবসা শুরুর জন্য ৯-মাসের residence permit (extend করা যায় না); এটা নিজে কাজের অনুমতি দেয় না, আর বর্তমান permit শেষ হওয়ার আগে সশরীরে আবেদন করতে হয়।')], [SI_INFOTUJCI_JOBSEEKER]),
    qa('funds', b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'), [b('EUR 507.43 a month from 1 March 2026 (EUR 6,089.16 for 12 months), shown by bank funds, a certified parental statement, work income, a scholarship or a grant. Older official pages still show EUR 484.88/494.09 and a draft law could raise the amount — confirm with the embassy before lodging.', '1 March 2026 থেকে মাসে EUR 507.43 (12 মাসে EUR 6,089.16), bank-এর টাকা, certified parental statement, কাজের আয়, scholarship বা grant দিয়ে দেখানো যায়। পুরনো official page-এ এখনো EUR 484.88/494.09 আছে আর খসড়া আইনে অঙ্ক বাড়তে পারে — জমার আগে embassy থেকে নিশ্চিত করুন।')], [SI_STUDYIN_VISA]),
    qa('documents', b('Which documents are needed?', 'কী কী documents লাগে?'), [b('Before admission (university): passport, secondary-school/prior-degree certificates and their recognition decision, an English proof. After admission (residence permit): evidence of enrolment, proof of funds, proof of accommodation, an insurance document, a criminal-record document, and — after arrival — registration of your place of residence.', 'ভর্তির আগে (university): passport, secondary-school/আগের degree-র সনদ আর তার recognition decision, English প্রমাণ। ভর্তির পরে (residence permit): enrolment-এর প্রমাণ, টাকার প্রমাণ, থাকার জায়গার প্রমাণ, insurance document, অপরাধমুক্ত থাকার document, আর — পৌঁছানোর পরে — থাকার জায়গার registration।')], [SI_INFOTUJCI_STUDY, SI_UM_ADMISSION]),
    qa('masters', b("What do you need for a Master's?", "Master's-এ কী লাগে?"), [b("A recognised bachelor's degree and the university/faculty's own requirements; tuition for non-exempt students typically runs EUR 2,000–15,000/year, and the Ad Futura scholarship does not cover Bangladeshi applicants.", "স্বীকৃত bachelor's degree আর university/faculty-র নিজস্ব শর্ত; non-exempt student-দের tuition সাধারণত বছরে EUR 2,000–15,000, আর Ad Futura scholarship Bangladesh-এর আবেদনকারীদের কভার করে না।")], [SI_UM_ADMISSION, SI_SRIPS_ADFUTURA]),
    qa('phd', b('What do you need for a PhD?', 'PhD-তে কী লাগে?'), [b('A recognised master\'s degree; apply to a university\'s own doctoral school through the eVŠ portal. Doctoral tuition for non-exempt students typically runs EUR 2,000–6,000/year; entry rules beyond general admission are set per university (not verified here as general rules).', 'স্বীকৃত master\'s degree; eVŠ portal-এর মাধ্যমে university-র নিজস্ব doctoral school-এ আবেদন করুন। Non-exempt student-দের doctoral tuition সাধারণত বছরে EUR 2,000–6,000; সাধারণ ভর্তির বাইরে ভর্তির নিয়ম প্রতিটি university ঠিক করে (সাধারণ নিয়ম হিসেবে এখানে যাচাই হয়নি)।')], [SI_UM_ADMISSION, SI_STUDYIN_TUITION], { status: 'partly-verified' }),
    qa('universities', b('Which universities are there?', 'কোন কোন university আছে?'), [b('Examples on each degree page — University of Ljubljana, University of Maribor, University of Nova Gorica and University of Primorska — are listed alphabetically, not ordered by quality.', 'প্রতিটি degree page-এ উদাহরণ — University of Ljubljana, University of Maribor, University of Nova Gorica আর University of Primorska — বর্ণানুক্রমে, মান অনুযায়ী সাজানো নয়।')], [SI_STUDYIN_TUITION]),
    qa('bangladesh', b('What should a Bangladeshi student know?', 'Bangladesh-এর student-দের কী জানা দরকার?'), [
      b('Verified for Bangladesh (14 December 2026): no tuition exemption or Slovenian government scholarship naming Bangladesh was found — budget full tuition. Bangladesh needs a Schengen visa, so the mandatory suitability interview applies (faculty fee varies; Nova Gorica EUR 30). The study permit is lodged in New Delhi, not Dhaka (Sweden/VFS Dhaka = short-stay C only). Apostille applies to Bangladeshi documents since 30 March 2025 and Slovenia did not object. Not verified: how HSC/bachelor qualifications are converted, the exact New Delhi appointment/payment/Indian-visa procedure, and whether the draft funds increase will apply to you — get each in writing from the faculty/embassy using the questions in this guide.', 'Bangladesh-এর জন্য যাচাই করা (14 December 2026): Bangladesh-কে নাম করে এমন tuition exemption বা Slovenian সরকারের scholarship পাওয়া যায়নি — পূর্ণ tuition-এর বাজেট করুন। Bangladesh-এর Schengen visa লাগে, তাই বাধ্যতামূলক suitability interview প্রযোজ্য (faculty fee আলাদা; Nova Gorica EUR 30)। পড়ার permit New Delhi-তে জমা দিতে হয়, ঢাকায় নয় (Sweden/VFS Dhaka = শুধু short-stay C)। 30 March 2025 থেকে Bangladesh-এর document-এ apostille চলছে আর Slovenia আপত্তি দেয়নি। যাচাই হয়নি: HSC/bachelor যোগ্যতা কীভাবে convert হয়, New Delhi appointment/payment/Indian-visa-র সঠিক পদ্ধতি, আর খসড়া funds বাড়তি আপনার ক্ষেত্রে চলবে কিনা — এই guide-এর প্রশ্ন দিয়ে প্রতিটি faculty/embassy থেকে লিখিতভাবে নিন।'),
    ], [SI_SRIPS_ADFUTURA, SI_UM_ADMISSION, SI_SWEDEN_DHAKA, SI_HCCH_APOSTILLE], { status: 'partly-verified' }),
    qa('family', b('Can you bring your spouse or children?', 'Spouse বা সন্তান আনা যায় কি?'), [b('Not at the start. Current rule first (14 December 2026): family reunification normally requires one year already resided in Slovenia on a temporary permit plus a permit issued for at least one year, with family means at the social-assistance level shown for the previous six months (weights: sponsor 1.00, adult 0.57, child 0.59 × EUR 507.43). Worked example: you + spouse + one child = 2.16 × EUR 507.43 = about EUR 1,096.05 a month. Separate warning, not current law: an October 2026 government-approved draft would extend the wait to three years and raise means; it was not yet law in reports read, so ask the administrative unit which rule applies when you apply. Do not plan a family move on a first-year student budget.', 'শুরুতে নয়। আগে বর্তমান নিয়ম (14 December 2026): পরিবার আনতে সাধারণত লাগে Slovenia-তে temporary permit-এ এক বছর থাকা হয়ে যাওয়া আর অন্তত এক বছরের জন্য ইস্যু করা permit থাকা, সঙ্গে আগের ছয় মাসের জন্য পরিবারের social-assistance level-এর টাকা দেখানো (ওজন: sponsor 1.00, প্রাপ্তবয়স্ক 0.57, সন্তান 0.59 × EUR 507.43)। হিসাবের উদাহরণ: আপনি + spouse + এক সন্তান = 2.16 × EUR 507.43 = মাসে প্রায় EUR 1,096.05। আলাদা সতর্কতা, বর্তমান আইন নয়: October 2026-এ সরকার-অনুমোদিত খসড়ায় অপেক্ষা তিন বছর আর টাকার অঙ্ক বাড়তে পারে; পড়া খবর অনুযায়ী তা তখনো আইন হয়নি, তাই আবেদনের সময় কোন নিয়ম চলবে administrative unit-কে জিজ্ঞাসা করুন। প্রথম বছরের student বাজেটে পরিবার আনার পরিকল্পনা করবেন না।')], [SI_EC_STUDENT, SI_INFOTUJCI_FAMILY], { status: 'partly-verified' }),
    qa('first-steps', b('What should you do first?', 'প্রথমে আপনি কী করবেন?'), [b('1) Choose 2–3 English-taught programmes (bachelor choice in English is narrow). 2) Email each faculty: HSC/bachelor recognition and grade conversion, exact English test/score, interview fee and format, tuition for 2027/28 and payment instalments. 3) Prepare apostilled certificates/translations and funds proof at EUR 507.43/month. 4) Apply on eVŠ in the February–March 2027 first round. 5) After acceptance, email the New Delhi embassy about appointment, Indian visa, fee payment and card collection — before booking flights or paying an agent.', '1) 2–3টি English-taught programme বাছুন (English-এ bachelor পছন্দ কম)। 2) প্রতিটি faculty-কে email করুন: HSC/bachelor recognition ও grade conversion, সঠিক English test/score, interview fee ও ধরন, 2027/28 tuition ও payment instalment। 3) Apostille করা সনদ/translation আর মাসে EUR 507.43 হিসাবে funds proof তৈরি করুন। 4) February–March 2027 প্রথম round-এ eVŠ-তে আবেদন করুন। 5) ভর্তির পর appointment, Indian visa, fee payment ও card সংগ্রহ নিয়ে New Delhi embassy-কে email করুন — flight book বা agent-কে টাকা দেওয়ার আগে।')], [SI_UL_ENROLMENT, SI_EMBASSY_ND], { kind: 'guidance', status: 'partly-verified' }),
  ],
  life: [
    qa('health-care', b('How does healthcare work?', 'চিকিৎসা ব্যবস্থা কেমন?'), [b('For the residence permit you need proof of insurance covering at least emergency medical services. As a student outside the EU/EEA/Switzerland/Australia/bilateral-agreement groups, you may join Slovenia\'s compulsory health insurance with a valid certificate of enrolment, or — if you are specifically an international exchange student in that position — arrange it yourself at a ZZZS regional office (current contribution EUR 126.33/month, per Study in Slovenia); adding commercial insurance for the gap is recommended since compulsory cover does not pay the full cost of care.', 'Residence permit-এর জন্য অন্তত emergency medical service কভার করা insurance-এর প্রমাণ লাগে। EU/EEA/Switzerland/Australia/bilateral-agreement গ্রুপের বাইরের student হলে, valid enrolment সনদ দিয়ে Slovenia-র compulsory health insurance-এ যুক্ত হতে পারেন, বা — specifically এই অবস্থানে থাকা international exchange student হলে — নিজেই একটি ZZZS regional office-এ এটা ঠিক করতে পারেন (Study in Slovenia অনুযায়ী বর্তমান contribution মাসে EUR 126.33); কম্প্লসরি insurance চিকিৎসার পুরো খরচ দেয় না বলে বাকি অংশের জন্য commercial insurance যুক্ত করার পরামর্শ দেওয়া হয়।')], [SI_STUDYIN_HEALTH, SI_INFOTUJCI_STUDY]),
  ],
  documents: SI_DOCUMENTS,
  degrees: { bachelors: BACHELORS, masters: MASTERS, phd: PHD },
  factors: [
    { id: 'public-tuition', kind: 'estimate', status: 'partly-verified', value: { min: 2000, max: 11000, unit: 'EUR/year', text: b('Typically EUR 2,000–11,000/year for a bachelor\'s for non-exempt (including Bangladeshi) students; waived for EU/EEA/Western-Balkan/bilateral-agreement citizens and scholarship holders.', 'Non-exempt (Bangladesh-সহ) student-দের জন্য bachelor\'s-এ সাধারণত বছরে EUR 2,000–11,000; EU/EEA/Western-Balkan/bilateral-agreement নাগরিক আর scholarship holder-দের জন্য মাফ।') }, source: SI_STUDYIN_TUITION },
    { id: 'funds-to-show', kind: 'fact', status: 'partly-verified', value: { min: 507.43, unit: 'EUR/month', text: b('At least EUR 507.43 a month from 1 March 2026 (EUR 6,089.16 for 12 months); older official pages show EUR 484.88/494.09 and a draft law could raise it.', '1 March 2026 থেকে অন্তত মাসে EUR 507.43 (12 মাসে EUR 6,089.16); পুরনো official page-এ EUR 484.88/494.09 আছে আর খসড়া আইনে বাড়তে পারে।') }, source: SI_STUDYIN_VISA },
    { id: 'work-during-study', kind: 'fact', status: 'partly-verified', value: { unit: 'no official hours cap found', text: b('Student Work via agencies; minimum EUR 8.98 gross/hour from 5 February 2026; 22.5% tax prepayment for foreign students, likely not refundable for Bangladeshis; no student weekly-hours cap found.', 'Agency-র মাধ্যমে Student Work; 5 February 2026 থেকে ন্যূনতম ঘণ্টায় EUR 8.98 gross; foreign student-দের 22.5% tax prepayment, Bangladeshi-দের জন্য সম্ভবত ফেরত নয়; student-দের সাপ্তাহিক ঘণ্টার সীমা পাওয়া যায়নি।') }, source: SI_STUDYIN_WORK },
    { id: 'post-study-stay', kind: 'fact', status: 'verified', value: { max: 9, unit: 'months', text: b('Permit to look for work or start a business for up to 9 months, not extendable, and not itself a work permit.', 'কাজ খোঁজা বা ব্যবসা শুরুর জন্য সর্বোচ্চ ৯ মাসের permit, extend করা যায় না, আর এটা নিজে কোনো work permit না।') }, source: SI_INFOTUJCI_JOBSEEKER },
    { id: 'visa-fee', kind: 'fact', status: 'partly-verified', value: { min: 69.97, max: 102, unit: 'EUR', text: b('EUR 102 at an embassy abroad (New Delhi route from Bangladesh); in Slovenia EUR 50 + EUR 4.50 + EUR 15.47 card = EUR 69.97.', 'বিদেশে embassy-তে EUR 102 (Bangladesh থেকে New Delhi পথ); Slovenia-তে EUR 50 + EUR 4.50 + EUR 15.47 card = EUR 69.97।') }, source: SI_STUDYIN_VISA },
  ],
};
