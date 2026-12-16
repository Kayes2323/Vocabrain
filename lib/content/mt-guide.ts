import type { Bilingual, SourceRef } from '@/lib/models';
import type { CountryGuide, DegreeGuide, GuideAnswer, GuideCost, GuideDocument, GuideKind, GuideStatus } from '@/lib/abroad/guides';
import {
  MT_CSC_SHARED,
  MT_DIER_MIN_WAGE,
  MT_ELTCOUNCIL_TCN_WORK,
  MT_ENDEAVOUR_II,
  MT_IDENTITA_BRANCHES,
  MT_IDENTITA_CVU_EMPLOYMENT,
  MT_IDENTITA_CVU_STUDENT,
  MT_IDENTITA_EXTENSION_REQ,
  MT_IDENTITA_FAMILY_POLICY,
  MT_IDENTITA_FORM_N03,
  MT_IDENTITA_STUDY_FAQ,
  MT_IDENTITA_STUDY_PERMIT,
  MT_IDENTITA_WORKING_RESIDING,
  MT_JOBSPLUS_TCN,
  MT_MCAST_FEES_NON_EU,
  MT_MCAST_PAYMENT_SCHEDULE,
  MT_MFHEA_INSTITUTIONS,
  MT_MFHEA_LICENSED_LIST,
  MT_MFHEA_VERIFY,
  MT_READ,
  MT_UM_BANGLADESH,
  MT_UM_DATES_DEADLINES,
  MT_UM_DOCTORAL_SCHOLARSHIPS,
  MT_UM_ENGLISH,
  MT_UM_FEES_NON_EU,
  MT_UM_LIVING_COSTS,
  MT_UM_SCHOLARSHIPS,
  MT_VFS_BD,
} from './mt-sources';

