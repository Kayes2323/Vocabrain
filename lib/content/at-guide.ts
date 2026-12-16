import type { Bilingual, SourceRef } from '@/lib/models';
import type { CountryGuide, DegreeGuide, GuideAnswer, GuideCost, GuideDocument, GuideKind, GuideStatus } from '@/lib/abroad/guides';
import {
  AT_BMEIA_NEW_DELHI_APPLY,
  AT_BMEIA_REPRESENTATIONS,
  AT_BMEIA_VISA_FEES,
  AT_BMFWF_TUITION,
  AT_JKU_BACHELOR_DEADLINES,
  AT_JKU_DEADLINES,
  AT_JKU_ENGLISH,
  AT_MIGRATION_GRADUATES,
  AT_MIGRATION_PERMANENT,
  AT_MIGRATION_RWR_PLUS,
  AT_MIGRATION_STUDENT_GUIDE,
  AT_MIGRATION_TEMPORARY,
  AT_OEAD_ERNST_MACH,
  AT_OEAD_ERNST_MACH_FAQ,
  AT_OEAD_ERNST_MACH_FH_FAQ,
  AT_OEAD_LIVING_COSTS,
  AT_OEAD_GRANTS_OVERVIEW,
  AT_OEAD_PROGRAMMES_A_TO_Z,
  AT_OEAD_RESIDENCE_STUDENT,
  AT_READ,
  AT_TUGRAZ_ADMISSION_PERIODS,
  AT_TUGRAZ_INTL_BACHELOR,
  AT_TUGRAZ_INTL_MASTER,
  AT_TUWIEN,
  AT_TUWIEN_MASTERS,
  AT_TUWIEN_TUITION,
  AT_UIBK_THIRD_COUNTRIES,
  AT_UIBK_TUITION,
  AT_UNIVIE,
  AT_UNIVIE_COMPETENCE,
  AT_UN_BD_LDC,
} from './at-sources';

