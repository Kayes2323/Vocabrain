import type { Bilingual, SourceRef } from '@/lib/models';
import type { CountryGuide, DegreeGuide, GuideAnswer, GuideCost, GuideDocument, GuideKind, GuideStatus } from '@/lib/abroad/guides';
import {
  DK_AAU_FINANCE_FEES,
  DK_AU_DEADLINES,
  DK_AU_TUITION,
  DK_CBS_BACHELOR_ADMISSION,
  DK_CBS_MASTERS_ADMISSION,
  DK_DTU_DEADLINES,
  DK_DTU_ENGLISH,
  DK_DTU_FEES,
  DK_KU_BACHELOR,
  DK_KU_MASTERS_DEADLINES,
  DK_KU_SCHOLARSHIPS,
  DK_KU_TUITION,
  DK_LIFEINDENMARK_ARRIVE,
  DK_READ,
  DK_SID_SCHOLARSHIPS,
  DK_SID_TUITION,
  DK_SIRI_ACCOMPANYING_FAMILY,
  DK_SIRI_HIGHER_ED,
  DK_SIRI_NEW_RULES_2026,
  DK_CBS_OUTSIDE_EU,
  DK_LIFEINDENMARK_CARD,
  DK_RUC_BANGLADESH_HSC,
  DK_SID_LANGUAGE,
  DK_SIRI_ESTABLISHMENT_ABOLISHED,
  DK_SIRI_FEES,
  DK_SIRI_JOB_SEEKING,
  DK_SIRI_PHD,
  DK_SIRI_STUDY,
  DK_UM_DHAKA_RESIDENCE,
  DK_UM_DHAKA_WHERE,
  DK_UM_BANGLADESH,
  DK_UM_BANGLADESH_VISA,
} from './dk-sources';

