import type { Bilingual, SourceRef } from '@/lib/models';
import type { CountryGuide, DegreeGuide, GuideAnswer, GuideCost, GuideDocument, GuideKind, GuideStatus } from '@/lib/abroad/guides';
import {
  TR_BILKENT_TUITION,
  TR_BOGAZICI_HOUSING,
  TR_BOGAZICI_TUITION,
  TR_DEU_GSS,
  TR_EMB_DHAKA,
  TR_GOC_PERMITS,
  TR_ITU_GUARANTEE,
  TR_ITU_TUITION,
  TR_METU_LIVING,
  TR_METU_TUITION,
  TR_MFA_VISA,
  TR_MOSAIC_DOCS,
  TR_MOSAIC_FAQ,
  TR_MOSAIC_FEES,
  TR_OSYM_TRYOS,
  TR_READ,
  TR_SABANCI_GRAD_TUITION,
  TR_SIT_HEALTH,
  TR_SIT_HOUSING,
  TR_SIT_SYSTEM,
  TR_SIT_TRYOS,
  TR_SIT_TRYOS_FAQ,
  TR_SIT_VISA,
  TR_SIT_WORK,
  TR_TB_ANNOUNCE_2026,
  TR_TB_CRITERIA,
  TR_TB_FULLTIME,
} from './tr-sources';