/**
 * Austria reading guide, researched on its own from Austrian official
 * sources (the Migration Platform of the Austrian Federal Government —
 * migration.gv.at, run jointly by BMI/BMEIA/BMASGPK — for the Residence
 * Permit – Student, work rights and post-study routes; the Federal
 * Ministry of Women, Science and Research's own tuition-fee page,
 * bmfwf.gv.at; OeAD-GmbH's own site, oead.at, Austria's Agency for
 * Education and Internationalisation, for the in-country residence-permit
 * checklist and scholarships; and university pages). Nothing is taken
 * from another country's guide. Austria IS an EU/EEA and Schengen member,
 * unlike Switzerland — but a Bangladeshi applicant is still a
 * third-country national under Austrian immigration law, so Austria's
 * national rules (not an EU-wide rule borrowed from another member
 * state's guide) apply throughout. Amounts stay in EUR, the source's own
 * currency, and are never converted. It covers Bachelor's, Master's and
 * PhD study for Bangladeshi (non-EU/EEA) students.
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
  'The University of Vienna, TU Wien, the University of Innsbruck, TU Graz and JKU Linz are not identical: each sets its own admission requirements, application windows and (for some programmes) entrance procedures. Tuition and the Bangladeshi exemption are national law for all public universities/teacher-education colleges (not FH/private), but always check the exact programme on the institution’s own admissions page.',
  'University of Vienna, TU Wien, University of Innsbruck, TU Graz, আর JKU Linz একরকম না: প্রতিটি নিজের ভর্তির শর্ত, application window, আর (কিছু programme-এ) entrance procedure ঠিক করে। Tuition ও Bangladeshi exemption সব public university/teacher-education college-এর জন্য জাতীয় আইন (FH/private-এ নয়), কিন্তু সবসময় প্রতিষ্ঠানের নিজের admissions page-এ সঠিক programme দেখে নিন।',
);

const EU_NOTE = b(
  'Austria is an EU/EEA member and a full Schengen member — but Bangladesh is not an EU/EEA country, so a Bangladeshi applicant is still a "third-country national" under Austrian immigration law and needs Austria’s own Residence Permit – Student (Aufenthaltsbewilligung – Student), not a simplified EU-citizen process.',
  'Austria EU/EEA-র সদস্য আর একটি পূর্ণ Schengen সদস্য — কিন্তু Bangladesh EU/EEA দেশ না, তাই একজন Bangladeshi আবেদনকারী Austrian immigration আইনের অধীনে এখনো একজন "third-country national", আর তার Austria-র নিজের Residence Permit – Student (Aufenthaltsbewilligung – Student) লাগে, কোনো সহজ EU-নাগরিক process না।',
);

// ------------------------------------------------------------------ shared answers

const visaRequired = (id: string) =>
  qa(
    id,
    b('Does a Bangladeshi student need a visa/residence permit to study in Austria, and where is it filed?', 'Bangladesh-এর student-দের Austria-তে পড়তে visa/residence permit লাগে কি, আর কোথায় জমা দিতে হয়?'),
    [
      b(
        'Yes — and the filing place is the part most people get wrong. For a stay over six months you need the "Residence Permit – Student" (Aufenthaltsbewilligung – Student). There is no Austrian embassy in Dhaka: the Austrian Embassy in New Delhi is responsible for Bangladesh, and residence-permit applications (over 6 months) must be filed in person at that embassy in New Delhi. The Honorary Consulate in Dhaka (Baridhara) currently only certifies private signatures on private documents — it cannot take your student residence-permit application. Schengen (short-stay) visas in Bangladesh are handled by the French Embassy in Dhaka, but that is not the student route. After the permit is approved in Austria, you apply for a Visa D to enter and collect the card; the embassy says D visas are lodged with its external partner VFS, but its listed application centres are in India, Bhutan, the Maldives, Nepal and Sri Lanka, so exactly where a Bangladeshi applicant lodges the D visa must be confirmed in writing.',
        'হ্যাঁ — আর জমা দেওয়ার জায়গাটাই সবচেয়ে বেশি ভুল হয়। 6 মাসের বেশি থাকার জন্য আপনার "Residence Permit – Student" (Aufenthaltsbewilligung – Student) লাগবে। ঢাকায় Austria-র কোনো embassy নেই: Bangladesh-এর দায়িত্বে Austrian Embassy New Delhi, আর residence-permit আবেদন (6 মাসের বেশি) সেই embassy-তে New Delhi-তে সশরীরে জমা দিতে হয়। ঢাকার Honorary Consulate (Baridhara) বর্তমানে শুধু private document-এ private signature সত্যায়ন করে — আপনার student residence-permit আবেদন নিতে পারে না। Bangladesh-এ Schengen (স্বল্পমেয়াদি) visa French Embassy Dhaka দেখে, কিন্তু সেটা student route নয়। Austria-তে permit অনুমোদিত হলে প্রবেশ করে card সংগ্রহের জন্য Visa D-র আবেদন করেন; embassy বলে D visa তার external partner VFS-এ জমা হয়, কিন্তু তালিকাভুক্ত application centre ভারত, Bhutan, Maldives, Nepal ও Sri Lanka-তে — তাই Bangladeshi আবেদনকারী ঠিক কোথায় D visa জমা দেবেন তা লিখিতভাবে নিশ্চিত করতে হবে।',
      ),
      b(
        'What you do now: (1) get admitted first — without an admission letter no residence-permit application can be submitted; (2) e-mail the consular section (new-delhi-ka@bmeia.gv.at) and ask exactly: "I am a Bangladeshi citizen living in Bangladesh, admitted to [university/programme] starting [date]. How do I book an in-person appointment in New Delhi for a Residence Permit – Student, what documents and legalisation do you require, how is the EUR 218 fee paid, and after approval where exactly do I lodge the Visa D — VFS in which city?"; (3) budget for an Indian visa and New Delhi travel (type, fee and number of trips are not published in the Austrian sources read — ask the embassy and the Indian mission, and do not book flights or pay an agent before the written appointment answer).',
        'আপনি এখন কী করবেন: (১) আগে ভর্তি হোন — admission letter ছাড়া residence-permit আবেদন জমা দেওয়া যায় না; (২) consular section-কে (new-delhi-ka@bmeia.gv.at) email করে হুবহু জিজ্ঞাসা করুন: "আমি বাংলাদেশে বসবাসকারী Bangladeshi নাগরিক, [university/programme]-এ [তারিখ] থেকে ভর্তি। Residence Permit – Student-এর জন্য New Delhi-তে সশরীরে appointment কীভাবে book করব, কী কী document ও legalisation লাগবে, EUR 218 fee কীভাবে দেব, আর অনুমোদনের পর Visa D ঠিক কোথায় জমা দেব — কোন শহরের VFS-এ?"; (৩) Indian visa ও New Delhi যাওয়ার বাজেট রাখুন (ধরন, fee ও কয়বার যেতে হবে তা পড়া Austrian source-এ প্রকাশিত নয় — embassy ও Indian mission-কে জিজ্ঞাসা করুন, লিখিত appointment উত্তর না পেয়ে flight book বা agent-কে টাকা দেবেন না)।',
      ),
      EU_NOTE,
    ],
    [AT_BMEIA_NEW_DELHI_APPLY, AT_BMEIA_REPRESENTATIONS, AT_OEAD_RESIDENCE_STUDENT],
    { allDegrees: true },
  );

const visaProcess = (id: string) =>
  qa(
    id,
    b('How does the application work, what does it cost, and how long does it take?', 'Application কীভাবে হয়, fee কত, আর কত সময় লাগে?'),
    [
      b(
        'Order of steps: admission letter → in-person filing in New Delhi with passport, photo (ICAO, not older than 6 months), proof of funds, accommodation proof for at least 3 months, health-insurance proof, police clearance (not older than 3 months, legalised and then translated) and the signed form → the residence authority in Austria decides within 90 days, extended by a further 90 days if more documents are needed → after notification you have 3 months to apply for the Visa D (issued for 4 months) and 6 months to collect the permit card in Austria. OeAD advises filing at least 3 months before entry and, if possible, 6 months in advance, because appointments can take several weeks and legalisation can take months. The permit is issued for 12 months; renewal needs continuing enrolment plus academic success of 16 ECTS (or 8 semester hours) per academic year.',
        'ধাপের ক্রম: admission letter → New Delhi-তে সশরীরে জমা (passport, ছবি ICAO ও 6 মাসের বেশি পুরনো নয়, funds-এর প্রমাণ, অন্তত 3 মাসের accommodation প্রমাণ, health-insurance প্রমাণ, police clearance 3 মাসের বেশি পুরনো নয় ও legalised তারপর translated, সই করা form) → Austria-র residence authority 90 দিনে সিদ্ধান্ত দেয়, বাড়তি document লাগলে আরও 90 দিন → notification-এর পর Visa D-র (4 মাসের জন্য ইস্যু) আবেদনে 3 মাস ও Austria-তে permit card সংগ্রহে 6 মাস সময়। OeAD বলে প্রবেশের অন্তত 3 মাস আগে, সম্ভব হলে 6 মাস আগে জমা দিন, কারণ appointment পেতে কয়েক সপ্তাহ ও legalisation-এ মাস লাগতে পারে। Permit 12 মাসের জন্য ইস্যু হয়; renewal-এ continuing enrolment ও প্রতি academic year-এ 16 ECTS (বা 8 semester hours) academic success লাগে।',
      ),
      b(
        'Fees (official, re-checked 14 December 2026): residence-permit application EUR 218, paid in full on submission and not refunded if refused or withdrawn; Visa D EUR 195 (age 6 and over). Known total EUR 413, before Indian visa, New Delhi travel, legalisation/translation and any VFS service charge (not published in the sources read). Foreign documents must be legalised under the applicable rules and then translated into German by a sworn court-certified translator if the authority asks; the University of Vienna requires full diplomatic certification for Bangladeshi documents. Which exact legalisation chain applies to each of your documents is not stated in one official list read here — ask the embassy and your university in writing before paying for any attestation.',
        'Fee (official, 14 December 2026-এ আবার যাচাই): residence-permit আবেদন EUR 218, জমার সময় পুরো পরিশোধ ও প্রত্যাখ্যান/প্রত্যাহারে ফেরত নয়; Visa D EUR 195 (6 বছর ও তার বেশি)। জানা মোট EUR 413 — Indian visa, New Delhi যাওয়া, legalisation/translation ও কোনো VFS service charge (পড়া source-এ প্রকাশিত নয়) ছাড়া। বিদেশি document প্রযোজ্য নিয়মে legalised হতে হয় ও authority চাইলে sworn court-certified translator দিয়ে German-এ অনুবাদ; University of Vienna Bangladeshi document-এর জন্য full diplomatic certification চায়। আপনার প্রতিটি document-এ ঠিক কোন legalisation chain লাগবে তা এখানে পড়া একক official তালিকায় বলা নেই — কোনো attestation-এর টাকা দেওয়ার আগে embassy ও university-কে লিখে জিজ্ঞাসা করুন।',
      ),
    ],
    [AT_OEAD_RESIDENCE_STUDENT, AT_BMEIA_VISA_FEES, AT_UNIVIE_COMPETENCE],
    { allDegrees: true },
  );

const funds = (id: string) =>
  qa(
    id,
    b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'),
    [
      b(
        'Official 2026 figures (OeAD checklist and Migration.gv.at, re-checked 14 December 2026): students under 24 must show EUR 722.58/month and students aged 24 or over EUR 1,308.39/month, proven for twelve months in advance — that is EUR 8,670.96 (under 24) or EUR 15,700.68 (24+) in a savings book or bank account in your own name that is accessible from Austria. Couples show EUR 2,064.12/month for both (EUR 24,769.44/year) plus EUR 201.88/month per child (EUR 2,422.56/year). If accommodation costs more than EUR 386.43/month, the excess must be shown as well, and you must also prove funds for health insurance. Alternatives named by OeAD instead of the own-name account: an EU-resident guarantor declaration, traveller’s cheques, or a scholarship confirmation — a Bangladeshi parent/sponsor declaration alone is origin evidence, not a substitute for the own-name account unless the authority accepts one of those alternatives. Separately, for health-insurance funds, plan with the ÖGK figure EUR 78.84/month (EUR 946.08/year); the exact extra amount the authority adds is not separately published, so ask the embassy. The authority can also ask for the origin of the funds (for example 6 months of bank statements, sponsor declaration and sponsor income proof).',
        'Official 2026 অঙ্ক (OeAD checklist ও Migration.gv.at, 14 December 2026-এ আবার যাচাই): 24 বছরের কম বয়সী student-কে মাসে EUR 722.58 ও 24 বা তার বেশি বয়সীকে মাসে EUR 1,308.39 দেখাতে হয়, বারো মাসের জন্য আগাম প্রমাণসহ — অর্থাৎ নিজের নামে ও Austria থেকে accessible savings book/bank account-এ EUR 8,670.96 (24-এর কম) বা EUR 15,700.68 (24+)। দম্পতির জন্য দুজনের মাসে EUR 2,064.12 (বছরে EUR 24,769.44) ও প্রতি সন্তানে মাসে আরও EUR 201.88 (বছরে EUR 2,422.56)। Accommodation মাসে EUR 386.43-এর বেশি হলে বাড়তি অংশ ওপরে দেখাতে হয়, health insurance-এর টাকাও প্রমাণ করতে হয়। নিজের নামের account-এর বদলে OeAD-র বলা বিকল্প: EU-বসবাসকারী guarantor-এর declaration, traveller’s cheque, বা scholarship confirmation — Bangladeshi বাবা-মা/sponsor-এর declaration একা উৎসের প্রমাণ, নিজের নামের account-এর বিকল্প নয়, যদি না authority ওই বিকল্পগুলোর একটি গ্রহণ করে। ওপরে health-insurance-এর টাকা: ÖGK অঙ্ক মাসে EUR 78.84 (বছরে EUR 946.08) ধরে পরিকল্পনা করুন; authority ঠিক কত বাড়তি যোগ করে তা আলাদা করে প্রকাশিত নয়, embassy-কে জিজ্ঞাসা করুন। Authority funds-এর উৎসও চাইতে পারে (যেমন 6 মাসের bank statement, sponsor declaration ও sponsor-এর আয়ের প্রমাণ)।',
      ),
      b(
        'Warning: this is proof money, not your real budget. OeAD’s own living-cost guideline is about EUR 1,300/month, so an under-24 student who only holds EUR 722.58/month passes the legal test but still faces a real monthly gap. What you do now: plan cash for roughly EUR 1,300/month of living costs (estimate), keep the 12-month proof in your own name. "Accessible from Austria" in plain words: OeAD expressly allows a (foreign) savings book/bank account in your name, so a Bangladeshi account is not excluded by the text — the money must actually be usable/withdrawable for your stay in Austria, not locked or only in a sponsor’s name. Which Bangladeshi banks/statements the embassy accepts and how old statements may be is not published, so ask in writing: "Will you accept [bank] statements in my name from Bangladesh as accessible from Austria, in what currency/language, and how recent must they be?" — do not rely on a sponsor’s account alone, because the checklist requires the applicant’s name.',
        'সতর্কতা: এটা দেখানোর টাকা, আসল বাজেট নয়। OeAD-র নিজের থাকা-খাওয়ার guideline মাসে প্রায় EUR 1,300, তাই 24-এর কম বয়সী শুধু EUR 722.58/মাস রাখলে আইনি শর্ত পার হলেও আসল মাসিক ঘাটতি থাকে। আপনি এখন কী করবেন: থাকা-খাওয়ার জন্য মাসে প্রায় EUR 1,300 নগদ পরিকল্পনা করুন (estimate), 12 মাসের প্রমাণ নিজের নামে রাখুন। "Austria থেকে accessible" সহজ কথায়: OeAD স্পষ্টভাবে নিজের নামে (বিদেশি) savings book/bank account অনুমোদন করে, তাই Bangladeshi account লেখা অনুযায়ী বাদ নয় — টাকা Austria-তে থাকার জন্য সত্যিই ব্যবহার/তোলা যাওয়ার মতো হতে হবে, আটকে থাকা বা শুধু sponsor-এর নামে নয়। কোন Bangladeshi bank/statement embassy গ্রহণ করে ও statement কত পুরনো হতে পারে তা প্রকাশিত নয়, তাই লিখে জিজ্ঞাসা করুন: "Bangladesh থেকে আমার নামে [bank]-এর statement Austria থেকে accessible হিসেবে গ্রহণ করবেন কি, কোন currency/ভাষায়, আর কত সাম্প্রতিক হতে হবে?" — শুধু sponsor-এর account-এর ওপর নির্ভর করবেন না, কারণ checklist-এ আবেদনকারীর নাম চায়।',
      ),
    ],
    [AT_OEAD_RESIDENCE_STUDENT, AT_MIGRATION_TEMPORARY, AT_OEAD_LIVING_COSTS],
    { allDegrees: true },
  );

const insurance = (id: string) =>
  qa(
    id,
    b('Is health insurance compulsory?', 'Health insurance কি বাধ্যতামূলক?'),
    [
      b(
        'Yes, in two stages. To enter Austria you need travel health insurance valid in Austria with cover well over EUR 30,000 including a repatriation/recovery guarantee. After entry and enrolment, degree students meet the "health insurance covering all risks" condition with the Österreichische Gesundheitskasse (ÖGK) student self-insurance (Studierendenselbstversicherung), EUR 78.84/month as of 2026 (EUR 946.08/year); submit continuing-enrolment confirmation to ÖGK by 31 December each year. Bangladesh is not among the social-insurance-agreement countries OeAD lists (Bosnia and Herzegovina, North Macedonia, Montenegro, Serbia, Türkiye), so there is no A4-form shortcut. The travel-policy premium itself is not published in the sources read — get the insurer’s written confirmation that cover exceeds EUR 30,000 and includes repatriation before buying.',
        'হ্যাঁ, দুই পর্যায়ে। Austria-তে প্রবেশে Austria-তে valid travel health insurance লাগে, EUR 30,000-এর বেশি cover ও repatriation/recovery guarantee-সহ। প্রবেশ ও ভর্তির পর degree student-রা Österreichische Gesundheitskasse (ÖGK)-এর student self-insurance (Studierendenselbstversicherung) দিয়ে "সব risk cover করা health insurance" শর্ত পূরণ করেন, 2026-এ মাসে EUR 78.84 (বছরে EUR 946.08); প্রতি বছর 31 December-এর মধ্যে ÖGK-কে continuing-enrolment confirmation জমা দিন। OeAD-র তালিকাভুক্ত social-insurance-agreement দেশে (Bosnia and Herzegovina, North Macedonia, Montenegro, Serbia, Türkiye) Bangladesh নেই, তাই A4-form shortcut নেই। Travel policy-র premium পড়া source-এ প্রকাশিত নয় — কেনার আগে insurer-এর লিখিত নিশ্চিতকরণ নিন যে cover EUR 30,000-এর বেশি ও repatriation আছে।',
      ),
    ],
    [AT_OEAD_RESIDENCE_STUDENT],
    { allDegrees: true },
  );

const work = (id: string) =>
  qa(
    id,
    b('Can you work while studying in Austria, and how many hours?', 'Austria-তে পড়ার পাশাপাশি কাজ করা যায় কি, আর কত ঘণ্টা?'),
    [
      b(
        'Yes, up to 20 hours a week with a work permit (Beschäftigungsbewilligung) that your employer applies for at the Public Employment Service (AMS) before you start; OeAD and Migration.gv.at both state this permit, including small-scale (geringfügige) employment, is granted without a labour-market test. Do not start work before the permit is granted, and do not build your tuition/living budget on student-job income — 20 hours is support money, not a funding plan, and renewal still needs 16 ECTS per academic year.',
        'হ্যাঁ, সপ্তাহে সর্বোচ্চ 20 ঘণ্টা, work permit (Beschäftigungsbewilligung) দিয়ে — আপনি শুরু করার আগে employer Public Employment Service (AMS)-এ আবেদন করে; OeAD ও Migration.gv.at দুটোই বলে small-scale (geringfügige) employment-সহ এই permit labour-market test ছাড়া দেওয়া হয়। Permit পাওয়ার আগে কাজ শুরু করবেন না, আর student-job আয়ের ওপর থাকা-খাওয়ার বাজেট সাজাবেন না — 20 ঘণ্টা সহায়ক টাকা, funding পরিকল্পনা নয়, renewal-এ তবু প্রতি academic year-এ 16 ECTS লাগে।',
      ),
    ],
    [AT_OEAD_RESIDENCE_STUDENT, AT_MIGRATION_TEMPORARY],
    { allDegrees: true },
  );

const after = (id: string) =>
  qa(
    id,
    b('Can you stay in Austria to look for work after graduating?', 'পড়া শেষে কাজ খোঁজার জন্য Austria-তে থাকা যায়?'),
    [
      b(
        'Yes. After successfully completing your degree you may renew the Residence Permit – Student once for 12 months to look for a job or set up a business, if the general requirements (funds, health insurance, accommodation) are still met. Within those 12 months, a job offer matching your qualification at the locally customary gross minimum salary for comparable Austrian graduates lets you apply for a Red-White-Red Card for graduates without a labour-market test and without a points system; the card is tied to the named employer. After at least 21 months of qualifying employment within the preceding 24 months, you can apply for a Red-White-Red Card plus with unlimited labour-market access. The exact funds figure for the job-search renewal is not separately stated in the pages read — in your final semester ask your residence authority in writing: "What monthly funds and documents do I need for the 12-month job-search renewal, and by what date must I file?"',
        'হ্যাঁ। Degree সফলভাবে শেষ করার পর চাকরি খোঁজা বা ব্যবসা শুরুর জন্য Residence Permit – Student একবার 12 মাসের জন্য renew করতে পারেন, যদি সাধারণ শর্ত (funds, health insurance, accommodation) তখনো পূরণ হয়। সেই 12 মাসের মধ্যে যোগ্যতার সঙ্গে মেলা ও তুলনামূলক Austrian graduate-দের স্থানীয় প্রচলিত gross minimum salary-র চাকরির offer পেলে labour-market test ও points system ছাড়া graduate-দের Red-White-Red Card-এর আবেদন করা যায়; card নির্দিষ্ট employer-এর সঙ্গে বাঁধা। আগের 24 মাসের মধ্যে অন্তত 21 মাস যোগ্য employment-এর পর unlimited labour-market access-সহ Red-White-Red Card plus-এর আবেদন করা যায়। Job-search renewal-এর সঠিক funds অঙ্ক পড়া page-এ আলাদা করে বলা নেই — শেষ semester-এ residence authority-কে লিখে জিজ্ঞাসা করুন: "12 মাসের job-search renewal-এ মাসে কত funds ও কী document লাগবে, আর ঠিক কোন তারিখের মধ্যে জমা দিতে হবে?"',
      ),
    ],
    [AT_MIGRATION_GRADUATES, AT_MIGRATION_RWR_PLUS, AT_OEAD_RESIDENCE_STUDENT],
    { status: 'partly-verified' },
  );

const scholarships = (id: string) =>
  qa(
    id,
    b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'),
    [
      b(
        'No full-degree government scholarship naming Bangladesh was found — Austria has no Stipendium-Hungaricum-style offer for a complete Bangladeshi Bachelor’s, Master’s or PhD in the official pages read. What exists is the Ernst Mach family, and it is for short stays by people already studying/researching outside Austria, not for enrolling in a full Austrian degree: (1) Ernst Mach Grant worldwide — 1–9 month research project, young researchers/postgraduates/postdocs from all countries except Austria, age limit 35; for 2027/28 the deadline was 1 December 2026, 23:59 CET, so that round is closed as of 14 December 2026. (2) Ernst Mach Grant for a Fachhochschule (university of applied sciences) — 4–10 month study period for bachelor/master students from non-European universities (bachelor students need at least 4 completed semesters); deadline 1 February 2027, 23:59 CET. OeAD states these grants may not cover all expenses and own funds are required.',
        'Bangladesh-কে নাম দেওয়া full-degree government scholarship পাওয়া যায়নি — পড়া official page-এ সম্পূর্ণ Bangladeshi Bachelor’s, Master’s বা PhD-র জন্য Stipendium-Hungaricum-ধরনের offer Austria-র নেই। যা আছে তা Ernst Mach family, আর তা Austria-র বাইরে ইতিমধ্যে পড়া/research করা ব্যক্তিদের সংক্ষিপ্ত থাকার জন্য, পূর্ণ Austrian degree-তে ভর্তির জন্য নয়: (১) Ernst Mach Grant worldwide — 1–9 মাসের research project, Austria ছাড়া সব দেশের young researcher/postgraduate/postdoc, বয়সসীমা 35; 2027/28-এর deadline ছিল 1 December 2026, 23:59 CET, তাই 14 December 2026-এ সেই round বন্ধ। (২) Fachhochschule (university of applied sciences)-এর জন্য Ernst Mach Grant — non-European university-র bachelor/master student-দের 4–10 মাসের study period (bachelor student-এর অন্তত 4 semester শেষ থাকতে হয়); deadline 1 February 2027, 23:59 CET। OeAD বলে এই grant সব খরচ নাও মেটাতে পারে ও নিজের টাকা লাগে।',
      ),
      b(
        'The monthly stipend amount is not stated on OeAD’s own programme/FAQ pages read today; an older EURAXESS (European Commission) listing named EUR 1,300/month for an earlier call, so treat EUR 1,300 as partly verified, not a promise for 2027/28. What you do now: if you are already enrolled in Bangladesh and want a short FH study period, prepare for 1 February 2027 and e-mail OeAD (mach@oead.at) asking: "What is the exact monthly rate and travel subsidy for the 2027/28 Ernst Mach Fachhochschule grant for a Bangladeshi applicant, and can it be combined with enrolment in a full degree?" Do not pay any agent for a "full scholarship" in Austria without an official OeAD/university award letter.',
        'মাসিক stipend-এর অঙ্ক আজ পড়া OeAD-র নিজের programme/FAQ page-এ বলা নেই; পুরনো EURAXESS (European Commission) listing আগের call-এ মাসে EUR 1,300 বলেছিল, তাই EUR 1,300-কে partly verified ধরুন, 2027/28-এর প্রতিশ্রুতি নয়। আপনি এখন কী করবেন: বাংলাদেশে ইতিমধ্যে ভর্তি থাকলে ও সংক্ষিপ্ত FH study period চাইলে 1 February 2027-এর জন্য তৈরি হোন ও OeAD-কে (mach@oead.at) email করে জিজ্ঞাসা করুন: "Bangladeshi আবেদনকারীর জন্য 2027/28 Ernst Mach Fachhochschule grant-এর সঠিক মাসিক rate ও travel subsidy কত, আর পূর্ণ degree-তে ভর্তির সঙ্গে এটা মেলানো যায় কি?" Official OeAD/university award letter ছাড়া Austria-তে "full scholarship"-এর জন্য কোনো agent-কে টাকা দেবেন না।',
      ),
    ],
    [AT_OEAD_ERNST_MACH, AT_OEAD_ERNST_MACH_FAQ, AT_OEAD_ERNST_MACH_FH_FAQ],
    { status: 'partly-verified', kind: 'guidance' },
  );

const family = (id: string) =>
  qa(
    id,
    b('Can you bring your spouse or children?', 'Spouse বা সন্তান আনা যায় কি?'),
    [
      b(
        'Yes, in principle. Family members of a Residence Permit – Student holder can apply for a "Residence Permit – Family Community": spouses, civil-union partners and unmarried minor children; spouses/partners must be at least 21 at application. They normally apply at the competent Austrian representative authority in their country of residence — for Bangladesh that means the New Delhi route, in person. 2026 funds: EUR 2,064.12/month for the couple plus EUR 201.88/month per child, proven for twelve months, plus any accommodation cost above EUR 386.43/month and health-insurance funds; each application fee is EUR 218. Family members need a work permit to be employed. What you do now: do not promise family arrival in the first semester — first secure admission, your own permit and accommodation, then ask the embassy in writing: "Can family applications be filed together with mine or only after my permit, how long does family processing take, and what legalisation do marriage/birth certificates need?" — filing order and family processing time are not published in the sources read.',
        'হ্যাঁ, মূলত যায়। Residence Permit – Student হোল্ডারের পরিবারের সদস্যরা "Residence Permit – Family Community"-র আবেদন করতে পারেন: spouse, civil-union partner ও অবিবাহিত অপ্রাপ্তবয়স্ক সন্তান; আবেদনের সময় spouse/partner-এর বয়স অন্তত 21 হতে হয়। তাঁরা সাধারণত নিজের বসবাসের দেশে দায়িত্বপ্রাপ্ত Austrian representative authority-তে আবেদন করেন — Bangladesh-এর জন্য অর্থাৎ New Delhi route, সশরীরে। 2026 funds: দম্পতির মাসে EUR 2,064.12 ও প্রতি সন্তানে মাসে EUR 201.88, বারো মাসের প্রমাণসহ, সঙ্গে মাসে EUR 386.43-এর বেশি accommodation খরচ ও health-insurance-এর টাকা; প্রতিটি আবেদন fee EUR 218। পরিবারের সদস্যদের চাকরির জন্য work permit লাগে। আপনি এখন কী করবেন: প্রথম semester-এই পরিবার আনার প্রতিশ্রুতি দেবেন না — আগে ভর্তি, নিজের permit ও accommodation নিশ্চিত করুন, তারপর embassy-কে লিখে জিজ্ঞাসা করুন: "পরিবারের আবেদন কি আমার সঙ্গে একসঙ্গে জমা দেওয়া যাবে নাকি শুধু আমার permit-এর পর, পরিবারের processing-এ কত সময় লাগে, আর marriage/birth certificate-এ কী legalisation লাগবে?" — জমার ক্রম ও পরিবারের processing সময় পড়া source-এ প্রকাশিত নয়।',
      ),
    ],
    [AT_OEAD_RESIDENCE_STUDENT],
    { allDegrees: true },
  );


// ------------------------------------------------------------------ documents

const AUTHORITY = b('Austrian Embassy New Delhi (responsible for Bangladesh; file in person). Dhaka Honorary Consulate cannot take residence-permit applications.', 'Austrian Embassy New Delhi (Bangladesh-এর দায়িত্বে; সশরীরে জমা)। ঢাকার Honorary Consulate residence-permit আবেদন নিতে পারে না।');

export const AT_DOCUMENTS: GuideDocument[] = [
  {
    id: 'passport',
    name: b('Valid travel document (passport)', 'Valid travel document (passport, মেয়াদসম্পন্ন)'),
    why: b('OeAD’s own checklist lists a valid travel document among the required documents for the Residence Permit – Student application and throughout your stay.', 'OeAD-এর নিজের checklist Residence Permit – Student application আর থাকার পুরো সময়ের জন্য প্রয়োজনীয় document-এর মধ্যে একটি valid travel document তালিকাভুক্ত করে।'),
    who: AUTHORITY,
    when: b('From the application through your residence in Austria.', 'Application থেকে Austria-তে থাকার পুরো সময়।'),
    where: b('Submitted in person at the Austrian representative authority before entry.', 'প্রবেশের আগে, Austrian representative authority-এ ব্যক্তিগতভাবে জমা দিতে হয়।'),
    prepare: b('Keep it valid well beyond your intended stay, since the residence permit’s validity cannot exceed your passport’s.', 'প্রত্যাশিত থাকার সময়ের চেয়ে বেশ বেশি valid রাখুন, কারণ residence permit-এর মেয়াদ আপনার passport-এর মেয়াদকে ছাড়াতে পারে না।'),
    groups: ['general', 'visa'],
    sources: [AT_OEAD_RESIDENCE_STUDENT],
  },
  {
    id: 'admission',
    name: b('Confirmation of enrolment or admission', 'ভর্তি বা enrolment-এর confirmation'),
    why: b('Proof of the purpose of residence: your admission letter or confirmation of enrolment from the Austrian university or university of applied sciences you are joining.', 'থাকার উদ্দেশ্যের প্রমাণ: যে Austrian university বা university of applied sciences-এ যোগ দিচ্ছেন তার থেকে আপনার admission letter বা enrolment confirmation।'),
    who: b('The Austrian institution you applied to.', 'যে Austrian institution-এ আবেদন করছেন।'),
    when: b('After admission, before the residence-permit application.', 'ভর্তির পর, residence-permit application-এর আগে।'),
    where: b('Submitted with your application at the Austrian representative authority.', 'Austrian representative authority-এ আপনার application-এর সঙ্গে জমা দিতে হয়।'),
    prepare: b('Each institution sets its own admission process and timeline, so confirm with your chosen institution how and when it issues this document.', 'প্রতিটি institution নিজস্ব ভর্তি process আর timeline ঠিক করে, তাই এই document কীভাবে আর কখন ইস্যু করে তা আপনার বাছা institution-এর সাথে নিশ্চিত করুন।'),
    groups: ['general', 'program', 'visa'],
    sources: [AT_OEAD_RESIDENCE_STUDENT],
  },
  {
    id: 'travel-insurance',
    name: b('Travel health insurance (for entry)', 'Travel health insurance (প্রবেশের জন্য)'),
    why: b('OeAD’s own page requires a travel health insurance, valid in Austria, with cover well over EUR 30,000 including a guarantee to cover possible repatriation, to enter Austria — this is only a bridge until a "health insurance covering all risks" can be taken out after entry.', 'OeAD-এর নিজের page Austria-তে প্রবেশের জন্য একটি travel health insurance চায়, Austria-তে valid, EUR 30,000-র বেশি কভার সহ, সম্ভাব্য repatriation কভার করার guarantee সহ — এটা প্রবেশের পর একটি "health insurance covering all risks" নেওয়ার আগ পর্যন্ত কেবল একটি সেতু।'),
    who: b('A travel/health insurer whose policy meets the stated conditions.', 'একটি travel/health insurer যার policy বলা শর্ত পূরণ করে।'),
    when: b('Valid from before entry until you arrange the ÖGK student self-insurance.', 'প্রবেশের আগে থেকে ÖGK student self-insurance ব্যবস্থা না করা পর্যন্ত valid।'),
    where: b('Shown with the application; arranged before travelling to Austria.', 'Application-এর সঙ্গে দেখাতে হয়; Austria-তে যাওয়ার আগে ব্যবস্থা করতে হয়।'),
    prepare: b('Bangladesh is not among the countries with a social-insurance agreement that OeAD lists, so this travel policy is not optional for Bangladeshi applicants.', 'OeAD-এর তালিকাভুক্ত social-insurance agreement থাকা দেশের মধ্যে Bangladesh নেই, তাই Bangladeshi আবেদনকারীদের জন্য এই travel policy ঐচ্ছিক না।'),
    groups: ['visa', 'bangladesh'],
    sources: [AT_OEAD_RESIDENCE_STUDENT],
  },
  {
    id: 'funds',
    name: b('Proof of sufficient means of subsistence (12 months, own name)', 'যথেষ্ট subsistence-র প্রমাণ (12 মাস, নিজের নামে)'),
    why: b('2026: EUR 722.58/month under 24 or EUR 1,308.39/month aged 24+, proven for twelve months in an account in your name accessible from Austria; rent above EUR 386.43/month and health insurance separately; origin of funds on request.', '2026: 24-এর কমে মাসে EUR 722.58 বা 24+-এ মাসে EUR 1,308.39, নিজের নামে Austria থেকে accessible account-এ বারো মাসের প্রমাণ; মাসে EUR 386.43-এর বেশি ভাড়া ও health insurance ওপরে; চাইলে funds-এর উৎস।'),
    who: AUTHORITY,
    when: b('With the application, and again at renewal.', 'Application-এর সঙ্গে, renewal-এ আবার।'),
    where: b('In person at the Austrian Embassy New Delhi.', 'Austrian Embassy New Delhi-তে সশরীরে।'),
    prepare: b('Keep statements ready (6 months) and ask the embassy whether your Bangladeshi account counts as accessible from Austria.', 'Statement তৈরি রাখুন (6 মাস) ও embassy-কে জিজ্ঞাসা করুন আপনার Bangladeshi account Austria থেকে accessible হিসেবে চলবে কি।'),
    groups: ['visa', 'bangladesh'],
    sources: [AT_OEAD_RESIDENCE_STUDENT, AT_MIGRATION_TEMPORARY],
  },
  {
    id: 'police-accommodation',
    name: b('Police clearance, accommodation proof and legalisation', 'Police clearance, accommodation প্রমাণ ও legalisation'),
    why: b('First application: police clearance not older than 3 months (legalised, then translated), accommodation in Austria for at least 3 months, declaration of regular expenses, passport copy (all pages). Foreign documents must be legalised and, if asked, translated into German by a sworn court-certified translator.', 'প্রথম আবেদনে: 3 মাসের বেশি পুরনো নয় police clearance (legalised, তারপর translated), Austria-তে অন্তত 3 মাসের accommodation, নিয়মিত খরচের declaration, passport copy (সব page)। বিদেশি document legalised হতে হয় ও চাইলে sworn court-certified translator দিয়ে German অনুবাদ।'),
    who: AUTHORITY,
    when: b('Before the New Delhi appointment; legalisation can take months, start early.', 'New Delhi appointment-এর আগে; legalisation-এ মাস লাগতে পারে, আগে শুরু করুন।'),
    where: b('Submitted in person in New Delhi; exact legalisation chain confirmed in writing first.', 'New Delhi-তে সশরীরে জমা; সঠিক legalisation chain আগে লিখিতভাবে নিশ্চিত করুন।'),
    prepare: b('Ask embassy and university exactly which documents need full diplomatic certification versus apostille/other legalisation before paying.', 'টাকা দেওয়ার আগে embassy ও university-কে হুবহু জিজ্ঞাসা করুন কোন document-এ full diplomatic certification বনাম apostille/অন্য legalisation লাগবে।'),
    groups: ['visa', 'bangladesh'],
    status: 'partly-verified',
    sources: [AT_OEAD_RESIDENCE_STUDENT, AT_UNIVIE_COMPETENCE],
  },
  {
    id: 'student-insurance',
    name: b('Health insurance covering all risks (after entry)', 'সব risk কভার করা health insurance (প্রবেশের পর)'),
    why: b('A continuing condition of the residence permit; most degree-programme students meet it with the ÖGK’s student self-insurance ("Studierendenselbstversicherung"), EUR 78.84/month as of 2026 per OeAD’s own page.', 'Residence permit-এর একটি চলমান শর্ত; অধিকাংশ degree-programme student এটা ÖGK-এর student self-insurance ("Studierendenselbstversicherung") দিয়ে পূরণ করে, OeAD-এর নিজের page অনুযায়ী 2026 সালে মাসে EUR 78.84।'),
    who: b('Österreichische Gesundheitskasse (ÖGK), or an equivalent policy meeting the same conditions.', 'Österreichische Gesundheitskasse (ÖGK), বা একই শর্ত পূরণ করা সমতুল্য policy।'),
    when: b('After entry and enrolment, maintained throughout your stay.', 'প্রবেশ আর ভর্তির পর, থাকার পুরো সময় বজায় রাখা।'),
    where: b('Arranged in Austria after arrival; confirmation shown to the residence authority.', 'Austria-তে পৌঁছানোর পর ব্যবস্থা করতে হয়; residence authority-কে confirmation দেখাতে হয়।'),
    prepare: b('You must submit a valid confirmation of continuing university enrolment to the ÖGK by 31 December each year to keep this insurance valid.', 'এই insurance valid রাখার জন্য প্রতি বছর 31 December-এর মধ্যে ÖGK-কে একটি valid continuing university enrolment confirmation জমা দিতে হয়।'),
    groups: ['visa', 'arrival'],
    sources: [AT_OEAD_RESIDENCE_STUDENT],
  },
  {
    id: 'photo',
    name: b('Photograph', 'ছবি'),
    why: b('OeAD’s own checklist requires a recent photograph (passport-style) as part of the residence-permit application.', 'OeAD-এর নিজের checklist residence-permit application-এর অংশ হিসেবে একটি সাম্প্রতিক ছবি (passport-style) চায়।'),
    who: AUTHORITY,
    when: b('With the application.', 'Application-এর সঙ্গে।'),
    where: b('At the Austrian representative authority.', 'Austrian representative authority-এ।'),
    prepare: b('Bring a recent, compliant photo; applications are processed only once complete and the fee is paid.', 'একটি সাম্প্রতিক, উপযুক্ত ছবি সাথে নিয়ে যান; application সম্পূর্ণ হলে আর fee পরিশোধ হলেই তা প্রক্রিয়া করা হয়।'),
    groups: ['general', 'visa'],
    sources: [AT_OEAD_RESIDENCE_STUDENT],
  },
];

// ------------------------------------------------------------------ costs (source's own currency, never converted)

const RESIDENCE_PERMIT_FEE: GuideCost = { id: 'residence-permit-fee', label: b('Residence-permit application fee + Visa D', 'Residence-permit application fee + Visa D'), value: b('EUR 218 residence-permit fee (non-refundable) + EUR 195 Visa D (age 6+) = EUR 413 known total, before Indian visa, New Delhi travel, legalisation/translation and any VFS charge.', 'EUR 218 residence-permit fee (non-refundable) + EUR 195 Visa D (6 বছর+) = জানা মোট EUR 413, Indian visa, New Delhi যাওয়া, legalisation/translation ও কোনো VFS charge ছাড়া।'), amount: { value: 413, currency: 'EUR', period: 'one-time' }, source: AT_BMEIA_VISA_FEES };
const TUITION_COST: GuideCost = { id: 'public-university-tuition', label: b('Public-university tuition — Bangladeshi degree students', 'Public-university tuition — Bangladeshi degree student'), value: b('Bangladesh is named on the official exemption list (TU Wien, Innsbruck, Vienna): Bangladeshi degree students at public universities pay no tuition for the full duration of studies, only the ÖH fee EUR 26.20/semester in 2026/27 (EUR 52.40/year). Without the exemption the third-country rate is EUR 726.72 + EUR 26.20 = EUR 752.92/semester. Fachhochschule/private fees can differ — check the institution.', 'Bangladesh official exemption তালিকায় নাম আছে (TU Wien, Innsbruck, Vienna): public university-তে Bangladeshi degree student পুরো পড়ার সময় tuition দেন না, শুধু 2026/27-এ ÖH fee সেমিস্টারে EUR 26.20 (বছরে EUR 52.40)। Exemption না থাকলে third-country rate EUR 726.72 + EUR 26.20 = সেমিস্টারে EUR 752.92। Fachhochschule/private fee আলাদা হতে পারে — institution দেখুন।'), amount: { value: 26.2, currency: 'EUR', period: 'semester' }, source: AT_TUWIEN_TUITION };
const FUNDS_COST: GuideCost = { id: 'funds-amount', label: b('Minimum funds to show (proof, not a fee)', 'দেখানোর ন্যূনতম টাকা (প্রমাণ, fee নয়)'), value: b('2026: EUR 722.58/month under 24 (EUR 8,670.96 for 12 months) or EUR 1,308.39/month aged 24+ (EUR 15,700.68), in your own name, accessible from Austria; rent above EUR 386.43/month extra.', '2026: 24-এর কমে মাসে EUR 722.58 (12 মাসে EUR 8,670.96) বা 24+-এ মাসে EUR 1,308.39 (EUR 15,700.68), নিজের নামে, Austria থেকে accessible; মাসে EUR 386.43-এর বেশি ভাড়া বাড়তি।'), amount: { value: 8670.96, currency: 'EUR', period: 'one-time' }, source: AT_OEAD_RESIDENCE_STUDENT };
const LIVING_COST: GuideCost = { id: 'living-costs', label: b('Living costs (estimate, OeAD guideline)', 'থাকা-খাওয়ার খরচ (estimate, OeAD guideline)'), value: b('About EUR 1,300/month (accommodation EUR 450–700 + food about EUR 300 + studies/personal about EUR 500) = about EUR 15,600/year. Guideline estimate, not a bill; Vienna can cost more.', 'মাসে প্রায় EUR 1,300 (accommodation EUR 450–700 + খাবার প্রায় EUR 300 + পড়া/ব্যক্তিগত প্রায় EUR 500) = বছরে প্রায় EUR 15,600। Guideline estimate, bill নয়; Vienna-তে বেশি হতে পারে।'), amount: { value: 1300, currency: 'EUR', period: 'month' }, source: AT_OEAD_LIVING_COSTS };
const FIRST_YEAR: GuideCost = { id: 'first-year-total', label: b('First-year total, public-university example (estimate)', 'প্রথম বছর মোট, public-university উদাহরণ (estimate)'), value: b('Living estimate EUR 15,600 + ÖH EUR 52.40 + permit/Visa D EUR 413 + ÖGK insurance EUR 946.08 = about EUR 17,011, with Bangladeshi tuition waived. Excluded/unknown: Indian visa and New Delhi travel, flight, legalisation/translation, travel-insurance premium, housing deposit, and University of Vienna competence check about EUR 150 where it applies. The EUR 8,670.96/EUR 15,700.68 proof is not an extra cost added to it.', 'থাকা-খাওয়া estimate EUR 15,600 + ÖH EUR 52.40 + permit/Visa D EUR 413 + ÖGK insurance EUR 946.08 = প্রায় EUR 17,011, Bangladeshi tuition মাফ ধরে। বাদ/অজানা: Indian visa ও New Delhi যাওয়া, বিমান, legalisation/translation, travel-insurance premium, বাসার deposit, ও প্রযোজ্য হলে University of Vienna competence check প্রায় EUR 150। EUR 8,670.96/EUR 15,700.68 প্রমাণ ওপরে বাড়তি খরচ নয়।'), status: 'partly-verified', source: AT_OEAD_LIVING_COSTS };
const UNVERIFIED: GuideCost[] = [FIRST_YEAR];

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
        [b('The examples below — the University of Vienna, TU Wien, the University of Innsbruck, TU Graz and JKU Linz — are listed alphabetically by their English names, not ordered by quality. Tuition for non-EU degree students is set the same way by national law at every Austrian public university (tuition waived for Bangladeshi degree students, ÖH EUR 26.20/semester in 2026/27), but each institution sets its own admission requirements, application windows, language requirements and (for some programmes) entrance procedures, so always check the exact programme on the institution’s own admissions page.', 'নিচের উদাহরণ — University of Vienna, TU Wien, University of Innsbruck, TU Graz, আর JKU Linz — তাদের ইংরেজি নাম অনুযায়ী বর্ণানুক্রমে, মান অনুযায়ী নয়। Non-EU degree student-দের জন্য tuition জাতীয় আইন দিয়ে প্রতিটি Austrian public university-তে একইভাবে ঠিক হয় (Bangladeshi degree student-দের tuition মাফ, 2026/27-এ ÖH সেমিস্টারে EUR 26.20), কিন্তু প্রতিটি institution নিজস্ব ভর্তির শর্ত, application window, ভাষার শর্ত, আর (কিছু programme-এ) entrance procedure ঠিক করে, তাই সবসময় প্রতিষ্ঠানের নিজের admissions page-এ সঠিক programme দেখুন।')], [AT_BMFWF_TUITION]),
      { embed: 'universities' as const },
    ],
  },
  { id: 'work', title: b('Working while studying', 'পড়ার সময় কাজ'), items: [work('work'), insurance('insurance')] },
  { id: 'visa', title: b('Student visa and residence permit', 'Student visa আর residence permit'), items: [visaRequired('visa-required'), visaProcess('visa-process'), funds('funds'), family('family')] },
];

// ------------------------------------------------------------------ Bachelor's

const BACHELORS: DegreeGuide = {
  level: 'bachelors',
  card: b('HSC alone is not enough at Vienna/Graz · most Bachelor’s in German (A2 to apply, C1 to enrol at TU Wien) · Bangladeshi tuition waived at public universities, ÖH EUR 26.20/semester · permit filed in person in New Delhi', 'Vienna/Graz-এ শুধু HSC যথেষ্ট নয় · অধিকাংশ Bachelor’s German-এ (TU Wien-এ আবেদনে A2, ভর্তিতে C1) · public university-তে Bangladeshi tuition মাফ, ÖH সেমিস্টারে EUR 26.20 · permit New Delhi-তে সশরীরে জমা'),
  intro: b(
    'The hard truth first: a Bangladeshi HSC alone does not open a Bachelor’s at the University of Vienna or TU Graz — both state the HSC is not sufficient proof of general university entrance qualification. Vienna can process you with HSC plus at least two years at a recognised Bangladeshi university with CGPA 3.75/4.0 or 80%, or a completed four-year bachelor’s, plus a mandatory VFS competence check (about EUR 150, at least 50%). Most Bachelor’s programmes are taught in German; TU Wien’s are all German-taught (German A2 to apply, C1 before final admission). The good news: Bangladeshi degree students at public universities are on the official tuition-exemption list and pay only the ÖH fee EUR 26.20/semester (2026/27). After admission, the Residence Permit – Student is filed in person in New Delhi, with 2026 funds of EUR 722.58/month under 24 or EUR 1,308.39/month aged 24+, proven for 12 months.',
    'কঠিন সত্যটা আগে: শুধু Bangladeshi HSC দিয়ে University of Vienna বা TU Graz-এ Bachelor’s খোলে না — দুটোই বলে HSC general university entrance qualification-এর যথেষ্ট প্রমাণ নয়। Vienna HSC-র সঙ্গে স্বীকৃত Bangladeshi university-তে অন্তত দুই বছর ও CGPA 3.75/4.0 বা 80%, অথবা সম্পূর্ণ চার বছরের bachelor’s থাকলে আবেদন process করতে পারে, সঙ্গে বাধ্যতামূলক VFS competence check (প্রায় EUR 150, অন্তত 50%)। অধিকাংশ Bachelor’s programme German-এ পড়ানো হয়; TU Wien-এর সবগুলো German-taught (আবেদনে German A2, পূর্ণ ভর্তির আগে C1)। ভালো খবর: public university-তে Bangladeshi degree student official tuition-exemption তালিকায় আছেন ও শুধু ÖH fee সেমিস্টারে EUR 26.20 (2026/27) দেন। ভর্তির পর Residence Permit – Student New Delhi-তে সশরীরে জমা, 2026 funds 24-এর কমে মাসে EUR 722.58 বা 24+-এ মাসে EUR 1,308.39, 12 মাসের প্রমাণসহ।',
  ),
  costs: { official: [RESIDENCE_PERMIT_FEE, TUITION_COST, FUNDS_COST, LIVING_COST], estimates: [...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Most asked: requirements and HSC', 'সবচেয়ে বেশি জিজ্ঞাসা: শর্ত আর HSC'),
      items: [
        qa(
          'requirements',
          b("What do you need to study a Bachelor's in Austria from Bangladesh?", "Bangladesh থেকে Austria-তে Bachelor's পড়তে কী কী লাগে?"),
          [
            b('A recognised university entrance qualification (not HSC alone at Vienna/Graz — see below), the language of instruction (usually German at Bachelor’s level), an application inside the institution’s third-country window, legalised documents, and then the Residence Permit – Student filed in person in New Delhi. What you do now: pick 2–3 programmes, read each programme page, and e-mail each admission office before paying anything: "I have a Bangladeshi HSC [year, GPA] and [any university study]. Does this qualify me for direct Bachelor’s admission to [programme], or do I need supplementary examinations/a preparatory programme, and what German/English certificate and legalisation do you require?" Keep the written reply.', 'স্বীকৃত university entrance qualification (Vienna/Graz-এ শুধু HSC নয় — নিচে দেখুন), পড়ানোর ভাষা (Bachelor’s level-এ সাধারণত German), institution-এর third-country window-এর মধ্যে আবেদন, legalised document, তারপর New Delhi-তে সশরীরে Residence Permit – Student জমা। আপনি এখন কী করবেন: 2–3টি programme বাছুন, প্রতিটি programme page পড়ুন, আর টাকা দেওয়ার আগে প্রতিটি admission office-কে email করুন: "আমার Bangladeshi HSC [বছর, GPA] ও [university পড়া থাকলে] আছে। এতে কি [programme]-এ সরাসরি Bachelor’s ভর্তি পাব, নাকি supplementary examination/preparatory programme লাগবে, আর কী German/English certificate ও legalisation চান?" লিখিত উত্তর রেখে দিন।'),
            CHECK_UNI,
          ],
          [AT_UNIVIE_COMPETENCE, AT_TUGRAZ_INTL_BACHELOR, AT_OEAD_RESIDENCE_STUDENT],
        ),
        qa(
          'hsc',
          b('Can you go straight into a Bachelor’s after HSC?', 'HSC শেষ করে কি সরাসরি Bachelor’s-এ যাওয়া যায়?'),
          [
            b('At the University of Vienna and TU Graz: no, not with HSC alone. Vienna states the Bangladeshi HSC "is not adequate as proof of the general university entrance qualification" and the application will be rejected regardless of the competence-check result; TU Graz states the same in shorter form. Vienna routes that can be processed: HSC + at least two academic years at a recognised Bangladeshi university with at least 80% or CGPA 3.75/4.0, or a completed bachelor’s of at least four years. A mandatory in-person VFS Education Services competence check (about EUR 150, at least 50% score; German programmes also onSET) applies to Bangladesh-educated Vienna applicants and does not replace admission review, language proof, entrance exams or supplementary examinations. Other Austrian institutions were not all checked for a Bangladesh rule today, so do not assume a different university accepts HSC alone — get that in writing from the exact programme before spending on legalisation or German courses aimed at that programme.', 'University of Vienna ও TU Graz-এ: না, শুধু HSC দিয়ে নয়। Vienna বলে Bangladeshi HSC "general university entrance qualification-এর যথেষ্ট প্রমাণ নয়" ও competence-check ফল যাই হোক আবেদন প্রত্যাখ্যান হবে; TU Graz একই কথা সংক্ষেপে বলে। Vienna-তে process হতে পারে: HSC + স্বীকৃত Bangladeshi university-তে অন্তত দুই academic year ও অন্তত 80% বা CGPA 3.75/4.0, অথবা অন্তত চার বছরের সম্পূর্ণ bachelor’s। Bangladesh-এ শিক্ষা পাওয়া Vienna আবেদনকারীর জন্য বাধ্যতামূলক সশরীরে VFS Education Services competence check (প্রায় EUR 150, অন্তত 50% score; German programme-এ onSET-ও) — এটা admission review, ভাষার প্রমাণ, entrance exam বা supplementary examination-এর বিকল্প নয়। আজ সব Austrian institution-এর Bangladesh নিয়ম যাচাই হয়নি, তাই অন্য university শুধু HSC নেবে ধরে নেবেন না — legalisation বা সেই programme লক্ষ্য করে German course-এ খরচের আগে নির্দিষ্ট programme থেকে লিখিতভাবে নিন।'),
          ],
          [AT_UNIVIE_COMPETENCE, AT_TUGRAZ_INTL_BACHELOR],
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
          [b('Third-country windows are earlier than the general admission period — use these examples (re-checked 14 December 2026): TU Wien non-EU/EEA complete application 16 January–15 July 2027 for winter semester 2027/28 (and 16 July 2026–15 January 2027 for summer 2027); TU Graz international Bachelor’s document submission for winter semester 2027/28: 1 May–15 August 2027; for summer semester 2027: 1 December 2026–15 January 2027 (open now, closing soon). JKU non-EU/EEA Bachelor’s applicants must apply six months before the start: winter 2027/28 = 6 February–31 March 2027; summer 2027 = 6 September–31 October 2026 (already passed). Winter classes start around October and summer around March, so a July/August submission plus 90+90 permit days will not fit an October start — apply at the window opening. Processing can take weeks to months. Safe plan (estimate): have legalised documents and language proof ready at least 9–12 months before your target semester, because admission plus the New Delhi permit (90 + possible 90 days) must both fit.', 'Third-country window সাধারণ admission period-এর চেয়ে আগে — এই উদাহরণ ব্যবহার করুন (14 December 2026-এ আবার যাচাই): TU Wien non-EU/EEA পূর্ণ আবেদন winter semester 2027/28-এর জন্য 16 January–15 July 2027 (summer 2027-এর জন্য 16 July 2026–15 January 2027); TU Graz international Bachelor’s document জমা winter semester 2027/28-এর জন্য 1 May–15 August 2027; summer semester 2027-এর জন্য 1 December 2026–15 January 2027 (এখন খোলা, শীঘ্রই বন্ধ)। JKU non-EU/EEA Bachelor’s আবেদনকারীকে শুরুর ছয় মাস আগে আবেদন করতে হয়: winter 2027/28 = 6 February–31 March 2027; summer 2027 = 6 September–31 October 2026 (পার হয়ে গেছে)। Winter ক্লাস প্রায় October-এ ও summer প্রায় March-এ শুরু, তাই July/August জমা + permit-এর 90+90 দিন October শুরুর আগে ধরবে না — window খুললেই আবেদন করুন। Processing-এ সপ্তাহ থেকে মাস লাগতে পারে। নিরাপদ পরিকল্পনা (estimate): লক্ষ্য semester-এর অন্তত 9–12 মাস আগে legalised document ও ভাষার প্রমাণ তৈরি রাখুন, কারণ ভর্তি ও New Delhi permit (90 + সম্ভাব্য 90 দিন) দুটোই ধরাতে হবে।')],
          [AT_TUWIEN, AT_TUGRAZ_INTL_BACHELOR, AT_JKU_BACHELOR_DEADLINES],
        ),
      ],
    },
    {
      id: 'language',
      title: b('Language requirements', 'ভাষার শর্ত'),
      items: [
        qa(
          'english',
          b('How much German or English do you need for a Bachelor’s?', 'Bachelor’s-এ কত German বা English লাগে?'),
          [b('Plan on German. TU Wien states all its Bachelor’s programmes are taught in German: German C1 is required for admission, but A2 is enough to apply, with a supplementary German examination in the preparatory programme (maximum 4 semesters); B2 is recommended for entrance exams. English-taught Bachelor’s programmes exist at some institutions; no national IELTS minimum, but an official example: JKU Linz English programmes at B2 require IELTS Academic 6.5 with at least 6.5 in each skill (C1 programmes: 7.0 in each skill), certificate at most 2 years old — your programme decides B2 or C1, so check its page. What you do now: if you have no German, start A1–A2 before applying and ask the programme in writing which certificate (and validity) it accepts; an IELTS score does not replace German for a German-taught Bachelor’s.', 'German ধরে পরিকল্পনা করুন। TU Wien বলে তার সব Bachelor’s programme German-এ পড়ানো হয়: ভর্তিতে German C1 লাগে, কিন্তু আবেদনে A2 যথেষ্ট, preparatory programme-এ supplementary German examination-সহ (সর্বোচ্চ 4 semester); entrance exam-এর জন্য B2 সুপারিশ করা। কিছু institution-এ English-taught Bachelor’s আছে; জাতীয় IELTS ন্যূনতম নেই, কিন্তু official উদাহরণ: JKU Linz-এ B2 English programme-এ IELTS Academic 6.5 ও প্রতি skill-এও অন্তত 6.5 (C1 programme-এ প্রতি skill-এ 7.0), certificate সর্বোচ্চ 2 বছর পুরনো — আপনার programme ঠিক করে B2 না C1, তাই তার page দেখুন। আপনি এখন কী করবেন: German না থাকলে আবেদনের আগে A1–A2 শুরু করুন ও programme-কে লিখে জিজ্ঞাসা করুন কোন certificate (ও মেয়াদ) গ্রহণ করে; German-taught Bachelor’s-এ IELTS German-এর বিকল্প নয়।')],
          [AT_TUWIEN, AT_TUWIEN_MASTERS, AT_JKU_ENGLISH],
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
          b("How much is a Bachelor's in Austria?", "Austria-তে Bachelor's-এ খরচ কত?"),
          [
            b('At a public university, Bangladeshi degree students pay no tuition: Bangladesh is named on the official exemption list at TU Wien, the University of Innsbruck and the University of Vienna (full duration of studies; Innsbruck says exemption is automatic in the system). You still pay the ÖH fee EUR 26.20/semester in 2026/27. Without exemption, third-country degree students with a student residence permit pay EUR 726.72/semester. One-sentence scope: the waiver is national law (Universities Act §§91–92 + Tuition Fee Regulation, per BMFWF) for degree students at all Austrian public universities and university colleges of teacher education — TU Wien/Innsbruck/Vienna are just the pages where Bangladesh’s name was read; it does not bind Fachhochschulen or private universities. Fachhochschule/private fees are therefore not covered by this waiver — confirm in writing. Bangladesh’s LDC graduation was extended by the UN General Assembly on 29 October 2026 to 24 November 2029, but what counts is Austria’s ordinance list each semester, so re-check before each academic year.', 'Public university-তে Bangladeshi degree student tuition দেন না: TU Wien, University of Innsbruck ও University of Vienna-র official exemption তালিকায় Bangladesh-এর নাম আছে (পুরো পড়ার সময়; Innsbruck বলে system-এ exemption স্বয়ংক্রিয়)। তবু 2026/27-এ ÖH fee সেমিস্টারে EUR 26.20 দিতে হয়। Exemption না থাকলে student residence permit-সহ third-country degree student সেমিস্টারে EUR 726.72 দেন। এক বাক্যে পরিধি: waiver জাতীয় আইন (Universities Act §§91–92 + Tuition Fee Regulation, BMFWF অনুযায়ী) সব Austrian public university ও university college of teacher education-এর degree student-দের জন্য — TU Wien/Innsbruck/Vienna শুধু সেই page যেখানে Bangladesh-এর নাম পড়া হয়েছে; এটা Fachhochschule বা private university-কে বাঁধে না। তাই Fachhochschule/private fee এই waiver-এর আওতায় নয় — লিখিতভাবে নিশ্চিত করুন। UN General Assembly 29 October 2026-এ Bangladesh-এর LDC graduation 24 November 2029 পর্যন্ত বাড়িয়েছে, কিন্তু আসল হলো প্রতি semester-এ Austria-র ordinance তালিকা, তাই প্রতি academic year-এর আগে আবার দেখুন।'),
            CHECK_UNI,
          ],
          [AT_TUWIEN_TUITION, AT_UIBK_TUITION, AT_BMFWF_TUITION, AT_UN_BD_LDC],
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
  card: b('Relevant Bachelor’s (180 ECTS at TU Wien) · English Master’s IELTS 6.5 example · Vienna CGPA 3.75 + competence check for Bangladesh · tuition waived for Bangladeshis at public universities', 'সম্পর্কিত Bachelor’s (TU Wien-এ 180 ECTS) · English Master’s-এ IELTS 6.5 উদাহরণ · Bangladesh-এর জন্য Vienna-তে CGPA 3.75 + competence check · public university-তে Bangladeshi tuition মাফ'),
  intro: b(
    'Master’s is the realistic direct route for many Bangladeshi graduates. TU Wien requires a Bachelor’s of at least 180 ECTS and, for English-taught Master’s, English B2 (IELTS Academic 6.5). The University of Vienna is stricter for Bangladesh: a four-year bachelor’s from an ENIC NARIC Section 1 university with CGPA 3.75/4.0 or 80%, plus the mandatory VFS competence check (about EUR 150); TU Graz also requires a VFS competence check for Bangladeshi bachelor’s graduates. Bangladeshi degree students at public universities pay no tuition, only ÖH EUR 26.20/semester (2026/27). After admission, file the Residence Permit – Student in person in New Delhi; 2026 funds EUR 1,308.39/month if you are 24 or older (EUR 722.58 under 24), proven for 12 months.',
    'অনেক Bangladeshi graduate-এর জন্য Master’s-ই বাস্তব সরাসরি route। TU Wien-এ অন্তত 180 ECTS-এর Bachelor’s ও English-taught Master’s-এ English B2 (IELTS Academic 6.5) লাগে। University of Vienna Bangladesh-এর জন্য কঠোর: ENIC NARIC Section 1 university থেকে চার বছরের bachelor’s ও CGPA 3.75/4.0 বা 80%, সঙ্গে বাধ্যতামূলক VFS competence check (প্রায় EUR 150); TU Graz-ও Bangladeshi bachelor’s graduate-দের VFS competence check চায়। Public university-তে Bangladeshi degree student tuition দেন না, শুধু ÖH সেমিস্টারে EUR 26.20 (2026/27)। ভর্তির পর Residence Permit – Student New Delhi-তে সশরীরে জমা দিন; 2026 funds 24 বা বেশি বয়সে মাসে EUR 1,308.39 (24-এর কমে EUR 722.58), 12 মাসের প্রমাণসহ।',
  ),
  costs: { official: [RESIDENCE_PERMIT_FEE, TUITION_COST, FUNDS_COST, LIVING_COST], estimates: [...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'bachelor',
          b("What do you need for a Master's in Austria?", "Austria-তে Master's-এ কী লাগে?"),
          [b('A relevant Bachelor’s degree — TU Wien: at least 180 ECTS; University of Vienna (Bangladesh): four-year bachelor’s, ENIC NARIC Section 1 university, CGPA at least 3.75/4.0 or 80%, plus VFS competence check about EUR 150 with at least 50%; below that CGPA or from Sections 2–4, Vienna says the application will be rejected. TU Graz: Bangladeshi bachelor’s graduates must also complete a VFS competence check, with additional country-specific requirements. What you do now: before paying for legalisation, e-mail the programme with your university name, duration and CGPA and ask: "Does my Bangladeshi bachelor’s meet your Master’s admission requirements for [programme], is a competence check required, and which documents/legalisation do you need?"', 'সম্পর্কিত Bachelor’s degree — TU Wien: অন্তত 180 ECTS; University of Vienna (Bangladesh): চার বছরের bachelor’s, ENIC NARIC Section 1 university, CGPA অন্তত 3.75/4.0 বা 80%, সঙ্গে প্রায় EUR 150 VFS competence check ও অন্তত 50%; সেই CGPA-র নিচে বা Section 2–4 থেকে হলে Vienna বলে আবেদন প্রত্যাখ্যান হবে। TU Graz: Bangladeshi bachelor’s graduate-দেরও VFS competence check ও বাড়তি country-specific শর্ত আছে। আপনি এখন কী করবেন: legalisation-এর টাকা দেওয়ার আগে programme-কে university-র নাম, মেয়াদ ও CGPA দিয়ে email করুন: "আমার Bangladeshi bachelor’s কি [programme]-এর Master’s ভর্তির শর্ত মেটায়, competence check লাগবে কি, আর কী document/legalisation চান?"')],
          [AT_TUWIEN_MASTERS, AT_UNIVIE_COMPETENCE, AT_TUGRAZ_INTL_MASTER],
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
          [b('Examples re-checked 14 December 2026: TU Wien non-EU/EEA complete application 16 January–15 July 2027 for winter 2027/28 (16 July 2026–15 January 2027 for summer 2027); TU Graz third-country Master’s submission for winter 2027/28: 1 May–15 August 2027; for summer 2027: 1 December 2026–15 January 2027, separate from the later admission/enrolment period; JKU Master’s general period to 31 October 2026 (winter) / 31 March 2027 (summer), with special deadlines by background. Safe plan (estimate): apply at the start of the window, not the end — admission processing plus the New Delhi permit decision (90 + possible 90 days) must finish before classes.', '14 December 2026-এ আবার যাচাই করা উদাহরণ: TU Wien non-EU/EEA পূর্ণ আবেদন winter 2027/28-এর জন্য 16 January–15 July 2027 (summer 2027-এর জন্য 16 July 2026–15 January 2027); TU Graz third-country Master’s জমা winter 2027/28-এর জন্য 1 May–15 August 2027; summer 2027-এর জন্য 1 December 2026–15 January 2027, পরের admission/enrolment period থেকে আলাদা; JKU Master’s সাধারণ period 31 October 2026 (winter) / 31 March 2027 (summer) পর্যন্ত, background অনুযায়ী বিশেষ deadline-সহ। নিরাপদ পরিকল্পনা (estimate): window-এর শেষে নয়, শুরুতে আবেদন করুন — ভর্তির processing ও New Delhi permit সিদ্ধান্ত (90 + সম্ভাব্য 90 দিন) ক্লাসের আগে শেষ হতে হবে।')],
          [AT_TUWIEN, AT_TUGRAZ_INTL_MASTER, AT_JKU_DEADLINES],
        ),
      ],
    },
    {
      id: 'language',
      title: b('Language requirements', 'ভাষার শর্ত'),
      items: [
        qa(
          'english',
          b('How much IELTS do you need for a Master’s?', 'Master’s-এ IELTS কত লাগে?'),
          [b('No single national minimum. TU Wien English-taught Master’s: CEFR B2, IELTS Academic at least 6.5 (certificates valid two years; English-medium confirmation from Bangladesh is not accepted there — only listed EU/EEA/Switzerland/UK/USA/Canada/Australia/New Zealand institutions). German-taught Master’s need German (TU Wien: C1 for admission, A2 to apply with supplementary exam). Safe target if undecided: IELTS 6.5, and confirm your programme’s exact certificate list in writing.', 'একক জাতীয় ন্যূনতম নেই। TU Wien English-taught Master’s: CEFR B2, IELTS Academic অন্তত 6.5 (certificate দুই বছর valid; Bangladesh থেকে English-medium confirmation সেখানে গ্রহণ হয় না — শুধু তালিকাভুক্ত EU/EEA/Switzerland/UK/USA/Canada/Australia/New Zealand institution)। German-taught Master’s-এ German লাগে (TU Wien: ভর্তিতে C1, আবেদনে A2 supplementary exam-সহ)। সিদ্ধান্ত না হলে নিরাপদ লক্ষ্য: IELTS 6.5, আর programme-এর সঠিক certificate তালিকা লিখিতভাবে নিশ্চিত করুন।')],
          [AT_TUWIEN_MASTERS],
        ),
      ],
    },
    {
      id: 'tuition',
      title: b('Tuition and scholarships', 'Tuition আর scholarship'),
      items: [
        qa(
          'tuition',
          b("How much is a Master's in Austria?", "Austria-তে Master's-এ খরচ কত?"),
          [
            b('Same as Bachelor’s at public universities: Bangladeshi degree students are on the official exemption list (TU Wien, Innsbruck, Vienna) and pay no tuition, only ÖH EUR 26.20/semester in 2026/27; without exemption EUR 726.72/semester. First-year estimate with living costs is about EUR 17,011 (see Costs), excluding Delhi travel, flight, legalisation and competence check. Fachhochschule/private fees can differ.', 'Public university-তে Bachelor’s-এর মতোই: Bangladeshi degree student official exemption তালিকায় (TU Wien, Innsbruck, Vienna) ও tuition দেন না, শুধু 2026/27-এ ÖH সেমিস্টারে EUR 26.20; exemption না থাকলে সেমিস্টারে EUR 726.72। থাকা-খাওয়াসহ প্রথম বছর estimate প্রায় EUR 17,011 (খরচ অংশ দেখুন), Delhi যাওয়া, বিমান, legalisation ও competence check ছাড়া। Fachhochschule/private fee আলাদা হতে পারে।'),
            CHECK_UNI,
          ],
          [AT_TUWIEN_TUITION, AT_UIBK_TUITION, AT_BMFWF_TUITION],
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
  card: b('Relevant Master’s + supervisor/doctoral school · Ernst Mach worldwide is a 1–9 month research stay, not a funded PhD · tuition waived for Bangladeshis at public universities', 'সম্পর্কিত Master’s + supervisor/doctoral school · Ernst Mach worldwide 1–9 মাসের research stay, funded PhD নয় · public university-তে Bangladeshi tuition মাফ'),
  intro: b(
    'A PhD at an Austrian public university needs a relevant Master’s and acceptance by a doctoral school/supervisor; exact requirements are faculty-level and were not itemised nationally today. Bangladeshi doctoral degree students are on the same public-university tuition-exemption list (only ÖH EUR 26.20/semester in 2026/27), but living costs (about EUR 1,300/month estimate) and the residence-permit funds proof still apply. OeAD’s Ernst Mach Grant worldwide (1–9 months, age limit 35, 2027/28 deadline 1 December 2026 now closed) funds a short research stay for someone enrolled/employed outside Austria — OeAD explicitly says it does not finance a complete or partial regular PhD in Austria and regular Austrian students are not eligible. Employed doctoral researchers may instead fall under a researcher/special-cases permit — ask the university HR/doctoral school in writing which permit fits before signing anything.',
    'Austrian public university-তে PhD-তে সম্পর্কিত Master’s ও doctoral school/supervisor-এর গ্রহণ লাগে; সঠিক শর্ত faculty-level ও আজ জাতীয়ভাবে তালিকাভুক্ত হয়নি। Bangladeshi doctoral degree student একই public-university tuition-exemption তালিকায় (শুধু 2026/27-এ ÖH সেমিস্টারে EUR 26.20), কিন্তু থাকা-খাওয়া (মাসে প্রায় EUR 1,300 estimate) ও residence-permit funds প্রমাণ তবু লাগে। OeAD-র Ernst Mach Grant worldwide (1–9 মাস, বয়সসীমা 35, 2027/28 deadline 1 December 2026 এখন বন্ধ) Austria-র বাইরে ভর্তি/কর্মরত ব্যক্তির সংক্ষিপ্ত research stay funds করে — OeAD স্পষ্ট বলে এটা Austria-তে সম্পূর্ণ বা আংশিক regular PhD finance করে না ও regular Austrian student যোগ্য নয়। কর্মরত doctoral researcher বরং researcher/special-cases permit-এর আওতায় পড়তে পারেন — কিছু সই করার আগে university HR/doctoral school-কে লিখে জিজ্ঞাসা করুন কোন permit খাটে।',
  ),
  costs: { official: [RESIDENCE_PERMIT_FEE, TUITION_COST, FUNDS_COST, LIVING_COST], estimates: [...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'position',
          b('How do you get a PhD in Austria?', 'Austria-তে কীভাবে PhD পাওয়া যায়?'),
          [
            b('Two different routes — do not mix them. (1) Enrolled PhD: apply to a doctoral school/supervisor with a relevant Master’s; ask in writing: "What are the admission, language, funding/salary, tuition/ÖH and residence-permit requirements for a Bangladeshi doctoral candidate in [programme], and is the position employed or self-funded?" (2) Visiting research stay: Ernst Mach Grant worldwide, 1–9 months, if you are a postgraduate/doctoral student/postdoc outside Austria aged 35 or under; 2027/28 closed 1 December 2026, so plan for the next call and confirm the monthly rate with OeAD (partly verified EUR 1,300 from an older EURAXESS listing).', 'দুটি আলাদা route — মেলাবেন না। (১) ভর্তি PhD: সম্পর্কিত Master’s নিয়ে doctoral school/supervisor-কে আবেদন করুন; লিখে জিজ্ঞাসা করুন: "[programme]-এ Bangladeshi doctoral candidate-এর ভর্তি, ভাষা, funding/salary, tuition/ÖH ও residence-permit শর্ত কী, আর position কর্মরত নাকি self-funded?" (২) Visiting research stay: Ernst Mach Grant worldwide, 1–9 মাস, Austria-র বাইরে postgraduate/doctoral student/postdoc ও বয়স 35 বা কম হলে; 2027/28 বন্ধ হয়েছে 1 December 2026-এ, তাই পরের call-এর পরিকল্পনা করুন ও OeAD থেকে মাসিক rate নিশ্চিত করুন (পুরনো EURAXESS listing থেকে partly verified EUR 1,300)।'),
            CHECK_UNI,
          ],
          [AT_OEAD_ERNST_MACH, AT_OEAD_ERNST_MACH_FAQ],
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
          [b('No national IELTS minimum verified today. TU Wien states proof of language proficiency is generally not necessary for doctoral admission there; other doctoral schools/supervisors set their own expectations. Ask your supervisor/doctoral school in writing which language the dissertation and coursework use and whether a certificate is required — do not buy an IELTS test for Austria PhD admission until they say so.', 'আজ জাতীয় IELTS ন্যূনতম যাচাই হয়নি। TU Wien বলে সেখানে doctoral ভর্তিতে সাধারণত ভাষার প্রমাণ লাগে না; অন্য doctoral school/supervisor নিজের প্রত্যাশা ঠিক করে। Supervisor/doctoral school-কে লিখে জিজ্ঞাসা করুন dissertation ও coursework কোন ভাষায় ও certificate লাগবে কি — তারা না বলা পর্যন্ত Austria PhD ভর্তির জন্য IELTS test কিনবেন না।')],
          [AT_TUWIEN_MASTERS],
          { status: 'partly-verified' },
        ),
      ],
    },
    ...commonTail(),
    { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [after('after')] },
  ],
};


// ------------------------------------------------------------------ the country

export const AT_GUIDE: CountryGuide = {
  code: 'AT',
  checkedAt: AT_READ,
  sourcesPerSection: true,
  intro: b(
    'Austria is cheap on tuition and hard on entry routes for Bangladeshis. Bangladeshi degree students at public universities are named on the official tuition-exemption list (TU Wien, Innsbruck, Vienna) and pay only the ÖH fee EUR 26.20/semester in 2026/27 — but living costs are about EUR 1,300/month (OeAD guideline estimate), so a first year is about EUR 17,011 before Delhi travel, flight and legalisation. HSC alone does not open a Bachelor’s at Vienna or TU Graz; most Bachelor’s are in German. Master’s is the direct route (TU Wien IELTS 6.5 example; Vienna wants CGPA 3.75 from a Section 1 university plus a VFS competence check). There is no Austrian embassy in Dhaka: the Residence Permit – Student is filed in person at the Austrian Embassy in New Delhi (fee EUR 218 + Visa D EUR 195; decision 90 days, plus 90 if more documents are needed). 2026 funds to show for 12 months in your own name: EUR 722.58/month under 24 (EUR 8,670.96) or EUR 1,308.39/month aged 24+ (EUR 15,700.68). Work up to 20 hours/week with an employer-applied permit; after graduating, a 12-month job-search renewal can lead to a Red-White-Red Card. No full-degree scholarship naming Bangladesh was found; Ernst Mach grants are short stays (worldwide deadline 1 Dec 2026 closed; Fachhochschule 1 Feb 2027). One-sentence scope: the waiver is national law (Universities Act §§91–92 + Tuition Fee Regulation, per BMFWF) for degree students at all Austrian public universities and university colleges of teacher education — TU Wien/Innsbruck/Vienna are just the pages where Bangladesh’s name was read; it does not bind Fachhochschulen or private universities. Outside the EUR 17,011 estimate, budget separately for: Indian visa + New Delhi travel, flight to Austria, legalisation/translation, travel-insurance premium, housing deposit, competence check about EUR 150 where it applies, and any VFS charge — several of these amounts are not published in official sources read, so no total including them can be given here.',
    'Austria tuition-এ সস্তা, কিন্তু Bangladeshi-দের প্রবেশের পথে কঠিন। Public university-তে Bangladeshi degree student official tuition-exemption তালিকায় নামসহ আছেন (TU Wien, Innsbruck, Vienna) ও 2026/27-এ শুধু ÖH fee সেমিস্টারে EUR 26.20 দেন — কিন্তু থাকা-খাওয়া মাসে প্রায় EUR 1,300 (OeAD guideline estimate), তাই Delhi যাওয়া, বিমান ও legalisation ছাড়া প্রথম বছর প্রায় EUR 17,011। শুধু HSC দিয়ে Vienna বা TU Graz-এ Bachelor’s খোলে না; অধিকাংশ Bachelor’s German-এ। Master’s সরাসরি route (TU Wien-এ IELTS 6.5 উদাহরণ; Vienna Section 1 university থেকে CGPA 3.75 ও VFS competence check চায়)। ঢাকায় Austria-র embassy নেই: Residence Permit – Student Austrian Embassy New Delhi-তে সশরীরে জমা (fee EUR 218 + Visa D EUR 195; সিদ্ধান্ত 90 দিন, বাড়তি document লাগলে আরও 90)। 2026-এ নিজের নামে 12 মাসের funds প্রমাণ: 24-এর কমে মাসে EUR 722.58 (EUR 8,670.96) বা 24+-এ মাসে EUR 1,308.39 (EUR 15,700.68)। Employer-এর আবেদন করা permit-এ সপ্তাহে সর্বোচ্চ 20 ঘণ্টা কাজ; গ্র্যাজুয়েশনের পর 12 মাসের job-search renewal থেকে Red-White-Red Card হতে পারে। Bangladesh-কে নাম দেওয়া full-degree scholarship পাওয়া যায়নি; Ernst Mach grant সংক্ষিপ্ত থাকার জন্য (worldwide deadline 1 Dec 2026 বন্ধ; Fachhochschule 1 Feb 2027)। এক বাক্যে পরিধি: waiver জাতীয় আইন (Universities Act §§91–92 + Tuition Fee Regulation, BMFWF অনুযায়ী) সব Austrian public university ও university college of teacher education-এর degree student-দের জন্য — TU Wien/Innsbruck/Vienna শুধু সেই page যেখানে Bangladesh-এর নাম পড়া হয়েছে; এটা Fachhochschule বা private university-কে বাঁধে না। EUR 17,011 estimate-এর বাইরে আলাদা বাজেট রাখুন: Indian visa + New Delhi যাওয়া, Austria-র বিমান, legalisation/translation, travel-insurance premium, বাসার deposit, প্রযোজ্য হলে competence check প্রায় EUR 150, ও কোনো VFS charge — এগুলোর কয়েকটির অঙ্ক পড়া official source-এ প্রকাশিত নয়, তাই এগুলোসহ মোট এখানে দেওয়া যায় না।',
  ),
  overview: [
    qa(
      'mistakes',
      b('Which mistakes should you avoid?', 'কোন ভুলগুলো এড়াবেন?'),
      [b('Points from the official sources:', 'Official source থেকে:')],
      [AT_BMEIA_NEW_DELHI_APPLY, AT_UNIVIE_COMPETENCE, AT_OEAD_RESIDENCE_STUDENT, AT_TUWIEN_TUITION],
      {
        kind: 'guidance',
        list: [
          b('Assuming you can file the student residence permit in Dhaka or at VFS Dhaka — Bangladesh is covered by the Austrian Embassy in New Delhi and residence permits are filed there in person; Dhaka’s Honorary Consulate only certifies private signatures, and the French Embassy in Dhaka handles Schengen visas, not student residence permits.', 'ধরে নেওয়া student residence permit ঢাকায় বা VFS Dhaka-তে জমা দেওয়া যাবে — Bangladesh Austrian Embassy New Delhi-র আওতায় ও residence permit সেখানে সশরীরে জমা হয়; ঢাকার Honorary Consulate শুধু private signature সত্যায়ন করে, আর French Embassy Dhaka Schengen visa দেখে, student residence permit নয়।'),
          b('Assuming HSC alone opens a Bachelor’s — Vienna and TU Graz state the Bangladeshi HSC is not sufficient; Vienna needs HSC + 2 years of university study at CGPA 3.75/80% or a four-year bachelor’s, plus a competence check.', 'ধরে নেওয়া শুধু HSC দিয়ে Bachelor’s খুলবে — Vienna ও TU Graz বলে Bangladeshi HSC যথেষ্ট নয়; Vienna-তে HSC + CGPA 3.75/80%-এ 2 বছর university পড়া বা চার বছরের bachelor’s লাগে, সঙ্গে competence check।'),
          b('Budgeting only the legal funds figure — under-24 proof is EUR 722.58/month but OeAD living costs are about EUR 1,300/month; the gap is real money you must have.', 'শুধু আইনি funds অঙ্ক ধরে বাজেট করা — 24-এর কমে প্রমাণ মাসে EUR 722.58 কিন্তু OeAD থাকা-খাওয়া মাসে প্রায় EUR 1,300; ঘাটতিটা আসল টাকা যা থাকতে হবে।'),
          b('Assuming tuition-free means cost-free or applies everywhere — Bangladeshi exemption is confirmed at public universities (ÖH EUR 26.20/semester still due); Fachhochschule/private fees can differ, and living/insurance/Delhi costs remain.', 'ধরে নেওয়া tuition-free মানে খরচ-মুক্ত বা সব জায়গায় প্রযোজ্য — Bangladeshi exemption public university-তে নিশ্চিত (ÖH সেমিস্টারে EUR 26.20 তবু লাগে); Fachhochschule/private fee আলাদা হতে পারে, আর থাকা-খাওয়া/insurance/Delhi খরচ থাকে।'),
          b('Treating Ernst Mach as a full-degree scholarship — it funds short research/study stays for people already outside Austria, own funds required; worldwide 2027/28 closed 1 December 2026.', 'Ernst Mach-কে full-degree scholarship ভাবা — এটা Austria-র বাইরে থাকা ব্যক্তিদের সংক্ষিপ্ত research/study stay funds করে, নিজের টাকা লাগে; worldwide 2027/28 বন্ধ 1 December 2026।'),
          b('Applying at the end of the window — third-country deadlines are months earlier (e.g. JKU Bachelor’s six months before start) and the permit alone can take 90 + 90 days after admission.', 'Window-এর শেষে আবেদন করা — third-country deadline মাস আগে (যেমন JKU Bachelor’s শুরুর ছয় মাস আগে) ও ভর্তির পর permit-এই 90 + 90 দিন লাগতে পারে।'),
        ],
      },
    ),
  ],
  faqs: [
    qa('first-steps', b('What are your first three steps?', 'আপনার প্রথম তিনটি পদক্ষেপ কী?'), [b('(1) Check eligibility honestly: HSC alone will not open Vienna/Graz Bachelor’s; Master’s applicants check CGPA/university section and competence-check rules. (2) E-mail 2–3 exact programmes for written admission, language and legalisation requirements before paying anything. (3) Prepare money and time: 12-month funds in your own name (EUR 8,670.96 under 24 / EUR 15,700.68 aged 24+), living budget about EUR 1,300/month, and a New Delhi in-person filing trip after admission.', '(১) যোগ্যতা সৎভাবে যাচাই করুন: শুধু HSC Vienna/Graz Bachelor’s খুলবে না; Master’s আবেদনকারী CGPA/university section ও competence-check নিয়ম দেখুন। (২) টাকা দেওয়ার আগে 2–3টি নির্দিষ্ট programme-কে ভর্তি, ভাষা ও legalisation শর্ত লিখিতভাবে email করুন। (৩) টাকা ও সময় তৈরি করুন: নিজের নামে 12 মাসের funds (24-এর কমে EUR 8,670.96 / 24+-এ EUR 15,700.68), থাকা-খাওয়া মাসে প্রায় EUR 1,300 বাজেট, আর ভর্তির পর New Delhi-তে সশরীরে জমার যাত্রা।')], [AT_UNIVIE_COMPETENCE, AT_OEAD_RESIDENCE_STUDENT, AT_BMEIA_NEW_DELHI_APPLY]),
    qa('requirements', b("What do you need to study a Bachelor's in Austria from Bangladesh?", "Bangladesh থেকে Austria-তে Bachelor's পড়তে কী কী লাগে?"), [b('Recognised entrance qualification (HSC alone is not enough at Vienna/Graz), usually German, application in the third-country window, legalised documents, then Residence Permit – Student in person in New Delhi.', 'স্বীকৃত entrance qualification (Vienna/Graz-এ শুধু HSC যথেষ্ট নয়), সাধারণত German, third-country window-এ আবেদন, legalised document, তারপর New Delhi-তে সশরীরে Residence Permit – Student।')], [AT_UNIVIE_COMPETENCE, AT_TUGRAZ_INTL_BACHELOR]),
    qa('hsc', b('Can you go straight into a Bachelor’s after HSC?', 'HSC শেষ করে কি সরাসরি Bachelor’s-এ যাওয়া যায়?'), [b('Not at Vienna/TU Graz with HSC alone. Vienna: HSC + 2 years recognised university study at CGPA 3.75/80%, or a four-year bachelor’s, plus VFS competence check about EUR 150. Other institutions: get written confirmation from the exact programme.', 'Vienna/TU Graz-এ শুধু HSC দিয়ে নয়। Vienna: HSC + CGPA 3.75/80%-এ 2 বছর স্বীকৃত university পড়া, বা চার বছরের bachelor’s, সঙ্গে প্রায় EUR 150 VFS competence check। অন্য institution: নির্দিষ্ট programme থেকে লিখিত নিশ্চিতকরণ নিন।')], [AT_UNIVIE_COMPETENCE, AT_TUGRAZ_INTL_BACHELOR]),
    qa('cost', b('How much does it cost to study in Austria?', 'Austria-তে পড়াশোনার খরচ কত?'), [b('Public-university tuition for Bangladeshis: waived, only ÖH EUR 26.20/semester (2026/27). Living about EUR 1,300/month estimate; first year about EUR 17,011 including permit/Visa D EUR 413 and ÖGK EUR 946.08/year, excluding, in one list: Indian visa + New Delhi travel, flight, legalisation/translation, travel-insurance premium, housing deposit, competence check about EUR 150 where it applies, and any VFS charge — several amounts unpublished, so no all-in total exists here. One-sentence scope: the waiver is national law (Universities Act §§91–92 + Tuition Fee Regulation, per BMFWF) for degree students at all Austrian public universities and university colleges of teacher education — TU Wien/Innsbruck/Vienna are just the pages where Bangladesh’s name was read; it does not bind Fachhochschulen or private universities.', 'Bangladeshi-দের public-university tuition: মাফ, শুধু ÖH সেমিস্টারে EUR 26.20 (2026/27)। থাকা-খাওয়া মাসে প্রায় EUR 1,300 estimate; permit/Visa D EUR 413 ও ÖGK বছরে EUR 946.08-সহ প্রথম বছর প্রায় EUR 17,011, বাদ, এক তালিকায়: Indian visa + New Delhi যাওয়া, বিমান, legalisation/translation, travel-insurance premium, বাসার deposit, প্রযোজ্য হলে competence check প্রায় EUR 150, ও কোনো VFS charge — কয়েকটির অঙ্ক অপ্রকাশিত, তাই সবসহ মোট এখানে নেই। এক বাক্যে পরিধি: waiver জাতীয় আইন (Universities Act §§91–92 + Tuition Fee Regulation, BMFWF অনুযায়ী) সব Austrian public university ও university college of teacher education-এর degree student-দের জন্য — TU Wien/Innsbruck/Vienna শুধু সেই page যেখানে Bangladesh-এর নাম পড়া হয়েছে; এটা Fachhochschule বা private university-কে বাঁধে না।')], [AT_TUWIEN_TUITION, AT_OEAD_LIVING_COSTS], { status: 'partly-verified' }),
    qa('ielts', b('How much IELTS do you need for Austria?', 'Austria-তে IELTS কত লাগে?'), [b('No national minimum. Most Bachelor’s are German-taught (TU Wien A2 to apply, C1 to enrol). TU Wien English Master’s: IELTS Academic 6.5. PhD at TU Wien generally needs no language certificate. Check your exact programme.', 'জাতীয় ন্যূনতম নেই। অধিকাংশ Bachelor’s German-taught (TU Wien-এ আবেদনে A2, ভর্তিতে C1)। TU Wien English Master’s: IELTS Academic 6.5। TU Wien PhD-তে সাধারণত ভাষার certificate লাগে না। নির্দিষ্ট programme দেখুন।')], [AT_TUWIEN_MASTERS], { status: 'partly-verified' }),
    qa('visa', b('What do you need for the student visa and residence permit?', 'Student visa আর residence permit-এর জন্য কী কী লাগে?'), [b('Admission letter first, then in-person Residence Permit – Student filing at the Austrian Embassy New Delhi (EUR 218), decision 90 + possible 90 days, then Visa D (EUR 195) to enter and collect the card. Dhaka Honorary Consulate cannot take the application.', 'আগে admission letter, তারপর Austrian Embassy New Delhi-তে সশরীরে Residence Permit – Student জমা (EUR 218), সিদ্ধান্ত 90 + সম্ভাব্য 90 দিন, তারপর প্রবেশ ও card সংগ্রহে Visa D (EUR 195)। ঢাকার Honorary Consulate আবেদন নিতে পারে না।')], [AT_BMEIA_NEW_DELHI_APPLY, AT_OEAD_RESIDENCE_STUDENT]),
    qa('work', b('Can you work while studying in Austria?', 'Austria-তে পড়ার পাশাপাশি কাজ করা যায়?'), [b('Yes, up to 20 hours/week with an employer-applied AMS work permit, granted without a labour-market test. Renewal still needs 16 ECTS/year.', 'হ্যাঁ, employer-এর আবেদন করা AMS work permit-এ সপ্তাহে সর্বোচ্চ 20 ঘণ্টা, labour-market test ছাড়া। Renewal-এ তবু বছরে 16 ECTS লাগে।')], [AT_OEAD_RESIDENCE_STUDENT, AT_MIGRATION_TEMPORARY]),
    qa('scholarships', b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'), [b('No full-degree scholarship naming Bangladesh found. Ernst Mach is short stays only: worldwide 1–9 months (2027/28 closed 1 Dec 2026), Fachhochschule 4–10 months (deadline 1 Feb 2027); own funds required, monthly rate partly verified EUR 1,300.', 'Bangladesh-কে নাম দেওয়া full-degree scholarship পাওয়া যায়নি। Ernst Mach শুধু সংক্ষিপ্ত থাকার জন্য: worldwide 1–9 মাস (2027/28 বন্ধ 1 Dec 2026), Fachhochschule 4–10 মাস (deadline 1 Feb 2027); নিজের টাকা লাগে, মাসিক rate partly verified EUR 1,300।')], [AT_OEAD_ERNST_MACH, AT_OEAD_ERNST_MACH_FAQ], { status: 'partly-verified' }),
    qa('after', b('Can you stay in Austria after graduating?', 'পড়া শেষে Austria-তে থাকা যায়?'), [b('Yes: 12-month job-search/business renewal of the student permit, then Red-White-Red Card for graduates with a matching job at the customary graduate salary (no labour-market test/points), and Card plus after 21 of 24 months qualifying work.', 'হ্যাঁ: student permit-এর 12 মাসের job-search/business renewal, তারপর প্রচলিত graduate salary-তে মেলা চাকরিতে graduate-দের Red-White-Red Card (labour-market test/points ছাড়া), আর 24 মাসের মধ্যে 21 মাস যোগ্য কাজের পর Card plus।')], [AT_MIGRATION_GRADUATES]),
    qa('funds', b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'), [b('2026, for 12 months in your own name: EUR 722.58/month under 24 = EUR 8,670.96; EUR 1,308.39/month aged 24+ = EUR 15,700.68. Rent above EUR 386.43/month and insurance extra. Real living costs about EUR 1,300/month.', '2026, নিজের নামে 12 মাসের জন্য: 24-এর কমে মাসে EUR 722.58 = EUR 8,670.96; 24+-এ মাসে EUR 1,308.39 = EUR 15,700.68। মাসে EUR 386.43-এর বেশি ভাড়া ও insurance বাড়তি। আসল থাকা-খাওয়া মাসে প্রায় EUR 1,300।')], [AT_OEAD_RESIDENCE_STUDENT, AT_MIGRATION_TEMPORARY]),
    qa('family', b('Can you bring your spouse or children?', 'Spouse বা সন্তান আনা যায় কি?'), [b('Yes, Residence Permit – Family Community (spouse/partner 21+, unmarried minors), normally filed via New Delhi; 2026 funds EUR 2,064.12/month per couple + EUR 201.88/month per child for 12 months, EUR 218 fee each.', 'হ্যাঁ, Residence Permit – Family Community (spouse/partner 21+, অবিবাহিত অপ্রাপ্তবয়স্ক), সাধারণত New Delhi দিয়ে জমা; 2026 funds দম্পতির মাসে EUR 2,064.12 + প্রতি সন্তানে মাসে EUR 201.88, 12 মাসের জন্য, প্রতিটি fee EUR 218।')], [AT_OEAD_RESIDENCE_STUDENT]),
    qa('documents', b('Which documents are needed?', 'কী কী documents লাগে?'), [b('Admission letter, passport + copy of all pages, ICAO photo, 12-month funds proof in your name, accommodation proof (3+ months), health-insurance proof, police clearance (legalised/translated, under 3 months old), regular-expenses declaration, signed form; university documents legalised as the institution requires.', 'Admission letter, passport + সব page-এর copy, ICAO ছবি, নিজের নামে 12 মাসের funds প্রমাণ, accommodation প্রমাণ (3+ মাস), health-insurance প্রমাণ, police clearance (legalised/translated, 3 মাসের কম পুরনো), নিয়মিত খরচের declaration, সই করা form; university document institution-এর শর্তমতো legalised।')], [AT_OEAD_RESIDENCE_STUDENT]),
    qa('masters', b("What do you need for a Master's?", "Master's-এ কী লাগে?"), [b('Relevant Bachelor’s (TU Wien 180 ECTS, IELTS 6.5 for English programmes). Vienna Bangladesh rule: four-year bachelor’s, Section 1 university, CGPA 3.75/80%, VFS competence check about EUR 150. TU Graz also competence check.', 'সম্পর্কিত Bachelor’s (TU Wien 180 ECTS, English programme-এ IELTS 6.5)। Vienna Bangladesh নিয়ম: চার বছরের bachelor’s, Section 1 university, CGPA 3.75/80%, প্রায় EUR 150 VFS competence check। TU Graz-ও competence check।')], [AT_TUWIEN_MASTERS, AT_UNIVIE_COMPETENCE]),
    qa('phd', b('What do you need for a PhD?', 'PhD-তে কী লাগে?'), [b('Relevant Master’s + doctoral school/supervisor acceptance; funding and language rules are faculty-level — ask in writing. Ernst Mach worldwide is a short research stay, not PhD funding.', 'সম্পর্কিত Master’s + doctoral school/supervisor-এর গ্রহণ; funding ও ভাষার নিয়ম faculty-level — লিখে জিজ্ঞাসা করুন। Ernst Mach worldwide সংক্ষিপ্ত research stay, PhD funding নয়।')], [AT_OEAD_ERNST_MACH_FAQ], { status: 'partly-verified' }),
    qa('universities', b('Which universities are there?', 'কোন কোন university আছে?'), [b('Examples on each degree page — JKU Linz, TU Graz, TU Wien, University of Innsbruck, University of Vienna — in alphabetical order, with no preference implied. Admission windows and Bangladesh rules differ; tuition exemption for Bangladeshis is national at public universities.', 'প্রতিটি degree page-এ উদাহরণ — JKU Linz, TU Graz, TU Wien, University of Innsbruck, University of Vienna — বর্ণানুক্রমে, কোনো পছন্দ বোঝায় না। ভর্তির window ও Bangladesh নিয়ম আলাদা; public university-তে Bangladeshi tuition exemption জাতীয়।')], [AT_TUWIEN_TUITION]),
    qa('bangladesh', b('What should a Bangladeshi student know?', 'Bangladesh-এর student-দের কী জানা দরকার?'), [
      b('Verified for Bangladesh (14 Dec 2026): no Austrian embassy in Dhaka — permit in person in New Delhi, Dhaka honorary consulate private signatures only; HSC alone insufficient at Vienna/Graz, Vienna CGPA/competence-check rules; Bangladeshi public-university tuition waived (ÖH EUR 26.20/semester), LDC graduation extended to 24 Nov 2029 but ordinance list governs; funds EUR 722.58/EUR 1,308.39 per month for 12 months; no social-insurance shortcut; no full-degree scholarship naming Bangladesh. Not verified: Indian visa type/fee and trip count, exact Visa D lodging city/VFS charge, exact legalisation chain per document, Ernst Mach 2027/28 monthly rate on OeAD pages, job-search renewal funds figure.', 'Bangladesh-এর জন্য যাচাই (14 Dec 2026): ঢাকায় Austrian embassy নেই — permit New Delhi-তে সশরীরে, ঢাকার honorary consulate শুধু private signature; Vienna/Graz-এ শুধু HSC অযথেষ্ট, Vienna CGPA/competence-check নিয়ম; Bangladeshi public-university tuition মাফ (ÖH সেমিস্টারে EUR 26.20), LDC graduation 24 Nov 2029 পর্যন্ত বাড়ানো কিন্তু ordinance তালিকাই আসল; funds মাসে EUR 722.58/EUR 1,308.39, 12 মাসের জন্য; social-insurance shortcut নেই; Bangladesh-কে নাম দেওয়া full-degree scholarship নেই। অযাচাই: Indian visa ধরন/fee ও যাত্রার সংখ্যা, Visa D জমার সঠিক শহর/VFS charge, প্রতি document-এর সঠিক legalisation chain, OeAD page-এ Ernst Mach 2027/28 মাসিক rate, job-search renewal funds অঙ্ক।'),
    ], [AT_BMEIA_NEW_DELHI_APPLY, AT_UNIVIE_COMPETENCE, AT_TUWIEN_TUITION, AT_UN_BD_LDC], { status: 'partly-verified' }),
  ],
  life: [
    qa('arrival', b('What happens when you arrive?', 'পৌঁছানোর পর কী হয়?'), [b('You collect the actual residence-permit card from the competent residence authority in Austria, and register your place of residence within three working days of arrival and collect the permit card within 6 months of notification (Visa D is issued for 4 months), per OeAD’s own page. Keep your required health insurance active throughout your stay, as it is a continuing condition of the permit, and remember to submit a confirmation of continuing university enrolment to the ÖGK by 31 December each year.', 'OeAD-এর নিজের page অনুযায়ী, Austria-তে দায়িত্বে থাকা residence authority থেকে আসল residence-permit card সংগ্রহ করুন, আর পৌঁছানোর তিন কর্মদিবসের মধ্যে বসবাসের স্থান register করুন ও notification-এর 6 মাসের মধ্যে permit card সংগ্রহ করুন (Visa D 4 মাসের জন্য ইস্যু হয়)। থাকার পুরো সময় আপনার প্রয়োজনীয় health insurance সক্রিয় রাখুন, কারণ এটা permit-এর একটি চলমান শর্ত, আর প্রতি বছর 31 December-এর মধ্যে ÖGK-কে একটি continuing university enrolment confirmation জমা দিতে ভুলবেন না।')], [AT_OEAD_RESIDENCE_STUDENT]),
  ],
  documents: AT_DOCUMENTS,
  degrees: { bachelors: BACHELORS, masters: MASTERS, phd: PHD },
  factors: [
    { id: 'public-tuition', kind: 'fact', status: 'verified', value: { min: 0, max: 0, unit: 'EUR/semester tuition for Bangladeshi degree students at public universities (ÖH EUR 26.20/semester in 2026/27 still due)', text: b('Tuition waived for Bangladeshis at public universities; only ÖH EUR 26.20/semester (2026/27).', 'Public university-তে Bangladeshi-দের tuition মাফ; শুধু ÖH সেমিস্টারে EUR 26.20 (2026/27)।') }, source: AT_TUWIEN_TUITION },
    { id: 'funds-to-show', kind: 'fact', status: 'verified', value: { min: 722.58, max: 1308.39, unit: 'EUR/month proven for 12 months (under 24 / aged 24+, 2026)', text: b('EUR 722.58/month under 24 or EUR 1,308.39/month aged 24+, for 12 months in your own name.', '24-এর কমে মাসে EUR 722.58 বা 24+-এ মাসে EUR 1,308.39, নিজের নামে 12 মাসের জন্য।') }, source: AT_OEAD_RESIDENCE_STUDENT },
    { id: 'work-during-study', kind: 'fact', status: 'verified', value: { min: 20, max: 20, unit: 'hours/week (work permit granted without a labour-market test)', text: b('Up to 20 hours a week, with a work permit granted without a labour-market test.', 'সপ্তাহে সর্বোচ্চ 20 ঘণ্টা, labour-market test ছাড়াই দেওয়া work permit দিয়ে।') }, source: AT_OEAD_RESIDENCE_STUDENT },
    { id: 'post-study-stay', kind: 'fact', status: 'verified', value: { min: 12, max: 12, unit: 'months (renewal of the Residence Permit – Student to search for work or start a business)', text: b('12 months (a renewal of the same residence permit) to seek a job or start a business matching your studies.', 'আপনার পড়ার সাথে মেলে এমন চাকরি খোঁজা বা ব্যবসা শুরুর জন্য 12 মাস (একই residence permit-এর renewal)।') }, source: AT_MIGRATION_GRADUATES },
    { id: 'visa-fee', kind: 'fact', status: 'verified', value: { min: 413, max: 413, unit: 'EUR (EUR 218 residence permit + EUR 195 Visa D, one-time)', text: b('EUR 413 known total: EUR 218 residence-permit fee + EUR 195 Visa D.', 'জানা মোট EUR 413: EUR 218 residence-permit fee + EUR 195 Visa D।') }, source: AT_BMEIA_VISA_FEES },
  ],
};