/**
 * Denmark reading guide, researched on its own from Danish official
 * sources (New to Denmark / nyidanmark.dk — run by SIRI, the Danish Agency
 * for International Recruitment and Integration, under the Ministry of
 * Immigration and Integration — for the residence permit, work rights and
 * post-study job-seeking permit; the official "Study in Denmark" portal,
 * studyindenmark.dk, for tuition ranges and scholarships; the Danish
 * Ministry of Foreign Affairs' own Bangladesh mission page, um.dk; and
 * university pages). Nothing is taken from another country's guide.
 * Denmark IS an EU/EEA and full Schengen member — but a Bangladeshi
 * applicant is still a "third-country national" under Danish immigration
 * law, so Denmark's own national rules (not an EU-wide rule borrowed from
 * another member state's guide) apply throughout. Amounts stay in DKK/EUR,
 * the sources' own currencies, and are never converted into each other
 * beyond what the source itself states. It covers Bachelor's, Master's and
 * PhD study for Bangladeshi (non-EU/EEA) students.
 *
 * Important: SIRI’s own 30 September 2026 notice (read for this guide on
 * 2026-10-18, i.e. after the change took effect) states that new rules for
 * third-country students took effect on 1 October 2026. This guide is
 * written for an applicant applying ON OR AFTER that date — the rule that
 * applies going forward — and says plainly where the pre-1-October-2026
 * rule (which still governs anyone who already applied before that date)
 * was different.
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
  'The University of Copenhagen, DTU, Aarhus University, Copenhagen Business School and Aalborg University are not identical: each Danish public university sets its own tuition-fee rates per programme, its own application deadlines and its own admission requirements. Always check the exact programme on the institution’s own admissions page.',
  'University of Copenhagen, DTU, Aarhus University, Copenhagen Business School, আর Aalborg University একরকম না: প্রতিটি Danish public university প্রতি programme-এর জন্য নিজের tuition-fee rate, নিজের application deadline, আর নিজের ভর্তির শর্ত ঠিক করে। সবসময় প্রতিষ্ঠানের নিজের admissions page-এ সঠিক programme দেখে নিন।',
);

const EU_NOTE = b(
  'Denmark is an EU/EEA member and a full Schengen member — but Bangladesh is not an EU/EEA country, so a Bangladeshi applicant is still a "third-country national" under Danish immigration law and needs Denmark’s own residence (and work) permit as a student, applied for through SIRI, not a simplified EU-citizen process.',
  'Denmark EU/EEA-র সদস্য আর একটি পূর্ণ Schengen সদস্য — কিন্তু Bangladesh EU/EEA দেশ না, তাই একজন Bangladeshi আবেদনকারী Danish immigration আইনের অধীনে এখনো একজন "third-country national", আর তার SIRI-এর মাধ্যমে আবেদন করা Denmark-এর নিজের student residence (আর work) permit লাগে, কোনো সহজ EU-নাগরিক process না।',
);

const POST_1_OCT_NOTE = b(
  'SIRI’s own 30 September 2026 notice states new rules took effect on 1 October 2026: the date your application is submitted (not the date a decision is made) decides which rules apply to you. This guide describes the rule for applications submitted on or after 1 October 2026.',
  'SIRI-এর নিজের 30 September 2026-এর notice বলে নতুন নিয়ম 1 October 2026 থেকে কার্যকর হয়েছে: আপনার application জমা দেওয়ার তারিখ (সিদ্ধান্তের তারিখ না) ঠিক করে কোন নিয়ম আপনার জন্য প্রযোজ্য। এই guide 1 October 2026 বা তারপর জমা দেওয়া application-এর জন্য নিয়ম বর্ণনা করে।',
);

// ------------------------------------------------------------------ shared answers

const visaRequired = (id: string) =>
  qa(
    id,
    b('Does a Bangladeshi student need a residence permit to study in Denmark?', 'Bangladesh-এর student-দের Denmark-এ পড়তে residence permit লাগে কি?'),
    [
      b(
        'Yes. SIRI’s own page states that if you have been admitted to a higher educational programme in Denmark — an academy profession, professional bachelor’s, bachelor’s, part-time master’s or master’s degree programme, including an Erasmus Mundus, Erasmus+ or Nordic Master joint programme with a Danish degree — you can be granted a residence and work permit as a student, applied for through SIRI (the Danish Agency for International Recruitment and Integration). You must be studying full-time; a permit cannot be granted to study part-time.',
        'হ্যাঁ। SIRI-এর নিজের page বলে, আপনি যদি Denmark-এ একটি higher educational programme-এ ভর্তি হয়ে থাকেন — একটি academy profession, professional bachelor\'s, bachelor\'s, part-time master\'s, বা master\'s degree programme, Erasmus Mundus, Erasmus+, বা Nordic Master joint programme সহ যা Danish degree দেয় — তাহলে আপনি SIRI (Danish Agency for International Recruitment and Integration)-এর মাধ্যমে আবেদন করা একটি student residence আর work permit পেতে পারেন। আপনাকে পূর্ণ-কালীন পড়তে হবে; part-time পড়ার জন্য permit দেওয়া হয় না।',
      ),
      EU_NOTE,
    ],
    [DK_SIRI_STUDY, DK_SIRI_HIGHER_ED],
    { allDegrees: true },
  );

const visaProcess = (id: string) =>
  qa(
    id,
    b('How does the application work, and how long does it take?', 'Application কীভাবে কাজ করে, আর কত সময় লাগে?'),
    [
      b(
        'SIRI’s own page states the normal processing time is 2 months, extended to up to 3 months if further information is needed, with a processing fee of DKK 3,060. Your educational institution completes its own part of the two-part application form first; you then complete yours (online via the ST1 form, or on paper). You must create a case-order ID and pay the fee before submitting, have your biometric features (facial photo and fingerprints) recorded within 14 days of an online submission, and — if applying from outside Denmark — submit at a Danish diplomatic mission or application centre in your country of residence.',
        'SIRI-এর নিজের page বলে স্বাভাবিক processing time 2 মাস, আরো information লাগলে 3 মাস পর্যন্ত বাড়ে, সঙ্গে একটি processing fee DKK 3,060। আপনার educational institution প্রথমে দুই-ভাগের application form-এর নিজের ভাগ সম্পূর্ণ করে; তারপর আপনি আপনার ভাগ সম্পূর্ণ করেন (অনলাইনে ST1 form দিয়ে, বা কাগজে)। জমা দেওয়ার আগে আপনাকে একটি case-order ID তৈরি করতে হয় আর fee পরিশোধ করতে হয়, online submission-এর 14 দিনের মধ্যে আপনার biometric feature (facial photo আর fingerprint) রেকর্ড করতে হয়, আর — Denmark-এর বাইরে থেকে আবেদন করলে — আপনার বসবাসের দেশে একটি Danish diplomatic mission বা application centre-এ জমা দিতে হয়।',
      ),
      b(
        'From Bangladesh, biometrics are given in Dhaka: the Embassy has commissioned VFS Global to run the Denmark Visa Application Centre there. But the official pages disagree on the address — the visa page gives Borak Mehnur, Level 7, 51/B Kemal Ataturk Avenue, Banani, Dhaka 1213 (Sunday–Thursday 9am–2pm, a VFS service fee is charged, you must appear in person), while the residence-permit page still shows the old Delta Life Tower, Gulshan North address; a 2024 relocation notice supports Borak Mehnur as the new address. Safe order — what you do now: (1) BEFORE submitting online or paying anything in Dhaka, ask the Embassy/VFS in writing or by phone, word for word: “For a SIRI student residence permit (ST1), where do I record biometrics in Dhaka — Borak Mehnur, Banani or Delta Life Tower, Gulshan? Is an appointment required? What is the exact Embassy submission fee and VFS service fee in taka, and how do I pay?” (2) Only then submit online and record biometrics within 14 days at the confirmed address. The Embassy+VFS amounts are not published on the Dhaka pages, so your total permit cost cannot be finished until that answer arrives — known part is only the DKK 3,060 SIRI fee. Do not go to the old address on an agent’s word.',
        'Bangladesh থেকে biometrics ঢাকাতেই দিতে হয়: Embassy VFS Global-কে Denmark Visa Application Centre চালাতে দিয়েছে। কিন্তু অফিসিয়াল page দুটো ঠিকানায় একমত নয় — visa page দেয় Borak Mehnur, Level 7, 51/B Kemal Ataturk Avenue, Banani, Dhaka 1213 (রবি–বৃহস্পতি সকাল 9টা–দুপুর 2টা, VFS service fee আছে, সশরীরে যেতে হয়), অথচ residence-permit page এখনো পুরনো Delta Life Tower, Gulshan North ঠিকানা দেখায়; 2024-এর relocation notice Borak Mehnur-কেই নতুন ঠিকানা বলে। নিরাপদ ক্রম — আপনি এখন যা করবেন: (১) online জমা বা ঢাকায় কোনো টাকা দেওয়ার আগে Embassy/VFS-কে লিখিতভাবে বা ফোনে হুবহু জিজ্ঞেস করুন: “For a SIRI student residence permit (ST1), where do I record biometrics in Dhaka — Borak Mehnur, Banani or Delta Life Tower, Gulshan? Is an appointment required? What is the exact Embassy submission fee and VFS service fee in taka, and how do I pay?” (২) তারপরই online জমা দিয়ে নিশ্চিত ঠিকানায় 14 দিনের মধ্যে biometrics দিন। Embassy+VFS অঙ্ক Dhaka page-এ প্রকাশিত নয়, তাই সেই উত্তর না আসা পর্যন্ত permit-এর মোট খরচ হিসাব শেষ করা যায় না — জানা অংশ শুধু DKK 3,060 SIRI fee। Agent-এর কথায় পুরনো ঠিকানায় যাবেন না।',
      ),
    ],
    [DK_SIRI_HIGHER_ED, DK_UM_DHAKA_WHERE, DK_UM_DHAKA_RESIDENCE],
    { allDegrees: true, status: 'partly-verified', discrepancy: b('Official um.dk pages give two different VFS Dhaka addresses: Borak Mehnur, Banani (visa page, supported by the 2024 relocation notice) and Delta Life Tower, Gulshan North (residence-permit page). Confirm the current address before you go.', 'অফিসিয়াল um.dk page দুটি আলাদা VFS Dhaka ঠিকানা দেয়: Borak Mehnur, Banani (visa page, 2024 relocation notice সমর্থন করে) আর Delta Life Tower, Gulshan North (residence-permit page)। যাওয়ার আগে বর্তমান ঠিকানা নিশ্চিত করুন।') },
  );

const funds = (id: string) =>
  qa(
    id,
    b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'),
    [
      b(
        'SIRI’s own page gives a specific figure: you have sufficient funds if your disposable amount corresponds to DKK 7,426 per month (2026 level), multiplied by the number of months you will study, up to a maximum of DKK 89,112 for 12 months or more. Accepted proof is a bank statement (no more than 30 days old, in your own name, showing balance and currency) or documentation that a scholarship or student loan granted to you covers the same monthly amount — SIRI’s own page explicitly does not accept restricted stocks, bonds, an investment portfolio, or a statement in someone else’s name (e.g. a parent’s). If you have already paid your first semester’s tuition fee, that payment itself is accepted as proof of sufficient funds, with no further documentation needed. What you do now: most fee-paying students should plan to pay the first semester (many universities now require the whole first year upfront) and use that receipt, instead of parking DKK 89,112 in your own name — but keep living money separately, because the receipt does not pay your rent. Fees and this amount are regulated every 1 January, so recheck the 2027 level before applying in 2027.',
        'SIRI-এর নিজের page একটি নির্দিষ্ট সংখ্যা দেয়: আপনার disposable amount মাসে DKK 7,426 (2026 level)-এর সমান হলে আপনার যথেষ্ট funds আছে, আপনার পড়ার মাসের সংখ্যা দিয়ে গুণ করে, 12 মাস বা তার বেশির জন্য সর্বোচ্চ DKK 89,112 পর্যন্ত। গ্রহণযোগ্য প্রমাণ একটি bank statement (30 দিনের বেশি পুরনো না, আপনার নিজের নামে, balance আর currency দেখায়) বা একটি scholarship বা student loan-এর documentation যা আপনাকে দেওয়া হয়েছে আর একই মাসিক পরিমাণ কভার করে — SIRI-এর নিজের page স্পষ্টভাবে restricted stock, bond, investment portfolio, বা অন্য কারো (যেমন বাবা-মা) নামে statement গ্রহণ করে না। আপনি যদি আপনার প্রথম semester-এর tuition fee আগেই পরিশোধ করে থাকেন, সেই পরিশোধই যথেষ্ট funds-এর প্রমাণ হিসেবে গ্রহণ করা হয়, আর কোনো documentation লাগে না। আপনি এখন যা করবেন: অধিকাংশ fee-paying student-এর পরিকল্পনা হওয়া উচিত প্রথম semester পরিশোধ করে (অনেক university এখন পুরো প্রথম বছর আগাম চায়) সেই receipt ব্যবহার করা, নিজের নামে DKK 89,112 আটকে রাখার বদলে — কিন্তু থাকা-খাওয়ার টাকা আলাদা রাখুন, কারণ receipt আপনার ভাড়া দেয় না। Fee আর এই অঙ্ক প্রতি 1 January বদলায়, তাই 2027-এ আবেদনের আগে 2027 level আবার দেখুন।',
      ),
    ],
    [DK_SIRI_HIGHER_ED],
    { allDegrees: true },
  );

const insurance = (id: string) =>
  qa(
    id,
    b('Is health insurance compulsory, and how do you get it?', 'Health insurance কি বাধ্যতামূলক, আর কীভাবে পাওয়া যায়?'),
    [
      b(
        'Not a separate private-insurance requirement once you are properly registered: Aarhus University’s own page states plainly that once you have a Danish CPR number, health insurance is covered by the Danish state, and Lifeindenmark.dk (the official portal SIRI itself links students to) states the health insurance card — "the yellow card" — is issued when you register for a CPR number with Citizen Service in your municipality or an International Citizen Service centre. SIRI’s own page does not describe a separate compulsory pre-entry travel-health-insurance product for students the way some other countries’ guides do, but you should budget for the period before your CPR registration is complete, and arrange your own cover for that gap.',
        'নিজে একটি আলাদা private-insurance শর্ত না, একবার আপনি ঠিকভাবে register করলে: Aarhus University-র নিজের page স্পষ্টভাবে বলে একবার আপনার একটি Danish CPR number থাকলে, health insurance Danish state কভার করে, আর Lifeindenmark.dk (SIRI নিজেই student-দের যে official portal-এ link করে) বলে health insurance card — "the yellow card" — আপনার municipality-র Citizen Service বা একটি International Citizen Service centre-এ CPR number-এর জন্য register করলে ইস্যু হয়। SIRI-এর নিজের page student-দের জন্য একটি আলাদা বাধ্যতামূলক pre-entry travel-health-insurance পণ্যের কথা বলে না যেভাবে অন্য কিছু দেশের guide বলে, কিন্তু আপনার CPR registration সম্পূর্ণ হওয়ার আগের সময়ের জন্য বাজেট রাখা উচিত, আর সেই সময়ের জন্য নিজের cover ব্যবস্থা করা উচিত।',
      ),
    ],
    [DK_LIFEINDENMARK_ARRIVE, DK_SIRI_HIGHER_ED],
    { allDegrees: true, status: 'partly-verified' },
  );

const work = (id: string) =>
  qa(
    id,
    b('Can you work while studying in Denmark, and how many hours?', 'Denmark-এ পড়ার পাশাপাশি কাজ করা যায় কি, আর কত ঘণ্টা?'),
    [
      b(
        'It depends on your programme. SIRI’s own page states that a student in a state-approved higher educational programme is granted a limited work permit together with the residence permit, allowing 90 hours per month during the normal study period (September to May) and full-time work in June, July and August — working more hours than this is treated as illegal work and can lead to a warning, a fine, or revocation of your residence permit. If you are instead enrolled in a non-state-approved programme and you applied for your residence permit on or after 2 May 2025, SIRI’s own page states you will not be granted a limited work permit at all and therefore have no right to work — so always confirm your programme’s state-approval status before counting on any work income. There is no official 110-hours rule — SIRI still states 90. A mandatory internship in your programme carries a full-time work permit for its duration, and unpaid voluntary work for a non-profit does not count towards the 90 hours. What you do now: get the programme’s state-approval in writing from the university before you pay any fee, and never budget tuition on part-time work.',
        'এটা নির্ভর করে আপনার programme-এর উপর। SIRI-এর নিজের page বলে একটি state-approved higher educational programme-এর student-কে residence permit-এর সঙ্গে একটি limited work permit দেওয়া হয়, যা স্বাভাবিক পড়ার সময় (September থেকে May) সপ্তাহে না, মাসে 90 ঘণ্টা কাজের অনুমতি দেয়, আর June, July, আর August মাসে full-time কাজের অনুমতি দেয় — এর বেশি কাজ করা illegal work হিসেবে গণ্য হয় আর warning, fine, বা আপনার residence permit বাতিল হতে পারে। আপনি যদি একটি non-state-approved programme-এ ভর্তি হয়ে থাকেন আর 2 May 2025 বা তার পরে আপনার residence permit-এর জন্য আবেদন করে থাকেন, SIRI-এর নিজের page বলে আপনাকে কোনো limited work permit দেওয়া হবে না, তাই আপনার কাজ করার অধিকার থাকবে না — তাই কোনো কাজের আয়ের উপর নির্ভর করার আগে সবসময় আপনার programme-এর state-approval status নিশ্চিত করুন। অফিসিয়াল 110 ঘণ্টার কোনো নিয়ম নেই — SIRI এখনো 90-ই বলে। Programme-এর বাধ্যতামূলক internship-এ সেই সময়ের জন্য full-time work permit থাকে, আর non-profit-এ unpaid voluntary কাজ 90 ঘণ্টায় গোনা হয় না। আপনি এখন যা করবেন: কোনো fee দেওয়ার আগে university থেকে programme-এর state-approval লিখিতভাবে নিন, আর part-time কাজের ওপর tuition-এর বাজেট করবেন না।',
      ),
    ],
    [DK_SIRI_HIGHER_ED],
    { allDegrees: true },
  );

const after = (id: string) =>
  qa(
    id,
    b('Can you stay in Denmark to look for work after graduating?', 'পড়া শেষে কাজ খোঁজার জন্য Denmark-এ থাকা যায়?'),
    [
      b(
        'Yes, through a "job seeking permit" — but exactly how long depends on when you apply and your degree level, and the rule changed on 1 October 2026. SIRI’s own page states that if you obtain a Danish academy profession degree, professional bachelor’s, bachelor’s, part-time master’s or master’s degree (or a master’s for working professionals) in a state-approved programme and you applied for your residence permit on or after 1 October 2026, the length depends on your degree type (SIRI’s job-seeking page, read 14 December 2026): a state-approved professional bachelor’s, bachelor’s, part-time master’s or master’s generally gives a 1-year job-seeking permit; 6 months is for an academy profession (AP/business academy) degree, a master’s for working professionals, educational-attachment/change-of-education cases, and non-state-approved programmes applied for before 2 May 2025. So a normal bachelor’s/master’s graduate applying now plans on 1 year, not 6 months. SIRI’s own 30 September 2026 notice confirms this is a reduction from the previous 3-year permit, which still applies only to students who applied before 1 October 2026. PhD students are not affected by the change at all and are still generally granted a 3-year job-seeking permit regardless of when they applied. The job-seeking permit carries the same work rights as during study (90 hours/month, full-time in June–August), and if you receive a job offer you can apply for a new residence and work permit based on that job. The old Establishment Card scheme was abolished on 1 April 2023, so do not plan around it. What you do now: plan your job search inside 1 year for a normal bachelor’s/master’s (6 months only for the AP/working-professionals routes above), not three years. If your programme type is unclear, ask SIRI in writing: “My programme is [name/degree type], state-approved, and I applied for my student residence permit on [date]. Will my job-seeking permit be 6 months or 1 year?”',
        'হ্যাঁ, একটি "job seeking permit"-এর মাধ্যমে — কিন্তু ঠিক কত দিন তা নির্ভর করে আপনি কখন আবেদন করেন আর আপনার degree level-এর উপর, আর নিয়মটা 1 October 2026-এ পরিবর্তিত হয়েছে। SIRI-এর নিজের page বলে আপনি যদি একটি state-approved programme-এ Danish academy profession degree, professional bachelor\'s, bachelor\'s, part-time master\'s, বা master\'s degree (বা working professional-দের জন্য master\'s) পান আর 1 October 2026 বা তার পরে আপনার residence permit-এর জন্য আবেদন করে থাকেন, মেয়াদ নির্ভর করে আপনার degree-র ধরনের উপর (SIRI-র job-seeking page, 14 December 2026-এ পড়া): state-approved professional bachelor’s, bachelor’s, part-time master’s বা master’s-এ সাধারণত 1 বছরের job-seeking permit; 6 মাস হলো academy profession (AP/business academy) degree, working professional-দের master’s, educational-attachment/change-of-education case, আর 2 May 2025-এর আগে আবেদন করা non-state-approved programme-এর জন্য। অর্থাৎ এখন আবেদন করা সাধারণ bachelor’s/master’s গ্র্যাজুয়েট 6 মাস নয়, 1 বছর ধরে পরিকল্পনা করবেন। SIRI-এর নিজের 30 September 2026-এর notice নিশ্চিত করে এটা আগের 3-year permit থেকে কমানো, যা এখনো শুধু 1 October 2026-এর আগে আবেদন করা student-দের জন্য প্রযোজ্য। PhD student-রা এই পরিবর্তনে প্রভাবিত হন না, তারা কখন আবেদন করেছেন তা নির্বিশেষে এখনো সাধারণত একটি 3-year job-seeking permit পান। Job-seeking permit পড়ার সময়ের মতোই একই কাজের অধিকার দেয় (মাসে 90 ঘণ্টা, June–August-এ full-time), আর একটি চাকরির offer পেলে আপনি সেই চাকরির ভিত্তিতে একটি নতুন residence আর work permit-এর জন্য আবেদন করতে পারেন। পুরনো Establishment Card scheme 1 April 2023-এ বাতিল হয়েছে, তাই ওটা ধরে পরিকল্পনা করবেন না। আপনি এখন যা করবেন: সাধারণ bachelor’s/master’s-এ চাকরি খোঁজার পরিকল্পনা 1 বছরের মধ্যে করুন (6 মাস শুধু উপরের AP/working-professionals পথে), তিন বছর ধরে নয়। আপনার programme-এর ধরন অস্পষ্ট হলে SIRI-কে লিখিতভাবে জিজ্ঞেস করুন: “My programme is [name/degree type], state-approved, and I applied for my student residence permit on [date]. Will my job-seeking permit be 6 months or 1 year?”',
      ),
      POST_1_OCT_NOTE,
    ],
    [DK_SIRI_HIGHER_ED, DK_SIRI_NEW_RULES_2026, DK_SIRI_JOB_SEEKING, DK_SIRI_ESTABLISHMENT_ABOLISHED],
  );

const scholarships = (id: string) =>
  qa(
    id,
    b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'),
    [
      b(
        'Denmark does not run a single, centrally-administered full-degree scheme that names Bangladesh the way Hungary’s Stipendium Hungaricum does. Study in Denmark’s own "Scholarships" page and the universities’ own scholarship pages, read for this guide, describe the "Danish Government Scholarship" as a limited number of government-funded scholarships each Danish university receives per year for highly qualified non-EU/EEA/Swiss full-degree applicants — awarded as a full or partial tuition-fee waiver and/or a living-cost grant, administered entirely by the individual university, with no separate scholarship application (every eligible non-EU/EEA applicant is automatically considered). Aalborg University’s own page states it awards only "approximately 15" of these a year and advises applicants not to count on receiving one; the University of Copenhagen offers full tuition waivers plus DKK 11,225 per month for 22 months (2026 level, master’s only), and CBS grants about 20–25 a year. What you do now: apply by the 15 January non-EU deadline so you are considered, but budget as if you will pay full tuition. No official page read for this guide names Bangladesh individually as an eligible or targeted country.',
        'Hungary-র Stipendium Hungaricum-এর মতো Bangladesh-কে নাম দেওয়া একটি একক, কেন্দ্রীয়ভাবে পরিচালিত full-degree scheme Denmark চালায় না। Study in Denmark-এর নিজের "Scholarships" page আর universities-এর নিজের scholarship page, এই guide-এর জন্য পড়া, "Danish Government Scholarship"-কে প্রতি বছর প্রতিটি Danish university-র পাওয়া সীমিত সংখ্যক government-funded scholarship হিসেবে বর্ণনা করে, highly qualified non-EU/EEA/Swiss full-degree আবেদনকারীদের জন্য — একটি full বা partial tuition-fee waiver আর/বা একটি living-cost grant হিসেবে দেওয়া হয়, সম্পূর্ণভাবে individual university দ্বারা পরিচালিত, কোনো আলাদা scholarship application ছাড়াই (প্রতিটি যোগ্য non-EU/EEA আবেদনকারী স্বয়ংক্রিয়ভাবে বিবেচিত হয়)। Aalborg University-র নিজের page বলে তারা বছরে শুধু "প্রায় 15"টা দেয় আর আবেদনকারীদের এটা পাওয়ার উপর নির্ভর না করার পরামর্শ দেয়; University of Copenhagen full tuition waiver-এর সঙ্গে 22 মাস মাসে DKK 11,225 দেয় (2026 level, শুধু master’s), আর CBS বছরে প্রায় 20–25টা দেয়। আপনি এখন যা করবেন: বিবেচিত হতে 15 January non-EU deadline-এর মধ্যে আবেদন করুন, কিন্তু বাজেট করুন পুরো tuition নিজে দেবেন ধরে। এই guide-এর জন্য পড়া কোনো official page Bangladesh-কে আলাদাভাবে একটি যোগ্য বা লক্ষ্য করা দেশ হিসেবে নাম দেয়নি।',
      ),
    ],
    [DK_SID_SCHOLARSHIPS, DK_KU_SCHOLARSHIPS, DK_AAU_FINANCE_FEES, DK_CBS_OUTSIDE_EU],
    { status: 'partly-verified', kind: 'guidance' },
  );

// ------------------------------------------------------------------ documents

const AUTHORITY = b('SIRI (the Danish Agency for International Recruitment and Integration), via a Danish diplomatic mission or application centre in your country of residence (for Bangladesh, biometrics in Dhaka at the VFS Global Denmark Visa Application Centre — confirm the current address, official pages disagree), or in Denmark if you are already residing there legally.', 'SIRI (Danish Agency for International Recruitment and Integration), আপনার বসবাসের দেশে একটি Danish diplomatic mission বা application centre-এর মাধ্যমে (Bangladesh-এর জন্য, ঢাকায় VFS Global Denmark Visa Application Centre-এ biometrics — বর্তমান ঠিকানা নিশ্চিত করুন, অফিসিয়াল page একমত নয়), বা আপনি যদি Denmark-এ আইনগতভাবে থাকেন তাহলে সরাসরি Denmark-এ।');

export const DK_DOCUMENTS: GuideDocument[] = [
  {
    id: 'passport',
    name: b('Valid passport (all pages, including empty ones)', 'Valid passport (সব পাতা, খালি পাতাসহ)'),
    why: b('SIRI’s own checklist for the higher-education residence permit lists a copy of all pages of your passport — including every empty page and the front and back cover — among the documents to gather before applying.', 'Higher-education residence permit-এর জন্য SIRI-এর নিজের checklist আবেদনের আগে সংগ্রহ করার document-এর মধ্যে আপনার passport-এর সব পাতার একটি কপি — প্রতিটি খালি পাতা আর সামনে-পিছনের cover সহ — তালিকাভুক্ত করে।'),
    who: AUTHORITY,
    when: b('With the application; your permit cannot be valid beyond 3 months before your passport expires.', 'Application-এর সঙ্গে; আপনার passport-এর মেয়াদ শেষ হওয়ার 3 মাস আগের পরে আপনার permit valid থাকতে পারে না।'),
    where: b('Submitted online with your ST1 application, or on paper at the Danish mission/SIRI branch office.', 'ST1 application-এর সঙ্গে অনলাইনে, বা কাগজে Danish mission/SIRI branch office-এ জমা দিতে হয়।'),
    prepare: b('Keep it valid well beyond your intended stay, since a short-validity passport shortens your residence permit’s validity too.', 'প্রত্যাশিত থাকার সময়ের চেয়ে বেশ বেশি valid রাখুন, কারণ কম-মেয়াদি passport আপনার residence permit-এর মেয়াদও কমিয়ে দেয়।'),
    groups: ['general', 'visa'],
    sources: [DK_SIRI_HIGHER_ED],
  },
  {
    id: 'admission',
    name: b('Confirmation of admission to a higher educational programme', 'একটি higher educational programme-এ ভর্তির confirmation'),
    why: b('Proof of the purpose of residence: you must be admitted to a higher educational programme or a qualifying preparatory course at an institution that is state-approved or has a valid advisory statement from the Accreditation Council / EVA before applying.', 'থাকার উদ্দেশ্যের প্রমাণ: আবেদনের আগে আপনাকে একটি state-approved বা Accreditation Council/EVA-র থেকে valid advisory statement থাকা institution-এর একটি higher educational programme বা যোগ্য preparatory course-এ ভর্তি হতে হবে।'),
    who: b('The Danish educational institution you applied to — it completes its own part of the two-part application form first.', 'যে Danish educational institution-এ আবেদন করেছেন — তারা দুই-ভাগের application form-এর নিজের ভাগ প্রথমে সম্পূর্ণ করে।'),
    when: b('After admission, before you complete your own part of the residence-permit application.', 'ভর্তির পর, residence-permit application-এর নিজের ভাগ সম্পূর্ণ করার আগে।'),
    where: b('The institution’s part is completed in the ST1 online system; you are notified by email to complete yours.', 'Institution-এর ভাগ ST1 online system-এ সম্পূর্ণ করা হয়; আপনার ভাগ সম্পূর্ণ করতে ইমেইলে জানানো হয়।'),
    prepare: b('Make sure the institution uses the same email address you plan to register with, or you will not be able to access your part of the application.', 'নিশ্চিত করুন institution যে email address ব্যবহার করে তা আপনি যে address দিয়ে register করবেন তার সাথে একই, না হলে আপনি application-এর নিজের ভাগ access করতে পারবেন না।'),
    groups: ['general', 'program', 'visa'],
    sources: [DK_SIRI_HIGHER_ED],
  },
  {
    id: 'funds',
    name: b('Proof of sufficient funds', 'যথেষ্ট funds-এর প্রমাণ'),
    why: b('SIRI’s own page requires a disposable amount of DKK 7,426 per month (2026 level), up to a maximum of DKK 89,112 for 12 months or more, shown by a bank statement no more than 30 days old (in your own name), or documentation that a scholarship or student loan covers the same amount — or your first semester’s tuition-fee payment itself, which is accepted in place of this document.', 'SIRI-এর নিজের page মাসে DKK 7,426 (2026 level) disposable amount চায়, 12 মাস বা তার বেশির জন্য সর্বোচ্চ DKK 89,112 পর্যন্ত, 30 দিনের বেশি পুরনো না এমন একটি bank statement দিয়ে (আপনার নিজের নামে), বা একটি scholarship বা student loan একই পরিমাণ কভার করে এমন documentation দিয়ে দেখাতে হয় — বা আপনার প্রথম semester-এর tuition-fee payment নিজেই, যা এই document-এর বদলে গ্রহণ করা হয়।'),
    who: AUTHORITY,
    when: b('With the application.', 'Application-এর সঙ্গে।'),
    where: b('Uploaded with your ST1 application.', 'আপনার ST1 application-এর সঙ্গে upload করতে হয়।'),
    prepare: b('SIRI explicitly does not accept restricted stocks, bonds, an investment portfolio, or a bank statement in someone else’s name (e.g. a parent’s) as proof.', 'SIRI স্পষ্টভাবে restricted stock, bond, investment portfolio, বা অন্য কারো (যেমন বাবা-মা) নামে bank statement প্রমাণ হিসেবে গ্রহণ করে না।'),
    groups: ['visa', 'bangladesh'],
    sources: [DK_SIRI_HIGHER_ED],
  },
  {
    id: 'biometrics',
    name: b('Biometric features (facial photo and fingerprints)', 'Biometric feature (facial photo আর fingerprint)'),
    why: b('SIRI’s own page states every applicant must have their biometric features recorded; refusing this means the application is not processed at all.', 'SIRI-এর নিজের page বলে প্রতিটি আবেদনকারীর biometric feature রেকর্ড করতে হয়; এটা না করলে application মোটেও প্রক্রিয়া করা হয় না।'),
    who: b('A Danish diplomatic mission or application centre abroad (for Bangladesh, the VFS Global Denmark Visa Application Centre in Dhaka — confirm whether Borak Mehnur, Banani or the old Delta Life Tower address currently takes residence-permit biometrics), or a SIRI branch office if applying from within Denmark.', 'বিদেশে একটি Danish diplomatic mission বা application centre (Bangladesh-এর জন্য ঢাকায় VFS Global Denmark Visa Application Centre — Borak Mehnur, Banani নাকি পুরনো Delta Life Tower ঠিকানায় এখন residence-permit biometrics হয় নিশ্চিত করুন), বা Denmark-এর ভিতর থেকে আবেদন করলে একটি SIRI branch office।'),
    when: b('Within 14 days of an online application, or at submission if using the paper form.', 'একটি online application-এর 14 দিনের মধ্যে, বা paper form ব্যবহার করলে জমা দেওয়ার সময়।'),
    where: b('Book an appointment at the relevant mission/branch office in advance.', 'সংশ্লিষ্ট mission/branch office-এ আগে থেকে appointment বুক করুন।'),
    prepare: b('If you cannot book an appointment within the 14-day window, email SIRI with your scheduled date to avoid rejection.', '14 দিনের সময়ের মধ্যে appointment বুক করতে না পারলে, আবেদন বাতিল এড়াতে আপনার নির্ধারিত তারিখ জানিয়ে SIRI-কে ইমেইল করুন।'),
    groups: ['visa'],
    sources: [DK_SIRI_HIGHER_ED],
  },
  {
    id: 'cpr-health-card',
    name: b('CPR registration and the health insurance card ("the yellow card")', 'CPR registration আর health insurance card ("the yellow card")'),
    why: b('Lifeindenmark.dk states the health insurance card is issued once you register for a CPR number with your municipality’s Citizen Service (or an International Citizen Service centre) — Aarhus University’s own page confirms that once you have a CPR number, health insurance is covered by the Danish state.', 'Lifeindenmark.dk বলে আপনার municipality-র Citizen Service (বা একটি International Citizen Service centre)-এ CPR number-এর জন্য register করলেই health insurance card ইস্যু হয় — Aarhus University-র নিজের page নিশ্চিত করে একবার আপনার CPR number থাকলে health insurance Danish state কভার করে।'),
    who: b('Your municipality’s Citizen Service / International Citizen Service centre.', 'আপনার municipality-র Citizen Service / International Citizen Service centre।'),
    when: b('As soon as possible after arrival in Denmark.', 'Denmark-এ পৌঁছানোর পর যত দ্রুত সম্ভব।'),
    where: b('In person at the relevant centre, with your residence permit and accommodation details.', 'সংশ্লিষ্ট centre-এ ব্যক্তিগতভাবে, আপনার residence permit আর accommodation details সহ।'),
    prepare: b('Budget for the gap between arrival and your CPR registration being complete, since state-covered health insurance only begins once you have a CPR number.', 'পৌঁছানো আর আপনার CPR registration সম্পূর্ণ হওয়ার মধ্যকার ফাঁকের জন্য বাজেট রাখুন, কারণ state-covered health insurance আপনার CPR number হওয়ার পরই শুরু হয়।'),
    groups: ['visa', 'arrival'],
    sources: [DK_LIFEINDENMARK_ARRIVE],
  },
];

// ------------------------------------------------------------------ costs (source's own currency, never converted)

const VISA_FEE_COST: GuideCost = { id: 'residence-permit-fee', label: b('Residence-permit processing fee (SIRI)', 'Residence-permit processing fee (SIRI)'), value: b('DKK 3,060, charged by SIRI to process the higher-education residence and work permit application.', 'SIRI higher-education residence আর work permit application প্রক্রিয়া করার জন্য DKK 3,060 চার্জ করে।'), amount: { value: 3060, currency: 'DKK', period: 'one-time' }, source: DK_SIRI_HIGHER_ED };
const FUNDS_COST: GuideCost = { id: 'funds-to-show', label: b('Funds to show per month', 'মাসে যত টাকা দেখাতে হয়'), value: b('DKK 7,426 per month (2026 level), up to a maximum of DKK 89,112 for 12 months or more of study.', 'মাসে DKK 7,426 (2026 level), 12 মাস বা তার বেশি পড়ার জন্য সর্বোচ্চ DKK 89,112 পর্যন্ত।'), amount: { value: 7426, currency: 'DKK', period: 'month' }, source: DK_SIRI_HIGHER_ED };
const TUITION_RANGE: GuideCost = { id: 'full-degree-tuition-range', label: b('Annual tuition, full-degree non-EU/EEA students (country-wide range)', 'বছরে Tuition, non-EU/EEA full-degree student (দেশব্যাপী range)'), value: b('Study in Denmark’s own page gives USD 8,000–21,000 / EUR 6,000–16,000 (DKK 45,000–120,000) per year for full-degree students — the page itself says to contact the institution for exact fees, since actual tuition varies widely by university and programme.', 'Study in Denmark-এর নিজের page full-degree student-দের জন্য বছরে USD 8,000–21,000 / EUR 6,000–16,000 (DKK 45,000–120,000) দেয় — page নিজেই সঠিক fee-র জন্য institution-এর সাথে যোগাযোগ করতে বলে, কারণ আসল tuition university আর programme অনুযায়ী ব্যাপকভাবে আলাদা হয়।'), amount: { value: 6000, max: 16000, currency: 'EUR', period: 'year' }, source: DK_SID_TUITION };
const FIRST_YEAR_MASTER: GuideCost = { id: 'first-year-master-copenhagen', label: b('First year total, Master’s in Copenhagen example (estimate)', 'প্রথম বছর মোট, Copenhagen-এ Master’s উদাহরণ (estimate)'), value: b('DTU/CBS tuition EUR 16,000/year + application fee EUR 150–200 + Copenhagen living estimate EUR 1,280–1,800/month (EUR 15,360–21,600/year) = about EUR 31,510–37,800, plus the DKK 3,060 SIRI fee separately. Not included (unknown/separate): Dhaka Embassy submission fee + VFS service fee — amount NOT published on the official Dhaka pages, ask VFS/Embassy the exact taka amount before submitting (see visa answer) — plus flight, housing deposit and prepaid rent. The DKK 89,112 funds proof is not an extra cost added to it.', 'DTU/CBS tuition বছরে EUR 16,000 + application fee EUR 150–200 + Copenhagen থাকা-খাওয়ার estimate মাসে EUR 1,280–1,800 (বছরে EUR 15,360–21,600) = প্রায় EUR 31,510–37,800, সঙ্গে DKK 3,060 SIRI fee আলাদা। এর বাইরে (অজানা/আলাদা): ঢাকায় Embassy submission fee + VFS service fee — অঙ্ক অফিসিয়াল Dhaka page-এ প্রকাশিত নয়, জমার আগে VFS/Embassy-কে টাকায় সঠিক অঙ্ক জিজ্ঞেস করুন (visa উত্তর দেখুন) — সঙ্গে বিমান, বাসার deposit ও আগাম ভাড়া। DKK 89,112 দেখানো প্রমাণ, বাড়তি খরচ নয়।'), status: 'partly-verified', source: DK_KU_TUITION };
const FIRST_YEAR_BACHELOR: GuideCost = { id: 'first-year-bachelor-cbs', label: b('First year total, Bachelor’s example (estimate)', 'প্রথম বছর মোট, Bachelor’s উদাহরণ (estimate)'), value: b('CBS bachelor’s tuition about EUR 13,000/year + Copenhagen living estimate EUR 15,360–21,600/year = about EUR 28,360–34,600, plus the DKK 3,060 SIRI fee and the application fee separately. Not included: supplementary education after HSC, Dhaka Embassy+VFS fees (amount not published — ask before submitting), flight, housing deposit. Estimate only — your programme’s own fee controls.', 'CBS bachelor’s tuition বছরে প্রায় EUR 13,000 + Copenhagen থাকা-খাওয়ার estimate বছরে EUR 15,360–21,600 = প্রায় EUR 28,360–34,600, সঙ্গে DKK 3,060 SIRI fee ও application fee আলাদা। এর বাইরে: HSC-র পর supplementary education, ঢাকায় Embassy+VFS fee (অঙ্ক প্রকাশিত নয় — জমার আগে জিজ্ঞেস করুন), বিমান, বাসার deposit। শুধু estimate — আপনার programme-এর নিজের fee-ই আসল।'), status: 'partly-verified', source: DK_KU_TUITION };
const UNVERIFIED: GuideCost[] = [
  { id: 'living-cost', label: b('Monthly cost of living', 'মাসিক জীবনযাপন খরচ'), value: b('No single official, nationwide monthly living-cost figure was confirmed on the pages read for this guide; the University of Copenhagen’s own page estimates living in Copenhagen specifically (not Denmark-wide) at EUR 1,280–1,800 per month, which should not be read as an official national figure.', 'এই guide-এর জন্য পড়া page-এ একটি একক official, দেশব্যাপী মাসিক জীবনযাপন খরচের সংখ্যা নিশ্চিত হয়নি; University of Copenhagen-এর নিজের page বিশেষভাবে Copenhagen-এ (Denmark-ব্যাপী না) থাকাকে মাসে EUR 1,280–1,800 অনুমান করে, যা একটি official জাতীয় সংখ্যা হিসেবে পড়া উচিত না।'), status: 'partly-verified', source: DK_KU_TUITION },
];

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
        b('Which universities are there?', 'কোন কোন university আছে?'),
        [b('The examples below — Aalborg University, Aarhus University, Copenhagen Business School, DTU and the University of Copenhagen — are listed alphabetically by their English names, not ordered by quality. Unlike Austria, where tuition is fixed nationally, each Danish public university sets its own non-EU/EEA tuition-fee rates per programme — Study in Denmark’s own country-wide range (EUR 6,000–16,000/year) hides real differences between, say, a DTU engineering MSc (EUR 16,000/year) and an Aalborg University economics MSc (EUR 7,450/year) — so always check the exact programme on the institution’s own admissions page.', 'নিচের উদাহরণ — Aalborg University, Aarhus University, Copenhagen Business School, DTU, আর University of Copenhagen — তাদের ইংরেজি নাম অনুযায়ী বর্ণানুক্রমে, মান অনুযায়ী নয়। Austria-র মতো না, যেখানে tuition জাতীয়ভাবে ঠিক, প্রতিটি Danish public university প্রতি programme-এর জন্য নিজের non-EU/EEA tuition-fee rate ঠিক করে — Study in Denmark-এর নিজের দেশব্যাপী range (EUR 6,000–16,000/year) একটি DTU engineering MSc (EUR 16,000/year) আর একটি Aalborg University economics MSc (EUR 7,450/year)-এর মধ্যে আসল পার্থক্য আড়াল করে — তাই সবসময় প্রতিষ্ঠানের নিজের admissions page-এ সঠিক programme দেখুন।')], [DK_SID_TUITION]),
      { embed: 'universities' as const },
    ],
  },
  { id: 'work', title: b('Working while studying', 'পড়ার সময় কাজ'), items: [work('work'), insurance('insurance')] },
  { id: 'visa', title: b('Student residence permit', 'Student residence permit'), items: [visaRequired('visa-required'), visaProcess('visa-process'), funds('funds')] },
];

// ------------------------------------------------------------------ Bachelor's

const BACHELORS: DegreeGuide = {
  level: 'bachelors',
  card: b('Each university sets its own tuition and deadlines (around 15 March for most bachelor’s programmes) · residence-permit process ≈ 2–3 months · 90 hours/month work during term (state-approved programmes only)', 'প্রতি university নিজের tuition আর deadline ঠিক করে (অধিকাংশ bachelor\'s programme-এর জন্য প্রায় 15 March) · residence-permit process ≈ 2–3 মাস · term-এ মাসে 90 ঘণ্টা কাজ (শুধু state-approved programme-এ)'),
  intro: b(
    'Danish public universities admit Bachelor’s applicants through each institution’s own online application system; the University of Copenhagen, CBS and Aalborg University all set 15 March, 12:00 CET as their bachelor’s application deadline for applicants with foreign qualifications, and non-EU/EEA applicants pay an application fee before assessment (CBS master’s: EUR 200). Crucially for Bangladesh, HSC alone is not enough for a university bachelor’s — supplementary education beyond HSC is required, and the University of Copenhagen’s bachelor’s programmes are all taught in Danish. As a Bangladeshi applicant you also need Denmark’s student residence and work permit, applied for through SIRI — normally decided within 2 months, up to 3 if more documents are needed, for a DKK 3,060 fee. Tuition is not fixed nationally: Study in Denmark’s own country-wide range is EUR 6,000–16,000 a year, but CBS alone states EUR 13,000/year for its bachelor’s programmes, so you must check your own chosen university.',
    'Danish public university-গুলো প্রতিটি institution-এর নিজস্ব online application system-এর মাধ্যমে Bachelor\'s আবেদনকারীদের ভর্তি করে; University of Copenhagen, CBS, আর Aalborg University সবাই বিদেশি যোগ্যতা থাকা আবেদনকারীদের জন্য bachelor\'s application deadline 15 March, 12:00 CET ঠিক করে, আর non-EU/EEA আবেদনকারীরা মূল্যায়নের আগে application fee দেন (CBS master’s: EUR 200)। Bangladesh-এর জন্য সবচেয়ে জরুরি: শুধু HSC দিয়ে university bachelor’s হয় না — HSC-র উপরে supplementary education লাগে, আর University of Copenhagen-এর সব bachelor’s programme Danish-এ পড়ানো হয়। Bangladeshi আবেদনকারী হিসেবে আপনার SIRI-এর মাধ্যমে আবেদন করা Denmark-এর student residence আর work permit-ও লাগে — সাধারণত 2 মাসের মধ্যে সিদ্ধান্ত হয়, বেশি document লাগলে 3 মাস পর্যন্ত, একটি DKK 3,060 fee-র জন্য। Tuition জাতীয়ভাবে ঠিক না: Study in Denmark-এর নিজের দেশব্যাপী range বছরে EUR 6,000–16,000, কিন্তু CBS একা তার bachelor\'s programme-এর জন্য বছরে EUR 13,000 বলে, তাই আপনাকে আপনার বাছা university চেক করতে হবে।',
  ),
  costs: { official: [VISA_FEE_COST, FUNDS_COST, TUITION_RANGE], estimates: [FIRST_YEAR_BACHELOR, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Most asked: requirements and HSC', 'সবচেয়ে বেশি জিজ্ঞাসা: শর্ত আর HSC'),
      items: [
        qa(
          'requirements',
          b("What do you need to study a Bachelor's in Denmark from Bangladesh?", "Bangladesh থেকে Denmark-এ Bachelor's পড়তে কী কী লাগে?"),
          [b('A secondary-school qualification each university assesses individually for equivalence to the Danish upper-secondary exam, the English (or Danish) proficiency the programme is taught in, an online application through the institution’s own system by its deadline (15 March, 12:00 CET at the University of Copenhagen, CBS and Aalborg University for foreign qualifications), payment of a non-EU/EEA application fee, and — since Bangladesh is not EU/EEA — Denmark’s student residence and work permit applied for through SIRI. CBS no longer offers its appraisal service for the 2027 round, so you cannot get a pre-check there. What you do now: email the exact programme before paying any fee, with your HSC subjects, grades and instruction hours, and ask what supplementary education you need.', 'প্রতিটি university আলাদাভাবে মূল্যায়ন করা Danish upper-secondary exam-এর সমতুল্য একটি secondary-school যোগ্যতা, programme যে ভাষায় (English বা Danish) পড়ানো হয় তার দক্ষতা, institution-এর নিজের system-এর মাধ্যমে তার deadline-এর মধ্যে একটি online application (বিদেশি যোগ্যতার জন্য University of Copenhagen, CBS, আর Aalborg University-তে 15 March, 12:00 CET), একটি non-EU/EEA application fee পরিশোধ, আর — Bangladesh EU/EEA না হওয়ায় — SIRI-এর মাধ্যমে আবেদন করা Denmark-এর student residence আর work permit। CBS 2027 round-এর জন্য appraisal service আর দেয় না, তাই সেখানে আগে চেক করানো যাবে না। আপনি এখন যা করবেন: কোনো fee দেওয়ার আগে নির্দিষ্ট programme-কে email করুন — HSC-র বিষয়, grade আর instruction hours দিয়ে — আর জিজ্ঞাসা করুন আপনার কী supplementary education লাগবে।'), CHECK_UNI],
          [DK_KU_BACHELOR, DK_CBS_BACHELOR_ADMISSION],
          { status: 'partly-verified' },
        ),
        qa(
          'hsc',
          b('Can you go straight into a Bachelor’s after HSC?', 'HSC শেষ করে কি সরাসরি Bachelor\'s-এ যাওয়া যায়?'),
          [b('No — not on HSC alone. Roskilde University’s official page states plainly for Bangladesh that admission to university bachelor programmes requires supplementary education in addition to the Higher Secondary School Certificate (HSC/Intermediate), and that Bangladeshi applicants must document the number of instruction hours for both upper secondary school and any supplementary education. The University of Copenhagen explains the general pattern: for some countries you supplement with one or two years of higher education, or with at least one A-level subject and one B-level subject. Exactly how much you need depends on the programme, and no single official Bangladesh table was found on 14 December 2026. What you do now, before paying any application fee, email the exact programme: “I have a Bangladeshi HSC in [subjects, GPA, year]. For direct admission to this programme, what supplementary education do I need — one year of higher education, or specific A/B-level subjects — and how must I document instruction hours?” Keep the written reply; an agent’s promise is not admission.', 'না — শুধু HSC দিয়ে নয়। Roskilde University-র অফিসিয়াল page Bangladesh-এর জন্য স্পষ্ট বলে university bachelor programme-এ ভর্তিতে Higher Secondary School Certificate (HSC/Intermediate)-এর উপরে supplementary education লাগে, আর Bangladeshi আবেদনকারীদের upper secondary ও supplementary education দুটোরই instruction hours-এর documentation দিতে হয়। University of Copenhagen সাধারণ ধাঁচটা বোঝায়: কিছু দেশের ক্ষেত্রে এক বা দুই বছর higher education, অথবা অন্তত একটি A-level ও একটি B-level subject দিয়ে supplement করতে হয়। ঠিক কতটা লাগবে programme অনুযায়ী বদলায়, আর 14 December 2026-এ Bangladesh-এর একক অফিসিয়াল তালিকা পাওয়া যায়নি। আপনি এখন যা করবেন, কোনো application fee দেওয়ার আগে নির্দিষ্ট programme-কে email করুন: “আমার Bangladeshi HSC আছে [বিষয়, GPA, বছর]। এই programme-এ সরাসরি ভর্তিতে আমার কী supplementary education লাগবে — এক বছর higher education, নাকি নির্দিষ্ট A/B-level subject — আর instruction hours কীভাবে document করব?” লিখিত উত্তর রেখে দিন; agent-এর প্রতিশ্রুতি ভর্তি নয়।')],
          [DK_RUC_BANGLADESH_HSC, DK_KU_BACHELOR],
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
          [b('All applicants with a foreign secondary qualification must apply online by 15 March, 12:00 CET, per the University of Copenhagen’s own page — CBS and Aalborg University’s own pages confirm the same national bachelor’s deadline. CBS’s own page states that if you miss this deadline, you cannot apply until the following year. The University of Copenhagen’s own page allows admission requirements to be completed up to 5 July, even though the application itself is due 15 March.', 'University of Copenhagen-এর নিজের page অনুযায়ী, বিদেশি secondary যোগ্যতা থাকা সব আবেদনকারীকে অনলাইনে 15 March, 12:00 CET-এর মধ্যে আবেদন করতে হয় — CBS আর Aalborg University-র নিজের page একই জাতীয় bachelor\'s deadline নিশ্চিত করে। CBS-এর নিজের page বলে আপনি এই deadline মিস করলে, পরের বছর পর্যন্ত আবেদন করতে পারবেন না। University of Copenhagen-এর নিজের page ভর্তির শর্ত 5 July পর্যন্ত পূরণ করার সুযোগ দেয়, যদিও application নিজেই 15 March-এর মধ্যে দিতে হয়।')],
          [DK_KU_BACHELOR, DK_CBS_BACHELOR_ADMISSION, DK_AAU_FINANCE_FEES],
          { status: 'verified' },
        ),
      ],
    },
    {
      id: 'language',
      title: b('Language requirements', 'ভাষার শর্ত'),
      items: [
        qa(
          'english',
          b('How much English do you need for a Bachelor’s?', "Bachelor's-এ কত English লাগে?"),
          [b('Study in Denmark’s official guidance: English-taught programmes require at least English B, about IELTS 6.5, and some require English A, about IELTS 7.0; each institution sets the exact score. CBS is stricter in a specific way: for its English-taught bachelor’s you need English B with grade 6.0 or higher, which an IELTS/TOEFL test cannot fulfil (only Cambridge C1 Advanced/C2 Proficiency can), plus the English A language requirement, which IELTS Academic 7.0 overall with at least 6.0 in each section can fulfil, with the test no more than two years old by 5 July. Danish-taught programmes need Danish (Studieprøven i dansk or Danskprøve 2, some Danskprøve 3) — and all University of Copenhagen bachelor’s programmes are Danish-taught. What you do now: check whether your target programme is English- or Danish-taught before you book any test.', 'Study in Denmark-এর অফিসিয়াল নির্দেশনা: English-taught programme-এ অন্তত English B লাগে, প্রায় IELTS 6.5, আর কিছুতে English A, প্রায় IELTS 7.0; সঠিক score প্রতিটি institution ঠিক করে। CBS একটি নির্দিষ্ট জায়গায় কঠোর: তার English-taught bachelor’s-এ English B-তে grade 6.0 বা বেশি লাগে, যা IELTS/TOEFL দিয়ে পূরণ করা যায় না (শুধু Cambridge C1 Advanced/C2 Proficiency দিয়ে যায়), সঙ্গে English A language requirement, যা IELTS Academic overall 7.0 ও প্রতি section-এ অন্তত 6.0 দিয়ে পূরণ হয়, test 5 July-এর হিসেবে দুই বছরের বেশি পুরনো হলে চলবে না। Danish-taught programme-এ Danish লাগে (Studieprøven i dansk বা Danskprøve 2, কিছুতে Danskprøve 3) — আর University of Copenhagen-এর সব bachelor’s programme Danish-taught। আপনি এখন যা করবেন: কোনো test book করার আগে দেখুন আপনার লক্ষ্য programme English- নাকি Danish-taught।')],
          [DK_SID_LANGUAGE, DK_CBS_BACHELOR_ADMISSION, DK_KU_BACHELOR],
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
          b("How much is a Bachelor's in Denmark?", "Denmark-এ Bachelor's-এ খরচ কত?"),
          [b('Not a single national figure, unlike Austria. Study in Denmark’s own country-wide range for full-degree students is EUR 6,000–16,000 a year, but CBS’s own page states its bachelor’s programmes cost EUR 13,000/year (EUR 6,500/semester), well above the middle of that range — always check your own university’s own tuition page, since rates differ sharply by institution and programme.', 'Austria-র মতো না, একটি একক জাতীয় সংখ্যা নয়। Study in Denmark-এর নিজের দেশব্যাপী range full-degree student-দের জন্য বছরে EUR 6,000–16,000, কিন্তু CBS-এর নিজের page বলে তার bachelor\'s programme বছরে EUR 13,000 (EUR 6,500/semester) খরচ করে, সেই range-এর মাঝামাঝির চেয়ে বেশ বেশি — সবসময় আপনার নিজের university-র নিজের tuition page দেখুন, কারণ rate institution আর programme অনুযায়ী ব্যাপকভাবে আলাদা হয়।'), CHECK_UNI],
          [DK_SID_TUITION, DK_CBS_BACHELOR_ADMISSION],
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
  card: b('A relevant Bachelor’s needed · most Danish public universities’ English-taught Master’s have a 15 January (autumn) / 15 September (spring) non-EU deadline · tuition ranges from about EUR 3,725/semester to EUR 16,000/year', 'সম্পর্কিত Bachelor\'s লাগে · অধিকাংশ Danish public university-র English-taught Master\'s-এ non-EU deadline 15 January (autumn) / 15 September (spring) · tuition প্রায় EUR 3,725/semester থেকে EUR 16,000/year পর্যন্ত'),
  intro: b(
    'Master’s admission in Denmark follows an institution-by-institution pattern, but non-EU/EEA deadlines cluster strongly around mid-January for a September start: the University of Copenhagen (15 January), DTU (15 January) and Aarhus University (15 January) all share this date, while Aalborg University sets 15 January for fee-paying (non-EU) applicants to its September intake. English-taught programmes are common — DTU’s own page accepts IELTS Academic 6.5 — but tuition is never a single figure: DTU now charges EUR 16,000/year (EUR 32,000 for a 2-year MSc, first year paid upfront), CBS charges EUR 16,000/year, and Aalborg University’s own rate table lists fees from DKK 27,800/semester (about EUR 3,725) for some programmes (e.g. Economics and Business Administration) up to DKK 57,850/semester (about EUR 7,745) for most engineering and science programmes. As a Bangladeshi applicant you still need Denmark’s student residence and work permit through SIRI once admitted.',
    'Denmark-এ Master\'s ভর্তি institution-by-institution ধারা অনুসরণ করে, কিন্তু non-EU/EEA deadline জোরালোভাবে mid-January-তে একটি September শুরুর জন্য জমে ওঠে: University of Copenhagen (15 January), DTU (15 January), আর Aarhus University (15 January) সবাই এই তারিখ ভাগ করে, যখন Aalborg University তার September intake-এর fee-paying (non-EU) আবেদনকারীদের জন্য 15 January ঠিক করে। English-taught programme সাধারণ — DTU-এর নিজের page IELTS Academic 6.5 গ্রহণ করে — কিন্তু tuition কখনো একটি একক সংখ্যা না: DTU এখন বছরে EUR 16,000 চার্জ করে (2-year MSc-তে EUR 32,000, প্রথম বছর আগাম), CBS বছরে EUR 16,000 চার্জ করে, আর Aalborg University-র নিজের rate table কিছু programme-এর (যেমন Economics and Business Administration) জন্য DKK 27,800/semester (প্রায় EUR 3,725) থেকে অধিকাংশ engineering আর science programme-এর জন্য DKK 57,850/semester (প্রায় EUR 7,745) পর্যন্ত fee তালিকাভুক্ত করে। Bangladeshi আবেদনকারী হিসেবে ভর্তি হলে আপনার এখনো SIRI-এর মাধ্যমে Denmark-এর student residence আর work permit লাগে।',
  ),
  costs: { official: [VISA_FEE_COST, FUNDS_COST, TUITION_RANGE], estimates: [FIRST_YEAR_MASTER, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'bachelor',
          b("What do you need for a Master's in Denmark?", "Denmark-এ Master's-এ কী লাগে?"),
          [b('A relevant Bachelor’s degree assessed by your chosen university — exact academic requirements (field relevance, minimum grades) are set per programme, not nationally, and were not itemized in full detail on the official pages read for this guide. Non-EU/EEA applicants must pay each university’s own application fee (DTU and Aalborg University charge EUR 150 per application round; CBS master’s charges EUR 200) and, once admitted, Denmark’s student residence and work permit through SIRI.', 'আপনার বাছা university দ্বারা মূল্যায়িত একটি সম্পর্কিত Bachelor\'s degree — সঠিক academic শর্ত (field-এর সম্পর্ক, ন্যূনতম grade) জাতীয়ভাবে না, প্রতি programme অনুযায়ী ঠিক হয়, আর এই guide-এর জন্য পড়া official page-এ সম্পূর্ণ বিস্তারিতভাবে তালিকাভুক্ত হয়নি। Non-EU/EEA আবেদনকারীদের প্রতিটি university-র নিজের application fee পরিশোধ করতে হয় (DTU আর Aalborg University প্রতি application round-এ EUR 150 চার্জ করে; CBS master’s EUR 200 চার্জ করে) আর, ভর্তি হলে, SIRI-এর মাধ্যমে Denmark-এর student residence আর work permit।')],
          [DK_DTU_FEES, DK_CBS_MASTERS_ADMISSION, DK_AAU_FINANCE_FEES],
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
          [b('For a September start, DTU’s own page sets 15 January as the non-EU application deadline (and the deadline to meet English-language requirements); the University of Copenhagen’s own page confirms 15 January for non-EU applicants; Aarhus University’s own page sets the same 15 January deadline for its summer (August/September) intake; and Aalborg University’s own page sets 15 January for fee-paying (non-EU) applicants to its September intake (non-fee-paying, mostly EU/EEA, applicants have a later 1 March deadline there). For a February/spring start, DTU’s own page sets 15 September as the non-EU deadline, and Aarhus University’s own page sets 15 October for its winter intake, available only for a limited number of programmes.', 'একটি September শুরুর জন্য, DTU-এর নিজের page non-EU application deadline (আর English-language শর্ত পূরণের deadline) হিসেবে 15 January ঠিক করে; University of Copenhagen-এর নিজের page non-EU আবেদনকারীদের জন্য 15 January নিশ্চিত করে; Aarhus University-র নিজের page তার summer (August/September) intake-এর জন্য একই 15 January deadline ঠিক করে; আর Aalborg University-র নিজের page তার September intake-এর fee-paying (non-EU) আবেদনকারীদের জন্য 15 January ঠিক করে (non-fee-paying, মূলত EU/EEA, আবেদনকারীদের সেখানে পরে 1 March deadline আছে)। একটি February/spring শুরুর জন্য, DTU-এর নিজের page non-EU deadline হিসেবে 15 September ঠিক করে, আর Aarhus University-র নিজের page তার winter intake-এর জন্য 15 October ঠিক করে, যা শুধু সীমিত সংখ্যক programme-এ পাওয়া যায়।')],
          [DK_DTU_DEADLINES, DK_KU_MASTERS_DEADLINES, DK_AU_DEADLINES, DK_AAU_FINANCE_FEES],
          { status: 'verified' },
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
          [b('Not a single national minimum — DTU’s own page states IELTS Academic 6.5 overall with at least 6.0 in each section (no One Skill Retake) by the application deadline for its MSc programmes; Study in Denmark’s general floor is English B, about IELTS 6.5, with some programmes at English A, about 7.0; other universities and other programmes set their own requirements, so always confirm directly with your own chosen programme.', 'একক জাতীয় ন্যূনতম না — DTU-এর নিজের page তার MSc programme-এর জন্য application deadline-এর মধ্যে IELTS Academic overall 6.5 ও প্রতি section-এ অন্তত 6.0 বলে (One Skill Retake চলবে না); Study in Denmark-এর সাধারণ floor English B, প্রায় IELTS 6.5, কিছু programme-এ English A, প্রায় 7.0; অন্য university আর অন্য programme নিজস্ব শর্ত ঠিক করে, তাই সবসময় সরাসরি আপনার নিজের বাছা programme-এর সাথে নিশ্চিত করুন।')],
          [DK_DTU_ENGLISH],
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
          b("How much is a Master's in Denmark?", "Denmark-এ Master's-এ খরচ কত?"),
          [b('Tuition varies sharply by university and programme, unlike Austria’s single national figure. DTU charges EUR 16,000 per year (EUR 32,000 total for a 2-year MSc, with the first two semesters paid upfront); CBS charges EUR 16,000/year for a 2-year master’s (EUR 20,025 for a 1-year 75-ECTS master’s); and Aalborg University’s own 2026 rate table lists DKK 27,800/semester (about EUR 3,725) for programmes such as Economics and Business Administration up to DKK 57,850/semester (about EUR 7,745) for most engineering, science and medical programmes. The University of Copenhagen’s own page states tuition is set per programme, selected on its own tuition-fee page, rather than a flat university-wide rate.', 'Austria-র একক জাতীয় সংখ্যার মতো না, tuition university আর programme অনুযায়ী ব্যাপকভাবে আলাদা হয়। DTU বছরে EUR 16,000 চার্জ করে (একটি 2-year MSc-এর জন্য সর্বমোট EUR 32,000, প্রথম দুই semester আগাম পরিশোধ); CBS 2-year master’s-এ বছরে EUR 16,000 চার্জ করে (1-year 75-ECTS master’s-এ EUR 20,025); আর Aalborg University-র নিজের 2026 rate table Economics and Business Administration-এর মতো programme-এর জন্য DKK 27,800/semester (প্রায় EUR 3,725) থেকে অধিকাংশ engineering, science, আর medical programme-এর জন্য DKK 57,850/semester (প্রায় EUR 7,745) পর্যন্ত fee তালিকাভুক্ত করে। University of Copenhagen-এর নিজের page বলে tuition প্রতি programme অনুযায়ী ঠিক হয়, তার নিজের tuition-fee page-এ বাছাই করে দেখতে হয়, একটি flat university-wide rate না।'), CHECK_UNI],
          [DK_DTU_FEES, DK_CBS_MASTERS_ADMISSION, DK_CBS_OUTSIDE_EU, DK_AAU_FINANCE_FEES, DK_KU_TUITION],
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
  card: b('PhD positions are usually paid employment, not fee-paying study · unaffected by the 1 October 2026 job-seeking-permit cut: PhD graduates still get up to 3 years · same SIRI residence-permit process', 'PhD position সাধারণত বেতনভুক্ত চাকরি, fee-paying পড়া না · 1 October 2026-এর job-seeking-permit কমানোর প্রভাব নেই: PhD গ্র্যাজুয়েটরা এখনো 3 বছর পর্যন্ত পান · একই SIRI residence-permit process'),
  intro: b(
    'Admission requirements for a PhD at a Danish university (a relevant Master’s, acceptance by a specific supervisor or doctoral school, a research proposal) are set at faculty or programme level, not nationally, and were not itemized in detail on the official pages read for this guide. SIRI confirms a PhD can be salaried (employed by a university or company, salary covers self-support) or unsalaried (then you show the same DKK 7,426/month, up to DKK 89,112). What this guide can confirm nationally is on the immigration side: SIRI’s own page and its 30 September 2026 notice both state that PhD students are not affected by the 1 October 2026 rule change — they are still generally granted a 3-year job-seeking permit after completing their PhD, and (unlike bachelor’s/master’s students applying from that date) their accompanying family members can still be granted a residence permit. As with other degree levels, Bangladeshi applicants need Denmark’s student residence and work permit through SIRI once admitted.',
    'একটি Danish university-তে PhD-র ভর্তির শর্ত (একটি সম্পর্কিত Master\'s, একটি নির্দিষ্ট supervisor বা doctoral school দ্বারা গ্রহণ, একটি research proposal) জাতীয়ভাবে না, faculty বা programme level-এ ঠিক হয়, আর এই guide-এর জন্য পড়া official page-এ বিস্তারিতভাবে তালিকাভুক্ত হয়নি। SIRI নিশ্চিত করে PhD salaried হতে পারে (university বা company-তে চাকরি, বেতনেই self-support) অথবা unsalaried (তখন একই মাসে DKK 7,426, সর্বোচ্চ DKK 89,112 দেখাতে হয়)। Immigration-এর দিকে এই guide যা জাতীয়ভাবে নিশ্চিত করতে পারে তা হলো: SIRI-এর নিজের page আর তার 30 September 2026-এর notice দুটোই বলে PhD student-রা 1 October 2026-এর নিয়ম পরিবর্তনে প্রভাবিত হন না — তারা এখনো PhD শেষ করার পর সাধারণত একটি 3-year job-seeking permit পান, আর (সেই তারিখ থেকে আবেদন করা bachelor\'s/master\'s student-দের মতো না) তাদের accompanying family member এখনো একটি residence permit পেতে পারেন। অন্য degree level-এর মতোই, Bangladeshi আবেদনকারীদের ভর্তি হলে SIRI-এর মাধ্যমে Denmark-এর student residence আর work permit লাগে।',
  ),
  costs: { official: [VISA_FEE_COST], estimates: [...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'position',
          b('How do you get a PhD in Denmark?', 'Denmark-এ কীভাবে PhD পাওয়া যায়?'),
          [
            b('Not verified yet as general national rules: apply directly to a specific PhD position or supervisor at your chosen Danish university, with a relevant Master’s degree — exact admission requirements (research proposal, interview, minimum grades) are set at faculty or programme level, not nationally, and were not itemized in detail on the official pages read for this guide. PhD positions in Denmark are commonly structured as paid employment (a salaried position) rather than fee-paying enrolment, but this guide could not independently confirm this as a universal rule from a single official immigration or education source, so it is shown as general guidance rather than a confirmed fact.', 'সাধারণ জাতীয় নিয়ম হিসেবে এখনো যাচাই হয়নি: আপনার বাছা Danish university-তে একটি সম্পর্কিত Master\'s degree নিয়ে সরাসরি একটি নির্দিষ্ট PhD position বা supervisor-কে আবেদন করুন — সঠিক ভর্তির শর্ত (research proposal, interview, ন্যূনতম grade) জাতীয়ভাবে না, faculty বা programme level-এ ঠিক হয়, আর এই guide-এর জন্য পড়া official page-এ বিস্তারিতভাবে তালিকাভুক্ত হয়নি। Denmark-এ PhD position সাধারণত বেতনভুক্ত চাকরি (একটি salaried position) হিসেবে গঠিত হয়, fee-paying ভর্তি না, কিন্তু এই guide একটি একক official immigration বা education source থেকে এটা একটি সর্বজনীন নিয়ম হিসেবে স্বাধীনভাবে নিশ্চিত করতে পারেনি, তাই এটা একটি নিশ্চিত fact-এর পরিবর্তে general guidance হিসেবে দেখানো হয়েছে।'),
            CHECK_UNI,
          ],
          [DK_SIRI_HIGHER_ED],
          { status: 'not-verified' },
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
          [b('Not verified yet as a single general rule: each PhD programme or supervisor states its own language expectations, which were not itemized nationally on the pages read for this guide.', 'সাধারণ নিয়ম হিসেবে এখনো যাচাই হয়নি: প্রতিটি PhD programme বা supervisor নিজের ভাষার প্রত্যাশা দেয়, যা এই guide-এর জন্য পড়া page-এ জাতীয়ভাবে তালিকাভুক্ত হয়নি।')],
          [DK_DTU_ENGLISH],
          { status: 'not-verified' },
        ),
      ],
    },
    ...commonTail(),
    { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [after('after')] },
  ],
};

// ------------------------------------------------------------------ the country

export const DK_GUIDE: CountryGuide = {
  code: 'DK',
  checkedAt: DK_READ,
  sourcesPerSection: true,
  intro: b(
    'Denmark in one line for a Bangladeshi student: excellent universities, high tuition, and rules that tightened on 1 October 2026. You need SIRI’s student residence and work permit (fee DKK 3,060, normally decided in 2 months, up to 3), with biometrics in Dhaka at the VFS Global Denmark Visa Application Centre — confirm the current address first, because official pages show both Borak Mehnur, Banani and the old Delta Life Tower, Gulshan. Money: show DKK 7,426/month (2026 level, maximum DKK 89,112), or simply pay your first semester’s tuition, which SIRI accepts instead. Tuition is per programme: Study in Denmark’s range is EUR 6,000–16,000/year, but DTU and CBS master’s now sit at EUR 16,000/year, and a Copenhagen master’s first year is roughly EUR 31,510–37,800 including living costs (estimate). Work: 90 hours/month September–May and full-time June–August, only in state-approved programmes; there is no official 110-hours rule. After graduating, bachelor’s/master’s students applying from 1 October 2026 generally get a 1-year job-seeking permit (6 months only for AP/working-professionals routes; not 3 years) and cannot bring a spouse or children; PhD students keep 3 years and family rights. Bachelor’s warning: HSC alone is not enough — supplementary education beyond HSC is required, CBS appraisal has closed, and University of Copenhagen bachelor’s programmes are all in Danish. Scholarships exist but are few (about 15/year at Aalborg, 20–25 at CBS) and automatic — budget full tuition. What you do now: pick state-approved English-taught programmes, check the exact fee and language level, apply by 15 January (master’s) or 15 March (bachelor’s), and get every unclear point in writing before paying.',
    'Bangladeshi student-এর জন্য Denmark এক লাইনে: চমৎকার university, বেশি tuition, আর 1 October 2026 থেকে কঠোর হওয়া নিয়ম। আপনার SIRI-র student residence ও work permit লাগবে (fee DKK 3,060, সাধারণত 2 মাসে সিদ্ধান্ত, সর্বোচ্চ 3 মাস), biometrics ঢাকায় VFS Global Denmark Visa Application Centre-এ — আগে বর্তমান ঠিকানা নিশ্চিত করুন, কারণ অফিসিয়াল page-এ Borak Mehnur, Banani ও পুরনো Delta Life Tower, Gulshan দুটোই আছে। টাকা: মাসে DKK 7,426 দেখান (2026 level, সর্বোচ্চ DKK 89,112), অথবা প্রথম semester-এর tuition পরিশোধ করুন, SIRI সেটাই প্রমাণ হিসেবে নেয়। Tuition programme অনুযায়ী: Study in Denmark-এর range বছরে EUR 6,000–16,000, কিন্তু DTU ও CBS master’s এখন বছরে EUR 16,000-এ, আর Copenhagen-এ master’s-এর প্রথম বছর থাকা-খাওয়াসহ প্রায় EUR 31,510–37,800 (estimate)। কাজ: September–May মাসে 90 ঘণ্টা, June–August full-time, শুধু state-approved programme-এ; অফিসিয়াল 110 ঘণ্টার নিয়ম নেই। পড়া শেষে, 1 October 2026 থেকে আবেদন করা bachelor’s/master’s student সাধারণত 1 বছরের job-seeking permit পাবেন (6 মাস শুধু AP/working-professionals পথে; 3 বছর নয়) আর spouse বা সন্তান আনতে পারবেন না; PhD student-দের 3 বছর ও পরিবারের অধিকার থাকে। Bachelor’s সতর্কতা: শুধু HSC যথেষ্ট নয় — HSC-র উপরে supplementary education লাগে, CBS appraisal বন্ধ, আর University of Copenhagen-এর bachelor’s programme সব Danish-এ। Scholarship আছে কিন্তু কম (Aalborg-এ বছরে প্রায় 15টা, CBS-এ 20–25টা) ও স্বয়ংক্রিয় — পুরো tuition-এর বাজেট করুন। আপনি এখন যা করবেন: state-approved English-taught programme বাছুন, সঠিক fee ও ভাষার level দেখুন, 15 January (master’s) বা 15 March (bachelor’s)-এর মধ্যে আবেদন করুন, আর টাকা দেওয়ার আগে প্রতিটি অস্পষ্ট বিষয় লিখিতভাবে নিন।',
  ),
  overview: [
    qa(
      'mistakes',
      b('Which mistakes should you avoid?', 'কোন ভুলগুলো এড়াবেন?'),
      [b('Points from the official sources:', 'Official source থেকে:')],
      [DK_SIRI_HIGHER_ED, DK_SIRI_NEW_RULES_2026, DK_SID_TUITION],
      {
        kind: 'guidance',
        list: [
          b('Assuming Denmark’s EU/Schengen membership means a simplified visa process for Bangladeshi applicants — Bangladesh is not EU/EEA, so a Bangladeshi applicant is a third-country national and needs the full SIRI student residence-permit process.', 'ধরে নেওয়া যে Denmark-এর EU/Schengen সদস্যতা Bangladeshi আবেদনকারীদের জন্য একটি সরলীকৃত visa process মানে — Bangladesh EU/EEA না, তাই একজন Bangladeshi আবেদনকারী একজন third-country national আর পূর্ণ SIRI student residence-permit process লাগে।'),
          b('Assuming the job-seeking permit is still 3 years for bachelor’s/master’s graduates — SIRI’s own 30 September 2026 notice cut this to 1 year for a normal bachelor’s/master’s (6 months for AP/working-professionals routes) for anyone applying on or after 1 October 2026; only PhD graduates keep the 3-year permit.', 'ধরে নেওয়া যে bachelor\'s/master\'s গ্র্যাজুয়েটদের জন্য job-seeking permit এখনো 3 বছর — SIRI-এর নিজের 30 September 2026-এর notice 1 October 2026 বা তার পরে আবেদন করা সাধারণ bachelor’s/master’s-এর জন্য এটা 1 বছরে কমিয়েছে (AP/working-professionals পথে 6 মাস); শুধু PhD গ্র্যাজুয়েটরা 3-year permit বজায় রাখেন।'),
          b('Assuming you automatically get a work permit whatever your programme — only state-approved programmes carry the 90-hours/month work permit; a non-state-approved programme with a residence permit applied for on or after 2 May 2025 gets none at all.', 'ধরে নেওয়া যে আপনার programme যাই হোক, স্বয়ংক্রিয়ভাবে একটি work permit পাবেন — শুধু state-approved programme-এ মাসে 90-ঘণ্টার work permit থাকে; 2 May 2025 বা তার পরে আবেদন করা residence permit থাকা একটি non-state-approved programme-এ কোনোটাই পাওয়া যায় না।'),
          b('Assuming HSC alone gets you into a Danish university bachelor’s — supplementary education beyond HSC is required for Bangladesh, and CBS appraisal has closed for 2027.', 'ধরে নেওয়া যে শুধু HSC দিয়েই Danish university bachelor’s-এ ঢোকা যাবে — Bangladesh-এর জন্য HSC-র উপরে supplementary education লাগে, আর CBS appraisal 2027-এর জন্য বন্ধ।'),
          b('Going to the old VFS address in Gulshan on an agent’s word — official pages disagree (Borak Mehnur, Banani vs Delta Life Tower); confirm the current biometrics address and fees in writing first.', 'Agent-এর কথায় Gulshan-এর পুরনো VFS ঠিকানায় যাওয়া — অফিসিয়াল page একমত নয় (Borak Mehnur, Banani বনাম Delta Life Tower); আগে বর্তমান biometrics ঠিকানা ও fee লিখিতভাবে নিশ্চিত করুন।'),
          b('Assuming tuition is a single national figure the way Austria fixes it — Danish public universities each set their own non-EU/EEA tuition per programme, ranging from about EUR 3,725/semester to EUR 16,000/year across the examples in this guide.', 'ধরে নেওয়া যে Austria যেভাবে ঠিক করে, tuition একটি একক জাতীয় সংখ্যা — Danish public university-গুলো প্রতিটি নিজের non-EU/EEA tuition প্রতি programme অনুযায়ী ঠিক করে, এই guide-এর উদাহরণে প্রায় EUR 3,725/semester থেকে EUR 16,000/year পর্যন্ত বিস্তৃত।'),
        ],
      },
    ),
  ],
  faqs: [
    qa('requirements', b("What do you need to study a Bachelor's in Denmark from Bangladesh?", "Bangladesh থেকে Denmark-এ Bachelor's পড়তে কী কী লাগে?"), [b('A secondary-school qualification your chosen university assesses for equivalence to the Danish upper-secondary exam, the English or Danish proficiency the programme is taught in, an online application by 15 March (12:00 CET) for foreign qualifications at most universities, a non-EU/EEA application fee, and — since Bangladesh is not EU/EEA — Denmark’s student residence and work permit through SIRI.', 'আপনার বাছা university দ্বারা Danish upper-secondary exam-এর সমতুল্য মূল্যায়িত একটি secondary-school যোগ্যতা, programme যে ভাষায় (English বা Danish) পড়ানো হয় তার দক্ষতা, অধিকাংশ university-তে বিদেশি যোগ্যতার জন্য 15 March (12:00 CET)-এর মধ্যে একটি online application, একটি non-EU/EEA application fee, আর — Bangladesh EU/EEA না হওয়ায় — SIRI-এর মাধ্যমে Denmark-এর student residence আর work permit।')], [DK_KU_BACHELOR, DK_SIRI_HIGHER_ED], { status: 'partly-verified' }),
    qa('hsc', b('Can you go straight into a Bachelor’s after HSC?', 'HSC শেষ করে কি সরাসরি Bachelor\'s-এ যাওয়া যায়?'), [b('No. For Bangladesh, university bachelor admission requires supplementary education in addition to HSC, with instruction-hours documentation (Roskilde University’s official page). Email the exact programme before paying any fee and ask what supplementary education you need.', 'না। Bangladesh-এর জন্য university bachelor ভর্তিতে HSC-র উপরে supplementary education লাগে, instruction-hours documentation সহ (Roskilde University-র অফিসিয়াল page)। কোনো fee দেওয়ার আগে নির্দিষ্ট programme-কে email করে জিজ্ঞাসা করুন আপনার কী supplementary education লাগবে।')], [DK_RUC_BANGLADESH_HSC], { status: 'partly-verified' }),
    qa('cost', b('How much does it cost to study in Denmark?', 'Denmark-এ পড়াশোনার খরচ কত?'), [b('Not a single national figure: Study in Denmark’s own range is EUR 6,000–16,000 a year for full-degree students, but real examples range from about EUR 3,725/semester (some Aalborg University programmes, partly re-verified) to EUR 16,000/year (DTU and CBS master’s) — plus the DKK 3,060 residence-permit fee. A Copenhagen master’s first year with living costs is roughly EUR 31,510–37,800 (estimate). Outside that estimate: Dhaka Embassy+VFS fees (amount not published on official Dhaka pages — ask VFS/Embassy before submitting), flight and housing deposit.', 'একটি একক জাতীয় সংখ্যা না: Study in Denmark-এর নিজের range full-degree student-দের জন্য বছরে EUR 6,000–16,000, কিন্তু আসল উদাহরণ প্রায় EUR 3,725/semester (কিছু Aalborg University programme, আংশিক পুনঃযাচাই) থেকে EUR 16,000/year (DTU ও CBS master\'s) পর্যন্ত বিস্তৃত — সঙ্গে DKK 3,060 residence-permit fee। Copenhagen-এ master\'s-এর প্রথম বছর থাকা-খাওয়াসহ প্রায় EUR 31,510–37,800 (estimate)। এই estimate-এর বাইরে: ঢাকায় Embassy+VFS fee (অঙ্ক অফিসিয়াল Dhaka page-এ প্রকাশিত নয় — জমার আগে VFS/Embassy-কে জিজ্ঞেস করুন), বিমান ও বাসার deposit।')], [DK_SID_TUITION], { status: 'verified' }),
    qa('ielts', b('How much IELTS do you need for Denmark?', 'Denmark-এ IELTS কত লাগে?'), [b('Summary in one place. National floor (Study in Denmark): English-taught programmes need at least English B, about IELTS 6.5; some need English A, about IELTS 7.0 — there is no single national IELTS number, each institution/programme sets the exact score. Verified examples: DTU MSc — IELTS Academic overall 6.5, at least 6.0 in each section, no One Skill Retake, by the application deadline. CBS English-taught bachelor’s — English A can be met with IELTS Academic overall 7.0, at least 6.0 in each section, test no more than two years old by 5 July, BUT its English B grade-6.0 requirement cannot be met with IELTS/TOEFL at all (only Cambridge C1 Advanced/C2 Proficiency). PhD: no national IELTS rule verified — supervisor/programme decides. For every other programme: open that programme’s own admission page, find “English language requirement / English B or A”, and if the IELTS equivalent is not stated, email the programme: “What IELTS Academic overall and per-section minimum do you require for [programme, intake], and how old may the test be?” Do not book a test target until you have that answer.', 'এক জায়গায় সারসংক্ষেপ। জাতীয় floor (Study in Denmark): English-taught programme-এ অন্তত English B, প্রায় IELTS 6.5; কিছুতে English A, প্রায় IELTS 7.0 — একক জাতীয় IELTS সংখ্যা নেই, সঠিক score প্রতিটি institution/programme ঠিক করে। যাচাই করা উদাহরণ: DTU MSc — IELTS Academic overall 6.5, প্রতি section-এ অন্তত 6.0, One Skill Retake চলবে না, application deadline-এর মধ্যে। CBS English-taught bachelor’s — English A IELTS Academic overall 7.0, প্রতি section-এ অন্তত 6.0 দিয়ে হয়, test 5 July-এর হিসেবে দুই বছরের বেশি পুরনো নয়, কিন্তু তার English B grade-6.0 শর্ত IELTS/TOEFL দিয়ে একেবারেই হয় না (শুধু Cambridge C1 Advanced/C2 Proficiency)। PhD: জাতীয় IELTS নিয়ম যাচাই হয়নি — supervisor/programme ঠিক করে। বাকি প্রতিটি programme-এর জন্য: সেই programme-এর নিজের admission page খুলে “English language requirement / English B or A” দেখুন, আর IELTS সমতুল্য না থাকলে programme-কে email করুন: “What IELTS Academic overall and per-section minimum do you require for [programme, intake], and how old may the test be?” এই উত্তর না পাওয়া পর্যন্ত test-এর লক্ষ্য ঠিক করবেন না।')], [DK_SID_LANGUAGE, DK_DTU_ENGLISH, DK_CBS_BACHELOR_ADMISSION], { status: 'partly-verified' }),
    qa('visa', b('What do you need for the student residence permit?', 'Student residence permit-এর জন্য কী কী লাগে?'), [b('A residence-and-work-permit application through SIRI, with your passport, admission confirmation, proof of sufficient funds (DKK 7,426/month, 2026 level) and recorded biometric features — SIRI’s own page says the decision normally takes 2 months (up to 3 if more documents are needed), plus a DKK 3,060 fee.', 'SIRI-এর মাধ্যমে একটি residence-and-work-permit application, আপনার passport, admission confirmation, যথেষ্ট funds-এর প্রমাণ (মাসে DKK 7,426, 2026 level), আর রেকর্ড করা biometric feature সহ — SIRI-এর নিজের page বলে সিদ্ধান্তে স্বাভাবিকভাবে 2 মাস লাগে (বেশি document লাগলে 3 মাস পর্যন্ত), সঙ্গে একটি DKK 3,060 fee।')], [DK_SIRI_HIGHER_ED]),
    qa('work', b('Can you work while studying in Denmark?', 'Denmark-এ পড়ার পাশাপাশি কাজ করা যায়?'), [b('Yes, if your programme is state-approved: 90 hours a month during term (September–May) and full-time in June–August, with a limited work permit granted alongside your residence permit. Non-state-approved programmes with a residence permit applied for on or after 2 May 2025 get no work permit at all.', 'হ্যাঁ, আপনার programme state-approved হলে: term-এ (September–May) মাসে 90 ঘণ্টা আর June–August-এ full-time, আপনার residence permit-এর সঙ্গে একটি limited work permit দেওয়া হয়। 2 May 2025 বা তার পরে আবেদন করা residence permit থাকা non-state-approved programme কোনো work permit পায় না।')], [DK_SIRI_HIGHER_ED]),
    qa('scholarships', b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'), [b('No comparable, centrally-run full-degree scholarship naming Bangladesh was found — the Danish Government Scholarship is awarded by individual universities to a limited number of highly qualified non-EU/EEA applicants (around 15 a year at Aalborg University, for example), with automatic consideration but no guarantee.', 'Bangladesh-কে নাম দেওয়া একটি সমতুল্য, কেন্দ্রীয়ভাবে পরিচালিত full-degree scholarship পাওয়া যায়নি — Danish Government Scholarship individual university দ্বারা highly qualified non-EU/EEA আবেদনকারীদের সীমিত সংখ্যাকে দেওয়া হয় (উদাহরণস্বরূপ, Aalborg University-তে বছরে প্রায় 15টা), স্বয়ংক্রিয় বিবেচনা সহ কিন্তু কোনো গ্যারান্টি ছাড়া।')], [DK_SID_SCHOLARSHIPS, DK_AAU_FINANCE_FEES], { status: 'partly-verified' }),
    qa('after', b('Can you stay in Denmark after graduating?', 'পড়া শেষে Denmark-এ থাকা যায়?'), [b('Yes, with a job-seeking residence permit — but SIRI’s own 30 September 2026 notice cut this from 3 years to 1 year for normal bachelor’s/master’s graduates who apply on or after 1 October 2026 (6 months only for academy profession/AP and master’s-for-working-professionals routes); PhD graduates are unaffected and keep the 3-year permit.', 'হ্যাঁ, একটি job-seeking residence permit দিয়ে — কিন্তু SIRI-এর নিজের 30 September 2026-এর notice 1 October 2026 বা তার পরে আবেদন করা সাধারণ bachelor\'s/master\'s গ্র্যাজুয়েটদের জন্য এটা 3 বছর থেকে 1 বছরে কমিয়েছে (6 মাস শুধু academy profession/AP ও working-professionals master’s পথে); PhD গ্র্যাজুয়েটরা প্রভাবিত হন না আর 3-year permit বজায় রাখেন।')], [DK_SIRI_HIGHER_ED, DK_SIRI_NEW_RULES_2026]),
    qa('funds', b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'), [b('A single official figure: DKK 7,426 of disposable funds per month (2026 level), up to a maximum of DKK 89,112 for 12 months or more, shown by a bank statement, scholarship/loan documentation, or your first paid semester’s tuition.', 'একটি একক official সংখ্যা: মাসে DKK 7,426 disposable funds (2026 level), 12 মাস বা তার বেশির জন্য সর্বোচ্চ DKK 89,112 পর্যন্ত, একটি bank statement, scholarship/loan documentation, বা আপনার প্রথম পরিশোধিত semester-এর tuition দিয়ে দেখাতে হয়।')], [DK_SIRI_HIGHER_ED], { status: 'verified' }),
    qa('documents', b('Which documents are needed?', 'কী কী documents লাগে?'), [b('Before the residence-permit stage: admission confirmation, language proficiency. At the residence-permit stage: a passport, proof of sufficient funds, and recorded biometric features. After arrival: CPR registration and the health insurance ("yellow") card.', 'Residence-permit পর্যায়ের আগে: admission confirmation, ভাষার দক্ষতা। Residence-permit পর্যায়ে: একটি passport, যথেষ্ট funds-এর প্রমাণ, আর রেকর্ড করা biometric feature। পৌঁছানোর পর: CPR registration আর health insurance ("yellow") card।')], [DK_SIRI_HIGHER_ED]),
    qa('masters', b("What do you need for a Master's?", "Master's-এ কী লাগে?"), [b('A relevant Bachelor’s degree, assessed per programme; most non-EU deadlines for a September start cluster around 15 January (University of Copenhagen, DTU, Aarhus University, and Aalborg University’s fee-paying route).', 'প্রতি programme অনুযায়ী মূল্যায়িত একটি সম্পর্কিত Bachelor\'s degree; September শুরুর জন্য অধিকাংশ non-EU deadline 15 January-এর কাছে জমে ওঠে (University of Copenhagen, DTU, Aarhus University, আর Aalborg University-র fee-paying route)।')], [DK_DTU_DEADLINES, DK_KU_MASTERS_DEADLINES]),
    qa('phd', b('What do you need for a PhD?', 'PhD-তে কী লাগে?'), [b('Not verified yet as general national rules: usually a relevant Master’s degree and acceptance by a specific supervisor or doctoral school, whose exact requirements are set at faculty level, not nationally, and were not itemized in detail on the pages read for this guide.', 'সাধারণ জাতীয় নিয়ম হিসেবে এখনো যাচাই হয়নি: সাধারণত একটি সম্পর্কিত Master\'s degree আর একটি নির্দিষ্ট supervisor বা doctoral school দ্বারা গ্রহণ, যার সঠিক শর্ত জাতীয়ভাবে না, faculty level-এ ঠিক হয়, আর এই guide-এর জন্য পড়া page-এ বিস্তারিতভাবে তালিকাভুক্ত হয়নি।')], [DK_SIRI_HIGHER_ED], { status: 'not-verified' }),
    qa('universities', b('Which universities are there?', 'কোন কোন university আছে?'), [b('Examples on each degree page — Aalborg University, Aarhus University, Copenhagen Business School, DTU and the University of Copenhagen — are listed alphabetically by English name, not ordered by quality.', 'প্রতিটি degree page-এ উদাহরণ — Aalborg University, Aarhus University, Copenhagen Business School, DTU, আর University of Copenhagen — তাদের ইংরেজি নাম অনুযায়ী বর্ণানুক্রমে, মান অনুযায়ী সাজানো নয়।')], [DK_KU_TUITION]),
    qa('bangladesh', b('What should a Bangladeshi student know?', 'Bangladesh-এর student-দের কী জানা দরকার?'), [
      b('Verified for Bangladesh on 14 December 2026: (1) HSC alone does not qualify you for a university bachelor’s — supplementary education plus instruction-hours documentation is required. (2) Biometrics are in Dhaka at the VFS Global Denmark Visa Application Centre, but official pages give two addresses (Borak Mehnur, Banani and the old Delta Life Tower, Gulshan) — confirm the current one, the appointment rule and the exact Embassy + VFS fees in writing before submitting online; those fee amounts are not published on the Dhaka pages. (3) No official page names Bangladesh for the Danish Government Scholarship — you compete as a non-EU/EEA applicant. What you do now: state-approved English-taught programme first, exact fee and language level in writing, then application, then SIRI.', '14 December 2026-এ Bangladesh-এর জন্য যাচাই করা: (১) শুধু HSC দিয়ে university bachelor’s-এ যোগ্য হওয়া যায় না — supplementary education ও instruction-hours documentation লাগে। (২) Biometrics ঢাকায় VFS Global Denmark Visa Application Centre-এ, কিন্তু অফিসিয়াল page দুটি ঠিকানা দেয় (Borak Mehnur, Banani ও পুরনো Delta Life Tower, Gulshan) — online জমার আগে বর্তমান ঠিকানা, appointment-এর নিয়ম আর Embassy + VFS fee-র সঠিক অঙ্ক লিখিতভাবে নিশ্চিত করুন; এই fee-র অঙ্ক Dhaka page-এ প্রকাশিত নয়। (৩) কোনো অফিসিয়াল page Danish Government Scholarship-এর জন্য Bangladesh-এর নাম দেয় না — আপনি non-EU/EEA আবেদনকারী হিসেবে প্রতিযোগিতা করবেন। আপনি এখন যা করবেন: আগে state-approved English-taught programme, সঠিক fee ও ভাষার level লিখিতভাবে, তারপর application, তারপর SIRI।'),
    ], [DK_RUC_BANGLADESH_HSC, DK_UM_DHAKA_WHERE, DK_UM_DHAKA_RESIDENCE], { status: 'partly-verified', discrepancy: b('VFS Dhaka address differs between official um.dk pages (Borak Mehnur, Banani vs Delta Life Tower, Gulshan North).', 'VFS Dhaka-র ঠিকানা অফিসিয়াল um.dk page-এ আলাদা (Borak Mehnur, Banani বনাম Delta Life Tower, Gulshan North)।') }),
    qa('family', b('Can you bring your spouse or children?', 'Spouse বা সন্তান আনা যায় কি?'), [b('Not as a new bachelor’s/master’s student: if you apply for your residence permit on or after 1 October 2026, your spouse/partner and children under 18 cannot be granted accompanying-family permits. PhD students can still bring a spouse/registered or cohabiting partner and children under 18 living at home. What you do now: if family is essential, do not pay tuition on a bachelor’s/master’s plan that assumes they can come.', 'নতুন bachelor’s/master’s student হিসেবে নয়: 1 October 2026 বা তার পরে residence permit-এর আবেদন করলে আপনার spouse/partner ও 18 বছরের কম সন্তান accompanying-family permit পাবেন না। PhD student এখনো spouse/registered বা cohabiting partner ও বাড়িতে থাকা 18 বছরের কম সন্তান আনতে পারেন। আপনি এখন যা করবেন: পরিবার অপরিহার্য হলে, তারা আসতে পারবেন ধরে bachelor’s/master’s পরিকল্পনায় tuition দেবেন না।')], [DK_SIRI_HIGHER_ED, DK_SIRI_NEW_RULES_2026, DK_SIRI_ACCOMPANYING_FAMILY]),
    qa('first-steps', b('What should you do first?', 'প্রথমে কী করবেন?'), [b('In order: (1) Choose a state-approved, English-taught programme and note its exact tuition, application fee, deadline (15 January master’s / 15 March bachelor’s) and language level. (2) Bachelor’s: email the programme about supplementary education after HSC before paying. (3) Budget the full first year (Copenhagen master’s about EUR 31,510–37,800 estimate) without counting on work or scholarship. (4) Apply, pay the first semester/year when admitted, then SIRI ST1 (DKK 3,060) and Dhaka biometrics within 14 days — confirming the VFS address and fees in writing first.', 'ক্রমে: (১) State-approved, English-taught programme বাছুন আর তার সঠিক tuition, application fee, deadline (15 January master’s / 15 March bachelor’s) ও ভাষার level লিখে রাখুন। (২) Bachelor’s: টাকা দেওয়ার আগে HSC-র পর supplementary education নিয়ে programme-কে email করুন। (৩) কাজ বা scholarship-এর ওপর নির্ভর না করে পুরো প্রথম বছরের বাজেট করুন (Copenhagen master’s প্রায় EUR 31,510–37,800 estimate)। (৪) আবেদন করুন, ভর্তি হলে প্রথম semester/বছর পরিশোধ করুন, তারপর SIRI ST1 (DKK 3,060) ও 14 দিনের মধ্যে ঢাকায় biometrics — আগে VFS ঠিকানা ও fee লিখিতভাবে নিশ্চিত করে।')], [DK_SIRI_HIGHER_ED, DK_RUC_BANGLADESH_HSC], { kind: 'guidance' }),
  ],
  life: [
    qa('arrival', b('What happens when you arrive?', 'পৌঁছানোর পর কী হয়?'), [b('Register your residence with your municipality’s Citizen Service (or an International Citizen Service centre) to get a CPR number — Lifeindenmark.dk’s own page states this also issues your health insurance card ("the yellow card"), after which health insurance is covered by the Danish state. Keep your Danish address and do not stay abroad for more than 6 successive months, or your permit lapses, per SIRI’s own page.', 'আপনার municipality-র Citizen Service (বা একটি International Citizen Service centre)-এ আপনার residence register করুন একটি CPR number পাওয়ার জন্য — Lifeindenmark.dk-এর নিজের page বলে এটা আপনার health insurance card ("the yellow card")-ও ইস্যু করে, তারপর health insurance Danish state কভার করে। আপনার Danish address বজায় রাখুন আর 6 ধারাবাহিক মাসের বেশি বিদেশে থাকবেন না, না হলে SIRI-এর নিজের page অনুযায়ী আপনার permit lapse হয়ে যায়।')], [DK_LIFEINDENMARK_ARRIVE, DK_SIRI_HIGHER_ED]),
  ],
  documents: DK_DOCUMENTS,
  degrees: { bachelors: BACHELORS, masters: MASTERS, phd: PHD },
  factors: [
    { id: 'public-tuition', kind: 'estimate', status: 'partly-verified', value: { min: 6000, max: 16000, unit: 'EUR/year (country-wide range; DTU/CBS master’s at the EUR 16,000 upper end — check your programme)', text: b('EUR 6,000–16,000/year, a country-wide range — not a single fixed figure as in Austria.', 'EUR 6,000–16,000/year, একটি দেশব্যাপী range — Austria-র মতো একটি একক নির্দিষ্ট সংখ্যা না।') }, source: DK_SID_TUITION },
    { id: 'funds-to-show', kind: 'fact', status: 'verified', value: { min: 7426, max: 7426, unit: 'DKK/month (2026 level; max DKK 89,112 for 12+ months)', text: b('DKK 7,426 per month (2026 level), up to a maximum of DKK 89,112 for 12 months or more.', 'মাসে DKK 7,426 (2026 level), 12 মাস বা তার বেশির জন্য সর্বোচ্চ DKK 89,112 পর্যন্ত।') }, source: DK_SIRI_HIGHER_ED },
    { id: 'work-during-study', kind: 'fact', status: 'verified', value: { min: 90, max: 90, unit: 'hours/month during term (state-approved programmes only; full-time June–August)', text: b('90 hours/month during term (September–May) and full-time in June–August, for state-approved programmes only.', 'Term-এ (September–May) মাসে 90 ঘণ্টা আর June–August-এ full-time, শুধু state-approved programme-এ।') }, source: DK_SIRI_HIGHER_ED },
    { id: 'post-study-stay', kind: 'fact', status: 'verified', value: { min: 6, max: 12, unit: 'months (job-seeking permit: 12 for normal bachelor’s/master’s, 6 for AP/working-professionals routes, applying on or after 1 Oct 2026; PhD graduates keep 3 years = 36 months)', text: b('1 year for normal bachelor’s/master’s graduates applying on or after 1 October 2026; 6 months for academy profession (AP) and master’s-for-working-professionals routes; 3 years for PhD graduates, unaffected by the change.', '1 October 2026 বা তার পরে আবেদন করা সাধারণ bachelor\'s/master\'s গ্র্যাজুয়েটদের জন্য 1 বছর; academy profession (AP) ও working-professionals master’s পথে 6 মাস; PhD গ্র্যাজুয়েটদের জন্য 3 বছর, পরিবর্তনে অপ্রভাবিত।') }, source: DK_SIRI_NEW_RULES_2026 },
    { id: 'visa-fee', kind: 'fact', status: 'verified', value: { min: 3060, max: 3060, unit: 'DKK (one-time, SIRI processing fee)', text: b('DKK 3,060, a one-time SIRI processing fee.', 'DKK 3,060, একটি one-time SIRI processing fee।') }, source: DK_SIRI_HIGHER_ED },
  ],
};
