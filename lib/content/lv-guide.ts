import type { Bilingual, SourceRef } from '@/lib/models';
import type { CountryGuide, DegreeGuide, GuideAnswer, GuideCost, GuideDocument, GuideKind, GuideStatus } from '@/lib/abroad/guides';
import {
  LV_MFA_BANGLADESH,
  LV_PMLP_GENERAL_EDU_DOCS,
  LV_PMLP_RESIDENCE_HOWTO,
  LV_READ,
  LV_RSU_TUITION,
  LV_RTU_APPLY_PROGRAMMES,
  LV_RTU_SCHOLARSHIPS,
  LV_STUDYINLATVIA_ELIGIBLE_COUNTRIES,
  LV_STUDYINLATVIA_FEES,
  LV_STUDYINLATVIA_SCHOLARSHIPS,
  LV_STUDYINLATVIA_VISA,
  LV_EC_LATVIA_PROFILE,
  LV_LM_MINIMUM_WAGE,
  LV_MFA_APPLYING_VISA,
  LV_MFA_CONSULAR_FEE,
  LV_MFA_VISA_DOCUMENTS,
  LV_PMLP_AFTER_GRADUATION,
  LV_PMLP_FINANCIAL_MEANS,
  LV_PMLP_HIGHER_EDU_DOCS,
  LV_PMLP_NEW_LAW,
  LV_RSU_ADDITIONAL,
  LV_RTU_STATE_FEES,
  LV_STUDYINLATVIA_WORK,
  LV_STUDYINLATVIA_WORK_RULE,
  LV_UL_BACHELOR_ADMISSION,
  LV_VIAA_FINANCIAL,
  LV_VIAA_PORTAL,
  LV_VIAA_RESULTS_2026,
  LV_VIAA_STUDIES,
  LV_UL_DEGREE_STUDIES,
  LV_UL_LANGUAGE,
  LV_UL_LAW_PROGRAMME,
  LV_UL_VISAS,
  LV_RTU_ADMISSION,
  LV_RSU_WHEN_APPLY,
  LV_RSU_ENGLISH,
} from './lv-sources';

