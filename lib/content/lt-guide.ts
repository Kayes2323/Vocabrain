import type { Bilingual, SourceRef } from '@/lib/models';
import type { CountryGuide, DegreeGuide, GuideAnswer, GuideCost, GuideDocument, GuideKind, GuideStatus } from '@/lib/abroad/guides';
import {
  LT_EMBASSY_DELHI,
  LT_EU_PORTAL,
  LT_ISM_MIGRATION,
  LT_MIGRA_WORK,
  LT_MIGRIS_FEES,
  LT_READ,
  LT_STUDYIN_FAQ,
  LT_STUDYIN_FEES,
  LT_STUDYIN_SCHOLARSHIPS,
  LT_STUDYIN_VISAS,
  LT_STUDYIN_WORK,
  LT_VMU_TUITION,
  LT_VU_BACHELORS,
  LT_VU_PROGRAMME,
  LT_EMBASSY_TRP,
  LT_HCCH_BD,
  LT_SKVC_BD,
  LT_EU_FAMILY,
  LT_VMU_SCHOLARSHIPS,
  LT_KTU_MASTER,
  LT_KTU_2027,
  LT_ISM_ADMISSION,
  LT_VU_DORM,
  LT_VU_MASTER_EXAMPLE,
} from './lt-sources';

/**
 * Lithuania reading guide, researched on its own from Lithuanian official
 * sources (the Migration Department under the Ministry of the Interior /
 * Migris, the European Commission's EU Immigration Portal page for
 * Lithuania, Study in Lithuania, and university pages). Nothing is taken
 * from another country's guide. Amounts stay in euros (EUR) and are never
 * converted. It covers English-taught programmes for non-EU/EEA
 * (Bangladeshi) students.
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
  'Requirements are not the same at every Lithuanian institution: each university sets its own country-specific documents, English proof and programme-specific rules (entrance tests, interviews). Always check the programme on the university\'s own admissions page.',
  'সব Lithuania-র university-তে শর্ত এক নয়: প্রতিটি university নিজের country-specific document, English প্রমাণ আর programme-specific নিয়ম (entrance test, interview) ঠিক করে। প্রতিটি programme-এর জন্য university-র নিজের admissions page অবশ্যই দেখে নিন।',
);

// ------------------------------------------------------------------ shared answers

const permit = (id: string) =>
  qa(
    id,
    b('What do you need for a Lithuanian residence permit for studies?', 'Lithuania-এর পড়ার residence permit-এর জন্য কী কী লাগে?'),
    [
      b(
        'Full-time degree students from outside the EU/EEA/Switzerland normally apply for a Temporary Residence Permit (TRP), granted for 2 years or the length of the studies if shorter (renewable; extended 3 months beyond the studies in the final year). You need the EPIS mediation-letter number your institution submits for you, proof of sufficient funds, proof of accommodation, health insurance, and — for a first permit, if you lived abroad for 2+ years in the last 2 years — a certificate of no criminal record. The Migration Department fee page (updated 13 Oct 2026) lists EUR 80 general order for a study/doctoral TRP and does not list an urgent study fee there; ISM University still states EUR 320 urgent (up to 1 month) — both are shown, so confirm in MIGRIS before paying. Since 22 May 2026 study TRPs total at most 8 years. From Bangladesh: Lithuania\'s embassy for Bangladesh is in New Delhi (E-4/3 Vasant Vihar); its page says Bangladeshi citizens need an Indian X-Double Entry visa to apply in India for a Schengen C visa via VFS Global India. Embassy of Lithuania in New Delhi (page updated 16 Jun 2026) says National D visa and TRP are handled by the Migration Department, not the embassy (consular posts stopped accepting them 1 Jul 2023), and applications are accepted at the Migration Department\'s external service provider (VFS Global) office in Delhi — so a Bangladeshi applicant plans for Delhi VFS biometrics, not Dhaka. Still unverified: which Indian visa type you need to travel to Delhi for a TRP (the embassy\'s Indian X-Double Entry note is written for Schengen C applications) and the VFS service fee. Decision path, in this order, BEFORE paying tuition: (1) email your university: “As a Bangladeshi citizen admitted to [programme], must I apply for National Visa D, TRP, or both, in what order, and where do I give biometrics?” (2) email consul.in@urm.lt the same plus: “Which Indian visa do I need to enter India to submit at VFS Delhi, and what is the VFS service fee?” (3) only pay tuition after both answers are in writing and agree; if they disagree, follow the Migration Department/MIGRIS instruction and ask the university to confirm it by email. Study in Lithuania disagrees with itself (Visas page: BOTH D and TRP before coming; FAQ: D before, TRP after arrival) and a Vilnius University programme page says D before arrival and TRP after the first semester — three variants, so the safe route is the written instruction for your own programme, not any summary. Budget the EUR 80 general fee; treat urgent EUR 320 as unconfirmed until MIGRIS shows it at payment.',
        'EU/EEA/Switzerland-এর বাইরের full-time degree student-রা সাধারণত Temporary Residence Permit (TRP)-এর আবেদন করেন, যা ২ বছরের জন্য বা পড়া কম হলে সেই সময়ের জন্য দেওয়া হয় (renewable; শেষ বছরে পড়ার চেয়ে ৩ মাস বেশি সময় পাওয়া যায়)। লাগে আপনার প্রতিষ্ঠানের জমা দেওয়া EPIS mediation-letter number, পর্যাপ্ত টাকার প্রমাণ, থাকার জায়গার প্রমাণ, health insurance, আর — প্রথম permit-এ, গত ২ বছরে ২+ বছর বিদেশে থাকলে — অপরাধমুক্ত থাকার সনদ। Migration Department-এর fee page (১৩ Oct 2026 হালনাগাদ) study/doctoral TRP-তে general order EUR 80 দেয়, সেখানে urgent study fee তালিকাভুক্ত নেই; ISM University এখনো urgent EUR 320 (১ মাস পর্যন্ত) বলে — দুটোই রাখা হলো, টাকা দেওয়ার আগে MIGRIS-এ নিশ্চিত করুন। ২২ May 2026 থেকে study TRP মোট সর্বোচ্চ ৮ বছর। Bangladesh থেকে: Bangladesh-এর জন্য Lithuania-র দূতাবাস New Delhi-তে (E-4/3 Vasant Vihar); তাদের page বলে India-তে VFS Global দিয়ে Schengen C visa আবেদনে Bangladeshi নাগরিকদের Indian X-Double Entry visa লাগে। New Delhi-তে Lithuania-র দূতাবাস (page হালনাগাদ ১৬ Jun 2026) বলে National Visa D ও TRP Migration Department দেখে, দূতাবাস নয় (consular post ১ Jul 2023 থেকে এগুলো নেয় না), আর আবেদন জমা হয় Delhi-তে Migration Department-এর external service provider (VFS Global) office-এ — অর্থাৎ Bangladeshi আবেদনকারী Dhaka নয়, Delhi VFS biometrics ধরে পরিকল্পনা করবেন। এখনো অযাচাই: TRP-র জন্য Delhi যেতে কোন ধরনের Indian visa লাগবে (দূতাবাসের Indian X-Double Entry নোটটি Schengen C আবেদনের জন্য লেখা) ও VFS service fee কত। সিদ্ধান্ত-পথ, এই ক্রমে, tuition দেওয়ার আগে: (১) university-কে email করুন: “As a Bangladeshi citizen admitted to [programme], must I apply for National Visa D, TRP, or both, in what order, and where do I give biometrics?” (২) consul.in@urm.lt-কে একই প্রশ্নের সঙ্গে লিখুন: “Which Indian visa do I need to enter India to submit at VFS Delhi, and what is the VFS service fee?” (৩) দুটো উত্তর লিখিত ও একমত হলেই tuition দিন; দ্বিমত হলে Migration Department/MIGRIS-এর নির্দেশ মানুন ও university-কে email-এ তা নিশ্চিত করতে বলুন। Study in Lithuania-র নিজের মধ্যে দ্বিমত (Visas page: আসার আগে D ও TRP দুটোই; FAQ: D আগে, TRP পৌঁছানোর পরে) আর Vilnius University-র একটি programme page বলে D আসার আগে ও TRP প্রথম semester-এর পরে — তিনটি রূপ, তাই নিরাপদ পথ নিজের programme-এর লিখিত নির্দেশ, কোনো সারাংশ নয়। বাজেটে EUR 80 general fee ধরুন; MIGRIS payment-এ না দেখা পর্যন্ত urgent EUR 320 অনিশ্চিত ধরুন।',
      ),
      b(
        'Short-term exchange students (for example Erasmus/EMMIE) instead get a National Visa (D), valid up to 1 year and not renewable; it needs the same EPIS mediation number plus proof of funds (0.5x the minimum monthly wage per month, plus 1x the minimum monthly wage for the return trip) and health insurance (insurance sum at least EUR 30,000, per the EU Immigration Portal). Citizens of visa-free countries may instead apply for a TRP after arriving, but must finish the whole process within the 90-day visa-free stay.',
        'Short-term exchange student-রা (যেমন Erasmus/EMMIE) এর বদলে National Visa (D) পান, যা ১ বছর পর্যন্ত বৈধ আর renew হয় না; এতে একই EPIS mediation number, টাকার প্রমাণ (মাসে minimum monthly wage-এর 0.5x, আর ফিরতি যাত্রার জন্য minimum monthly wage-এর 1x) আর health insurance লাগে (EU Immigration Portal অনুযায়ী insurance sum অন্তত EUR 30,000)। Visa-free দেশের নাগরিকরা Lithuania পৌঁছানোর পরও TRP-এর আবেদন করতে পারেন, কিন্তু পুরো প্রক্রিয়া ৯০ দিনের visa-free থাকার মধ্যে শেষ করতে হয়।',
      ),
    ],
    [LT_EU_PORTAL, LT_MIGRIS_FEES, LT_ISM_MIGRATION, LT_STUDYIN_VISAS, LT_STUDYIN_FAQ, LT_EMBASSY_DELHI, LT_EMBASSY_TRP, LT_VU_MASTER_EXAMPLE, LT_MIGRA_WORK],
    { allDegrees: true, status: 'partly-verified', discrepancy: b('Urgent study TRP fee: Migration Department page lists only EUR 80 general; ISM states EUR 320 urgent. D/TRP order also differs between Study in Lithuania pages.', 'Urgent study TRP fee: Migration Department page-এ শুধু EUR 80 general; ISM বলে EUR 320 urgent। D/TRP ক্রমেও Study in Lithuania-র page-গুলোতে দ্বিমত।') },
  );

const insurance = (id: string) =>
  qa(
    id,
    b('What insurance do you need?', 'কী insurance লাগে?'),
    [
      b(
        'Official sources disagree on the minimum sum for a Temporary Residence Permit: the EU Immigration Portal states EUR 6,000, Study in Lithuania FAQ states EUR 5,792.40, while ISM University\'s own migration guide states at least EUR 10,000 and lists what it must cover (urgent medical care and return-transport costs). Either way, the policy must be valid for your whole stay and cover urgent care and a possible return home for health reasons; check the exact sum with your own institution before buying. The premium price itself is not published on the official pages read — decision path: (1) get the required sum and validity period in writing from your university; (2) ask two insurers for a written quote for that exact sum/period and whether it covers urgent care + return transport; (3) send the chosen policy wording to the university for written acceptance BEFORE paying the premium. Safe default if no written sum arrives: buy at least EUR 10,000 cover (the highest official figure), never the lowest.',
        'Temporary Residence Permit-এর জন্য সর্বনিম্ন insurance sum নিয়ে official source-এ মতভেদ আছে: EU Immigration Portal বলে EUR 6,000, Study in Lithuania FAQ বলে EUR 5,792.40, আর ISM University-র নিজের migration guide বলে অন্তত EUR 10,000, সাথে কী কভার করতে হবে তাও বলে (urgent চিকিৎসা আর দেশে ফেরার পরিবহন খরচ)। যেটাই হোক, policy পুরো থাকার সময় বৈধ হতে হবে আর urgent care আর স্বাস্থ্যগত কারণে দেশে ফেরার খরচ কভার করতে হবে; কেনার আগে আপনার প্রতিষ্ঠানের কাছে সঠিক sum যাচাই করুন। Premium-এর দাম পড়া অফিসিয়াল page-গুলোতে প্রকাশিত নেই — সিদ্ধান্ত-পথ: (১) university থেকে প্রয়োজনীয় sum ও মেয়াদ লিখিত নিন; (২) দুটি insurer-এর কাছে ঠিক সেই sum/মেয়াদের লিখিত quote চান ও urgent care + ফিরতি পরিবহন কভার করে কিনা জিজ্ঞাসা করুন; (৩) premium দেওয়ার আগে বেছে নেওয়া policy-র wording university-কে পাঠিয়ে লিখিত গ্রহণযোগ্যতা নিন। লিখিত sum না পেলে নিরাপদ ধারণা: অন্তত EUR 10,000 cover কিনুন (সর্বোচ্চ অফিসিয়াল অঙ্ক), সবচেয়ে কমটা কখনো নয়।',
      ),
    ],
    [LT_EU_PORTAL, LT_ISM_MIGRATION, LT_STUDYIN_FAQ],
    { allDegrees: true, discrepancy: b('TRP insurance sum: EU Portal EUR 6,000; Study in Lithuania FAQ EUR 5,792.40; ISM at least EUR 10,000. Safest: buy at least EUR 10,000 cover or get MIGRIS/university written figure.', 'TRP insurance sum: EU Portal EUR 6,000; Study in Lithuania FAQ EUR 5,792.40; ISM অন্তত EUR 10,000। নিরাপদ: অন্তত EUR 10,000 cover কিনুন অথবা MIGRIS/university থেকে লিখিত অঙ্ক নিন।') },
  );

const funds = (id: string) =>
  qa(
    id,
    b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'),
    [
      b(
        'Formula (ISM/Migration guidance): 0.5 x minimum monthly wage (MMA) per month + 1 x MMA for return. With the 2026 MMA of EUR 1,153 (from 1 Jan 2026; the official MMA page itself was not fetched today, so this stays partly-verified) the arithmetic is EUR 576.50/month, EUR 6,918 for 12 months + EUR 1,153 return = EUR 8,071 to show. ISM page still shows the old 2025 figure EUR 7,266 — do not use it. MMA changes each January: recheck in January 2027. Decision path: before paying tuition, email your university: “What exact euro amount must a Bangladeshi student show for the TRP in [month/year], and in whose name / which bank statement format?” Keep that written figure with your MIGRIS file; if it differs from EUR 8,071, the university/MIGRIS figure for your application month wins. Proof accepted: bank statement, regular-income proof, or a parent\'s financial-support letter. This is money to show, not an extra fee.',
        'সূত্র (ISM/Migration নির্দেশনা): মাসে minimum monthly wage (MMA)-র 0.5x + ফিরতির জন্য 1x MMA। 2026-এর MMA EUR 1,153 ধরে (১ Jan 2026 থেকে; অফিসিয়াল MMA page আজ সরাসরি পড়া যায়নি, তাই partly-verified) হিসাব: মাসে EUR 576.50, ১২ মাসে EUR 6,918 + ফিরতি EUR 1,153 = দেখাতে EUR 8,071। ISM page-এ এখনো পুরনো 2025-এর EUR 7,266 আছে — ওটা ব্যবহার করবেন না। MMA প্রতি January-তে বদলায়: January 2027-এ আবার যাচাই করুন। সিদ্ধান্ত-পথ: tuition দেওয়ার আগে university-কে email করুন: “What exact euro amount must a Bangladeshi student show for the TRP in [month/year], and in whose name / which bank statement format?” সেই লিখিত অঙ্ক MIGRIS file-এর সঙ্গে রাখুন; EUR 8,071-এর সঙ্গে না মিললে আপনার আবেদনের মাসের university/MIGRIS অঙ্কই প্রযোজ্য। গ্রহণযোগ্য প্রমাণ: bank statement, নিয়মিত income-এর প্রমাণ, অথবা বাবা-মায়ের আর্থিক সহায়তার চিঠি। এটা দেখানোর টাকা, বাড়তি fee নয়।',
      ),
    ],
    [LT_ISM_MIGRATION, LT_EU_PORTAL],
    { allDegrees: true, status: 'partly-verified' },
  );

const work = (id: string) =>
  qa(
    id,
    b('Can you work while studying in Lithuania?', 'Lithuania-এ পড়ার পাশাপাশি কাজ করা যায়?'),
    [
      b(
        'Tiered since 22 May 2026 (Migration Department, 9 Sep 2026): non-EU bachelor years 1-2 up to 20 hours/week (holidays and required practice excluded); bachelor years 3-4, master\'s, doctoral students and residents up to 40 hours/week. Study in Lithuania FAQ still says flat 20 hours — outdated against the Migration Department notice. Before signing a contract, confirm your year/level limit with your university in writing.',
        '২২ May 2026 থেকে স্তরভেদে (Migration Department, ৯ Sep 2026): non-EU bachelor ১ম-২য় বর্ষ সপ্তাহে সর্বোচ্চ ২০ ঘণ্টা (ছুটি ও বাধ্যতামূলক practice বাদে); bachelor ৩য়-৪র্থ বর্ষ, master\'s, doctoral student ও resident সপ্তাহে সর্বোচ্চ ৪০ ঘণ্টা। Study in Lithuania FAQ এখনো সবার ২০ ঘণ্টা বলে — Migration Department-এর বিজ্ঞপ্তির তুলনায় পুরনো। Contract সইয়ের আগে আপনার বর্ষ/level-এর সীমা university থেকে লিখিত নিশ্চিত করুন।',
      ),
    ],
    [LT_MIGRA_WORK, LT_STUDYIN_WORK, LT_STUDYIN_FAQ],
    { allDegrees: true, discrepancy: b('Study in Lithuania FAQ: flat 20h. Migration Department 2026: 20h bachelor years 1-2, 40h later/master/doctoral.', 'Study in Lithuania FAQ: সবার ২০ ঘণ্টা। Migration Department 2026: bachelor ১-২ বর্ষ ২০, পরে/master/doctoral ৪০ ঘণ্টা।') },
  );

const after = (id: string) =>
  qa(
    id,
    b('Can you stay in Lithuania after graduating?', 'পড়া শেষে Lithuania-এ থাকা যায়?'),
    [
      b(
        'Yes: Study in Lithuania counts 15 months in total — in the final year renew the study TRP for 3 months beyond studies, then after graduating apply for a 12-month TRP to look for work or self-employment. The Migration Department charges no state fee for this one application — a graduate gets it free of charge once, at their choice. Permanent residence generally needs five continuous lawful years; the EU Immigration Portal states basic Lithuanian language and Constitution knowledge will be tested. How study years count toward the five was NOT verified on an official page read today (unofficial claims were not used) — safe planning assumption: do not count on study years counting in full. Decision path in your final study year: ask the Migration Department in writing: “I studied in Lithuania from [dates] and graduated; how much of that period counts toward the five years, which language/constitution exams must I pass, and what funds must I show?” Plan work/permit steps from that written answer, not from summaries.',
        'হ্যাঁ: Study in Lithuania মোট ১৫ মাস ধরে — শেষ বছরে study TRP পড়ার চেয়ে ৩ মাস বাড়ানো, তারপর graduate হয়ে কাজ খোঁজা বা self-employment-এর জন্য ১২ মাসের TRP-এর আবেদন। Migration Department এই একটি আবেদনের জন্য কোনো state fee নেয় না — একজন graduate নিজের পছন্দে একবার এটা বিনা খরচে পান। Permanent residence-এ সাধারণত ধারাবাহিক পাঁচ বছর বৈধ থাকা লাগে; EU Immigration Portal বলে মৌলিক Lithuanian ভাষা ও সংবিধান জ্ঞান পরীক্ষা করা হবে। Study বছর পাঁচ বছরে কীভাবে গোনা হয় আজ পড়া অফিসিয়াল page-এ যাচাই হয়নি (অনানুষ্ঠানিক দাবি ব্যবহার করা হয়নি) — নিরাপদ ধারণা: study বছর পুরোপুরি গোনা হবে ধরে পরিকল্পনা করবেন না। সিদ্ধান্ত-পথ, পড়ার শেষ বছরে: Migration Department-কে লিখিত জিজ্ঞাসা করুন: “I studied in Lithuania from [dates] and graduated; how much of that period counts toward the five years, which language/constitution exams must I pass, and what funds must I show?” সেই লিখিত উত্তর ধরে কাজ/permit-এর ধাপ সাজান, সারাংশ ধরে নয়।',
      ),
    ],
    [LT_STUDYIN_WORK, LT_MIGRIS_FEES, LT_EU_PORTAL],
    { allDegrees: true, status: 'partly-verified' },
  );

const scholarships = (id: string) =>
  qa(
    id,
    b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'),
    [
      b(
        'Study in Lithuania lists the Lithuanian State Scholarship for full-time master\'s studies (run by the Education Exchanges Support Foundation): 70 grants in the 2026 call (closed 20 Apr 2026; 2027 call not seen today), a monthly scholarship of 8 Basic Social Amounts (EUR 592 in 2026) plus a grant covering the study cost up to the national standard. Its quota, however, names citizens of Armenia, Azerbaijan, China, Georgia, Indonesia, Israel, Japan, Kazakhstan, Moldova, New Zealand, the Philippines, South Korea, Ukraine, the USA, Uzbekistan and Vietnam (plus foreign citizens of Lithuanian origin) — Bangladesh is not on that list, so this specific state scholarship was not found to be open to Bangladeshi applicants. Separately, Study in Lithuania confirms that international students, including non-EU students, can apply for state-funded (tuition-free) PhD places, University waivers differ and are NOT all open to Bangladeshis: KTU offers full or partial tuition-fee waiver to all international applicants with outstanding results (you become a candidate automatically by applying; full-waiver applications close with the study application deadline). VMU\'s 25/50/75/90% admission waivers are only for listed priority countries — Bangladesh is not on that list (2027/2028 scholarship information to be updated by 15 Feb 2027; GPA at least 85% and B2 English where eligible). A Vilnius University master example offers one full-tuition waiver for its programme, application by 15 May. Decision path: before paying any application fee, email admissions: “As a Bangladeshi applicant to [programme/intake], which tuition waivers can I apply for, what percentage, and what is the deadline?” Apply only where the written answer names a waiver you are eligible for; budget full tuition until a waiver is granted in writing.',
        'Study in Lithuania-তে master\'s-এর জন্য Lithuanian State Scholarship-এর তালিকা আছে (Education Exchanges Support Foundation চালায়): 2026 call-এ ৭০টি grant (বন্ধ ২০ Apr 2026; 2027 call আজ দেখা যায়নি), মাসিক scholarship 8 Basic Social Amount (2026-এ EUR 592) আর national standard পর্যন্ত পড়ার খরচ কভার করা একটি grant। কিন্তু এর quota-তে নাম আছে Armenia, Azerbaijan, China, Georgia, Indonesia, Israel, Japan, Kazakhstan, Moldova, New Zealand, Philippines, South Korea, Ukraine, USA, Uzbekistan আর Vietnam-এর নাগরিক (সাথে Lithuanian বংশোদ্ভূত বিদেশিরা) — Bangladesh সেই তালিকায় নেই, তাই এই নির্দিষ্ট সরকারি scholarship Bangladesh-এর আবেদনকারীদের জন্য খোলা পাওয়া যায়নি। আলাদাভাবে, Study in Lithuania নিশ্চিত করে যে international student, non-EU student-সহ, state-funded (tuition-free) PhD জায়গার জন্য আবেদন করতে পারেন, University waiver আলাদা আলাদা এবং সবগুলো Bangladeshi-দের জন্য খোলা নয়: KTU অসাধারণ ফলাফলের সব international আবেদনকারীকে full বা partial tuition-fee waiver দেয় (আবেদন করলেই স্বয়ংক্রিয়ভাবে প্রার্থী হন; full-waiver আবেদন study application deadline-এর সঙ্গেই বন্ধ হয়)। VMU-র 25/50/75/90% admission waiver শুধু তালিকাভুক্ত priority দেশের জন্য — Bangladesh সেই তালিকায় নেই (2027/2028 scholarship তথ্য ১৫ Feb 2027-এর মধ্যে হালনাগাদ হবে; যোগ্যদের GPA অন্তত 85% ও B2 English)। Vilnius University-র একটি master উদাহরণে সেই programme-এর জন্য একটি full-tuition waiver আছে, আবেদন ১৫ May-এর মধ্যে। সিদ্ধান্ত-পথ: কোনো application fee দেওয়ার আগে admissions-কে email করুন: “As a Bangladeshi applicant to [programme/intake], which tuition waivers can I apply for, what percentage, and what is the deadline?” লিখিত উত্তরে আপনার যোগ্য waiver-এর নাম থাকলেই আবেদন করুন; waiver লিখিতভাবে না পাওয়া পর্যন্ত পুরো tuition-এর বাজেট ধরুন।',
      ),
    ],
    [LT_STUDYIN_SCHOLARSHIPS, LT_STUDYIN_FEES, LT_KTU_MASTER, LT_VMU_SCHOLARSHIPS, LT_VU_MASTER_EXAMPLE],
    { status: 'partly-verified' },
  );

const apply = (id: string) =>
  qa(
    id,
    b('When and how do you apply?', 'কখন আর কীভাবে আবেদন করবেন?'),
    [
      b(
        'There is no single national joint application: each Lithuanian university runs its own online application portal and its own deadline for the autumn intake, so the exact dates depend on the university and programme you choose. 2027-entry examples for the four universities in this guide: VMU non-EU 1 Nov 2026-1 May 2027 (fee EUR 150); Vilnius University non-EU/EFTA deadline 1 May (programme example); KTU apply by 31 May 2027 for September 2027 start; ISM visa-regime countries main admission by 31 May 2027 (early admission by 30 Apr 2027). Programme deadlines can differ — the safe date is the earliest deadline on your programme page; if none is shown, email admissions for the deadline in writing before paying the application fee. Once admitted and after paying tuition (or confirming a state-funded/scholarship place), your university issues the EPIS mediation-letter number for MIGRIS. You now: (1) shortlist programme and ask admissions in writing about HSC/degree acceptance and OMPT; (2) apply and pay only the stated application fee; (3) after offer, confirm D/TRP order, Indian visa for VFS Delhi and funds figure in writing before paying tuition.',
        'কোনো একক জাতীয় joint application নেই: প্রতিটি Lithuania-র university-র নিজস্ব online application portal আর autumn intake-এর নিজস্ব deadline আছে, তাই সঠিক তারিখ university আর programme অনুযায়ী আলাদা। এই guide-এর চার university-র 2027-entry উদাহরণ: VMU non-EU ১ Nov 2026–১ May 2027 (fee EUR 150); Vilnius University non-EU/EFTA deadline ১ May (programme উদাহরণ); KTU September 2027 শুরুর জন্য ৩১ May 2027-এর মধ্যে আবেদন; ISM visa-regime দেশের main admission ৩১ May 2027-এর মধ্যে (early admission ৩০ Apr 2027)। Programme deadline আলাদা হতে পারে — নিরাপদ তারিখ আপনার programme page-এর সবচেয়ে আগের deadline; না থাকলে application fee দেওয়ার আগে admissions থেকে deadline লিখিত নিন। ভর্তি ও tuition দেওয়ার (বা state-funded/scholarship নিশ্চিত হওয়ার) পরে university MIGRIS-এর জন্য EPIS mediation-letter number দেয়। আপনি এখন: (১) programme বেছে admissions-কে HSC/degree গ্রহণ ও OMPT নিয়ে লিখিত জিজ্ঞাসা করুন; (২) আবেদন করে শুধু বলা application fee দিন; (৩) offer পেলে tuition দেওয়ার আগে D/TRP ক্রম, VFS Delhi-র জন্য Indian visa ও funds অঙ্ক লিখিত নিশ্চিত করুন।',
      ),
    ],
    [LT_VU_BACHELORS, LT_STUDYIN_VISAS, LT_VMU_TUITION, LT_KTU_2027, LT_ISM_ADMISSION, LT_VU_MASTER_EXAMPLE],
    { kind: 'guidance' },
  );

// ------------------------------------------------------------------ documents

const MIGRIS = b('The Migration Department under the Ministry of the Interior (Migris).', 'Ministry of the Interior-এর অধীনে Migration Department (Migris)।');

export const LT_DOCUMENTS: GuideDocument[] = [
  {
    id: 'passport',
    name: b('Passport', 'Passport (পাসপোর্ট)'),
    why: b('Needed for the university application and as your identity document for the residence permit or visa.', 'University-র আবেদনে আর residence permit বা visa-তে পরিচয়ের document হিসেবে লাগে।'),
    who: MIGRIS,
    when: b('From the application through the whole residence-permit process.', 'আবেদন থেকে পুরো residence-permit প্রক্রিয়া পর্যন্ত।'),
    where: b('Submitted via the MIGRIS online system and at your appointment (in person or at an external service provider/VFS).', 'MIGRIS online system-এ আর appointment-এ (সশরীরে বা external service provider/VFS-এ) জমা দিতে হয়।'),
    prepare: b('Keep it valid for at least 2 years where possible; a shorter validity shortens your permit.', 'যত সম্ভব অন্তত ২ বছর বৈধ রাখুন; কম হলে আপনার permit-এর মেয়াদও কমে যায়।'),
    groups: ['general', 'visa'],
    sources: [LT_EU_PORTAL],
  },
  {
    id: 'academic',
    name: b('Certificates and transcripts', 'সনদ আর transcript'),
    why: b('University document (before admission): shows your previous education qualifies you for the programme and is used for academic recognition.', 'University-র document (ভর্তির আগে): দেখায় আগের পড়া programme-এর যোগ্যতা দেয়, আর academic recognition-এ ব্যবহার হয়।'),
    who: b('The university you apply to.', 'যে university-তে আবেদন করছেন।'),
    when: b('With your application, by the university\'s deadline.', 'University-র শেষ তারিখের মধ্যে আবেদনের সঙ্গে।'),
    where: b('Uploaded to the university\'s own application portal.', 'University-র নিজস্ব application portal-এ upload।'),
    prepare: b('Documents not in English or Lithuanian need an official translation. For Bangladesh: Lithuania objected to Bangladesh\'s Apostille accession (HCCH, 27 Jan 2025), so an apostille alone may not be accepted — get the exact legalisation chain from admissions in writing before paying anyone.', 'ইংরেজি বা Lithuanian-এ না থাকলে official translation লাগে। Bangladesh-এর জন্য: Lithuania Bangladesh-এর Apostille accession-এ objection দিয়েছে (HCCH, ২৭ Jan 2025), তাই শুধু apostille গ্রহণযোগ্য নাও হতে পারে — কাউকে টাকা দেওয়ার আগে admissions থেকে সঠিক legalisation chain লিখিত নিন।'),
    groups: ['general', 'program'],
    sources: [LT_VU_BACHELORS],
  },
  {
    id: 'english',
    name: b('English proficiency proof', 'ইংরেজি দক্ষতার প্রমাণ'),
    why: b('University document for English-taught programmes; accepted tests and minimum scores are set by each university (and sometimes its own English test).', 'ইংরেজি-মাধ্যম programme-এর university document; গ্রহণযোগ্য test আর ন্যূনতম score প্রতিটি university ঠিক করে (কখনো নিজস্ব English test-ও)।'),
    who: b('The university you apply to.', 'যে university-তে আবেদন করছেন।'),
    when: b('By the programme\'s deadline.', 'Programme-এর শেষ তারিখের মধ্যে।'),
    where: b('As instructed by the university\'s admissions page.', 'University-র admissions page-এর নির্দেশ অনুযায়ী।'),
    prepare: b('IELTS, TOEFL, Cambridge English and similar tests are commonly accepted; check the university\'s own defined list.', 'IELTS, TOEFL, Cambridge English আর এরকম test সাধারণত গ্রহণযোগ্য; university-র নিজস্ব তালিকা দেখুন।'),
    groups: ['program'],
    sources: [LT_VU_BACHELORS],
  },
  {
    id: 'country-specific',
    name: b('Country-specific documents (Bangladesh)', 'দেশ-নির্দিষ্ট document (Bangladesh)'),
    why: b('Vilnius University programme pages state applicants from Bangladesh, Nepal and Pakistan must submit an OMPT (Online Mathematics Placement Test) certificate, minimum 55% (type A/B/C/E by programme, e.g. Global Marketing OMPT-A). Other universities may differ.', 'Vilnius University-র programme page বলে Bangladesh, Nepal ও Pakistan-এর আবেদনকারীদের OMPT (Online Mathematics Placement Test) certificate দিতে হয়, সর্বনিম্ন 55% (programme অনুযায়ী type A/B/C/E, যেমন Global Marketing-এ OMPT-A)। অন্য university-তে আলাদা হতে পারে।'),
    who: b('The university\'s admissions office.', 'University-র admissions office।'),
    when: b('With your application.', 'আবেদনের সঙ্গে।'),
    where: b('The university\'s own country-specific requirements page.', 'University-র নিজস্ব country-specific requirements page।'),
    prepare: b('SKVC (Lithuania\'s Centre for Quality Assessment in Higher Education) lists for Bangladesh: Higher Secondary Certificate, HSC academic transcript, Secondary School Certificate and SSC academic transcript — so HSC is the named secondary credential for recognition, but admission and grades are still the university\'s decision. Legalisation: Bangladesh joined the Apostille Convention (in force 30 Mar 2025) BUT Lithuania objected to Bangladesh\'s accession on 27 Jan 2025 (HCCH), so do NOT assume a Bangladeshi apostille is accepted in Lithuania. Decision path before paying any legalisation agent: email admissions: “Lithuania objected to Bangladesh\'s Apostille accession; exactly which legalisation/attestation chain do you require for my HSC/SSC documents, and must originals be posted?” Follow that written chain only.', 'SKVC (Lithuania-র Centre for Quality Assessment in Higher Education) Bangladesh-এর জন্য তালিকা দেয়: Higher Secondary Certificate, HSC academic transcript, Secondary School Certificate ও SSC academic transcript — অর্থাৎ recognition-এর জন্য HSC-ই নামযুক্ত secondary credential, কিন্তু ভর্তি ও grade-এর সিদ্ধান্ত university-র। Legalisation: Bangladesh Apostille Convention-এ যোগ দিয়েছে (কার্যকর ৩০ Mar 2025) কিন্তু Lithuania ২৭ Jan 2025-এ Bangladesh-এর accession-এ objection দিয়েছে (HCCH), তাই Bangladeshi apostille Lithuania-তে গ্রহণযোগ্য ধরে নেবেন না। কোনো legalisation agent-কে টাকা দেওয়ার আগে সিদ্ধান্ত-পথ: admissions-কে email করুন: “Lithuania objected to Bangladesh\'s Apostille accession; exactly which legalisation/attestation chain do you require for my HSC/SSC documents, and must originals be posted?” শুধু সেই লিখিত chain অনুসরণ করুন।'),
    groups: ['general', 'bangladesh'],
    status: 'partly-verified',
    sources: [LT_VU_PROGRAMME, LT_VU_BACHELORS, LT_SKVC_BD, LT_HCCH_BD],
  },
  {
    id: 'research',
    name: b('Doctoral application documents (PhD)', 'Doctoral আবেদনের document (PhD)'),
    why: b('Doctoral admission (research proposal, supervisor agreement) is decided by each university\'s own doctoral programme.', 'Doctoral ভর্তি (research proposal, supervisor agreement) প্রতিটি university-র নিজস্ব doctoral programme ঠিক করে।'),
    who: b('The university\'s doctoral school.', 'University-র doctoral school।'),
    when: b('By the doctoral programme\'s own deadline.', 'Doctoral programme-এর নিজস্ব শেষ তারিখের মধ্যে।'),
    where: b('The university\'s doctoral admissions page.', 'University-র doctoral admissions page।'),
    prepare: b('Not verified here as a general rule — follow the programme.', 'সাধারণ নিয়ম হিসেবে এখানে যাচাই হয়নি — programme অনুসরণ করুন।'),
    groups: ['program'],
    degrees: ['phd'],
    status: 'not-verified',
    sources: [LT_STUDYIN_FEES],
  },
  {
    id: 'epis',
    name: b('EPIS mediation-letter number', 'EPIS mediation-letter number (মধ্যস্থতা-চিঠির নম্বর)'),
    why: b('Residence-permit requirement: your institution submits this mediation letter electronically through EPIS, and you quote its number on your MIGRIS application.', 'Residence-permit-এর শর্ত: আপনার প্রতিষ্ঠান EPIS-এর মাধ্যমে electronically এই mediation letter জমা দেয়, আর আপনি MIGRIS আবেদনে এর number দেন।'),
    who: b('Your university, after admission (and after tuition is paid where required).', 'ভর্তির পর (আর প্রয়োজন হলে tuition দেওয়ার পর) আপনার university।'),
    when: b('Before you submit the residence-permit or visa application.', 'Residence-permit বা visa আবেদনের আগে।'),
    where: b('Submitted by the university through EPIS; you use the number in MIGRIS.', 'University EPIS-এর মাধ্যমে জমা দেয়; আপনি MIGRIS-এ number ব্যবহার করেন।'),
    prepare: b('Request it from your university\'s International Office as soon as you are admitted.', 'ভর্তি হওয়ার সাথে সাথেই university-র International Office-এর কাছে চান।'),
    groups: ['visa'],
    sources: [LT_EU_PORTAL, LT_ISM_MIGRATION],
  },
  {
    id: 'finance',
    name: b('Proof of funds', 'টাকার প্রমাণ'),
    why: b('Residence-permit or visa requirement: a bank statement (or proof of regular income, or a parent\'s financial-support letter) showing enough money for your stay, tied to the Lithuanian minimum monthly wage.', 'Residence-permit বা visa-র শর্ত: bank statement (বা নিয়মিত income-এর প্রমাণ, বা বাবা-মায়ের আর্থিক সহায়তার চিঠি) যা Lithuania-র minimum monthly wage-এর সাথে যুক্ত পর্যাপ্ত টাকা দেখায়।'),
    who: MIGRIS,
    when: b('When you submit the application.', 'আবেদন জমার সময়।'),
    where: b('Uploaded in MIGRIS.', 'MIGRIS-এ upload।'),
    prepare: b('The exact euro amount moves with the minimum monthly wage — confirm the current figure with your university or the Migration Department before applying.', 'সঠিক euro পরিমাণ minimum monthly wage-এর সাথে বদলায় — আবেদনের আগে university বা Migration Department-এর কাছে বর্তমান পরিমাণ যাচাই করুন।'),
    groups: ['visa', 'bangladesh'],
    sources: [LT_ISM_MIGRATION],
  },
  {
    id: 'insurance',
    name: b('Health insurance document', 'Health insurance-এর document'),
    why: b('Residence-permit or visa requirement: private insurance (or proof of compulsory insurance) covering urgent medical care and, in some readings, return transport.', 'Residence-permit বা visa-র শর্ত: urgent চিকিৎসা আর কিছু source অনুযায়ী ফিরতি পরিবহন কভার করা private insurance (বা compulsory insurance-এর প্রমাণ)।'),
    who: MIGRIS,
    when: b('With the application; valid for your whole stay.', 'আবেদনের সঙ্গে; পুরো থাকার সময় বৈধ।'),
    where: b('Uploaded in MIGRIS.', 'MIGRIS-এ upload।'),
    prepare: b('The minimum sum is disputed between sources (EUR 6,000 to EUR 10,000+ for a TRP) — check the exact figure with your own institution before buying a policy.', 'সর্বনিম্ন sum নিয়ে source-গুলোর মধ্যে মতভেদ আছে (TRP-এর জন্য EUR 6,000 থেকে EUR 10,000+) — policy কেনার আগে আপনার প্রতিষ্ঠানের কাছে সঠিক পরিমাণ যাচাই করুন।'),
    groups: ['visa', 'arrival'],
    sources: [LT_EU_PORTAL, LT_ISM_MIGRATION],
  },
  {
    id: 'residence-declaration',
    name: b('Declaration of your place of residence', 'থাকার জায়গার declaration'),
    why: b('After your TRP is issued, Lithuanian law requires you to declare the address where you live; a proof-of-accommodation document is also needed at the application stage.', 'আপনার TRP ইস্যু হওয়ার পর, Lithuania-র আইন অনুযায়ী আপনাকে থাকার ঠিকানা declare করতে হয়; আবেদনের সময়ও থাকার জায়গার প্রমাণ লাগে।'),
    who: MIGRIS,
    when: b('At application (accommodation proof) and again after arrival, once you have an address.', 'আবেদনের সময় (থাকার প্রমাণ) আর পৌঁছানোর পর, ঠিকানা পেলে, আবারও।'),
    where: b('Declared through MIGRIS or at the local Migration Department office.', 'MIGRIS-এর মাধ্যমে বা স্থানীয় Migration Department office-এ declare করতে হয়।'),
    prepare: b('You may indicate on the application that you will declare residence within one month of arrival.', 'আবেদনে বলা যায় যে পৌঁছানোর এক মাসের মধ্যে থাকার ঠিকানা declare করবেন।'),
    groups: ['visa', 'arrival'],
    sources: [LT_EU_PORTAL, LT_ISM_MIGRATION],
  },
];

// ------------------------------------------------------------------ costs (EUR, never converted)

const PERMIT_FEE: GuideCost = { id: 'visa-fee', label: b('Temporary Residence Permit for studies (general order)', 'পড়ার Temporary Residence Permit (general order)'), value: b('EUR 80 general (urgent EUR 320 per ISM, not listed on Migration fee page — confirm in MIGRIS)', 'EUR 80 general (ISM অনুযায়ী urgent EUR 320, Migration fee page-এ তালিকাভুক্ত নেই — MIGRIS-এ নিশ্চিত করুন)'), amount: { value: 80, currency: 'EUR', period: 'one-time' }, source: LT_MIGRIS_FEES };
const FUNDS: GuideCost = { id: 'funds-living', label: b('Funds to show (2026 formula: 0.5 MMA x 12 + 1 MMA return)', 'দেখানোর টাকা (2026 সূত্র: 0.5 MMA x ১২ + 1 MMA ফিরতি)'), value: b('EUR 8,071 (EUR 576.50 x 12 + EUR 1,153; partly-verified, recheck January)', 'EUR 8,071 (EUR 576.50 x ১২ + EUR 1,153; partly-verified, January-তে আবার যাচাই)'), status: 'partly-verified', amount: { value: 8071, currency: 'EUR', period: 'year' }, source: LT_ISM_MIGRATION };
const APP_FEE: GuideCost = { id: 'application-fee', label: b('University application fee (examples: VU/KTU EUR 100, VMU EUR 150)', 'University-র application fee (উদাহরণ: VU/KTU EUR 100, VMU EUR 150)'), value: b('EUR 100-150 per application', 'প্রতি আবেদনে EUR 100–150'), amount: { value: 100, currency: 'EUR', period: 'one-time' }, source: LT_VU_BACHELORS };
const TUITION_BACHELORS: GuideCost = { id: 'tuition', label: b("Tuition — Bachelor's (Study in Lithuania, national average)", "Tuition — Bachelor's (Study in Lithuania, জাতীয় গড়)"), value: b('From EUR 1,300 a year', 'বছরে EUR 1,300 থেকে'), status: 'partly-verified', amount: { value: 1300, currency: 'EUR', period: 'year' }, source: LT_STUDYIN_FEES };
const TUITION_MASTERS: GuideCost = { id: 'tuition', label: b("Tuition — Master's (Study in Lithuania, national average)", "Tuition — Master's (Study in Lithuania, জাতীয় গড়)"), value: b('From EUR 2,300 a year', 'বছরে EUR 2,300 থেকে'), status: 'partly-verified', amount: { value: 2300, currency: 'EUR', period: 'year' }, source: LT_STUDYIN_FEES };
const TUITION_PHD: GuideCost = { id: 'tuition', label: b('Tuition — PhD (Study in Lithuania, national average; state-funded places also exist for international students)', 'Tuition — PhD (Study in Lithuania, জাতীয় গড়; international student-দের জন্য state-funded জায়গাও আছে)'), value: b('From EUR 8,400 a year (or tuition-free if you win a state-funded place)', 'বছরে EUR 8,400 থেকে (বা state-funded জায়গা পেলে tuition-free)'), status: 'partly-verified', amount: { value: 8400, currency: 'EUR', period: 'year' }, source: LT_STUDYIN_FEES };
const FIRST_YEAR: GuideCost = { id: 'first-year', label: b('First year cash estimate (bachelor example, known vs unknown)', 'প্রথম বছর হাতে রাখার estimate (bachelor উদাহরণ, জানা বনাম অজানা)'), value: b('Known: KTU tuition EUR 3,250-5,676 + application EUR 100 + TRP EUR 80 = EUR 3,430-5,856; living at funds level EUR 6,918 gives about EUR 10,348-12,774. Do NOT budget on the EUR 1,300 national-average starting figure — the named university examples start at EUR 3,250. Dorm example: Vilnius University dorm EUR 90-130/month, arrival deposit at least EUR 150. Still unknown extra: VFS service fee, Indian visa fee, Dhaka-Delhi-Lithuania travel, insurance premium, legalisation — get each as a written quote in this order (university, consul.in@urm.lt, insurer, legalisation only after admissions chain) before paying tuition. Estimate, not a fee.', 'জানা: KTU tuition EUR 3,250–5,676 + application EUR 100 + TRP EUR 80 = EUR 3,430–5,856; funds স্তরে living EUR 6,918 ধরলে প্রায় EUR 10,348–12,774। EUR 1,300 জাতীয়-গড় শুরুর অঙ্ক ধরে বাজেট করবেন না — নামযুক্ত university উদাহরণ EUR 3,250 থেকে শুরু। Dorm উদাহরণ: Vilnius University dorm মাসে EUR 90–130, arrival deposit অন্তত EUR 150। এখনো অজানা বাড়তি: VFS service fee, Indian visa fee, Dhaka-Delhi-Lithuania যাতায়াত, insurance premium, legalisation — tuition দেওয়ার আগে এই ক্রমে প্রতিটির লিখিত quote নিন (university, consul.in@urm.lt, insurer, legalisation শুধু admissions-এর chain পাওয়ার পর)। এটা estimate, fee নয়।'), status: 'partly-verified', source: LT_STUDYIN_FEES };
const UNVERIFIED: GuideCost[] = [
  { id: 'insurance', label: b('Health insurance (TRP)', 'Health insurance (TRP)'), value: b('Disputed between sources (EUR 6,000–10,000+ sum insured) — check with your institution', 'Source-গুলোর মধ্যে মতভেদ (EUR 6,000–10,000+ sum insured) — আপনার প্রতিষ্ঠানের কাছে যাচাই করুন'), status: 'needs-review', source: LT_EU_PORTAL },
  { id: 'rent', label: b('Accommodation (dorm example; private rent not verified)', 'বাসাভাড়া (dorm উদাহরণ; private ভাড়া অযাচাই)'), value: b('Vilnius University dorm EUR 90/month triple, EUR 130 double (stay over 2 months), arrival deposit at least EUR 150; VMU monthly expenses about EUR 450 estimate (Study in Lithuania). Private rent: get the dorm/private price and deposit in writing from your university before signing anything.', 'Vilnius University dorm triple মাসে EUR 90, double EUR 130 (২ মাসের বেশি থাকলে), arrival deposit অন্তত EUR 150; VMU মাসিক খরচ প্রায় EUR 450 estimate (Study in Lithuania)। Private ভাড়া: কিছু সই করার আগে university থেকে dorm/private দাম ও deposit লিখিত নিন।'), status: 'partly-verified', source: LT_VU_DORM },
];

// ------------------------------------------------------------------ common sections

const commonTail = () => [
  { id: 'costs', title: b('Costs', 'খরচ'), items: [{ embed: 'costs' as const }, funds('funds')] },
  { id: 'documents', title: b('Documents', 'Documents'), items: [{ embed: 'documents' as const }] },
  {
    id: 'universities',
    title: b('Universities', 'University'),
    items: [
      qa('types', b('Which universities are there?', 'কোন কোন university আছে?'), [b('The examples below are Lithuanian universities, listed alphabetically, not ordered by quality. Tuition, entry requirements and scholarships differ at each, so check the official page.', 'নিচের উদাহরণগুলো Lithuania-র university, বর্ণানুক্রমে, মান অনুযায়ী নয়। Tuition, ভর্তির শর্ত আর scholarship প্রতিটিতে আলাদা, তাই official page দেখুন।')], [LT_STUDYIN_FEES]),
      { embed: 'universities' as const },
    ],
  },
  { id: 'work', title: b('Working while studying', 'পড়ার সময় কাজ'), items: [work('work')] },
  { id: 'visa', title: b('Residence permit', 'Residence permit'), items: [permit('visa'), insurance('insurance')] },
  { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [after('after')] },
];

// ------------------------------------------------------------------ Bachelor's

const BACHELORS: DegreeGuide = {
  level: 'bachelors',
  card: b('No national joint application · TRP state fee EUR 80', 'কোনো জাতীয় joint application নেই · TRP state fee EUR 80'),
  intro: b(
    "For an English-taught bachelor's in Lithuania you need secondary education that qualifies you for higher education in your home country, plus the university's own and country-specific requirements (often an English test or the university's own test, a motivation letter, and for Bangladeshi applicants a separate country-specific document list at some universities). You apply directly to each university's own portal (no national joint application), pay the application and tuition fees, and apply for a Temporary Residence Permit once admitted.",
    "Lithuania-এ ইংরেজি-মাধ্যম bachelor's-এর জন্য লাগে এমন secondary education, যা আপনার দেশে উচ্চশিক্ষার যোগ্যতা দেয়, সঙ্গে university-র নিজস্ব আর country-specific শর্ত (প্রায়ই English test বা university-র নিজস্ব test, motivation letter, আর কিছু university-তে Bangladesh-এর আবেদনকারীদের জন্য আলাদা country-specific document তালিকা)। আবেদন করতে হয় সরাসরি প্রতিটি university-র নিজস্ব portal-এ (কোনো জাতীয় joint application নেই), application আর tuition fee দিয়ে, আর ভর্তি হওয়ার পর Temporary Residence Permit-এর আবেদন করে।",
  ),
  costs: { official: [PERMIT_FEE, FUNDS, APP_FEE], estimates: [TUITION_BACHELORS, FIRST_YEAR, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Most asked: requirements and HSC', 'সবচেয়ে বেশি জিজ্ঞাসা: শর্ত আর HSC'),
      items: [
        qa(
          'requirements',
          b("What do you need to study a Bachelor's in Lithuania from Bangladesh?", "Bangladesh থেকে Lithuania-এ Bachelor's পড়তে কী কী লাগে?"),
          [b('Secondary education that qualifies you for higher education at home, the university\'s general and country-specific requirements (Vilnius University, for example, lists Bangladesh among the countries with their own extra requirements), an English-proficiency proof, a motivation letter, the university application fee (around EUR 100), tuition paid, proof of funds, insurance and a Temporary Residence Permit (state fee EUR 80).', 'দেশে উচ্চশিক্ষার যোগ্যতা দেয় এমন secondary education, university-র সাধারণ আর country-specific শর্ত (যেমন Vilnius University Bangladesh-কে নিজের আলাদা শর্তযুক্ত দেশের তালিকায় রাখে), English-proficiency-র প্রমাণ, motivation letter, university-র application fee (প্রায় EUR 100), tuition দেওয়া, টাকার প্রমাণ, insurance আর Temporary Residence Permit (state fee EUR 80)।'), CHECK_UNI],
          [LT_VU_BACHELORS, LT_MIGRIS_FEES, LT_ISM_MIGRATION],
        ),
        qa(
          'hsc',
          b("Can you go straight into a Bachelor's after HSC?", "HSC শেষ করে কি সরাসরি Bachelor's-এ যাওয়া যায়?"),
          [b('Partly verified: SKVC lists the Bangladesh Higher Secondary Certificate (+ HSC transcript, SSC and SSC transcript) as the secondary credential for recognition in Lithuania, and Vilnius University asks for secondary education granting access to higher education at home with a maximum 5-year gap for non-EU/EFTA applicants. That supports HSC as the entry credential, but direct entry to a specific programme still depends on grades/subjects and the university\'s own decision — no official page read guarantees entry with HSC alone. Verified extras: VU Bangladeshi applicants need OMPT minimum 55% (type and threshold by programme); KTU states high-school certificate, maximum 3 years after graduation, CGPA above 60% in each entry subject. Decision path before paying the application fee: email admissions with your HSC year, GPA and subjects: “Is my Bangladesh HSC accepted for direct entry to [programme], which OMPT type/score, what grade average, and which legalisation chain (Lithuania objected to Bangladesh Apostille)?” Apply only on a written yes.', 'Partly-verified: SKVC Bangladesh-এর Higher Secondary Certificate (+ HSC transcript, SSC ও SSC transcript)-কে Lithuania-তে recognition-এর secondary credential হিসেবে তালিকাভুক্ত করে, আর Vilnius University দেশে উচ্চশিক্ষার যোগ্যতা দেয় এমন secondary education চায়, non-EU/EFTA আবেদনকারীদের সর্বোচ্চ ৫ বছরের gap সহ। এতে HSC entry credential হিসেবে সমর্থিত, কিন্তু নির্দিষ্ট programme-এ সরাসরি ভর্তি grade/subject ও university-র সিদ্ধান্তের ওপর নির্ভর করে — পড়া কোনো অফিসিয়াল page HSC একাই ভর্তির নিশ্চয়তা দেয় না। যাচাই করা বাড়তি: VU-তে Bangladeshi আবেদনকারীদের OMPT সর্বনিম্ন 55% (programme অনুযায়ী type ও threshold); KTU বলে high-school certificate, graduation-এর সর্বোচ্চ ৩ বছর, প্রতিটি entry subject-এ CGPA 60%-এর বেশি। Application fee দেওয়ার আগে সিদ্ধান্ত-পথ: HSC-র বছর, GPA ও subject জানিয়ে admissions-কে email করুন: “Is my Bangladesh HSC accepted for direct entry to [programme], which OMPT type/score, what grade average, and which legalisation chain (Lithuania objected to Bangladesh Apostille)?” লিখিত হ্যাঁ পেলেই আবেদন করুন।')],
          [LT_VU_BACHELORS, LT_SKVC_BD, LT_HCCH_BD],
          { status: 'partly-verified' },
        ),
      ],
    },
    { id: 'apply', title: b('Applying', 'আবেদন'), items: [apply('process')] },
    {
      id: 'language',
      title: b('English and Lithuanian', 'ইংরেজি আর Lithuanian'),
      items: [
        qa(
          'english',
          b("How much IELTS do you need for a Bachelor's in Lithuania?", "Lithuania-এ Bachelor's-এ IELTS কত লাগে?"),
          [b('Set by each university: Kaunas University of Technology, for example, accepts IELTS 5.5 or above (with every component at least 5.5), TOEFL iBT 75 or above, or CEFR B2 or above; Vilnius University programme examples ask IELTS Academic 6.0+ (B2); other universities set their own list and KTU may run its own free English test if you have none. This guide covers English-taught programmes only; Lithuanian-taught programmes have their own language requirement.', 'প্রতিটি university নিজে ঠিক করে: যেমন Kaunas University of Technology IELTS 5.5 বা তার বেশি (প্রতিটি অংশে অন্তত 5.5), TOEFL iBT 75 বা তার বেশি, বা CEFR B2 বা তার বেশি গ্রহণ করে; Vilnius University-র programme উদাহরণে IELTS Academic 6.0+ (B2) চায়; অন্য university নিজস্ব তালিকা ঠিক করে আর KTU-তে test না থাকলে নিজস্ব বিনামূল্যের English test হতে পারে। এই guide শুধু ইংরেজি-মাধ্যম programme নিয়ে; Lithuanian-মাধ্যম programme-এর নিজস্ব ভাষার শর্ত আছে।'), CHECK_UNI],
          [LT_VU_BACHELORS],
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
          b("How much is a Bachelor's in Lithuania?", "Lithuania-এ Bachelor's-এ খরচ কত?"),
          [b('Study in Lithuania states the national average starts from EUR 1,300 a year for bachelor\'s studies — that is a starting average across all institutions, NOT a budget figure for the universities named here: Kaunas University of Technology charges EUR 3,250–5,676 a year by study field for 2026/27, and Vytautas Magnus University EUR 3,250–4,400 a year. Budget from your programme\'s own tuition page/offer letter only.', 'Study in Lithuania বলে bachelor\'s পড়ায় জাতীয় গড় শুরু হয় বছরে EUR 1,300 থেকে — এটা সব প্রতিষ্ঠানের শুরুর গড়, এখানে নামযুক্ত university-গুলোর বাজেটের অঙ্ক নয়: Kaunas University of Technology 2026/27-এ study field অনুযায়ী বছরে EUR 3,250–5,676 নেয়, আর Vytautas Magnus University বছরে EUR 3,250–4,400। শুধু নিজের programme-এর tuition page/offer letter ধরে বাজেট করুন।')],
          [LT_STUDYIN_FEES],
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
  card: b("Bachelor's needed · state scholarship quotas do not list Bangladesh", "Bachelor's লাগে · সরকারি scholarship quota-তে Bangladesh নেই"),
  intro: b(
    "A Lithuanian master's needs a bachelor's degree (or equivalent) plus the university's own and programme-specific requirements. Each university runs its own application and sets its own tuition (national average from EUR 2,300 a year, Study in Lithuania). The Lithuanian State Scholarship covers full-time master's studies with a monthly stipend, but its named quota does not currently include Bangladesh — check each university's own fee-waiver scholarships instead.",
    "Lithuania-র master's-এ লাগে bachelor's degree (বা সমমান) সঙ্গে university-র নিজস্ব আর programme-specific শর্ত। প্রতিটি university নিজস্ব আবেদন চালায় আর নিজস্ব tuition ঠিক করে (জাতীয় গড় বছরে EUR 2,300 থেকে, Study in Lithuania)। Lithuanian State Scholarship full-time master's পড়ায় মাসিক stipend সহ কভার করে, কিন্তু এর নামযুক্ত quota-তে এখন Bangladesh নেই — তার বদলে প্রতিটি university-র নিজস্ব fee-waiver scholarship দেখুন।",
  ),
  costs: { official: [PERMIT_FEE, FUNDS, APP_FEE], estimates: [TUITION_MASTERS, FIRST_YEAR, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'bachelor',
          b("What do you need for a Master's in Lithuania?", "Lithuania-এ Master's-এ কী লাগে?"),
          [b("A bachelor's degree (or equivalent) recognised as giving access to the programme, plus the university's own requirements (English proof, motivation letter, sometimes an interview or portfolio). How Lithuanian universities assess a Bangladeshi bachelor's degree specifically was not verified here.", "Programme-এর যোগ্যতা দেয় বলে স্বীকৃত bachelor's degree (বা সমমান), সঙ্গে university-র নিজস্ব শর্ত (English প্রমাণ, motivation letter, কখনো interview বা portfolio)। Lithuania-র university Bangladesh-এর bachelor's degree ঠিক কীভাবে মূল্যায়ন করে, এখানে যাচাই হয়নি।"), CHECK_UNI],
          [LT_VU_BACHELORS],
          { status: 'partly-verified' },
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
          [b('No single national minimum; verified examples: KTU master\'s IELTS at least 6.0 with every component at least 5.5 (CEFR C1, TOEFL iBT 85); ISM master\'s IELTS Academic 6.5 with each subsection at least 6.0; Vilnius University master examples range from IELTS 5.5+ (B2, one programme) to 6.5+ (other programmes). Safe planning score: IELTS 6.5 with no component below 6.0 covers all examples read; confirm your programme page before booking a test.', 'একক জাতীয় ন্যূনতম নেই; যাচাই করা উদাহরণ: KTU master\'s-এ IELTS অন্তত 6.0, প্রতিটি অংশে অন্তত 5.5 (CEFR C1, TOEFL iBT 85); ISM master\'s-এ IELTS Academic 6.5, প্রতিটি subsection-এ অন্তত 6.0; Vilnius University master উদাহরণ IELTS 5.5+ (B2, একটি programme) থেকে 6.5+ (অন্য programme)। নিরাপদ পরিকল্পনার score: কোনো অংশ 6.0-এর নিচে নয় এমন IELTS 6.5 পড়া সব উদাহরণ কভার করে; test বুক করার আগে programme page নিশ্চিত করুন।'), CHECK_UNI],
          [LT_KTU_MASTER, LT_ISM_ADMISSION, LT_VU_MASTER_EXAMPLE],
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
          b("How much is a Master's in Lithuania?", "Lithuania-এ Master's-এ খরচ কত?"),
          [b("Study in Lithuania states the national average starts from EUR 2,300 a year; examples: Kaunas University of Technology charges EUR 3,250–5,676 a year by study field (2026/27), and Vytautas Magnus University EUR 3,250–4,400 a year for its bachelor's fields (its master's chart was not itemised on the page read).", "Study in Lithuania বলে জাতীয় গড় শুরু হয় বছরে EUR 2,300 থেকে; উদাহরণ: Kaunas University of Technology 2026/27-এ study field অনুযায়ী বছরে EUR 3,250–5,676 নেয়, আর Vytautas Magnus University-র bachelor's field-এ বছরে EUR 3,250–4,400 (এর master's chart পড়া page-এ তালিকাভুক্ত ছিল না)।")],
          [LT_STUDYIN_FEES],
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
  card: b('State-funded places open to non-EU students · work up to 40h/week', 'Non-EU student-দের জন্য state-funded জায়গা খোলা · সপ্তাহে সর্বোচ্চ ৪০ ঘণ্টা কাজ'),
  intro: b(
    'Study in Lithuania confirms that international students, including non-EU students, can apply for state-funded (tuition-free) PhD places, alongside paid places (national average from EUR 8,400 a year). Doctoral students may work up to 40 hours/week (bachelor years 1-2: 20). Admission, supervision and funding are arranged with each university\'s own doctoral school.',
    'Study in Lithuania নিশ্চিত করে যে international student, non-EU student-সহ, state-funded (tuition-free) PhD জায়গার জন্য আবেদন করতে পারেন, paid জায়গার পাশাপাশি (জাতীয় গড় বছরে EUR 8,400 থেকে)। Doctoral student-রা সপ্তাহে সর্বোচ্চ ৪০ ঘণ্টা কাজ করতে পারেন (bachelor ১-২ বর্ষে ২০)। ভর্তি, supervision আর funding প্রতিটি university-র নিজস্ব doctoral school-এর সঙ্গে ঠিক হয়।',
  ),
  costs: { official: [PERMIT_FEE, FUNDS], estimates: [TUITION_PHD, FIRST_YEAR, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'position',
          b('How do you get a PhD in Lithuania?', 'Lithuania-এ কীভাবে PhD পাওয়া যায়?'),
          [
            b('International students, including non-EU students, are eligible for state-funded (tuition-free) doctoral places; paid places also exist (national average from EUR 8,400 a year). Entry requirements, application rounds, English scores and supervisor arrangements are set by each university\'s own doctoral school and were not verified here as general rules.', 'International student, non-EU student-সহ, state-funded (tuition-free) doctoral জায়গার জন্য যোগ্য; paid জায়গাও আছে (জাতীয় গড় বছরে EUR 8,400 থেকে)। ভর্তির শর্ত, আবেদনের সময়, English score আর supervisor-এর ব্যবস্থা প্রতিটি university-র নিজস্ব doctoral school ঠিক করে, সাধারণ নিয়ম হিসেবে এখানে যাচাই হয়নি।'),
            CHECK_UNI,
          ],
          [LT_STUDYIN_FEES],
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
          [b('No national minimum; verified examples: ISM doctoral admission rules (2025) require IELTS Academic 6.0 or TOEFL 79 within the last 2 years; a Vilnius University doctoral programme example requires English C1 (IELTS/TOEFL/Cambridge accepted, score not stated). Decision path: email the doctoral school before applying: “What exact IELTS score and validity period do you require for [doctoral programme/intake]?” Budget/plan for IELTS 6.5 until answered.', 'জাতীয় ন্যূনতম নেই; যাচাই করা উদাহরণ: ISM doctoral admission rules (2025)-এ শেষ ২ বছরের মধ্যে IELTS Academic 6.0 বা TOEFL 79 লাগে; Vilnius University-র একটি doctoral programme উদাহরণে English C1 লাগে (IELTS/TOEFL/Cambridge গ্রহণযোগ্য, score বলা নেই)। সিদ্ধান্ত-পথ: আবেদনের আগে doctoral school-কে email করুন: “What exact IELTS score and validity period do you require for [doctoral programme/intake]?” উত্তর না পাওয়া পর্যন্ত IELTS 6.5 ধরে পরিকল্পনা করুন।')],
          [LT_ISM_ADMISSION, LT_STUDYIN_FEES],
          { status: 'partly-verified' },
        ),
      ],
    },
    ...commonTail(),
  ],
};

// ------------------------------------------------------------------ the country

export const LT_GUIDE: CountryGuide = {
  code: 'LT',
  checkedAt: LT_READ,
  sourcesPerSection: true,
  intro: b(
    "Lithuania has no national joint application: you apply directly to each university's own portal, with its own tuition (national averages from EUR 1,300 a year for bachelor's, EUR 2,300 master's, EUR 8,400 PhD, per Study in Lithuania) and its own English or country-specific requirements — Vilnius University, for example, lists Bangladesh among the countries with extra requirements. Full-time degree students from outside the EU/EEA normally apply for a Temporary Residence Permit (state fee EUR 80), need funds tied to the minimum monthly wage and health insurance (whose minimum sum is disputed between official sources), and may work 20 hours/week in bachelor years 1-2 and 40 hours/week later/master/doctoral (from 22 May 2026). After graduating: 3 months extension plus a 12-month job-search permit, free once. Bangladeshis: D/TRP biometrics at VFS Global in Delhi (embassy does not handle them), VU requires OMPT 55%+, and Lithuania objected to Bangladesh\'s Apostille accession — confirm D/TRP order, Indian visa and legalisation chain in writing before paying tuition. This guide is built from the Migration Department (Migris), the EU Immigration Portal's Lithuania page, Study in Lithuania and university pages.",
    "Lithuania-তে কোনো জাতীয় joint application নেই: সরাসরি প্রতিটি university-র নিজস্ব portal-এ আবেদন করতে হয়, নিজস্ব tuition (জাতীয় গড় bachelor's-এ বছরে EUR 1,300, master's EUR 2,300, PhD EUR 8,400 থেকে, Study in Lithuania অনুযায়ী) আর নিজস্ব English বা country-specific শর্ত সহ — যেমন Vilnius University অতিরিক্ত শর্তযুক্ত দেশের তালিকায় Bangladesh-কে রাখে। EU/EEA-র বাইরের full-time degree student-রা সাধারণত Temporary Residence Permit-এর আবেদন করেন (state fee EUR 80), minimum monthly wage-এর সাথে যুক্ত টাকা আর health insurance লাগে (যার সর্বনিম্ন sum নিয়ে official source-এ মতভেদ আছে), আর bachelor ১-২ বর্ষে সপ্তাহে ২০ ঘণ্টা, পরে/master/doctoral-এ ৪০ ঘণ্টা কাজ করা যায় (২২ May 2026 থেকে)। পড়া শেষে ৩ মাস বাড়তি + ১২ মাসের job-search permit, একবার বিনা খরচে। Bangladeshi-দের জন্য: D/TRP biometrics Delhi-তে VFS Global-এ (দূতাবাস দেখে না), VU-তে OMPT 55%+ লাগে, আর Lithuania Bangladesh-এর Apostille accession-এ objection দিয়েছে — tuition দেওয়ার আগে D/TRP ক্রম, Indian visa ও legalisation chain লিখিত নিশ্চিত করুন। এই guide Migration Department (Migris), EU Immigration Portal-এর Lithuania page, Study in Lithuania আর university-র page থেকে তৈরি।",
  ),
  overview: [
    qa(
      'mistakes',
      b('Which mistakes should you avoid?', 'কোন ভুলগুলো এড়াবেন?'),
      [b('Points from the official sources:', 'Official source থেকে:')],
      [LT_EU_PORTAL, LT_ISM_MIGRATION, LT_MIGRIS_FEES, LT_STUDYIN_SCHOLARSHIPS],
      {
        kind: 'guidance',
        list: [
          b('Assuming the Lithuanian State Scholarship (full-time master\'s) applies to you — its named quota of countries does not currently include Bangladesh.', 'ধরে নেওয়া যে Lithuanian State Scholarship (full-time master\'s) আপনার জন্য প্রযোজ্য — এর নামযুক্ত দেশের quota-তে এখন Bangladesh নেই।'),
          b('Buying health insurance before checking the exact minimum sum with your own institution — official sources disagree (EUR 6,000 vs. EUR 10,000+).', 'নিজের প্রতিষ্ঠানের কাছে সঠিক সর্বনিম্ন sum যাচাই করার আগে health insurance কিনে ফেলা — official source-গুলোর মধ্যে মতভেদ আছে (EUR 6,000 বনাম EUR 10,000+)।'),
          b('Assuming the fund amount is fixed — it is tied to the minimum monthly wage, which rose on 1 January 2026.', 'টাকার পরিমাণ স্থির ধরে নেওয়া — এটা minimum monthly wage-এর সাথে যুক্ত, যা ১ January 2026-এ বেড়েছে।'),
          b('Looking for one national application deadline — each Lithuanian university sets its own.', 'একটি জাতীয় আবেদনের শেষ তারিখ খোঁজা — প্রতিটি Lithuania-র university নিজের তারিখ ঠিক করে।'),
          b('Working over your tier limit: 20h/week bachelor years 1-2, 40h/week later/master/doctoral (from 22 May 2026).', 'স্তরের সীমার বেশি কাজ: bachelor ১-২ বর্ষে সপ্তাহে ২০ ঘণ্টা, পরে/master/doctoral-এ ৪০ ঘণ্টা (২২ May 2026 থেকে)।'),
          b('Paying tuition before confirming in writing the D/TRP order, which Indian visa you need for VFS Delhi biometrics, and the VFS service fee.', 'D/TRP ক্রম, VFS Delhi biometrics-এর জন্য কোন Indian visa লাগবে ও VFS service fee লিখিত নিশ্চিত না করে tuition দেওয়া।'),
          b('Using ISM old funds EUR 7,266 or assuming Bangladeshi apostille works in Lithuania (Lithuania objected, HCCH 27 Jan 2025) — recheck funds each January and get the legalisation chain from admissions in writing.', 'ISM-এর পুরনো funds EUR 7,266 ব্যবহার বা Bangladeshi apostille Lithuania-তে চলবে ধরে নেওয়া (Lithuania objection দিয়েছে, HCCH ২৭ Jan 2025) — প্রতি January funds যাচাই করুন ও admissions থেকে legalisation chain লিখিত নিন।'),
        ],
      },
    ),
  ],
  faqs: [
    qa('requirements', b("What do you need to study a Bachelor's in Lithuania from Bangladesh?", "Bangladesh থেকে Lithuania-এ Bachelor's পড়তে কী কী লাগে?"), [b('Secondary education that qualifies you for higher education at home, the university\'s general and country-specific requirements, English proficiency proof, the application fee (around EUR 100), tuition paid, proof of funds, insurance and a Temporary Residence Permit (state fee EUR 80).', 'দেশে উচ্চশিক্ষার যোগ্যতা দেয় এমন secondary education, university-র সাধারণ আর country-specific শর্ত, English proficiency-র প্রমাণ, application fee (প্রায় EUR 100), tuition দেওয়া, টাকার প্রমাণ, insurance আর Temporary Residence Permit (state fee EUR 80)।')], [LT_VU_BACHELORS, LT_MIGRIS_FEES]),
    qa('hsc', b("Can you go straight into a Bachelor\'s after HSC?", "HSC শেষ করে কি সরাসরি Bachelor\'s-এ যাওয়া যায়?"), [b('SKVC lists HSC (+ transcripts, SSC) as the Bangladesh secondary credential for recognition; programme entry still depends on grades, OMPT (VU Bangladesh 55%+) and gap rules (VU max 5 years, KTU max 3 years). Get a written yes from admissions with your GPA/subjects before paying the application fee.', 'SKVC HSC (+ transcript, SSC)-কে recognition-এর Bangladesh secondary credential হিসেবে তালিকাভুক্ত করে; programme entry তবু grade, OMPT (VU-তে Bangladesh 55%+) ও gap নিয়মের (VU সর্বোচ্চ ৫ বছর, KTU সর্বোচ্চ ৩ বছর) ওপর নির্ভর করে। Application fee দেওয়ার আগে GPA/subject জানিয়ে admissions থেকে লিখিত হ্যাঁ নিন।')], [LT_SKVC_BD, LT_VU_BACHELORS], { status: 'partly-verified' }),
    qa('cost', b('How much does it cost to study in Lithuania?', 'Lithuania-এ পড়াশোনার খরচ কত?'), [b("Study in Lithuania's national averages: from EUR 1,300 a year (bachelor's), EUR 2,300 (master's), EUR 8,400 (PhD, or tuition-free on a state-funded place). The TRP state fee is EUR 80; funds to show are tied to the minimum monthly wage (EUR 8,071 on the 2026 formula, partly-verified).", "Study in Lithuania-র জাতীয় গড়: bachelor's-এ বছরে EUR 1,300 থেকে, master's EUR 2,300, PhD EUR 8,400 (বা state-funded জায়গায় tuition-free)। TRP state fee EUR 80; দেখানোর টাকা minimum monthly wage-এর সাথে যুক্ত (2026 সূত্রে EUR 8,071, partly-verified)।")], [LT_STUDYIN_FEES, LT_MIGRIS_FEES, LT_ISM_MIGRATION], { status: 'partly-verified' }),
    qa('ielts', b('How much IELTS do you need for Lithuania?', 'Lithuania-এ IELTS কত লাগে?'), [b('Set by each university; example: Kaunas University of Technology accepts IELTS 5.5+ with every component at least 5.5, or TOEFL iBT 75+, or CEFR B2+. No single national minimum applies to every university.', 'প্রতিটি university নিজে ঠিক করে; উদাহরণ: Kaunas University of Technology IELTS 5.5+ (প্রতিটি অংশে অন্তত 5.5), বা TOEFL iBT 75+, বা CEFR B2+ গ্রহণ করে। সব university-তে প্রযোজ্য একক জাতীয় ন্যূনতম নেই।')], [LT_VU_BACHELORS], { status: 'partly-verified' }),
    qa('visa', b('What do you need for the residence permit?', 'Residence permit-এর জন্য কী কী লাগে?'), [b('Admission and the EPIS mediation-letter number from your institution, proof of funds, proof of accommodation, health insurance, and the EUR 80 state fee (urgent EUR 320 per ISM, confirm in MIGRIS) for a Temporary Residence Permit based on admission to study.', 'ভর্তি আর আপনার প্রতিষ্ঠানের EPIS mediation-letter number, টাকার প্রমাণ, থাকার জায়গার প্রমাণ, health insurance, আর পড়ায় ভর্তির ভিত্তিতে Temporary Residence Permit-এর জন্য EUR 80 state fee (ISM অনুযায়ী urgent EUR 320, MIGRIS-এ নিশ্চিত করুন)।')], [LT_EU_PORTAL, LT_MIGRIS_FEES, LT_ISM_MIGRATION]),
    qa('work', b('Can you work while studying in Lithuania?', 'Lithuania-এ পড়ার পাশাপাশি কাজ করা যায়?'), [b('Bachelor years 1-2: 20h/week; bachelor years 3-4, master and doctoral: 40h/week (from 22 May 2026).', 'Bachelor ১-২ বর্ষ: সপ্তাহে ২০ ঘণ্টা; bachelor ৩-৪ বর্ষ, master ও doctoral: সপ্তাহে ৪০ ঘণ্টা (২২ May 2026 থেকে)।')], [LT_MIGRA_WORK, LT_STUDYIN_WORK]),
    qa('scholarships', b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'), [b('The Lithuanian State Scholarship for full-time master\'s studies does not currently name Bangladesh in its eligible-country quota. State-funded PhD places are open to non-EU students, KTU waiver is open to all international applicants (full/partial, automatic candidacy); VMU 25-90% waivers are priority-country only and Bangladesh is not listed — check eligibility in writing before paying any fee.', 'Full-time master\'s-এর Lithuanian State Scholarship-এর যোগ্য দেশের quota-তে এখন Bangladesh নেই। State-funded PhD জায়গা non-EU student-দের জন্য খোলা, KTU waiver সব international আবেদনকারীর জন্য খোলা (full/partial, স্বয়ংক্রিয় প্রার্থী); VMU 25–90% waiver শুধু priority দেশের জন্য ও Bangladesh তালিকায় নেই — কোনো fee দেওয়ার আগে যোগ্যতা লিখিত যাচাই করুন।')], [LT_STUDYIN_SCHOLARSHIPS, LT_STUDYIN_FEES], { status: 'partly-verified' }),
    qa('after', b('Can you stay in Lithuania after graduating?', 'পড়া শেষে Lithuania-এ থাকা যায়?'), [b('Yes: 3 months extension in final year plus a 12-month job-search/self-employment permit, free once. Permanent residence needs five continuous lawful years plus other conditions — verify counting/exams in writing.', 'হ্যাঁ: শেষ বছরে ৩ মাস বাড়তি + কাজ খোঁজা/self-employment-এর ১২ মাসের permit, একবার বিনা খরচে। Permanent residence-এ ধারাবাহিক পাঁচ বছর বৈধ থাকা ও অন্য শর্ত লাগে — গণনা/পরীক্ষা লিখিত যাচাই করুন।')], [LT_EU_PORTAL, LT_MIGRIS_FEES]),
    qa('funds', b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'), [b('Tied to the minimum monthly wage, so it changes over time; 2026 arithmetic is EUR 576.50 x 12 + EUR 1,153 = EUR 8,071 (partly-verified). Confirm the current amount with your institution before applying; recheck each January.', 'Minimum monthly wage-এর সাথে যুক্ত, তাই সময়ের সাথে বদলায়; 2026-এর হিসাব EUR 576.50 x ১২ + EUR 1,153 = EUR 8,071 (partly-verified)। আবেদনের আগে প্রতিষ্ঠানের কাছে বর্তমান পরিমাণ যাচাই করুন; প্রতি January আবার দেখুন।')], [LT_ISM_MIGRATION], { status: 'partly-verified' }),
    qa('documents', b('Which documents are needed?', 'কী কী documents লাগে?'), [b('Before admission (university): passport, certificates and transcripts, an English proof, and for Bangladesh possibly extra country-specific documents at some universities. After admission (residence permit): the EPIS mediation-letter number, proof of funds, proof of accommodation, an insurance certificate, and — after arrival — a declaration of your residential address.', 'ভর্তির আগে (university): passport, সনদ আর transcript, English প্রমাণ, আর Bangladesh-এর জন্য কিছু university-তে সম্ভবত অতিরিক্ত country-specific document। ভর্তির পরে (residence permit): EPIS mediation-letter number, টাকার প্রমাণ, থাকার জায়গার প্রমাণ, insurance certificate, আর — পৌঁছানোর পরে — থাকার ঠিকানার declaration।')], [LT_VU_BACHELORS, LT_EU_PORTAL, LT_ISM_MIGRATION]),
    qa('masters', b("What do you need for a Master's?", "Master's-এ কী লাগে?"), [b("A bachelor's degree (or equivalent) and the university's own requirements; tuition from EUR 2,300 a year on the national average, but the named Lithuanian State Scholarship quota does not list Bangladesh.", "Bachelor's degree (বা সমমান) আর university-র নিজস্ব শর্ত; জাতীয় গড়ে tuition বছরে EUR 2,300 থেকে, কিন্তু নামযুক্ত Lithuanian State Scholarship quota-তে Bangladesh নেই।")], [LT_VU_BACHELORS, LT_STUDYIN_FEES, LT_STUDYIN_SCHOLARSHIPS]),
    qa('phd', b('What do you need for a PhD?', 'PhD-তে কী লাগে?'), [b('Apply to a university\'s own doctoral school; international students, including non-EU, are eligible for state-funded (tuition-free) places alongside paid ones. Entry rules are set per university (not verified here as general rules).', 'University-র নিজস্ব doctoral school-এ আবেদন; international student, non-EU সহ, paid জায়গার পাশাপাশি state-funded (tuition-free) জায়গার জন্য যোগ্য। ভর্তির নিয়ম প্রতিটি university ঠিক করে (সাধারণ নিয়ম হিসেবে এখানে যাচাই হয়নি)।')], [LT_STUDYIN_FEES], { status: 'partly-verified' }),
    qa('universities', b('Which universities are there?', 'কোন কোন university আছে?'), [b('Examples on each degree page — ISM University of Management and Economics, Kaunas University of Technology, Vilnius University and Vytautas Magnus University — are listed alphabetically, not ordered by quality.', 'প্রতিটি degree page-এ উদাহরণ — ISM University of Management and Economics, Kaunas University of Technology, Vilnius University আর Vytautas Magnus University — বর্ণানুক্রমে, মান অনুযায়ী সাজানো নয়।')], [LT_STUDYIN_FEES]),
    qa('bangladesh', b('What should a Bangladeshi student know?', 'Bangladesh-এর student-দের কী জানা দরকার?'), [
      b('Verified for Bangladesh: VU requires OMPT 55%+ (type by programme); SKVC lists HSC/SSC documents for recognition; Lithuania objected to Bangladesh\'s Apostille accession (27 Jan 2025), so do not rely on apostille alone; D/TRP applications are submitted at VFS Global in Delhi (embassy does not handle them); the State Scholarship quota and VMU priority-waiver list do not include Bangladesh, while KTU waiver is open to all international applicants. Still unverified: Indian visa type/fee for the Delhi trip and VFS service fee — get both in writing (university + consul.in@urm.lt) before paying tuition.', 'Bangladesh-এর জন্য যাচাই করা: VU-তে OMPT 55%+ লাগে (programme অনুযায়ী type); SKVC recognition-এর জন্য HSC/SSC document তালিকা দেয়; Lithuania Bangladesh-এর Apostille accession-এ objection দিয়েছে (২৭ Jan 2025), তাই শুধু apostille-এর ওপর ভরসা করবেন না; D/TRP আবেদন Delhi-তে VFS Global-এ জমা হয় (দূতাবাস দেখে না); State Scholarship quota ও VMU priority-waiver তালিকায় Bangladesh নেই, আর KTU waiver সব international আবেদনকারীর জন্য খোলা। এখনো অযাচাই: Delhi যাত্রার Indian visa-র ধরন/fee ও VFS service fee — tuition দেওয়ার আগে দুটোই লিখিত নিন (university + consul.in@urm.lt)।'),
    ], [LT_VU_PROGRAMME, LT_SKVC_BD, LT_HCCH_BD, LT_EMBASSY_TRP, LT_STUDYIN_SCHOLARSHIPS, LT_VMU_SCHOLARSHIPS, LT_KTU_MASTER]),
    qa('family', b('Can your spouse or children come with you?', 'স্বামী/স্ত্রী বা সন্তান সঙ্গে আসতে পারেন?'), [b('Two official pictures conflict: Study in Lithuania FAQ says students are granted individual visas ONLY and family may apply for a tourist visa to visit; the EU Immigration Portal describes a family-reunification TRP in general (permit for the sponsor\'s duration, sufficient funds, adequate accommodation, health insurance EUR 6,000, decision within 4 months or 2 months for an extra fee). Whether a bachelor/master/doctoral student sponsor qualifies, and any waiting period, was NOT verified on an official page read today — unofficial claims were not used. Safe assumption: bachelor students plan as if family cannot move with them. Decision path BEFORE paying tuition if family matters: email the Migration Department and your university: “I am a Bangladeshi [bachelor/master/doctoral] student admitted to [programme]; can my spouse/children apply for family-reunification TRP, from when, what funds per adult/child, and where do they submit biometrics from Bangladesh?” Only plan a family move on that written answer.', 'দুটি অফিসিয়াল চিত্রে দ্বিমত: Study in Lithuania FAQ বলে student-দের শুধু individual visa দেওয়া হয় ও পরিবার tourist visa-তে বেড়াতে আবেদন করতে পারেন; EU Immigration Portal সাধারণভাবে family-reunification TRP-র বর্ণনা দেয় (sponsor-এর মেয়াদের permit, পর্যাপ্ত funds, উপযুক্ত বাসা, health insurance EUR 6,000, সিদ্ধান্ত ৪ মাসে বা বাড়তি fee-তে ২ মাসে)। Bachelor/master/doctoral student sponsor যোগ্য কিনা ও অপেক্ষার সময় আছে কিনা আজ পড়া অফিসিয়াল page-এ যাচাই হয়নি — অনানুষ্ঠানিক দাবি ব্যবহার করা হয়নি। নিরাপদ ধারণা: bachelor student পরিবার সঙ্গে যেতে পারবে না ধরে পরিকল্পনা করুন। পরিবার গুরুত্বপূর্ণ হলে tuition দেওয়ার আগে সিদ্ধান্ত-পথ: Migration Department ও university-কে email করুন: “I am a Bangladeshi [bachelor/master/doctoral] student admitted to [programme]; can my spouse/children apply for family-reunification TRP, from when, what funds per adult/child, and where do they submit biometrics from Bangladesh?” শুধু সেই লিখিত উত্তরেই পরিবার নেওয়ার পরিকল্পনা করুন।')], [LT_STUDYIN_FAQ, LT_EU_FAMILY], { status: 'partly-verified', discrepancy: b('Study in Lithuania: individual visa only. EU Portal: family-reunification TRP exists in general; student-sponsor eligibility unverified.', 'Study in Lithuania: শুধু individual visa। EU Portal: সাধারণভাবে family-reunification TRP আছে; student-sponsor যোগ্যতা অযাচাই।') }),
    qa('first-steps', b('What are your first 3 steps?', 'আপনার প্রথম ৩ পদক্ষেপ কী?'), [b('1) Pick programme; email admissions: HSC/degree acceptance, OMPT type (VU Bangladesh 55%+), IELTS, legalisation, deadline, total first-year tuition. 2) Apply on the university portal, pay only stated application fee (examples EUR 100-150). 3) After offer, before tuition: biometrics are at VFS Delhi — get written D/TRP order + Indian visa type/fee + VFS service fee (university first, then consul.in@urm.lt), funds figure for that January, insurance sum, and legalisation chain (no apostille-only for Bangladesh); then EPIS mediation number and MIGRIS.', '১) Programme বাছুন; admissions-কে email করুন: HSC/degree গ্রহণ, OMPT type (VU-তে Bangladesh 55%+), IELTS, legalisation, deadline, প্রথম বছরের মোট tuition। ২) University portal-এ আবেদন করে শুধু বলা application fee দিন (উদাহরণ EUR 100–150)। ৩) Offer-এর পর, tuition-এর আগে: biometrics Delhi VFS-এ — D/TRP ক্রম + Indian visa-র ধরন/fee + VFS service fee লিখিত নিন (আগে university, তারপর consul.in@urm.lt), সেই January-র funds অঙ্ক, insurance sum ও legalisation chain (Bangladesh-এর জন্য শুধু apostille নয়); তারপর EPIS mediation number ও MIGRIS।')], [LT_VU_PROGRAMME, LT_EMBASSY_DELHI, LT_STUDYIN_VISAS], { kind: 'guidance' }),
  ],
  life: [
    qa('health-care', b('How does healthcare work?', 'চিকিৎসা ব্যবস্থা কেমন?'), [b('As a student you need private insurance (or proof of compulsory insurance) covering urgent medical care for your residence permit or visa; official sources disagree on the minimum sum (EUR 6,000 to EUR 10,000+ for a TRP), so check the exact figure with your own institution.', 'Student হিসেবে residence permit বা visa-র জন্য urgent চিকিৎসা কভার করা private insurance (বা compulsory insurance-এর প্রমাণ) লাগে; সর্বনিম্ন sum নিয়ে official source-এ মতভেদ আছে (TRP-এর জন্য EUR 6,000 থেকে EUR 10,000+), তাই আপনার প্রতিষ্ঠানের কাছে সঠিক পরিমাণ যাচাই করুন।')], [LT_EU_PORTAL, LT_ISM_MIGRATION]),
  ],
  documents: LT_DOCUMENTS,
  degrees: { bachelors: BACHELORS, masters: MASTERS, phd: PHD },
  factors: [
    { id: 'public-tuition', kind: 'estimate', status: 'partly-verified', value: { min: 1300, unit: 'EUR/year', text: b("From EUR 1,300 a year (bachelor's), EUR 2,300 (master's), EUR 8,400 (PhD, or tuition-free on a state-funded place).", "Bachelor's-এ বছরে EUR 1,300 থেকে, master's EUR 2,300, PhD EUR 8,400 (বা state-funded জায়গায় tuition-free)।") }, source: LT_STUDYIN_FEES },
    { id: 'funds-to-show', kind: 'fact', status: 'partly-verified', value: { min: 8071, unit: 'EUR/year', text: b('EUR 8,071 on 2026 formula (0.5 MMA x 12 + 1 MMA, MMA EUR 1,153; partly-verified, recheck January).', '2026 সূত্রে EUR 8,071 (0.5 MMA x ১২ + 1 MMA, MMA EUR 1,153; partly-verified, January-তে আবার যাচাই)।') }, source: LT_ISM_MIGRATION },
    { id: 'work-during-study', kind: 'fact', status: 'verified', value: { max: 40, unit: 'hours/week', text: b('20h/week bachelor years 1-2; 40h/week bachelor 3-4, master, doctoral (from 22 May 2026).', 'Bachelor ১-২ বর্ষে সপ্তাহে ২০ ঘণ্টা; bachelor ৩-৪, master, doctoral-এ ৪০ ঘণ্টা (২২ May 2026 থেকে)।') }, source: LT_MIGRA_WORK },
    { id: 'post-study-stay', kind: 'fact', status: 'verified', value: { max: 15, unit: 'months', text: b('3 months final-year extension + 12 months job-search permit, free once.', 'শেষ বছরে ৩ মাস বাড়তি + ১২ মাস job-search permit, একবার বিনা খরচে।') }, source: LT_STUDYIN_WORK },
    { id: 'visa-fee', kind: 'fact', status: 'verified', value: { min: 80, unit: 'EUR', text: b('EUR 80 general order for study TRP (urgent EUR 320 per ISM, not on Migration fee page).', 'Study TRP-তে EUR 80 general order (ISM অনুযায়ী urgent EUR 320, Migration fee page-এ নেই)।') }, source: LT_MIGRIS_FEES },
  ],
};