/**
 * Malta reading guide, researched on its own from Malta's own official
 * sources (Identità, the Maltese government's own residence-permit agency,
 * identita.gov.mt, whose Expatriates Unit issues the student residence
 * permit; the ELT Council, a Maltese government body, eltcouncil.gov.mt;
 * the Malta Further & Higher Education Authority (MFHEA), mfhea.mt; the
 * Maltese government's own scholarships portal, myscholarship.gov.mt; and
 * the official pages of the University of Malta (UM) and the Malta College
 * of Arts, Science and Technology (MCAST)). Nothing is taken from another
 * country's guide. Malta IS an EU/Schengen member state (unlike Malaysia,
 * built earlier this session), so a Bangladeshi applicant needs a national
 * ("Type D") long-stay visa to travel (if visa-required), then must apply,
 * in person and only after arriving in Malta, for a study residence permit
 * through Identità's own Expatriates Portal — a different, in-country-only
 * process from Poland's own D-type-visa-then-Voivodeship-Office system or
 * Malaysia's EMGS→Immigration two-body system, both built earlier this
 * session. Amounts stay in euro (EUR), the source's own currency. It
 * covers Bachelor's, Master's and PhD study for Bangladeshi students.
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
  'The University of Malta (UM) and the Malta College of Arts, Science and Technology (MCAST) are not identical: UM sets non-EU/non-EEA tuition per programme category in its own fee schedule, while MCAST sets its own, separately published non-EU fee structure by course. Always check the exact programme on the institution’s own admissions page.',
  'University of Malta (UM) আর Malta College of Arts, Science and Technology (MCAST) একরকম না: UM তার নিজের fee schedule-এ প্রতি programme category অনুযায়ী non-EU/non-EEA tuition ঠিক করে, যখন MCAST আলাদাভাবে প্রকাশিত নিজস্ব non-EU fee structure প্রতি course অনুযায়ী ঠিক করে। সবসময় প্রতিষ্ঠানের নিজের admissions page-এ সঠিক programme দেখে নিন।',
);

const EU_NOTE = b(
  'Malta is an EU/Schengen member. From Dhaka you lodge the National Long-Stay (Type D) study visa at the VFS Global Malta centre listed by Identità (Borak Mehnur 51/B, 8th Floor, Kemal Ataturk Avenue, Banani, Dhaka-1213; Sunday–Thursday 09:00–14:00); Identità’s Central Visa Unit in Malta decides, in about eight weeks. The study residence permit itself cannot be obtained from abroad — you apply in person, online through Identità’s Expatriates Portal, only after arriving in Malta.',
  'Malta EU/Schengen সদস্য। ঢাকা থেকে আপনি National Long-Stay (Type D) study visa জমা দেবেন Identità-র তালিকাভুক্ত VFS Global Malta centre-এ (Borak Mehnur 51/B, 8th Floor, Kemal Ataturk Avenue, Banani, Dhaka-1213; রবিবার–বৃহস্পতিবার 09:00–14:00); সিদ্ধান্ত নেয় Malta-তে Identità-র Central Visa Unit, প্রায় আট সপ্তাহে। Study residence permit নিজেই বিদেশ থেকে পাওয়া যায় না — Malta-এ পৌঁছানোর পরই, সশরীরে, Identità-র Expatriates Portal-এর মাধ্যমে অনলাইনে আবেদন করতে হয়।',
);

// ------------------------------------------------------------------ shared answers

const visaRequired = (id: string) =>
  qa(
    id,
    b('Does a Bangladeshi student need a visa to study in Malta?', 'Bangladesh-এর student-দের Malta-এ পড়তে visa লাগে কি?'),
    [
      b(
        'Yes, in two stages. First, before travelling, a National Long-Stay (Type D) visa for study (courses over 90 days), lodged in Dhaka at the VFS Global Malta centre Identità lists — Borak Mehnur 51/B, 8th Floor, Kemal Ataturk Avenue, Banani, Dhaka-1213, Sunday–Thursday 09:00–14:00. VFS only receives the file; Identità’s Central Visa Unit in Malta decides, in approximately eight weeks. You do not need to travel to India for this route. Second, after arriving in Malta, a study residence permit (see below) — it cannot be applied for from Bangladesh.',
        'হ্যাঁ, দুটি ধাপে। প্রথমে, যাওয়ার আগে, পড়াশোনার জন্য একটি National Long-Stay (Type D) visa (90 দিনের বেশি course), ঢাকায় Identità-র তালিকাভুক্ত VFS Global Malta centre-এ জমা — Borak Mehnur 51/B, 8th Floor, Kemal Ataturk Avenue, Banani, Dhaka-1213, রবিবার–বৃহস্পতিবার 09:00–14:00। VFS শুধু ফাইল নেয়; সিদ্ধান্ত নেয় Malta-তে Identità-র Central Visa Unit, প্রায় আট সপ্তাহে। এই পথে ভারতে যাওয়ার দরকার নেই। দ্বিতীয়ত, Malta-এ পৌঁছানোর পর একটি study residence permit (নিচে দেখুন) — Bangladesh থেকে এর আবেদন করা যায় না।',
      ),
      b(
        'Fees (14 December 2026): student D-visa EUR 100 standard (appointment within 3 weeks) or EUR 150 extended (next-day appointment), paid by card when booking, plus the VFS service charge in Dhaka of BDT 13,935 standard or BDT 20,900 extended, paid at the centre. Both are non-refundable if refused. Note a discrepancy: the VFS Bangladesh fee table read that day listed the BDT service charges but did not show a Student row in the fetched table, while Identità’s student checklist prices the visa itself at EUR 100/150 — so confirm the Student total on the booking screen before paying, and do not pay an agent a different amount.',
        'Fee (14 December 2026): student D-visa EUR 100 standard (3 সপ্তাহের মধ্যে appointment) বা EUR 150 extended (পরের দিন appointment), booking-এর সময় card-এ, সঙ্গে ঢাকায় VFS service charge BDT 13,935 standard বা BDT 20,900 extended, centre-এ দিতে হয়। প্রত্যাখ্যান হলে দুটোই ফেরত হয় না। একটি দ্বিমত মনে রাখুন: ওই দিন পড়া VFS Bangladesh fee table-এ BDT service charge ছিল, কিন্তু পড়া table-এ Student সারি দেখা যায়নি, অথচ Identità-র student checklist-এ visa-র দাম EUR 100/150 — তাই টাকা দেওয়ার আগে booking screen-এ Student মোট নিশ্চিত করুন, agent-কে অন্য অঙ্ক দেবেন না।',
      ),
      b(
        'What you do now: (1) get admission first and check the institution and programme are MFHEA-licensed/accredited (see Universities); (2) book only through the official VFS/Identità route, at least about nine weeks before your course starts (estimate, from the eight-week processing time); (3) keep the appointment letter, checklist and payment receipts. A Schengen short-stay (C) visa is not a substitute for the study D visa.',
        'আপনি এখন কী করবেন: (১) আগে ভর্তি নিন এবং institution ও programme MFHEA-licensed/accredited কিনা দেখুন (University অংশ দেখুন); (২) শুধু অফিসিয়াল VFS/Identità পথে booking করুন, course শুরুর অন্তত প্রায় নয় সপ্তাহ আগে (estimate, আট সপ্তাহ processing ধরে); (৩) appointment letter, checklist আর payment receipt রেখে দিন। Schengen short-stay (C) visa study D visa-র বিকল্প নয়।',
      ),
    ],
    [MT_IDENTITA_CVU_STUDENT, MT_IDENTITA_BRANCHES, MT_IDENTITA_WORKING_RESIDING, MT_VFS_BD],
    { allDegrees: true, status: 'partly-verified' },
  );

const permitProcess = (id: string) =>
  qa(
    id,
    b('How does the study residence permit application work, what is the fee, and how long does it take?', 'Study residence permit application কীভাবে হয়, fee কত, আর কত সময় লাগে?'),
    [
      b(
        'After arriving in Malta on the study D visa, you apply online through Identità’s Expatriates Portal (Form CEA N.01, "Study – New"), upload your acceptance letter, proof of tuition payment, funds, insurance (if not exempt) and accommodation, and pay the study application fee of EUR 50. You attend in person for biometrics and later to collect the eResidence card. The permit is for a full-time course that results in a higher-education qualification at MQF Level 5 or higher at a licensed institution; a preparatory programme that results in that qualification can be included. Your passport must have at least 6 months’ validity when you submit.',
        'Study D visa-তে Malta-এ পৌঁছানোর পর আপনি Identità-র Expatriates Portal-এ অনলাইনে আবেদন করেন (Form CEA N.01, "Study – New"), acceptance letter, tuition payment-এর proof, funds, insurance (exempt না হলে) আর accommodation upload করেন, এবং study application fee EUR 50 দেন। Biometrics-এর জন্য এবং পরে eResidence card নিতে সশরীরে যেতে হয়। Permitটি licensed institution-এ MQF Level 5 বা তার বেশি higher-education qualification-এর full-time course-এর জন্য; সেই qualification-এর দিকে যাওয়া preparatory programme-ও ধরা হতে পারে। জমার সময় passport-এর অন্তত 6 মাস মেয়াদ থাকতে হবে।',
      ),
      b(
        'Identità’s FAQ says processing typically takes a few weeks. A first permit is normally for one year, or the course length if shorter, renewed annually (Form CEA N.02) before expiry; courses under Union/multilateral mobility programmes can get two years. If you applied while your visa was still valid, you may legally remain while waiting. Courses over 3 months also require a health screening after arrival (Infectious Disease Prevention & Control Unit).',
        'Identità-র FAQ বলে processing সাধারণত কয়েক সপ্তাহ লাগে। প্রথম permit সাধারণত এক বছরের, বা course ছোট হলে তার দৈর্ঘ্যের, মেয়াদ শেষের আগে বার্ষিক renew (Form CEA N.02); Union/multilateral mobility programme-এর course দুই বছর পেতে পারে। Visa valid থাকতে আবেদন করলে অপেক্ষার সময় আইনগতভাবে থাকা যায়। 3 মাসের বেশি course-এ পৌঁছানোর পর health screening-ও লাগে (Infectious Disease Prevention & Control Unit)।',
      ),
      b(
        'What you do now: arrive with the acceptance letter, tuition receipt, 3 months of bank statements, accommodation proof (registered lease + Housing Authority approval + attestation, or university/school accommodation declaration) and insurance/exemption proof ready — do not wait until the D visa is about to expire to start collecting them.',
        'আপনি এখন কী করবেন: acceptance letter, tuition receipt, 3 মাসের bank statement, accommodation proof (registered lease + Housing Authority approval + attestation, বা university/school accommodation declaration) আর insurance/exemption proof তৈরি রেখে পৌঁছান — D visa শেষ হওয়ার মুখে এগুলো জোগাড় শুরু করবেন না।',
      ),
    ],
    [MT_IDENTITA_STUDY_PERMIT, MT_IDENTITA_STUDY_FAQ],
    { allDegrees: true },
  );

const funds = (id: string) =>
  qa(
    id,
    b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'),
    [
      b(
        'Safe planning amount, in one place: hold at least about EUR 8,948 for 12 months (about EUR 746/month) until Identità/your institution confirms the exact permit figure in writing — the permit formula below could require more, so do not plan below this. Two different official formulas — keep them separate. (1) For the D visa in Dhaka, Identità’s requirements state funds equivalent to 75% of Malta’s national minimum wage for every month of study. Malta’s 2026 minimum wage (age 18+) is EUR 229.44/week (DIER), so the calculation is EUR 229.44 × 52 ÷ 12 × 75% ≈ EUR 746/month, about EUR 8,948 for 12 months. That euro result is our calculation (estimate), not a figure Identità prints; it will rise if the 2027 wage rises. Show 3 months of bank statements; a sponsor adds their statements, a signed declaration and ID copy.',
        'নিরাপদ পরিকল্পনা-অঙ্ক, এক জায়গায়: Identità/institution সঠিক permit অঙ্ক লিখিতভাবে নিশ্চিত না করা পর্যন্ত 12 মাসের জন্য অন্তত প্রায় EUR 8,948 (মাসে প্রায় EUR 746) রাখুন — নিচের permit সূত্রে এর বেশি লাগতে পারে, তাই এর নিচে পরিকল্পনা করবেন না। দুটি আলাদা অফিসিয়াল সূত্র — আলাদা রাখুন। (১) ঢাকায় D visa-র জন্য Identità-র শর্ত: পড়ার প্রতি মাসের জন্য Malta-র জাতীয় minimum wage-এর 75%-এর সমান funds। Malta-র 2026 minimum wage (18+) সপ্তাহে EUR 229.44 (DIER), তাই হিসাব EUR 229.44 × 52 ÷ 12 × 75% ≈ মাসে EUR 746, 12 মাসে প্রায় EUR 8,948। এই euro ফল আমাদের হিসাব (estimate), Identità-র ছাপানো অঙ্ক নয়; 2027-এর wage বাড়লে বাড়বে। 3 মাসের bank statement দেখান; sponsor হলে তাঁর statement, সই করা declaration আর ID copy যোগ হয়।',
      ),
      b(
        '(2) For the residence permit in Malta, Identità’s own materials are not fully consistent: the study FAQ describes at least 60% of the annual national minimum wage or poverty line (whichever is higher), pro-rated, while Form N.01/N.03 describes 60% of the national equivalised income threshold (NSO, by household size). Those can give different euro amounts, and no single official euro figure was printed on the pages read on 14 December 2026 — so do not let an agent sell you one "official" number.',
        '(২) Malta-তে residence permit-এর জন্য Identità-র নিজের লেখা পুরোপুরি এক নয়: study FAQ বলে বার্ষিক জাতীয় minimum wage বা poverty line-এর (যেটা বেশি) অন্তত 60%, pro-rated, অথচ Form N.01/N.03 বলে জাতীয় equivalised income threshold-এর (NSO, household size অনুযায়ী) 60%। এতে আলাদা euro অঙ্ক আসতে পারে, এবং 14 December 2026-এ পড়া page-এ একক অফিসিয়াল euro অঙ্ক ছাপা ছিল না — তাই agent-এর বেচা একটি "official" সংখ্যা কিনবেন না।',
      ),
      b(
        'What you do now, in this order: (1) before paying tuition, email your institution’s international office and ask exactly: "For a Bangladeshi student starting in October 2027, what exact euro amount must I show for the D visa and for the study residence permit, for how many months, in whose bank account, and how old may the statements be?"; (2) if the answer is unclear, ask Identità the same question and keep the written reply; (3) until then, plan (estimate) to hold at least the D-visa calculation above, about EUR 8,948 for 12 months, in an account you can access from Malta (international card + local ATM receipts if the account is abroad). Real living costs are higher — see Costs.',
        'আপনি এখন কী করবেন, এই ক্রমে: (১) tuition দেওয়ার আগে institution-এর international office-কে হুবহু জিজ্ঞাসা করুন: "October 2027-এ শুরু করা Bangladeshi student হিসেবে D visa আর study residence permit-এর জন্য ঠিক কত euro দেখাতে হবে, কত মাসের জন্য, কার bank account-এ, আর statement কত পুরনো হতে পারে?"; (২) উত্তর অস্পষ্ট হলে একই প্রশ্ন Identità-কে করুন এবং লিখিত উত্তর রেখে দিন; (৩) ততদিন পরিকল্পনা রাখুন (estimate) অন্তত উপরের D-visa হিসাব, 12 মাসে প্রায় EUR 8,948, Malta থেকে access করা যায় এমন account-এ (বিদেশি account হলে international card + local ATM receipt)। আসল থাকা-খাওয়া এর বেশি — খরচ অংশ দেখুন।',
      ),
    ],
    [MT_IDENTITA_EXTENSION_REQ, MT_DIER_MIN_WAGE, MT_IDENTITA_STUDY_FAQ, MT_IDENTITA_FORM_N03],
    {
      allDegrees: true,
      status: 'partly-verified',
      discrepancy: b(
        'D-visa funds: 75% of the national minimum wage per month (Identità requirements). Residence-permit funds: 60% of annual minimum wage/poverty line (study FAQ) versus 60% of the national equivalised income threshold (Form N.01/N.03). No single official euro figure printed; EUR 746/month is a labelled calculation from the 2026 wage.',
        'D-visa funds: প্রতি মাসে জাতীয় minimum wage-এর 75% (Identità-র শর্ত)। Residence-permit funds: বার্ষিক minimum wage/poverty line-এর 60% (study FAQ) বনাম জাতীয় equivalised income threshold-এর 60% (Form N.01/N.03)। একক অফিসিয়াল euro অঙ্ক ছাপা নেই; মাসে EUR 746 হলো 2026 wage থেকে চিহ্নিত হিসাব।',
      ),
    },
  );

const insurance = (id: string) =>
  qa(
    id,
    b('Is health insurance compulsory?', 'Health insurance কি বাধ্যতামূলক?'),
    [
      b(
        'Yes, in two layers. For the D visa you need travel medical insurance with at least EUR 30,000 coverage. For the residence permit you need private health insurance of at least EUR 100,000 for medical treatment and hospitalisation in Malta for the whole stay — unless you study at the University of Malta, MCAST or ITS, whose students are exempt because they can access public healthcare. The exemption ends at the post-study permit. Coverage is not the price: no official premium was verified, so get quotes in writing and check the policy really covers EUR 100,000 in Malta for the full period.',
        'হ্যাঁ, দুই স্তরে। D visa-র জন্য অন্তত EUR 30,000 coverage-এর travel medical insurance লাগে। Residence permit-এর জন্য পুরো থাকার সময় Malta-তে medical treatment ও hospitalisation-এর অন্তত EUR 100,000 private health insurance লাগে — যদি না আপনি University of Malta, MCAST বা ITS-এ পড়েন, যাদের student-রা public healthcare পাওয়ায় exempt। Post-study permit-এ এই exemption শেষ হয়। Coverage আর দাম এক নয়: কোনো অফিসিয়াল premium যাচাই হয়নি, তাই লিখিত quote নিন এবং policy সত্যিই পুরো সময় Malta-তে EUR 100,000 cover করে কিনা দেখুন।',
      ),
    ],
    [MT_IDENTITA_STUDY_FAQ, MT_IDENTITA_STUDY_PERMIT, MT_IDENTITA_EXTENSION_REQ],
    { allDegrees: true },
  );

const work = (id: string) =>
  qa(
    id,
    b('Can you work while studying in Malta, and how many hours?', 'Malta-এ পড়ার পাশাপাশি কাজ করা যায় কি, আর কত ঘণ্টা?'),
    [
      b(
        'Safe path first: plan for no work income in your first 90 days in Malta, whatever any agent promises. After that, up to 20 hours/week in total across all employers, with a Jobsplus Employment Licence that your employer obtains for that specific job. Never start before the licence is issued. You must keep studying full-time (at least 15 hours/week) and keep attendance up (around 75% in Identità’s FAQ); work that damages attendance or progress risks the permit. Part-time work is support money, not a funding plan for tuition.',
        'নিরাপদ পথ আগে: agent যাই প্রতিশ্রুতি দিক, Malta-তে প্রথম 90 দিন কাজের আয় ছাড়া পরিকল্পনা করুন। তারপর সব employer মিলিয়ে সপ্তাহে 20 ঘণ্টা পর্যন্ত, Jobsplus Employment Licence সহ, যা আপনার employer সেই নির্দিষ্ট চাকরির জন্য নেয়। Licence ইস্যু হওয়ার আগে কখনো কাজ শুরু করবেন না। Full-time পড়া (সপ্তাহে অন্তত 15 ঘণ্টা) আর উপস্থিতি (Identità-র FAQ-তে প্রায় 75%) বজায় রাখতে হবে; উপস্থিতি বা progress নষ্ট করা কাজ permit ঝুঁকিতে ফেলে। Part-time কাজ সহায়ক টাকা, tuition-এর funding পরিকল্পনা নয়।',
      ),
      b(
        'When you may start is stated two ways, so follow the safe path. Identità’s Central Visa Unit employment page says degree-level (MQF Level 5+) students may work up to 20 hours/week starting from their first year, applying for the licence once the residence permit is issued; the study FAQ instead says after the first 90 days. Students on courses over 90 days below MQF Level 5 (for example a long English course, on a D visa) may work up to 20 hours/week only after their first three months. Safe plan: budget for no work income in your first 90 days, and start only when both the licence is in hand and your institution confirms in writing that you may start.',
        'কখন শুরু করা যায় তা দুইভাবে বলা আছে, তাই নিরাপদ পথ মানুন। Identità-র Central Visa Unit employment page বলে degree-level (MQF Level 5+) student-রা প্রথম বছর থেকেই সপ্তাহে 20 ঘণ্টা পর্যন্ত কাজ করতে পারে, residence permit ইস্যু হলে licence-এর আবেদন করে; study FAQ বরং বলে প্রথম 90 দিন পর। MQF Level 5-এর নিচের 90 দিনের বেশি course-এর student-রা (যেমন লম্বা English course, D visa-তে) শুধু প্রথম তিন মাস পর সপ্তাহে 20 ঘণ্টা পর্যন্ত কাজ করতে পারে। নিরাপদ পরিকল্পনা: প্রথম 90 দিন কাজের আয় ছাড়া বাজেট করুন, এবং licence হাতে পেলে ও institution লিখিতভাবে শুরু করা যায় বললেই শুরু করুন।',
      ),
      b(
        'Self-employment is also described inconsistently (the study FAQ says not available on a study permit; an Identità rights leaflet says access to employment may include self-employment with a Jobsplus licence). Safe path: do not freelance or run a business on a study permit unless Jobsplus/Identità confirms your exact case in writing first.',
        'Self-employment-ও অসঙ্গতভাবে বর্ণিত (study FAQ বলে study permit-এ পাওয়া যায় না; Identità-র একটি rights leaflet বলে Jobsplus licence সহ employment-এ self-employment-ও থাকতে পারে)। নিরাপদ পথ: Jobsplus/Identità আপনার নির্দিষ্ট ক্ষেত্র লিখিতভাবে নিশ্চিত না করলে study permit-এ freelancing বা ব্যবসা করবেন না।',
      ),
    ],
    [MT_IDENTITA_CVU_EMPLOYMENT, MT_IDENTITA_STUDY_FAQ, MT_JOBSPLUS_TCN, MT_ELTCOUNCIL_TCN_WORK],
    {
      allDegrees: true,
      status: 'partly-verified',
      discrepancy: b(
        'Degree students: Central Visa Unit page says work from the first year once the residence permit is issued; study FAQ says after the first 90 days. Below MQF Level 5 (course over 90 days): after the first three months. An older Form N.03 note still prints 15 hours/week; the current employment page and FAQ state 20.',
        'Degree student: Central Visa Unit page বলে residence permit ইস্যু হলেই প্রথম বছর থেকে কাজ; study FAQ বলে প্রথম 90 দিন পর। MQF Level 5-এর নিচে (90 দিনের বেশি course): প্রথম তিন মাস পর। পুরনো Form N.03 note-এ এখনো সপ্তাহে 15 ঘণ্টা ছাপা; বর্তমান employment page ও FAQ বলে 20।',
      ),
    },
  );

const after = (id: string) =>
  qa(
    id,
    b('Can you stay in Malta to work after graduating?', 'পড়া শেষে Malta-এ কাজের জন্য থাকা যায়?'),
    [
      b(
        'Yes, with a one-time 9-month bridge. Graduates who completed an MQF Level 5+ course while holding a valid study permit may apply once, before that permit expires, for a post-study residence permit (Form CEA N.03) to look for a job or start a business related to their field. It cannot be renewed or extended and is not itself a work permit: once you have a job offer, the employer must separately secure a Single Permit (Identità lists a first Single Permit fee of EUR 600 — confirm who pays) or an Employment Licence, which can be done without leaving Malta.',
        'হ্যাঁ, একবারের 9-মাসের সেতুসহ। Valid study permit থাকা অবস্থায় MQF Level 5+ course শেষ করা গ্র্যাজুয়েটরা সেই permit শেষ হওয়ার আগে একবার post-study residence permit-এর (Form CEA N.03) আবেদন করতে পারে, নিজের field-সম্পর্কিত চাকরি খুঁজতে বা ব্যবসা শুরু করতে। এটি renew বা extend করা যায় না এবং নিজেই work permit নয়: চাকরির offer পেলে employer-কে আলাদাভাবে Single Permit (Identità প্রথম Single Permit fee EUR 600 তালিকাভুক্ত করে — কে দেবে নিশ্চিত করুন) বা Employment Licence নিতে হবে, যা Malta না ছেড়েই করা যায়।',
      ),
      b(
        'Budget EUR 50 for the fee: it is stated two ways — Form N.03 prints EUR 27.50, Identità’s study page lists EUR 50 for study applications — so plan on the higher amount and confirm in the portal before paying. You must show funds for the 9 months (at least 60% of the national equivalised income threshold for your household size, per Form N.03; no exact euro figure is published, so ask Identità exactly: "What exact euro amount must a single applicant show for the 9-month post-study permit?"), health insurance (the UM/MCAST/ITS exemption no longer applies) and accommodation.',
        'Fee-র জন্য EUR 50 বাজেট রাখুন: এটি দুইভাবে বলা — Form N.03-তে EUR 27.50 ছাপা, Identità-র study page-এ study application EUR 50 — তাই বেশি অঙ্ক ধরে পরিকল্পনা করুন এবং দেওয়ার আগে portal-এ নিশ্চিত করুন। 9 মাসের funds দেখাতে হবে (Form N.03 অনুযায়ী household size-এর জন্য জাতীয় equivalised income threshold-এর অন্তত 60%; সঠিক euro অঙ্ক প্রকাশিত নয়, তাই Identità-কে হুবহু জিজ্ঞাসা করুন: "একজন আবেদনকারীকে 9-মাসের post-study permit-এর জন্য ঠিক কত euro দেখাতে হবে?"), health insurance (UM/MCAST/ITS exemption আর প্রযোজ্য নয়) আর accommodation।',
      ),
    ],
    [MT_IDENTITA_STUDY_FAQ, MT_IDENTITA_FORM_N03, MT_IDENTITA_STUDY_PERMIT, MT_IDENTITA_WORKING_RESIDING],
    { status: 'partly-verified' },
  );

const scholarships = (id: string) =>
  qa(
    id,
    b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'),
    [
      b(
        'Plan to pay your own fees. The University of Malta’s own Scholarships page states plainly: "Currently there are no scholarships available at the UM." A discrepancy to know: some specific UM research calls (for example a 2026 MSc-by-Research call) mention that non-EU/EEA applicants accepted for Master-by-Research/PhD may apply for a tuition fee waiver of 40%–100%, decided after scrutiny/interview — that is a project/call-specific waiver, not a general scholarship, and the general page above still says none are currently available. Safe path: after an unconditional research offer, ask UM in writing exactly: "Is a 40%–100% fee waiver open for my programme and start date, what is the deadline, and what must I submit?" Do not budget on it before a written award.',
        'নিজের fee নিজে দেওয়ার পরিকল্পনা করুন। University of Malta-র নিজের Scholarships page সরাসরি বলে: "Currently there are no scholarships available at the UM।" একটি দ্বিমত জানুন: কিছু নির্দিষ্ট UM research call-এ (যেমন 2026-এর একটি MSc-by-Research call) বলা আছে Master-by-Research/PhD-তে গৃহীত non-EU/EEA আবেদনকারীরা 40%–100% tuition fee waiver-এর আবেদন করতে পারে, যাচাই/interview-এর পর সিদ্ধান্ত — এটি project/call-নির্দিষ্ট waiver, সাধারণ scholarship নয়, এবং উপরের সাধারণ page এখনো বলে বর্তমানে কোনোটি নেই। নিরাপদ পথ: unconditional research offer-এর পর UM-কে লিখিতভাবে হুবহু জিজ্ঞাসা করুন: "আমার programme ও শুরুর তারিখের জন্য 40%–100% fee waiver খোলা আছে কি, deadline কবে, আর কী জমা দিতে হবে?" লিখিত award-এর আগে এর ওপর বাজেট করবেন না।',
      ),
      b(
        'Malta government schemes are not a route for a new student from Bangladesh: the Endeavour II postgraduate scheme (5th Call 2026, applications 27 April–5 June 2026, now closed) requires a permanent residence permit for foreign nationals. Commonwealth Scholarships are for study in the UK, not Malta — Bangladesh is eligible for the UK Shared scheme, but that does not fund a Malta degree. What does exist: MCAST exempts Bachelor’s students from the final-year fee on 3- or 4-year degrees (see Costs; repeat a year and you lose it), and Malta’s Get Qualified scheme can rebate 70% of tuition as a tax credit after you graduate and pay tax in Malta — neither is upfront money.',
        'Malta সরকারি scheme Bangladesh থেকে আসা নতুন student-এর পথ নয়: Endeavour II postgraduate scheme-এ (5th Call 2026, আবেদন 27 April–5 June 2026, এখন বন্ধ) বিদেশিদের জন্য permanent residence permit বাধ্যতামূলক। Commonwealth Scholarship UK-তে পড়ার জন্য, Malta-র জন্য নয় — Bangladesh UK Shared scheme-এর যোগ্য, কিন্তু তাতে Malta degree-র টাকা হয় না। যা আছে: MCAST 3- বা 4-বছরের Bachelor’s-এ শেষ বছরের fee মাফ করে (খরচ দেখুন; বছর repeat করলে হারাবেন), এবং Malta-র Get Qualified scheme গ্র্যাজুয়েশনের পর Malta-তে tax দিলে tuition-এর 70% tax credit হিসেবে ফেরত দিতে পারে — কোনোটাই আগাম টাকা নয়।',
      ),
    ],
    [MT_UM_SCHOLARSHIPS, MT_UM_DOCTORAL_SCHOLARSHIPS, MT_ENDEAVOUR_II, MT_CSC_SHARED, MT_MCAST_FEES_NON_EU],
    { status: 'partly-verified', kind: 'guidance' },
  );

const family = (id: string) =>
  qa(
    id,
    b('Can your spouse or children join you in Malta?', 'আপনার spouse বা সন্তান কি Malta-এ আপনার সঙ্গে যোগ দিতে পারে?'),
    [
      b(
        'Not at the start, and not on a student income alone. Under Identità’s Family Members Policy, a sponsor may apply only after at least 12 calendar months from the first residence permit, with stable, declared resources of at least the median wage (latest published EUR 18,940/year) plus 20% for each family member — for one spouse that is EUR 18,940 × 1.2 = EUR 22,728/year (our calculation) — shown over the previous six months, plus EUR 100,000 health insurance per dependent and suitable accommodation. A part-time student job (max 20 hours/week) will not normally reach that. Do not plan for your family to travel with you initially, and do not pay anyone who promises a spouse visa with a student visa.',
        'শুরুতে নয়, এবং শুধু student আয়ে নয়। Identità-র Family Members Policy অনুযায়ী sponsor প্রথম residence permit-এর অন্তত 12 calendar মাস পর আবেদন করতে পারে, স্থিতিশীল, ঘোষিত আয় অন্তত median wage (সর্বশেষ প্রকাশিত বছরে EUR 18,940) সঙ্গে প্রতি family member-এর জন্য 20% — একজন spouse-এর জন্য EUR 18,940 × 1.2 = বছরে EUR 22,728 (আমাদের হিসাব) — আগের ছয় মাসে দেখাতে হয়, সঙ্গে প্রতি dependent-এর EUR 100,000 health insurance আর উপযুক্ত accommodation। Part-time student চাকরি (সর্বোচ্চ সপ্তাহে 20 ঘণ্টা) সাধারণত সেখানে পৌঁছাবে না। পরিবার প্রথমে আপনার সঙ্গে যাবে এমন পরিকল্পনা করবেন না, এবং student visa-র সঙ্গে spouse visa-র প্রতিশ্রুতি দেওয়া কাউকে টাকা দেবেন না।',
      ),
      b(
        'What you do now: if family joining matters to your decision, email Identità before paying tuition and ask exactly: "As a Bangladeshi study-permit holder, from what date could I sponsor my spouse, what exact annual income must I show, and does student part-time income count?" Keep the written reply.',
        'আপনি এখন কী করবেন: পরিবার যোগ দেওয়া আপনার সিদ্ধান্তে গুরুত্বপূর্ণ হলে tuition দেওয়ার আগে Identità-কে হুবহু জিজ্ঞাসা করুন: "Bangladeshi study-permit holder হিসেবে কোন তারিখ থেকে আমি spouse-কে sponsor করতে পারব, ঠিক কত বার্ষিক আয় দেখাতে হবে, আর student part-time আয় কি ধরা হয়?" লিখিত উত্তর রেখে দিন।',
      ),
    ],
    [MT_IDENTITA_FAMILY_POLICY],
    { allDegrees: true, status: 'partly-verified' },
  );

// ------------------------------------------------------------------ documents

const AUTHORITY = b('Identità (identita.gov.mt), via the Expatriates Portal.', 'Identità (identita.gov.mt), Expatriates Portal-এর মাধ্যমে।');

export const MT_DOCUMENTS: GuideDocument[] = [
  {
    id: 'passport',
    name: b('Valid passport (6–8+ months beyond intended stay)', 'বৈধ passport (থাকার ইচ্ছিত সময়ের চেয়ে 6–8+ মাস বেশি)'),
    why: b('Identità’s own FAQ requires a full copy of a valid passport for identity and travel-history purposes, and states a permit cannot be granted beyond the passport’s expiry.', 'Identità-র নিজের FAQ পরিচয় আর ভ্রমণের ইতিহাসের জন্য একটি valid passport-এর একটি সম্পূর্ণ copy চায়, আর বলে passport-এর মেয়াদের বেশি একটি permit দেওয়া যায় না।'),
    who: AUTHORITY,
    when: b('With the study residence permit application, after arrival.', 'Study residence permit application-এর সঙ্গে, পৌঁছানোর পর।'),
    where: b('Submitted online via the Expatriates Portal; originals shown at the biometrics appointment.', 'Expatriates Portal-এর মাধ্যমে অনলাইনে জমা; biometrics appointment-এ original দেখাতে হয়।'),
    prepare: b('Renew an expiring passport before applying — your permit cannot extend beyond its expiry.', 'মেয়াদ শেষ হওয়ার কাছাকাছি passport আবেদনের আগে renew করুন — আপনার permit এর মেয়াদের বেশি হতে পারবে না।'),
    groups: ['general', 'visa'],
    sources: [MT_IDENTITA_STUDY_FAQ],
  },
  {
    id: 'type-d-visa',
    name: b('National Long-Stay (Type D) visa (if your nationality needs one)', 'National Long-Stay (Type D) visa (আপনার nationality-র লাগলে)'),
    why: b('Identità’s own FAQ requires visa-required nationalities to obtain a Type D visa for study purposes before travelling; the study residence permit cannot be obtained from abroad.', 'Identità-র নিজের FAQ visa লাগা nationality-দের যাওয়ার আগে পড়াশোনার জন্য একটি Type D visa নিতে বলে; study residence permit বিদেশ থেকে পাওয়া যায় না।'),
    who: b('Identità Central Visa Unit (Malta), lodged via VFS Global Dhaka.', 'Identità Central Visa Unit (Malta), VFS Global Dhaka-র মাধ্যমে জমা।'),
    when: b('Before travelling to Malta.', 'Malta-এ যাওয়ার আগে।'),
    where: b('VFS Global Malta centre, Borak Mehnur 51/B, 8th Floor, Kemal Ataturk Avenue, Banani, Dhaka-1213 (Sun–Thu 09:00–14:00); decided by Identità Central Visa Unit in Malta.', 'VFS Global Malta centre, Borak Mehnur 51/B, 8th Floor, Kemal Ataturk Avenue, Banani, Dhaka-1213 (রবিবার–বৃহস্পতিবার 09:00–14:00); সিদ্ধান্ত Malta-তে Identità Central Visa Unit-এর।'),
    prepare: b('Make sure the visa’s stated purpose is education and matches your course — entering on the wrong visa type can cause a permit refusal.', 'Visa-র উল্লেখিত উদ্দেশ্য education আর আপনার course-এর সাথে মিলছে তা নিশ্চিত করুন — ভুল visa type-এ ঢুকলে permit প্রত্যাখ্যাত হতে পারে।'),
    groups: ['general', 'visa'],
    sources: [MT_IDENTITA_STUDY_FAQ],
  },
  {
    id: 'acceptance-letter',
    name: b('Official acceptance/enrolment letter', 'Official acceptance/enrolment letter (ভর্তির চিঠি)'),
    why: b('Identità’s own FAQ requires a letterhead acceptance letter stating the course title, MQF level, exact start/end dates, full-time status (15+ hours/week) and, if applicable, confirmation of language proficiency.', 'Identità-র নিজের FAQ একটি letterhead acceptance letter চায় যাতে course title, MQF level, সঠিক শুরু/শেষের তারিখ, full-time status (সপ্তাহে 15+ ঘণ্টা), আর প্রয়োজনে language proficiency-র নিশ্চিতকরণ থাকে।'),
    who: b('The Maltese institution you were admitted to (e.g. UM or MCAST).', 'যে Maltese institution-এ ভর্তি হয়েছেন (যেমন UM বা MCAST)।'),
    when: b('Issued after admission, needed for both the visa and the residence-permit application.', 'ভর্তির পর ইস্যু হয়, visa আর residence-permit application দুটোর জন্য লাগে।'),
    where: b('Submitted with both the visa application and the Expatriates Portal application.', 'Visa application আর Expatriates Portal application দুটোর সাথেই জমা দিতে হয়।'),
    prepare: b('If you needed a visa to enter, the course named here must match the purpose on your visa.', 'ঢুকতে visa লাগলে, এখানে উল্লেখিত course আপনার visa-র উদ্দেশ্যের সাথে মিলতে হবে।'),
    groups: ['general', 'program', 'visa'],
    sources: [MT_IDENTITA_STUDY_FAQ],
  },
  {
    id: 'proof-of-tuition-payment',
    name: b('Proof of tuition payment', 'Tuition payment-এর proof'),
    why: b('Identità’s own FAQ requires a receipt or bank-transfer confirmation showing the school received at least the first semester’s/year’s tuition, to confirm you are fully enrolled.', 'Identità-র নিজের FAQ একটি receipt বা bank-transfer confirmation চায় যা দেখায় school অন্তত প্রথম সেমিস্টার/বছরের tuition পেয়েছে, আপনি সম্পূর্ণভাবে ভর্তি তা নিশ্চিত করতে।'),
    who: b('Your institution’s finance office.', 'আপনার institution-এর finance office।'),
    when: b('With the residence-permit application, and again at each renewal.', 'Residence-permit application-এর সঙ্গে, আর প্রতি renewal-এও আবার।'),
    where: b('Uploaded to the Expatriates Portal.', 'Expatriates Portal-এ upload করতে হয়।'),
    prepare: b('Keep the receipt for proof-of-tuition-payment at each annual renewal, not only the first time.', 'শুধু প্রথমবার না, প্রতি বার্ষিক renewal-এও proof-of-tuition-payment-এর জন্য receipt রাখুন।'),
    groups: ['general', 'visa'],
    sources: [MT_IDENTITA_STUDY_FAQ],
  },
  {
    id: 'proof-of-funds',
    name: b('Proof of sufficient funds', 'পর্যাপ্ত funds-এর proof'),
    why: b('Identità’s own FAQ sets the minimum at 60% of Malta’s annual national minimum wage or poverty line (whichever is higher), pro-rated to your household size and study duration, shown via 3 months of bank statements.', 'Identità-র নিজের FAQ ন্যূনতম পরিমাণ ঠিক করে Malta-র বার্ষিক জাতীয় minimum wage বা poverty line-এর (যেটা বেশি) 60%-তে, আপনার household size আর পড়াশোনার সময়কাল অনুযায়ী pro-rated, 3 মাসের bank statement দিয়ে দেখাতে হয়।'),
    who: AUTHORITY,
    when: b('With the residence-permit application, and updated at each renewal.', 'Residence-permit application-এর সঙ্গে, আর প্রতি renewal-এ update করতে হয়।'),
    where: b('Uploaded to the Expatriates Portal.', 'Expatriates Portal-এ upload করতে হয়।'),
    prepare: b('The exact current euro figure is not published on a simple table — confirm it with Identità or your institution; if funds are held abroad, show local access (an international card plus Malta ATM-withdrawal receipts).', 'সঠিক বর্তমান euro সংখ্যা একটি সাধারণ table-এ প্রকাশিত না — Identità বা আপনার institution-এর সাথে এটা নিশ্চিত করুন; funds বিদেশে থাকলে, local access দেখান (একটি international card সঙ্গে Malta-র ATM-withdrawal receipt)।'),
    groups: ['general', 'visa', 'bangladesh'],
    sources: [MT_IDENTITA_STUDY_FAQ],
  },
  {
    id: 'health-insurance',
    name: b('Private health insurance (min. EUR 100,000) — UM/MCAST/ITS students exempt', 'Private health insurance (ন্যূনতম EUR 100,000) — UM/MCAST/ITS student-রা exempt'),
    why: b('Identità’s own FAQ requires health insurance covering at least EUR 100,000 for medical treatment and hospitalisation, valid for the whole stay — except for students at UM, MCAST or ITS, who access public healthcare without charge instead.', 'Identità-র নিজের FAQ medical treatment আর hospitalisation-এর জন্য অন্তত EUR 100,000 কভার করা health insurance চায়, পুরো থাকার জন্য valid — UM, MCAST, বা ITS-এর student ছাড়া, যারা বিনামূল্যে public healthcare access করে।'),
    who: b('An insurer meeting Identità’s own stated conditions (not needed if exempt).', 'Identità-র নিজের শর্ত পূরণ করা একটি insurer (exempt হলে লাগে না)।'),
    when: b('With the residence-permit application; renew to cover your whole stay.', 'Residence-permit application-এর সঙ্গে; পুরো থাকার সময় কভার করতে renew করুন।'),
    where: b('Uploaded to the Expatriates Portal.', 'Expatriates Portal-এ upload করতে হয়।'),
    prepare: b('If you are exempt as a UM/MCAST/ITS student, cite the exemption and provide proof of enrolment instead of a policy — but note the exemption ends once you move to the post-study permit.', 'UM/MCAST/ITS student হিসেবে exempt হলে, একটি policy-র বদলে exemption উল্লেখ করুন আর ভর্তির proof দিন — কিন্তু মনে রাখুন post-study permit-এ গেলে এই exemption শেষ হয়ে যায়।'),
    groups: ['general', 'visa', 'arrival'],
    sources: [MT_IDENTITA_STUDY_FAQ],
  },
  {
    id: 'health-screening',
    name: b('Health screening clearance (courses over 3 months)', 'Health screening clearance (3 মাসের বেশি course)'),
    why: b('Identità’s own FAQ requires students on courses longer than 3 months to complete a health screening (e.g. chest X-ray, blood tests for infectious disease) through the Infectious Disease Prevention & Control Unit (IDCU) after arrival.', 'Identità-র নিজের FAQ 3 মাসের বেশি course-এর student-দের পৌঁছানোর পর Infectious Disease Prevention & Control Unit (IDCU)-এর মাধ্যমে একটি health screening (যেমন chest X-ray, সংক্রামক রোগের জন্য blood test) সম্পন্ন করতে বলে।'),
    who: b('The Infectious Disease Prevention & Control Unit (IDCU).', 'Infectious Disease Prevention & Control Unit (IDCU) নামের সংস্থা।'),
    when: b('After arrival in Malta, before your first permit is approved.', 'Malta-এ পৌঁছানোর পর, আপনার প্রথম permit অনুমোদনের আগে।'),
    where: b('As instructed by IDCU or your institution shortly after arrival.', 'পৌঁছানোর পরপরই IDCU বা আপনার institution-এর নির্দেশ অনুযায়ী।'),
    prepare: b('Courses under 3 months are exempt from this requirement.', '3 মাসের কম course এই শর্ত থেকে exempt।'),
    groups: ['visa', 'arrival'],
    sources: [MT_IDENTITA_STUDY_FAQ],
  },
  {
    id: 'accommodation-proof',
    name: b('Proof of accommodation (lease + Housing Authority approval, or university housing declaration)', 'Accommodation-এর proof (lease + Housing Authority approval, বা university housing declaration)'),
    why: b('Identità’s own FAQ requires either a registered residential lease (with a Housing Authority approval and a notarised Lease Agreement Attestation Form) or, for university/school-provided accommodation, a Declaration of Accommodation Form instead.', 'Identità-র নিজের FAQ একটি registered residential lease (Housing Authority approval আর একটি notarised Lease Agreement Attestation Form সহ) বা, university/school-দেওয়া accommodation-এর জন্য, এর বদলে একটি Declaration of Accommodation Form চায়।'),
    who: b('Your landlord (and, for private leases, a lawyer/notary/legal procurator for the attestation).', 'আপনার landlord (আর, private lease-এর জন্য, attestation-এর জন্য একজন lawyer/notary/legal procurator)।'),
    when: b('With the residence-permit application; a new attestation is needed each time you sign a new lease or change address.', 'Residence-permit application-এর সঙ্গে; নতুন lease সাইন করলে বা ঠিকানা বদলালে প্রতিবার একটি নতুন attestation লাগে।'),
    where: b('Uploaded to the Expatriates Portal.', 'Expatriates Portal-এ upload করতে হয়।'),
    prepare: b('Living in university/school accommodation skips the lease paperwork entirely — just the Declaration of Accommodation Form.', 'University/school accommodation-এ থাকলে lease-এর কাগজপত্র সম্পূর্ণভাবে বাদ যায় — শুধু Declaration of Accommodation Form।'),
    groups: ['visa', 'arrival'],
    sources: [MT_IDENTITA_STUDY_FAQ],
  },
  {
    id: 'post-study-permit-application',
    name: b('Post-study (9-month job-search) residence permit application', 'Post-study (9-মাসের job-search) residence permit application'),
    why: b('Identità’s own FAQ describes Form CEA N.03, which lets a graduate of an MQF Level 5+ course stay up to 9 months, once only, to search for a job or start a business, provided it is filed while the student permit is still valid.', 'Identità-র নিজের FAQ Form CEA N.03 বর্ণনা করে, যা MQF Level 5+ course-এর একজন গ্র্যাজুয়েটকে চাকরি খোঁজা বা ব্যবসা শুরু করার জন্য একবারই, 9 মাস পর্যন্ত থাকার অনুমতি দেয়, যদি student permit এখনো valid থাকতে থাকতে এটা জমা দেওয়া হয়।'),
    who: AUTHORITY,
    when: b('After finishing final exams/thesis, before your current student permit expires.', 'শেষ পরীক্ষা/thesis শেষ করার পর, আপনার বর্তমান student permit-এর মেয়াদ শেষ হওয়ার আগে।'),
    where: b('Submitted online via the Expatriates Portal.', 'Expatriates Portal-এর মাধ্যমে অনলাইনে জমা দিতে হয়।'),
    prepare: b('This permit is one-time and non-renewable — plan your job search and apply for a work permit (Single Permit/Employment Licence) well within the 9 months.', 'এই permit একবারের আর non-renewable — 9 মাসের মধ্যেই আপনার চাকরি খোঁজা পরিকল্পনা করুন আর একটি work permit (Single Permit/Employment Licence)-এর জন্য আবেদন করুন।'),
    groups: ['arrival'],
    sources: [MT_IDENTITA_STUDY_FAQ],
  },
];

// ------------------------------------------------------------------ costs (source's own currency, never converted)

const UM_TUITION_EXAMPLE: GuideCost = {
  id: 'um-tuition-example',
  label: b('Tuition example: University of Malta, non-EU/non-EEA fee schedule', 'Tuition উদাহরণ: University of Malta, non-EU/non-EEA fee schedule'),
  value: b('UM’s own non-EU/non-EEA fee schedule sets an annual fee per programme category — arts/business undergraduate EUR 8,500/year, science undergraduate EUR 10,800/year, arts/business postgraduate EUR 10,800/year, science postgraduate EUR 13,400/year, doctoral programmes EUR 11,000/year full-time, Medicine & Surgery/Dental Surgery EUR 26,000/year.', 'UM-এর নিজের non-EU/non-EEA fee schedule প্রতি programme category অনুযায়ী একটি বার্ষিক fee ঠিক করে — arts/business undergraduate বছরে EUR 8,500, science undergraduate বছরে EUR 10,800, arts/business postgraduate বছরে EUR 10,800, science postgraduate বছরে EUR 13,400, doctoral programme বছরে EUR 11,000 full-time, Medicine & Surgery/Dental Surgery বছরে EUR 26,000।'),
  status: 'verified',
  amount: { value: 8500, max: 26000, currency: 'EUR', period: 'year' },
  source: MT_UM_FEES_NON_EU,
};
const MCAST_TUITION: GuideCost = {
  id: 'mcast-tuition',
  label: b('Tuition example: MCAST non-EU payment schedule 2026/2027', 'Tuition উদাহরণ: MCAST non-EU payment schedule 2026/2027'),
  value: b('MCAST’s own 2026/2027 schedule: MQF Level 6 Bachelor’s 3 years total EUR 19,500, payable EUR 13,000 (EUR 6,500 in each of years 1–2, no payment in the final year; first instalment EUR 4,250); 4 years total EUR 26,000, payable EUR 17,350. Level 5: EUR 6,700 (1 year) or EUR 9,000 (2 years); Level 7 Master’s: EUR 7,900 (18 months) or EUR 10,000 (2 years). Confirm the schedule for your intake in writing — programme pages direct international applicants to MG2i (applyinternational@mcast.edu.mt) for fee updates.', 'MCAST-এর নিজের 2026/2027 schedule: MQF Level 6 Bachelor’s 3 বছরে মোট EUR 19,500, দিতে হয় EUR 13,000 (1–2 বছরে EUR 6,500 করে, শেষ বছরে payment নেই; প্রথম কিস্তি EUR 4,250); 4 বছরে মোট EUR 26,000, দিতে হয় EUR 17,350। Level 5: EUR 6,700 (1 বছর) বা EUR 9,000 (2 বছর); Level 7 Master’s: EUR 7,900 (18 মাস) বা EUR 10,000 (2 বছর)। আপনার intake-এর schedule লিখিতভাবে নিশ্চিত করুন — programme page international আবেদনকারীদের fee update-এর জন্য MG2i-তে (applyinternational@mcast.edu.mt) যোগাযোগ করতে বলে।'),
  status: 'verified',
  amount: { value: 6500, max: 6500, currency: 'EUR', period: 'year' },
  source: MT_MCAST_PAYMENT_SCHEDULE,
};
const VISA_PERMIT_FEES: GuideCost = {
  id: 'visa-permit-fees',
  label: b('D visa (Dhaka) + study residence permit fees', 'D visa (ঢাকা) + study residence permit fee'),
  value: b('Student D visa EUR 100 standard / EUR 150 extended (card, when booking) + VFS Dhaka service charge BDT 13,935 standard / BDT 20,900 extended (at the centre), non-refundable; study residence permit EUR 50 in Malta. Known standard total: EUR 150 + BDT 13,935, before tuition, insurance and flights.', 'Student D visa EUR 100 standard / EUR 150 extended (booking-এ card-এ) + VFS Dhaka service charge BDT 13,935 standard / BDT 20,900 extended (centre-এ), ফেরত হয় না; Malta-তে study residence permit EUR 50। জানা standard মোট: EUR 150 + BDT 13,935, tuition, insurance আর বিমান ছাড়া।'),
  status: 'partly-verified',
  amount: { value: 150, max: 200, currency: 'EUR', period: 'one-time' },
  source: MT_VFS_BD,
};
const FUNDS_TO_SHOW: GuideCost = {
  id: 'funds-to-show',
  label: b('Money to show (proof, not a fee)', 'দেখানোর টাকা (প্রমাণ, fee নয়)'),
  value: b('D visa: 75% of the national minimum wage per month of study — about EUR 746/month, about EUR 8,948 for 12 months (our calculation from the 2026 wage EUR 229.44/week, estimate). Residence permit: 60% formula stated two ways by Identità, no single official euro figure printed — confirm the exact amount in writing before paying tuition.', 'D visa: পড়ার প্রতি মাসে জাতীয় minimum wage-এর 75% — প্রায় মাসে EUR 746, 12 মাসে প্রায় EUR 8,948 (2026 wage সপ্তাহে EUR 229.44 থেকে আমাদের হিসাব, estimate)। Residence permit: Identità-র 60% সূত্র দুইভাবে বলা, একক অফিসিয়াল euro অঙ্ক ছাপা নেই — tuition দেওয়ার আগে সঠিক অঙ্ক লিখিতভাবে নিশ্চিত করুন।'),
  status: 'partly-verified',
  source: MT_IDENTITA_EXTENSION_REQ,
};
const LIVING_ESTIMATE: GuideCost = {
  id: 'living-estimate',
  label: b('Living costs in Malta (estimate, not a bill)', 'Malta-তে থাকা-খাওয়া (estimate, bill নয়)'),
  value: b('University of Malta estimates for international students: shared room EUR 550–700/month, single accommodation EUR 800–1,600/month, food EUR 450/month, electricity/water EUR 50, mobile/Wi-Fi EUR 30, laundry EUR 80–100, other EUR 200–300. Shared-flat total about EUR 1,360–1,630/month, EUR 16,320–19,560 over 12 months (our addition of UM’s ranges, estimate). UM itself says these are higher than visa minima and closer to reality.', 'International student-দের জন্য University of Malta-র estimate: shared room মাসে EUR 550–700, single accommodation মাসে EUR 800–1,600, খাবার মাসে EUR 450, বিদ্যুৎ/পানি EUR 50, mobile/Wi-Fi EUR 30, laundry EUR 80–100, অন্য EUR 200–300। Shared-flat মোট প্রায় মাসে EUR 1,360–1,630, 12 মাসে EUR 16,320–19,560 (UM-এর range যোগ করে আমাদের হিসাব, estimate)। UM নিজেই বলে এগুলো visa minimum-এর চেয়ে বেশি এবং বাস্তবের কাছাকাছি।'),
  status: 'partly-verified',
  amount: { value: 1360, max: 1630, currency: 'EUR', period: 'month' },
  source: MT_UM_LIVING_COSTS,
};
const FIRST_YEAR_FOUNDATION: GuideCost = {
  id: 'first-year-foundation',
  label: b('First-year total, UM Foundation Studies year for HSC holders (estimate)', 'প্রথম বছর মোট, HSC থাকলে UM Foundation Studies বছর (estimate)'),
  value: b('Foundation fee EUR 6,600 (partly-verified — confirm on your offer) + living estimate EUR 16,320–19,560 (12 months, shared flat) + D visa/permit EUR 150 = about EUR 23,070–26,310, plus BDT 13,935 VFS charge. Medical/dental stream fee EUR 16,000 (partly-verified) makes it about EUR 32,470–35,710 + BDT 13,935. Excluded (unknown/separate): application fee, flights, insurance premium if not exempt, housing deposit. The Bachelor’s years after Foundation cost separately (see UM Bachelor’s example).', 'Foundation fee EUR 6,600 (partly-verified — offer-এ নিশ্চিত করুন) + থাকা-খাওয়া estimate EUR 16,320–19,560 (12 মাস, shared flat) + D visa/permit EUR 150 = প্রায় EUR 23,070–26,310, সঙ্গে BDT 13,935 VFS charge। Medical/dental stream fee EUR 16,000 (partly-verified) হলে প্রায় EUR 32,470–35,710 + BDT 13,935। বাদ (অজানা/আলাদা): application fee, বিমান, exempt না হলে insurance premium, বাসার deposit। Foundation-এর পর Bachelor’s বছরগুলোর খরচ আলাদা (UM Bachelor’s উদাহরণ দেখুন)।'),
  status: 'partly-verified',
  source: MT_UM_LIVING_COSTS,
};
const FIRST_YEAR_UM_BACH: GuideCost = {
  id: 'first-year-um-bachelors',
  label: b('First-year total, UM Bachelor’s example (estimate)', 'প্রথম বছর মোট, UM Bachelor’s উদাহরণ (estimate)'),
  value: b('Arts/business tuition EUR 8,500 + living estimate EUR 16,320–19,560 (12 months, shared flat) + D visa/permit EUR 150 = about EUR 24,970–28,210, plus BDT 13,935 VFS charge. Excluded (unknown/separate): UM application fee, bench fees, flights, insurance premium if not exempt, housing deposit. Science tuition EUR 10,800 makes it about EUR 27,270–30,510. HSC holders first pay a Foundation year (see Bachelor’s) before this.', 'Arts/business tuition EUR 8,500 + থাকা-খাওয়া estimate EUR 16,320–19,560 (12 মাস, shared flat) + D visa/permit EUR 150 = প্রায় EUR 24,970–28,210, সঙ্গে BDT 13,935 VFS charge। বাদ (অজানা/আলাদা): UM application fee, bench fee, বিমান, exempt না হলে insurance premium, বাসার deposit। Science tuition EUR 10,800 হলে প্রায় EUR 27,270–30,510। HSC থাকলে এর আগে Foundation বছর দিতে হয় (Bachelor’s দেখুন)।'),
  status: 'partly-verified',
  source: MT_UM_LIVING_COSTS,
};
const FIRST_YEAR_MCAST: GuideCost = {
  id: 'first-year-mcast',
  label: b('First-year total, MCAST Bachelor’s example (estimate)', 'প্রথম বছর মোট, MCAST Bachelor’s উদাহরণ (estimate)'),
  value: b('Year-1 tuition EUR 6,500 (first instalment EUR 4,250) + living estimate EUR 16,320–19,560 (UM shared-flat ranges, used for Malta generally) + D visa/permit EUR 150 = about EUR 22,970–26,210, plus BDT 13,935 VFS charge. Excluded: application/deposit charges if any, flights, housing deposit. Final year has no tuition payment if you do not repeat a year.', '1ম বছরের tuition EUR 6,500 (প্রথম কিস্তি EUR 4,250) + থাকা-খাওয়া estimate EUR 16,320–19,560 (UM shared-flat range, Malta সাধারণভাবে ধরা) + D visa/permit EUR 150 = প্রায় EUR 22,970–26,210, সঙ্গে BDT 13,935 VFS charge। বাদ: application/deposit charge থাকলে তা, বিমান, বাসার deposit। বছর repeat না করলে শেষ বছরে tuition payment নেই।'),
  status: 'partly-verified',
  source: MT_MCAST_PAYMENT_SCHEDULE,
};
const FIRST_YEAR_UM_MASTERS: GuideCost = {
  id: 'first-year-um-masters',
  label: b('First-year total, UM Master’s example (estimate)', 'প্রথম বছর মোট, UM Master’s উদাহরণ (estimate)'),
  value: b('If your course page charges EUR 10,800 for the whole programme, first year ≈ EUR 10,800 + living EUR 16,320–19,560 + EUR 150 = about EUR 27,270–30,510 plus BDT 13,935; if EUR 10,800 is per year on a longer programme, later years repeat tuition. The fee schedule and course pages state this differently — the amount on your offer letter is what counts, so get it in writing before paying.', 'আপনার course page পুরো programme-এর জন্য EUR 10,800 নিলে প্রথম বছর ≈ EUR 10,800 + থাকা-খাওয়া EUR 16,320–19,560 + EUR 150 = প্রায় EUR 27,270–30,510, সঙ্গে BDT 13,935; লম্বা programme-এ EUR 10,800 প্রতি বছর হলে পরের বছরগুলোতে tuition আবার লাগবে। Fee schedule আর course page এটা আলাদাভাবে বলে — offer letter-এর অঙ্কই আসল, তাই দেওয়ার আগে লিখিতভাবে নিন।'),
  status: 'partly-verified',
  source: MT_UM_FEES_NON_EU,
};

// ------------------------------------------------------------------ common sections

const commonTail = () => [
  { id: 'costs', title: b('Costs', 'খরচ'), items: [{ embed: 'costs' as const }] },
  { id: 'documents', title: b('Documents', 'Documents'), items: [{ embed: 'documents' as const }] },
  {
    id: 'universities',
    title: b('Universities', 'University'),
    items: [
      qa(
        'types',
        b('Which institutions are there?', 'কোন কোন institution আছে?'),
        [
          b(
            'The examples below — the University of Malta (UM), the country’s only public university, and the Malta College of Arts, Science and Technology (MCAST), a state vocational and applied-higher-education college teaching from certificate level up to Doctoral degrees — are listed alphabetically, not ordered by quality. Both teach in English and set their own, separately published non-EU fee structures. Private colleges also recruit in Bangladesh: before paying anyone, verify the institution’s licence and the programme’s accreditation separately in MFHEA’s Malta Qualifications Database — MFHEA withdrew two providers’ licences in 2025 and warned in September 2026 that one advertised "Malta Campus" is not licensed at all. A course below MQF Level 5, or at an unlicensed provider, does not give the study residence permit described here. Always check the exact programme on the institution’s own admissions page.',
            'নিচের উদাহরণ — University of Malta (UM), দেশের একমাত্র public university, আর Malta College of Arts, Science and Technology (MCAST), একটি রাষ্ট্রীয় vocational আর applied-higher-education college যা certificate level থেকে Doctoral degree পর্যন্ত পড়ায় — বর্ণানুক্রমে, মান অনুযায়ী নয়। দুটোই English-এ পড়ায় আর নিজস্ব, আলাদাভাবে প্রকাশিত non-EU fee structure ঠিক করে। Private college-ও Bangladesh-এ ছাত্র খোঁজে: কাউকে টাকা দেওয়ার আগে MFHEA-র Malta Qualifications Database-এ institution-এর licence আর programme-এর accreditation আলাদাভাবে যাচাই করুন — MFHEA 2025-এ দুটি provider-এর licence তুলে নিয়েছে এবং September 2026-এ সতর্ক করেছে একটি বিজ্ঞাপিত "Malta Campus" আদৌ licensed নয়। MQF Level 5-এর নিচের course, বা unlicensed provider-এর course, এখানে বর্ণিত study residence permit দেয় না। সবসময় প্রতিষ্ঠানের নিজের admissions page-এ সঠিক programme দেখুন।',
          ),
        ],
        [MT_MFHEA_INSTITUTIONS, MT_MFHEA_VERIFY, MT_MFHEA_LICENSED_LIST],
      ),
      { embed: 'universities' as const },
    ],
  },
  { id: 'work', title: b('Working while studying', 'পড়ার সময় কাজ'), items: [work('work'), insurance('insurance')] },
  { id: 'visa', title: b('Visa and residence permit', 'Visa আর residence permit'), items: [visaRequired('visa-required'), permitProcess('permit-process'), funds('funds'), family('family')] },
];

// ------------------------------------------------------------------ Bachelor's

const BACHELORS: DegreeGuide = {
  level: 'bachelors',
  card: b('HSC → UM Foundation Studies first, not direct entry · D visa via VFS Dhaka (Banani), about 8 weeks · work max 20 hrs/week with Jobsplus licence, plan no income for first 90 days · first year UM about EUR 24,970–28,210 + BDT 13,935 (estimate)', 'HSC → আগে UM Foundation Studies, সরাসরি ভর্তি নয় · D visa VFS Dhaka (Banani) দিয়ে, প্রায় 8 সপ্তাহ · Jobsplus licence সহ সর্বোচ্চ সপ্তাহে 20 ঘণ্টা কাজ, প্রথম 90 দিন আয় ছাড়া পরিকল্পনা · UM-এ প্রথম বছর প্রায় EUR 24,970–28,210 + BDT 13,935 (estimate)'),
  intro: b(
    'You now do this in order: (1) check your entry route — HSC alone does not enter a UM Bachelor’s; UM offers a one-year Foundation Studies pathway (school’s sole discretion), then the degree. MCAST publishes no Bangladesh HSC rule, so ask MG2i in writing whether your HSC + MQRIC statement enters your chosen Bachelor’s directly. (2) Budget honestly: UM tuition EUR 8,500/year (arts/business) or EUR 10,800/year (science), MCAST Bachelor’s EUR 6,500/year in years 1–2 with no final-year payment, living estimate EUR 1,360–1,630/month, D visa EUR 100 + BDT 13,935 VFS charge, permit EUR 50 — first-year examples are in Costs. (3) Apply early: UM October 2027 non-EU visa applicants by 1 July 2027, 14:00 (partly-verified); the D visa itself takes about eight weeks via VFS Dhaka. Work is max 20 hours/week with a Jobsplus licence; plan no work income for your first 90 days.',
    'আপনি এখন এই ক্রমে করবেন: (১) ভর্তির পথ দেখুন — শুধু HSC দিয়ে UM Bachelor’s-এ ঢোকা যায় না; UM এক বছরের Foundation Studies pathway দেয় (school-এর একক বিচারে), তারপর degree। MCAST Bangladesh HSC-র নিয়ম প্রকাশ করে না, তাই MG2i-কে লিখিতভাবে জিজ্ঞাসা করুন আপনার HSC + MQRIC statement দিয়ে পছন্দের Bachelor’s-এ সরাসরি ঢোকা যায় কিনা। (২) সৎ বাজেট করুন: UM tuition বছরে EUR 8,500 (arts/business) বা EUR 10,800 (science), MCAST Bachelor’s 1–2 বছরে EUR 6,500 করে, শেষ বছরে payment নেই, থাকা-খাওয়া estimate মাসে EUR 1,360–1,630, D visa EUR 100 + BDT 13,935 VFS charge, permit EUR 50 — প্রথম বছরের উদাহরণ খরচ অংশে। (৩) আগেভাগে আবেদন করুন: UM October 2027-এ visa লাগা non-EU আবেদনকারী 1 July 2027, 14:00-এর মধ্যে (partly-verified); D visa নিজেই VFS Dhaka দিয়ে প্রায় আট সপ্তাহ। কাজ Jobsplus licence সহ সর্বোচ্চ সপ্তাহে 20 ঘণ্টা; প্রথম 90 দিন কাজের আয় ছাড়া পরিকল্পনা করুন।',
  ),
  costs: { official: [UM_TUITION_EXAMPLE, MCAST_TUITION, VISA_PERMIT_FEES], estimates: [FUNDS_TO_SHOW, LIVING_ESTIMATE, FIRST_YEAR_FOUNDATION, FIRST_YEAR_UM_BACH, FIRST_YEAR_MCAST] },
  sections: [
    {
      id: 'eligibility',
      title: b('Most asked: requirements and HSC', 'সবচেয়ে বেশি জিজ্ঞাসা: শর্ত আর HSC'),
      items: [
        qa(
          'requirements',
          b('What do you need to study a Bachelor’s in Malta from Bangladesh?', 'Bangladesh থেকে Malta-এ Bachelor\'s পড়তে কী কী লাগে?'),
          [
            b(
              'UM’s own general entry requirement is the Matriculation Certificate (six subjects: two at Advanced Level, four at Intermediate Level including Systems of Knowledge) plus SEC passes at Grade 5 or better in Maltese, English and Mathematics — but UM’s own Bangladesh country-specific page says HSC holders are instead offered a pathway through UM’s own International School for Foundation Studies, entry into which is at that school’s sole discretion. An English SELT result (e.g. SELT/IELTS) and the full Type D visa (if needed) plus in-country study residence permit process also apply.',
              'UM-এর নিজের সাধারণ entry requirement Matriculation Certificate (ছয়টি subject: দুটি Advanced Level, চারটি Intermediate Level, Systems of Knowledge সহ) সঙ্গে Maltese, English, আর Mathematics-এ Grade 5 বা তার বেশি SEC pass — কিন্তু UM-এর নিজের Bangladesh country-specific page বলে HSC থাকা student-দের বরং UM-এর নিজের International School for Foundation Studies-এর মাধ্যমে একটি pathway দেওয়া হয়, যেখানে ভর্তি সেই school-এর একক বিচারে। একটি English SELT result (যেমন SELT/IELTS) আর পূর্ণ Type D visa (লাগলে) সঙ্গে দেশের ভেতরে study residence permit process-ও প্রযোজ্য।',
            ),
            CHECK_UNI,
          ],
          [MT_UM_BANGLADESH],
          { status: 'verified' },
        ),
        qa(
          'hsc',
          b('Can you go straight into a Bachelor’s after HSC?', 'HSC শেষ করে কি সরাসরি Bachelor\'s-এ যাওয়া যায়?'),
          [
            b(
              'No, not directly at UM. UM’s own Bangladesh page states HSC holders are offered Foundation Studies pathway programmes, not direct admission; entry is at the International School for Foundation Studies’ sole discretion. The Foundation year is one academic year; UM course pages put its non-EU fee at EUR 6,600 (medical/dental stream EUR 16,000) with IELTS 5.5 — partly-verified on 14 December 2026, so confirm both on your offer. That Foundation year totals about EUR 23,070–26,310 + BDT 13,935 (estimate, see Costs). MCAST publishes no Bangladesh HSC rule: email MG2i (applyinternational@mcast.edu.mt) and ask exactly: "With a Bangladeshi HSC and an MQRIC statement, can I enter [programme name] directly, and what IELTS do I need?"',
              'না, UM-এ সরাসরি নয়। UM-এর নিজের Bangladesh page বলে HSC থাকা student-দের সরাসরি ভর্তির বদলে Foundation Studies pathway programme দেওয়া হয়; ভর্তি International School for Foundation Studies-এর একক বিচারে। Foundation বছর এক শিক্ষাবর্ষ; UM course page অনুযায়ী এর non-EU fee EUR 6,600 (medical/dental stream EUR 16,000), IELTS 5.5 — 14 December 2026-এ partly-verified, তাই দুটোই offer-এ নিশ্চিত করুন। সেই Foundation বছরের মোট প্রায় EUR 23,070–26,310 + BDT 13,935 (estimate, খরচ দেখুন)। MCAST Bangladesh HSC-র নিয়ম প্রকাশ করে না: MG2i-কে (applyinternational@mcast.edu.mt) হুবহু জিজ্ঞাসা করুন: "Bangladeshi HSC আর MQRIC statement দিয়ে আমি কি [programme-এর নাম]-এ সরাসরি ঢুকতে পারব, আর IELTS কত লাগবে?"',
            ),
          ],
          [MT_UM_BANGLADESH],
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
          b('When and how do you apply?', 'কখন আর কীভাবে আবেদন করবেন?'),
          [
            b(
              'Safe planning dates, in one place: UM complete by 1 July 2027 and MCAST complete by end of June 2027 — plan to these earlier dates, not to any late deadline. UM main intake is October (applications from the previous November). For October 2027: non-EU applicants needing a visa by 1 July 2027, 14:00; general deadline 21 July 2027, 14:00; late applications to 15 September 2027, 14:00 — partly-verified, confirm on UM’s dates page. Non-EU applicants residing outside the EU cannot use the February intake (not enough visa time). MCAST programme pages say full-time international applications by end of June, while its fee page says April to mid-August and visa at least 75 days before start — follow the safe path: be complete by end of June 2027 (estimate) and get the exact date in writing from MG2i.',
              'নিরাপদ পরিকল্পনার তারিখ, এক জায়গায়: UM 1 July 2027-এর মধ্যে সম্পূর্ণ এবং MCAST June 2027-এর শেষে সম্পূর্ণ — এই আগের তারিখ ধরে পরিকল্পনা করুন, কোনো late deadline ধরে নয়। UM মূল intake October (আবেদন আগের November থেকে)। October 2027-এর জন্য: visa লাগা non-EU আবেদনকারী 1 July 2027, 14:00-এর মধ্যে; সাধারণ deadline 21 July 2027, 14:00; late application 15 September 2027, 14:00 পর্যন্ত — partly-verified, UM-এর dates page-এ নিশ্চিত করুন। EU-র বাইরে থাকা non-EU আবেদনকারীরা February intake ব্যবহার করতে পারে না (visa-র সময় যথেষ্ট নয়)। MCAST programme page বলে full-time international application June-এর শেষে, অথচ fee page বলে April থেকে mid-August আর শুরুর অন্তত 75 দিন আগে visa — নিরাপদ পথ মানুন: June 2027-এর শেষে (estimate) সব সম্পূর্ণ রাখুন এবং MG2i থেকে সঠিক তারিখ লিখিতভাবে নিন।',
            ),
          ],
          [MT_UM_DATES_DEADLINES, MT_MCAST_FEES_NON_EU],
          { status: 'partly-verified' },
        ),
      ],
    },
    {
      id: 'language',
      title: b('Language requirements', 'ভাষার শর্ত'),
      items: [
        qa(
          'english',
          b('How much English do you need for an undergraduate course?', 'Undergraduate course-এ কত English লাগে?'),
          [
            b(
              'UM undergraduate: Academic IELTS 6.0 overall (6.0 writing, 5.5 reading/listening/speaking), or TOEFL iBT/Cambridge/PTE Academic/Trinity ISE/UM ISET equivalents; result within 2 years of course start, submitted by 1 July for October visa applicants. Foundation Studies: IELTS 5.5 (partly-verified). MCAST degree courses: IELTS 5.5 reported in its English-requirements document (partly-verified) — safe target is 6.0 if you may also apply to UM.',
              'UM undergraduate: Academic IELTS 6.0 overall (6.0 writing, 5.5 reading/listening/speaking), বা TOEFL iBT/Cambridge/PTE Academic/Trinity ISE/UM ISET সমতুল্য; result course শুরুর 2 বছরের মধ্যে, October visa আবেদনকারীদের 1 July-এর মধ্যে জমা। Foundation Studies: IELTS 5.5 (partly-verified)। MCAST degree course: এর English-requirements document-এ IELTS 5.5 বলা (partly-verified) — UM-এও আবেদন করতে চাইলে নিরাপদ লক্ষ্য 6.0।',
            ),
          ],
          [MT_UM_ENGLISH],
          { status: 'verified' },
        ),
      ],
    },
    {
      id: 'tuition',
      title: b('Tuition and scholarships', 'Tuition আর scholarship'),
      items: [
        qa(
          'tuition',
          b('How much is a Bachelor’s in Malta?', 'Malta-এ Bachelor\'s-এ খরচ কত?'),
          [
            b(
              'UM non-EU: EUR 8,500/year arts/business undergraduate, EUR 10,800/year science undergraduate, EUR 26,000/year Medicine/Dental. MCAST 2026/2027 schedule: Bachelor’s (MQF 6) EUR 6,500/year in years 1–2, final year no payment — payable EUR 13,000 over 3 years or EUR 17,350 over 4 years. See Costs for first-year totals with living estimate; a private college quote must be checked against MFHEA licence + programme accreditation before any payment.',
              'UM non-EU: arts/business undergraduate বছরে EUR 8,500, science undergraduate বছরে EUR 10,800, Medicine/Dental বছরে EUR 26,000। MCAST 2026/2027 schedule: Bachelor’s (MQF 6) 1–2 বছরে EUR 6,500 করে, শেষ বছরে payment নেই — 3 বছরে দিতে হয় EUR 13,000 বা 4 বছরে EUR 17,350। থাকা-খাওয়া estimate সহ প্রথম বছরের মোট খরচ অংশে দেখুন; private college-এর quote কোনো payment-এর আগে MFHEA licence + programme accreditation দিয়ে যাচাই করতে হবে।',
            ),
            CHECK_UNI,
          ],
          [MT_UM_FEES_NON_EU, MT_MCAST_PAYMENT_SCHEDULE, MT_MFHEA_VERIFY],
          { status: 'verified' },
        ),
        scholarships('scholarships'),
      ],
    },
    ...commonTail(),
    { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [after('after')] },
  ],
};

// ------------------------------------------------------------------ Master's

const MASTERS: DegreeGuide = {
  level: 'masters',
  card: b('Case-by-case classification/GPA · UM EUR 10,800 arts/business, EUR 13,400 science (check whole-course vs per-year on your course page) · no general scholarship · D visa via VFS Dhaka', 'Case-by-case classification/GPA · UM EUR 10,800 arts/business, EUR 13,400 science (course page-এ পুরো course না প্রতি বছর দেখুন) · সাধারণ scholarship নেই · D visa VFS Dhaka দিয়ে'),
  intro: b(
    'Master’s admission at UM is assessed case by case: UM’s own Bangladesh country-specific page recommends checking each programme’s own classification/GPA requirement on UM’s Course Finder, rather than one nationwide rule. UM’s own non-EU fee schedule sets arts/business postgraduate programmes (Certificate, Diploma, Doctor of Laws, Master’s — except the Executive MBA) at EUR 10,800/year, science-based postgraduate programmes at EUR 13,400/year, and the Executive MBA at EUR 14,400/year. UM’s general Scholarships page states no scholarships are currently available, while specific Master-by-Research calls mention a possible 40%–100% fee waiver after acceptance (see Scholarships — do not budget on it). Malta government Endeavour II requires permanent residence, and Commonwealth funds UK study, not Malta. As with Bachelor’s level, a Bangladeshi applicant needing a Schengen visa must obtain the Type D visa before travelling, then apply in person, only after arrival, for the study residence permit through Identità.',
    'UM-এ Master\'s ভর্তি case by case মূল্যায়ন করা হয়: UM-এর নিজের Bangladesh country-specific page একক জাতীয় নিয়মের বদলে UM-এর Course Finder-এ প্রতিটি programme-এর নিজস্ব classification/GPA শর্ত চেক করার পরামর্শ দেয়। UM-এর নিজের non-EU fee schedule arts/business postgraduate programme (Certificate, Diploma, Doctor of Laws, Master\'s — Executive MBA ছাড়া) বছরে EUR 10,800, science-based postgraduate programme বছরে EUR 13,400, আর Executive MBA বছরে EUR 14,400 ঠিক করে। UM-এর সাধারণ Scholarships page বলে বর্তমানে কোনো scholarship নেই, অথচ নির্দিষ্ট Master-by-Research call-এ ভর্তির পর সম্ভাব্য 40%–100% fee waiver-এর কথা আছে (Scholarship দেখুন — এর ওপর বাজেট করবেন না)। Malta সরকারের Endeavour II-তে permanent residence লাগে, আর Commonwealth UK-তে পড়ার টাকা দেয়, Malta-র নয়। Bachelor\'s level-এর মতোই, Schengen visa লাগা একজন Bangladeshi আবেদনকারীকে যাওয়ার আগে Type D visa নিতে হবে, তারপর পৌঁছানোর পরই, সশরীরে, Identità-র মাধ্যমে study residence permit-এর জন্য আবেদন করতে হবে।',
  ),
  costs: { official: [UM_TUITION_EXAMPLE, MCAST_TUITION, VISA_PERMIT_FEES], estimates: [FUNDS_TO_SHOW, LIVING_ESTIMATE, FIRST_YEAR_UM_MASTERS] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'bachelor',
          b('What do you need for a Master’s in Malta?', 'Malta-এ Master\'s-এ কী লাগে?'),
          [
            b(
              'UM’s own Bangladesh country-specific page states Master’s applications are always assessed case by case following a complete application, and recommends checking the specific classification/GPA requirement listed for each course on UM’s Course Finder, since this varies by programme rather than following one general undergraduate-degree rule.',
              'UM-এর নিজের Bangladesh country-specific page বলে Master\'s application সবসময় একটি সম্পূর্ণ application পাওয়ার পর case by case মূল্যায়ন করা হয়, আর UM-এর Course Finder-এ প্রতিটি course-এর জন্য তালিকাভুক্ত নির্দিষ্ট classification/GPA শর্ত চেক করার পরামর্শ দেয়, কারণ এটা একটি সাধারণ undergraduate-degree নিয়ম অনুসরণের বদলে programme অনুযায়ী আলাদা।',
            ),
          ],
          [MT_UM_BANGLADESH],
          { status: 'verified' },
        ),
      ],
    },
    {
      id: 'apply',
      title: b('Applying', 'আবেদন'),
      items: [
        qa(
          'process',
          b('When and how do you apply?', 'কখন আর কীভাবে আবেদন করবেন?'),
          [
            b(
              'Safe planning date: complete by 1 July 2027, 14:00 — do not plan to a late deadline. Taught Master’s: October main intake, non-EU visa applicants by that date (partly-verified); February is not open to non-EU applicants residing outside the EU. Master’s by Research and Doctoral Degrees (except Doctor of Pharmacy) have more than one entry point — apply any time with a research proposal, but still allow about eight weeks for the D visa in Dhaka.',
              'নিরাপদ পরিকল্পনার তারিখ: 1 July 2027, 14:00-এর মধ্যে সম্পূর্ণ করুন — late deadline ধরে পরিকল্পনা করবেন না। Taught Master’s: October মূল intake, visa লাগা non-EU আবেদনকারী ওই তারিখের মধ্যে (partly-verified); EU-র বাইরে থাকা non-EU আবেদনকারীদের জন্য February খোলা নয়। Master’s by Research আর Doctoral Degree-র (Doctor of Pharmacy ছাড়া) একাধিক entry point আছে — research proposal দিয়ে যেকোনো সময় আবেদন, কিন্তু ঢাকায় D visa-র জন্য তবু প্রায় আট সপ্তাহ ধরুন।',
            ),
          ],
          [MT_UM_DATES_DEADLINES],
          { status: 'partly-verified' },
        ),
      ],
    },
    {
      id: 'language',
      title: b('Language requirements', 'ভাষার শর্ত'),
      items: [
        qa(
          'english',
          b('How much IELTS do you need for a Master’s?', 'Master\'s-এ IELTS কত লাগে?'),
          [
            b(
              'UM’s own English Language Requirements page sets Academic IELTS 6.5 overall (6.0 in each of writing/reading/listening/speaking) for a postgraduate or doctoral course, higher than the undergraduate minimum; TOEFL iBT, Cambridge, Pearson PTE Academic, Trinity ISE or UM’s own ISET equivalents are also accepted at their own postgraduate level. Master’s-by-research and PhD applicants must submit their SELT pass before the course starts, not by a fixed intake deadline.',
              'UM-এর নিজের English Language Requirements page postgraduate বা doctoral course-এর জন্য Academic IELTS 6.5 overall (writing/reading/listening/speaking-এর প্রতিটিতে 6.0) ঠিক করে, undergraduate ন্যূনতমের চেয়ে বেশি; TOEFL iBT, Cambridge, Pearson PTE Academic, Trinity ISE, বা UM-এর নিজের ISET সমতুল্যও নিজস্ব postgraduate level-এ গ্রহণযোগ্য। Master\'s-by-research আর PhD আবেদনকারীদের একটি নির্দিষ্ট intake deadline-এর বদলে course শুরুর আগে তাদের SELT pass জমা দিতে হয়।',
            ),
          ],
          [MT_UM_ENGLISH],
          { status: 'verified' },
        ),
      ],
    },
    {
      id: 'tuition',
      title: b('Tuition and scholarships', 'Tuition আর scholarship'),
      items: [
        qa(
          'tuition',
          b('How much is a Master’s in Malta?', 'Malta-এ Master\'s-এ খরচ কত?'),
          [
            b(
              'UM fee schedule: arts/business postgraduate EUR 10,800, science postgraduate EUR 13,400, Executive MBA EUR 14,400. Discrepancy: the schedule wording reads per year, while several UM course pages show EUR 10,800/13,400 as the whole-course total (for example split over 3 semesters). Safe path: budget from your exact course page and offer letter, and ask UM in writing: "Is EUR 10,800 the total for the whole programme or per year, and what is due before the D visa?" MCAST Master’s (MQF 7): EUR 7,900 (18 months) or EUR 10,000 (2 years) on the 2026/2027 schedule. Bench fees may add.',
              'UM fee schedule: arts/business postgraduate EUR 10,800, science postgraduate EUR 13,400, Executive MBA EUR 14,400। দ্বিমত: schedule-এর ভাষা প্রতি বছর মনে হয়, অথচ বেশ কিছু UM course page EUR 10,800/13,400 পুরো course-এর মোট দেখায় (যেমন 3 semester-এ ভাগ)। নিরাপদ পথ: আপনার সঠিক course page আর offer letter থেকে বাজেট করুন, এবং UM-কে লিখিতভাবে জিজ্ঞাসা করুন: "EUR 10,800 কি পুরো programme-এর মোট না প্রতি বছর, আর D visa-র আগে কত দিতে হবে?" MCAST Master’s (MQF 7): 2026/2027 schedule-এ EUR 7,900 (18 মাস) বা EUR 10,000 (2 বছর)। Bench fee যোগ হতে পারে।',
            ),
            CHECK_UNI,
          ],
          [MT_UM_FEES_NON_EU],
          { status: 'verified' },
        ),
        scholarships('scholarships'),
      ],
    },
    ...commonTail(),
    { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [after('after')] },
  ],
};

// ------------------------------------------------------------------ PhD

const PHD: DegreeGuide = {
  level: 'phd',
  card: b('Doctoral Degrees (except Doctor of Pharmacy) have more than one entry point, apply any time with a research proposal · EUR 11,000/year full-time (non-EU) · doctoral students on the standard study residence permit, same rights/limits as other degrees', 'Doctoral Degree-র (Doctor of Pharmacy ছাড়া) একাধিক entry point আছে, একটি research proposal দিয়ে যেকোনো সময় আবেদন করা যায় · non-EU-এর জন্য full-time বছরে EUR 11,000 · সাধারণ study residence permit-এ doctoral student, অন্য degree-র মতোই অধিকার/সীমা'),
  intro: b(
    'A PhD at the University of Malta is pursued through UM’s own Doctoral School; UM’s own dates-and-deadlines page states all Doctoral Degrees except the Doctorate of Pharmacy have more than one entry point and prospective applicants can apply at any time during the year, submitting a research proposal as part of the application. UM’s own non-EU/non-EEA fee schedule sets doctoral programmes at EUR 11,000/year full-time (EUR 5,500/year part-time), with an annual extension fee of EUR 600/year if an extension of studies is granted. UM’s own Doctoral School Scholarships and Grants page lists "Funded studentships" (specific, project-tied positions) separately from UM’s general Scholarships page, which states plainly that no scholarships are currently available at UM. As with other degree levels, Bangladeshi applicants who need a Schengen visa must obtain the Type D visa before travelling, then apply in person, only after arrival, for the study residence permit through Identità, available for MQF Level 5+ courses including doctoral study, with the same 20-hour/week work allowance and 9-month post-study permit on completion.',
    'University of Malta-এ একটি PhD UM-এর নিজের Doctoral School-এর মাধ্যমে করা হয়; UM-এর নিজের dates-and-deadlines page বলে Doctorate of Pharmacy ছাড়া সব Doctoral Degree-র একাধিক entry point আছে আর সম্ভাব্য আবেদনকারীরা বছরের যেকোনো সময় আবেদন করতে পারেন, application-এর অংশ হিসেবে একটি research proposal জমা দিয়ে। UM-এর নিজের non-EU/non-EEA fee schedule doctoral programme-এর জন্য full-time বছরে EUR 11,000 (part-time বছরে EUR 5,500) ঠিক করে, studies-এর extension দেওয়া হলে বছরে EUR 600-এর একটি annual extension fee সহ। UM-এর নিজের Doctoral School Scholarships and Grants page UM-এর সাধারণ Scholarships page থেকে আলাদাভাবে "Funded studentships" (নির্দিষ্ট, project-ভিত্তিক position) তালিকাভুক্ত করে, যা সরাসরি বলে বর্তমানে UM-এ কোনো scholarship নেই। অন্য degree level-এর মতোই, Schengen visa লাগা Bangladeshi আবেদনকারীদের যাওয়ার আগে Type D visa নিতে হবে, তারপর পৌঁছানোর পরই, সশরীরে, Identità-র মাধ্যমে study residence permit-এর জন্য আবেদন করতে হবে, যা doctoral study-সহ MQF Level 5+ course-এর জন্য পাওয়া যায়, একই সপ্তাহে 20-ঘণ্টা কাজের সুযোগ আর সম্পন্নের পর 9-মাসের post-study permit সহ।',
  ),
  costs: { official: [UM_TUITION_EXAMPLE, VISA_PERMIT_FEES], estimates: [FUNDS_TO_SHOW, LIVING_ESTIMATE] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'position',
          b('How do you get a PhD in Malta?', 'Malta-এ কীভাবে PhD পাওয়া যায়?'),
          [
            b(
              'Apply directly through UM’s own Doctoral School, which (per UM’s own dates-and-deadlines page) accepts applications at any time of year for all Doctoral Degrees except the Doctorate of Pharmacy, with a research proposal submitted as part of the application; exact supervisor/faculty-level requirements (interview, minimum classification) were not itemized nationally on the pages read for this guide — check UM’s Doctoral School directly for your field.',
              'সরাসরি UM-এর নিজের Doctoral School-এর মাধ্যমে আবেদন করুন, যা (UM-এর নিজের dates-and-deadlines page অনুযায়ী) Doctorate of Pharmacy ছাড়া সব Doctoral Degree-র জন্য বছরের যেকোনো সময় application গ্রহণ করে, application-এর অংশ হিসেবে একটি research proposal জমা দিয়ে; সঠিক supervisor/faculty-level শর্ত (interview, ন্যূনতম classification) এই guide-এর জন্য পড়া page-এ জাতীয়ভাবে তালিকাভুক্ত হয়নি — আপনার field-এর জন্য সরাসরি UM-এর Doctoral School চেক করুন।',
            ),
            CHECK_UNI,
          ],
          [MT_UM_DATES_DEADLINES],
          { status: 'partly-verified' },
        ),
      ],
    },
    {
      id: 'language',
      title: b('Language requirements', 'ভাষার শর্ত'),
      items: [
        qa(
          'english',
          b('How much IELTS do you need for a PhD?', 'PhD-তে IELTS কত লাগে?'),
          [
            b(
              'The same postgraduate/doctoral SELT minimum as Master’s applies — UM’s own English Language Requirements page sets Academic IELTS 6.5 overall (6.0 in each skill) — but PhD applicants must submit their SELT pass before commencement of studies rather than by a fixed intake deadline.',
              'Master\'s-এর মতোই একই postgraduate/doctoral SELT ন্যূনতম প্রযোজ্য — UM-এর নিজের English Language Requirements page Academic IELTS 6.5 overall (প্রতি skill-এ 6.0) ঠিক করে — কিন্তু PhD আবেদনকারীদের একটি নির্দিষ্ট intake deadline-এর বদলে পড়াশোনা শুরুর আগে তাদের SELT pass জমা দিতে হয়।',
            ),
          ],
          [MT_UM_ENGLISH],
          { status: 'verified' },
        ),
      ],
    },
    {
      id: 'funding',
      title: b('Fees and funded positions', 'Fee আর funded position'),
      items: [
        qa(
          'tuition',
          b('How much does a PhD cost, and are there funded positions?', 'PhD-তে খরচ কত, আর funded position আছে কি?'),
          [
            b(
              'UM doctoral: EUR 11,000/year full-time (EUR 5,500 part-time), extension EUR 600/year. Funded studentships are specific project-tied positions; separately, some research calls mention a 40%–100% fee waiver for accepted non-EU Master-by-Research/PhD applicants, while UM’s general page says no scholarships are currently available. Ask UM in writing whether a waiver is open for your start date before budgeting.',
              'UM doctoral: full-time বছরে EUR 11,000 (part-time EUR 5,500), extension বছরে EUR 600। Funded studentship নির্দিষ্ট project-ভিত্তিক position; আলাদাভাবে, কিছু research call-এ গৃহীত non-EU Master-by-Research/PhD আবেদনকারীদের জন্য 40%–100% fee waiver-এর কথা আছে, অথচ UM-এর সাধারণ page বলে বর্তমানে কোনো scholarship নেই। বাজেটের আগে আপনার শুরুর তারিখের জন্য waiver খোলা কিনা UM-কে লিখিতভাবে জিজ্ঞাসা করুন।',
            ),
          ],
          [MT_UM_FEES_NON_EU, MT_UM_DOCTORAL_SCHOLARSHIPS, MT_UM_SCHOLARSHIPS],
          { status: 'verified' },
        ),
      ],
    },
    ...commonTail(),
    { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [after('after')] },
  ],
};

// ------------------------------------------------------------------ the country

export const MT_GUIDE: CountryGuide = {
  code: 'MT',
  checkedAt: MT_READ,
  sourcesPerSection: true,
  intro: b(
    'Malta (EU/Schengen), checked 14 December 2026. From Dhaka: National Long-Stay (Type D) study visa via VFS Global, Banani (Borak Mehnur 51/B, 8th Floor, Kemal Ataturk Avenue, Dhaka-1213), EUR 100 + BDT 13,935 standard, decided by Identità in about eight weeks; then the study residence permit (EUR 50) in person in Malta for a full-time MQF Level 5+ course at an MFHEA-licensed institution. HSC does not enter a UM Bachelor’s directly — one Foundation year first. UM tuition EUR 8,500–26,000/year by category; MCAST Bachelor’s EUR 6,500/year in years 1–2, final year free of payment. Living estimate EUR 1,360–1,630/month (shared flat); first-year UM Bachelor’s example about EUR 24,970–28,210 + BDT 13,935. Funds to show for the D visa about EUR 746/month (calculation, estimate). Work max 20 hours/week with a Jobsplus licence — plan no income for the first 90 days. No general scholarship; family cannot join at the start. After graduating, one 9-month post-study job-search permit. You now: pick UM or MCAST, verify MFHEA licence/accreditation, get admission and the exact fee/funds in writing, then book VFS.',
    'Malta (EU/Schengen), যাচাই 14 December 2026। ঢাকা থেকে: National Long-Stay (Type D) study visa VFS Global, Banani দিয়ে (Borak Mehnur 51/B, 8th Floor, Kemal Ataturk Avenue, Dhaka-1213), standard EUR 100 + BDT 13,935, Identità প্রায় আট সপ্তাহে সিদ্ধান্ত নেয়; তারপর Malta-তে সশরীরে study residence permit (EUR 50), MFHEA-licensed institution-এ full-time MQF Level 5+ course-এর জন্য। HSC দিয়ে UM Bachelor’s-এ সরাসরি ঢোকা যায় না — আগে এক Foundation বছর। UM tuition category অনুযায়ী বছরে EUR 8,500–26,000; MCAST Bachelor’s 1–2 বছরে EUR 6,500 করে, শেষ বছরে payment নেই। থাকা-খাওয়া estimate মাসে EUR 1,360–1,630 (shared flat); UM Bachelor’s প্রথম বছরের উদাহরণ প্রায় EUR 24,970–28,210 + BDT 13,935। D visa-র জন্য দেখানোর টাকা প্রায় মাসে EUR 746 (হিসাব, estimate)। Jobsplus licence সহ কাজ সর্বোচ্চ সপ্তাহে 20 ঘণ্টা — প্রথম 90 দিন আয় ছাড়া পরিকল্পনা করুন। সাধারণ scholarship নেই; পরিবার শুরুতে যোগ দিতে পারে না। গ্র্যাজুয়েশনের পর একবার 9-মাসের post-study job-search permit। আপনি এখন: UM বা MCAST বাছুন, MFHEA licence/accreditation যাচাই করুন, ভর্তি আর সঠিক fee/funds লিখিতভাবে নিন, তারপর VFS booking করুন।',
  ),
  overview: [
    qa(
      'mistakes',
      b('Which mistakes should you avoid?', 'কোন ভুলগুলো এড়াবেন?'),
      [b('Points from the official sources:', 'Official source থেকে:')],
      [MT_MFHEA_VERIFY, MT_IDENTITA_BRANCHES, MT_UM_BANGLADESH, MT_IDENTITA_FAMILY_POLICY],
      {
        kind: 'guidance',
        list: [
          b('Paying a private college/agent before checking MFHEA — verify the institution licence and programme accreditation separately in the Malta Qualifications Database; MFHEA withdrew two licences in 2025 and warned an advertised "Malta Campus" is not licensed. Below MQF Level 5 = no study residence permit.', 'MFHEA না দেখে private college/agent-কে টাকা দেওয়া — Malta Qualifications Database-এ institution licence আর programme accreditation আলাদাভাবে যাচাই করুন; MFHEA 2025-এ দুটি licence তুলেছে এবং একটি বিজ্ঞাপিত "Malta Campus" licensed নয় বলে সতর্ক করেছে। MQF Level 5-এর নিচে = study residence permit নয়।'),
          b('Going to India, or buying a Schengen C visa, for long study — the D visa is lodged at VFS Dhaka (Banani) and decided by Identità in about eight weeks; a C visa is not a substitute.', 'লম্বা পড়ার জন্য ভারতে যাওয়া, বা Schengen C visa কেনা — D visa VFS Dhaka (Banani)-তে জমা, Identità প্রায় আট সপ্তাহে সিদ্ধান্ত নেয়; C visa বিকল্প নয়।'),
          b('Assuming HSC enters a UM Bachelor’s directly — UM offers a one-year Foundation Studies pathway first, at that school’s discretion; MCAST publishes no Bangladesh HSC rule, so get its answer in writing.', 'ধরে নেওয়া HSC দিয়ে UM Bachelor’s-এ সরাসরি ঢোকা যায় — UM আগে এক বছরের Foundation Studies pathway দেয়, সেই school-এর বিচারে; MCAST Bangladesh HSC-র নিয়ম প্রকাশ করে না, তাই লিখিত উত্তর নিন।'),
          b('Budgeting on part-time work from week one — max 20 hours/week with a Jobsplus licence, start timing is stated two ways; plan no work income for the first 90 days.', 'প্রথম সপ্তাহ থেকে part-time কাজের ওপর বাজেট করা — Jobsplus licence সহ সর্বোচ্চ সপ্তাহে 20 ঘণ্টা, শুরুর সময় দুইভাবে বলা; প্রথম 90 দিন কাজের আয় ছাড়া পরিকল্পনা করুন।'),
          b('Believing one "official" funds number from an agent — D visa 75% of minimum wage/month (about EUR 746, calculation) and residence-permit 60% formulas differ; get the exact euro amount in writing.', 'Agent-এর একটি "official" funds সংখ্যা বিশ্বাস করা — D visa মাসে minimum wage-এর 75% (প্রায় EUR 746, হিসাব) আর residence-permit 60% সূত্র আলাদা; সঠিক euro অঙ্ক লিখিতভাবে নিন।'),
          b('Expecting a scholarship or spouse visa — UM general page says no scholarships currently; Endeavour II needs permanent residence; Commonwealth funds UK, not Malta; family sponsorship only after 12 months with median-wage-plus income.', 'Scholarship বা spouse visa আশা করা — UM সাধারণ page বলে বর্তমানে scholarship নেই; Endeavour II-তে permanent residence লাগে; Commonwealth UK-র টাকা দেয়, Malta-র নয়; family sponsorship শুধু 12 মাস পর median-wage-এর বেশি আয়ে।'),
          b('Applying for UM February intake from Bangladesh — non-EU applicants residing outside the EU cannot use it; plan October, visa applicants by 1 July 2027.', 'Bangladesh থেকে UM February intake-এ আবেদন করা — EU-র বাইরে থাকা non-EU আবেদনকারীরা এটি ব্যবহার করতে পারে না; October পরিকল্পনা করুন, visa আবেদনকারী 1 July 2027-এর মধ্যে।'),
          b('Treating the 9-month post-study permit as a work permit — it is job-search only; the employer must still secure a Single Permit/Employment Licence.', '9-মাসের post-study permit-কে work permit ভাবা — এটি শুধু job-search; employer-কে তবু Single Permit/Employment Licence নিতে হবে।'),
        ],
      },
    ),
  ],
  faqs: [
    qa('hsc', b('Can you go straight into a Bachelor’s after HSC?', 'HSC শেষ করে কি সরাসরি Bachelor’s-এ যাওয়া যায়?'), [b('No at UM: one Foundation Studies year first (fee EUR 6,600, IELTS 5.5, partly-verified — confirm on offer; that year totals about EUR 23,070–26,310 + BDT 13,935, estimate). MCAST publishes no Bangladesh HSC rule; ask MG2i in writing about HSC + MQRIC direct entry.', 'UM-এ না: আগে এক Foundation Studies বছর (fee EUR 6,600, IELTS 5.5, partly-verified — offer-এ নিশ্চিত করুন; সেই বছরের মোট প্রায় EUR 23,070–26,310 + BDT 13,935, estimate)। MCAST Bangladesh HSC-র নিয়ম প্রকাশ করে না; HSC + MQRIC সরাসরি ভর্তি নিয়ে MG2i-কে লিখিতভাবে জিজ্ঞাসা করুন।')], [MT_UM_BANGLADESH], { status: 'partly-verified' }),
    qa('deadline', b('What is the application deadline?', 'আবেদনের deadline কবে?'), [b('Safe planning dates: UM complete by 1 July 2027, 14:00 (October 2027, visa applicants; partly-verified — confirm on UM dates page) and MCAST complete by end of June 2027 (estimate; programme pages say end-June, fee page says April–mid-August — follow the earlier date and get MG2i confirmation in writing). Do not plan to UM late deadline 15 September 2027.', 'নিরাপদ পরিকল্পনার তারিখ: UM 1 July 2027, 14:00-এর মধ্যে সম্পূর্ণ (October 2027, visa আবেদনকারী; partly-verified — UM dates page-এ নিশ্চিত করুন) এবং MCAST June 2027-এর শেষে সম্পূর্ণ (estimate; programme page বলে June-এর শেষে, fee page বলে April–mid-August — আগের তারিখ মানুন এবং MG2i থেকে লিখিত নিশ্চিতকরণ নিন)। UM late deadline 15 September 2027 ধরে পরিকল্পনা করবেন না।')], [MT_UM_DATES_DEADLINES, MT_MCAST_FEES_NON_EU], { status: 'partly-verified' }),
    qa('cost', b('How much does it cost to study in Malta?', 'Malta-এ পড়াশোনার খরচ কত?'), [b('UM tuition EUR 8,500/year arts/business Bachelor’s, EUR 10,800 science, EUR 10,800/13,400 Master’s (check whole-course vs per-year), EUR 11,000 PhD, EUR 26,000 Medicine/Dental. MCAST Bachelor’s EUR 6,500/year years 1–2, final year no payment. Living estimate EUR 1,360–1,630/month. First-year UM Bachelor’s example about EUR 24,970–28,210 + BDT 13,935 (estimate, excl. flight/deposit).', 'UM tuition arts/business Bachelor’s বছরে EUR 8,500, science EUR 10,800, Master’s EUR 10,800/13,400 (পুরো course না প্রতি বছর দেখুন), PhD EUR 11,000, Medicine/Dental EUR 26,000। MCAST Bachelor’s 1–2 বছরে EUR 6,500 করে, শেষ বছরে payment নেই। থাকা-খাওয়া estimate মাসে EUR 1,360–1,630। UM Bachelor’s প্রথম বছরের উদাহরণ প্রায় EUR 24,970–28,210 + BDT 13,935 (estimate, বিমান/deposit ছাড়া)।')], [MT_UM_FEES_NON_EU, MT_MCAST_PAYMENT_SCHEDULE, MT_UM_LIVING_COSTS], { status: 'partly-verified' }),
    qa('ielts', b('How much IELTS do you need for Malta?', 'Malta-এ IELTS কত লাগে?'), [b('UM Bachelor’s 6.0 overall (W 6.0, others 5.5); Master’s/PhD 6.5 (6.0 each); Foundation 5.5 and MCAST degree 5.5 partly-verified. Safe target 6.0 for Bachelor’s, 6.5 for Master’s/PhD; result within 2 years of course start.', 'UM Bachelor’s 6.0 overall (W 6.0, অন্য 5.5); Master’s/PhD 6.5 (প্রতিটি 6.0); Foundation 5.5 আর MCAST degree 5.5 partly-verified। নিরাপদ লক্ষ্য Bachelor’s-এ 6.0, Master’s/PhD-তে 6.5; result course শুরুর 2 বছরের মধ্যে।')], [MT_UM_ENGLISH], { status: 'partly-verified' }),
    qa('visa', b('What do you need for the visa and residence permit?', 'Visa আর residence permit-এর জন্য কী কী লাগে?'), [b('D visa at VFS Dhaka Banani: EUR 100 + BDT 13,935 standard, about eight weeks, non-refundable. In Malta: study residence permit EUR 50 with acceptance, tuition proof, funds, insurance EUR 100,000+ unless UM/MCAST/ITS, health screening, accommodation. You now: admission + written fee/funds first, then book VFS about nine weeks before start (estimate).', 'D visa VFS Dhaka Banani-তে: standard EUR 100 + BDT 13,935, প্রায় আট সপ্তাহ, ফেরত হয় না। Malta-তে: study residence permit EUR 50, acceptance, tuition proof, funds, UM/MCAST/ITS ছাড়া insurance EUR 100,000+, health screening, accommodation সহ। আপনি এখন: আগে ভর্তি + লিখিত fee/funds, তারপর শুরুর প্রায় নয় সপ্তাহ আগে VFS booking (estimate)।')], [MT_IDENTITA_CVU_STUDENT, MT_VFS_BD, MT_IDENTITA_STUDY_PERMIT], { status: 'partly-verified' }),
    qa('work', b('Can you work while studying in Malta?', 'Malta-এ পড়ার পাশাপাশি কাজ করা যায়?'), [b('Plan no work income for your first 90 days. Then max 20 hours/week total with an employer-obtained Jobsplus licence (degree start timing is stated two ways: first year vs after 90 days). Below MQF 5 courses over 90 days: after first three months. No freelancing without written confirmation.', 'প্রথম 90 দিন কাজের আয় ছাড়া পরিকল্পনা করুন। তারপর employer-এর নেওয়া Jobsplus licence সহ মোট সর্বোচ্চ সপ্তাহে 20 ঘণ্টা (degree শুরুর সময় দুইভাবে বলা: প্রথম বছর বনাম 90 দিন পর)। MQF 5-এর নিচে 90 দিনের বেশি course: প্রথম তিন মাস পর। লিখিত নিশ্চিতকরণ ছাড়া freelancing নয়।')], [MT_IDENTITA_CVU_EMPLOYMENT, MT_JOBSPLUS_TCN], { status: 'partly-verified' }),
    qa('scholarships', b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'), [b('Plan full fees. UM general page: no scholarships currently; specific research calls mention 40%–100% waiver after acceptance (ask in writing). Endeavour II needs permanent residence. Commonwealth is UK, not Malta. MCAST final-year exemption is not upfront money.', 'পুরো fee পরিকল্পনা করুন। UM সাধারণ page: বর্তমানে scholarship নেই; নির্দিষ্ট research call-এ ভর্তির পর 40%–100% waiver-এর কথা (লিখিতভাবে জিজ্ঞাসা করুন)। Endeavour II-তে permanent residence লাগে। Commonwealth UK, Malta নয়। MCAST শেষ-বছর মাফ আগাম টাকা নয়।')], [MT_UM_SCHOLARSHIPS, MT_ENDEAVOUR_II, MT_CSC_SHARED], { status: 'partly-verified' }),
    qa('family', b('Can your spouse or children join you?', 'আপনার spouse বা সন্তান কি যোগ দিতে পারে?'), [b('Not at the start. Sponsorship only after 12 months, income at least EUR 18,940 + 20% per member (one spouse EUR 22,728/year, calculation), declared over six months, plus EUR 100,000 insurance each. Student part-time income normally does not reach it.', 'শুরুতে নয়। Sponsorship শুধু 12 মাস পর, আয় অন্তত EUR 18,940 + প্রতি member 20% (এক spouse বছরে EUR 22,728, হিসাব), ছয় মাসে ঘোষিত, সঙ্গে প্রতিজনের EUR 100,000 insurance। Student part-time আয় সাধারণত সেখানে পৌঁছায় না।')], [MT_IDENTITA_FAMILY_POLICY], { status: 'partly-verified' }),
    qa('after', b('Can you stay in Malta after graduating?', 'পড়া শেষে Malta-এ থাকা যায়?'), [b('Budget EUR 50 fee (EUR 27.50 on Form N.03 vs EUR 50 on study page — plan on the higher). One 9-month post-study job-search permit, apply before student permit expires; 9-month funds euro amount is unpublished (60% formula only) — ask Identità for the exact figure. Then employer Single Permit (EUR 600 listed) or Employment Licence.', 'Fee EUR 50 বাজেট রাখুন (Form N.03-তে EUR 27.50 বনাম study page-এ EUR 50 — বেশি অঙ্ক ধরুন)। একবার 9-মাসের post-study job-search permit, student permit শেষের আগে আবেদন; 9 মাসের funds-এর euro অঙ্ক অপ্রকাশিত (শুধু 60% সূত্র) — Identità-কে সঠিক অঙ্ক জিজ্ঞাসা করুন। তারপর employer Single Permit (EUR 600 তালিকাভুক্ত) বা Employment Licence।')], [MT_IDENTITA_FORM_N03, MT_IDENTITA_WORKING_RESIDING], { status: 'partly-verified' }),
    qa('funds', b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'), [b('Safe planning amount: at least about EUR 8,948 for 12 months (EUR 746/month, D-visa 75% calculation, estimate). Permit 60% formula is stated two ways with no single official euro figure and could require more — get the exact amount in writing before paying tuition.', 'নিরাপদ পরিকল্পনা-অঙ্ক: 12 মাসে অন্তত প্রায় EUR 8,948 (মাসে EUR 746, D-visa 75% হিসাব, estimate)। Permit-এর 60% সূত্র দুইভাবে বলা, একক অফিসিয়াল euro অঙ্ক নেই এবং বেশি লাগতে পারে — tuition দেওয়ার আগে সঠিক অঙ্ক লিখিতভাবে নিন।')], [MT_IDENTITA_EXTENSION_REQ, MT_DIER_MIN_WAGE], { status: 'partly-verified' }),
    qa('private', b('Is a private college offer safe?', 'Private college-এর offer কি নিরাপদ?'), [b('Only after you verify MFHEA institution licence + programme accreditation (MQF level, ECTS, validity) in the Malta Qualifications Database and Identità accepts it for the permit. MFHEA withdrew two licences in 2025; an advertised "Malta Campus" was warned not licensed in September 2026.', 'শুধু MFHEA institution licence + programme accreditation (MQF level, ECTS, validity) Malta Qualifications Database-এ যাচাই করে এবং Identità permit-এর জন্য গ্রহণ করে নিশ্চিত হলে। MFHEA 2025-এ দুটি licence তুলেছে; একটি বিজ্ঞাপিত "Malta Campus" September 2026-এ licensed নয় বলে সতর্ক করা হয়েছে।')], [MT_MFHEA_VERIFY, MT_MFHEA_LICENSED_LIST]),
    qa('bangladesh', b('What should a Bangladeshi student know?', 'Bangladesh-এর student-দের কী জানা দরকার?'), [b('Verified: D visa via VFS Dhaka Banani; HSC → UM Foundation, not direct; no Malta scholarship route found for a new Bangladeshi student. Not verified: exact permit funds euro figure, Bangladesh approval rate, MCAST HSC direct entry, UM October 2027 dates on the live page (429 on 14 Dec 2026) — each has an exact written question in this guide; do not guess.', 'যাচাই করা: D visa VFS Dhaka Banani দিয়ে; HSC → UM Foundation, সরাসরি নয়; নতুন Bangladeshi student-এর জন্য Malta scholarship পথ পাওয়া যায়নি। যাচাই হয়নি: permit funds-এর সঠিক euro অঙ্ক, Bangladesh অনুমোদনের হার, MCAST HSC সরাসরি ভর্তি, live page-এ UM October 2027 date (14 Dec 2026-এ 429) — প্রতিটির জন্য এই guide-এ হুবহু লিখিত প্রশ্ন আছে; অনুমান করবেন না।')], [MT_IDENTITA_BRANCHES, MT_UM_BANGLADESH], { status: 'partly-verified' }),
  ],
  life: [
    qa('arrival', b('What happens when you arrive?', 'পৌঁছানোর পর কী হয়?'), [b('Identità’s own FAQ says you apply online via the Expatriates Portal (Form CEA N.01) for your study residence permit, then attend in person only for biometrics and, once approved, to collect your eResidence card; if your course is longer than 3 months you must also complete a health screening with the Infectious Disease Prevention & Control Unit. Processing typically takes a few weeks, and you may legally remain in Malta while it is pending if you applied on time.', 'Identità-র নিজের FAQ বলে আপনি আপনার study residence permit-এর জন্য Expatriates Portal-এর মাধ্যমে অনলাইনে (Form CEA N.01) আবেদন করেন, তারপর শুধু biometrics-এর জন্য আর, অনুমোদিত হলে, eResidence card সংগ্রহ করতে সশরীরে উপস্থিত হন; আপনার course 3 মাসের বেশি হলে Infectious Disease Prevention & Control Unit-এর সাথে একটি health screening-ও সম্পন্ন করতে হয়। Processing সাধারণত কয়েক সপ্তাহ লাগে, আর সময়মতো আবেদন করলে অপেক্ষার সময় আপনি Malta-এ আইনগতভাবে থাকতে পারেন।')], [MT_IDENTITA_STUDY_FAQ]),
  ],
  documents: MT_DOCUMENTS,
  degrees: { bachelors: BACHELORS, masters: MASTERS, phd: PHD },
  factors: [
    { id: 'funds-to-show', kind: 'estimate', status: 'partly-verified', value: { min: 746, max: 746, unit: 'EUR/month D-visa funds calculation (75% of 2026 minimum wage; permit formula differs)', text: b('About EUR 746/month to show for the D visa (our calculation, estimate); residence-permit 60% formula has no single official euro figure.', 'D visa-র জন্য দেখাতে প্রায় মাসে EUR 746 (আমাদের হিসাব, estimate); residence-permit 60% সূত্রের একক অফিসিয়াল euro অঙ্ক নেই।') }, source: MT_IDENTITA_EXTENSION_REQ },
    { id: 'visa-fee', kind: 'fact', status: 'partly-verified', value: { min: 100, max: 150, unit: 'EUR student D visa + BDT 13,935/20,900 VFS Dhaka; permit EUR 50', text: b('Student D visa EUR 100 standard / EUR 150 extended plus VFS Dhaka BDT 13,935/20,900; study permit EUR 50.', 'Student D visa EUR 100 standard / EUR 150 extended, সঙ্গে VFS Dhaka BDT 13,935/20,900; study permit EUR 50।') }, source: MT_VFS_BD },
    { id: 'living-cost', kind: 'estimate', status: 'partly-verified', value: { min: 1360, max: 1630, unit: 'EUR/month shared-flat estimate (UM ranges)', text: b('About EUR 1,360–1,630/month living estimate, shared flat (UM ranges added, estimate).', 'থাকা-খাওয়া estimate প্রায় মাসে EUR 1,360–1,630, shared flat (UM range যোগ করে, estimate)।') }, source: MT_UM_LIVING_COSTS },
    { id: 'work-during-study', kind: 'fact', status: 'partly-verified', value: { min: 0, max: 20, unit: 'hours/week with Jobsplus licence; plan 0 for first 90 days', text: b('Up to 20 hours/week with a Jobsplus licence; start timing stated two ways, plan no income for first 90 days.', 'Jobsplus licence সহ সপ্তাহে 20 ঘণ্টা পর্যন্ত; শুরুর সময় দুইভাবে বলা, প্রথম 90 দিন আয় ছাড়া পরিকল্পনা করুন।') }, source: MT_IDENTITA_CVU_EMPLOYMENT },
    { id: 'post-study-stay', kind: 'fact', status: 'verified', value: { min: 9, max: 9, unit: 'months (one-time post-study job-search permit)', text: b('One-off 9-month post-study permit to search for a job or start a business (MQF Level 5+ graduates).', 'চাকরি খোঁজা বা ব্যবসা শুরুর জন্য একবারের 9-মাসের post-study permit (MQF Level 5+ গ্র্যাজুয়েট)।') }, source: MT_IDENTITA_FORM_N03 },
    { id: 'public-tuition', kind: 'estimate', status: 'verified', value: { min: 6500, max: 26000, unit: 'EUR/year (MCAST Bachelor’s year 1–2 to UM Medicine/Dental)', text: b('About EUR 6,500/year (MCAST Bachelor’s, final year no payment) to EUR 26,000/year (UM Medicine/Dental); UM arts/business Bachelor’s EUR 8,500/year.', 'প্রায় বছরে EUR 6,500 (MCAST Bachelor’s, শেষ বছরে payment নেই) থেকে EUR 26,000 (UM Medicine/Dental); UM arts/business Bachelor’s বছরে EUR 8,500।') }, source: MT_UM_FEES_NON_EU },
  ],
};