/**
 * Latvia reading guide, researched on its own from Latvia's own official
 * sources (PMLP — Pilsonības un migrācijas lietu pārvalde / Office of
 * Citizenship and Migration Affairs, Latvia's own residence-permit
 * authority, pmlp.gov.lv; the Ministry of Foreign Affairs' own Embassy of
 * Latvia in India page, which has territorial consular competence for
 * Bangladesh, mfa.gov.lv; and the official pages of the University of
 * Latvia (UL), Riga Technical University (RTU) and Rīga Stradiņš University
 * (RSU)), plus Study in Latvia, the national higher-education promotion
 * portal, cross-checked wherever possible against the universities' and
 * PMLP’s own pages. Nothing is taken from another country's guide. Latvia
 * IS an EU/Schengen member state (like Malta and Poland, built earlier this
 * session), but Bangladesh is specifically named by Latvia's own pages as
 * one of the "additional assessment" countries: unlike most visa-free or
 * ordinary visa-required nationalities, a Bangladeshi applicant cannot get
 * the residence-permit invitation processed by the university alone and
 * must apply for both the residence permit and the long-stay (D) visa in
 * person at the Embassy of Latvia in India — a different process from
 * Malta's own in-country-only Expatriates Portal system or Poland's own
 * D-type-visa-then-Voivodeship-Office system, both built earlier this
 * session. Amounts stay in euro (EUR), the source's own currency. It
 * covers Bachelor’s, Master’s and PhD study for Bangladeshi students.
 * Re-verified 2026-12-14 (Batch 6): new Immigration Law in force
 * 15 September 2026 (family restricted to NATO citizens and doctoral
 * students; residence-permit processing max four months; first-permit
 * documents in Latvian or English, renewals in Latvian only — PMLP);
 * funds planning figure EUR 780/month (= 2026 minimum wage) against
 * older PMLP pages still showing EUR 620/500; state scholarship
 * EUR 500/500/700 and Bangladesh still not among the 39 eligible
 * countries; Embassy of Latvia in India website temporarily offline
 * on 2026-12-14, so the Delhi appointment detail could not be
 * re-read that day and is flagged for written confirmation.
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
  'University of Latvia (UL), Riga Technical University (RTU) and Rīga Stradiņš University (RSU) are not identical: each sets its own tuition fee per programme on its own fee pages, and application steps and deadlines differ between them. Always check the exact programme on the institution’s own admissions page.',
  'University of Latvia (UL), Riga Technical University (RTU), আর Rīga Stradiņš University (RSU) একরকম না: প্রত্যেকে তার নিজের fee page-এ প্রতি programme অনুযায়ী আলাদা tuition fee ঠিক করে, আর application-এর পদক্ষেপ আর deadline প্রতিটিতে আলাদা। সবসময় প্রতিষ্ঠানের নিজের admissions page-এ সঠিক programme দেখে নিন।',
);

const ADDITIONAL_ASSESSMENT_NOTE = b(
  'Latvia is an EU/Schengen member. Bangladesh is one of the countries named on Latvia’s own official lists whose citizens require "additional assessment" before a visa or residence permit is issued. This means you cannot simply arrive on any Schengen visa and sort out the residence permit inside Latvia the way some other nationalities can — you must apply for the residence permit, and then the long-stay (D) visa, in person at the Embassy of Latvia in India (New Delhi), which has territorial consular competence for Bangladesh. There is no Latvian visa desk in Dhaka for this route.',
  'Latvia EU/Schengen সদস্য। Bangladesh Latvia-র নিজের official তালিকায় নাম থাকা দেশগুলোর একটি, যাদের নাগরিকদের visa বা residence permit দেওয়ার আগে "additional assessment" (বাড়তি যাচাই) লাগে। মানে আপনি কোনো Schengen visa নিয়ে পৌঁছে Latvia-র ভেতরে permit ঠিক করতে পারবেন না, যেমন অন্য কিছু জাতীয়তা পারে — আপনাকে ভারতে Latvia-র Embassy-তে (New Delhi) সশরীরে প্রথমে residence permit, তারপর long-stay (D) visa-র আবেদন করতে হবে। Bangladesh-এর জন্য ওই Embassy-রই territorial consular competence আছে। এই route-এর জন্য ঢাকায় Latvia-র কোনো visa desk নেই।',
);

// ------------------------------------------------------------------ shared answers

const visaRequired = (id: string) =>
  qa(
    id,
    b('Does a Bangladeshi student need a visa to study in Latvia?', 'Bangladesh-এর student-দের Latvia-এ পড়তে visa লাগে কি?'),
    [
      b(
        'Yes — and the order matters. First the university gets your invitation approved by PMLP (the Office of Citizenship and Migration Affairs). Then you apply in person at the Embassy of Latvia in India for the residence permit. Only after PMLP grants residence rights do you apply at the same embassy for the long-stay (D) visa to travel; you collect the permit card in Latvia. The University of Latvia’s own visa page lists Bangladesh among the "additional assessment" countries and says the university has no right to do this step for you.',
        'হ্যাঁ — আর ক্রমটা গুরুত্বপূর্ণ। প্রথমে university PMLP (Office of Citizenship and Migration Affairs) থেকে আপনার invitation অনুমোদন করায়। তারপর আপনি ভারতে Latvia-র Embassy-তে সশরীরে residence permit-এর আবেদন করেন। PMLP residence-এর অধিকার দিলেই কেবল একই Embassy-তে যাওয়ার জন্য long-stay (D) visa-র আবেদন করেন; permit card Latvia-এ গিয়ে সংগ্রহ করেন। University of Latvia-র নিজের visa page Bangladesh-কে "additional assessment" দেশের তালিকায় রাখে এবং বলে এই ধাপ আপনার পক্ষে করার অধিকার university-র নেই।',
      ),
      ADDITIONAL_ASSESSMENT_NOTE,
      b(
        'Honest limit, checked 14 December 2026: the Embassy of Latvia in India website was temporarily offline that day (Latvian mission websites are moving to a new platform), so the exact appointment method for Bangladeshi students could not be re-read. The Foreign Ministry’s general page (updated 17 June 2026) says visa applications to Latvian missions are lodged through VFS Global, with details on the mission website — but that does not by itself prove the residence-permit application in Delhi is taken by VFS rather than the Embassy counter. Decision path, in this order: (1) as soon as you are admitted, email your university coordinator first and ask exactly: "For a Bangladeshi citizen, where do I submit the residence-permit application in New Delhi — Embassy counter or VFS Global — how is the appointment booked, and is the later D visa also there?"; (2) if the university cannot answer in writing, email the Foreign Ministry (pasts@mfa.gov.lv) the same questions plus the exact student consular fee and payment method; (3) do not book flights, pay an agent, or apply for the Indian visa until you hold that written reply — a screenshot of an agent chat is not confirmation. Safe timing (estimate, not an official promise): start this at admission, at least 5–6 months before classes, because PMLP may take up to four months after submission and the D-visa and Indian-visa steps come in addition. You will also need an Indian visa and travel to New Delhi — that cost and timing are not in any Latvian official figure, so budget them separately and do not assume one trip is enough.',
        'সৎ সীমা, 14 December 2026-এ যাচাই: ওই দিন ভারতে Latvia-র Embassy-র website সাময়িকভাবে বন্ধ ছিল (Latvia-র mission website নতুন platform-এ যাচ্ছে), তাই Bangladeshi student-দের appointment ঠিক কীভাবে নিতে হয় তা আবার পড়া যায়নি। পররাষ্ট্র মন্ত্রণালয়ের সাধারণ page (17 June 2026 হালনাগাদ) বলে Latvia-র mission-এ visa আবেদন VFS Global-এর মাধ্যমে জমা হয়, বিস্তারিত mission-এর website-এ — কিন্তু এতে প্রমাণ হয় না Delhi-তে residence-permit আবেদন Embassy counter-এর বদলে VFS নেয়। সিদ্ধান্ত-পথ, এই ক্রমে: (১) ভর্তি হলেই প্রথমে university coordinator-কে email করে হুবহু জিজ্ঞাসা করুন: "Bangladeshi নাগরিক হিসেবে New Delhi-তে residence-permit আবেদন ঠিক কোথায় জমা দেব — Embassy counter না VFS Global — appointment কীভাবে book হয়, আর পরের D visa-ও কি সেখানেই?"; (২) university লিখিতভাবে উত্তর দিতে না পারলে একই প্রশ্নসহ student-এর সঠিক consular fee ও payment পদ্ধতি পররাষ্ট্র মন্ত্রণালয়কে (pasts@mfa.gov.lv) email করুন; (৩) সেই লিখিত উত্তর হাতে না পাওয়া পর্যন্ত flight book, agent-কে টাকা, বা Indian visa-র আবেদন করবেন না — agent chat-এর screenshot নিশ্চিতকরণ নয়। নিরাপদ সময়সূচি (estimate, official প্রতিশ্রুতি নয়): ভর্তির সময়ই শুরু করুন, ক্লাস শুরুর অন্তত 5–6 মাস আগে, কারণ জমার পর PMLP চার মাস পর্যন্ত নিতে পারে এবং D visa ও Indian visa তার ওপরে আসে। আপনার Indian visa আর New Delhi যাওয়াও লাগবে — সেই খরচ ও সময় Latvia-র কোনো official অঙ্কে নেই, তাই আলাদা বাজেট রাখুন এবং একবার যাওয়াই যথেষ্ট ধরে নেবেন না।',
      ),
    ],
    [LV_MFA_BANGLADESH, LV_UL_VISAS, LV_MFA_APPLYING_VISA],
    { allDegrees: true, status: 'partly-verified' },
  );

const permitProcess = (id: string) =>
  qa(
    id,
    b('How does the residence permit application work, how much are the fees, and how long does it take?', 'Residence permit আবেদন কীভাবে হয়, fee কত, আর কত সময় লাগে?'),
    [
      b(
        'Step by step: (1) you are admitted, sign the study agreement and pay what the university asks; (2) the university sends PMLP your passport copy, date and place of birth, citizenship, home address and the embassy where you will submit, and PMLP approves the invitation; (3) you submit in person in New Delhi: invitation, application form, passport (valid at least 3 months beyond the planned permit), photo, proof of study-fee payment, police-clearance statement if you lived over 12 months in a country, proof of funds, proof of accommodation, study agreement, the AIC (Academic Information Centre) decision on your prior education, and the state-duty payment; (4) after PMLP approves, you apply for the D visa. Under the new Immigration Law in force since 15 September 2026, first-permit documents may be in Latvian or English, but renewal documents must be in Latvian only — plan for that from year two.',
        'ধাপে ধাপে: (১) আপনি ভর্তি হন, study agreement সই করেন এবং university যা চায় পরিশোধ করেন; (২) university PMLP-কে আপনার passport copy, জন্মের তারিখ ও স্থান, citizenship, বাড়ির ঠিকানা আর কোন Embassy-তে জমা দেবেন তা পাঠায়, PMLP invitation অনুমোদন করে; (৩) আপনি New Delhi-তে সশরীরে জমা দেন: invitation, আবেদন form, passport (পরিকল্পিত permit-এর অন্তত 3 মাস বেশি valid), ছবি, study-fee পরিশোধের প্রমাণ, কোনো দেশে 12 মাসের বেশি থাকলে police-clearance statement, টাকার প্রমাণ, থাকার জায়গার প্রমাণ, study agreement, আগের শিক্ষা নিয়ে AIC (Academic Information Centre)-এর decision, আর state-duty পরিশোধ; (৪) PMLP অনুমোদনের পর D visa-র আবেদন করেন। 15 September 2026 থেকে চালু নতুন Immigration Law অনুযায়ী প্রথম permit-এর documents Latvian বা English-এ হতে পারে, কিন্তু renewal-এর documents শুধু Latvian-এ — দ্বিতীয় বছর থেকে এটা মাথায় রাখুন।',
      ),
      b(
        'Fees (official figures, re-checked 14 December 2026): examination of residence-permit documents EUR 160 (30 days), EUR 280 (10 working days) or EUR 560 (5 working days); long-stay (D) visa EUR 90. In addition, from 1 May 2026 the Foreign Ministry charges consular remuneration of EUR 180 or EUR 252 for receiving and forwarding residence-permit documents through a mission, depending on the purpose — the official MFA page read on 14 December 2026 still does not say which of the two a full-time student pays. Decision path: budget EUR 252 (known total EUR 502) until you hold a written reply; ask first your university coordinator, then pasts@mfa.gov.lv, exactly: "As a Bangladeshi full-time student submitting residence-permit documents in New Delhi, do I pay EUR 180 or EUR 252 consular remuneration, is there any extra scanning/service charge, and how is it paid — card or transfer?" Do not travel or pay anyone the lower figure on an agent’s word. Timing: PMLP says the new law shortened the maximum residence-permit processing time to no more than four months from submission, and the University of Latvia says the whole procedure takes over 40 days. Because Bangladesh needs additional assessment, do not plan on the fastest 5- or 10-day track working for you — apply as early as your university allows.',
        'Fee (official অঙ্ক, 14 December 2026-এ আবার যাচাই): residence-permit documents পরীক্ষা EUR 160 (30 দিন), EUR 280 (10 কর্মদিবস) বা EUR 560 (5 কর্মদিবস); long-stay (D) visa EUR 90। এর ওপরে, 1 May 2026 থেকে পররাষ্ট্র মন্ত্রণালয় mission-এর মাধ্যমে residence-permit documents গ্রহণ ও পাঠানোর জন্য উদ্দেশ্য অনুযায়ী EUR 180 বা EUR 252 consular remuneration নেয় — 14 December 2026-এ পড়া official MFA page-এ এখনো বলা নেই full-time student কোনটা দেবেন। সিদ্ধান্ত-পথ: লিখিত উত্তর হাতে না পাওয়া পর্যন্ত EUR 252 বাজেট রাখুন (জানা মোট EUR 502); প্রথমে university coordinator-কে, তারপর pasts@mfa.gov.lv-কে হুবহু জিজ্ঞাসা করুন: "New Delhi-তে residence-permit documents জমা দেওয়া Bangladeshi full-time student হিসেবে আমি EUR 180 না EUR 252 consular remuneration দেব, scanning/service-এর বাড়তি charge আছে কি, আর payment কীভাবে — card না transfer?" Agent-এর কথায় কম অঙ্ক ধরে যাত্রা বা কাউকে টাকা দেবেন না। সময়: PMLP বলে নতুন আইনে residence-permit processing-এর সর্বোচ্চ সময় জমা থেকে চার মাসের বেশি নয়, আর University of Latvia বলে পুরো procedure-এ 40 দিনের বেশি লাগে। Bangladesh-এর বাড়তি যাচাই লাগে বলে সবচেয়ে দ্রুত 5 বা 10 দিনের track আপনার ক্ষেত্রে কাজ করবে ধরে পরিকল্পনা করবেন না — university যত আগে অনুমতি দেয় তত আগে আবেদন করুন।',
      ),
    ],
    [LV_UL_VISAS, LV_MFA_BANGLADESH, LV_PMLP_RESIDENCE_HOWTO, LV_RTU_STATE_FEES, LV_MFA_CONSULAR_FEE, LV_PMLP_NEW_LAW],
    { allDegrees: true, status: 'partly-verified' },
  );

const funds = (id: string) =>
  qa(
    id,
    b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'),
    [
      b(
        'Plan around EUR 780 per month — EUR 9,360 for 12 months. That is Latvia’s minimum monthly wage from 1 January 2026 (Ministry of Welfare), and both the Foreign Ministry’s visa-documents page and PMLP’s financial-means page use EUR 780 (the minimum wage) for a stay over 30 days; the University of Latvia’s degree-level visa page likewise asks for at least EUR 780/month, shown with an original stamped and signed bank statement plus a bank-card copy, valid 3 months from approval. This is money you must show, not an extra fee added to tuition and living costs.',
        'মাসে EUR 780 ধরে পরিকল্পনা করুন — 12 মাসে EUR 9,360। এটা 1 January 2026 থেকে Latvia-র ন্যূনতম মাসিক বেতন (Ministry of Welfare), আর পররাষ্ট্র মন্ত্রণালয়ের visa-documents page ও PMLP-র financial-means page দুটোই 30 দিনের বেশি থাকার জন্য EUR 780 (ন্যূনতম বেতন) ব্যবহার করে; University of Latvia-র degree-level visa page-ও অন্তত মাসে EUR 780 চায়, original stamp ও signature-সহ bank statement আর bank-card copy দিয়ে, approval থেকে 3 মাস valid। এটা দেখানোর টাকা, tuition ও থাকা-খাওয়ার ওপরে বাড়তি fee নয়।',
      ),
      b(
        'Why you may see smaller numbers: older PMLP pages still show EUR 620/month (higher-education document list) and EUR 500/month (general education and after-graduation pages, one updated 22 April 2022). Those pages were not updated to the 2026 minimum wage. Do not budget on EUR 500 or EUR 620. Decision path, in this order: (1) before paying tuition, email your university coordinator exactly: "For my 2027 residence-permit application, must I show EUR 780 per month, for how many months, whose bank statement is accepted — mine or a parent/sponsor’s — and if a sponsor’s, what relationship proof and notarised undertaking are needed, how old may the statement be, and must the balance have been held for a set period?"; (2) if the reply is unclear, put the same questions to PMLP (mn@pmlp.gov.lv) and follow PMLP’s answer over the university’s. Safe plan until then (estimate): keep EUR 9,360 in your own name for 12 months and do not rely on a sponsor or a last-minute deposit. Keep the written answer; if the minimum wage rises for 2027, the figure will rise with it.',
        'ছোট অঙ্ক কেন দেখতে পারেন: পুরনো PMLP page-এ এখনো মাসে EUR 620 (higher-education document তালিকা) আর মাসে EUR 500 (general education ও after-graduation page, একটি 22 April 2022 হালনাগাদ) আছে। ওই page-গুলো 2026-এর ন্যূনতম বেতনে হালনাগাদ হয়নি। EUR 500 বা EUR 620 ধরে বাজেট করবেন না। সিদ্ধান্ত-পথ, এই ক্রমে: (১) tuition দেওয়ার আগে university coordinator-কে email করে হুবহু জিজ্ঞাসা করুন: "2027-এ আমার residence-permit আবেদনে মাসে EUR 780 দেখাতে হবে কি, কত মাসের জন্য, কার bank statement চলবে — আমার নাকি বাবা-মা/sponsor-এর — sponsor হলে সম্পর্কের কী প্রমাণ ও notarised undertaking লাগবে, statement কত পুরনো হতে পারে, আর balance নির্দিষ্ট সময় ধরে থাকতে হবে কি?"; (২) উত্তর অস্পষ্ট হলে একই প্রশ্ন PMLP-কে (mn@pmlp.gov.lv) করুন এবং university-র চেয়ে PMLP-র উত্তর মানুন। ততদিন নিরাপদ পরিকল্পনা (estimate): নিজের নামে 12 মাসের EUR 9,360 রাখুন, sponsor বা শেষ মুহূর্তের deposit-এর ওপর নির্ভর করবেন না। লিখিত উত্তর রেখে দিন; 2027-এ ন্যূনতম বেতন বাড়লে অঙ্কটাও বাড়বে।',
      ),
    ],
    [LV_MFA_VISA_DOCUMENTS, LV_PMLP_FINANCIAL_MEANS, LV_LM_MINIMUM_WAGE, LV_UL_VISAS, LV_PMLP_HIGHER_EDU_DOCS],
    { allDegrees: true, status: 'partly-verified', discrepancy: b('Current official pages (Foreign Ministry, PMLP financial means, University of Latvia) point to EUR 780/month, the 2026 minimum wage; older PMLP document pages still show EUR 620 and EUR 500/month and appear not updated.', 'বর্তমান official page (পররাষ্ট্র মন্ত্রণালয়, PMLP financial means, University of Latvia) মাসে EUR 780-এর দিকে নির্দেশ করে, যা 2026-এর ন্যূনতম বেতন; পুরনো PMLP document page-এ এখনো মাসে EUR 620 ও EUR 500 আছে এবং হালনাগাদ হয়নি বলে মনে হয়।') },
  );

const work = (id: string) =>
  qa(
    id,
    b('Can you work while studying in Latvia, and how many hours?', 'Latvia-এ পড়ার পাশাপাশি কাজ করা যায় কি, আর কত ঘণ্টা?'),
    [
      b(
        'Yes, and the rule depends on your degree level. Study in Latvia states a full-time Bachelor’s student may work up to 20 hours/week part-time, or 40 hours/week during holidays, with any employer; a full-time Master’s or doctoral student may work with no hour restriction. No separate work permit is needed beyond the study residence permit. PMLP’s summary of the new Immigration Law (15 September 2026) does not announce a change to these hours, but your own permit decision is what counts — read it when it arrives and ask PMLP or your university in writing if the work right printed on it differs. Do not budget your tuition on part-time work: 20 hours a week at student jobs is support money, not a funding plan.',
        'হ্যাঁ, আর নিয়ম আপনার degree level-এর ওপর নির্ভর করে। Study in Latvia বলে full-time Bachelor’s student সপ্তাহে 20 ঘণ্টা পর্যন্ত part-time, বা ছুটিতে সপ্তাহে 40 ঘণ্টা, যেকোনো employer-এর কাছে কাজ করতে পারেন; full-time Master’s বা doctoral student কোনো ঘণ্টার সীমা ছাড়াই কাজ করতে পারেন। Study residence permit-এর বাইরে আলাদা work permit লাগে না। নতুন Immigration Law (15 September 2026) নিয়ে PMLP-র সারাংশে এই ঘণ্টা বদলের কথা নেই, কিন্তু আপনার নিজের permit decision-ই আসল — এলে পড়ে দেখুন, আর তাতে লেখা কাজের অধিকার আলাদা হলে PMLP বা university-কে লিখে জিজ্ঞাসা করুন। Part-time কাজের ওপর tuition-এর বাজেট করবেন না: সপ্তাহে 20 ঘণ্টা student job সহায়ক টাকা, funding পরিকল্পনা নয়।',
      ),
    ],
    [LV_STUDYINLATVIA_WORK, LV_STUDYINLATVIA_WORK_RULE, LV_PMLP_NEW_LAW],
    { allDegrees: true, status: 'partly-verified' },
  );

const after = (id: string) =>
  qa(
    id,
    b('Can you stay in Latvia to work after graduating?', 'পড়া শেষে Latvia-এ কাজের জন্য থাকা যায়?'),
    [
      b(
        'Partly, and it is not an open work permit. Study in Latvia states the residence permit covers the study period plus 4 months after graduation at every level, and Master’s and doctoral graduates may additionally request a 9-month extension to look for a job. PMLP’s own after-graduation page describes that post-study permit for full-time Master’s/doctoral graduates with a state-recognised diploma and warns plainly: "this permit does not include the right to employment." So the 9 months are for job-search; to actually start a job, your employer must arrange the employment basis/permit first. Bachelor’s graduates do not get the extra 9 months — use the 4 months to apply for a Master’s or a job-based permit, and start before you graduate.',
        'আংশিকভাবে, আর এটা open work permit নয়। Study in Latvia বলে residence permit পড়াশোনার সময়ের সঙ্গে গ্র্যাজুয়েশনের পর 4 মাস কভার করে সব level-এ, আর Master’s ও doctoral গ্র্যাজুয়েটরা চাকরি খোঁজার জন্য আরও 9 মাসের extension চাইতে পারেন। PMLP-র নিজের after-graduation page full-time Master’s/doctoral গ্র্যাজুয়েটদের (state-recognised diploma-সহ) এই post-study permit বর্ণনা করে এবং স্পষ্ট সতর্ক করে: "এই permit-এ চাকরির অধিকার নেই।" মানে 9 মাস চাকরি খোঁজার জন্য; আসলে কাজ শুরু করতে employer-কে আগে employment ভিত্তি/permit ঠিক করতে হবে। Bachelor’s গ্র্যাজুয়েটরা বাড়তি 9 মাস পান না — 4 মাস Master’s বা চাকরি-ভিত্তিক permit-এর আবেদনে ব্যবহার করুন, আর গ্র্যাজুয়েশনের আগেই শুরু করুন।',
      ),
      b(
        'Timing warning — official pages differ: Study in Latvia says request the 9-month extension before your current permit expires; PMLP’s after-graduation page says apply within three months after obtaining the diploma. Both cannot be followed at once in every case. Safe path that satisfies both: treat your deadline as the earlier of (a) the day before your current permit expires and (b) three months after your diploma date, and submit by that earlier date. In your final semester — at least two months before graduating (estimate) — email PMLP (mn@pmlp.gov.lv) exactly: "I graduate on [date], my permit expires on [date]; by what exact date must I apply for the 9-month post-graduation permit, and what funds must I show?" Keep the reply, but do not let the earlier date pass while waiting for it.',
        'সময় নিয়ে সতর্কতা — official page একমত নয়: Study in Latvia বলে বর্তমান permit শেষ হওয়ার আগে 9 মাসের extension চাইতে হবে; PMLP-র after-graduation page বলে diploma পাওয়ার তিন মাসের মধ্যে আবেদন করতে হবে। সব ক্ষেত্রে দুটো একসঙ্গে মানা যায় না। দুটোই মানে এমন নিরাপদ পথ: আপনার deadline ধরুন (ক) বর্তমান permit শেষের আগের দিন ও (খ) diploma-র তিন মাস পর — এই দুটির মধ্যে আগের তারিখটি, এবং সেই আগের তারিখের মধ্যেই জমা দিন। শেষ semester-এ — গ্র্যাজুয়েশনের অন্তত দুই মাস আগে (estimate) — PMLP-কে (mn@pmlp.gov.lv) email করে হুবহু জিজ্ঞাসা করুন: "আমি [তারিখ]-এ গ্র্যাজুয়েট হব, আমার permit শেষ [তারিখ]-এ; 9 মাসের post-graduation permit-এর আবেদন ঠিক কোন তারিখের মধ্যে করতে হবে, আর কত টাকা দেখাতে হবে?" উত্তর রেখে দিন, কিন্তু উত্তরের অপেক্ষায় আগের তারিখটা পার হতে দেবেন না।',
      ),
    ],
    [LV_STUDYINLATVIA_VISA, LV_PMLP_AFTER_GRADUATION],
    { status: 'partly-verified', discrepancy: b('Study in Latvia: request the 9-month extension before the permit expires. PMLP after-graduation page: apply within three months after the diploma, and the permit does not include the right to employment.', 'Study in Latvia: permit শেষ হওয়ার আগে 9 মাসের extension চাইতে হবে। PMLP after-graduation page: diploma-র তিন মাসের মধ্যে আবেদন, আর permit-এ চাকরির অধিকার নেই।') },
  );

const scholarships = (id: string) =>
  qa(
    id,
    b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'),
    [
      b(
        'For the Latvian state scholarship, no — not as a Bangladeshi citizen in the 2026/2027 call. VIAA (the State Education Development Agency) says applicants must be citizens of one of 39 eligible partner countries; the official list does not include Bangladesh, because the scholarship runs under bilateral education/science agreements or reciprocity. The amounts after the 26 May 2026 amendment are EUR 500/month for Bachelor’s, EUR 500/month for Master’s (down from EUR 600) and EUR 700/month for PhD, for up to 10 months (11 for PhD), and VIAA says it does not fully cover study or living costs. Bachelor’s applicants must already have completed at least one academic year. The next call is 1 February–1 April 2027 — check the new country list then, in case Bangladesh is added, but do not plan your budget on it.',
        'Latvian state scholarship-এর ক্ষেত্রে না — 2026/2027 call-এ Bangladeshi নাগরিক হিসেবে নয়। VIAA (State Education Development Agency) বলে আবেদনকারীকে 39টি যোগ্য partner দেশের একটির নাগরিক হতে হবে; official তালিকায় Bangladesh নেই, কারণ scholarship bilateral education/science agreement বা reciprocity-র অধীনে চলে। 26 May 2026 সংশোধনের পর অঙ্ক Bachelor’s-এ মাসে EUR 500, Master’s-এ মাসে EUR 500 (EUR 600 থেকে কমেছে) আর PhD-তে মাসে EUR 700, সর্বোচ্চ 10 মাস (PhD-তে 11 মাস), আর VIAA বলে এতে পড়া বা থাকা-খাওয়ার পুরো খরচ ওঠে না। Bachelor’s আবেদনকারীর অন্তত এক academic year শেষ থাকতে হয়। পরের call 1 February–1 April 2027 — তখন নতুন দেশের তালিকা দেখুন, Bangladesh যোগ হলে ভালো, কিন্তু এর ওপর বাজেটের পরিকল্পনা করবেন না।',
      ),
      b(
        'No university scholarship or fee waiver confirmed open to Bangladeshi applicants was found on the UL, RTU or RSU pages read for this guide. If a university offers you a discount, get the amount, duration and conditions in the study agreement itself before paying — an agent’s promise is not a scholarship.',
        'এই guide-এর জন্য পড়া UL, RTU বা RSU page-এ Bangladeshi আবেদনকারীদের জন্য খোলা বলে নিশ্চিত কোনো university scholarship বা fee waiver পাওয়া যায়নি। University ছাড় দিলে টাকা দেওয়ার আগে অঙ্ক, মেয়াদ ও শর্ত study agreement-এই লিখিয়ে নিন — agent-এর প্রতিশ্রুতি scholarship নয়।',
      ),
    ],
    [LV_VIAA_PORTAL, LV_VIAA_FINANCIAL, LV_VIAA_STUDIES, LV_VIAA_RESULTS_2026, LV_STUDYINLATVIA_ELIGIBLE_COUNTRIES, LV_RTU_SCHOLARSHIPS],
    { status: 'verified' },
  );

// ------------------------------------------------------------------ documents

const AUTHORITY = b('PMLP (Pilsonības un migrācijas lietu pārvalde), via the Embassy of Latvia in India for Bangladeshi applicants.', 'PMLP (Pilsonības un migrācijas lietu pārvalde), Bangladeshi আবেদনকারীদের জন্য ভারতে Latvia-র Embassy-র মাধ্যমে।');

export const LV_DOCUMENTS: GuideDocument[] = [
  {
    id: 'passport',
    name: b('Valid passport (3+ months beyond the planned permit)', 'বৈধ passport (পরিকল্পিত permit-এর চেয়ে 3+ মাস বেশি)'),
    why: b('The University of Latvia’s own visa page requires the passport to stay valid for at least 3 months longer than the planned residence-permit term, and PMLP’s own general guidance also requires a full, valid travel document.', 'University of Latvia-র নিজের visa page passport-কে পরিকল্পিত residence-permit মেয়াদের চেয়ে অন্তত 3 মাস বেশি valid থাকতে বলে, আর PMLP-র নিজের general guidance-ও একটি পূর্ণ, valid travel document চায়।'),
    who: AUTHORITY,
    when: b('With the residence-permit application, at the Embassy of Latvia in India.', 'Residence-permit application-এর সঙ্গে, ভারতে Latvia-র Embassy-তে।'),
    where: b('Submitted in person; the original must be presented.', 'সশরীরে জমা দিতে হয়; original দেখাতে হয়।'),
    prepare: b('Renew an expiring passport well before applying — the permit cannot extend beyond it.', 'আবেদনের ভালো আগেই মেয়াদ শেষ হওয়ার কাছাকাছি passport renew করুন — permit এর বেশি হতে পারবে না।'),
    groups: ['general', 'visa'],
    sources: [LV_UL_VISAS],
  },
  {
    id: 'invitation',
    name: b('Residence-permit invitation document', 'Residence-permit invitation document (আমন্ত্রণপত্র)'),
    why: b('For Bangladesh, an "additional assessment" country, the university first sends PMLP the student’s basic data to get an invitation approved, before the student can submit the actual application at the embassy.', 'Bangladesh-এর জন্য, একটি "additional assessment" দেশ, university প্রথমে PMLP-কে student-এর basic data পাঠায় একটি invitation অনুমোদনের জন্য, student embassy-তে আসল application জমা দেওয়ার আগে।'),
    who: b('The chosen Latvian university, submitted to PMLP.', 'বাছাই করা Latvian university, PMLP-কে জমা দেওয়া হয়।'),
    when: b('After the student is accepted, before applying at the embassy.', 'Student ভর্তি হওয়ার পর, embassy-তে আবেদনের আগে।'),
    where: b('University coordinator ↔ PMLP, then forwarded to the student for the embassy application.', 'University coordinator ↔ PMLP, তারপর student-এর কাছে embassy application-এর জন্য পাঠানো হয়।'),
    prepare: b('Give your university your accommodation address in Latvia and the embassy you will apply at as soon as you know them, so the invitation is accurate.', 'Latvia-এ আপনার accommodation address আর যে embassy-তে আবেদন করবেন তা জানার সাথে সাথে আপনার university-কে দিন, যাতে invitation সঠিক হয়।'),
    groups: ['general', 'visa'],
    sources: [LV_UL_VISAS],
  },
  {
    id: 'study-agreement',
    name: b('Study agreement with the university', 'University-র সাথে study agreement'),
    why: b('PMLP’s own guidance requires a contract on studies in the Republic of Latvia for accredited educational institutions/universities, confirming the course and its duration.', 'PMLP-র নিজের guidance accredited educational institution/university-র জন্য Latvia Republic-এ পড়াশোনার একটি contract চায়, course আর এর দৈর্ঘ্য নিশ্চিত করতে।'),
    who: b('Your Latvian university.', 'আপনার Latvian university।'),
    when: b('Issued after admission; needed for both the embassy visa/permit application and arrival.', 'ভর্তির পর ইস্যু হয়; embassy visa/permit application আর পৌঁছানো দুটোর জন্যই লাগে।'),
    where: b('Two originals signed; one kept by the university, one by the student until graduation.', 'দুই original সাইন করা হয়; একটি university-র কাছে, একটি student-এর কাছে গ্র্যাজুয়েশন পর্যন্ত থাকে।'),
    prepare: b('Keep your copy safe for the whole duration of your studies — it may be requested at renewal.', 'পুরো পড়াশোনার সময়ের জন্য আপনার কপি সাবধানে রাখুন — renewal-এ চাওয়া হতে পারে।'),
    groups: ['general', 'program', 'visa'],
    sources: [LV_PMLP_RESIDENCE_HOWTO],
  },
  {
    id: 'proof-of-funds',
    name: b('Proof of sufficient funds (subsistence)', 'পর্যাপ্ত funds-এর proof (subsistence)'),
    why: b('Plan on EUR 780/month (EUR 9,360 for 12 months), the 2026 minimum wage used by the Foreign Ministry, PMLP’s financial-means page and the University of Latvia; older PMLP pages still showing EUR 620/500 appear not updated. Shown via an original bank statement plus a bank-card copy, valid 3 months from approval.', 'মাসে EUR 780 (12 মাসে EUR 9,360) ধরে পরিকল্পনা করুন — 2026-এর ন্যূনতম বেতন, যা পররাষ্ট্র মন্ত্রণালয়, PMLP-র financial-means page আর University of Latvia ব্যবহার করে; পুরনো PMLP page-এর EUR 620/500 হালনাগাদ হয়নি বলে মনে হয়। Original bank statement আর bank-card copy দিয়ে দেখাতে হয়, approval থেকে 3 মাস valid।'),
    who: AUTHORITY,
    when: b('With the residence-permit application, and refreshed at each extension.', 'Residence-permit application-এর সঙ্গে, আর প্রতি extension-এ নতুন করে।'),
    where: b('Submitted at the Embassy of Latvia in India.', 'ভারতে Latvia-র Embassy-তে জমা দিতে হয়।'),
    prepare: b('Before paying tuition: ask your university coordinator in writing how many months at EUR 780, whose statement (own or sponsor), sponsor relationship/notarised undertaking, statement age and balance-holding period; if unclear, ask PMLP (mn@pmlp.gov.lv) and follow PMLP. Safe estimate until then: EUR 9,360 in your own name. Do not budget on EUR 500/620.', 'Tuition দেওয়ার আগে: university coordinator-কে লিখে জিজ্ঞাসা করুন EUR 780 করে কত মাস, কার statement (নিজের না sponsor), sponsor-এর সম্পর্ক/notarised undertaking, statement-এর বয়স ও balance ধরে রাখার সময়; অস্পষ্ট হলে PMLP-কে (mn@pmlp.gov.lv) জিজ্ঞাসা করে PMLP-র উত্তর মানুন। ততদিন নিরাপদ estimate: নিজের নামে EUR 9,360। EUR 500/620 ধরে বাজেট করবেন না।'),
    groups: ['general', 'visa', 'bangladesh'],
    sources: [LV_MFA_VISA_DOCUMENTS, LV_PMLP_FINANCIAL_MEANS, LV_UL_VISAS],
  },
  {
    id: 'police-clearance',
    name: b('Police-clearance (no-criminal-conviction) certificate', 'Police-clearance (no-criminal-conviction) certificate (পুলিশ ছাড়পত্র)'),
    why: b('Required for applicants over 14 who have resided in a country for more than 12 months, per both PMLP’s own general-education page and the University of Latvia’s own visa page.', 'PMLP-র নিজের general-education page আর University of Latvia-র নিজের visa page দুটোই অনুযায়ী, 14 বছরের বেশি বয়সী আর কোনো দেশে 12 মাসের বেশি থাকা আবেদনকারীদের জন্য প্রয়োজনীয়।'),
    who: b('A competent institution in Bangladesh (or your country of residence).', 'Bangladesh-এ (বা আপনার থাকার দেশে) একটি competent institution।'),
    when: b('With the residence-permit application; legalised copies are valid for 6 months from approval.', 'Residence-permit application-এর সঙ্গে; legalised copy approval থেকে 6 মাসের জন্য valid।'),
    where: b('Legalised and submitted at the Embassy of Latvia in India.', 'Legalised আর ভারতে Latvia-র Embassy-তে জমা দিতে হয়।'),
    prepare: b('Start this early — police-clearance certificates and their legalisation can take weeks.', 'এটা আগেভাগে শুরু করুন — police-clearance certificate আর এর legalisation সপ্তাহ লাগতে পারে।'),
    groups: ['general', 'visa', 'bangladesh'],
    sources: [LV_PMLP_GENERAL_EDU_DOCS, LV_UL_VISAS],
  },
  {
    id: 'proof-of-accommodation',
    name: b('Proof of accommodation in Latvia', 'Latvia-এ accommodation-এর proof'),
    why: b('The University of Latvia’s own visa page requires a document confirming your place of accommodation; the university itself can provide this if you will stay in its residence hall.', 'University of Latvia-র নিজের visa page আপনার accommodation-এর জায়গা নিশ্চিত করা একটি document চায়; university নিজেই এটা দিতে পারে যদি আপনি এর residence hall-এ থাকেন।'),
    who: b('Your university (for dormitory housing) or a landlord.', 'আপনার university (dormitory housing-এর জন্য) বা একজন landlord।'),
    when: b('With the residence-permit application; valid for 3 months from approval.', 'Residence-permit application-এর সঙ্গে; approval থেকে 3 মাসের জন্য valid।'),
    where: b('Submitted at the Embassy of Latvia in India.', 'ভারতে Latvia-র Embassy-তে জমা দিতে হয়।'),
    prepare: b('Applying for a university dormitory place as soon as you are accepted avoids separate lease paperwork and notarised attestations.', 'ভর্তি হওয়ার সাথে সাথে university dormitory-র জন্য আবেদন করলে আলাদা lease কাগজপত্র আর notarised attestation এড়ানো যায়।'),
    groups: ['general', 'visa', 'arrival'],
    sources: [LV_UL_VISAS],
  },
  {
    id: 'aic-decision',
    name: b('AIC decision recognising your prior education', 'AIC decision যা আপনার আগের শিক্ষা স্বীকৃতি দেয়'),
    why: b('Previous diplomas must be recognised as sufficient for study at a Latvian university; the University of Latvia’s own visa page lists an AIC (Academic Information Centre) decision as a required residence-permit document, given by the university after its own recognition process.', 'আগের diploma Latvian university-তে পড়াশোনার জন্য পর্যাপ্ত বলে স্বীকৃত হতে হয়; University of Latvia-র নিজের visa page একটি AIC (Academic Information Centre) decision-কে একটি প্রয়োজনীয় residence-permit document হিসেবে তালিকাভুক্ত করে, university-র নিজের recognition process-এর পর দেওয়া হয়।'),
    who: b('The Academic Information Centre (AIC), via your university.', 'Academic Information Centre (AIC), আপনার university-র মাধ্যমে।'),
    when: b('After admission, before the residence-permit application; legalisation of the underlying diploma/transcript must be completed first.', 'ভর্তির পর, residence-permit application-এর আগে; এর পেছনের diploma/transcript-এর legalisation প্রথমে সম্পন্ন করতে হয়।'),
    where: b('Handled by the university’s international office, then given to the student.', 'University-র international office এটা পরিচালনা করে, তারপর student-কে দেওয়া হয়।'),
    prepare: b('RSU states documents must be legalised or apostilled by the competent institution in the issuing country, and AIC recognition typically takes up to 1 month, sometimes up to 4 — start before you apply, and ask your university which legalisation Bangladesh-issued documents need.', 'RSU বলে documents ইস্যু করা দেশের competent institution দিয়ে legalise বা apostille করতে হয়, আর AIC recognition সাধারণত 1 মাস পর্যন্ত, কখনো 4 মাস পর্যন্ত লাগে — আবেদনের আগেই শুরু করুন, আর Bangladesh থেকে ইস্যু করা documents-এ কোন legalisation লাগবে university-কে জিজ্ঞাসা করুন।'),
    groups: ['general', 'program', 'visa'],
    sources: [LV_UL_VISAS, LV_UL_DEGREE_STUDIES, LV_RSU_ADDITIONAL],
  },
  {
    id: 'state-duty-payment',
    name: b('State duty, D-visa fee and consular remuneration', 'State duty, D-visa fee আর consular remuneration'),
    why: b('Document examination EUR 160 (30 days), EUR 280 (10 working days) or EUR 560 (5 working days); D visa EUR 90; plus consular remuneration EUR 180 or EUR 252 from 1 May 2026 for receiving/forwarding permit documents through a mission — which one a student pays is not stated on the page read, so confirm in writing.', 'Document পরীক্ষা EUR 160 (30 দিন), EUR 280 (10 কর্মদিবস) বা EUR 560 (5 কর্মদিবস); D visa EUR 90; সঙ্গে 1 May 2026 থেকে mission-এর মাধ্যমে permit documents গ্রহণ/পাঠানোর consular remuneration EUR 180 বা EUR 252 — student কোনটা দেবেন পড়া page-এ বলা নেই, তাই লিখিতভাবে নিশ্চিত করুন।'),
    who: AUTHORITY,
    when: b('With the residence-permit application.', 'Residence-permit application-এর সঙ্গে।'),
    where: b('Paid at the embassy or at PMLP, per the University of Latvia’s own fee table.', 'University of Latvia-র নিজের fee table অনুযায়ী embassy-তে বা PMLP-তে পরিশোধ করতে হয়।'),
    prepare: b('Budget EUR 252 consular remuneration until written confirmation; ask university first, then pasts@mfa.gov.lv, whether a student pays EUR 180 or 252, any scanning/service extra, and payment method — before travelling. Standard (30-day) processing is cheapest if your timeline allows.', 'লিখিত নিশ্চিতকরণ না পাওয়া পর্যন্ত consular remuneration EUR 252 বাজেট রাখুন; যাত্রার আগে প্রথমে university-কে, তারপর pasts@mfa.gov.lv-কে জিজ্ঞাসা করুন student EUR 180 না 252 দেবেন, scanning/service বাড়তি আছে কি, আর payment পদ্ধতি কী। সময় থাকলে standard (30-দিনের) processing সবচেয়ে কম খরচের।'),
    groups: ['general', 'visa'],
    sources: [LV_RTU_STATE_FEES, LV_MFA_CONSULAR_FEE, LV_UL_VISAS],
  },
  {
    id: 'extension-application',
    name: b('Post-graduation residence-permit extension (job-search, 9 months)', 'গ্র্যাজুয়েশনের পর residence-permit extension (job-search, 9 মাস)'),
    why: b('Master’s and doctoral graduates may request 9 more months to look for a job, in addition to the 4 months after graduation; PMLP warns this permit does not include the right to employment. Timing differs by page — before permit expiry (Study in Latvia) versus within three months after the diploma (PMLP) — so confirm your deadline with PMLP in writing in your final semester.', 'Master’s ও doctoral গ্র্যাজুয়েটরা গ্র্যাজুয়েশনের পর 4 মাসের ওপরে চাকরি খোঁজার জন্য আরও 9 মাস চাইতে পারেন; PMLP সতর্ক করে এই permit-এ চাকরির অধিকার নেই। সময় নিয়ে page ভেদে মত আলাদা — permit শেষের আগে (Study in Latvia) বনাম diploma-র তিন মাসের মধ্যে (PMLP) — তাই শেষ semester-এ PMLP থেকে লিখিতভাবে আপনার deadline নিশ্চিত করুন।'),
    who: AUTHORITY,
    when: b('Confirm with PMLP: before permit expiry and/or within three months after the diploma — do not let the earlier date pass.', 'PMLP থেকে নিশ্চিত করুন: permit শেষের আগে এবং/বা diploma-র তিন মাসের মধ্যে — আগের তারিখটা পার হতে দেবেন না।'),
    where: b('Submitted through the same channel as your original application.', 'আপনার মূল application-এর মতো একই চ্যানেলে জমা দিতে হয়।'),
    prepare: b('Only Master’s and doctoral graduates can request this extra 9 months; Bachelor’s graduates get only the automatic 4 months. Safe deadline: the earlier of permit-expiry eve and diploma + 3 months; email PMLP (mn@pmlp.gov.lv) in your final semester with both dates and ask the exact deadline and funds.', 'শুধু Master\'s আর doctoral গ্র্যাজুয়েটরা এই অতিরিক্ত 9 মাস চাইতে পারে; Bachelor\'s গ্র্যাজুয়েটরা শুধু স্বয়ংক্রিয় 4 মাস পায়। নিরাপদ deadline: permit শেষের আগের দিন ও diploma + 3 মাসের মধ্যে আগেরটি; শেষ semester-এ দুটি তারিখসহ PMLP-কে (mn@pmlp.gov.lv) email করে সঠিক deadline ও টাকার অঙ্ক জিজ্ঞাসা করুন।'),
    groups: ['arrival'],
    sources: [LV_STUDYINLATVIA_VISA, LV_PMLP_AFTER_GRADUATION],
  },
];

// ------------------------------------------------------------------ costs (source's own currency, never converted)

const UL_TUITION_EXAMPLE: GuideCost = {
  id: 'ul-tuition-example',
  label: b('Tuition example: University of Latvia, Bachelor’s "Law" (fee shown for 2025/26, Latvian-taught)', 'Tuition উদাহরণ: University of Latvia, Bachelor\'s "Law" (2025/26-এর fee, Latvian-এ পড়ানো)'),
  value: b('UL’s own programme page sets the non-EU/non-EEA fee at EUR 3,700/year for this programme (EUR 2,850/year for EU/EEA/Swiss citizens); other programmes, especially English-taught ones, carry their own separate fees not itemized here.', 'UL-এর নিজের programme page এই programme-এর জন্য non-EU/non-EEA fee বছরে EUR 3,700 ঠিক করে (EU/EEA/Swiss নাগরিকদের জন্য বছরে EUR 2,850); অন্য programme, বিশেষত English-এ পড়ানো, নিজস্ব আলাদা fee বহন করে যা এখানে তালিকাভুক্ত করা হয়নি।'),
  status: 'verified',
  amount: { value: 2850, max: 3700, currency: 'EUR', period: 'year' },
  source: LV_UL_LAW_PROGRAMME,
};
const RTU_TUITION_EXAMPLE: GuideCost = {
  id: 'rtu-tuition-example',
  label: b('Tuition example: Riga Technical University, English-taught programmes', 'Tuition উদাহরণ: Riga Technical University, English-এ পড়ানো programme'),
  value: b('RTU’s own application portal shows, for example, EUR 4,030–5,030/year for Bachelor’s programmes and EUR 5,650–9,300/year for Master’s programmes, with its Riga Business School MBA at EUR 20,400 and EMBA at EUR 33,000 for the whole programme — the same fee for EU and non-EU applicants on each listing read for this guide.', 'RTU-র নিজের application portal, উদাহরণস্বরূপ, Bachelor\'s programme-এর জন্য বছরে EUR 4,030–5,030 আর Master\'s programme-এর জন্য বছরে EUR 5,650–9,300 দেখায়, এর Riga Business School MBA সম্পূর্ণ programme-এর জন্য EUR 20,400 আর EMBA EUR 33,000 — এই guide-এর জন্য পড়া প্রতিটি listing-এ EU আর non-EU আবেদনকারীদের জন্য একই fee।'),
  status: 'verified',
  amount: { value: 4030, max: 9300, currency: 'EUR', period: 'year' },
  source: LV_RTU_APPLY_PROGRAMMES,
};
const RSU_TUITION_EXAMPLE: GuideCost = {
  id: 'rsu-tuition-example',
  label: b('Tuition example: Rīga Stradiņš University, Medicine and Dentistry (2026/27)', 'Tuition উদাহরণ: Rīga Stradiņš University, Medicine আর Dentistry (2026/27)'),
  value: b('RSU’s own tuition page sets Medicine at EUR 13,500/year for all six years and Dentistry at EUR 15,500/year for its first five years, plus a one-time EUR 1,800 registration fee for these two programmes only and a EUR 100 general application fee.', 'RSU-র নিজের tuition page Medicine-কে সব ছয় বছরের জন্য বছরে EUR 13,500 আর Dentistry-কে প্রথম পাঁচ বছরের জন্য বছরে EUR 15,500 ঠিক করে, এর সাথে শুধু এই দুই programme-এর জন্য একবারের EUR 1,800 registration fee আর একটি সাধারণ EUR 100 application fee।'),
  status: 'verified',
  amount: { value: 13500, max: 15500, currency: 'EUR', period: 'year' },
  source: LV_RSU_TUITION,
};
const NATIONAL_RANGE_ESTIMATE: GuideCost = {
  id: 'national-range-estimate',
  label: b('National range across Latvian institutions (Study in Latvia)', 'Latvian institution জুড়ে জাতীয় range (Study in Latvia)'),
  value: b('Study in Latvia’s own FAQ gives a national planning range of under EUR 1,600/year for some Bachelor’s programmes up to EUR 15,000/year for Dentistry and EUR 25,600/year for an Executive MBA — spanning several universities, not any one of them alone.', 'Study in Latvia-র নিজের FAQ একটি জাতীয় পরিকল্পনা range দেয়, কিছু Bachelor\'s programme-এর জন্য বছরে EUR 1,600-এর কম থেকে Dentistry-র জন্য বছরে EUR 15,000 আর Executive MBA-র জন্য বছরে EUR 25,600 পর্যন্ত — একাধিক university জুড়ে, একাটিও একা না।'),
  status: 'partly-verified',
  source: LV_STUDYINLATVIA_FEES,
};

const FUNDS_TO_SHOW: GuideCost = {
  id: 'funds-to-show',
  label: b('Money to show for the residence permit (not a fee)', 'Residence permit-এর জন্য দেখানোর টাকা (fee নয়)'),
  value: b('EUR 780/month — EUR 9,360 for 12 months — the 2026 minimum wage; older PMLP pages showing EUR 620/500 appear not updated. Confirm months and sponsor rules in writing (university first, then PMLP mn@pmlp.gov.lv); safe estimate until then: EUR 9,360 in your own name.', 'মাসে EUR 780 — 12 মাসে EUR 9,360 — 2026-এর ন্যূনতম বেতন; পুরনো PMLP page-এর EUR 620/500 হালনাগাদ হয়নি বলে মনে হয়। কত মাস আর sponsor-এর নিয়ম লিখিতভাবে নিশ্চিত করুন (প্রথমে university, তারপর PMLP mn@pmlp.gov.lv); ততদিন নিরাপদ estimate: নিজের নামে EUR 9,360।'),
  status: 'partly-verified',
  amount: { value: 780, currency: 'EUR', period: 'month' },
  source: LV_MFA_VISA_DOCUMENTS,
};
const PERMIT_VISA_FEES: GuideCost = {
  id: 'permit-visa-fees',
  label: b('Residence-permit examination + D visa + consular remuneration', 'Residence-permit পরীক্ষা + D visa + consular remuneration'),
  value: b('EUR 160 (30 days; EUR 280/560 faster) + D visa EUR 90 + consular remuneration EUR 180 or EUR 252 (from 1 May 2026; student amount not stated on official MFA page — budget EUR 252 until written confirmation). Known total at standard speed: EUR 430–502, before travel to New Delhi and Indian visa costs.', 'EUR 160 (30 দিন; দ্রুত হলে EUR 280/560) + D visa EUR 90 + consular remuneration EUR 180 বা EUR 252 (1 May 2026 থেকে; student-এর অঙ্ক official MFA page-এ বলা নেই — লিখিত নিশ্চিতকরণ না পাওয়া পর্যন্ত EUR 252 বাজেট রাখুন)। Standard গতিতে জানা মোট EUR 430–502, New Delhi যাওয়া আর Indian visa-র খরচ ছাড়া।'),
  status: 'partly-verified',
  amount: { value: 430, max: 502, currency: 'EUR', period: 'one-time' },
  source: LV_RTU_STATE_FEES,
};
const LIVING_ESTIMATE: GuideCost = {
  id: 'living-estimate',
  label: b('Living costs in Latvia (estimate, not a bill)', 'Latvia-এ থাকা-খাওয়ার খরচ (estimate, bill নয়)'),
  value: b('European Commission Study in Europe profile: average student living expenses EUR 450–700/month including accommodation, food, local transport and study materials — EUR 5,400–8,400/year. Riga private housing can exceed this; your actual rent decides.', 'European Commission-এর Study in Europe profile: student-দের গড় থাকা-খাওয়া মাসে EUR 450–700, থাকা, খাবার, local transport আর পড়ার জিনিসসহ — বছরে EUR 5,400–8,400। Riga-তে private বাসা এর বেশি হতে পারে; আপনার আসল ভাড়াই ঠিক করবে।'),
  status: 'partly-verified',
  amount: { value: 450, max: 700, currency: 'EUR', period: 'month' },
  source: LV_EC_LATVIA_PROFILE,
};
const FIRST_YEAR_BACHELOR: GuideCost = {
  id: 'first-year-bachelor-estimate',
  label: b('First year total, Bachelor’s example (estimate)', 'প্রথম বছর মোট, Bachelor’s উদাহরণ (estimate)'),
  value: b('RTU BSc Computer Systems tuition EUR 5,030/year + permit/visa/consular EUR 430–502 + living estimate EUR 5,400–8,400 = about EUR 10,860–13,932. Not included (unknown/separate): university application fee and any deposit, AIC/legalisation, Indian visa and New Delhi travel, flight, insurance, housing deposit. Showing EUR 9,360 is proof, not extra cost.', 'RTU BSc Computer Systems tuition বছরে EUR 5,030 + permit/visa/consular EUR 430–502 + থাকা-খাওয়ার estimate EUR 5,400–8,400 = প্রায় EUR 10,860–13,932। এর বাইরে (অজানা/আলাদা): university application fee ও deposit থাকলে তা, AIC/legalisation, Indian visa ও New Delhi যাওয়া, বিমান, insurance, বাসার deposit। EUR 9,360 দেখানো প্রমাণ, বাড়তি খরচ নয়।'),
  status: 'partly-verified',
  source: LV_RTU_APPLY_PROGRAMMES,
};
const FIRST_YEAR_MASTER: GuideCost = {
  id: 'first-year-master-estimate',
  label: b('First year total, Master’s example (estimate)', 'প্রথম বছর মোট, Master’s উদাহরণ (estimate)'),
  value: b('RTU MSc Business Informatics tuition EUR 5,650/year + application fee EUR 165 + permit/visa/consular EUR 430–502 + living estimate EUR 5,400–8,400 = about EUR 11,645–14,717, plus a EUR 250 one-time deposit on that listing (refund terms to confirm). Not included: AIC/legalisation, Indian visa and New Delhi travel, flight, insurance, housing deposit.', 'RTU MSc Business Informatics tuition বছরে EUR 5,650 + application fee EUR 165 + permit/visa/consular EUR 430–502 + থাকা-খাওয়ার estimate EUR 5,400–8,400 = প্রায় EUR 11,645–14,717, সঙ্গে ওই listing-এ একবারের EUR 250 deposit (refund-এর শর্ত নিশ্চিত করুন)। এর বাইরে: AIC/legalisation, Indian visa ও New Delhi যাওয়া, বিমান, insurance, বাসার deposit।'),
  status: 'partly-verified',
  source: LV_RTU_APPLY_PROGRAMMES,
};
const FIRST_YEAR_PHD: GuideCost = {
  id: 'first-year-phd-estimate',
  label: b('First year total, PhD example (estimate)', 'প্রথম বছর মোট, PhD উদাহরণ (estimate)'),
  value: b('RSU Doctoral Social Sciences tuition EUR 6,000/year (Health Care up to EUR 20,000/year) + application fee EUR 100 + permit/visa/consular EUR 430–502 + living estimate EUR 5,400–8,400 = about EUR 11,930–15,002 for the EUR 6,000 example. Funded positions for Bangladeshi applicants were not confirmed; do not assume a stipend.', 'RSU Doctoral Social Sciences tuition বছরে EUR 6,000 (Health Care বছরে EUR 20,000 পর্যন্ত) + application fee EUR 100 + permit/visa/consular EUR 430–502 + থাকা-খাওয়ার estimate EUR 5,400–8,400 = EUR 6,000-এর উদাহরণে প্রায় EUR 11,930–15,002। Bangladeshi আবেদনকারীদের জন্য funded position নিশ্চিত হয়নি; stipend ধরে নেবেন না।'),
  status: 'partly-verified',
  source: LV_RSU_TUITION,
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
            'The examples below — the University of Latvia (UL), the country’s largest public university; Riga Technical University (RTU), Latvia’s main technical university; and Rīga Stradiņš University (RSU), known internationally for English-medium Medicine and Dentistry — are listed alphabetically by code, not ordered by quality. All three teach some programmes in English and set their own, separately published fee schedules. Always check the exact programme on the institution’s own admissions page.',
            'নিচের উদাহরণ — University of Latvia (UL), দেশের সবচেয়ে বড় public university; Riga Technical University (RTU), Latvia-র মূল technical university; আর Rīga Stradiņš University (RSU), আন্তর্জাতিকভাবে English-medium Medicine আর Dentistry-র জন্য পরিচিত — কোড অনুযায়ী বর্ণানুক্রমে, মান অনুযায়ী নয়। তিনটিই কিছু programme English-এ পড়ায় আর নিজস্ব, আলাদাভাবে প্রকাশিত fee schedule ঠিক করে। সবসময় প্রতিষ্ঠানের নিজের admissions page-এ সঠিক programme দেখুন।',
          ),
        ],
        [LV_STUDYINLATVIA_FEES],
      ),
      { embed: 'universities' as const },
    ],
  },
  { id: 'work', title: b('Working while studying', 'পড়ার সময় কাজ'), items: [work('work')] },
  { id: 'visa', title: b('Visa and residence permit', 'Visa আর residence permit'), items: [visaRequired('visa-required'), permitProcess('permit-process'), funds('funds')] },
];

// ------------------------------------------------------------------ Bachelor’s

const BACHELORS: DegreeGuide = {
  level: 'bachelors',
  card: b('Work right: 20 hrs/week part-time (40 hrs during holidays) · residence permit = study period + 4 months after graduation · Bangladesh needs "additional assessment" — apply in person at the Embassy of Latvia in India', 'কাজের অধিকার: সপ্তাহে 20 ঘণ্টা part-time (ছুটিতে 40 ঘণ্টা) · residence permit = পড়াশোনার সময় + গ্র্যাজুয়েশনের পর 4 মাস · Bangladesh-এর "additional assessment" লাগে — ভারতে Latvia-র Embassy-তে সশরীরে আবেদন করুন'),
  intro: b(
    'Latvia is an EU/Schengen member, and Bangladesh is named on Latvia’s own official lists as one of the countries needing "additional assessment" before a visa or residence permit is issued — a Bangladeshi applicant must apply for the residence permit, and then the long-stay (D) visa, in person at the Embassy of Latvia in India, which has territorial consular competence for Bangladesh, rather than sorting this out inside Latvia the way some other nationalities can. Tuition is set per programme: the University of Latvia’s own Bachelor’s "Law" programme charges EUR 3,700/year for non-EU citizens (its own English-taught Bachelor’s programmes carry separate fees not itemized for every programme here); RTU’s own application portal lists English-taught Bachelor’s programmes from EUR 4,030–5,030/year; RSU’s own tuition page sets its Bachelor’s "International Business and Start-up Entrepreneurship" at EUR 3,300/year. A full-time Bachelor’s student may work up to 20 hours/week part-time (40 hours/week during holidays) with any employer, per Study in Latvia’s own FAQ. The residence permit normally runs for the study period plus 4 months after graduation, with no extra 9-month job-search extension at Bachelor’s level. Since 15 September 2026 a Bachelor’s student who is not a NATO-country citizen cannot bring family members on the student permit. Show EUR 780/month for the permit. The Latvian state scholarship’s 39 eligible countries do not include Bangladesh, so budget without it. HSC alone is not verified as direct entry — UL also asks non-OECD/NATO secondary graduates for SAT/ACT/IB/A-Level/AP.',
    'Latvia EU/Schengen সদস্য, আর Bangladesh "additional assessment" দেশ — residence permit তারপর D visa New Delhi-তে সশরীরে আবেদন করতে হয়। Tuition programme অনুযায়ী: UL Law বছরে EUR 3,700 (non-EU), RTU English Bachelor’s বছরে EUR 4,030–5,030, RSU International Business বছরে EUR 3,300। Full-time Bachelor’s student সপ্তাহে 20 ঘণ্টা (ছুটিতে 40) কাজ করতে পারেন। Permit পড়াশোনার সময় + গ্র্যাজুয়েশনের পর 4 মাস; বাড়তি 9 মাস নেই। NATO নাগরিক না হলে পরিবার আনা যায় না। মাসে EUR 780 দেখান। State scholarship-এর 39 দেশে Bangladesh নেই। শুধু HSC দিয়ে সরাসরি ভর্তি যাচাই হয়নি — UL non-OECD/NATO secondary গ্র্যাজুয়েটদের SAT/ACT/IB/A-Level/AP-ও চায়, তাই fee দেওয়ার আগে programme-কে লিখে জিজ্ঞাসা করুন।',
  ),
  costs: { official: [UL_TUITION_EXAMPLE, RTU_TUITION_EXAMPLE, RSU_TUITION_EXAMPLE, FUNDS_TO_SHOW, PERMIT_VISA_FEES], estimates: [NATIONAL_RANGE_ESTIMATE, LIVING_ESTIMATE, FIRST_YEAR_BACHELOR] },
  sections: [
    {
      id: 'eligibility',
      title: b('Most asked: requirements and English-taught programmes', 'সবচেয়ে বেশি জিজ্ঞাসা: শর্ত আর English-taught programme'),
      items: [
        qa(
          'requirements',
          b('What do you need to study a Bachelor’s in Latvia from Bangladesh?', 'Bangladesh থেকে Latvia-এ Bachelor\'s পড়তে কী কী লাগে?'),
          [
            b(
              'A secondary-school diploma/certificate recognised as sufficient for admission to a Latvian university (checked by the Academic Information Centre, AIC, as part of the application), an institution offer, an English-proficiency result where the programme requires one, and the full "additional assessment" residence-permit and D-visa process at the Embassy of Latvia in India.',
              'একটি secondary-school diploma/certificate যা একটি Latvian university-তে ভর্তির জন্য পর্যাপ্ত বলে স্বীকৃত (application-এর অংশ হিসেবে Academic Information Centre, AIC দ্বারা চেক করা), একটি institution offer, programme-এ প্রয়োজন হলে একটি English-proficiency result, আর ভারতে Latvia-র Embassy-তে পূর্ণ "additional assessment" residence-permit আর D-visa process।',
            ),
            b(
              'HSC warning, checked 14 December 2026: no official page read names Bangladeshi HSC by itself as enough. UL Bachelor’s pages require a general secondary diploma (average at least 6/10, all grades passing, programme subject grades often 8/10) and — for applicants whose secondary education was outside the EU/EEA, Switzerland, OECD and NATO countries, which includes Bangladesh — one standardised result from the last five years: SAT at least 1200, ACT at least 22, full IB Diploma, at least three A-Levels, or at least three AP exams (grade profiles vary by programme). RSU instead routes non-EU documents through AIC recognition (typically up to 1 month, sometimes 4) plus legalisation and a motivational interview. So "HSC alone = direct Bachelor’s" is not verified. What you do now: before paying any application fee, write to the exact programme and ask: "Is Bangladeshi HSC accepted for direct entry to this programme, what grade conversion applies, and must I also submit SAT/ACT/A-Level/AP?"',
              'HSC নিয়ে সতর্কতা, 14 December 2026-এ যাচাই: পড়া কোনো official page-এ বাংলাদেশি HSC একাই যথেষ্ট বলা নেই। UL-এর Bachelor’s page-এ general secondary diploma লাগে (গড় অন্তত 6/10, সব grade pass, programme-এর বিষয়ে প্রায়ই 8/10) আর — যাদের secondary শিক্ষা EU/EEA, Switzerland, OECD ও NATO দেশের বাইরে, যার মধ্যে Bangladesh পড়ে — গত পাঁচ বছরের একটি standardised result: SAT অন্তত 1200, ACT অন্তত 22, পূর্ণ IB Diploma, অন্তত তিনটি A-Level, বা অন্তত তিনটি AP exam (grade profile programme অনুযায়ী বদলায়)। RSU বরং non-EU documents AIC recognition (সাধারণত 1 মাস পর্যন্ত, কখনো 4 মাস), legalisation আর motivational interview দিয়ে নেয়। মানে "শুধু HSC = সরাসরি Bachelor’s" যাচাই হয়নি। আপনি এখন যা করবেন: application fee দেওয়ার আগে নির্দিষ্ট programme-কে লিখে জিজ্ঞাসা করুন: "এই programme-এ সরাসরি ভর্তিতে বাংলাদেশি HSC চলবে কি, grade conversion কী, আর SAT/ACT/A-Level/AP-ও জমা দিতে হবে কি?"',
            ),
            CHECK_UNI,
          ],
          [LV_UL_DEGREE_STUDIES, LV_UL_BACHELOR_ADMISSION, LV_RSU_ADDITIONAL],
          { status: 'partly-verified' },
        ),
        qa(
          'english-programmes',
          b('Can you study a Bachelor’s in English?', 'English-এ কি Bachelor\'s পড়া যায়?'),
          [
            b(
              'Yes, at all three universities in this guide, though not every programme is English-taught: RTU’s own application portal lists over 30 English-taught programmes across Bachelor’s, Master’s and executive levels; RSU teaches some Bachelor’s programmes (e.g. International Business and Start-up Entrepreneurship) and its well-known Medicine/Dentistry programmes in English; the University of Latvia runs a mix of Latvian-taught and English-taught Bachelor’s programmes, so check each specific programme’s language of instruction before applying.',
              'হ্যাঁ, এই guide-এর তিনটি university-তেই, যদিও প্রতিটি programme English-taught না: RTU-র নিজের application portal Bachelor\'s, Master\'s, আর executive level জুড়ে 30-এর বেশি English-taught programme তালিকাভুক্ত করে; RSU কিছু Bachelor\'s programme (যেমন International Business and Start-up Entrepreneurship) আর এর পরিচিত Medicine/Dentistry programme English-এ পড়ায়; University of Latvia Latvian-taught আর English-taught Bachelor\'s programme-এর মিশ্রণ চালায়, তাই আবেদনের আগে প্রতিটি নির্দিষ্ট programme-এর পড়ানোর ভাষা চেক করুন।',
            ),
          ],
          [LV_RTU_APPLY_PROGRAMMES, LV_RSU_TUITION, LV_UL_LAW_PROGRAMME],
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
              'There is no single national deadline — but for a Bangladeshi (additional-assessment) applicant aiming at September 2027, the official dates read on 14 December 2026 are: RSU — apply by 1 April 2027 (Medicine/Dentistry window 1 March–1 April 2027; International Business and the listed Master’s programmes 1 September 2026–1 April 2027); University of Latvia — by 30 April 2027, 24:00 EET, for citizens of additional-assessment countries (admission opened 1 December 2026; its February intake, deadline 15 January, is only for EU/EEA citizens in part-time Master’s Optometry, so it is not your route); RTU — its page still shows Autumn 2026 (Bangladesh deadline was 1 May 2026) and Spring 2027 (Bangladesh deadline was 15 September 2026, already passed), and had not yet published Autumn 2027 dates. So plan RTU on an estimate: complete application by 1 May 2027 at the latest, and re-check RTU’s admission page in January 2027 for the official Bangladesh date before paying the EUR 165 application fee. Safe plan (estimate): have a complete application ready by March 2027 so you meet the earliest (RSU 1 April) deadline whichever university you choose. Doctoral applications are separate: RTU says doctoral admission is open throughout the year.',
              'একক জাতীয় deadline নেই — কিন্তু September 2027 লক্ষ্য করা Bangladeshi (additional-assessment) আবেদনকারীর জন্য 14 December 2026-এ পড়া official তারিখ: RSU — 1 April 2027-এর মধ্যে আবেদন (Medicine/Dentistry window 1 March–1 April 2027; International Business ও তালিকাভুক্ত Master’s programme 1 September 2026–1 April 2027); University of Latvia — additional-assessment দেশের নাগরিকদের জন্য 30 April 2027, 24:00 EET (admission খুলেছে 1 December 2026; এর February intake, deadline 15 January, শুধু EU/EEA নাগরিকদের part-time Master’s Optometry-র জন্য, তাই এটা আপনার route নয়); RTU — এর page-এ এখনো Autumn 2026 (Bangladesh deadline ছিল 1 May 2026) ও Spring 2027 (Bangladesh deadline ছিল 15 September 2026, পার হয়ে গেছে) আছে, Autumn 2027-এর তারিখ এখনো প্রকাশ হয়নি। তাই RTU estimate ধরে পরিকল্পনা করুন: সর্বশেষ 1 May 2027-এর মধ্যে পূর্ণ আবেদন, এবং EUR 165 application fee দেওয়ার আগে January 2027-এ RTU-র admission page-এ official Bangladesh তারিখ আবার দেখুন। নিরাপদ পরিকল্পনা (estimate): March 2027-এর মধ্যে পূর্ণ আবেদন তৈরি রাখুন, যাতে যে university-ই বাছুন সবচেয়ে আগের (RSU 1 April) deadline ধরতে পারেন। Doctoral আবেদন আলাদা: RTU বলে doctoral admission সারা বছর খোলা।',
            ),
          ],
          [LV_UL_DEGREE_STUDIES, LV_RTU_ADMISSION, LV_RSU_WHEN_APPLY],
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
              'By university (official pages read 14 December 2026): UL — IELTS 6.0 overall for most programmes, test within the last 5 years (TOEFL iBT 80 before 21 January 2026 or 4 on the new scale after, PTE Academic at least 55; "English Studies" Master’s IELTS 7). RTU — general minimum IELTS 5.5 overall (B2; TOEFL iBT 72, PTE 59), or a school/university letter that English was the medium of instruction for your whole previous level, though RTU may still request a certificate if unsure; some programmes ask more (Riga Business School BBA listing: IELTS 6.0). RSU — IELTS 6.0, issued within the last 5 years (TOEFL iBT 4.5, previously 80; PTE Academic 51); non-EU/EEA/Swiss citizens must submit an official test result — English-medium schooling in Bangladesh is not an exemption (only IB/A-Level/US curriculum or education in a short named list of English-speaking countries is), and RSU says it cannot process a non-EU application without valid proof. Safe target if you have not chosen a university: IELTS 6.0, which meets all three general minimums.',
              'University অনুযায়ী (14 December 2026-এ পড়া official page): UL — অধিকাংশ programme-এ IELTS 6.0 overall, গত 5 বছরের মধ্যে test (TOEFL iBT 80, 21 January 2026-এর আগে, বা পরে নতুন scale-এ 4; PTE Academic অন্তত 55; "English Studies" Master’s-এ IELTS 7)। RTU — সাধারণ ন্যূনতম IELTS 5.5 overall (B2; TOEFL iBT 72, PTE 59), অথবা school/university-র চিঠি যে আগের পুরো level-এ English মাধ্যম ছিল, যদিও সন্দেহ হলে RTU তবু certificate চাইতে পারে; কিছু programme বেশি চায় (Riga Business School BBA listing: IELTS 6.0)। RSU — IELTS 6.0, গত 5 বছরের মধ্যে ইস্যু করা (TOEFL iBT 4.5, আগে 80; PTE Academic 51); non-EU/EEA/Swiss নাগরিকদের official test result জমা দিতেই হয় — Bangladesh-এ English-মাধ্যম পড়াশোনা ছাড় নয় (শুধু IB/A-Level/US curriculum বা সংক্ষিপ্ত তালিকার English-ভাষী দেশে শিক্ষা ছাড় পায়), আর RSU বলে valid proof ছাড়া non-EU আবেদন process করতে পারে না। University না বাছলে নিরাপদ লক্ষ্য: IELTS 6.0, যা তিনটিরই সাধারণ ন্যূনতম মেটায়।',
            ),
          ],
          [LV_UL_LANGUAGE, LV_RTU_ADMISSION, LV_RSU_ENGLISH],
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
          b('How much is a Bachelor’s in Latvia?', 'Latvia-এ Bachelor\'s-এ খরচ কত?'),
          [
            b(
              'Set per institution and per programme, not as one nationwide figure. UL’s own "Law" programme charges EUR 3,700/year for non-EU citizens; RTU’s own portal lists English-taught Bachelor’s programmes at EUR 4,030–5,030/year; RSU’s own tuition page sets "International Business and Start-up Entrepreneurship" at EUR 3,300/year. Study in Latvia’s own national FAQ gives a broader planning range of under EUR 1,600/year to EUR 15,000/year across all Latvian institutions and levels.',
              'Institution আর programme অনুযায়ী ঠিক হয়, একক জাতীয় সংখ্যা না। UL-এর নিজের "Law" programme non-EU নাগরিকদের জন্য বছরে EUR 3,700 নেয়; RTU-র নিজের portal English-taught Bachelor\'s programme বছরে EUR 4,030–5,030 তালিকাভুক্ত করে; RSU-র নিজের tuition page "International Business and Start-up Entrepreneurship"-কে বছরে EUR 3,300 ঠিক করে। Study in Latvia-র নিজের জাতীয় FAQ সব Latvian institution আর level জুড়ে বছরে EUR 1,600-এর কম থেকে EUR 15,000 পর্যন্ত একটি বিস্তৃত পরিকল্পনা range দেয়।',
            ),
            CHECK_UNI,
          ],
          [LV_UL_LAW_PROGRAMME, LV_RTU_APPLY_PROGRAMMES, LV_RSU_TUITION, LV_STUDYINLATVIA_FEES],
          { status: 'verified' },
        ),
        scholarships('scholarships'),
      ],
    },
    ...commonTail(),
    { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [after('after')] },
  ],
};

// ------------------------------------------------------------------ Master’s

const MASTERS: DegreeGuide = {
  level: 'masters',
  card: b('Full-time Master’s students may work with no hour restriction · residence permit = study period + 4 months, extendable by 9 more months to job-search · same "additional assessment" visa route for Bangladesh', 'Full-time Master\'s student কোনো ঘণ্টার সীমা ছাড়াই কাজ করতে পারে · residence permit = পড়াশোনার সময় + 4 মাস, আরও 9 মাস job-search-এর জন্য বাড়ানো যায় · Bangladesh-এর জন্য একই "additional assessment" visa route'),
  intro: b(
    'Master’s admission is assessed per programme at each university — UL’s own English-taught and Latvian-taught Master’s programmes, RTU’s own English-taught Master’s programmes (e.g. Business Informatics EUR 5,650/year, Computer Systems EUR 6,150/year, Architecture EUR 9,300/year, or RTU Riga Business School’s MBA/EMBA for non-EU/EEA applicants at EUR 20,400/EUR 33,000 for the whole programme), and RSU’s own English-taught Master’s programmes (EUR 3,400–5,000/year). A full-time Master’s student may work with no hour restriction, per Study in Latvia’s own FAQ — a notably more generous rule than the Bachelor’s-level 20-hour/40-hour cap. The residence permit runs for the study period plus 4 months after graduation, with the possibility (not guaranteed) of requesting a further 9-month extension to look for a job. As with Bachelor’s level, Bangladesh needs "additional assessment": the residence permit and D visa must be applied for in person at the Embassy of Latvia in India. Since 15 September 2026 a Master’s student who is not a NATO-country citizen cannot bring family members on the student permit (doctoral students are the exception). Show EUR 780/month. The Latvian state scholarship’s 39 eligible countries do not include Bangladesh.',
    'Master’s ভর্তি programme অনুযায়ী: RTU English Master’s যেমন Business Informatics বছরে EUR 5,650, Computer Systems EUR 6,150, Architecture EUR 9,300, Riga Business School MBA/EMBA পুরো programme EUR 20,400/EUR 33,000; RSU English Master’s বছরে EUR 3,400–5,000। Full-time Master’s student কোনো ঘণ্টার সীমা ছাড়া কাজ করতে পারেন। Permit পড়াশোনার সময় + 4 মাস, আরও 9 মাস job-search চাওয়া যায় (চাকরির অধিকারসহ নয়)। Bangladesh-এর জন্য New Delhi-তে সশরীরে permit ও D visa। NATO নাগরিক না হলে পরিবার আনা যায় না। মাসে EUR 780 দেখান। State scholarship-এর 39 দেশে Bangladesh নেই।',
  ),
  costs: { official: [RTU_TUITION_EXAMPLE, RSU_TUITION_EXAMPLE, FUNDS_TO_SHOW, PERMIT_VISA_FEES], estimates: [NATIONAL_RANGE_ESTIMATE, LIVING_ESTIMATE, FIRST_YEAR_MASTER] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'bachelor',
          b('What do you need for a Master’s in Latvia?', 'Latvia-এ Master\'s-এ কী লাগে?'),
          [
            b(
              'A recognised Bachelor’s degree diploma and transcript (legalised and translated for degrees from outside the EU/EEA), the programme’s own English (or other language) proficiency requirement, and the same "additional assessment" residence-permit and D-visa process at the Embassy of Latvia in India that applies at every degree level for Bangladeshi applicants.',
              'একটি স্বীকৃত Bachelor\'s degree diploma আর transcript (EU/EEA-র বাইরের degree-র জন্য legalised আর অনুবাদিত), programme-এর নিজস্ব English (বা অন্য ভাষার) proficiency শর্ত, আর Bangladeshi আবেদনকারীদের জন্য প্রতিটি degree level-এ প্রযোজ্য ভারতে Latvia-র Embassy-তে একই "additional assessment" residence-permit আর D-visa process।',
            ),
          ],
          [LV_UL_DEGREE_STUDIES],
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
              'There is no single national deadline — but for a Bangladeshi (additional-assessment) applicant aiming at September 2027, the official dates read on 14 December 2026 are: RSU — apply by 1 April 2027 (Medicine/Dentistry window 1 March–1 April 2027; International Business and the listed Master’s programmes 1 September 2026–1 April 2027); University of Latvia — by 30 April 2027, 24:00 EET, for citizens of additional-assessment countries (admission opened 1 December 2026; its February intake, deadline 15 January, is only for EU/EEA citizens in part-time Master’s Optometry, so it is not your route); RTU — its page still shows Autumn 2026 (Bangladesh deadline was 1 May 2026) and Spring 2027 (Bangladesh deadline was 15 September 2026, already passed), and had not yet published Autumn 2027 dates. So plan RTU on an estimate: complete application by 1 May 2027 at the latest, and re-check RTU’s admission page in January 2027 for the official Bangladesh date before paying the EUR 165 application fee. Safe plan (estimate): have a complete application ready by March 2027 so you meet the earliest (RSU 1 April) deadline whichever university you choose. Doctoral applications are separate: RTU says doctoral admission is open throughout the year.',
              'একক জাতীয় deadline নেই — কিন্তু September 2027 লক্ষ্য করা Bangladeshi (additional-assessment) আবেদনকারীর জন্য 14 December 2026-এ পড়া official তারিখ: RSU — 1 April 2027-এর মধ্যে আবেদন (Medicine/Dentistry window 1 March–1 April 2027; International Business ও তালিকাভুক্ত Master’s programme 1 September 2026–1 April 2027); University of Latvia — additional-assessment দেশের নাগরিকদের জন্য 30 April 2027, 24:00 EET (admission খুলেছে 1 December 2026; এর February intake, deadline 15 January, শুধু EU/EEA নাগরিকদের part-time Master’s Optometry-র জন্য, তাই এটা আপনার route নয়); RTU — এর page-এ এখনো Autumn 2026 (Bangladesh deadline ছিল 1 May 2026) ও Spring 2027 (Bangladesh deadline ছিল 15 September 2026, পার হয়ে গেছে) আছে, Autumn 2027-এর তারিখ এখনো প্রকাশ হয়নি। তাই RTU estimate ধরে পরিকল্পনা করুন: সর্বশেষ 1 May 2027-এর মধ্যে পূর্ণ আবেদন, এবং EUR 165 application fee দেওয়ার আগে January 2027-এ RTU-র admission page-এ official Bangladesh তারিখ আবার দেখুন। নিরাপদ পরিকল্পনা (estimate): March 2027-এর মধ্যে পূর্ণ আবেদন তৈরি রাখুন, যাতে যে university-ই বাছুন সবচেয়ে আগের (RSU 1 April) deadline ধরতে পারেন। Doctoral আবেদন আলাদা: RTU বলে doctoral admission সারা বছর খোলা।',
            ),
          ],
          [LV_UL_DEGREE_STUDIES, LV_RTU_ADMISSION, LV_RSU_WHEN_APPLY],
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
              'By university (official pages read 14 December 2026): UL — IELTS 6.0 overall for most programmes, test within the last 5 years (TOEFL iBT 80 before 21 January 2026 or 4 on the new scale after, PTE Academic at least 55; "English Studies" Master’s IELTS 7). RTU — general minimum IELTS 5.5 overall (B2; TOEFL iBT 72, PTE 59), or a school/university letter that English was the medium of instruction for your whole previous level, though RTU may still request a certificate if unsure; some programmes ask more (Riga Business School BBA listing: IELTS 6.0). RSU — IELTS 6.0, issued within the last 5 years (TOEFL iBT 4.5, previously 80; PTE Academic 51); non-EU/EEA/Swiss citizens must submit an official test result — English-medium schooling in Bangladesh is not an exemption (only IB/A-Level/US curriculum or education in a short named list of English-speaking countries is), and RSU says it cannot process a non-EU application without valid proof. Safe target if you have not chosen a university: IELTS 6.0, which meets all three general minimums.',
              'University অনুযায়ী (14 December 2026-এ পড়া official page): UL — অধিকাংশ programme-এ IELTS 6.0 overall, গত 5 বছরের মধ্যে test (TOEFL iBT 80, 21 January 2026-এর আগে, বা পরে নতুন scale-এ 4; PTE Academic অন্তত 55; "English Studies" Master’s-এ IELTS 7)। RTU — সাধারণ ন্যূনতম IELTS 5.5 overall (B2; TOEFL iBT 72, PTE 59), অথবা school/university-র চিঠি যে আগের পুরো level-এ English মাধ্যম ছিল, যদিও সন্দেহ হলে RTU তবু certificate চাইতে পারে; কিছু programme বেশি চায় (Riga Business School BBA listing: IELTS 6.0)। RSU — IELTS 6.0, গত 5 বছরের মধ্যে ইস্যু করা (TOEFL iBT 4.5, আগে 80; PTE Academic 51); non-EU/EEA/Swiss নাগরিকদের official test result জমা দিতেই হয় — Bangladesh-এ English-মাধ্যম পড়াশোনা ছাড় নয় (শুধু IB/A-Level/US curriculum বা সংক্ষিপ্ত তালিকার English-ভাষী দেশে শিক্ষা ছাড় পায়), আর RSU বলে valid proof ছাড়া non-EU আবেদন process করতে পারে না। University না বাছলে নিরাপদ লক্ষ্য: IELTS 6.0, যা তিনটিরই সাধারণ ন্যূনতম মেটায়।',
            ),
          ],
          [LV_UL_LANGUAGE, LV_RTU_ADMISSION, LV_RSU_ENGLISH],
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
          b('How much is a Master’s in Latvia?', 'Latvia-এ Master\'s-এ খরচ কত?'),
          [
            b(
              'RTU’s own portal lists English-taught Master’s programmes from EUR 5,650/year (Business Informatics) to EUR 9,300/year (Architecture), with its Riga Business School MBA/EMBA for non-EU/EEA applicants at EUR 20,400/EUR 33,000 for the whole programme. RSU’s own tuition page sets English-taught Master’s programmes at EUR 3,400–5,000/year. UL’s own programme-specific fees were not itemized for every English-taught Master’s programme on the pages read for this guide — check the specific course page.',
              'RTU-র নিজের portal English-taught Master\'s programme বছরে EUR 5,650 (Business Informatics) থেকে বছরে EUR 9,300 (Architecture) পর্যন্ত তালিকাভুক্ত করে, এর Riga Business School-এর non-EU/EEA আবেদনকারীদের জন্য MBA/EMBA সম্পূর্ণ programme-এর জন্য EUR 20,400/EUR 33,000। RSU-র নিজের tuition page English-taught Master\'s programme-কে বছরে EUR 3,400–5,000 ঠিক করে। UL-এর নিজস্ব programme-নির্দিষ্ট fee এই guide-এর জন্য পড়া page-এ প্রতিটি English-taught Master\'s programme-এর জন্য তালিকাভুক্ত হয়নি — নির্দিষ্ট course page চেক করুন।',
            ),
            CHECK_UNI,
          ],
          [LV_RTU_APPLY_PROGRAMMES, LV_RSU_TUITION],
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
  card: b('Doctoral tuition from EUR 6,000–20,000/year (RSU) · full-time PhD students may work with no hour restriction · same residence-permit + extension rights as Master’s', 'Doctoral tuition বছরে EUR 6,000–20,000 (RSU) থেকে শুরু · full-time PhD student কোনো ঘণ্টার সীমা ছাড়াই কাজ করতে পারে · Master\'s-এর মতোই একই residence-permit + extension অধিকার'),
  intro: b(
    'A PhD is pursued directly through the chosen university’s own doctoral programme. RSU’s own tuition page sets its Doctoral programmes at EUR 6,000/year (Social Sciences) to EUR 20,000/year (Health Care); RTU’s and UL’s own doctoral fee schedules were not itemized for every field on the pages read for this guide, though UL’s own degree-studies page notes that most Doctoral Degrees have more than one entry point and can be applied to year-round, with a research proposal and, for UL, an entrance examination plus interview as part of the application. Like Master’s students, a full-time PhD student may work with no hour restriction, per Study in Latvia’s own FAQ, and the "study period + 4 months, extendable by 9 more months" residence-permit rule applies at this level too. The same "additional assessment" visa process for Bangladesh — residence permit and D visa applied for in person at the Embassy of Latvia in India — applies to PhD applicants as well. Doctoral students are the exception to the new family restriction. The Latvian state scholarship’s 39 eligible countries do not include Bangladesh, and no funded PhD position for Bangladeshi applicants was confirmed.',
    'PhD সরাসরি university-র doctoral programme দিয়ে হয়। RSU Doctoral বছরে EUR 6,000 (Social Sciences) থেকে EUR 20,000 (Health Care); UL-এ research proposal, entrance examination ও interview লাগতে পারে এবং অনেক doctoral programme-এ বছরজুড়ে আবেদন করা যায়। Full-time PhD student কোনো ঘণ্টার সীমা ছাড়া কাজ করতে পারেন, permit পড়াশোনার সময় + 4 মাস ও আরও 9 মাস job-search চাওয়া যায়। New Delhi-তে সশরীরে permit ও D visa একই নিয়ম। Doctoral student পরিবার আনার নতুন সীমার ব্যতিক্রম। State scholarship-এর 39 দেশে Bangladesh নেই এবং Bangladeshi আবেদনকারীদের জন্য funded PhD position নিশ্চিত হয়নি।',
  ),
  costs: { official: [RSU_TUITION_EXAMPLE, FUNDS_TO_SHOW, PERMIT_VISA_FEES], estimates: [LIVING_ESTIMATE, FIRST_YEAR_PHD] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'position',
          b('How do you get a PhD in Latvia?', 'Latvia-এ কীভাবে PhD পাওয়া যায়?'),
          [
            b(
              'Apply directly through the chosen university’s own doctoral school/programme. UL’s own degree-studies page states PhD applicants must submit two Bachelor’s diplomas and a Master’s degree diploma (original language plus notarised English translation), a 3–5 page dissertation justification/framework, and a completed CV form, after which successful applicants are invited to an online interview following an entrance examination. Exact supervisor/faculty-level requirements at RTU and RSU were not itemized nationally on the pages read for this guide — check each doctoral school directly for your field.',
              'সরাসরি বাছাই করা university-র নিজের doctoral school/programme-এর মাধ্যমে আবেদন করুন। UL-এর নিজের degree-studies page বলে PhD আবেদনকারীদের দুটি Bachelor\'s diploma আর একটি Master\'s degree diploma (মূল ভাষায় সঙ্গে notarised English translation), একটি 3–5 পাতার dissertation justification/framework, আর একটি সম্পন্ন CV form জমা দিতে হয়, যার পর সফল আবেদনকারীদের একটি entrance examination-এর পর একটি online interview-এ আমন্ত্রণ জানানো হয়। RTU আর RSU-র সঠিক supervisor/faculty-level শর্ত এই guide-এর জন্য পড়া page-এ জাতীয়ভাবে তালিকাভুক্ত হয়নি — আপনার field-এর জন্য সরাসরি প্রতিটি doctoral school চেক করুন।',
            ),
            CHECK_UNI,
          ],
          [LV_UL_DEGREE_STUDIES],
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
              'By university (official pages read 14 December 2026): UL — IELTS 6.0 overall for most programmes, test within the last 5 years (TOEFL iBT 80 before 21 January 2026 or 4 on the new scale after, PTE Academic at least 55; "English Studies" Master’s IELTS 7). RTU — general minimum IELTS 5.5 overall (B2; TOEFL iBT 72, PTE 59), or a school/university letter that English was the medium of instruction for your whole previous level, though RTU may still request a certificate if unsure; some programmes ask more (Riga Business School BBA listing: IELTS 6.0). RSU — IELTS 6.0, issued within the last 5 years (TOEFL iBT 4.5, previously 80; PTE Academic 51); non-EU/EEA/Swiss citizens must submit an official test result — English-medium schooling in Bangladesh is not an exemption (only IB/A-Level/US curriculum or education in a short named list of English-speaking countries is), and RSU says it cannot process a non-EU application without valid proof. Safe target if you have not chosen a university: IELTS 6.0, which meets all three general minimums. Doctoral programmes may set a higher bar in the programme listing — confirm with the doctoral school in writing before paying any fee.',
              'University অনুযায়ী (14 December 2026-এ পড়া official page): UL — অধিকাংশ programme-এ IELTS 6.0 overall, গত 5 বছরের মধ্যে test (TOEFL iBT 80, 21 January 2026-এর আগে, বা পরে নতুন scale-এ 4; PTE Academic অন্তত 55; "English Studies" Master’s-এ IELTS 7)। RTU — সাধারণ ন্যূনতম IELTS 5.5 overall (B2; TOEFL iBT 72, PTE 59), অথবা school/university-র চিঠি যে আগের পুরো level-এ English মাধ্যম ছিল, যদিও সন্দেহ হলে RTU তবু certificate চাইতে পারে; কিছু programme বেশি চায় (Riga Business School BBA listing: IELTS 6.0)। RSU — IELTS 6.0, গত 5 বছরের মধ্যে ইস্যু করা (TOEFL iBT 4.5, আগে 80; PTE Academic 51); non-EU/EEA/Swiss নাগরিকদের official test result জমা দিতেই হয় — Bangladesh-এ English-মাধ্যম পড়াশোনা ছাড় নয় (শুধু IB/A-Level/US curriculum বা সংক্ষিপ্ত তালিকার English-ভাষী দেশে শিক্ষা ছাড় পায়), আর RSU বলে valid proof ছাড়া non-EU আবেদন process করতে পারে না। University না বাছলে নিরাপদ লক্ষ্য: IELTS 6.0, যা তিনটিরই সাধারণ ন্যূনতম মেটায়। Doctoral programme listing-এ শর্ত বেশি হতে পারে — fee দেওয়ার আগে doctoral school থেকে লিখিতভাবে নিশ্চিত করুন।',
            ),
          ],
          [LV_UL_LANGUAGE, LV_RTU_ADMISSION, LV_RSU_ENGLISH],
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
              'RSU’s own tuition page sets Doctoral programmes at EUR 6,000/year (Social Sciences) to EUR 20,000/year (Health Care). No general, upfront scholarship or funded doctoral position for Bangladeshi applicants was confirmed on the pages read for this guide at any of the three universities — the Latvian state scholarship’s own 39 eligible countries do not include Bangladesh.',
              'RSU-র নিজের tuition page Doctoral programme-কে বছরে EUR 6,000 (Social Sciences) থেকে বছরে EUR 20,000 (Health Care) ঠিক করে। এই guide-এর জন্য পড়া page-এ তিনটি university-র কোনোটিতেই Bangladeshi আবেদনকারীদের জন্য কোনো সাধারণ, আগাম scholarship বা funded doctoral position নিশ্চিত হয়নি — Latvian state scholarship-এর নিজের 39টি যোগ্য দেশে Bangladesh নেই।',
            ),
          ],
          [LV_RSU_TUITION, LV_STUDYINLATVIA_ELIGIBLE_COUNTRIES],
          { status: 'verified' },
        ),
      ],
    },
    ...commonTail(),
    { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [after('after')] },
  ],
};

// ------------------------------------------------------------------ the country

export const LV_GUIDE: CountryGuide = {
  code: 'LV',
  checkedAt: LV_READ,
  sourcesPerSection: true,
  intro: b(
    'Latvia is an EU/Schengen member, but Bangladesh is specifically named on Latvia’s own official lists as one of the countries needing "additional assessment" before a visa or residence permit is issued (per the Ministry of Foreign Affairs’ own Embassy of Latvia in India page and the University of Latvia’s own visa page). This means a Bangladeshi applicant cannot sort out the residence permit inside Latvia the way some other nationalities can: the residence permit, and then the long-stay (D) visa, must both be applied for in person at the Embassy of Latvia in India, which has territorial consular competence for Bangladesh. PMLP (Pilsonības un migrācijas lietu pārvalde, the Office of Citizenship and Migration Affairs) is Latvia’s own residence-permit authority. Plan on showing EUR 780/month (EUR 9,360 for 12 months), Latvia’s 2026 minimum wage; older PMLP pages still showing EUR 620/500 appear not updated, so both are explained rather than the smaller figure being used. Work rights differ sharply by degree level: a full-time Bachelor’s student may work up to 20 hours/week part-time (40 hours/week during holidays), while a full-time Master’s or doctoral student may work with no hour restriction, per Study in Latvia’s own FAQ. The residence permit normally covers the study period plus 4 months after graduation, with Master’s/doctoral graduates able to request a further 9-month extension to look for work. The three main examples here are Riga Technical University (RTU), the University of Latvia (UL), and Rīga Stradiņš University (RSU, known internationally for English-medium Medicine and Dentistry). Tuition is set per programme by each university — UL’s own "Law" programme is EUR 3,700/year for non-EU citizens; RTU’s own portal lists English-taught programmes from EUR 4,030/year; RSU’s own tuition page sets Medicine at EUR 13,500/year and Dentistry at EUR 15,500/year. The Latvian state scholarship (EUR 500/500/700 per month) is open only to citizens of 39 named partner countries — Bangladesh is not one of them. Since 15 September 2026, Bachelor’s and Master’s students who are not NATO-country citizens cannot bring family on the student permit; doctoral students can. For September 2027, Bangladeshi applicants face early deadlines: RSU by 1 April 2027 and UL by 30 April 2027 (additional-assessment countries), RTU Autumn 2027 not yet published (estimate 1 May 2027). IELTS: UL and RSU 6.0, RTU generally 5.5. First-year estimate for an RTU Bachelor’s example is about EUR 10,860–13,932 including living costs, before Delhi travel and other unknowns listed in the costs section. This guide is built from PMLP (pmlp.gov.lv), the Ministry of Foreign Affairs’ Embassy of Latvia in India page, and the official pages of the University of Latvia, RTU and RSU, cross-checked against Study in Latvia, the national promotion portal.',
    'Latvia EU/Schengen সদস্য, কিন্তু Bangladesh Latvia-র official তালিকায় "additional assessment" দেশ — residence permit তারপর D visa ভারতে Latvia-র Embassy-তে (New Delhi) সশরীরে আবেদন করতে হয়, ঢাকায় এই route-এর desk নেই। Permit-এর জন্য মাসে EUR 780 (12 মাসে EUR 9,360) দেখানোর পরিকল্পনা করুন, যা 2026-এর ন্যূনতম বেতন; পুরনো PMLP page-এর EUR 620/500 হালনাগাদ হয়নি বলে মনে হয়। কাজ: Bachelor’s সপ্তাহে 20 ঘণ্টা (ছুটিতে 40), Master’s/doctoral কোনো ঘণ্টার সীমা ছাড়া। Permit পড়াশোনার সময় + গ্র্যাজুয়েশনের পর 4 মাস; Master’s/doctoral আরও 9 মাস job-search চাইতে পারেন, কিন্তু তাতে চাকরির অধিকার নেই। 15 September 2026 থেকে Bachelor’s/Master’s student NATO নাগরিক না হলে পরিবার আনতে পারেন না; doctoral ব্যতিক্রম। Tuition programme অনুযায়ী: UL Law বছরে EUR 3,700 (non-EU, Latvian-মাধ্যম), RTU English programme বছরে EUR 4,030 থেকে, RSU Medicine EUR 13,500 ও Dentistry EUR 15,500। State scholarship (মাসে EUR 500/500/700) শুধু 39টি partner দেশের জন্য — Bangladesh নেই। September 2027-এর জন্য Bangladeshi আবেদনকারীদের deadline আগেই: RSU 1 April 2027 ও UL 30 April 2027-এর মধ্যে (additional-assessment দেশ), RTU Autumn 2027 এখনো প্রকাশ হয়নি (estimate 1 May 2027)। IELTS: UL ও RSU 6.0, RTU সাধারণত 5.5। RTU Bachelor’s উদাহরণে প্রথম বছর থাকা-খাওয়াসহ প্রায় EUR 10,860–13,932 estimate, Delhi যাওয়া ও অন্য অজানা খরচ ছাড়া।',
  ),
  overview: [
    qa(
      'mistakes',
      b('Which mistakes should you avoid?', 'কোন ভুলগুলো এড়াবেন?'),
      [b('Points from the official sources:', 'Official source থেকে:')],
      [LV_MFA_BANGLADESH, LV_UL_VISAS, LV_STUDYINLATVIA_SCHOLARSHIPS],
      {
        kind: 'guidance',
        list: [
          b('Assuming you can sort out the residence permit after arriving in Latvia — the University of Latvia’s own visa page lists Bangladesh among the "additional assessment" countries that must apply for the residence permit and visa in person at the Embassy of Latvia in India, before travelling.', 'ধরে নেওয়া যে Latvia-এ পৌঁছানোর পর residence permit ঠিক করা যায় — University of Latvia-র নিজের visa page Bangladesh-কে সেই "additional assessment" দেশগুলোর তালিকায় রাখে যাদের যাওয়ার আগে ভারতে Latvia-র Embassy-তে সশরীরে residence permit আর visa-র জন্য আবেদন করতে হয়।'),
          b('Budgeting on the old EUR 500 or EUR 620/month figures still on older PMLP pages — current official pages point to EUR 780/month, the 2026 minimum wage; confirm months and sponsor rules with your university in writing.', 'পুরনো PMLP page-এ থাকা মাসে EUR 500 বা EUR 620 ধরে বাজেট করা — বর্তমান official page মাসে EUR 780-এর দিকে নির্দেশ করে, যা 2026-এর ন্যূনতম বেতন; কত মাস আর sponsor-এর নিয়ম university থেকে লিখিতভাবে নিশ্চিত করুন।'),
          b('Assuming work rights are the same at every degree level — Bachelor’s students are capped at 20 hours/week part-time, while Master’s and doctoral students may work with no hour restriction at all, per Study in Latvia’s own FAQ.', 'ধরে নেওয়া যে কাজের অধিকার সব degree level-এ একই — Bachelor\'s student সপ্তাহে 20 ঘণ্টা part-time-এ সীমিত, যখন Master\'s আর doctoral student Study in Latvia-র নিজের FAQ অনুযায়ী কোনো ঘণ্টার সীমা ছাড়াই কাজ করতে পারে।'),
          b('Assuming the Latvian state scholarship covers Bangladesh because it is described as open to "30+ countries" — Study in Latvia’s own official list names exactly 39 eligible countries, and Bangladesh is not one of them.', 'ধরে নেওয়া যে Latvian state scholarship Bangladesh কভার করে কারণ এটা "30+ দেশের" জন্য খোলা বলে বর্ণিত — Study in Latvia-র নিজের official তালিকা ঠিক 39টি যোগ্য দেশের নাম দেয়, আর Bangladesh তার মধ্যে নেই।'),
          b('Assuming the post-graduation residence-permit extension applies to everyone — only Master’s and doctoral graduates can request the extra 9-month job-search extension; Bachelor’s graduates get only the automatic 4 months.', 'ধরে নেওয়া যে গ্র্যাজুয়েশনের পর residence-permit extension সবার জন্য প্রযোজ্য — শুধু Master\'s আর doctoral গ্র্যাজুয়েটরা অতিরিক্ত 9-মাসের job-search extension চাইতে পারে; Bachelor\'s গ্র্যাজুয়েটরা শুধু স্বয়ংক্রিয় 4 মাস পায়।'),
          b('Assuming you can bring your spouse or children on a Bachelor’s or Master’s student permit — since 15 September 2026 that right is restricted to NATO-country citizens and doctoral students (PMLP).', 'ধরে নেওয়া যে Bachelor’s বা Master’s student permit-এ spouse বা সন্তান আনা যাবে — 15 September 2026 থেকে এই অধিকার শুধু NATO-দেশের নাগরিক আর doctoral student-দের জন্য সীমিত (PMLP)।'),
          b('Assuming HSC alone guarantees direct Bachelor’s entry — UL also requires a standardised result (SAT 1200 / ACT 22 / IB / A-Levels / AP) from non-OECD/NATO secondary graduates; ask the exact programme in writing before paying.', 'ধরে নেওয়া যে শুধু HSC-ই সরাসরি Bachelor’s ভর্তি নিশ্চিত করে — UL non-OECD/NATO secondary গ্র্যাজুয়েটদের কাছে standardised result-ও (SAT 1200 / ACT 22 / IB / A-Level / AP) চায়; টাকা দেওয়ার আগে নির্দিষ্ট programme-কে লিখে জিজ্ঞাসা করুন।'),
          b('Assuming there is a Dhaka VFS route or that the Delhi appointment method is settled — the Embassy website was offline on 14 December 2026; get the submission place, appointment method and exact consular fee in writing first.', 'ধরে নেওয়া যে ঢাকায় VFS route আছে বা Delhi appointment-এর পদ্ধতি ঠিক হয়ে গেছে — 14 December 2026-এ Embassy website বন্ধ ছিল; আগে জমার জায়গা, appointment পদ্ধতি আর সঠিক consular fee লিখিতভাবে নিন।'),
          b('Missing the early additional-assessment deadlines — for September 2027 RSU closes 1 April 2027 and UL 30 April 2027 for Bangladeshi applicants; RTU Autumn 2027 was not yet published on 14 December 2026 (plan on an estimate of 1 May 2027 and re-check in January 2027).', 'আগের additional-assessment deadline মিস করা — September 2027-এর জন্য Bangladeshi আবেদনকারীদের RSU 1 April 2027 ও UL 30 April 2027-এ বন্ধ; RTU Autumn 2027 14 December 2026-এ এখনো প্রকাশ হয়নি (estimate 1 May 2027 ধরে পরিকল্পনা করুন ও January 2027-এ আবার দেখুন)।'),
        ],
      },
    ),
  ],
  faqs: [
    qa('requirements', b('What do you need to study a Bachelor’s in Latvia from Bangladesh?', 'Bangladesh থেকে Latvia-এ Bachelor\'s পড়তে কী কী লাগে?'), [b('A recognised secondary-school diploma, an institution offer, English-proficiency proof where required, and the full "additional assessment" residence-permit and D-visa process at the Embassy of Latvia in India.', 'একটি স্বীকৃত secondary-school diploma, একটি institution offer, প্রয়োজনে English-proficiency proof, আর ভারতে Latvia-র Embassy-তে পূর্ণ "additional assessment" residence-permit আর D-visa process।')], [LV_UL_DEGREE_STUDIES], { status: 'verified' }),
    qa('additional-assessment', b('What does "additional assessment" mean for Bangladeshi applicants?', 'Bangladeshi আবেদনকারীদের জন্য "additional assessment"-এর মানে কী?'), [b('Bangladesh is one of around 30 countries Latvia names as needing extra scrutiny before a visa or residence permit is granted; the university cannot handle this on the student’s behalf the way it can for EU or visa-free-country applicants — the student applies in person at the Embassy of Latvia in India, both for the residence permit and, once PMLP approves it, the D visa.', 'Bangladesh সেই প্রায় 30টি দেশের একটি যাদের visa বা residence permit দেওয়ার আগে বেশি যাচাই প্রয়োজন বলে Latvia নাম দেয়; EU বা visa-free-country আবেদনকারীদের জন্য যেভাবে করতে পারে সেভাবে university student-এর পক্ষে এটা করতে পারে না — student ভারতে Latvia-র Embassy-তে সশরীরে আবেদন করে, residence permit আর, PMLP অনুমোদনের পর, D visa দুটোর জন্যই।')], [LV_UL_VISAS, LV_MFA_BANGLADESH], { status: 'verified' }),
    qa('cost', b('How much does it cost to study in Latvia?', 'Latvia-এ পড়াশোনার খরচ কত?'), [b('Set per institution and programme. Study in Latvia’s own FAQ gives a national range of under EUR 1,600/year to EUR 15,000/year (EUR 25,600/year for an Executive MBA); UL’s "Law" is EUR 3,700/year (non-EU), RTU’s English-taught programmes run EUR 4,030–9,300/year, and RSU’s Medicine/Dentistry are EUR 13,500/15,500 per year.', 'Institution আর programme অনুযায়ী ঠিক হয়। Study in Latvia-র নিজের FAQ বছরে EUR 1,600-এর কম থেকে EUR 15,000 (Executive MBA-র জন্য বছরে EUR 25,600) পর্যন্ত একটি জাতীয় range দেয়; UL-এর "Law" বছরে EUR 3,700 (non-EU), RTU-র English-taught programme বছরে EUR 4,030–9,300, আর RSU-র Medicine/Dentistry বছরে EUR 13,500/15,500।')], [LV_STUDYINLATVIA_FEES, LV_UL_LAW_PROGRAMME, LV_RTU_APPLY_PROGRAMMES, LV_RSU_TUITION], { status: 'verified' }),
    qa('ielts', b('How much IELTS do you need for Latvia?', 'Latvia-এ IELTS কত লাগে?'), [b('UL IELTS 6.0 overall for most programmes (7 for "English Studies" Master’s); RTU general minimum IELTS 5.5 (some programmes 6.0); RSU IELTS 6.0 within the last 5 years, and non-EU citizens must submit an official test. Safe target before choosing: IELTS 6.0.', 'UL অধিকাংশ programme-এ IELTS 6.0 overall ("English Studies" Master\'s-এ 7); RTU সাধারণ ন্যূনতম IELTS 5.5 (কিছু programme-এ 6.0); RSU গত 5 বছরের মধ্যে IELTS 6.0, আর non-EU নাগরিকদের official test জমা দিতেই হয়। বাছার আগে নিরাপদ লক্ষ্য: IELTS 6.0।')], [LV_UL_LANGUAGE, LV_RTU_ADMISSION, LV_RSU_ENGLISH], { status: 'verified' }),
    qa('visa', b('What do you need for the visa and residence permit?', 'Visa আর residence permit-এর জন্য কী কী লাগে?'), [b('As an "additional assessment" country: an invitation approved by PMLP, then an in-person application at the Embassy of Latvia in India with your passport, study agreement, proof of funds, police-clearance certificate, accommodation proof, AIC education-recognition decision, and the state duty payment (EUR 160–560 depending on processing speed).', '"Additional assessment" দেশ হিসেবে: PMLP-অনুমোদিত একটি invitation, তারপর ভারতে Latvia-র Embassy-তে সশরীরে একটি application, আপনার passport, study agreement, funds-এর proof, police-clearance certificate, accommodation-এর proof, AIC education-recognition decision, আর state duty payment (processing speed অনুযায়ী EUR 160–560) সহ।')], [LV_UL_VISAS]),
    qa('work', b('Can you work while studying in Latvia?', 'Latvia-এ পড়ার পাশাপাশি কাজ করা যায়?'), [b('Yes: Bachelor’s students up to 20 hours/week part-time (40 during holidays); Master’s and doctoral students with no hour restriction at all, per Study in Latvia’s own FAQ.', 'হ্যাঁ: Bachelor\'s student সপ্তাহে 20 ঘণ্টা পর্যন্ত part-time (ছুটিতে 40); Master\'s আর doctoral student কোনো ঘণ্টার সীমা ছাড়াই, Study in Latvia-র নিজের FAQ অনুযায়ী।')], [LV_STUDYINLATVIA_WORK], { status: 'verified' }),
    qa('scholarships', b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'), [b('Not the Latvian state scholarship as a Bangladeshi citizen in 2026/2027: VIAA’s 39 eligible countries do not include Bangladesh. Amounts are EUR 500/500/700 per month; next call 1 February–1 April 2027 — recheck the list then, but budget without it.', '2026/2027-এ Bangladeshi নাগরিক হিসেবে Latvian state scholarship নয়: VIAA-র 39টি যোগ্য দেশে Bangladesh নেই। অঙ্ক মাসে EUR 500/500/700; পরের call 1 February–1 April 2027 — তখন তালিকা আবার দেখুন, কিন্তু এটা ছাড়াই বাজেট করুন।')], [LV_VIAA_PORTAL, LV_VIAA_FINANCIAL, LV_VIAA_RESULTS_2026], { status: 'verified' }),
    qa('after', b('Can you stay in Latvia after graduating?', 'পড়া শেষে Latvia-এ থাকা যায়?'), [b('Yes: the residence permit runs for the study period plus 4 months after graduation for every degree level; Master’s and doctoral graduates can additionally request a 9-month job-search extension, not guaranteed, requested before the current permit expires.', 'হ্যাঁ: প্রতিটি degree level-এর জন্য residence permit পড়াশোনার সময় সাথে গ্র্যাজুয়েশনের পর 4 মাস পর্যন্ত চলে; Master\'s আর doctoral গ্র্যাজুয়েটরা অতিরিক্তভাবে একটি 9-মাসের job-search extension চাইতে পারে, নিশ্চিত না, বর্তমান permit-এর মেয়াদ শেষ হওয়ার আগে চাওয়া লাগে।')], [LV_STUDYINLATVIA_VISA]),
    qa('funds', b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'), [b('Plan on EUR 780/month (EUR 9,360 for 12 months), the 2026 minimum wage. Older PMLP pages showing EUR 620/500 appear not updated — do not budget on them. Ask your university in writing how many months and whose statement.', 'মাসে EUR 780 (12 মাসে EUR 9,360) ধরে পরিকল্পনা করুন, যা 2026-এর ন্যূনতম বেতন। পুরনো PMLP page-এর EUR 620/500 হালনাগাদ হয়নি বলে মনে হয় — ওগুলো ধরে বাজেট করবেন না। University-কে লিখে জিজ্ঞাসা করুন কত মাস আর কার statement।')], [LV_MFA_VISA_DOCUMENTS, LV_LM_MINIMUM_WAGE, LV_UL_VISAS], { status: 'partly-verified' }),
    qa('documents', b('Which documents are needed?', 'কী কী documents লাগে?'), [b('Passport, invitation document, study agreement, proof of funds, police-clearance certificate, proof of accommodation, AIC education-recognition decision, the state duty payment, and — for Master’s/doctoral graduates — the post-graduation extension application.', 'Passport, invitation document, study agreement, funds-এর proof, police-clearance certificate, accommodation-এর proof, AIC education-recognition decision, state duty payment, আর — Master\'s/doctoral গ্র্যাজুয়েটদের জন্য — গ্র্যাজুয়েশনের পরের extension application।')], [LV_UL_VISAS]),
    qa('masters', b('What do you need for a Master’s?', 'Master\'s-এ কী লাগে?'), [b('A recognised Bachelor’s diploma, the programme’s own English requirement, and the same "additional assessment" visa process. Full-time Master’s students may work with no hour restriction, unlike Bachelor’s students.', 'একটি স্বীকৃত Bachelor\'s diploma, programme-এর নিজস্ব English শর্ত, আর একই "additional assessment" visa process। Bachelor\'s student-দের মতো না, full-time Master\'s student কোনো ঘণ্টার সীমা ছাড়াই কাজ করতে পারে।')], [LV_UL_DEGREE_STUDIES, LV_STUDYINLATVIA_WORK]),
    qa('phd', b('What do you need for a PhD?', 'PhD-তে কী লাগে?'), [b('Direct application to the chosen university’s own doctoral school, with a research proposal (and, at UL, an entrance examination plus interview). RSU’s own doctoral tuition runs EUR 6,000–20,000/year; no funded position for Bangladeshi applicants was confirmed.', 'বাছাই করা university-র নিজের doctoral school-এ সরাসরি আবেদন, একটি research proposal সহ (আর, UL-এ, একটি entrance examination সঙ্গে interview)। RSU-র নিজের doctoral tuition বছরে EUR 6,000–20,000 চলে; Bangladeshi আবেদনকারীদের জন্য কোনো funded position নিশ্চিত হয়নি।')], [LV_UL_DEGREE_STUDIES, LV_RSU_TUITION]),
    qa('universities', b('Which institutions are there?', 'কোন কোন institution আছে?'), [b('Three examples on each degree page — the University of Latvia (UL), Riga Technical University (RTU) and Rīga Stradiņš University (RSU) — listed alphabetically by code, not ordered by quality.', 'প্রতিটি degree page-এ তিনটি উদাহরণ — University of Latvia (UL), Riga Technical University (RTU), আর Rīga Stradiņš University (RSU) — কোড অনুযায়ী বর্ণানুক্রমে, মান অনুযায়ী নয়।')], [LV_STUDYINLATVIA_FEES]),
    qa('first-steps', b('What are your first three steps?', 'আপনার প্রথম তিনটি পদক্ষেপ কী?'), [
      b('1) Choose the exact programme and confirm entry in writing before the September 2027 additional-assessment deadlines (RSU 1 April 2027, UL 30 April 2027, RTU estimate 1 May 2027 — see Applying): tuition for your year, English minimum (UL/RSU IELTS 6.0, RTU generally 5.5), and — for Bachelor’s — whether Bangladeshi HSC is accepted and whether SAT/ACT/IB/A-Level/AP is also required. Do not pay an application fee before this answer. 2) Apply to the university, complete AIC recognition/legalisation early (RSU: typically up to 1 month, sometimes 4), sign the study agreement, and prepare funds proof of EUR 780/month. 3) After the university’s PMLP-approved invitation, submit the residence-permit application in person in New Delhi, wait for PMLP (maximum four months; over 40 days is normal), then apply for the D visa. Before step 3, get the appointment method, submission place and exact consular fee (EUR 180 or 252) in writing, and arrange your Indian visa and travel separately.', '১) September 2027 additional-assessment deadline-এর আগে (RSU 1 April 2027, UL 30 April 2027, RTU estimate 1 May 2027 — আবেদন অংশ দেখুন) নির্দিষ্ট programme বেছে লিখিতভাবে ভর্তির শর্ত নিশ্চিত করুন: আপনার বছরের tuition, English ন্যূনতম (UL/RSU IELTS 6.0, RTU সাধারণত 5.5), আর — Bachelor’s-এর জন্য — বাংলাদেশি HSC চলবে কি এবং SAT/ACT/IB/A-Level/AP-ও লাগবে কি। এই উত্তর ছাড়া application fee দেবেন না। ২) University-তে আবেদন করুন, AIC recognition/legalisation আগেভাগে শেষ করুন (RSU: সাধারণত 1 মাস পর্যন্ত, কখনো 4 মাস), study agreement সই করুন, আর মাসে EUR 780 টাকার প্রমাণ তৈরি রাখুন। ৩) University-র PMLP-অনুমোদিত invitation-এর পর New Delhi-তে সশরীরে residence-permit আবেদন জমা দিন, PMLP-র জন্য অপেক্ষা করুন (সর্বোচ্চ চার মাস; 40 দিনের বেশি স্বাভাবিক), তারপর D visa-র আবেদন করুন। ধাপ ৩-এর আগে appointment পদ্ধতি, জমার জায়গা আর সঠিক consular fee (EUR 180 না 252) লিখিতভাবে নিন, আর Indian visa ও যাওয়া আলাদাভাবে ঠিক করুন।'),
    ], [LV_UL_BACHELOR_ADMISSION, LV_RSU_ADDITIONAL, LV_PMLP_NEW_LAW, LV_MFA_CONSULAR_FEE], { status: 'partly-verified', kind: 'guidance' }),
    qa('hsc', b('Can you enter a Bachelor’s directly after HSC?', 'HSC শেষ করে সরাসরি Bachelor’s-এ যাওয়া যায় কি?'), [b('Not verified as HSC alone. UL requires a secondary diploma with grade thresholds and, for secondary education outside EU/EEA/Switzerland/OECD/NATO (including Bangladesh), SAT 1200, ACT 22, full IB, three A-Levels or three AP exams. RSU uses AIC recognition plus legalisation and interview. Ask the exact programme in writing before paying: HSC acceptance, grade conversion, and standardised-test requirement.', 'শুধু HSC দিয়ে যাচাই হয়নি। UL secondary diploma-র সঙ্গে grade শর্ত চায় এবং EU/EEA/Switzerland/OECD/NATO-র বাইরের secondary শিক্ষার জন্য (Bangladesh-সহ) SAT 1200, ACT 22, পূর্ণ IB, তিনটি A-Level বা তিনটি AP exam চায়। RSU AIC recognition, legalisation আর interview ব্যবহার করে। টাকা দেওয়ার আগে নির্দিষ্ট programme-কে লিখে জিজ্ঞাসা করুন: HSC গ্রহণ, grade conversion, আর standardised test-এর শর্ত।')], [LV_UL_BACHELOR_ADMISSION, LV_RSU_ADDITIONAL], { status: 'partly-verified' }),
    qa('family', b('Can you bring your spouse or children?', 'Spouse বা সন্তান আনা যায় কি?'), [b('For Bachelor’s and Master’s students from Bangladesh: no, not on the student permit. PMLP states that since the new Immigration Law took effect on 15 September 2026, the right to enter together with family members is restricted to NATO-country citizens and doctoral students. Doctoral students are the exception. Their family money is not settled on current official pages: the older PMLP higher-education list says EUR 620/month per adult and EUR 150/month per minor, but that page predates the EUR 780 minimum-wage figure, so do not budget on 620/150. Decision path, before accepting a PhD place or paying tuition: (1) email PMLP (mn@pmlp.gov.lv) exactly: "As a Bangladeshi doctoral student, how much subsistence per month must I show for myself, my spouse and each minor child, for how many months, and what kinship, legalisation, insurance and accommodation documents and per-person fees apply?"; (2) send the same questions to your university coordinator and follow PMLP’s figures if they differ. Safe planning until then (estimate): reserve at least EUR 780/month per adult and keep a separate, unspent reserve for each child until PMLP gives the child amount in writing — do not move the family or sign a lease on the old EUR 150 figure.', 'Bangladesh থেকে Bachelor’s ও Master’s student-দের জন্য: না, student permit-এ নয়। PMLP বলে 15 September 2026 থেকে নতুন Immigration Law চালু হওয়ার পর পরিবারের সদস্যদের সঙ্গে ঢোকার অধিকার শুধু NATO-দেশের নাগরিক আর doctoral student-দের জন্য সীমিত। Doctoral student ব্যতিক্রম। তাদের পরিবারের টাকা বর্তমান official page-এ ঠিক করা নেই: পুরনো PMLP higher-education তালিকায় প্রাপ্তবয়স্ক প্রতি মাসে EUR 620 ও অপ্রাপ্তবয়স্ক প্রতি মাসে EUR 150 আছে, কিন্তু ওই page EUR 780 ন্যূনতম বেতনের অঙ্কের আগের, তাই 620/150 ধরে বাজেট করবেন না। সিদ্ধান্ত-পথ, PhD জায়গা গ্রহণ বা tuition দেওয়ার আগে: (১) PMLP-কে (mn@pmlp.gov.lv) email করে হুবহু জিজ্ঞাসা করুন: "Bangladeshi doctoral student হিসেবে নিজের, spouse-এর ও প্রতিটি অপ্রাপ্তবয়স্ক সন্তানের জন্য মাসে কত subsistence দেখাতে হবে, কত মাসের জন্য, আর সম্পর্ক, legalisation, insurance ও থাকার কী documents এবং জনপ্রতি কী fee লাগবে?"; (২) একই প্রশ্ন university coordinator-কেও পাঠান এবং মত আলাদা হলে PMLP-র অঙ্ক মানুন। ততদিন নিরাপদ পরিকল্পনা (estimate): প্রাপ্তবয়স্ক প্রতি মাসে অন্তত EUR 780 আলাদা রাখুন এবং PMLP লিখিতভাবে সন্তানের অঙ্ক না দেওয়া পর্যন্ত প্রতিটি সন্তানের জন্য আলাদা, খরচ না করা reserve রাখুন — পুরনো EUR 150 অঙ্ক ধরে পরিবার সরাবেন না বা lease সই করবেন না।')], [LV_PMLP_NEW_LAW, LV_PMLP_HIGHER_EDU_DOCS], { status: 'partly-verified' }),
    qa('first-year-cost', b('What does the first year cost in total?', 'প্রথম বছরে মোট খরচ কত?'), [b('Estimate examples including living costs (EUR 450–700/month): RTU Bachelor’s Computer Systems about EUR 10,860–13,932; RTU Master’s Business Informatics about EUR 11,645–14,717 plus EUR 250 deposit; RSU PhD Social Sciences about EUR 11,930–15,002; RSU Medicine tuition alone is EUR 13,500/year plus EUR 1,800 registration and EUR 100 application fee. Excluded unknowns: application/deposit where not stated, AIC/legalisation, Indian visa and Delhi travel, flight, insurance, housing deposit. Showing EUR 9,360 is proof of funds, not an extra charge.', 'থাকা-খাওয়া (মাসে EUR 450–700) ধরে estimate উদাহরণ: RTU Bachelor’s Computer Systems প্রায় EUR 10,860–13,932; RTU Master’s Business Informatics প্রায় EUR 11,645–14,717 সঙ্গে EUR 250 deposit; RSU PhD Social Sciences প্রায় EUR 11,930–15,002; RSU Medicine-এর শুধু tuition বছরে EUR 13,500 সঙ্গে EUR 1,800 registration আর EUR 100 application fee। বাইরে থাকা অজানা: যেখানে বলা নেই সেখানে application/deposit, AIC/legalisation, Indian visa ও Delhi যাওয়া, বিমান, insurance, বাসার deposit। EUR 9,360 দেখানো টাকার প্রমাণ, বাড়তি চার্জ নয়।')], [LV_RTU_APPLY_PROGRAMMES, LV_RSU_TUITION, LV_EC_LATVIA_PROFILE], { status: 'partly-verified', kind: 'estimate' }),
    qa('bangladesh', b('What should a Bangladeshi student know?', 'Bangladesh-এর student-দের কী জানা দরকার?'), [
      b('Verified for Bangladesh: Bangladesh needs "additional assessment" and the residence permit then D visa are applied for in person at the Embassy of Latvia in India; show EUR 780/month; Bachelor’s/Master’s students cannot bring family since 15 September 2026 unless NATO citizens; the state scholarship’s 39 countries exclude Bangladesh; UL Bachelor’s entry also needs a standardised test for non-OECD/NATO secondary graduates. Not verified on 14 December 2026: the exact Delhi appointment/VFS arrangement (Embassy website offline), which consular fee (EUR 180 or 252) a student pays, sponsor-statement rules, and any Bangladesh approval rate — get these in writing, do not guess.', 'Bangladesh-এর জন্য যাচাই করা: Bangladesh-এর "additional assessment" লাগে এবং residence permit তারপর D visa ভারতে Latvia-র Embassy-তে সশরীরে আবেদন করতে হয়; মাসে EUR 780 দেখান; 15 September 2026 থেকে Bachelor’s/Master’s student পরিবার আনতে পারেন না NATO নাগরিক না হলে; state scholarship-এর 39 দেশে Bangladesh নেই; UL Bachelor’s ভর্তিতে non-OECD/NATO secondary গ্র্যাজুয়েটদের standardised test-ও লাগে। 14 December 2026-এ যাচাই হয়নি: Delhi appointment/VFS-এর সঠিক ব্যবস্থা (Embassy website বন্ধ), student কোন consular fee (EUR 180 না 252) দেবেন, sponsor statement-এর নিয়ম, আর Bangladesh-এর অনুমোদনের হার — এগুলো লিখিতভাবে নিন, অনুমান করবেন না।'),
    ], [LV_UL_VISAS, LV_MFA_BANGLADESH, LV_STUDYINLATVIA_ELIGIBLE_COUNTRIES], { status: 'verified' }),
  ],
  life: [
    qa('arrival', b('What happens when you arrive?', 'পৌঁছানোর পর কী হয়?'), [b('Having already received the D visa at the Embassy of Latvia in India, you travel to Latvia, register your place of residence, and (per the University of Latvia’s own admissions page) visit the International Students Unit to collect your student card and residence-permit card from PMLP, then your faculty for orientation and course registration. Remember: renewal documents must be in Latvian only under the new law, so start Latvian early even if your programme is in English.', 'ভারতে Latvia-র Embassy-তে D visa পাওয়ার পর, আপনি Latvia-এ যান, আপনার থাকার জায়গা register করেন, আর (University of Latvia-র নিজের admissions page অনুযায়ী) আপনার student card আর PMLP থেকে residence-permit card সংগ্রহ করতে International Students Unit-এ যান, তারপর orientation আর course registration-এর জন্য আপনার faculty-তে। মনে রাখুন: নতুন আইনে renewal documents শুধু Latvian-এ হতে হবে, তাই programme English-এ হলেও Latvian আগেভাগে শুরু করুন।')], [LV_UL_DEGREE_STUDIES, LV_PMLP_NEW_LAW]),
  ],
  documents: LV_DOCUMENTS,
  degrees: { bachelors: BACHELORS, masters: MASTERS, phd: PHD },
  factors: [
    { id: 'funds-to-show', kind: 'fact', status: 'partly-verified', value: { min: 780, max: 780, unit: 'EUR/month (2026 minimum wage; EUR 9,360 for 12 months)', text: b('Show EUR 780/month; older PMLP pages showing EUR 620/500 appear not updated.', 'মাসে EUR 780 দেখান; পুরনো PMLP page-এর EUR 620/500 হালনাগাদ হয়নি বলে মনে হয়।') }, source: LV_MFA_VISA_DOCUMENTS },
    { id: 'living-cost', kind: 'estimate', status: 'partly-verified', value: { min: 450, max: 700, unit: 'EUR/month average student living costs (European Commission profile)', text: b('About EUR 450–700/month including accommodation, food, transport and study materials; Riga private housing can exceed this.', 'মাসে প্রায় EUR 450–700, থাকা, খাবার, transport আর পড়ার জিনিসসহ; Riga-তে private বাসা এর বেশি হতে পারে।') }, source: LV_EC_LATVIA_PROFILE },
    { id: 'visa-fee', kind: 'fact', status: 'partly-verified', value: { min: 430, max: 502, unit: 'EUR one-time at standard speed (permit examination 160 + D visa 90 + consular 180/252)', text: b('EUR 430–502 known total at standard speed, before Delhi travel; exact student consular fee to confirm.', 'Standard গতিতে জানা মোট EUR 430–502, Delhi যাওয়ার খরচ ছাড়া; student-এর সঠিক consular fee নিশ্চিত করুন।') }, source: LV_RTU_STATE_FEES },
    { id: 'work-during-study', kind: 'fact', status: 'verified', value: { min: 0, max: 20, unit: 'hours/week part-time for Bachelor’s (40 hrs/week during holidays); no restriction for Master’s/PhD', text: b('Bachelor’s students: up to 20 hours/week part-time (40 during holidays). Master’s and doctoral students: no hour restriction at all.', 'Bachelor\'s student: সপ্তাহে 20 ঘণ্টা পর্যন্ত part-time (ছুটিতে 40)। Master\'s আর doctoral student: কোনো ঘণ্টার সীমা নেই।') }, source: LV_STUDYINLATVIA_WORK },
    { id: 'post-study-stay', kind: 'fact', status: 'verified', value: { min: 4, max: 13, unit: 'months (4 automatic after graduation; Master’s/PhD may request a further 9, not guaranteed)', text: b('4 months automatically after graduation at every degree level; Master’s and doctoral graduates may additionally request a 9-month job-search extension, not guaranteed.', 'প্রতিটি degree level-এ গ্র্যাজুয়েশনের পর স্বয়ংক্রিয়ভাবে 4 মাস; Master\'s আর doctoral গ্র্যাজুয়েটরা অতিরিক্তভাবে একটি 9-মাসের job-search extension চাইতে পারে, নিশ্চিত না।') }, source: LV_STUDYINLATVIA_VISA },
    { id: 'public-tuition', kind: 'estimate', status: 'verified', value: { min: 1600, max: 15000, unit: 'EUR/year (Study in Latvia’s own national planning range, excluding the Executive MBA outlier)', text: b('Roughly EUR 1,600–15,000/year across Latvian institutions, depending on the programme — a national range, not a single university’s figure.', 'Latvian institution জুড়ে প্রায় EUR 1,600–15,000/বছর, programme অনুযায়ী — একটি জাতীয় range, একটি university-র সংখ্যা না।') }, source: LV_STUDYINLATVIA_FEES },
  ],
};