/**
 * Turkey reading guide, researched on its own from Turkish official sources
 * (Council of Higher Education "Study in Türkiye", Türkiye Scholarships,
 * Ministry of Foreign Affairs, Presidency of Migration Management, the
 * authorised Dhaka visa centre, ÖSYM and official university pages), re-read
 * 2026-12-14. Nothing is taken from another country's guide. Where an amount
 * is an example (METU, Bilkent, Ankara living costs) it is labelled as one;
 * where no official amount was found, none is invented.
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
    confidence: sources.some((s) => /\.gov\.tr/.test(s.url ?? '') || s.sourceType === 'official-university') ? 'high' : 'medium',
    ...(o.list ? { list: o.list } : {}),
    ...(o.status ? { status: o.status } : {}),
    ...(o.kind ? { kind: o.kind } : {}),
    ...(o.discrepancy ? { discrepancy: o.discrepancy } : {}),
    ...(o.allDegrees ? { allDegrees: true } : {}),
  };
}

const CHECK_UNI = b(
  'Each Turkish university sets its own admission requirements; always check the official international admissions page of the university and program you apply to.',
  'প্রতিটি Turkish university নিজের ভর্তির শর্ত ঠিক করে; যে university আর program-এ আবেদন করবেন, তার official international admission page অবশ্যই দেখে নিন।',
);

// ------------------------------------------------------------------ shared answers

const visa = (id: string) =>
  qa(
    id,
    b('How do you get a student visa for Turkey?', 'Turkey-র student visa কীভাবে পাবেন?'),
    [
      b(
        'Step 1 — Admission: get the admission letter from the university. Study in Türkiye advises applying for the visa as soon as you receive it, because student visa procedures can take time.',
        'ধাপ ১ — ভর্তি: university থেকে admission letter নিন। Study in Türkiye পরামর্শ দেয়, letter পেলেই visa-র আবেদন করুন, কারণ student visa-র প্রক্রিয়ায় সময় লাগতে পারে।',
      ),
      b(
        'Step 2 — Education visa: study visas are not e-Visas. In Bangladesh you do not submit at the Embassy itself: since 1 February 2026 the only authorised centre is Mosaic Visa in Banani, Dhaka (House 77, Block M, Road 11). Make the pre-application through the Pre-Application System for Turkish Sticker Visa (visa.gov.tr) and book the centre appointment free on its website; the visa decision is the Consulate’s alone.',
        'ধাপ ২ — Education visa: study visa e-Visa নয়। Bangladesh-এ Embassy-তে সরাসরি জমা হয় না: ১ February ২০২৬ থেকে একমাত্র অনুমোদিত কেন্দ্র ঢাকার বনানীর Mosaic Visa (House 77, Block M, Road 11)। Pre-Application System for Turkish Sticker Visa (visa.gov.tr)-এ pre-application করুন আর কেন্দ্রের website-এ বিনা খরচে appointment নিন; visa-র সিদ্ধান্ত শুধু Consulate-এর।',
      ),
      b(
        'Step 3 — Residence permit: a visa allows at most 90 days of stay; to stay for your studies you apply for a student residence permit in Türkiye (see below).',
        'ধাপ ৩ — Residence permit: visa-তে সর্বোচ্চ ৯০ দিন থাকা যায়; পড়াশোনার জন্য থাকতে Turkey-তে গিয়ে student residence permit-এর আবেদন করতে হয় (নিচে দেখুন)।',
      ),
      b(
        'Rules that apply to every applicant: medical insurance valid for your stay; a passport valid at least 60 days beyond the visa’s duration of stay; visa fees are not refunded if the application is refused; under-18 applicants need written approval from both parents. A visa does not guarantee entry.',
        'সব আবেদনকারীর জন্য নিয়ম: থাকার পুরো সময়ের জন্য বৈধ medical insurance; visa-র থাকার মেয়াদের পরেও অন্তত ৬০ দিন বৈধ passport; আবেদন নাকচ হলে visa fee ফেরত হয় না; ১৮ বছরের কম হলে বাবা-মা দুজনের লিখিত অনুমতি লাগে। Visa থাকলেই প্রবেশ নিশ্চিত নয়।',
      ),
    ],
    [TR_SIT_VISA, TR_MFA_VISA, TR_MOSAIC_FAQ, TR_EMB_DHAKA],
    { status: 'partly-verified', allDegrees: true },
  );

const visaBd = (id: string) =>
  qa(
    id,
    b('What does the Embassy in Dhaka ask for, and how much is the fee?', 'ঢাকার Embassy কী চায়, fee কত?'),
    [
      b(
        'Where and how long: submit in person at Mosaic Visa, Banani (biometrics; under-11s excepted), with a free appointment booked on its website — without an appointment you pay the Premium Lounge charge. The centre says processing usually takes around 45 days and advises applying at least 90 days before travel, yet also says applications must be submitted no more than 90 days before travel; the Ministry’s general advice is at least one month. In practice: apply as early as that 90-day window allows, and do not buy a final ticket before the visa is issued.',
        'কোথায়, কতদিন: বনানীর Mosaic Visa-তে নিজে গিয়ে জমা (biometric; ১১ বছরের কম বাদে), website-এ বিনা খরচে appointment নিয়ে — appointment ছাড়া গেলে Premium Lounge-এর টাকা লাগবে। কেন্দ্র বলে processing সাধারণত প্রায় ৪৫ দিন, আর ভ্রমণের অন্তত ৯০ দিন আগে আবেদনের পরামর্শ দেয়, আবার এও বলে ভ্রমণের ৯০ দিনের বেশি আগে জমা দেওয়া যাবে না; মন্ত্রণালয়ের সাধারণ পরামর্শ অন্তত এক মাস। কাজের কথা: ওই ৯০ দিনের জানালা খুললেই আবেদন করুন, আর visa হাতে না পাওয়া পর্যন্ত চূড়ান্ত ticket কাটবেন না।',
      ),
      b(
        'Fee — the decision path, because the exact row is not published: the centre’s fee table (re-read 14 December 2026, undated page) lists single-entry visa fees of BDT 25,740 (3 months), 28,730 (6 months) and 31,720 (12 months), all paid in cash in taka at the centre, with service fees non-refundable even if refused — and still names no student/education row. So do not guess a row. Hold the highest row, BDT 31,720 in cash, ready as your budget ceiling: whichever single-entry row they name, you can pay it that day, and any difference stays in your pocket. Keep optional extras separate — the same table lists Premium Lounge BDT 8,223 (avoid it by booking the free appointment), biometric photo BDT 215 and SMS BDT 60. Before you go, send Mosaic Visa these exact questions in writing and keep the reply: (1) For an education/student visa, which fee row applies — 3, 6 or 12 months? (2) What is the exact cash total on the day, including service fee and any mandatory insurance? (3) Please send the full student document checklist. (4) For the bank statement, how many months, is a solvency certificate also needed, and is there a specific balance? Until that reply comes, BDT 31,720 is a ceiling you hold, not a confirmed student fee.',
        'Fee — ঠিক সারিটা প্রকাশিত নেই বলে সিদ্ধান্ত-পথটা এমন: কেন্দ্রের fee তালিকায় (আবার পড়া ১৪ December ২০২৬, পেজে তারিখ নেই) single-entry visa fee ২৫,৭৪০ টাকা (৩ মাস), ২৮,৭৩০ টাকা (৬ মাস) আর ৩১,৭২০ টাকা (১২ মাস); সব টাকা কেন্দ্রে নগদ টাকায় দিতে হয়, আর নাকচ হলেও service fee ফেরত হয় না — আর এখনো student/education-এর আলাদা সারি নেই। তাই সারি আন্দাজ করবেন না। সবচেয়ে বড় সারিটা, নগদ ৩১,৭২০ টাকা, হাতে তৈরি রাখুন বাজেটের সর্বোচ্চ সীমা হিসেবে: যে single-entry সারিই বলুক, সেদিনই দিতে পারবেন, আর বাকি টাকা আপনার পকেটেই থাকবে। ঐচ্ছিক খরচ আলাদা রাখুন — একই তালিকায় Premium Lounge ৮,২২৩ টাকা (বিনা খরচে appointment নিলে এটা এড়ানো যায়), biometric photo ২১৫ টাকা আর SMS ৬০ টাকা। যাওয়ার আগে Mosaic Visa-কে ঠিক এই প্রশ্নগুলো লিখিতভাবে পাঠান আর উত্তরটা রেখে দিন: (১) Education/student visa-তে কোন fee সারি প্রযোজ্য — ৩, ৬, নাকি ১২ মাসের? (২) সেদিন নগদে মোট ঠিক কত, service fee আর বাধ্যতামূলক বীমাসহ? (৩) Student document-এর পুরো checklist পাঠান। (৪) Bank statement কত মাসের, solvency certificate-ও লাগবে কিনা, আর নির্দিষ্ট balance আছে কিনা? উত্তর না আসা পর্যন্ত ৩১,৭২০ টাকা হলো হাতে রাখার সর্বোচ্চ অঙ্ক, নিশ্চিত student fee নয়।',
      ),
      b(
        'Passport, money proof and the missing checklist: the centre asks student-visa applicants for a passport valid for 1 year (stricter than the Ministry’s general 60-days-beyond-stay rule — follow the 1 year). For financial support in a student application, only the bank statement of you, your parents or your spouse is accepted — but the same page also says applicants aged 18 and over must self-sponsor with a personal statement and solvency, so if a parent will sponsor you as an adult, ask in writing which of the two notes applies to you. Re-read on 14 December 2026, the centre’s documents page still shows only the tourist checklist, not a student one: the tourist list (for example its last-3-months statement) is not the student rule, so do not copy it, and do not spend on tests or attestations from old or unofficial lists until Mosaic Visa sends you the student checklist in writing. What you can safely prepare now: passport with 1 year validity, admission letter, and the bank documents below.',
        'Passport, টাকার প্রমাণ আর না-পাওয়া checklist: কেন্দ্র student visa-র জন্য ১ বছর বৈধ passport চায় (মন্ত্রণালয়ের সাধারণ "মেয়াদের পরে ৬০ দিন" নিয়মের চেয়ে কঠিন — ১ বছরটাই মেনে চলুন)। Student আবেদনে আর্থিক প্রমাণ হিসেবে শুধু আপনার, বাবা-মায়ের বা স্বামী/স্ত্রীর bank statement নেওয়া হয় — কিন্তু একই পেজে এও আছে যে ১৮ বছর বা তার বেশি বয়সীদের নিজে sponsor হতে হবে, নিজের statement আর solvency দিয়ে; তাই প্রাপ্তবয়স্ক হিসেবে বাবা-মা sponsor হলে লিখিতভাবে জিজ্ঞেস করুন দুটি কথার কোনটা আপনার ক্ষেত্রে প্রযোজ্য। ১৪ December ২০২৬-এ আবার পড়েও কেন্দ্রের document পেজে শুধু tourist checklist আছে, student-এরটা নেই: tourist তালিকা (যেমন তার শেষ ৩ মাসের statement) student-এর নিয়ম নয়, তাই ওটা নকল করবেন না, আর Mosaic Visa লিখিতভাবে student checklist না পাঠানো পর্যন্ত পুরনো বা অনানুষ্ঠানিক তালিকা ধরে test বা সত্যায়নে টাকা খরচ করবেন না। এখন নিরাপদে তৈরি রাখতে পারেন: ১ বছর বৈধ passport, admission letter, আর নিচের bank document।',
      ),
    ],
    [TR_EMB_DHAKA, TR_MFA_VISA, TR_MOSAIC_FEES, TR_MOSAIC_FAQ, TR_MOSAIC_DOCS],
    { status: 'partly-verified', allDegrees: true },
  );

const residence = (id: string) =>
  qa(
    id,
    b('How does the student residence permit work?', 'Student residence permit কীভাবে কাজ করে?'),
    [
      b(
        'Students of associate, bachelor’s, master’s and doctoral programs are issued a student residence permit. You apply online (e-ikamet) and — under a YÖK–Migration protocol in force since 29 November 2023 — submit the listed documents with the registration form to your university’s Student Affairs or International Student Office as soon as possible, without waiting for the appointment date.',
        'Associate, bachelor’s, master’s আর doctoral program-এর student-রা student residence permit পান। Online (e-ikamet) আবেদন করবেন, আর ২৯ November ২০২৩ থেকে চালু YÖK–Migration protocol অনুযায়ী তালিকার document আর registration form যত দ্রুত সম্ভব university-র Student Affairs বা International Student Office-এ জমা দেবেন — appointment-এর তারিখের অপেক্ষা না করে।',
      ),
      b(
        'Conditions: documents showing the purpose of your stay, your address in Türkiye, and not falling under the entry-ban grounds. The permit can be refused or cancelled if you stop studying or use it for another purpose. If you move to a university in another province, a new permit is issued.',
        'শর্ত: থাকার উদ্দেশ্যের document, Turkey-তে আপনার ঠিকানা, আর প্রবেশ-নিষেধের কোনো কারণে না পড়া। পড়া বন্ধ করলে বা অন্য কাজে ব্যবহার করলে permit বাতিল বা নাকচ হতে পারে। অন্য province-এর university-তে গেলে নতুন permit দেওয়া হয়।',
      ),
      b(
        'Fee in 2026: university students are exempt from the residence fee (harç) under Article 88 of the Fees Law No. 492 and pay only the residence card (document) fee, TRY 964 in 2026. The e-ikamet form prints the exact amount you owe — pay that figure, and if harç is added for a degree student, ask your university office before paying. (We could not open the Migration Management fee page itself on 14 December 2026, so this is marked partly verified.)',
        '২০২৬ সালের fee: university student-রা Fees Law No. 492-এর Article 88 অনুযায়ী residence fee (harç) থেকে মুক্ত, শুধু residence card (document)-এর fee দেন — ২০২৬ সালে TRY 964। e-ikamet form-এ আপনার ঠিক কত দিতে হবে তা ছাপা থাকে — ওই অঙ্কটাই দিন, আর degree student হিসেবে harç যোগ দেখালে টাকা দেওয়ার আগে university office-কে জিজ্ঞেস করুন। (১৪ December ২০২৬-এ Migration Management-এর fee পেজটা নিজে খুলতে পারিনি, তাই এটা partly verified চিহ্নিত।)',
      ),
      b(
        'The Ministry of Foreign Affairs notes that a residence permit is cancelled if you stay outside Türkiye for more than 120 days in total in the last year.',
        'পররাষ্ট্র মন্ত্রণালয় জানায়, গত এক বছরে মোট ১২০ দিনের বেশি Turkey-র বাইরে থাকলে residence permit বাতিল হয়।',
      ),
    ],
    [TR_GOC_PERMITS, TR_SIT_VISA, TR_MFA_VISA],
    { status: 'partly-verified', allDegrees: true },
  );

const insurance = (id: string) =>
  qa(
    id,
    b('Do you need health insurance?', 'স্বাস্থ্যবীমা লাগবে কি?'),
    [
      b(
        'Yes. International students must have health insurance during their official residence. Two options: a private policy for foreigners (limited cover, valid only at contracted hospitals), or the state General Health Insurance (GSS) of the Social Security Institution, which gives treatment in all state hospitals free of charge.',
        'হ্যাঁ। International student-দের পুরো বসবাসকালে স্বাস্থ্যবীমা থাকতে হবে। দুটি উপায়: বিদেশিদের জন্য private policy (সীমিত cover, শুধু চুক্তিবদ্ধ হাসপাতালে), অথবা Social Security Institution-এর সরকারি General Health Insurance (GSS), যাতে সব সরকারি হাসপাতালে বিনা খরচে চিকিৎসা হয়।',
      ),
      b(
        'For GSS you must apply within three months of university registration; if you miss that window you need private insurance for the residence permit. The student GSS premium in 2026 is TRY 1,321.20 a month (Dokuz Eylül University, from the statutory formula; it resets with the minimum wage). Insurance must be renewed every year. You now do this: put the three-month deadline in your calendar the day you register.',
        'GSS-এর জন্য university-তে নিবন্ধনের তিন মাসের মধ্যে আবেদন করতে হবে; এই সময় পেরোলে residence permit-এর জন্য private insurance লাগবে। ২০২৬ সালে student GSS premium মাসে TRY 1,321.20 (Dokuz Eylül University, আইনি সূত্র থেকে হিসাব; minimum wage বদলালে এটাও বদলায়)। বীমা প্রতি বছর নবায়ন করতে হয়। আপনি এখন কী করবেন: নিবন্ধনের দিনই তিন মাসের শেষ তারিখটা ক্যালেন্ডারে লিখে রাখুন।',
      ),
    ],
    [TR_SIT_HEALTH, TR_GOC_PERMITS, TR_DEU_GSS],
    { allDegrees: true },
  );

const work = (id: string) =>
  qa(
    id,
    b('Can you work while studying?', 'পড়ার সময় কাজ করা যায় কি?'),
    [
      b(
        'Only with a work permit: the student residence permit does not include the right to work. Work permits are issued by the General Directorate of International Labour (Ministry of Labour and Social Security). For associate and bachelor’s students the right to work starts after the first year; master’s and PhD students may apply from the start.',
        'শুধু work permit নিয়ে: student residence permit-এ কাজের অধিকার নেই। Work permit দেয় General Directorate of International Labour (শ্রম ও সামাজিক নিরাপত্তা মন্ত্রণালয়)। Associate আর bachelor’s student-দের কাজের অধিকার শুরু হয় প্রথম বছরের পরে; master’s আর PhD student-রা শুরু থেকেই আবেদন করতে পারেন।',
      ),
      b(
        'Associate and bachelor’s students may work only part-time after the first year. Careful with the number you will see online: the old fixed limit of 24 hours a week was removed from the law in 2016; current rules say part-time under the Labour Law, with the hours in your contract and permit — so confirm the hours with the employer who applies for your permit (you cannot apply yourself; the employer does). Master’s and PhD students have no first-year or part-time limit of this kind. A compulsory or elective internship that is part of your program does not need a work permit. Do not plan your budget on part-time income in your first bachelor’s year: legally you cannot work then.',
        'Associate আর bachelor’s student-রা প্রথম বছরের পরে শুধু part-time কাজ করতে পারেন। Online-এ যে সংখ্যাটা দেখবেন সেটা নিয়ে সাবধান: সপ্তাহে ২৪ ঘণ্টার পুরনো নির্দিষ্ট সীমা ২০১৬ সালে আইন থেকে উঠে গেছে; এখনকার নিয়ম Labour Law অনুযায়ী part-time, ঘণ্টা থাকবে আপনার contract আর permit-এ — তাই যে employer আপনার permit-এর আবেদন করবেন (নিজে আবেদন করা যায় না, employer করেন) তার কাছ থেকে ঘণ্টা নিশ্চিত করুন। Master’s আর PhD student-দের এই ধরনের প্রথম-বছর বা part-time সীমা নেই। Program-এর অংশ হিসেবে বাধ্যতামূলক বা ঐচ্ছিক internship-এ work permit লাগে না। Bachelor’s-এর প্রথম বছরে part-time আয়ের উপর বাজেট সাজাবেন না: আইনত তখন কাজই করা যায় না।',
      ),
    ],
    [TR_GOC_PERMITS, TR_SIT_WORK],
    { status: 'partly-verified', allDegrees: true },
  );

const after = (id: string) =>
  qa(
    id,
    b('Can you stay in Turkey after graduating?', 'পড়া শেষে Turkey-তে থাকা যায় কি?'),
    [
      b(
        'Yes, for a limited time: if you apply within six months of graduating from a higher education program in Türkiye, you can get a short-term residence permit once, for at most one year. To work, you need a work permit.',
        'হ্যাঁ, সীমিত সময়ের জন্য: Turkey-র উচ্চশিক্ষা program শেষ করার ছয় মাসের মধ্যে আবেদন করলে একবার, সর্বোচ্চ এক বছরের short-term residence permit পাওয়া যায়। কাজ করতে work permit লাগবে।',
      ),
      b(
        'Half of the time spent on a student residence permit counts toward the eight years of continuous residence needed for a long-term residence permit.',
        'Long-term residence permit-এর জন্য দরকারি একটানা আট বছরের হিসাবে student residence permit-এর সময়ের অর্ধেক গণ্য হয়।',
      ),
    ],
    [TR_GOC_PERMITS],
    { allDegrees: true },
  );

const funds = (id: string) =>
  qa(
    id,
    b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'),
    [
      b(
        'Honest answer first: no fixed balance amount and no statement period for students was published on the official or centre pages re-read on 14 December 2026. The tourist list’s “last 3 months” is a tourist rule, not a student one. What is known for Dhaka: a student application accepts only the bank statement of you, your parents or your spouse (with the adult self-sponsor note above to clarify in writing). So there is no target figure to hit — there is a calculation to document, and the Consulate decides whether it is enough.',
        'আগে সৎ উত্তর: ১৪ December ২০২৬-এ আবার পড়া official বা কেন্দ্রের পেজে student-দের জন্য নির্দিষ্ট balance-এর অঙ্কও নেই, statement-এর সময়কালও নেই। Tourist তালিকার "শেষ ৩ মাস" tourist-এর নিয়ম, student-এর নয়। ঢাকার জন্য যা জানা আছে: student আবেদনে শুধু আপনার, বাবা-মায়ের বা স্বামী/স্ত্রীর bank statement নেওয়া হয় (উপরে বলা প্রাপ্তবয়স্কদের নিজে sponsor হওয়ার কথাটা লিখিতভাবে পরিষ্কার করে নেবেন)। তাই পৌঁছানোর মতো নির্দিষ্ট লক্ষ্য অঙ্ক নেই — আছে document-এ দেখানোর মতো একটা হিসাব, আর যথেষ্ট কিনা সেই সিদ্ধান্ত Consulate-এর।',
      ),
      b(
        'Worked example 1 — state university in Ankara (METU figures): tuition USD 1,600–2,400 for the first year, plus in lira: living TRY 12,000–18,000 a month × 12 = TRY 144,000–216,000 (METU Ankara estimate, June 2026 — estimate, not fact), GSS insurance TRY 1,321.20 × 12 = TRY 15,854.40, residence card TRY 964. Lira part together: about TRY 160,818–232,818 for the year, plus the USD tuition, plus up to BDT 31,720 cash held for the visa. Worked example 2 — foundation university in Ankara (Bilkent): tuition USD 18,400 for the year before any waiver, plus the same Ankara lira part above. Keep currencies separate; do not convert with a rate from a random website.',
        'উদাহরণ হিসাব ১ — Ankara-র state university (METU-র অঙ্ক): প্রথম বছরের tuition USD 1,600–2,400, তার সঙ্গে lira-তে: থাকা-খাওয়া মাসে TRY 12,000–18,000 × ১২ = TRY 144,000–216,000 (METU Ankara estimate, June ২০২৬ — estimate, fact নয়), GSS বীমা TRY 1,321.20 × ১২ = TRY 15,854.40, residence card TRY 964। Lira অংশ একসঙ্গে: বছরে প্রায় TRY 160,818–232,818, তার উপর USD tuition, আর visa-র জন্য হাতে রাখা সর্বোচ্চ ৩১,৭২০ টাকা নগদ। উদাহরণ হিসাব ২ — Ankara-র foundation university (Bilkent): মওকুফের আগে বছরে tuition USD 18,400, তার সঙ্গে উপরের একই Ankara lira অংশ। মুদ্রা আলাদা রাখুন; যেকোনো website-এর rate দিয়ে বদলাবেন না।',
      ),
      b(
        'One more figure you may meet, so you do not confuse it with the visa: some universities set their own financial-guarantee declaration for registration — İTÜ in Istanbul, for example, asks international students to declare a guarantee of TRY 138,000 (Board decision 26 June 2026). That is that university’s registration paper, not a Dhaka visa balance rule; check whether your university asks for one and at what amount. You now do this: (1) write your own first-year calculation from your program’s fee page, like the examples; (2) keep that total documented in the accepted statement, with the source of the money; (3) ask Mosaic Visa in writing how many months of statement, whether solvency is also needed, and whether any specific balance is expected — and treat only their written reply, not an agent’s figure, as the answer to “is it enough?”.',
        'আরেকটা অঙ্কের সঙ্গে দেখা হতে পারে, visa-র সঙ্গে গুলিয়ে ফেলবেন না বলে বলছি: কিছু university নিবন্ধনের জন্য নিজের financial-guarantee ঘোষণা ঠিক করে — যেমন Istanbul-এর İTÜ international student-দের TRY 138,000 guarantee ঘোষণা করতে বলে (Board সিদ্ধান্ত ২৬ June ২০২৬)। এটা ওই university-র নিবন্ধনের কাগজ, ঢাকার visa balance-এর নিয়ম নয়; আপনার university এমন কিছু চায় কিনা আর কত, দেখে নিন। আপনি এখন কী করবেন: (১) উদাহরণের মতো নিজের program-এর fee page ধরে প্রথম বছরের হিসাব লিখুন; (২) ওই মোট টাকাটা গ্রহণযোগ্য statement-এ টাকার উৎসসহ document-এ রাখুন; (৩) Mosaic Visa-কে লিখিতভাবে জিজ্ঞেস করুন statement কত মাসের, solvency-ও লাগবে কিনা, আর নির্দিষ্ট balance আশা করে কিনা — আর "যথেষ্ট কিনা"র উত্তর হিসেবে শুধু তাদের লিখিত উত্তরটাই মানুন, কোনো agent-এর অঙ্ক নয়।',
      ),
    ],
    [TR_GOC_PERMITS, TR_MFA_VISA, TR_MOSAIC_DOCS, TR_METU_LIVING, TR_METU_TUITION, TR_BILKENT_TUITION, TR_ITU_GUARANTEE],
    { status: 'partly-verified', allDegrees: true },
  );

const tuition = (id: string) =>
  qa(
    id,
    b('How much is tuition?', 'Tuition কত?'),
    [
      b(
        'Public universities: tuition fees are set and announced by Presidential Decree, according to the type and length of study. Non-profit foundation (private) universities: fees are set by each university’s Board of Trustees. Fees are paid every semester before course registration.',
        'Public university: tuition Presidential Decree দিয়ে ঠিক ও ঘোষণা করা হয়, পড়ার ধরন আর মেয়াদ অনুযায়ী। অলাভজনক foundation (private) university: fee ঠিক করে প্রতিটি university-র Board of Trustees। প্রতি semester-এ course registration-এর আগে fee দিতে হয়।',
      ),
      b(
        'There is no single national figure, so here are dated official examples from two cities — examples, not a range for every university. Ankara, state — METU (English-taught), 2026–27: undergraduate USD 800 or 1,200 per semester by faculty (USD 1,600–2,400 a year), master’s/PhD USD 375 per semester, paid in lira at the central-bank rate. Ankara, foundation — Bilkent: USD 18,400 for 2026–27 for students admitted in 2026, including 10% VAT, before any waiver.',
        'সবার জন্য একটা জাতীয় অঙ্ক নেই, তাই দুই শহরের তারিখসহ official উদাহরণ দিচ্ছি — উদাহরণ, সব university-র range নয়। Ankara, state — METU (English-এ পড়ানো), ২০২৬–২৭: undergraduate faculty অনুযায়ী semester-এ USD 800 বা 1,200 (বছরে USD 1,600–2,400), master’s/PhD semester-এ USD 375, কেন্দ্রীয় ব্যাংকের rate-এ lira-তে দিতে হয়। Ankara, foundation — Bilkent: ২০২৬ সালে ভর্তি হওয়াদের জন্য ২০২৬–২৭-এ USD 18,400, ১০% VAT-সহ, কোনো মওকুফের আগে।',
      ),
      b(
        'Istanbul examples show why you must check your own university even inside one city. Istanbul, state — İTÜ, 2026–27 international-quota table: TRY 79,000–119,000 a year for most faculties (engineering and architecture TRY 94,500; management TRY 86,500; arts and sciences TRY 79,000; naval, maritime and textile TRY 119,000; conservatory TRY 264,000), paid in two instalments. Istanbul, state — Boğaziçi (official tuition page, undated, read 14 December 2026): undergraduate USD 8,000–10,000 a year by faculty, and it states it offers no scholarships or financial aid to international students. Istanbul, foundation — Sabancı, 2026–27: newly admitted academic graduate programs USD 24,500 a year for international students. Same city, very different bills — and in different currencies, so compare only after your own university names its figure, year and currency.',
        'Istanbul-এর উদাহরণ দেখায় এক শহরের ভেতরেও কেন নিজের university দেখতেই হয়। Istanbul, state — İTÜ, ২০২৬–২৭ international-quota তালিকা: বেশিরভাগ faculty-তে বছরে TRY 79,000–119,000 (engineering ও architecture TRY 94,500; management TRY 86,500; arts and sciences TRY 79,000; naval, maritime ও textile TRY 119,000; conservatory TRY 264,000), দুই কিস্তিতে দিতে হয়। Istanbul, state — Boğaziçi (official tuition page, তারিখ নেই, পড়া ১৪ December ২০২৬): undergraduate faculty অনুযায়ী বছরে USD 8,000–10,000, আর তারা জানায় international student-দের scholarship বা financial aid দেয় না। Istanbul, foundation — Sabancı, ২০২৬–২৭: নতুন ভর্তি academic graduate program-এ international student-দের বছরে USD 24,500। একই শহর, বিল অনেক আলাদা — মুদ্রাও আলাদা, তাই নিজের university অঙ্ক, বছর আর মুদ্রা না বলা পর্যন্ত তুলনা করবেন না।',
      ),
      b(
        'Where you confirm your own fee: (1) your program’s official fee page for your admission year — check the cohort/year column, not just the amount; (2) the figure in your admission/offer letter, if it states one; (3) in writing from the university if the two differ, asking also: preparatory-year fee, whether VAT is included, waiver/scholarship after it, and instalments. Budget from that confirmed figure, not from these examples.',
        'নিজের fee কোথায় নিশ্চিত করবেন: (১) আপনার ভর্তির বছরের জন্য program-এর official fee page — শুধু অঙ্ক নয়, কোন বছরের ভর্তিদের জন্য সেই column-টাও দেখুন; (২) admission/offer letter-এ অঙ্ক থাকলে সেটা; (৩) দুটো না মিললে university-র কাছে লিখিতভাবে, সঙ্গে জিজ্ঞেস করে: preparatory বছরের fee, VAT ধরা আছে কিনা, মওকুফ/scholarship-এর পরে কত, আর কিস্তি কয়টা। ওই নিশ্চিত অঙ্ক ধরে বাজেট করুন, এই উদাহরণ ধরে নয়।',
      ),
    ],
    [TR_SIT_SYSTEM, TR_METU_TUITION, TR_BILKENT_TUITION, TR_ITU_TUITION, TR_BOGAZICI_TUITION, TR_SABANCI_GRAD_TUITION],
    { status: 'partly-verified' },
  );

const living = (id: string) =>
  qa(
    id,
    b('How much are living costs and housing?', 'থাকা-খাওয়া আর বাসার খরচ কত?'),
    [
      b(
        'No nationwide official average was found. One dated official-university estimate for Ankara (METU International Students Office, updated 22 June 2026): campus dormitory + economical lifestyle TRY 12,000–18,000 a month in total; shared flat + moderate lifestyle TRY 20,000–35,000; living alone or more comfortably TRY 40,000 and above; without housing, basics about TRY 8,000–15,000 a month. Campus/public dormitories there are listed at TRY 4,000–20,000 a month and private dormitories TRY 12,000–60,000. This is an Ankara estimate, not a promise for Istanbul or any other city — prices move fast.',
        'সারা দেশের official গড় পাওয়া যায়নি। Ankara-র জন্য একটি তারিখসহ official-university estimate (METU International Students Office, হালনাগাদ ২২ June ২০২৬): campus dormitory + হিসাবি জীবনযাপনে মাসে মোট TRY 12,000–18,000; ভাগ করা বাসা + মাঝারি জীবনযাপনে TRY 20,000–35,000; একা বা আরামে থাকলে TRY 40,000 বা তার বেশি; বাসা বাদে মূল খরচ মাসে প্রায় TRY 8,000–15,000। সেখানে campus/সরকারি dormitory মাসে TRY 4,000–20,000 আর private dormitory TRY 12,000–60,000 লেখা আছে। এটা Ankara-র estimate, Istanbul বা অন্য শহরের প্রতিশ্রুতি নয় — দাম দ্রুত বদলায়।',
      ),
      b(
        'For Istanbul we did not find a dated official living-cost estimate on 14 December 2026, so we will not invent one or paste Ankara’s numbers onto Istanbul. One official Istanbul housing fact: Boğaziçi University guarantees on-campus housing for the first year only to international undergraduate degree students whose families live outside Istanbul (fee not stated on that page). If your city is not Ankara, confirm in this order: your university’s dormitory fee page for your year, then its international office’s living-cost page if it has one, and only then build your monthly figure — keep it labelled your estimate.',
        'Istanbul-এর জন্য ১৪ December ২০২৬-এ তারিখসহ official থাকা-খাওয়ার estimate পাইনি, তাই বানাবও না, Ankara-র অঙ্ক Istanbul-এ বসাবও না। Istanbul-এর একটি official বাসার তথ্য: Boğaziçi University, পরিবার Istanbul-এর বাইরে থাকে এমন international undergraduate degree student-দের শুধু প্রথম বছরের জন্য campus-এ বাসা নিশ্চিত করে (ওই পেজে fee বলা নেই)। আপনার শহর Ankara না হলে এই 순서ে নিশ্চিত করুন: আপনার বছরের জন্য university-র dormitory fee page, তারপর international office-এর থাকা-খাওয়ার পেজ থাকলে সেটা, তারপরই নিজের মাসের অঙ্ক বানান — আর সেটাকে নিজের estimate বলেই রাখুন।',
      ),
      b(
        'Almost all state and university dormitories are separate for male and female students.',
        'প্রায় সব সরকারি ও university dormitory ছেলে আর মেয়েদের জন্য আলাদা।',
      ),
    ],
    [TR_SIT_HOUSING, TR_METU_LIVING, TR_BOGAZICI_HOUSING],
    { status: 'partly-verified', kind: 'estimate', allDegrees: true },
  );

const tbScholarship = (id: string, level: 'bachelors' | 'masters' | 'phd') => {
  const stipend = { bachelors: ['undergraduate: TRY 6,500 a month', 'undergraduate: মাসে TRY 6,500'], masters: ["master's: TRY 9,500 a month", "master's: মাসে TRY 9,500"], phd: ['PhD: TRY 13,000 a month', 'PhD: মাসে TRY 13,000'] }[level];
  const age = { bachelors: ['under 21', '২১ বছরের কম'], masters: ['under 30', '৩০ বছরের কম'], phd: ['under 35', '৩৫ বছরের কম'] }[level];
  const grade = level === 'bachelors' ? ['70%', '৭০%'] : ['75%', '৭৫%'];
  return qa(
    id,
    b('What is the Türkiye Scholarship (Türkiye Bursları)?', 'Türkiye Scholarship (Türkiye Bursları) কী?'),
    [
      b(
        `The government scholarship open to citizens of all countries. It covers university and department placement, a monthly stipend (${stipend[0]}), tuition, a one-year Turkish language course, accommodation, health insurance and a flight ticket at the start and end of studies.`,
        `সব দেশের নাগরিকদের জন্য খোলা সরকারি scholarship। এতে university ও department-এ placement, মাসিক ভাতা (${stipend[1]}), tuition, এক বছরের Turkish ভাষা course, থাকার ব্যবস্থা, স্বাস্থ্যবীমা আর পড়ার শুরু ও শেষে বিমান টিকিট থাকে।`,
      ),
      b(
        `Criteria for this level: ${age[0]}, and at least ${grade[0]} academic achievement${level === 'bachelors' ? ' (90% for medicine, dentistry and pharmacy)' : '; no graduate scholarships in health sciences'}. Apply online through TBBS between 10 January and 20 February every year.`,
        `এই level-এর শর্ত: ${age[1]}, আর অন্তত ${grade[1]} academic ফল${level === 'bachelors' ? ' (medicine, dentistry ও pharmacy-তে ৯০%)' : '; health sciences-এ graduate scholarship নেই'}। প্রতি বছর ১০ January থেকে ২০ February-এর মধ্যে TBBS-এ online আবেদন।`,
      ),
      b(
        'Where the cycle stands on 14 December 2026: the 2026 round (10 January – 20 February 2026, announced 29 December 2025) is closed, and the 2027 announcement had not been published yet. The programme states 10 January – 20 February is the application period every year, so prepare for that window in 2027 — but treat it as expected, not confirmed, and check turkiyeburslari.gov.tr in late December. Citizens of all countries, including Bangladesh, may apply; you must have graduated or graduate before August of the application year. You now do this: prepare certificates and translations in December, because the window is only about six weeks.',
        '১৪ December ২০২৬-এ cycle কোথায় আছে: ২০২৬ round (১০ January – ২০ February ২০২৬, ঘোষণা ২৯ December ২০২৫) বন্ধ, আর ২০২৭-এর ঘোষণা তখনো প্রকাশিত হয়নি। Programme বলে প্রতি বছর আবেদনের সময় ১০ January – ২০ February, তাই ২০২৭-এ ওই জানালার জন্য তৈরি থাকুন — তবে এটা প্রত্যাশা, নিশ্চিত তারিখ নয়; December-এর শেষে turkiyeburslari.gov.tr দেখুন। Bangladesh-সহ সব দেশের নাগরিক আবেদন করতে পারেন; আবেদনের বছরের August-এর আগে পাস করা বা পাস করতে যাওয়া হতে হবে। আপনি এখন কী করবেন: December-এই সনদ আর অনুবাদ তৈরি রাখুন, কারণ জানালা মাত্র প্রায় ছয় সপ্তাহের।',
      ),
    ],
    [TR_TB_FULLTIME, TR_TB_CRITERIA, TR_TB_ANNOUNCE_2026],
  );
};

// ------------------------------------------------------------------ documents

export const TR_DOCUMENTS: GuideDocument[] = [
  {
    id: 'passport',
    name: b('Passport', 'Passport (পাসপোর্ট)'),
    why: b('Your identity and travel document; the visa is placed in it.', 'আপনার পরিচয় ও ভ্রমণের document; visa এতেই লাগানো হয়।'),
    who: b('Turkish mission (visa) and the border.', 'Turkey-র দূতাবাস (visa) আর সীমান্ত কর্তৃপক্ষ।'),
    when: b('For the visa pre-application and at entry.', 'Visa pre-application-এ আর প্রবেশের সময়।'),
    where: b('Mosaic Visa, Banani, Dhaka (only authorised centre since 1 February 2026).', 'Mosaic Visa, বনানী, ঢাকা (১ February ২০২৬ থেকে একমাত্র অনুমোদিত কেন্দ্র)।'),
    prepare: b('Mosaic Visa asks student applicants for 1 year of validity (the Ministry’s general rule is 60 days beyond the stay — follow the stricter 1 year).', 'Mosaic Visa student আবেদনকারীদের কাছে ১ বছরের বৈধতা চায় (মন্ত্রণালয়ের সাধারণ নিয়ম মেয়াদের পরে ৬০ দিন — কঠিন ১ বছরটাই মানুন)।'),
    groups: ['general', 'visa'],
    sources: [TR_MFA_VISA],
  },
  {
    id: 'academic',
    name: b('School / university certificates and transcripts', 'স্কুল / university-র সনদ আর transcript'),
    why: b("Shows you completed the education the program needs: secondary education equivalent to a Turkish high school for a bachelor's; a degree for graduate study.", "দেখায় যে program-এর দরকারি পড়াশোনা শেষ করেছেন: bachelor's-এর জন্য Turkey-র high school-এর সমমানের secondary education; graduate-এর জন্য degree।"),
    who: b('The university you apply to.', 'যে university-তে আবেদন করবেন।'),
    when: b('With the application.', 'আবেদনের সময়।'),
    where: b('The university’s international application system.', 'University-র international application system।'),
    prepare: b('Format and any attestation are set by the university.', 'Format আর কোনো সত্যায়ন লাগবে কিনা, university ঠিক করে।'),
    groups: ['general', 'program'],
    sources: [TR_SIT_SYSTEM],
  },
  {
    id: 'exam-score',
    name: b('Admission exam result (TR-YÖS, YÖS, SAT or another accepted exam)', 'ভর্তি পরীক্ষার ফল (TR-YÖS, YÖS, SAT বা অন্য গ্রহণযোগ্য পরীক্ষা)'),
    why: b("Many universities admit international bachelor's students on an exam result they choose.", "অনেক university নিজের বাছাই করা পরীক্ষার ফলের ভিত্তিতে international bachelor's student নেয়।"),
    who: b('The university, on its official website.', 'University, তার official website-এ।'),
    when: b('Before the university’s application deadline.', 'University-র আবেদনের শেষ তারিখের আগে।'),
    where: b('TR-YÖS: ÖSYM, twice a year. In 2026 the exams were 12 April and 11 October; the Bangladesh fee in the 2026 guide was TRY 1,150 and the score is valid 2 years (partly verified).', 'TR-YÖS: ÖSYM, বছরে দুবার। ২০২৬ সালে পরীক্ষা ছিল ১২ April আর ১১ October; ২০২৬ guide-এ Bangladesh-এর fee ছিল TRY 1,150 আর score ২ বছর বৈধ (partly verified)।'),
    prepare: b('Check which exams your university lists before you register for one.', 'কোনো পরীক্ষায় নিবন্ধনের আগে আপনার university কোন পরীক্ষা নেয় তা দেখুন।'),
    groups: ['program'],
    degrees: ['bachelors'],
    sources: [TR_SIT_TRYOS, TR_SIT_TRYOS_FAQ],
  },
  {
    id: 'language',
    name: b('Language certificate (English or Turkish)', 'ভাষার সনদ (English বা Turkish)'),
    why: b('Shows you can follow a program taught in English or Turkish.', 'দেখায় যে English বা Turkish-এ পড়ানো program বুঝতে পারবেন।'),
    who: b('The university.', 'যে university-তে আবেদন করছেন।'),
    when: b('With the application (or at registration).', 'আবেদনের সময় (বা নিবন্ধনের সময়)।'),
    where: b('As the university says.', 'University যেভাবে বলে।'),
    prepare: b('Set by each university — and tests differ: METU, for example, is reported not to accept IELTS taken on or after 24 December 2022 (TOEFL iBT 75 / PTE 65 / its own exam). Check before you book a test. Turkish-taught programs commonly ask C1, often via a TÖMER preparatory year.', 'প্রতিটি university ঠিক করে — আর test আলাদা হয়: যেমন METU ২৪ December ২০২২ বা তার পরে দেওয়া IELTS নেয় না বলে জানা যায় (TOEFL iBT 75 / PTE 65 / নিজের পরীক্ষা)। Test বুক করার আগে দেখে নিন। Turkish-এ পড়ানো program-এ সাধারণত C1 চায়, প্রায়ই TÖMER preparatory বছরের মাধ্যমে।'),
    groups: ['program'],
    status: 'partly-verified',
    sources: [TR_SIT_SYSTEM],
  },
  {
    id: 'program-extras',
    name: b('Graduate application documents (CV, statement of purpose, references, research proposal)', 'Graduate আবেদনের document (CV, statement of purpose, reference, research proposal)'),
    why: b('Graduate programs set their own admission requirements.', 'Graduate program নিজের ভর্তির শর্ত ঠিক করে।'),
    who: b('The university’s graduate school.', 'University-র graduate school।'),
    when: b('With the application.', 'আবেদনের সময়।'),
    where: b('The university’s application system.', 'University-র application system।'),
    prepare: b('Not verified yet for any specific program: read the program’s call.', 'কোনো নির্দিষ্ট program-এর জন্য এখনো যাচাই হয়নি: program-এর ঘোষণা পড়ুন।'),
    groups: ['program'],
    degrees: ['masters', 'phd'],
    status: 'not-verified',
    sources: [TR_SIT_SYSTEM],
  },
  {
    id: 'admission-letter',
    name: b('Admission letter', 'Admission letter (ভর্তির চিঠি)'),
    why: b('Needed for the education visa; apply for the visa as soon as you receive it.', 'Education visa-র জন্য লাগে; পেলেই visa-র আবেদন করুন।'),
    who: b('Issued by the university; needed by the Turkish mission.', 'University দেয়; Turkey-র দূতাবাস চায়।'),
    when: b('After admission, before the visa.', 'ভর্তির পরে, visa-র আগে।'),
    where: b('The university.', 'University থেকে।'),
    prepare: b('Keep the original and copies.', 'মূল কপি আর ফটোকপি রাখুন।'),
    groups: ['general', 'visa'],
    sources: [TR_SIT_VISA],
  },
  {
    id: 'visa-application',
    name: b('Education visa pre-application and appointment', 'Education visa-র pre-application আর appointment'),
    why: b('Study visas are issued by Turkish missions, not as e-Visas.', 'Study visa দেয় Turkey-র দূতাবাস, e-Visa হিসেবে নয়।'),
    who: b('Ministry of Foreign Affairs / Embassy of Türkiye in Dhaka.', 'পররাষ্ট্র মন্ত্রণালয় / ঢাকার Türkiye Embassy।'),
    when: b('At least one month before travel (Ministry advice).', 'ভ্রমণের অন্তত এক মাস আগে (মন্ত্রণালয়ের পরামর্শ)।'),
    where: b('visa.gov.tr pre-application, then Mosaic Visa, Banani, Dhaka in person.', 'visa.gov.tr-এ pre-application, তারপর নিজে গিয়ে Mosaic Visa, বনানী, ঢাকা।'),
    prepare: b('Ask Mosaic Visa in writing: which fee row, exact cash total incl. service/insurance, the full student checklist, and bank-statement months/solvency/balance (table lists single-entry BDT 25,740 / 28,730 / 31,720, no student row — hold BDT 31,720 cash as ceiling until they reply). Cash in taka; service fees non-refundable.', 'Mosaic Visa-কে লিখিতভাবে জিজ্ঞেস করুন: কোন fee সারি, service/বীমাসহ নগদ মোট কত, student-এর পুরো checklist, আর bank statement কত মাসের/solvency/নির্দিষ্ট balance আছে কিনা (তালিকায় single-entry ২৫,৭৪০ / ২৮,৭৩০ / ৩১,৭২০ টাকা, student সারি নেই — উত্তর না আসা পর্যন্ত নগদ ৩১,৭২০ টাকা সর্বোচ্চ ধরে হাতে রাখুন)। নগদ টাকায় দিতে হয়; service fee ফেরত হয় না।'),
    groups: ['visa', 'bangladesh'],
    status: 'partly-verified',
    sources: [TR_MFA_VISA, TR_EMB_DHAKA, TR_MOSAIC_FEES, TR_MOSAIC_FAQ],
  },
  {
    id: 'parent-consent',
    name: b('Written approval of both parents (if under 18)', 'বাবা-মা দুজনের লিখিত অনুমতি (১৮ বছরের কম হলে)'),
    why: b('Required for any visa applicant under 18.', '১৮ বছরের কম যেকোনো visa আবেদনকারীর জন্য লাগে।'),
    who: b('Turkish mission.', 'Turkey-র দূতাবাস।'),
    when: b('At the visa application.', 'Visa আবেদনের সময়।'),
    where: b('Embassy of Türkiye in Dhaka.', 'ঢাকার Türkiye Embassy।'),
    prepare: b('If parents are divorced or one has died, documents proving custody or the death.', 'বাবা-মা বিবাহবিচ্ছিন্ন হলে বা একজন মারা গেলে, অভিভাবকত্ব বা মৃত্যুর প্রমাণ।'),
    groups: ['visa', 'bangladesh'],
    degrees: ['bachelors'],
    sources: [TR_MFA_VISA],
  },
  {
    id: 'insurance',
    name: b('Health insurance', 'স্বাস্থ্যবীমা'),
    why: b('Required for the visa and for the residence permit.', 'Visa আর residence permit — দুটোর জন্যই লাগে।'),
    who: b('Turkish mission (visa) and Migration Management (permit).', 'Turkey-র দূতাবাস (visa) আর Migration Management (permit)।'),
    when: b('Before travel; GSS within three months of university registration.', 'ভ্রমণের আগে; GSS-এর জন্য university-তে নিবন্ধনের তিন মাসের মধ্যে।'),
    where: b('A private insurer, or the Social Security Institution (GSS).', 'Private বীমা কোম্পানি, অথবা Social Security Institution (GSS)।'),
    prepare: b('Renew it every year.', 'প্রতি বছর নবায়ন করুন।'),
    groups: ['visa', 'arrival'],
    sources: [TR_MFA_VISA, TR_SIT_HEALTH, TR_GOC_PERMITS],
  },
  {
    id: 'residence-permit',
    name: b('Student residence permit (e-ikamet)', 'Student residence permit (e-ikamet, থাকার অনুমতি)'),
    why: b('A visa covers at most 90 days; the permit covers your studies.', 'Visa-তে সর্বোচ্চ ৯০ দিন; পড়ার পুরো সময়ের জন্য permit লাগে।'),
    who: b('Presidency of Migration Management.', 'Turkey-র অভিবাসন দপ্তর (Presidency of Migration Management)।'),
    when: b('After arrival — apply online, then hand the documents to your university’s office right away.', 'পৌঁছানোর পর — online আবেদন করে দ্রুত document university-র office-এ জমা দিন।'),
    where: b('e-ikamet online; documents to the Student Affairs or International Student Office.', 'e-ikamet online; document Student Affairs বা International Student Office-এ।'),
    prepare: b('Documents on the purpose of stay and your address in Türkiye, with the registration form. Fee 2026: card TRY 964; degree students exempt from harç (partly verified — pay the amount printed on your e-ikamet form).', 'থাকার উদ্দেশ্য আর Turkey-র ঠিকানার document, registration form-সহ। ২০২৬ fee: card TRY 964; degree student-রা harç থেকে মুক্ত (partly verified — e-ikamet form-এ ছাপা অঙ্কটাই দিন)।'),
    groups: ['arrival'],
    status: 'partly-verified',
    sources: [TR_GOC_PERMITS, TR_SIT_VISA],
  },
  {
    id: 'work-permit',
    name: b('Work permit (only if you will work)', 'Work permit (কাজ করলে তবেই)'),
    why: b('The student residence permit does not allow work on its own.', 'শুধু student residence permit দিয়ে কাজ করা যায় না।'),
    who: b('General Directorate of International Labour.', 'শ্রম মন্ত্রণালয়ের General Directorate of International Labour।'),
    when: b("Bachelor's students: after the first year.", "Bachelor's student: প্রথম বছরের পরে।"),
    where: b('Ministry of Labour and Social Security.', 'শ্রম ও সামাজিক নিরাপত্তা মন্ত্রণালয়।'),
    prepare: b('Program internships do not need one.', 'Program-এর internship-এ লাগে না।'),
    groups: ['arrival'],
    sources: [TR_GOC_PERMITS, TR_SIT_WORK],
  },
];

// ------------------------------------------------------------------ costs (never converted; unverified amounts not shown)

const COSTS: GuideCost[] = [
  { id: 'tuition', label: b('Tuition (examples, 2026–27)', 'Tuition (উদাহরণ, ২০২৬–২৭)'), value: b('Ankara state METU USD 1,600–2,400/yr UG; Ankara foundation Bilkent USD 18,400/yr. Istanbul state İTÜ TRY 79,000–119,000/yr most faculties; Boğaziçi USD 8,000–10,000/yr UG (undated page); Istanbul foundation Sabancı graduate USD 24,500/yr. Your program’s page for your year decides.', 'Ankara state METU undergraduate বছরে USD 1,600–2,400; Ankara foundation Bilkent বছরে USD 18,400। Istanbul state İTÜ বেশিরভাগ faculty-তে বছরে TRY 79,000–119,000; Boğaziçi undergraduate বছরে USD 8,000–10,000 (তারিখহীন পেজ); Istanbul foundation Sabancı graduate বছরে USD 24,500। আপনার বছরের জন্য program-এর page-ই আসল।'), status: 'partly-verified', source: TR_METU_TUITION },
  { id: 'living', label: b('Living cost and housing (Ankara estimate)', 'থাকা-খাওয়া আর বাসা (Ankara estimate)'), value: b('Ankara only — METU estimate June 2026: TRY 12,000–18,000/month campus dormitory, economical; 20,000–35,000 shared flat. No dated official Istanbul living estimate found 2026-12-14; confirm your university dorm fee page. Estimate, not a national figure.', 'শুধু Ankara — METU estimate June ২০২৬: campus dormitory-তে হিসাবি জীবনে মাসে TRY 12,000–18,000; ভাগ করা বাসায় 20,000–35,000। ২০২৬-১২-১৪-এ তারিখসহ official Istanbul থাকা-খাওয়ার estimate পাওয়া যায়নি; নিজের university-র dorm fee page নিশ্চিত করুন। Estimate, জাতীয় অঙ্ক নয়।'), status: 'partly-verified', source: TR_METU_LIVING },
  { id: 'insurance', label: b('Health insurance (GSS student)', 'স্বাস্থ্যবীমা (GSS student)'), value: b('TRY 1,321.20/month in 2026 if you apply within 3 months of registration; otherwise private policy.', 'নিবন্ধনের ৩ মাসের মধ্যে আবেদন করলে ২০২৬ সালে মাসে TRY 1,321.20; নয়তো private policy।'), status: 'partly-verified', source: TR_DEU_GSS },
  { id: 'visa-fee', label: b('Visa (Dhaka) and residence card', 'Visa (ঢাকা) আর residence card'), value: b('Mosaic table: single-entry BDT 25,740 (3 mo) / 28,730 (6 mo) / 31,720 (12 mo), cash, no student row — hold BDT 31,720 as ceiling, confirm row + exact total in writing. Residence card TRY 964 (2026), harç exempt for degree students.', 'Mosaic তালিকা: single-entry ২৫,৭৪০ (৩ মাস) / ২৮,৭৩০ (৬ মাস) / ৩১,৭২০ টাকা (১২ মাস), নগদ, student সারি নেই — ৩১,৭২০ টাকা সর্বোচ্চ ধরে হাতে রাখুন, সারি আর মোট লিখিতভাবে নিশ্চিত করুন। Residence card TRY 964 (২০২৬), degree student-দের harç নেই।'), status: 'partly-verified', source: TR_MOSAIC_FEES },
];
const costs = { official: [] as GuideCost[], estimates: COSTS };

const commonTail = (level: 'bachelors' | 'masters' | 'phd') => [
  { id: 'costs', title: b('Costs', 'খরচ'), items: [...(level === 'phd' ? [] : [tuition('tuition')]), living('living'), { embed: 'costs' as const }, funds('funds')] },
  { id: 'documents', title: b('Documents', 'Documents'), items: [{ embed: 'documents' as const }] },
  { id: 'universities', title: b('Universities', 'University'), items: [qa('types', b('Which universities are there?', 'কোন ধরনের university আছে?'), [b('Public universities and non-profit foundation universities, all under the Council of Higher Education (YÖK). The examples below are listed alphabetically, not ordered by quality; check each university’s own page for programs and requirements.', 'Public university আর অলাভজনক foundation university — সব Council of Higher Education (YÖK)-এর অধীনে। নিচের উদাহরণগুলো বর্ণানুক্রমে সাজানো, মান অনুযায়ী নয়; program আর শর্তের জন্য প্রতিটি university-র নিজের page দেখুন।')], [TR_SIT_SYSTEM]), { embed: 'universities' as const }] },
  { id: 'work', title: b('Working while studying', 'পড়ার সময় কাজ'), items: [work('work')] },
  { id: 'visa', title: b('Visa, residence and insurance', 'Visa, residence আর বীমা'), items: [visa('visa'), visaBd('visa-bd'), residence('residence'), insurance('insurance')] },
  { id: 'after', title: b('After graduation', 'পড়া শেষে'), items: [after('after')] },
];

// ------------------------------------------------------------------ Bachelor's

const BACHELORS: DegreeGuide = {
  level: 'bachelors',
  card: b('Usually 4 years · after secondary school (HSC)', 'সাধারণত ৪ বছর · secondary school (HSC)-এর পরে'),
  intro: b(
    "A Turkish bachelor's takes four years (240 ECTS); dentistry, veterinary medicine and pharmacy take five and medicine six. International students apply directly to the university, which makes the selection — often using an exam such as TR-YÖS or SAT — and then get an education visa and a student residence permit.",
    "Turkey-র bachelor's চার বছরের (240 ECTS); dentistry, veterinary medicine আর pharmacy পাঁচ বছর, medicine ছয় বছর। International student-রা সরাসরি university-তে আবেদন করেন, university-ই বাছাই করে — প্রায়ই TR-YÖS বা SAT-এর মতো পরীক্ষা দিয়ে — তারপর education visa আর student residence permit।",
  ),
  costs,
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'who',
          b("Who can study for a Bachelor's in Turkey?", "Turkey-তে কারা Bachelor's পড়তে পারেন?"),
          [
            b(
              'International students who completed secondary education at a high school or similar institution whose education is equivalent to a Turkish high school. You apply directly to the university of your choice, and the university makes the selection.',
              'যারা এমন high school বা সমমানের প্রতিষ্ঠানে secondary education শেষ করেছেন, যার পড়াশোনা Turkey-র high school-এর সমমান। পছন্দের university-তে সরাসরি আবেদন করবেন, আর university-ই বাছাই করে।',
            ),
          ],
          [TR_SIT_SYSTEM],
        ),
        qa(
          'hsc',
          b('Can you apply with HSC?', 'HSC দিয়ে কি আবেদন করা যায়?'),
          [
            b(
              'Generally yes, if the university accepts your HSC as equivalent to a Turkish high school diploma (Turkish compulsory schooling is 12 years, like SSC + HSC). The equivalence decision and any extra requirement are the university’s.',
              'সাধারণত হ্যাঁ, যদি university আপনার HSC-কে Turkey-র high school diploma-র সমমান ধরে (Turkey-তে বাধ্যতামূলক স্কুল ১২ বছর, SSC + HSC-র মতো)। সমমানের সিদ্ধান্ত আর বাড়তি শর্ত university-র।',
            ),
            CHECK_UNI,
          ],
          [TR_SIT_SYSTEM],
          { status: 'partly-verified' },
        ),
        qa(
          'gpa',
          b('What GPA is needed?', 'কত GPA লাগে?'),
          [
            b(
              'Not verified yet: there is no national minimum for admission in the sources we read; each university decides. (For the Türkiye Scholarship the minimum is 70%, or 90% for medicine, dentistry and pharmacy.)',
              'এখনো যাচাই হয়নি: আমরা যে source পড়েছি, তাতে ভর্তির জাতীয় কোনো minimum নেই; প্রতিটি university ঠিক করে। (Türkiye Scholarship-এর জন্য minimum ৭০%, medicine, dentistry ও pharmacy-তে ৯০%।)',
            ),
          ],
          [TR_SIT_SYSTEM, TR_TB_CRITERIA],
          { status: 'not-verified' },
        ),
      ],
    },
    {
      id: 'exams',
      title: b('Entrance exams', 'ভর্তি পরীক্ষা'),
      items: [
        qa(
          'exam',
          b('Is there an entrance exam? What is TR-YÖS?', 'ভর্তি পরীক্ষা আছে কি? TR-YÖS কী?'),
          [
            b(
              'TR-YÖS (International Student Admission Exam) is held twice a year by ÖSYM (the Measuring, Selection and Placement Center) in Turkish, German, Arabic, French, English and Russian, at centres in Türkiye and abroad. YÖS is a separate exam that some foundation universities run themselves.',
              'TR-YÖS (International Student Admission Exam) বছরে দুবার নেয় ÖSYM (Measuring, Selection and Placement Center) — Turkish, German, Arabic, French, English আর Russian ভাষায়, Turkey-তে আর বিদেশের কেন্দ্রে। YÖS আলাদা পরীক্ষা, যা কিছু foundation university নিজেরা নেয়।',
            ),
            b(
              'Which exam you need depends on the university: its official website lists the exams it accepts (for example TR-YÖS, YÖS, Abitur, SAT or IB).',
              'কোন পরীক্ষা লাগবে তা university-র উপর নির্ভর করে: তার official website-এ কোন পরীক্ষা নেয় তা লেখা থাকে (যেমন TR-YÖS, YÖS, Abitur, SAT বা IB)।',
            ),
            b(
              '2026 as a calendar example: TR-YÖS/1 was 12 April 2026 and TR-YÖS/2 was 11 October 2026 (applications 9 July – 3 August for the second); the 2026 guide lists Bangladesh candidates at TRY 1,150 and the score is valid for 2 years. 2027 dates had not been announced in the sources read — check ÖSYM, do not reuse 2026 dates as 2027 deadlines. You now do this: first check your university accepts TR-YÖS, then register.',
              'ক্যালেন্ডারের উদাহরণ হিসেবে ২০২৬: TR-YÖS/1 ছিল ১২ April ২০২৬ আর TR-YÖS/2 ছিল ১১ October ২০২৬ (দ্বিতীয়টির আবেদন ৯ July – ৩ August); ২০২৬ guide-এ Bangladesh-এর প্রার্থীদের fee TRY 1,150 আর score ২ বছর বৈধ। পড়া source-এ ২০২৭-এর তারিখ ঘোষণা হয়নি — ÖSYM দেখুন, ২০২৬-এর তারিখকে ২০২৭-এর deadline ধরবেন না। আপনি এখন কী করবেন: আগে দেখুন আপনার university TR-YÖS নেয় কিনা, তারপর নিবন্ধন করুন।',
            ),
          ],
          [TR_SIT_TRYOS, TR_SIT_TRYOS_FAQ, TR_OSYM_TRYOS],
          {
            status: 'partly-verified',
            discrepancy: b(
              'Study in Türkiye says in one place that "Turkish public and foundation universities require TR-YÖS scores", and in its FAQ that universities accept the exams they determine (TR-YÖS, YÖS, Abitur, SAT, IB). Follow your university’s own list.',
              'Study in Türkiye এক জায়গায় বলে "Turkey-র public ও foundation university TR-YÖS score চায়", আর তার FAQ-তে বলে university নিজের ঠিক করা পরীক্ষা নেয় (TR-YÖS, YÖS, Abitur, SAT, IB)। আপনার university-র নিজের তালিকা মেনে চলুন।',
            ),
          },
        ),
      ],
    },
    {
      id: 'language',
      title: b('Language', 'ভাষা'),
      items: [
        qa(
          'english',
          b('Can you study in English? Do you need IELTS?', 'English-এ পড়া যায় কি? IELTS লাগবে?'),
          [
            b(
              'Programs are taught in Turkish or English depending on the university, and the accepted English test differs — do not assume IELTS works everywhere. Example: METU (English-taught) is reported not to accept IELTS taken on or after 24 December 2022; instead TOEFL iBT 75, PTE Academic 65 or METU’s own proficiency exam (60) exempts you from the English preparatory year, which otherwise costs the faculty tuition. You now do this: check the exact test list on your program page before booking any test.',
              'University অনুযায়ী program Turkish বা English-এ পড়ানো হয়, আর কোন English test নেওয়া হয় তাও আলাদা — IELTS সব জায়গায় চলবে ধরে নেবেন না। উদাহরণ: METU (English-এ পড়ানো) ২৪ December ২০২২ বা তার পরে দেওয়া IELTS নেয় না বলে জানা যায়; বদলে TOEFL iBT 75, PTE Academic 65 বা METU-র নিজের proficiency পরীক্ষায় 60 পেলে English preparatory বছর লাগে না, নয়তো ওই বছর faculty-র tuition-ই দিতে হয়। আপনি এখন কী করবেন: কোনো test বুক করার আগে program page-এ ঠিক কোন test-এর তালিকা আছে দেখে নিন।',
            ),
            CHECK_UNI,
          ],
          [TR_SIT_SYSTEM],
          { status: 'partly-verified' },
        ),
        qa(
          'turkish',
          b('Do you need Turkish?', 'Turkish ভাষা লাগবে কি?'),
          [
            b(
              'For Turkish-taught programs there is no single national level — each university sets it, and C1 is the common requirement to start classes. Without the certificate you usually spend a preparatory year at the university’s TÖMER (Turkish teaching centre) first, which adds a year and its own fee; some universities let you start lower and reach C1 by graduation, others cancel registration if C1 is not reached in two years. Türkiye Scholarship holders get a one-year Turkish course. Budget the extra year if your program is Turkish-taught and you do not already have C1.',
              'Turkish-এ পড়ানো program-এ সবার জন্য একটা জাতীয় level নেই — প্রতিটি university ঠিক করে, আর class শুরুতে C1-ই সাধারণ শর্ত। সনদ না থাকলে সাধারণত আগে university-র TÖMER (Turkish শেখানোর কেন্দ্র)-এ এক বছর preparatory পড়তে হয়, এতে এক বছর আর আলাদা fee যোগ হয়; কিছু university কম level-এ শুরু করে graduation-এর আগে C1 চায়, আবার কেউ দুই বছরে C1 না হলে নিবন্ধন বাতিল করে। Türkiye Scholarship পেলে এক বছরের Turkish course দেওয়া হয়। আপনার program Turkish-এ হলে আর C1 না থাকলে বাড়তি বছরটা বাজেটে ধরুন।',
            ),
          ],
          [TR_SIT_SYSTEM, TR_TB_FULLTIME],
          { status: 'partly-verified' },
        ),
      ],
    },
    {
      id: 'apply',
      title: b('Applying', 'আবেদন'),
      items: [
        qa(
          'process',
          b('How does the application process work?', 'আবেদনের প্রক্রিয়া কেমন?'),
          [
            b(
              'Choose a university and program; check which exam and language proof it asks for; apply directly to the university; after admission, apply for the education visa at once; on arrival, register at the university, apply for the student residence permit and arrange health insurance.',
              'University আর program বাছুন; কোন পরীক্ষা আর ভাষার প্রমাণ চায় দেখুন; সরাসরি university-তে আবেদন করুন; ভর্তির পরই education visa-র আবেদন; পৌঁছে university-তে নিবন্ধন, student residence permit-এর আবেদন আর স্বাস্থ্যবীমা।',
            ),
          ],
          [TR_SIT_SYSTEM, TR_SIT_VISA],
        ),
        qa(
          'when',
          b('When are the deadlines?', 'শেষ তারিখ কখন?'),
          [
            b(
              'University deadlines are set by each university. Türkiye Scholarships states 10 January – 20 February every year; the 2026 round is closed and 2027 was not announced yet on 14 December 2026, so prepare for that window and confirm in late December. TR-YÖS runs twice a year (2026: 12 April and 11 October; 2027 not announced in sources read).',
              'University-র শেষ তারিখ প্রতিটি university ঠিক করে। Türkiye Scholarships বলে প্রতি বছর ১০ January – ২০ February; ২০২৬ round বন্ধ আর ১৪ December ২০২৬ পর্যন্ত ২০২৭ ঘোষণা হয়নি, তাই ওই জানালার জন্য তৈরি থেকে December-এর শেষে নিশ্চিত করুন। TR-YÖS বছরে দুবার হয় (২০২৬: ১২ April আর ১১ October; পড়া source-এ ২০২৭ ঘোষণা হয়নি)।',
            ),
          ],
          [TR_SIT_SYSTEM, TR_TB_FULLTIME, TR_SIT_TRYOS],
          { status: 'partly-verified' },
        ),
      ],
    },
    { id: 'scholarships', title: b('Scholarships', 'Scholarship'), items: [tbScholarship('scholarships', 'bachelors'), { embed: 'scholarships' }] },
    ...commonTail('bachelors'),
  ],
};

// ------------------------------------------------------------------ Master's

const MASTERS: DegreeGuide = {
  level: 'masters',
  card: b("1–2 years · after a bachelor's", "১–২ বছর · bachelor's-এর পরে"),
  intro: b(
    "Turkish master's programs come in two kinds: with a thesis (two years, at least 120 ECTS) or without a thesis (one to one and a half years, at least 90 credits and a term project). You apply directly to the university, which sets its own admission requirements.",
    "Turkey-র master's দুই ধরনের: thesis-সহ (দুই বছর, অন্তত 120 ECTS) অথবা thesis ছাড়া (এক থেকে দেড় বছর, অন্তত 90 credit আর একটি term project)। সরাসরি university-তে আবেদন করবেন, university নিজের ভর্তির শর্ত ঠিক করে।",
  ),
  costs,
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'bachelor',
          b("Who can study for a Master's in Turkey?", "Turkey-তে কারা Master's পড়তে পারেন?"),
          [
            b(
              "Holders of a bachelor's degree. International graduate applicants apply directly to the universities, which set their own admission requirements (background, grades, language, documents).",
              "Bachelor's degree আছে এমন যে কেউ। International graduate আবেদনকারীরা সরাসরি university-তে আবেদন করেন, আর university নিজের শর্ত (আগের পড়া, grade, ভাষা, document) ঠিক করে।",
            ),
            CHECK_UNI,
          ],
          [TR_SIT_SYSTEM],
        ),
        qa(
          'thesis',
          b('Thesis or non-thesis — what is the difference?', 'Thesis আর non-thesis-এর পার্থক্য কী?'),
          [
            b(
              'With thesis: two years, courses of at least 120 ECTS followed by a thesis. Without thesis: one to one and a half years, at least 90 credits of graduate courses and a term project.',
              'Thesis-সহ: দুই বছর, অন্তত 120 ECTS-এর course, তারপর thesis। Thesis ছাড়া: এক থেকে দেড় বছর, অন্তত 90 credit-এর graduate course আর একটি term project।',
            ),
          ],
          [TR_SIT_SYSTEM],
        ),
        qa(
          'cgpa',
          b('What CGPA is needed?', 'কত CGPA লাগে?'),
          [
            b(
              'Not verified yet: no national minimum in the sources we read; each university decides. (For the Türkiye Scholarship the minimum for graduate programs is 75%.)',
              'এখনো যাচাই হয়নি: আমরা যে source পড়েছি, তাতে জাতীয় কোনো minimum নেই; প্রতিটি university ঠিক করে। (Türkiye Scholarship-এ graduate program-এর minimum ৭৫%।)',
            ),
          ],
          [TR_SIT_SYSTEM, TR_TB_CRITERIA],
          { status: 'not-verified' },
        ),
      ],
    },
    {
      id: 'language',
      title: b('Language', 'ভাষা'),
      items: [
        qa(
          'english',
          b('English, Turkish, IELTS — what do you need?', 'English, Turkish, IELTS — কী লাগবে?'),
          [
            b(
              'It depends on the program language and university — check the exact test list before booking (example: METU is reported not to accept IELTS taken on/after 24 December 2022). Turkish-taught programs commonly ask C1, often via a TÖMER preparatory year. Türkiye Scholarship holders get a one-year Turkish course.',
              'Program-এর ভাষা আর university-র উপর নির্ভর করে — বুক করার আগে ঠিক test-এর তালিকা দেখুন (উদাহরণ: METU ২৪ December ২০২২ বা তার পরের IELTS নেয় না বলে জানা যায়)। Turkish-এ পড়ানো program-এ সাধারণত C1 চায়, প্রায়ই TÖMER preparatory বছরের মাধ্যমে। Türkiye Scholarship পেলে এক বছরের Turkish course দেওয়া হয়।',
            ),
            CHECK_UNI,
          ],
          [TR_SIT_SYSTEM, TR_TB_FULLTIME],
          { status: 'partly-verified' },
        ),
      ],
    },
    {
      id: 'apply',
      title: b('Applying', 'আবেদন'),
      items: [
        qa(
          'process',
          b('How and when do you apply?', 'কীভাবে আর কখন আবেদন করবেন?'),
          [
            b(
              "Apply directly to the university by its own deadline, with the documents it lists. For the Türkiye Scholarship (under 30 for master's), apply on TBBS between 10 January and 20 February; you can choose only among the universities and departments the system offers you.",
              "University-র নিজের শেষ তারিখের মধ্যে তার তালিকার document নিয়ে সরাসরি আবেদন করুন। Türkiye Scholarship-এর জন্য (master's-এ ৩০ বছরের কম) ১০ January থেকে ২০ February-এর মধ্যে TBBS-এ আবেদন; system যে university ও department দেখায়, শুধু সেখান থেকেই বাছতে পারবেন।",
            ),
          ],
          [TR_SIT_SYSTEM, TR_TB_FULLTIME],
        ),
      ],
    },
    {
      id: 'scholarships',
      title: b('Scholarships and assistantships', 'Scholarship আর assistantship'),
      items: [
        tbScholarship('scholarships', 'masters'),
        qa(
          'assistantship',
          b('Can graduate students fund their studies by working?', 'Graduate student-রা কি কাজ করে পড়ার খরচ চালাতে পারেন?'),
          [b("Study in Türkiye says master's and PhD students can work as researchers in scientific projects related to their work, and some private universities admit graduate students on full scholarships with assistantships. Universities also offer full or partial tuition waivers to a share of students.", "Study in Türkiye জানায়, master's আর PhD student-রা নিজের কাজের সঙ্গে সম্পর্কিত বৈজ্ঞানিক project-এ গবেষক হিসেবে কাজ করতে পারেন, আর কিছু private university পুরো scholarship ও assistantship দিয়ে graduate student নেয়। University-গুলো কিছু student-কে পুরো বা আংশিক tuition মওকুফও দেয়।")],
          [TR_SIT_WORK, TR_SIT_SYSTEM],
        ),
        { embed: 'scholarships' },
      ],
    },
    ...commonTail('masters'),
  ],
};

// ------------------------------------------------------------------ PhD

const PHD: DegreeGuide = {
  level: 'phd',
  card: b("Usually 8 semesters · after a master's", "সাধারণত ৮ semester · master's-এর পরে"),
  intro: b(
    'A Turkish PhD is usually an eight-semester program of courses (180–240 ECTS), a proficiency exam, a dissertation proposal, and a dissertation defended orally before a committee. You apply directly to the university; Türkiye Scholarships funds PhDs for applicants under 35.',
    'Turkey-র PhD সাধারণত আট semester-এর: course (180–240 ECTS), একটি proficiency exam, dissertation proposal, আর committee-র সামনে মৌখিকভাবে dissertation defense। সরাসরি university-তে আবেদন করবেন; ৩৫ বছরের কম আবেদনকারীদের PhD-তে Türkiye Scholarships দেয়।',
  ),
  costs,
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'master',
          b('Who can do a PhD in Turkey?', 'Turkey-তে কারা PhD করতে পারেন?'),
          [
            b(
              "Graduate applicants apply directly to the university, which sets its own requirements. Whether a master's is required, or a bachelor's is enough for some programs, is not verified here for any specific program.",
              "Graduate আবেদনকারীরা সরাসরি university-তে আবেদন করেন, আর university নিজের শর্ত ঠিক করে। Master's লাগবে নাকি কিছু program-এ bachelor's-ই যথেষ্ট, তা কোনো নির্দিষ্ট program-এর জন্য এখানে যাচাই হয়নি।",
            ),
            CHECK_UNI,
          ],
          [TR_SIT_SYSTEM],
          { status: 'partly-verified' },
        ),
        qa(
          'structure',
          b('How is a Turkish PhD structured?', 'Turkey-র PhD কীভাবে সাজানো?'),
          [
            b(
              'Courses (180–240 ECTS), then a proficiency exam; after passing, a dissertation proposal, the dissertation and its oral defence before an examining committee. Usually eight semesters. (Proficiency in Art is the doctorate-level equivalent in the arts.)',
              'Course (180–240 ECTS), তারপর proficiency exam; পাস করলে dissertation proposal, dissertation আর examining committee-র সামনে মৌখিক defense। সাধারণত আট semester। (শিল্পকলায় doctorate-সমমানের degree হলো Proficiency in Art।)',
            ),
          ],
          [TR_SIT_SYSTEM],
        ),
      ],
    },
    {
      id: 'language',
      title: b('Language', 'ভাষা'),
      items: [
        qa(
          'english',
          b('Which language requirements apply?', 'ভাষার কী শর্ত আছে?'),
          [b('Set by each university and program; check the exact test list before booking (METU is reported not to accept IELTS taken on/after 24 December 2022). Turkish-taught programs commonly ask C1 via TÖMER. Türkiye Scholarship holders get a one-year Turkish course.', 'প্রতিটি university ও program ঠিক করে; বুক করার আগে ঠিক test-এর তালিকা দেখুন (METU ২৪ December ২০২২ বা তার পরের IELTS নেয় না বলে জানা যায়)। Turkish-এ পড়ানো program-এ সাধারণত TÖMER দিয়ে C1 চায়। Türkiye Scholarship পেলে এক বছরের Turkish course দেওয়া হয়।')],
          [TR_SIT_SYSTEM, TR_TB_FULLTIME],
          { status: 'partly-verified' },
        ),
      ],
    },
    {
      id: 'funding',
      title: b('Funding', 'Funding'),
      items: [
        tbScholarship('scholarships', 'phd'),
        qa(
          'research',
          b('Are there research or assistant positions?', 'গবেষণা বা assistant-এর সুযোগ আছে কি?'),
          [b('Yes, according to Study in Türkiye: graduate students can work as researchers in scientific projects related to their studies, and some private universities offer assistantships with full scholarships. Amounts and conditions are set by each project or university and are not verified here.', 'হ্যাঁ, Study in Türkiye অনুযায়ী: graduate student-রা নিজের পড়ার সঙ্গে সম্পর্কিত বৈজ্ঞানিক project-এ গবেষক হিসেবে কাজ করতে পারেন, আর কিছু private university পুরো scholarship-সহ assistantship দেয়। অঙ্ক আর শর্ত প্রতিটি project বা university ঠিক করে, এখানে যাচাই হয়নি।')],
          [TR_SIT_WORK],
          { status: 'partly-verified' },
        ),
        { embed: 'scholarships' },
      ],
    },
    {
      id: 'apply',
      title: b('Applying', 'আবেদন'),
      items: [
        qa(
          'process',
          b('How do you apply?', 'কীভাবে আবেদন করবেন?'),
          [b('Directly to the university’s graduate school by its deadline, with the documents it lists (which may include a research proposal). For the Türkiye Scholarship, apply on TBBS between 10 January and 20 February.', 'University-র graduate school-এ তার শেষ তারিখের মধ্যে, তালিকার document নিয়ে সরাসরি আবেদন (research proposal-ও লাগতে পারে)। Türkiye Scholarship-এর জন্য ১০ January থেকে ২০ February-এর মধ্যে TBBS-এ আবেদন।')],
          [TR_SIT_SYSTEM, TR_TB_FULLTIME],
        ),
      ],
    },
    ...commonTail('phd'),
  ],
};

// ------------------------------------------------------------------ the country

export const TR_GUIDE: CountryGuide = {
  code: 'TR',
  checkedAt: TR_READ,
  sourcesPerSection: true,
  intro: b(
    'In Turkey you apply directly to the university, which selects its own international students; Türkiye Scholarships offers a government scholarship at every level (2026 round closed, 2027 not announced yet on 14 December 2026 — prepare for 10 January–20 February); in Dhaka the education visa goes through Mosaic Visa, and after arrival you live on a student residence permit. Tuition and living figures below are dated official examples (Ankara: METU, Bilkent; Istanbul: İTÜ, Boğaziçi, Sabancı), not national prices.',
    'Turkey-তে সরাসরি university-তে আবেদন করতে হয়, university নিজেই international student বাছাই করে; প্রতিটি level-এ Türkiye Scholarships-এর সরকারি scholarship আছে (২০২৬ round বন্ধ, ১৪ December ২০২৬ পর্যন্ত ২০২৭ ঘোষণা হয়নি — ১০ January–২০ February-র জন্য তৈরি থাকুন); ঢাকায় education visa যায় Mosaic Visa দিয়ে, আর পৌঁছানোর পরে student residence permit নিয়ে থাকতে হয়। নিচের tuition আর থাকা-খাওয়ার অঙ্ক তারিখসহ official উদাহরণ (Ankara: METU, Bilkent; Istanbul: İTÜ, Boğaziçi, Sabancı), জাতীয় দাম নয়।',
  ),
  overview: [
    qa(
      'why',
      b('Why do international students consider Turkey?', 'International student-রা কেন Turkey বিবেচনা করেন?'),
      [b('Factually: universities admit international students directly, the government Türkiye Scholarship covers tuition, accommodation, insurance, a stipend and a Turkish course, programs are taught in Turkish or English, and graduates can get a short-term residence permit for up to a year.', 'তথ্য অনুযায়ী: university সরাসরি international student নেয়, সরকারি Türkiye Scholarship-এ tuition, থাকা, বীমা, ভাতা আর Turkish course থাকে, program Turkish বা English-এ পড়ানো হয়, আর degree শেষে এক বছর পর্যন্ত short-term residence permit পাওয়া যায়।')],
      [TR_SIT_SYSTEM, TR_TB_FULLTIME, TR_GOC_PERMITS],
    ),
    qa(
      'system',
      b('How does the higher education system work?', 'উচ্চশিক্ষা ব্যবস্থা কেমন?'),
      [b("All higher education institutions are under the Council of Higher Education (YÖK) and follow the Bologna three-cycle system: associate (2 years), bachelor's (4 years, 240 ECTS; 5–6 for dentistry, veterinary medicine, pharmacy and medicine), master's (thesis or non-thesis) and PhD. There are public universities and non-profit foundation universities.", "সব উচ্চশিক্ষা প্রতিষ্ঠান Council of Higher Education (YÖK)-এর অধীনে, Bologna three-cycle পদ্ধতিতে: associate (২ বছর), bachelor's (৪ বছর, 240 ECTS; dentistry, veterinary, pharmacy আর medicine-এ ৫–৬), master's (thesis বা non-thesis) আর PhD। Public university আর অলাভজনক foundation university আছে।")],
      [TR_SIT_SYSTEM],
    ),
    qa(
      'fields',
      b('Which fields can you study?', 'কোন বিষয়ে পড়া যায়?'),
      [b("Türkiye Scholarships lists bachelor's programs in engineering, social sciences, health sciences and basic sciences, and graduate programs in social sciences, humanities, natural sciences and engineering (not health sciences at graduate level). Universities offer more; which fields are most chosen by international students is not verified here.", "Türkiye Scholarships-এর তালিকায় bachelor's-এ engineering, social sciences, health sciences আর basic sciences, আর graduate-এ social sciences, humanities, natural sciences আর engineering (graduate level-এ health sciences নয়)। University-তে আরও বিষয় আছে; international student-রা কোন বিষয় সবচেয়ে বেশি বাছেন, তা এখানে যাচাই হয়নি।")],
      [TR_TB_FULLTIME],
      { status: 'partly-verified' },
    ),
    qa(
      'mistakes',
      b('Which mistakes do applicants often make?', 'আবেদনকারীরা কোন ভুলগুলো প্রায়ই করেন?'),
      [b('Points the official sources warn about:', 'Official source যেসব বিষয়ে সতর্ক করে:')],
      [TR_MFA_VISA, TR_GOC_PERMITS, TR_SIT_HEALTH, TR_SIT_WORK, TR_SIT_VISA],
      {
        kind: 'guidance',
        list: [
          b('Applying for the visa late — apply as soon as you have the admission letter, at least a month before travel.', 'দেরিতে visa-র আবেদন — admission letter পেলেই, ভ্রমণের অন্তত এক মাস আগে আবেদন করুন।'),
          b('Staying on the visa past 90 days instead of applying for the student residence permit.', 'Student residence permit-এর আবেদন না করে visa-তে ৯০ দিনের বেশি থাকা।'),
          b('Missing the three-month window to apply for GSS health insurance.', 'GSS স্বাস্থ্যবীমার আবেদনের তিন মাসের সময়সীমা পেরিয়ে যাওয়া।'),
          b('Working without a work permit — the student permit does not include work.', 'Work permit ছাড়া কাজ — student permit-এ কাজের অনুমতি নেই।'),
          b('Staying outside Türkiye for more than 120 days in a year, which cancels the residence permit.', 'এক বছরে ১২০ দিনের বেশি Turkey-র বাইরে থাকা, এতে residence permit বাতিল হয়।'),
          b('A passport that is not valid 60 days beyond the visa’s stay.', 'Visa-র মেয়াদের পরে ৬০ দিন বৈধ নয় এমন passport।'),
          b('Going to the Embassy in Dhaka instead of Mosaic Visa, Banani — the only authorised centre since 1 February 2026; and booking IELTS before checking your university accepts it (METU does not accept IELTS taken on/after 24 December 2022).', 'ঢাকার Embassy-তে যাওয়া, বনানীর Mosaic Visa-র বদলে — ১ February ২০২৬ থেকে এটাই একমাত্র অনুমোদিত কেন্দ্র; আর university নেয় কিনা না দেখে IELTS বুক করা (METU ২৪ December ২০২২ বা তার পরের IELTS নেয় না)।'),
          b('Trusting the old 24-hours-a-week work limit, or budgeting on first-year bachelor’s work — that limit was removed in 2016 and first-year bachelor’s students cannot work.', 'সপ্তাহে ২৪ ঘণ্টার পুরনো work সীমা বিশ্বাস করা, বা bachelor’s-এর প্রথম বছরের কাজের উপর বাজেট করা — ওই সীমা ২০১৬ সালে উঠে গেছে আর প্রথম বছরের bachelor’s student-রা কাজ করতে পারেন না।'),
        ],
      },
    ),
  ],
  faqs: [
    qa('hsc', b("Can you apply for a Bachelor's with HSC?", "HSC দিয়ে কি Bachelor's-এ আবেদন করা যায়?"), [b('Generally yes, if the university accepts it as equivalent to a Turkish high school diploma; you apply directly to the university, which selects its students.', 'সাধারণত হ্যাঁ, যদি university একে Turkey-র high school diploma-র সমমান ধরে; সরাসরি university-তে আবেদন করবেন, university-ই বাছাই করে।')], [TR_SIT_SYSTEM], { status: 'partly-verified' }),
    qa('exam', b('Do you need TR-YÖS or SAT?', 'TR-YÖS বা SAT লাগবে কি?'), [b("For many bachelor's programs you need an exam the university accepts — TR-YÖS (by ÖSYM, twice a year; 2026: 12 April and 11 October, Bangladesh fee TRY 1,150 in the 2026 guide, score valid 2 years), YÖS, SAT, Abitur or IB. Official pages differ on whether TR-YÖS is always required, so follow your university's list; 2027 TR-YÖS dates were not announced in sources read.", "অনেক bachelor's program-এ university যে পরীক্ষা নেয় তার ফল লাগে — TR-YÖS (ÖSYM, বছরে দুবার; ২০২৬: ১২ April আর ১১ October, ২০২৬ guide-এ Bangladesh-এর fee TRY 1,150, score ২ বছর বৈধ), YÖS, SAT, Abitur বা IB। TR-YÖS সবসময় লাগবে কিনা, তা নিয়ে official page-গুলো আলাদা কথা বলে; তাই আপনার university-র তালিকা মেনে চলুন; পড়া source-এ ২০২৭ TR-YÖS-এর তারিখ ঘোষণা হয়নি।")], [TR_SIT_TRYOS, TR_SIT_TRYOS_FAQ, TR_OSYM_TRYOS], { status: 'partly-verified' }),
    qa('ielts', b('Do you need IELTS?', 'IELTS লাগবে কি?'), [b('Not always — and IELTS is not accepted everywhere. For English-taught programs you need the proof your university lists: METU, for example, is reported not to accept IELTS taken on or after 24 December 2022 (TOEFL iBT 75 / PTE 65 / its own exam instead). Turkish-taught programs commonly ask C1 Turkish, often after a TÖMER preparatory year. Check the test list before booking.', 'সবসময় নয় — আর IELTS সব জায়গায় নেওয়াও হয় না। English-এ পড়ানো program-এ আপনার university-র তালিকার প্রমাণ লাগবে: যেমন METU ২৪ December ২০২২ বা তার পরে দেওয়া IELTS নেয় না বলে জানা যায় (বদলে TOEFL iBT 75 / PTE 65 / নিজের পরীক্ষা)। Turkish-এ পড়ানো program-এ সাধারণত C1 Turkish চায়, প্রায়ই TÖMER preparatory বছরের পরে। বুক করার আগে test-এর তালিকা দেখুন।')], [TR_SIT_SYSTEM], { status: 'partly-verified' }),
    qa('cost', b('How much does it cost to study in Turkey?', 'Turkey-তে পড়ার খরচ কত?'), [b('It depends sharply on university, city and state vs foundation — official 2026–27 examples: Ankara METU (state) USD 1,600–2,400/yr undergraduate, Bilkent (foundation) USD 18,400/yr; Istanbul İTÜ (state) TRY 79,000–119,000/yr most faculties, Boğaziçi (state) USD 8,000–10,000/yr undergraduate (undated page), Sabancı (foundation) graduate USD 24,500/yr. Living: only a dated Ankara estimate was found (METU, June 2026: TRY 12,000–18,000/month campus dormitory, economical = TRY 144,000–216,000/yr); no dated official Istanbul living estimate was found, so do not paste Ankara onto Istanbul. Confirm your own fee on your program page for your admission year and your dorm fee on your university page; this is a framework, not your bill.', 'University, শহর আর state বনাম foundation-এ খরচ অনেক আলাদা — official ২০২৬–২৭ উদাহরণ: Ankara METU (state) undergraduate বছরে USD 1,600–2,400, Bilkent (foundation) বছরে USD 18,400; Istanbul İTÜ (state) বেশিরভাগ faculty-তে বছরে TRY 79,000–119,000, Boğaziçi (state) undergraduate বছরে USD 8,000–10,000 (তারিখহীন পেজ), Sabancı (foundation) graduate বছরে USD 24,500। থাকা-খাওয়া: তারিখসহ শুধু Ankara estimate পাওয়া গেছে (METU, June ২০২৬: campus dormitory-তে হিসাবি জীবনে মাসে TRY 12,000–18,000 = বছরে TRY 144,000–216,000); তারিখসহ official Istanbul estimate পাওয়া যায়নি, তাই Ankara-র অঙ্ক Istanbul-এ বসাবেন না। নিজের fee ভর্তির বছরের program page-এ আর dorm fee university-র পেজে নিশ্চিত করুন; এটা কাঠামো, আপনার bill নয়।')], [TR_SIT_SYSTEM, TR_METU_TUITION, TR_BILKENT_TUITION, TR_ITU_TUITION, TR_BOGAZICI_TUITION, TR_SABANCI_GRAD_TUITION, TR_METU_LIVING], { status: 'partly-verified', kind: 'estimate' }),
    qa('scholarships', b('Which scholarships are there?', 'কী কী scholarship আছে?'), [b("Türkiye Scholarships (government, all levels): tuition, accommodation, health insurance, a one-year Turkish course, flights and a monthly stipend — TRY 6,500 (bachelor's), 9,500 (master's), 13,000 (PhD). Age limits 21 / 30 / 35; the programme states 10 January – 20 February every year — 2026 is closed and 2027 was not announced yet on 14 December 2026, so prepare and confirm in late December. Universities also give full or partial tuition waivers.", "Türkiye Scholarships (সরকারি, সব level): tuition, থাকা, স্বাস্থ্যবীমা, এক বছরের Turkish course, বিমান টিকিট আর মাসিক ভাতা — TRY 6,500 (bachelor's), 9,500 (master's), 13,000 (PhD)। বয়সসীমা ২১ / ৩০ / ৩৫; programme বলে প্রতি বছর ১০ January – ২০ February — ২০২৬ বন্ধ আর ১৪ December ২০২৬ পর্যন্ত ২০২৭ ঘোষণা হয়নি, তাই তৈরি থেকে December-এর শেষে নিশ্চিত করুন। University-গুলোও পুরো বা আংশিক tuition মওকুফ দেয়।")], [TR_TB_FULLTIME, TR_TB_CRITERIA, TR_SIT_SYSTEM]),
    qa('visa', b('How do you get the student visa?', 'Student visa কীভাবে পাবেন?'), [b('After the admission letter, pre-apply on visa.gov.tr and submit in person at Mosaic Visa, Banani, Dhaka — the only authorised centre since 1 February 2026, not the Embassy counter. Processing usually takes around 45 days; apply as early as the 90-days-before-travel window allows. Student passport validity asked: 1 year. Fee table lists single-entry BDT 25,740 / 28,730 / 31,720 cash but no student row and no student checklist — hold BDT 31,720 cash as your ceiling and ask in writing which row, the exact total, the student checklist and the bank-statement rules before you pay.', 'Admission letter-এর পরে visa.gov.tr-এ pre-application করে নিজে গিয়ে বনানীর Mosaic Visa-তে জমা দিন — ১ February ২০২৬ থেকে এটাই একমাত্র অনুমোদিত কেন্দ্র, Embassy counter নয়। Processing সাধারণত প্রায় ৪৫ দিন; ভ্রমণের ৯০ দিন আগের জানালা খুললেই আবেদন করুন। Student passport-এর বৈধতা চায় ১ বছর। Fee তালিকায় single-entry ২৫,৭৪০ / ২৮,৭৩০ / ৩১,৭২০ টাকা নগদ আছে, কিন্তু student সারিও নেই, student checklist-ও নেই — নগদ ৩১,৭২০ টাকা সর্বোচ্চ ধরে হাতে রাখুন আর টাকা দেওয়ার আগে লিখিতভাবে জিজ্ঞেস করুন কোন সারি, মোট কত, student checklist আর bank statement-এর নিয়ম কী।')], [TR_SIT_VISA, TR_MFA_VISA, TR_MOSAIC_FAQ, TR_MOSAIC_FEES], { status: 'partly-verified' }),
    qa('residence', b('What happens after you arrive?', 'পৌঁছানোর পর কী করতে হয়?'), [b('Apply for the student residence permit online (e-ikamet) and hand the documents to your university’s international or student affairs office right away; in 2026 the card fee is TRY 964 and degree students are exempt from harç (partly verified). Arrange health insurance: GSS within three months of registration (student premium TRY 1,321.20/month in 2026), or private.', 'Online (e-ikamet)-এ student residence permit-এর আবেদন করে দ্রুত document university-র international বা student affairs office-এ দিন; ২০২৬ সালে card fee TRY 964 আর degree student-দের harç নেই (partly verified)। স্বাস্থ্যবীমা নিন: নিবন্ধনের তিন মাসের মধ্যে GSS (২০২৬ সালে student premium মাসে TRY 1,321.20), নয়তো private।')], [TR_SIT_VISA, TR_GOC_PERMITS, TR_SIT_HEALTH, TR_DEU_GSS], { status: 'partly-verified' }),
    qa('work', b('Can you work part-time?', 'Part-time কাজ করা যায় কি?'), [b("Only with a work permit your employer applies for; bachelor's students only part-time after their first year, with no fixed 24-hour limit in current law (removed in 2016) — hours sit in the contract/permit. Master's/PhD have no such first-year limit. Program internships need no permit.", "শুধু employer-এর আবেদন করা work permit নিয়ে; bachelor's student-রা প্রথম বছরের পরে শুধু part-time, এখনকার আইনে নির্দিষ্ট ২৪ ঘণ্টার সীমা নেই (২০১৬ সালে উঠে গেছে) — ঘণ্টা contract/permit-এ থাকে। Master's/PhD-র এমন প্রথম-বছরের সীমা নেই। Program-এর internship-এ permit লাগে না।")], [TR_GOC_PERMITS, TR_SIT_WORK], { status: 'partly-verified' }),
    qa('after', b('Can you stay after graduating?', 'পড়া শেষে থাকা যায় কি?'), [b('Apply within six months of graduating and you can get a short-term residence permit once, for up to one year. Working needs a work permit.', 'Degree শেষের ছয় মাসের মধ্যে আবেদন করলে একবার, সর্বোচ্চ এক বছরের short-term residence permit পাওয়া যায়। কাজের জন্য work permit লাগে।')], [TR_GOC_PERMITS]),
    qa('funds', b('How much money must you show?', 'কত টাকা দেখাতে হয়?'), [b('No fixed amount and no statement period for students is published on the pages re-read on 14 December 2026 (the tourist “last 3 months” is not the student rule). In Dhaka only your, your parents’ or your spouse’s bank statement is accepted. Example: METU first year = USD 1,600–2,400 tuition + about TRY 160,818–232,818 (Ankara living estimate ×12 + GSS ×12 + TRY 964 card), currencies separate, plus up to BDT 31,720 visa cash; Bilkent = USD 18,400 tuition + the same Ankara lira part. Document your own calculation and ask Mosaic Visa in writing about months, solvency and any specific balance — only their written reply answers “is it enough?”, the Consulate decides.', '১৪ December ২০২৬-এ আবার পড়া পেজে student-দের নির্দিষ্ট অঙ্কও নেই, statement-এর সময়কালও নেই (tourist-এর "শেষ ৩ মাস" student-এর নিয়ম নয়)। ঢাকায় শুধু আপনার, বাবা-মায়ের বা স্বামী/স্ত্রীর bank statement নেওয়া হয়। উদাহরণ: METU প্রথম বছর = USD 1,600–2,400 tuition + প্রায় TRY 160,818–232,818 (Ankara থাকা-খাওয়ার estimate ×১২ + GSS ×১২ + TRY 964 card), মুদ্রা আলাদা, সঙ্গে visa-র সর্বোচ্চ ৩১,৭২০ টাকা নগদ; Bilkent = USD 18,400 tuition + একই Ankara lira অংশ। নিজের হিসাব document-এ রাখুন আর Mosaic Visa-কে লিখিতভাবে জিজ্ঞেস করুন কত মাসের statement, solvency আর নির্দিষ্ট balance আছে কিনা — "যথেষ্ট কিনা"র উত্তর শুধু তাদের লিখিত উত্তর, সিদ্ধান্ত Consulate-এর।')], [TR_GOC_PERMITS, TR_MFA_VISA, TR_MOSAIC_DOCS, TR_METU_TUITION, TR_BILKENT_TUITION, TR_METU_LIVING], { status: 'partly-verified' }),
    qa('housing', b('Where do students live?', 'Student-রা কোথায় থাকেন?'), [b('University dormitories, KYK state dormitories, private dormitories or a rented flat; state and university dormitories are almost all single-sex. Ankara example (METU, June 2026 estimate): campus/public dormitory TRY 4,000–20,000 a month, private dormitory TRY 12,000–60,000. No dated official Istanbul living estimate was found; Boğaziçi guarantees first-year campus housing only to international undergraduates whose families live outside Istanbul — confirm your own dorm fee page.', 'University dormitory, KYK-র সরকারি dormitory, private dormitory বা ভাড়া বাসা; সরকারি ও university dormitory প্রায় সব ছেলে-মেয়ে আলাদা। Ankara উদাহরণ (METU, June ২০২৬ estimate): campus/সরকারি dormitory মাসে TRY 4,000–20,000, private dormitory TRY 12,000–60,000। তারিখসহ official Istanbul থাকা-খাওয়ার estimate পাওয়া যায়নি; Boğaziçi শুধু পরিবার Istanbul-এর বাইরে থাকে এমন international undergraduate-দের প্রথম বছরের campus বাসা নিশ্চিত করে — নিজের dorm fee page নিশ্চিত করুন।')], [TR_SIT_HOUSING, TR_METU_LIVING], { status: 'partly-verified', kind: 'estimate' }),
    qa('bachelors', b("What do you need for a Bachelor's?", "Bachelor's-এ কী লাগে?"), [b('Secondary education equivalent to a Turkish high school, the university’s admission (often an exam such as TR-YÖS or SAT), language proof, then an education visa and a residence permit.', 'Turkey-র high school-এর সমমানের secondary education, university-র ভর্তি (প্রায়ই TR-YÖS বা SAT-এর মতো পরীক্ষা), ভাষার প্রমাণ, তারপর education visa আর residence permit।')], [TR_SIT_SYSTEM, TR_SIT_TRYOS_FAQ]),
    qa('masters', b("What do you need for a Master's?", "Master's-এ কী লাগে?"), [b("A bachelor's degree and the university's own requirements; programs are with thesis (2 years) or without (1–1.5 years).", "Bachelor's degree আর university-র নিজের শর্ত; program thesis-সহ (২ বছর) বা thesis ছাড়া (১–১.৫ বছর)।")], [TR_SIT_SYSTEM]),
    qa('phd', b('What do you need for a PhD?', 'PhD-তে কী লাগে?'), [b('A successful application to the university’s graduate school; the PhD is usually eight semesters with courses, a proficiency exam, a proposal and a dissertation defence.', 'University-র graduate school-এ সফল আবেদন; PhD সাধারণত আট semester — course, proficiency exam, proposal আর dissertation defense।')], [TR_SIT_SYSTEM]),
    qa('universities', b('Which universities are there?', 'কোন কোন university আছে?'), [b('Public and non-profit foundation universities under YÖK. Examples on each degree page (Ankara University, Boğaziçi University, Hacettepe University, Istanbul Technical University, Middle East Technical University) are listed alphabetically, not ordered by quality.', 'YÖK-এর অধীনে public আর অলাভজনক foundation university। প্রতিটি degree page-এ উদাহরণ (Ankara University, Boğaziçi University, Hacettepe University, Istanbul Technical University, Middle East Technical University) বর্ণানুক্রমে দেওয়া, মান অনুযায়ী সাজানো নয়।')], [TR_SIT_SYSTEM]),
    qa('bangladesh', b('What should a Bangladeshi student know?', 'Bangladesh-এর student-দের কী জানা দরকার?'), [
      b('Türkiye Scholarships is open to citizens of all countries, including Bangladesh; 2026 is closed and 2027 was not announced yet on 14 December 2026 — prepare for 10 January–20 February and confirm in late December. The education visa in Dhaka goes through Mosaic Visa in Banani (only authorised centre since 1 February 2026), usually around 45 days, cash in taka; the fee table has no student row and no student checklist, so hold BDT 31,720 cash as ceiling and confirm your row, exact total, student checklist and bank rules in writing. Only your, your parents’ or your spouse’s bank statement counts, and no fixed balance or statement period is published — document your calculated first-year total. You now do this: December — documents ready; late December — check the scholarship announcement; admission letter in hand — visa appointment at once.', 'Türkiye Scholarships Bangladesh-সহ সব দেশের নাগরিকদের জন্য খোলা; ২০২৬ বন্ধ আর ১৪ December ২০২৬ পর্যন্ত ২০২৭ ঘোষণা হয়নি — ১০ January–২০ February-র জন্য তৈরি থেকে December-এর শেষে নিশ্চিত করুন। ঢাকায় education visa যায় বনানীর Mosaic Visa দিয়ে (১ February ২০২৬ থেকে একমাত্র অনুমোদিত কেন্দ্র), সাধারণত প্রায় ৪৫ দিন, নগদ টাকায়; fee তালিকায় student সারিও নেই, student checklist-ও নেই, তাই নগদ ৩১,৭২০ টাকা সর্বোচ্চ ধরে হাতে রেখে আপনার সারি, মোট, student checklist আর bank-এর নিয়ম লিখিতভাবে নিশ্চিত করুন। শুধু আপনার, বাবা-মায়ের বা স্বামী/স্ত্রীর bank statement চলবে, আর নির্দিষ্ট balance বা statement-এর সময়কাল প্রকাশিত নেই — হিসাব করা প্রথম বছরের মোট document-এ রাখুন। আপনি এখন কী করবেন: December-এ document তৈরি; December-এর শেষে scholarship ঘোষণা দেখুন; admission letter হাতে এলেই visa appointment নিন।'),
    ], [TR_TB_CRITERIA, TR_TB_ANNOUNCE_2026, TR_EMB_DHAKA, TR_MFA_VISA, TR_MOSAIC_FAQ, TR_MOSAIC_FEES, TR_MOSAIC_DOCS], { status: 'partly-verified' }),
  ],
  life: [
    qa('health', b('How does healthcare work?', 'চিকিৎসা ব্যবস্থা কেমন?'), [b('Every university has a health centre (often called MEDİKO) for basic checks. With GSS, treatment in state hospitals is free and prescriptions need a small contribution. The ambulance number is 112.', 'প্রতিটি university-র একটি health centre আছে (প্রায়ই MEDİKO নামে), সাধারণ পরীক্ষার জন্য। GSS থাকলে সরকারি হাসপাতালে চিকিৎসা বিনা খরচে, ওষুধে সামান্য অংশ দিতে হয়। Ambulance নম্বর ১১২।')], [TR_SIT_HEALTH]),
    qa('housing', b('What are the housing options?', 'থাকার কী কী উপায় আছে?'), [b('University dormitories, KYK state dormitories, private dormitories (higher fees) or a rented apartment, often shared with friends near campus. Ankara estimate (METU, June 2026): total TRY 12,000–18,000 a month in a campus dormitory on an economical lifestyle, TRY 20,000–35,000 in a shared flat — estimate, city-specific; no dated official Istanbul living estimate was found, confirm your dorm fee page.', 'University dormitory, KYK-র সরকারি dormitory, private dormitory (fee বেশি) বা ভাড়া apartment, প্রায়ই campus-এর কাছে বন্ধুদের সঙ্গে ভাগ করে। Ankara estimate (METU, June ২০২৬): campus dormitory-তে হিসাবি জীবনে মাসে মোট TRY 12,000–18,000, ভাগ করা বাসায় TRY 20,000–35,000 — estimate, শহরভেদে আলাদা; তারিখসহ official Istanbul estimate পাওয়া যায়নি, নিজের dorm fee page নিশ্চিত করুন।')], [TR_SIT_HOUSING, TR_METU_LIVING], { status: 'partly-verified', kind: 'estimate' }),
  ],
  documents: TR_DOCUMENTS,
  degrees: { bachelors: BACHELORS, masters: MASTERS, phd: PHD },
  factors: [
    { id: 'public-tuition', kind: 'fact', status: 'partly-verified', value: { min: 1600, max: 2400, unit: 'USD/year', text: b('Examples only — METU state UG 2026–27 USD 1,600–2,400/yr; Istanbul İTÜ TRY 79,000–119,000/yr, Boğaziçi USD 8,000–10,000/yr. Not a national figure.', 'শুধু উদাহরণ — METU state undergraduate ২০২৬–২৭ বছরে USD 1,600–2,400; Istanbul İTÜ বছরে TRY 79,000–119,000, Boğaziçi বছরে USD 8,000–10,000। জাতীয় অঙ্ক নয়।') }, source: TR_METU_TUITION },
    { id: 'funds-to-show', kind: 'fact', status: 'partly-verified', value: { unit: 'statement', text: b('No fixed amount or statement period published (re-read 2026-12-14); Dhaka accepts only applicant/parents/spouse statement. Example METU year: USD 1,600–2,400 + ~TRY 160,818–232,818.', 'নির্দিষ্ট অঙ্ক বা statement-এর সময়কাল প্রকাশিত নেই (আবার পড়া ২০২৬-১২-১৪); ঢাকায় শুধু আবেদনকারী/বাবা-মা/স্বামী-স্ত্রীর statement নেওয়া হয়। উদাহরণ METU বছর: USD 1,600–2,400 + প্রায় TRY 160,818–232,818।') }, source: TR_MOSAIC_DOCS },
    { id: 'living-cost', kind: 'estimate', status: 'partly-verified', value: { min: 12000, max: 18000, unit: 'TRY/month', text: b('Ankara estimate only (METU, June 2026): campus dormitory + economical lifestyle. No dated official Istanbul estimate found. Estimate, not national.', 'শুধু Ankara estimate (METU, June ২০২৬): campus dormitory + হিসাবি জীবনযাপন। তারিখসহ official Istanbul estimate পাওয়া যায়নি। Estimate, জাতীয় নয়।') }, source: TR_METU_LIVING },
    { id: 'work-during-study', kind: 'fact', status: 'partly-verified', value: { unit: 'permit', text: b("Only with an employer-applied work permit; bachelor's part-time after the first year, no fixed 24-hour limit in current law.", "শুধু employer-এর আবেদন করা work permit নিয়ে; bachelor's প্রথম বছরের পরে part-time, এখনকার আইনে নির্দিষ্ট ২৪ ঘণ্টার সীমা নেই।") }, source: TR_GOC_PERMITS },
    { id: 'post-study-stay', kind: 'fact', status: 'verified', value: { max: 12, unit: 'months', text: b('A short-term residence permit once, up to one year, if you apply within six months of graduating.', 'Degree শেষের ছয় মাসের মধ্যে আবেদন করলে একবার, সর্বোচ্চ এক বছরের short-term residence permit।') }, source: TR_GOC_PERMITS },
    { id: 'english-programs', kind: 'fact', status: 'partly-verified', value: { unit: 'programs', text: b('Programs in Turkish or English depending on the university; count not verified.', 'University অনুযায়ী Turkish বা English-এ program; সংখ্যা যাচাই হয়নি।') }, source: TR_SIT_SYSTEM },
    { id: 'visa-fee', kind: 'fact', status: 'partly-verified', value: { min: 25740, max: 31720, unit: 'BDT', text: b('Mosaic Dhaka single-entry table (3–12 months), cash; no student row/checklist — hold BDT 31,720 ceiling, confirm row + total in writing.', 'Mosaic ঢাকার single-entry তালিকা (৩–১২ মাস), নগদ; student সারি/checklist নেই — ৩১,৭২০ টাকা সর্বোচ্চ ধরে হাতে রাখুন, সারি আর মোট লিখিতভাবে নিশ্চিত করুন।') }, source: TR_MOSAIC_FEES },
  ],
};
