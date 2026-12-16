import type { Bilingual, SourceRef } from '@/lib/models';
import type { CountryGuide, DegreeGuide, GuideAnswer, GuideCost, GuideDocument, GuideKind, GuideStatus } from '@/lib/abroad/guides';
import {
  CH_BAG_HEALTH_INSURANCE,
  CH_EDA_BD_EMBASSY,
  CH_EDA_BD_PROCESS,
  CH_EDA_BD_STUDENT_VISA_CHECKLIST,
  CH_EDA_BD_VISA_ENTRY,
  CH_EDA_NATIONAL_VISA_DOCS,
  CH_EPFL_BACHELOR_ADMISSION,
  CH_EPFL_MASTER_ADMISSION,
  CH_EPFL_MASTER_ONLINE_APPLY,
  CH_EPFL_TUITION,
  CH_ETHZ_BACHELOR_APPLY,
  CH_ETHZ_FEES_PDF,
  CH_ETHZ_JOBSEEKING,
  CH_ETHZ_TUITION,
  CH_READ,
  CH_SBFI_SGS,
  CH_SBFI_SGS_ASIA_LIST,
  CH_SBFI_SGS_GLANCE,
  CH_SEM_WORK_FAQ,
  CH_UNIGE_FEES,
  CH_UZH_FEES,
  CH_UZH_LANGUAGE_REQUIREMENTS,
  CH_UZH_MASTER_ADMISSION,
  CH_SWISSUNI_TUITION,
  CH_ETHZ_ADMISSION_BD,
  CH_UNIBE_ADMISSION_BD,
  CH_UZH_VISA_GUIDELINES,
  CH_UZH_DEADLINES,
  CH_GE_STUDENT_FAQ,
  CH_GE_FAMILY,
  CH_BAG_STUDENTS,
  CH_ETHZ_FINANCIAL,
  CH_ETHZ_MASTER_DATES,
  CH_ETHZ_RESIDENCE,
  CH_EPFL_RESIDENCE,
  CH_SBFI_SGS_FAQ,
  CH_EDA_BD_CHECKLIST_2026,
  CH_ZH_FEE_ORDINANCE,
  CH_UZH_REGISTRATION,
  CH_AIG_FAMILY,
  CH_CH_FAMILY,
} from './ch-sources';

/**
 * Switzerland reading guide, researched on its own from Swiss official
 * sources (the State Secretariat for Migration — SEM, sem.admin.ch — the
 * federal authority for visas and residence permits, working alongside the
 * cantons, which actually issue the residence permit; the Embassy of
 * Switzerland in Bangladesh, the Federal Department of Foreign Affairs'
 * mission that handles visa applications from Bangladesh; the Federal
 * Office of Public Health, bag.admin.ch, for mandatory health insurance;
 * the SBFI/FCS/ESKAS for Swiss Government Excellence Scholarships; and
 * university pages). Nothing is taken from another country's guide.
 * Switzerland is NOT an EU/EEA member — it is only in the Schengen area for
 * short-stay travel — so its own national visa (type D) and residence-permit
 * regime for non-EU/EFTA nationals applies, and no EU-member rule (from
 * Germany's, France's or any other guide) is borrowed here. Amounts stay in
 * Swiss francs (CHF) exactly as each source states them and are never
 * converted. It covers Bachelor's, Master's and PhD study for Bangladeshi
 * (non-EU/EFTA) students.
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
  'ETH Zurich, EPFL, the University of Zurich and the University of Geneva are not identical: each sets its own fee structure, admission requirements and teaching language per programme. Always check the exact programme on the institution’s own admissions page.',
  'ETH Zurich, EPFL, University of Zurich, আর University of Geneva একরকম না: প্রতিটি নিজের fee structure, ভর্তির শর্ত, আর প্রতি programme পড়ানোর ভাষা ঠিক করে। প্রতিটি programme-এর জন্য প্রতিষ্ঠানের নিজের admissions page অবশ্যই দেখে নিন।',
);

const NOT_EU_NOTE = b(
  'Switzerland is not a member of the European Union or European Economic Area — it only participates in the Schengen area for short-stay (up to 90-day) travel. Bangladeshi applicants, like all non-EU/EFTA nationals, go through Switzerland’s own national visa (type D) and cantonal residence-permit process, not an EU-member-state process.',
  'Switzerland European Union বা European Economic Area-র সদস্য না — এটা শুধু short-stay (90 দিন পর্যন্ত) travel-এর জন্য Schengen area-র অংশ। Bangladeshi আবেদনকারীরা, সব non-EU/EFTA নাগরিকের মতো, Switzerland-এর নিজস্ব national visa (type D) আর cantonal residence-permit process-এর মধ্য দিয়ে যান, কোনো EU-সদস্য-দেশের process-এর মাধ্যমে না।',
);

// ------------------------------------------------------------------ shared answers

const visaRequired = (id: string) =>
  qa(
    id,
    b('Does a Bangladeshi student need a visa to study in Switzerland?', 'Bangladesh-এর student-দের Switzerland-এ পড়তে visa লাগে কি?'),
    [
      b(
        'Yes. Stays of more than 90 days require a national visa (type D) plus a residence permit for study ("Permit B", issued for study purposes). Switzerland’s process is partly cantonal: SEM sets the federal framework and the Embassy of Switzerland in Bangladesh (Dhaka) receives the application, but the canton where your university is located decides on and actually issues the residence permit, after which the Embassy issues the visa.',
        'হ্যাঁ। 90 দিনের বেশি থাকার জন্য একটি national visa (type D) সঙ্গে পড়ার জন্য একটি residence permit ("Permit B") লাগে। Switzerland-এর process আংশিকভাবে cantonal: SEM federal framework ঠিক করে আর Embassy of Switzerland in Bangladesh (Dhaka) application গ্রহণ করে, কিন্তু আপনার university যে canton-এ আছে সেই canton residence permit-এর সিদ্ধান্ত নেয় আর আসলে ইস্যু করে, তারপর Embassy visa ইস্যু করে।',
      ),
      NOT_EU_NOTE,
    ],
    [CH_EDA_BD_EMBASSY, CH_EDA_BD_STUDENT_VISA_CHECKLIST, CH_EDA_NATIONAL_VISA_DOCS],
    { allDegrees: true },
  );

const visaProcess = (id: string) =>
  qa(
    id,
    b('How does the application work, and what does it cost?', 'Application কীভাবে কাজ করে, আর খরচ কত?'),
    [
      b(
        'You apply in person at the Embassy of Switzerland in Bangladesh (Dhaka) by appointment (book by emailing dhaka.visa@eda.admin.ch), submitting the completed visa-D application form, two extra sets of photocopies of every supporting document, and your original passport. The Embassy forwards the file to the competent cantonal migration authority in Switzerland for a decision; the Dhaka Embassy’s own checklist states the whole process takes approximately three months, after which the Embassy issues the visa within about five days of the cantonal authorisation reaching it. The Embassy’s general FAQ for other countries states 8–12 weeks, so expect roughly 2–3 months and plan well ahead.',
        'Appointment নিয়ে (dhaka.visa@eda.admin.ch-এ ইমেইল করে বুক করুন) Embassy of Switzerland in Bangladesh (Dhaka)-এ সশরীরে আবেদন করতে হয়, পূর্ণ করা visa-D application form, প্রতিটি সহায়ক document-এর দুই সেট অতিরিক্ত ফটোকপি, আর আপনার original passport জমা দিয়ে। Embassy ফাইলটি Switzerland-এ সংশ্লিষ্ট cantonal migration authority-তে সিদ্ধান্তের জন্য পাঠায়; Dhaka Embassy-র নিজের checklist বলে সম্পূর্ণ process প্রায় তিন মাস লাগে, তারপর cantonal অনুমোদন পৌঁছানোর পর Embassy প্রায় পাঁচ দিনের মধ্যে visa ইস্যু করে। অন্য দেশের জন্য Embassy-র সাধারণ FAQ 8–12 সপ্তাহ বলে, তাই প্রায় 2–3 মাস ধরে নিয়ে ভালোভাবে আগে থেকে পরিকল্পনা করুন।',
      ),
      b(
        'Fees by stage — Dhaka is free, Switzerland is not. (1) Dhaka Embassy: student-visa processing is free of charge (checklist dated 18 October 2026, re-read 14 December 2026). UZH’s generic guidance mentions an embassy fee of CHF 50–100, but the Dhaka checklist is the Bangladesh-specific rule, so do not budget an embassy fee unless Dhaka tells you otherwise in writing. (2) Before entry, Canton Zurich charges CHF 95 for the visa authorisation (Ermächtigung zur Visumerteilung): UZH states the Migration Office charges CHF 95 for the document that entitles you to be issued a visa, and Zurich’s cantonal fee ordinance (LS 142.21, item 2.1.1) sets exactly CHF 95 for this authorisation under the Foreign Nationals Act. Whether Dhaka collects it or Zurich bills it later was not stated on the pages read — budget it either way. (3) After arrival in Zurich: about CHF 144 non-EU/EFTA permit fee + about CHF 40 registration (ETH Zurich; UZH registration page lists the same CHF 40 + CHF 144). So the safe Zurich total is CHF 95 + CHF 144 + CHF 40 = about CHF 279 — the CHF 95 is in addition to the CHF 184, not included in it. One older UZH line says CHF 162 on registering in Zurich; that conflicts with ETH/UZH’s current CHF 40 + CHF 144, so budget the higher CHF 184 for that stage. EPFL advises taking about CHF 200 in cash in Vaud (its pre-entry authorisation fee was not verified). Register with the local residents’ registration office within 14 days of entry. What you do now: email dhaka.visa@eda.admin.ch for an appointment only after admission, and ask exactly: "For my canton, what is the total of all permit, visa-authorisation and registration fees, which part is payable in Dhaka and which in Switzerland?"',
        'ধাপ অনুযায়ী fee — ঢাকায় বিনামূল্যে, Switzerland-এ নয়। (১) Dhaka Embassy: student-visa processing বিনামূল্যে (18 October 2026 তারিখের checklist, 14 December 2026-এ আবার পড়া)। UZH-র সাধারণ নির্দেশনায় embassy fee CHF 50–100-এর কথা আছে, কিন্তু Dhaka checklist-ই Bangladesh-নির্দিষ্ট নিয়ম, তাই ঢাকা লিখিতভাবে অন্যকিছু না বললে embassy fee বাজেট রাখবেন না। (২) প্রবেশের আগে Canton Zurich visa অনুমোদনের (Ermächtigung zur Visumerteilung) জন্য CHF 95 নেয়: UZH বলে Migration Office visa পাওয়ার অধিকার দেওয়া document-এর জন্য CHF 95 নেয়, আর Zurich-এর cantonal fee ordinance (LS 142.21, item 2.1.1) এই অনুমোদনের জন্য ঠিক CHF 95 নির্ধারণ করে। এটি ঢাকা নেয় নাকি Zurich পরে bill করে, পড়া page-গুলোতে বলা ছিল না — যেভাবেই হোক বাজেট রাখুন। (৩) Zurich-এ পৌঁছানোর পর: প্রায় CHF 144 non-EU/EFTA permit fee + প্রায় CHF 40 registration (ETH Zurich; UZH-র registration page-এও একই CHF 40 + CHF 144)। তাই Zurich-এর নিরাপদ মোট CHF 95 + CHF 144 + CHF 40 = প্রায় CHF 279 — CHF 95 টি CHF 184-এর ওপরে যোগ হয়, এর ভেতরে ধরা নয়। UZH-র একটি পুরনো লাইনে Zurich-এ register করার সময় CHF 162 বলা আছে; তা ETH/UZH-র বর্তমান CHF 40 + CHF 144-এর সঙ্গে মেলে না, তাই ওই ধাপে বেশি CHF 184-ই বাজেট রাখুন। EPFL Vaud-তে প্রায় CHF 200 নগদ নিতে বলে (সেখানকার প্রবেশ-পূর্ব অনুমোদন fee যাচাই হয়নি)। প্রবেশের 14 দিনের মধ্যে local residents’ registration office-এ register করুন। আপনি এখন যা করবেন: ভর্তির পরই dhaka.visa@eda.admin.ch-এ appointment-এর জন্য email করুন, আর হুবহু জিজ্ঞাসা করুন: "আমার canton-এর জন্য permit, visa অনুমোদন ও registration fee সব মিলিয়ে মোট কত, কোন অংশ ঢাকায় আর কোন অংশ Switzerland-এ দিতে হবে?"',
      ),
    ],
    [CH_EDA_BD_CHECKLIST_2026, CH_EDA_BD_PROCESS, CH_ETHZ_RESIDENCE, CH_EPFL_RESIDENCE, CH_UZH_VISA_GUIDELINES, CH_ZH_FEE_ORDINANCE, CH_UZH_REGISTRATION],
    { allDegrees: true },
  );

const funds = (id: string) =>
  qa(
    id,
    b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'),
    [
      b(
        'There is no single nationwide amount — your canton sets it, and the format matters as much as the number. Verified examples (14 December 2026): Canton Zurich (ETH Zurich/UZH) requires access to CHF 21,000 per year in an account in your own name at a Swiss-domiciled/FINMA-listed bank (CHF, EUR or USD); UZH states plainly that letters of support or bank statements from parents or relatives will not be accepted there — the alternative is a guarantee declaration by a solvent person living in Switzerland (Swiss citizen or B/C permit holder) up to CHF 21,000. Canton Geneva requires CHF 20,000 for a year of study or regular income/support of CHF 2,500 a month. For Vaud (EPFL), EPFL’s page states CHF 2,000/month for European students; the exact non-EU figure is unknown: it was not confirmed on any official page read on 14 December 2026, so do not assume CHF 24,000 and do not prepare statements yet. Ask EPFL/canton Vaud in writing exactly: "As a non-EU/EFTA (Bangladeshi) student, what exact amount must I show for the Vaud residence permit, in whose name, and at which type of bank?"',
        'একক জাতীয় অঙ্ক নেই — আপনার canton ঠিক করে, আর সংখ্যার মতোই প্রমাণের ধরনও গুরুত্বপূর্ণ। যাচাই করা উদাহরণ (14 December 2026): Canton Zurich (ETH Zurich/UZH) বছরে CHF 21,000 নিজের নামের account-এ Swiss-domiciled/FINMA-তালিকাভুক্ত bank-এ (CHF, EUR বা USD) দেখাতে বলে; UZH স্পষ্ট বলে সেখানে বাবা-মা বা আত্মীয়ের support letter বা bank statement চলবে না — বিকল্প হলো Switzerland-এ থাকা solvent ব্যক্তির (Swiss নাগরিক বা B/C permit holder) CHF 21,000 পর্যন্ত guarantee declaration। Canton Geneva বছরে CHF 20,000 বা মাসে CHF 2,500 নিয়মিত আয়/support চায়। Vaud-এর (EPFL) ক্ষেত্রে EPFL-এর page European student-দের জন্য মাসে CHF 2,000 বলে; non-EU-র সঠিক অঙ্ক অজানা: 14 December 2026-এ পড়া কোনো official page-এ তা নিশ্চিত হয়নি, তাই CHF 24,000 ধরে নেবেন না আর এখনই statement তৈরি করবেন না। EPFL/canton Vaud-কে লিখে হুবহু জিজ্ঞাসা করুন: "Non-EU/EFTA (Bangladeshi) student হিসেবে Vaud residence permit-এর জন্য আমাকে ঠিক কত টাকা, কার নামে, কোন ধরনের bank-এ দেখাতে হবে?"',
      ),
      b(
        'Safe order — do these in this sequence, because the two proofs are different documents, not alternatives: (1) First prepare the cantonal proof in the exact name/format your canton demands (Zurich: CHF 21,000 in your own name at a FINMA-listed bank, or a Swiss-resident guarantor; Geneva: CHF 20,000 or CHF 2,500/month; Vaud/EPFL: amount unknown — see below, ask before preparing anything). (2) Then prepare the Dhaka Embassy set as well (sponsor declaration, six months of statements, balance letter, relationship proof, three years of tax returns) — Dhaka asks for it even though Zurich will not accept parents’ statements as its own proof. (3) Before paying tuition, get written confirmation from both the Embassy and your university (exact question below) and keep the reply. Discrepancy behind this: the Dhaka Embassy checklist (18 October 2026) still asks for a sponsor’s written declaration, six months of bank statements, a balance letter, proof of relationship and three years of tax-return receipts, with no fixed amount — while Zurich rejects parent statements for its own proof. Safe path: prepare both sets (Embassy sponsor/tax documents AND, for Zurich, own-name FINMA-bank confirmation of CHF 21,000), and before paying tuition email the Embassy and your university exactly: "As a Bangladeshi student admitted to [university, canton], what exact amount must I show, in whose name, at which type of bank, and will my parents’ statements be accepted or must the money be in my own name?" Keep the written reply; proof is asked again at each permit renewal.',
        'নিরাপদ ক্রম — এই ধারাবাহিকতায় করুন, কারণ দুটি প্রমাণ আলাদা document, একটির বদলে অন্যটি নয়: (১) প্রথমে আপনার canton ঠিক যে নাম/ধরনে চায় সেই cantonal প্রমাণ তৈরি করুন (Zurich: CHF 21,000 নিজের নামে FINMA-তালিকাভুক্ত bank-এ, অথবা Switzerland-এ থাকা guarantor; Geneva: CHF 20,000 বা মাসে CHF 2,500; Vaud/EPFL: অঙ্ক অজানা — নিচে দেখুন, কিছু তৈরি করার আগে জিজ্ঞাসা করুন)। (২) তারপর Dhaka Embassy-র সেটও তৈরি করুন (sponsor declaration, ছয় মাসের statement, balance letter, সম্পর্কের প্রমাণ, তিন বছরের tax return) — Zurich নিজের প্রমাণ হিসেবে বাবা-মায়ের statement না নিলেও ঢাকা এটি চায়। (৩) Tuition দেওয়ার আগে Embassy ও university দুই জায়গা থেকেই লিখিত নিশ্চিতকরণ নিন (হুবহু প্রশ্ন নিচে) আর উত্তর রেখে দিন। এর পেছনের দ্বিমত: Dhaka Embassy-র checklist (18 October 2026) এখনো sponsor-এর লিখিত ঘোষণা, ছয় মাসের bank statement, balance letter, সম্পর্কের প্রমাণ আর তিন বছরের tax-return receipt চায়, নির্দিষ্ট অঙ্ক ছাড়া — অথচ Zurich নিজের প্রমাণে বাবা-মায়ের statement নেয় না। নিরাপদ পথ: দুই সেটই তৈরি রাখুন (Embassy-র sponsor/tax document এবং Zurich হলে নিজের নামে FINMA-bank-এ CHF 21,000-এর confirmation), আর tuition দেওয়ার আগে Embassy ও university-কে email করে হুবহু জিজ্ঞাসা করুন: "Bangladeshi student হিসেবে [university, canton]-এ ভর্তি হয়ে আমাকে ঠিক কত টাকা, কার নামে, কোন ধরনের bank-এ দেখাতে হবে, আর বাবা-মায়ের statement চলবে নাকি টাকা আমার নিজের নামে থাকতে হবে?" লিখিত উত্তর রেখে দিন; permit renewal-এর সময়ও আবার প্রমাণ চাওয়া হয়।',
      ),
    ],
    [CH_UZH_VISA_GUIDELINES, CH_GE_STUDENT_FAQ, CH_EDA_BD_CHECKLIST_2026, CH_EPFL_RESIDENCE],
    { allDegrees: true, status: 'partly-verified', discrepancy: b('Dhaka Embassy checklist: sponsor declaration + 6 months statements + 3 years tax returns, no fixed amount. Canton Zurich via UZH: CHF 21,000/year in your own name at a FINMA-listed bank; parents’ letters/statements not accepted. Prepare both and get written confirmation.', 'Dhaka Embassy checklist: sponsor declaration + 6 মাসের statement + 3 বছরের tax return, নির্দিষ্ট অঙ্ক নেই। UZH অনুযায়ী Canton Zurich: বছরে CHF 21,000 নিজের নামে FINMA-তালিকাভুক্ত bank-এ; বাবা-মায়ের letter/statement চলবে না। দুটোই তৈরি রাখুন ও লিখিত নিশ্চিতকরণ নিন।') },
  );

const insurance = (id: string) =>
  qa(
    id,
    b('Is health insurance compulsory?', 'Health insurance কি বাধ্যতামূলক?'),
    [
      b(
        'Yes, within three months of taking up residence (Federal Office of Public Health, BAG) — but there is a student exemption route the old guide missed: students from outside EU/EFTA/UK can apply to the cantonal authority for exemption from Swiss compulsory insurance if they hold private insurance with equivalent cover, for three years, extendable by another three years; after that Swiss insurance is required. What you do now: do not buy a policy before arrival on an agent’s word — ask your canton/university in writing which equivalent-cover student policies it accepts and the exact exemption deadline, and budget for Swiss compulsory insurance from month one until exemption is granted in writing. The premium amount was not verified on an official page today, so no price is shown as fact.',
        'হ্যাঁ, থাকা শুরুর তিন মাসের মধ্যে (Federal Office of Public Health, BAG) — তবে student exemption-এর একটি পথ আছে যা পুরনো guide-এ ছিল না: EU/EFTA/UK-র বাইরের student সমতুল্য cover-এর private insurance থাকলে cantonal authority-র কাছে Swiss compulsory insurance থেকে exemption চাইতে পারেন, তিন বছরের জন্য, আরও তিন বছর বাড়ানো যায়; তারপর Swiss insurance লাগবেই। আপনি এখন যা করবেন: agent-এর কথায় পৌঁছানোর আগে policy কিনবেন না — canton/university-কে লিখে জিজ্ঞাসা করুন কোন সমতুল্য-cover student policy তারা নেয় আর exemption-এর সঠিক deadline কী, এবং লিখিত exemption না পাওয়া পর্যন্ত প্রথম মাস থেকেই Swiss compulsory insurance-এর বাজেট রাখুন। Premium-এর অঙ্ক আজ official page-এ যাচাই হয়নি, তাই কোনো দাম fact হিসেবে দেখানো হয়নি।',
      ),
    ],
    [CH_BAG_HEALTH_INSURANCE, CH_BAG_STUDENTS],
    { allDegrees: true },
  );

const work = (id: string) =>
  qa(
    id,
    b('Can you work while studying in Switzerland, and how many hours?', 'Switzerland-এ পড়ার পাশাপাশি কাজ করা যায় কি, আর কত ঘণ্টা?'),
    [
      b(
        'Yes, but not immediately. SEM’s own FAQ states that non-EU/EFTA students may take up a supplementary activity, subject to cantonal approval, beginning no sooner than six months after the start of their course, for a maximum of 15 hours a week outside of the holidays. Your university must first confirm that the work is compatible with your studies and will not delay completion, and your employer (not you) must submit the work-permit application to the competent cantonal authority. Holiday work above 15 hours is cantonal (Geneva states 40 hours/week in university holidays) — get your canton’s rule in writing before accepting a holiday job, and ask your university whether a compulsory internship is treated differently.',
        'হ্যাঁ, কিন্তু তাৎক্ষণিকভাবে না — প্রথম ছয় মাস কাজের আয়ের ওপর বাজেট করবেন না। SEM-র নিজের FAQ বলে non-EU/EFTA student-রা একটি supplementary activity নিতে পারেন, cantonal অনুমোদন সাপেক্ষে, কোর্স শুরুর অন্তত ছয় মাস পর থেকে, ছুটির বাইরে সপ্তাহে সর্বোচ্চ 15 ঘণ্টার জন্য। আপনার university-কে প্রথমে নিশ্চিত করতে হবে কাজটি আপনার পড়ার সাথে সামঞ্জস্যপূর্ণ আর পড়া শেষ হতে দেরি করাবে না, আর আপনার employer-কে (আপনাকে না) সংশ্লিষ্ট cantonal authority-তে work-permit application জমা দিতে হবে। ছুটিতে 15 ঘণ্টার বেশি কাজ canton অনুযায়ী (Geneva university ছুটিতে সপ্তাহে 40 ঘণ্টা বলে) — ছুটির job নেওয়ার আগে canton-এর নিয়ম লিখিতভাবে নিন, আর compulsory internship আলাদাভাবে ধরা হয় কিনা university-কে জিজ্ঞাসা করুন।',
      ),
    ],
    [CH_SEM_WORK_FAQ, CH_GE_STUDENT_FAQ],
    { allDegrees: true },
  );

const after = (id: string) =>
  qa(
    id,
    b('Can you stay in Switzerland to look for work after graduating?', 'পড়া শেষে কাজ খোঁজার জন্য Switzerland-এ থাকা যায়?'),
    [
      b(
        'Yes. SEM’s own FAQ confirms that third-country nationals who graduate from a Swiss higher-education institution have a six-month period from the end of their course or training to look for a job that matches their qualifications; in derogation of the usual precedence given to Swiss and EU/EFTA workers, they may be admitted if the work represents an overriding scientific or economic interest. ETH Zurich’s own page for its students describes this as extending your residence permit for up to 6 months for job-seeking purposes, counted from the date of graduation (not from your permit’s expiry date) — a university-specific figure (ETH asks for CHF 10,500 in your bank account as financial proof for its own 6-month extension; apply before your current permit expires — graduating three months ago leaves only three months). This is a job-search stay, not an open work permit: a job must still represent an overriding scientific or economic interest. What you do now: in your final semester, ask your cantonal migration office in writing what funds, housing proof and work rights apply during the six months.',
        'হ্যাঁ। SEM-র নিজের FAQ নিশ্চিত করে যে একটি Swiss higher-education institution থেকে graduate হওয়া third-country নাগরিকদের কোর্স বা training শেষ হওয়ার পর তাদের যোগ্যতার সাথে মেলে এমন একটি চাকরি খোঁজার জন্য ছয় মাসের একটি সময় থাকে; Swiss আর EU/EFTA কর্মীদের দেওয়া সাধারণ precedence থেকে ব্যতিক্রম করে, কাজটি একটি overriding scientific or economic interest হলে তাদের admit করা যেতে পারে। ETH Zurich-এর নিজের student page এটাকে job-seeking purpose-এর জন্য আপনার residence permit 6 মাস পর্যন্ত বাড়ানো হিসেবে বর্ণনা করে, graduation-এর তারিখ থেকে গণনা করা হয় (আপনার permit-এর মেয়াদ শেষের তারিখ থেকে না) — একটি university-specific সংখ্যা (ETH তার নিজের 6-মাসের extension-এর জন্য financial proof হিসেবে bank account-এ CHF 10,500 চায়; বর্তমান permit শেষ হওয়ার আগেই আবেদন করুন — তিন মাস আগে graduate হলে মাত্র তিন মাস বাকি থাকে)। এটা চাকরি খোঁজার stay, open work permit নয়: চাকরিটিকে তবু overriding scientific or economic interest হতে হবে। আপনি এখন যা করবেন: শেষ semester-এ cantonal migration office-কে লিখে জিজ্ঞাসা করুন ছয় মাসে কত টাকা, থাকার কী প্রমাণ আর কাজের কী অধিকার প্রযোজ্য।',
      ),
    ],
    [CH_SEM_WORK_FAQ, CH_ETHZ_JOBSEEKING],
  );

const scholarships = (id: string) =>
  qa(
    id,
    b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'),
    [
      b(
        'The Swiss Government Excellence Scholarship (SGS, run by the Federal Commission for Scholarships for Foreign Students / FCS, also called ESKAS) is genuinely open to Bangladeshi applicants, administered through the Embassy of Switzerland in Bangladesh — but only its Research Fellowship and PhD scholarship types, for applicants who already hold a master’s degree; its Art scholarship is limited to a short list of countries that does not include Bangladesh. It pays CHF 2,450 a month for basic living expenses (not a salary) and, for non-EU/EFTA holders, covers compulsory health-insurance premiums, a one-time CHF 600 rental-deposit grant and a return-flight allowance, but it does not cover tuition or semester fees, and a Swiss academic supervisor’s letter of support is required before applying. It is not open to standalone Bachelor’s or Master’s applicants, and postdoctoral fellowships are no longer awarded from 2027/28. Timing matters: for 2027–2028 the Bangladesh deadline was 30 October 2026 (11:59 p.m. Swiss time) — already closed on 14 December 2026; decisions come by end-May 2027 and scholarships start 1 September 2027. Eligibility that cycle: master’s completed by 31 July 2027 (30 June 2027 for ETH Zurich) and born after 31 December 1991. What you do now: do not pay any agent for this closed cycle; start finding a Swiss supervisor now and plan for the next call (estimate: opening around August 2027 with a Bangladesh deadline around October 2027, based on this cycle — confirm on sbfi.admin.ch).',
        'Swiss Government Excellence Scholarship (SGS, Federal Commission for Scholarships for Foreign Students / FCS চালিত, ESKAS-ও বলা হয়) Bangladeshi আবেদনকারীদের জন্য আসলেই খোলা, Embassy of Switzerland in Bangladesh-এর মাধ্যমে পরিচালিত — কিন্তু শুধু এর Research Fellowship আর PhD scholarship ধরনের, যে আবেদনকারীদের ইতিমধ্যে একটি master\'s degree আছে তাদের জন্য; এর Art scholarship একটি ছোট দেশের তালিকায় সীমাবদ্ধ যাতে Bangladesh নেই। এটা মাসে CHF 2,450 মূল থাকা-খাওয়ার খরচের জন্য দেয় (salary না) আর, non-EU/EFTA holder-দের জন্য, compulsory health-insurance premium, একবারের CHF 600 rental-deposit grant, আর একটি return-flight allowance দেয়, কিন্তু tuition বা semester fee দেয় না, আর আবেদনের আগে একজন Swiss academic supervisor-এর একটি letter of support লাগে। এটা standalone Bachelor\'s বা Master\'s আবেদনকারীদের জন্য খোলা না, আর 2027/28 থেকে postdoctoral fellowship আর দেওয়া হয় না। সময় গুরুত্বপূর্ণ: 2027–2028-এর জন্য Bangladesh-এর deadline ছিল 30 October 2026 (রাত 11:59 Swiss time) — 14 December 2026-এ ইতিমধ্যে বন্ধ; সিদ্ধান্ত আসবে May 2027-এর শেষে আর scholarship শুরু 1 September 2027। ওই cycle-এর যোগ্যতা: 31 July 2027-এর মধ্যে master\'s শেষ (ETH Zurich-এর জন্য 30 June 2027) আর জন্ম 31 December 1991-এর পরে। আপনি এখন যা করবেন: এই বন্ধ cycle-এর জন্য কোনো agent-কে টাকা দেবেন না; এখনই Swiss supervisor খোঁজা শুরু করুন আর পরের call-এর পরিকল্পনা করুন (estimate: এই cycle-এর ধাঁচে প্রায় August 2027-এ খুলবে, Bangladesh deadline প্রায় October 2027 — sbfi.admin.ch-এ নিশ্চিত করুন)।',
      ),
    ],
    [CH_SBFI_SGS, CH_SBFI_SGS_GLANCE, CH_SBFI_SGS_ASIA_LIST],
    { status: 'partly-verified', kind: 'guidance' },
  );

// ------------------------------------------------------------------ documents

const EMBASSY = b('The Embassy of Switzerland in Bangladesh (Dhaka), which forwards your application to the cantonal authority.', 'Embassy of Switzerland in Bangladesh (Dhaka), যারা আপনার application cantonal authority-তে পাঠায়।');

export const CH_DOCUMENTS: GuideDocument[] = [
  {
    id: 'passport',
    name: b('Passport (current + previous)', 'Passport (বর্তমান + আগের)'),
    why: b('Your identity document for the visa D application and throughout your stay; the Embassy checklist asks for the current passport (valid at least 3 months beyond departure, with 2 blank pages) plus any previous passports or a police report if one is lost.', 'Visa D application-এর জন্য আর থাকার পুরো সময় আপনার পরিচয়ের document; Embassy checklist বর্তমান passport (প্রস্থানের অন্তত 3 মাস পর পর্যন্ত valid, 2টা খালি পাতা সহ) সঙ্গে আগের passport বা হারিয়ে গেলে একটি police report চায়।'),
    who: EMBASSY,
    when: b('From the application through your residence in Switzerland.', 'Application থেকে Switzerland-এ থাকার পুরো সময়।'),
    where: b('Submitted in person at the Embassy of Switzerland in Bangladesh (Dhaka), by appointment.', 'Appointment নিয়ে Embassy of Switzerland in Bangladesh (Dhaka)-এ সশরীরে জমা দিতে হয়।'),
    prepare: b('Keep it valid well beyond your intended stay; the Embassy also asks for 2 extra photocopy sets of every document.', 'প্রত্যাশিত থাকার সময়ের চেয়ে বেশ বেশি valid রাখুন; Embassy প্রতিটি document-এর 2টা অতিরিক্ত ফটোকপি সেটও চায়।'),
    groups: ['general', 'visa'],
    sources: [CH_EDA_BD_STUDENT_VISA_CHECKLIST],
  },
  {
    id: 'acceptance',
    name: b('Acceptance/confirmation letter + proof of paid tuition', 'ভর্তির acceptance/confirmation letter + tuition-র পরিশোধের প্রমাণ'),
    why: b('Proves your purpose of stay and that your school or university in Switzerland has confirmed your tuition fees are paid, with a relevant bank statement.', 'আপনার থাকার উদ্দেশ্য আর Switzerland-এর school বা university নিশ্চিত করেছে যে tuition fee পরিশোধিত, সংশ্লিষ্ট bank statement সহ প্রমাণ করে।'),
    who: b('The Swiss institution you applied to.', 'যে Swiss institution-এ আবেদন করছেন।'),
    when: b('After admission, before the visa application.', 'ভর্তির পর, visa application-এর আগে।'),
    where: b('Submitted with your visa D application at the Embassy.', 'Embassy-তে আপনার visa D application-এর সঙ্গে জমা দিতে হয়।'),
    prepare: b('Each institution sets its own admission process and fee structure, so confirm with your chosen institution how it issues this letter.', 'প্রতিটি institution নিজস্ব ভর্তি process আর fee structure ঠিক করে, তাই এই letter কীভাবে ইস্যু করে তা আপনার বাছা institution-এর সাথে নিশ্চিত করুন।'),
    groups: ['general', 'visa'],
    sources: [CH_EDA_BD_STUDENT_VISA_CHECKLIST],
  },
  {
    id: 'academic',
    name: b('Academic certificates (apostilled) + CV', 'Academic সনদ (apostilled) + CV'),
    why: b('Shows your previous education; the Embassy checklist requires all academic diplomas/certificates to be apostilled, plus a CV and proof of any past or current professional employment.', 'আগের পড়া দেখায়; Embassy checklist সব academic diploma/সনদ apostilled হতে হয়, সঙ্গে একটি CV আর আগের বা বর্তমান পেশাগত কর্মসংস্থানের প্রমাণ চায়।'),
    who: b('Your own educational institutions in Bangladesh.', 'Bangladesh-এর আপনার নিজের educational institution।'),
    when: b('With your visa application.', 'আপনার visa application-এর সঙ্গে।'),
    where: b('Submitted at the Embassy of Switzerland in Bangladesh (Dhaka).', 'Embassy of Switzerland in Bangladesh (Dhaka)-এ জমা দিতে হয়।'),
    prepare: b('Documents in Bengali must be presented with an official translation into English, German, French or Italian; for Bangladesh, ETH Zurich’s 2026/27 country table requires HSC plus admission to the desired subject at a recognised Bangladeshi university plus its reduced entrance examination (otherwise the comprehensive exam), while the University of Bern requires a first university degree of at least three years — so HSC alone is not direct entry; ask your chosen institution in writing which route applies to your HSC subjects and grades.', 'বাংলায় document-এর সাথে ইংরেজি, জার্মান, ফ্রেঞ্চ, বা ইতালিয়ান-এ official translation দিতে হয়; Bangladesh-এর জন্য ETH Zurich-এর 2026/27 দেশভিত্তিক তালিকায় HSC সঙ্গে স্বীকৃত Bangladeshi university-তে কাঙ্ক্ষিত বিষয়ে ভর্তি ও তার reduced entrance examination লাগে (নইলে comprehensive exam), আর University of Bern অন্তত তিন বছরের প্রথম university degree চায় — তাই শুধু HSC সরাসরি ভর্তি নয়; আপনার HSC-র বিষয় ও grade-এ কোন পথ প্রযোজ্য তা বাছা institution-কে লিখে জিজ্ঞাসা করুন।'),
    groups: ['general', 'program', 'bangladesh'],
    status: 'partly-verified',
    sources: [CH_EDA_BD_STUDENT_VISA_CHECKLIST],
  },
  {
    id: 'language',
    name: b('Language proficiency proof (English, German, French or Italian)', 'ভাষার দক্ষতার প্রমাণ (ইংরেজি, জার্মান, ফ্রেঞ্চ, বা ইতালিয়ান)'),
    why: b('An English test (TOEFL or IELTS) is compulsory per the Embassy’s own checklist if the programme is English-taught; if teaching is in German, French or Italian, the matching language certificate (e.g. Goethe-Zertifikat, DELF) is required instead, confirmed by the institution.', 'Programme ইংরেজি-মাধ্যম হলে Embassy-র নিজের checklist অনুযায়ী একটি ইংরেজি test (TOEFL বা IELTS) বাধ্যতামূলক; জার্মান, ফ্রেঞ্চ, বা ইতালিয়ান-এ পড়ানো হলে, তার পরিবর্তে মিলে যাওয়া ভাষার সনদ (যেমন Goethe-Zertifikat, DELF) লাগে, institution নিশ্চিত করে।'),
    who: b('The institution/programme you apply to.', 'যে institution/programme-এ আবেদন করছেন।'),
    when: b('With the application; at ETH Zurich a German-language certificate must be submitted by the 31 March application deadline for Bachelor’s applicants.', 'Application-এর সঙ্গে; ETH Zurich-এ Bachelor\'s আবেদনকারীদের জন্য 31 March application deadline-এর মধ্যে একটি German-language সনদ জমা দিতে হয়।'),
    where: b('Uploaded to the institution’s own application system and shown to the Embassy.', 'Institution-এর নিজস্ব application system-এ upload করতে হয় আর Embassy-কে দেখাতে হয়।'),
    prepare: b('Students who have received a Swiss Federal Government scholarship (e.g. SGS) do not have to provide a language test, per the Dhaka Embassy checklist.', 'Dhaka Embassy checklist অনুযায়ী যারা Swiss Federal Government scholarship (যেমন SGS) পেয়েছেন তাদের ভাষার test দিতে হয় না।'),
    groups: ['program', 'visa'],
    sources: [CH_EDA_BD_STUDENT_VISA_CHECKLIST, CH_UZH_LANGUAGE_REQUIREMENTS],
  },
  {
    id: 'funds',
    name: b('Proof of financial resources', 'Financial resources-র প্রমাণ'),
    why: b('Embassy requirement: a sponsor’s written declaration (parent, scholarship, etc.) taking responsibility for all costs, six months of bank-account statements, a bank balance letter, proof of the relationship with the sponsor, and three years of tax-return acknowledgement receipts (for both applicant and sponsor).', 'Embassy-র শর্ত: একজন sponsor-এর (parent, scholarship, ইত্যাদি) সব খরচের দায়িত্ব নেওয়ার একটি লিখিত ঘোষণা, ছয় মাসের bank-account statement, একটি bank balance letter, sponsor-এর সাথে সম্পর্কের প্রমাণ, আর (আবেদনকারী ও sponsor দুজনের) তিন বছরের tax-return acknowledgement receipt।'),
    who: EMBASSY,
    when: b('With the visa application, and again whenever the permit is extended.', 'Visa application-এর সঙ্গে, আর permit বাড়ানোর সময় আবার।'),
    where: b('Submitted at the Embassy of Switzerland in Bangladesh (Dhaka).', 'Embassy of Switzerland in Bangladesh (Dhaka)-এ জমা দিতে হয়।'),
    prepare: b('Cantonal amounts verified 14 December 2026: Zurich CHF 21,000/year in your own name at a FINMA-listed bank (parents’ statements not accepted there); Geneva CHF 20,000/year or CHF 2,500/month. Vaud’s non-EU figure was not confirmed today — ask EPFL/canton in writing before preparing statements.', '14 December 2026-এ যাচাই করা cantonal অঙ্ক: Zurich বছরে CHF 21,000 নিজের নামে FINMA-তালিকাভুক্ত bank-এ (সেখানে বাবা-মায়ের statement চলবে না); Geneva বছরে CHF 20,000 বা মাসে CHF 2,500। Vaud-এর non-EU অঙ্ক আজ নিশ্চিত হয়নি — statement তৈরি করার আগে EPFL/canton-কে লিখে জিজ্ঞাসা করুন।'),
    groups: ['visa', 'bangladesh'],
    status: 'partly-verified',
    sources: [CH_UZH_VISA_GUIDELINES, CH_GE_STUDENT_FAQ, CH_EDA_BD_CHECKLIST_2026],
  },
  {
    id: 'police-clearance',
    name: b('Police clearance certificate', 'Police clearance certificate (পুলিশি ছাড়পত্র)'),
    why: b('Embassy requirement: a recent police clearance certificate, maximum six months old on the day of submission.', 'Embassy-র শর্ত: জমা দেওয়ার দিনে সর্বোচ্চ ছয় মাস পুরনো একটি recent police clearance certificate।'),
    who: b('Bangladeshi police authorities.', 'Bangladesh-এর police authority।'),
    when: b('With the visa application.', 'Visa application-এর সঙ্গে।'),
    where: b('Submitted at the Embassy of Switzerland in Bangladesh (Dhaka).', 'Embassy of Switzerland in Bangladesh (Dhaka)-এ জমা দিতে হয়।'),
    prepare: b('Apply for it early, since it must not be older than six months by the time you submit your visa application.', 'তাড়াতাড়ি আবেদন করুন, কারণ visa application জমা দেওয়ার সময় এটা ছয় মাসের বেশি পুরনো হতে পারবে না।'),
    groups: ['visa', 'bangladesh'],
    sources: [CH_EDA_BD_STUDENT_VISA_CHECKLIST],
  },
  {
    id: 'insurance',
    name: b('Health insurance registration', 'Health insurance-এর registration'),
    why: b('Compulsory by Swiss federal law (Federal Office of Public Health): you must take out health insurance within three months of taking up residence in Switzerland.', 'Swiss federal আইন (Federal Office of Public Health) অনুযায়ী বাধ্যতামূলক: Switzerland-এ থাকা শুরু করার তিন মাসের মধ্যে health insurance নিতে হবে।'),
    who: b('A Swiss health insurer (Krankenkasse) of your choice.', 'আপনার পছন্দের একটি Swiss health insurer (Krankenkasse)।'),
    when: b('Within three months of taking up residence in Switzerland.', 'Switzerland-এ থাকা শুরুর তিন মাসের মধ্যে।'),
    where: b('Registered directly with the chosen insurer after arrival; kept as proof for the commune/canton.', 'পৌঁছানোর পর সরাসরি বাছা insurer-এর সাথে register করতে হয়; commune/canton-এর জন্য প্রমাণ হিসেবে রাখতে হয়।'),
    prepare: b('BAG: non-EU/EFTA/UK students with equivalent private cover may apply to the canton for exemption (3 years + 3 years); until granted in writing, budget for Swiss compulsory insurance from month one. Premium not verified today.', 'BAG: সমতুল্য private cover থাকলে non-EU/EFTA/UK student canton-এর কাছে exemption চাইতে পারেন (3 বছর + 3 বছর); লিখিতভাবে না পাওয়া পর্যন্ত প্রথম মাস থেকেই Swiss compulsory insurance-এর বাজেট রাখুন। Premium আজ যাচাই হয়নি।'),
    groups: ['visa', 'arrival'],
    sources: [CH_BAG_HEALTH_INSURANCE],
  },
  {
    id: 'registration',
    name: b('Residents’ registration (commune)', 'Residents’ registration (commune, বসবাসের নিবন্ধন)'),
    why: b('The Dhaka Embassy checklist states you must register with the residents’ registration office no later than 14 days after your entry into Switzerland.', 'Dhaka Embassy checklist বলে Switzerland-এ প্রবেশের 14 দিনের মধ্যে residents’ registration office-এ register করতে হবে।'),
    who: b('Your local commune registration office in Switzerland.', 'Switzerland-এ আপনার স্থানীয় commune registration office।'),
    when: b('Within 14 days of arrival.', 'পৌঁছানোর 14 দিনের মধ্যে।'),
    where: b('At the commune office covering your Swiss address.', 'আপনার Swiss address-এর commune office-এ।'),
    prepare: b('Bring your passport, visa and acceptance letter; this registration is also usually needed before you can open a bank account or take out health insurance.', 'Passport, visa, আর acceptance letter সাথে নিয়ে যান; bank account খোলা বা health insurance নেওয়ার আগেও সাধারণত এই registration লাগে।'),
    groups: ['arrival'],
    sources: [CH_EDA_BD_STUDENT_VISA_CHECKLIST],
  },
];

// ------------------------------------------------------------------ costs (CHF, never converted)

const UZH_SURCHARGE_BACHELOR: GuideCost = { id: 'application-fee', label: b('University application fee (example: UZH, foreign qualification)', 'University application fee (উদাহরণ: UZH, বিদেশি যোগ্যতা)'), value: b('CHF 150 for Bachelor’s/Master’s applicants with a foreign qualification (from 1 January 2025), vs CHF 100 for others, at the University of Zurich', 'University of Zurich-এ বিদেশি যোগ্যতাসম্পন্ন Bachelor\'s/Master\'s আবেদনকারীদের জন্য CHF 150 (1 January 2025 থেকে), অন্যদের জন্য CHF 100'), amount: { value: 150, currency: 'CHF', period: 'one-time' }, source: CH_UZH_FEES };
const ETHZ_APPLICATION_FEE: GuideCost = { id: 'ethz-application-fee', label: b('University application fee (example: ETH Zurich, non-Swiss certificate)', 'University application fee (উদাহরণ: ETH Zurich, non-Swiss সনদ)'), value: b('CHF 150 for applicants with a non-Swiss matriculation certificate, vs CHF 50 for Swiss certificates, at ETH Zurich', 'ETH Zurich-এ non-Swiss matriculation সনদসম্পন্ন আবেদনকারীদের জন্য CHF 150, Swiss সনদের জন্য CHF 50'), amount: { value: 150, currency: 'CHF', period: 'one-time' }, source: CH_ETHZ_FEES_PDF };
const FUNDS_TO_SHOW: GuideCost = { id: 'funds-amount', label: b('Money to show for the permit (proof, not a fee)', 'Permit-এর জন্য দেখানোর টাকা (প্রমাণ, fee নয়)'), value: b('Zurich: CHF 21,000/year in your own name at a FINMA-listed bank (parents’ statements not accepted). Geneva: CHF 20,000/year or CHF 2,500/month. Vaud (EPFL) non-EU amount not confirmed 14 December 2026 — ask in writing. Dhaka Embassy also asks sponsor declaration, 6 months statements, 3 years tax returns.', 'Zurich: বছরে CHF 21,000 নিজের নামে FINMA-তালিকাভুক্ত bank-এ (বাবা-মায়ের statement চলবে না)। Geneva: বছরে CHF 20,000 বা মাসে CHF 2,500। Vaud (EPFL) non-EU অঙ্ক 14 December 2026-এ নিশ্চিত হয়নি — লিখে জিজ্ঞাসা করুন। Dhaka Embassy sponsor declaration, 6 মাসের statement, 3 বছরের tax return-ও চায়।'), amount: { value: 20000, max: 21000, currency: 'CHF', period: 'year' }, status: 'partly-verified', source: CH_UZH_VISA_GUIDELINES };
const TUITION_EXAMPLE: GuideCost = { id: 'tuition-example', label: b('Tuition per semester, foreign students 2026/27 (swissuniversities)', 'সেমিস্টারে tuition, বিদেশি student 2026/27 (swissuniversities)'), value: b('ETH Zurich/EPFL CHF 2,190 (+ compulsory CHF 74 / CHF 25–50); UZH Bachelor CHF 1,220, Master CHF 820 (+ CHF 59); University of Geneva CHF 435 + CHF 65 = CHF 500 total. One-time application fees: CHF 150 foreign qualification at ETH/EPFL/UZH, CHF 65 at Geneva.', 'ETH Zurich/EPFL CHF 2,190 (+ compulsory CHF 74 / CHF 25–50); UZH Bachelor CHF 1,220, Master CHF 820 (+ CHF 59); University of Geneva CHF 435 + CHF 65 = মোট CHF 500। একবারের application fee: ETH/EPFL/UZH-এ বিদেশি যোগ্যতায় CHF 150, Geneva-তে CHF 65।'), amount: { value: 500, max: 2190, currency: 'CHF', period: 'semester' }, source: CH_SWISSUNI_TUITION };
const LIVING_ESTIMATE: GuideCost = { id: 'living', label: b('Living + study costs, Zurich (university estimate, not a bill)', 'থাকা-খাওয়া + পড়ার খরচ, Zurich (university estimate, bill নয়)'), value: b('ETH Zurich recommends calculating CHF 20,000–26,000 per year for average student living and study costs (its page still quotes the CHF 804/semester simple-fee bill). A foreign student paying the threefold fee adds about CHF 2,920/year in tuition difference. Rent, insurance premium and lifestyle decide your real figure.', 'ETH Zurich গড় student-এর থাকা-খাওয়া ও পড়ার খরচে বছরে CHF 20,000–26,000 হিসাব করতে বলে (এর page-এ এখনো CHF 804/semester simple-fee bill-এর কথা আছে)। Threefold fee দেওয়া বিদেশি student-এর tuition পার্থক্য বছরে প্রায় CHF 2,920 বেশি। আসল অঙ্ক ঠিক করবে ভাড়া, insurance premium আর জীবনযাপন।'), status: 'partly-verified', source: CH_ETHZ_FINANCIAL };
const FIRST_YEAR: GuideCost = { id: 'first-year-total', label: b('First year total, ETH Zurich example (estimate)', 'প্রথম বছর মোট, ETH Zurich উদাহরণ (estimate)'), value: b('Estimate: ETH living+study CHF 20,000–26,000 + threefold-tuition difference about CHF 2,920 + application CHF 150 + Zurich permit/authorisation/registration about CHF 279 = about CHF 23,349–29,349. Excluded/unknown: flight, rental deposit, health-insurance premium if not inside your living figure, entrance-exam fees. Showing CHF 21,000 is proof of funds, not an extra charge added to it.', 'Estimate: ETH থাকা-খাওয়া+পড়া CHF 20,000–26,000 + threefold-tuition পার্থক্য প্রায় CHF 2,920 + application CHF 150 + Zurich permit/অনুমোদন/registration প্রায় CHF 279 = প্রায় CHF 23,349–29,349। বাইরে/অজানা: বিমান, বাসার deposit, থাকার অঙ্কে না থাকলে health-insurance premium, entrance-exam fee। CHF 21,000 দেখানো টাকার প্রমাণ, এর ওপরে বাড়তি চার্জ নয়।'), status: 'partly-verified', source: CH_ETHZ_FINANCIAL };
const UNVERIFIED: GuideCost[] = [FUNDS_TO_SHOW, LIVING_ESTIMATE, FIRST_YEAR];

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
        [b('The examples below — ETH Zurich, EPFL, the University of Zurich and the University of Geneva — are listed alphabetically, not ordered by quality. Switzerland’s two federal institutes of technology (ETH Zurich, EPFL) set a flat federal fee structure with a higher rate for most foreign students since autumn 2025, while cantonal universities like Zurich and Geneva set their own structures; teaching language, tuition, deadlines and requirements differ at each one, so check the official page.', 'নিচের উদাহরণ — ETH Zurich, EPFL, University of Zurich, আর University of Geneva — বর্ণানুক্রমে, মান অনুযায়ী নয়। Switzerland-এর দুটি federal institute of technology (ETH Zurich, EPFL) একটি flat federal fee structure ঠিক করে, 2025 autumn থেকে অধিকাংশ বিদেশি student-এর জন্য বেশি rate সহ, যখন Zurich আর Geneva-র মতো cantonal university নিজস্ব structure ঠিক করে; পড়ানোর ভাষা, tuition, deadline, আর শর্ত প্রতিটিতে আলাদা, তাই official page দেখুন।')], [CH_ETHZ_TUITION]),
      { embed: 'universities' as const },
    ],
  },
  { id: 'work', title: b('Working while studying', 'পড়ার সময় কাজ'), items: [work('work'), insurance('insurance')] },
  { id: 'visa', title: b('Student visa and permit', 'Student visa আর permit'), items: [visaRequired('visa-required'), visaProcess('visa-process'), funds('funds')] },
];

// ------------------------------------------------------------------ Bachelor's

const BACHELORS: DegreeGuide = {
  level: 'bachelors',
  card: b('Mostly German/French-taught · apply via the institution’s own system · visa D process ≈ 2–3 months', 'অধিকাংশ German/French-মাধ্যম · institution-এর নিজস্ব system-এ আবেদন · visa D process ≈ 2–3 মাস'),
  intro: b(
    "An English-taught Bachelor's is rare in Switzerland: ETH Zurich's Bachelor's programmes require German (certificate due by the 31 March application deadline), and EPFL's require French at CEFR level B2. HSC alone is not direct entry: ETH Zurich’s 2026/27 Bangladesh table requires HSC plus admission to the desired subject at a recognised Bangladeshi university plus its reduced entrance examination (otherwise the comprehensive exam), EPFL routes non-EU/EFTA/UK certificates through its entrance examination, and the University of Bern requires a first university degree of at least three years. As a Bangladeshi applicant you need a national visa D plus a cantonal residence permit for study, applied for at the Embassy of Switzerland in Bangladesh (Dhaka), which the Embassy's own checklist says takes about three months.",
    "Switzerland-এ ইংরেজি-মাধ্যম Bachelor's বিরল: ETH Zurich-এর Bachelor's programme জার্মান চায় (31 March application deadline-এর মধ্যে সনদ), আর EPFL-এর CEFR level B2 ফ্রেঞ্চ চায়। শুধু HSC সরাসরি ভর্তি নয়: ETH Zurich-এর 2026/27 Bangladesh তালিকায় HSC সঙ্গে স্বীকৃত Bangladeshi university-তে কাঙ্ক্ষিত বিষয়ে ভর্তি ও তার reduced entrance examination লাগে (নইলে comprehensive exam), EPFL non-EU/EFTA/UK সনদকে তার entrance examination দিয়ে নেয়, আর University of Bern অন্তত তিন বছরের প্রথম university degree চায়। Bangladeshi আবেদনকারী হিসেবে একটি national visa D সঙ্গে পড়ার জন্য একটি cantonal residence permit লাগে, Embassy of Switzerland in Bangladesh (Dhaka)-এ আবেদন করা হয়, যা Embassy-র নিজের checklist অনুযায়ী প্রায় তিন মাস লাগে।",
  ),
  costs: { official: [TUITION_EXAMPLE, ETHZ_APPLICATION_FEE, UZH_SURCHARGE_BACHELOR], estimates: [...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Most asked: requirements and HSC', 'সবচেয়ে বেশি জিজ্ঞাসা: শর্ত আর HSC'),
      items: [
        qa(
          'requirements',
          b("What do you need to study a Bachelor's in Switzerland from Bangladesh?", "Bangladesh থেকে Switzerland-এ Bachelor's পড়তে কী কী লাগে?"),
          [b('A secondary-school certificate your chosen institution assesses for country-specific equivalence, the language proficiency the programme is taught in (German for ETH Zurich, French at B2 for EPFL, or an institution’s own English requirement where offered), an application submitted through the institution’s own system by its deadline, and — because Bangladesh is not an EU/EFTA country — a national visa D and cantonal residence permit applied for at the Embassy of Switzerland in Bangladesh.', 'আপনার বাছা institution country-specific সমতুল্যতার জন্য মূল্যায়ন করে এমন একটি secondary-school সনদ, programme যে ভাষায় পড়ানো হয় তার দক্ষতা (ETH Zurich-এর জন্য জার্মান, EPFL-এর জন্য B2-তে ফ্রেঞ্চ, বা offer করা হলে institution-এর নিজস্ব ইংরেজি শর্ত), institution-এর নিজস্ব system-এর মাধ্যমে deadline-এর মধ্যে একটি application, আর — Bangladesh EU/EFTA দেশ না হওয়ায় — Embassy of Switzerland in Bangladesh-এ আবেদন করা একটি national visa D আর cantonal residence permit।'), CHECK_UNI],
          [CH_ETHZ_BACHELOR_APPLY, CH_EPFL_BACHELOR_ADMISSION, CH_EDA_BD_STUDENT_VISA_CHECKLIST],
          { status: 'partly-verified' },
        ),
        qa(
          'hsc',
          b('Can you go straight into a Bachelor’s after HSC?', 'HSC শেষ করে কি সরাসরি Bachelor\'s-এ যাওয়া যায়?'),
          [b('No — not directly, on the official tables read 14 December 2026. ETH Zurich (2026/27, Bangladesh): HSC + certificate of university admission in the desired subject from a recognised Bangladeshi university + reduced ETH entrance examination; otherwise the comprehensive entrance examination. EPFL: certificates from outside EU/EFTA/UK go through the EPFL entrance examination (French B2 required, C1 recommended; first-year places capped at 3,000 since 2025, exam passers guaranteed a place). University of Bern (2026/27, Bangladesh): a first university degree, minimum three years full-time. UZH/UNIGE Bangladesh-specific HSC rules were not confirmed today. What you do now: before paying any fee, email your chosen institution exactly: "With a Bangladeshi HSC in [subjects, GPA/year], can I enter Bachelor’s directly, or do I need Bangladeshi university admission, an entrance/ECUS exam, or a completed degree first — and what German/French level and certificate deadline apply?"', 'না — সরাসরি নয়, 14 December 2026-এ পড়া official তালিকা অনুযায়ী। ETH Zurich (2026/27, Bangladesh): HSC + স্বীকৃত Bangladeshi university থেকে কাঙ্ক্ষিত বিষয়ে university admission-এর সনদ + reduced ETH entrance examination; নইলে comprehensive entrance examination। EPFL: EU/EFTA/UK-র বাইরের সনদ EPFL entrance examination দিয়ে যায় (French B2 লাগে, C1 সুপারিশ; 2025 থেকে প্রথম বছরের জায়গা 3,000-এ সীমাবদ্ধ, exam পাস করলে জায়গা নিশ্চিত)। University of Bern (2026/27, Bangladesh): প্রথম university degree, অন্তত তিন বছর full-time। UZH/UNIGE-র Bangladesh-নির্দিষ্ট HSC নিয়ম আজ নিশ্চিত হয়নি। আপনি এখন যা করবেন: কোনো fee দেওয়ার আগে বাছা institution-কে email করে হুবহু জিজ্ঞাসা করুন: "Bangladeshi HSC [বিষয়, GPA/বছর] দিয়ে কি সরাসরি Bachelor’s-এ ঢুকতে পারব, নাকি আগে Bangladeshi university admission, entrance/ECUS exam, বা সম্পূর্ণ degree লাগবে — আর German/French কোন level ও certificate deadline প্রযোজ্য?"')],
          [CH_ETHZ_ADMISSION_BD, CH_EPFL_BACHELOR_ADMISSION, CH_UNIBE_ADMISSION_BD],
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
          [b('ETH Zurich’s application period for applicants with a non-Swiss matriculation certificate runs 1 December to 31 March (23:59 CET) for an Autumn Semester start — Bachelor’s studies there start only in Autumn. EPFL’s Bachelor’s admission criteria are assessed on an ongoing basis per the admission page read for this guide, with B2-level French required unless you completed upper-secondary education in French. For Autumn 2027, UZH visa-requiring applicants apply 1 January–28 February 2027 and UNIGE foreign-diploma candidates by 28 February 2027. Each institution otherwise runs its own online application system.', 'ETH Zurich-এ non-Swiss matriculation সনদসম্পন্ন আবেদনকারীদের জন্য application period 1 December থেকে 31 March (23:59 CET) পর্যন্ত চলে একটি Autumn Semester শুরুর জন্য — সেখানে Bachelor\'s পড়া শুধু Autumn-এ শুরু হয়। এই guide-এর জন্য পড়া admission page অনুযায়ী EPFL-এর Bachelor\'s ভর্তির শর্ত চলমান ভিত্তিতে মূল্যায়ন করা হয়, French-এ upper-secondary শিক্ষা না নিয়ে থাকলে B2-level ফ্রেঞ্চ লাগে। Autumn 2027-এর জন্য UZH-তে visa-প্রয়োজন আবেদনকারী 1 January–28 February 2027 আবেদন করেন আর UNIGE-তে বিদেশি-diploma প্রার্থীদের deadline 28 February 2027। প্রতিটি institution অন্যথায় নিজস্ব online application system চালায়।')],
          [CH_ETHZ_BACHELOR_APPLY, CH_EPFL_BACHELOR_ADMISSION, CH_UZH_DEADLINES],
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
          b('Is Swiss Bachelor’s study available in English?', 'Swiss Bachelor\'s পড়া ইংরেজিতে পাওয়া যায়?'),
          [b('Plan on German or French, not English: ETH Zurich Bachelor’s are mainly German (C1-level certificate by 31 March) and UZH Bachelor’s are mainly German at C1; ETH Zurich requires a German-language certificate for Bachelor’s admission (due by the 31 March deadline), and EPFL requires CEFR B2 French for its Bachelor’s programmes — English-taught Bachelor’s study is rare. English-taught Bachelor’s options exist at some Swiss institutions (e.g. some private universities, or specific programmes at other public universities), but none was confirmed and itemized for this guide — check each institution’s own programme list.', 'English নয়, German বা French ধরে পরিকল্পনা করুন: ETH Zurich Bachelor\'s মূলত German (31 March-এর মধ্যে C1-level সনদ) আর UZH Bachelor\'s মূলত C1 German; ETH Zurich Bachelor\'s ভর্তির জন্য একটি German-language সনদ চায় (31 March deadline-এর মধ্যে), আর EPFL তার Bachelor\'s programme-এর জন্য CEFR B2 ফ্রেঞ্চ চায় — ইংরেজি-মাধ্যম Bachelor\'s পড়া বিরল। কিছু Swiss institution-এ (যেমন কিছু private university, বা অন্য public university-র নির্দিষ্ট programme) ইংরেজি-মাধ্যম Bachelor\'s option আছে, কিন্তু এই guide-এর জন্য কোনোটা নিশ্চিত বা তালিকাভুক্ত হয়নি — প্রতিটি institution-এর নিজস্ব programme তালিকা দেখুন।')],
          [CH_ETHZ_BACHELOR_APPLY, CH_EPFL_BACHELOR_ADMISSION, CH_UZH_LANGUAGE_REQUIREMENTS],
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
          b("How much is a Bachelor's in Switzerland?", "Switzerland-এ Bachelor's-এ খরচ কত?"),
          [b('Switzerland’s public-university tuition is comparatively low even for international students, but it varies by institution and changed recently for some. ETH Zurich and EPFL charge the same official rate to all students — CHF 730/semester for students who qualify for the simple-fee group, and CHF 2,190/semester for everyone else (including most foreign Bachelor’s students who did not hold Swiss residence before their studies), a rate that tripled from autumn 2025. The University of Zurich charges a CHF 720/semester base fee plus a CHF 500/semester surcharge for foreign Bachelor’s students (CHF 100/semester for Master’s/PhD). The University of Geneva’s own fee page states a flat CHF 500/semester for everyone, with no separate foreign-student surcharge confirmed on the page read for this guide.', 'Switzerland-এর public-university tuition international student-দের জন্যও তুলনামূলকভাবে কম, কিন্তু institution অনুযায়ী আলাদা আর কিছুর জন্য সম্প্রতি বদলেছে। ETH Zurich আর EPFL সব student-কে একই official rate চার্জ করে — simple-fee group-এর জন্য যোগ্য student-দের জন্য CHF 730/semester, আর বাকি সবার জন্য (পড়ার আগে Swiss residence না থাকা অধিকাংশ বিদেশি Bachelor\'s student-সহ) CHF 2,190/semester, একটি rate যা 2025 autumn থেকে তিনগুণ হয়েছে। University of Zurich একটি CHF 720/semester base fee সঙ্গে বিদেশি Bachelor\'s student-দের জন্য CHF 500/semester surcharge চার্জ করে (Master\'s/PhD-র জন্য CHF 100/semester)। University of Geneva-র নিজের fee page সবার জন্য একটি flat CHF 500/semester বলে, এই guide-এর জন্য পড়া page-এ আলাদা বিদেশি-student surcharge নিশ্চিত হয়নি।'), CHECK_UNI],
          [CH_ETHZ_TUITION, CH_UZH_FEES, CH_UNIGE_FEES],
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
  card: b('A relevant Bachelor’s needed · several programmes taught in English · visa D process ≈ 2–3 months', 'সম্পর্কিত Bachelor\'s লাগে · কয়েকটি programme ইংরেজিতে পড়ানো হয় · visa D process ≈ 2–3 মাস'),
  intro: b(
    "Master's study is where Switzerland offers genuinely English-taught options for Bangladeshi applicants: EPFL's Master's programmes (e.g. Computer Science) are taught entirely in English, with English certificates welcomed but not required, and other institutions offer specific English-taught Master's programmes too. You need a Bachelor's degree (or equivalent) from a field related to the programme; EPFL allows only one Master's application per academic year, with deadlines of 15 December or 31 March. As a Bangladeshi applicant you need a national visa D and cantonal residence permit once admitted.",
    "Master's পড়া সেই স্তর যেখানে Switzerland Bangladeshi আবেদনকারীদের জন্য আসলেই ইংরেজি-মাধ্যম option দেয়: EPFL-এর Master's programme (যেমন Computer Science) সম্পূর্ণ ইংরেজিতে পড়ানো হয়, ইংরেজি সনদ স্বাগত কিন্তু আবশ্যক না, আর অন্য institution-এও নির্দিষ্ট ইংরেজি-মাধ্যম Master's programme আছে। Programme-এর সাথে সম্পর্কিত একটি field থেকে একটি Bachelor's degree (বা সমতুল্য) লাগে; EPFL প্রতি academic year-এ শুধু একটি Master's application অনুমতি দেয়, 15 December বা 31 March deadline সহ। Bangladeshi আবেদনকারী হিসেবে ভর্তি হলে একটি national visa D আর cantonal residence permit লাগে।",
  ),
  costs: { official: [TUITION_EXAMPLE, ETHZ_APPLICATION_FEE], estimates: [...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'bachelor',
          b("What do you need for a Master's in Switzerland?", "Switzerland-এ Master's-এ কী লাগে?"),
          [b('A Bachelor’s degree (or equivalent) from a university, in a field related to the Master’s programme. EPFL explicitly allows anyone holding a Bachelor’s degree from a university to apply, but only for one programme per academic year; other institutions set their own faculty-level academic admission requirements (sometimes a minimum overall grade, a letter of motivation, or extra coursework up to 60 ECTS). How a Bangladeshi Bachelor’s degree’s grading scale is specifically assessed was not confirmed on an official page for this guide.', 'একটি university-র একটি Bachelor\'s degree (বা সমতুল্য), Master\'s programme-এর সাথে সম্পর্কিত একটি field-এ। EPFL স্পষ্টভাবে একটি university-র Bachelor\'s degree থাকা কাউকে আবেদন করার অনুমতি দেয়, কিন্তু প্রতি academic year-এ শুধু একটি programme-এর জন্য; অন্য institution নিজস্ব faculty-level academic ভর্তির শর্ত ঠিক করে (কখনো একটি ন্যূনতম overall grade, একটি motivation letter, বা 60 ECTS পর্যন্ত অতিরিক্ত coursework)। একটি Bangladeshi Bachelor\'s degree-র grading scale নির্দিষ্টভাবে কীভাবে মূল্যায়ন করা হয়, এই guide-এর জন্য কোনো official page-এ নিশ্চিত হয়নি।')],
          [CH_EPFL_MASTER_ADMISSION, CH_UZH_MASTER_ADMISSION],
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
          [b('EPFL’s Master’s application is entirely online, in French or English, open from mid-November to 15 December or from 16 December to 31 March (you choose either window); decisions follow by late March or mid-June respectively. The application fee is CHF 150 for a foreign Bachelor’s degree holder. The University of Zurich generally takes up to three months to check a complete application dossier against academic admission requirements. ETH Zurich is the trap: for Autumn 2027, applicants with a Bachelor’s from outside Switzerland had only 1–30 November 2026 (closed by 14 December 2026; the April 2027 window is Swiss Bachelor’s only, no spring entry) — plan on November 2027 for Autumn 2028 (estimate from this cycle). UZH visa applicants: 1 January–28 February 2027; UNIGE foreign Bachelor’s: by 28 February 2027; EPFL visa applicants should use 15 December, not 31 March.', 'EPFL-এর Master\'s application সম্পূর্ণ অনলাইনে, ফ্রেঞ্চ বা ইংরেজিতে, mid-November থেকে 15 December বা 16 December থেকে 31 March পর্যন্ত খোলা (দুটোর একটি বাছতে পারেন); সিদ্ধান্ত আসে late March বা mid-June-এ। একটি বিদেশি Bachelor\'s degree holder-এর জন্য application fee CHF 150। University of Zurich সাধারণত একটি সম্পূর্ণ application dossier academic ভর্তির শর্তের বিপরীতে চেক করতে তিন মাস পর্যন্ত সময় নেয়। ETH Zurich-ই ফাঁদ: Autumn 2027-এর জন্য Switzerland-এর বাইরের Bachelor’s থাকা আবেদনকারীদের শুধু 1–30 November 2026 ছিল (14 December 2026-এ বন্ধ; April 2027 window শুধু Swiss Bachelor’s-এর, spring entry নেই) — Autumn 2028-এর জন্য November 2027 ধরে পরিকল্পনা করুন (এই cycle থেকে estimate)। UZH visa আবেদনকারী: 1 January–28 February 2027; UNIGE বিদেশি Bachelor’s: 28 February 2027-এর মধ্যে; EPFL visa আবেদনকারীদের 31 March নয়, 15 December ব্যবহার করা উচিত।')],
          [CH_EPFL_MASTER_ONLINE_APPLY, CH_UZH_MASTER_ADMISSION, CH_ETHZ_MASTER_DATES, CH_UZH_DEADLINES],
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
          [b('Not a single national minimum — set per institution and programme. The University of Zurich’s own language-requirements page states IELTS Academic 7.0 overall (minimum 6.5 in Speaking and Writing) for English-taught study programmes, or TOEFL iBT 100 (for test dates before 21 January 2026; a new scale applies from that date), C1 Advanced grade B, or C2 Proficiency. EPFL’s Master’s in Computer Science states English certificates (TOEFL, IELTS) are welcomed but not required, since strong English skills are simply expected given the programme is taught entirely in English — always check your own programme.', 'একক জাতীয় ন্যূনতম না — institution আর programme অনুযায়ী ঠিক হয়। University of Zurich-এর নিজের language-requirements page ইংরেজি-মাধ্যম study programme-এর জন্য IELTS Academic 7.0 overall (Speaking আর Writing-এ ন্যূনতম 6.5) বলে, বা TOEFL iBT 100 (21 January 2026-এর আগে test date-এর জন্য; সেই তারিখ থেকে একটি নতুন scale প্রযোজ্য), C1 Advanced grade B, বা C2 Proficiency। EPFL-এর Master\'s in Computer Science বলে ইংরেজি সনদ (TOEFL, IELTS) স্বাগত কিন্তু আবশ্যক না, কারণ programme সম্পূর্ণ ইংরেজিতে পড়ানো হওয়ায় শক্তিশালী ইংরেজি দক্ষতা সাধারণভাবে প্রত্যাশিত — সবসময় আপনার নিজের programme দেখুন।')],
          [CH_UZH_LANGUAGE_REQUIREMENTS],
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
          b("How much is a Master's in Switzerland?", "Switzerland-এ Master's-এ খরচ কত?"),
          [b('The same federal/cantonal fee structures as Bachelor’s generally apply: ETH Zurich and EPFL charge CHF 2,190/semester for most foreign Master’s students (CHF 730 for those who qualify for the simple-fee group), the University of Zurich adds a CHF 100/semester surcharge for foreign Master’s students to its CHF 720 base fee, and the University of Geneva states a flat CHF 500/semester. Living costs dominate: ETH Zurich recommends CHF 20,000–26,000/year for living+study (estimate; see first-year example in Costs).', 'Bachelor\'s-এর মতো একই federal/cantonal fee structure সাধারণত প্রযোজ্য: ETH Zurich আর EPFL অধিকাংশ বিদেশি Master\'s student-এর জন্য CHF 2,190/semester চার্জ করে (simple-fee group-এর জন্য যোগ্য student-দের জন্য CHF 730), University of Zurich তার CHF 720 base fee-র উপর বিদেশি Master\'s student-দের জন্য CHF 100/semester surcharge যোগ করে, আর University of Geneva একটি flat CHF 500/semester বলে। থাকা-খাওয়ার খরচই বড়: ETH Zurich থাকা-খাওয়া+পড়ায় বছরে CHF 20,000–26,000 হিসাব করতে বলে (estimate; Costs-এ প্রথম বছরের উদাহরণ দেখুন)।'), CHECK_UNI],
          [CH_ETHZ_TUITION, CH_UZH_FEES, CH_UNIGE_FEES],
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
  card: b('A relevant Master’s needed · often a paid assistant position, not a fee-paying student · SGS scholarship route exists', 'সম্পর্কিত Master\'s লাগে · প্রায়ই একটি paid assistant position, fee-paying student না · SGS scholarship route আছে'),
  intro: b(
    "A Swiss PhD usually needs a Master's degree (or equivalent) and either a paid doctoral-assistant position with a supervisor, or a scholarship such as the Swiss Government Excellence Scholarship (SGS) — which for Bangladesh is open only at Research Fellowship/PhD level, requiring a letter of support from a Swiss academic supervisor before applying. Many Swiss PhD candidates are formally employed by their institution rather than fee-paying students, which can affect which residence-permit route applies; this distinction was not fully confirmed on an official SEM page for this guide, so check with your specific university and the relevant cantonal authority.",
    "একটি Swiss PhD-তে সাধারণত লাগে একটি Master's degree (বা সমতুল্য) আর হয় একজন supervisor-এর সাথে একটি paid doctoral-assistant position, বা Swiss Government Excellence Scholarship (SGS)-এর মতো একটি scholarship — যা Bangladesh-এর জন্য শুধু Research Fellowship/PhD level-এ খোলা, আবেদনের আগে একজন Swiss academic supervisor-এর একটি letter of support লাগে। অনেক Swiss PhD candidate আনুষ্ঠানিকভাবে তাদের institution-এ employed, fee-paying student না, যা কোন residence-permit route প্রযোজ্য তা প্রভাবিত করতে পারে; এই পার্থক্য এই guide-এর জন্য কোনো official SEM page-এ সম্পূর্ণ নিশ্চিত হয়নি, তাই আপনার নির্দিষ্ট university আর সংশ্লিষ্ট cantonal authority-র সাথে চেক করুন।",
  ),
  costs: { official: [TUITION_EXAMPLE], estimates: [...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'position',
          b('How do you get a PhD in Switzerland?', 'Switzerland-এ কীভাবে PhD পাওয়া যায়?'),
          [
            b('Typically either apply for an advertised doctoral-assistant vacancy or arrange a position with a supervisor (often paid, employed work rather than a fee-paying enrolment), or apply for the Swiss Government Excellence Scholarship (SGS) — which for Bangladesh covers Research Fellowship and PhD scholarship types, open to applicants who already hold a master’s degree, and requires finding and securing a letter of support from a Swiss academic supervisor before applying. Exact entry requirements beyond this general shape, and institution-specific doctoral-admissions processes, were not itemized nationally for this guide.', 'সাধারণত হয় একটি বিজ্ঞাপিত doctoral-assistant vacancy-র জন্য আবেদন করুন বা একজন supervisor-এর সাথে একটি position ঠিক করুন (প্রায়ই paid, employed কাজ, fee-paying ভর্তি না), বা Swiss Government Excellence Scholarship (SGS)-এর জন্য আবেদন করুন — যা Bangladesh-এর জন্য Research Fellowship আর PhD scholarship ধরন কভার করে, যে আবেদনকারীদের ইতিমধ্যে একটি master\'s degree আছে তাদের জন্য খোলা, আর আবেদনের আগে একজন Swiss academic supervisor-এর একটি letter of support খুঁজে নিশ্চিত করতে হয়। এই সাধারণ ধারার বাইরে সঠিক ভর্তির শর্ত, আর institution-specific doctoral-admissions process, এই guide-এর জন্য জাতীয়ভাবে তালিকাভুক্ত হয়নি।'),
            CHECK_UNI,
          ],
          [CH_SBFI_SGS, CH_SBFI_SGS_GLANCE],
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
          [b('Not verified yet as a single general rule: each institution’s doctoral school or supervisor states its own language expectations, where one is required at all for an employed doctoral-assistant position.', 'সাধারণ নিয়ম হিসেবে এখনো যাচাই হয়নি: প্রতিটি institution-এর doctoral school বা supervisor নিজের ভাষার প্রত্যাশা দেয়, যদি একজন employed doctoral-assistant position-এর জন্য আদৌ একটি লাগে।')],
          [CH_SBFI_SGS],
          { status: 'not-verified' },
        ),
      ],
    },
    ...commonTail(),
    { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [after('after')] },
  ],
};

// ------------------------------------------------------------------ the country

export const CH_GUIDE: CountryGuide = {
  code: 'CH',
  checkedAt: CH_READ,
  sourcesPerSection: true,
  intro: b(
    'Switzerland is not an EU/EEA member — only Schengen for short stays — so Bangladeshi students need a national visa D plus a cantonal residence permit (usually Permit B for study): apply in person at the Embassy of Switzerland in Bangladesh (Dhaka, appointment by email), the canton decides, the whole process takes about three months, the Dhaka student-visa fee is free, and you register in your commune within 14 days of arrival. Money to show is cantonal, not national: Zurich CHF 21,000/year in your own name at a FINMA-listed bank (parents’ statements not accepted there), Geneva CHF 20,000/year or CHF 2,500/month; Vaud’s non-EU figure was not confirmed today — while Dhaka’s checklist still asks sponsor declaration, six months of statements and three years of tax returns, so prepare both and get written confirmation. HSC alone is not direct Bachelor’s entry (ETH: HSC + Bangladeshi university admission + reduced entrance exam; Bern: first degree of at least three years) and Bachelor’s are mainly German (ETH/UZH, C1) or French (EPFL/UNIGE, B2+); English-taught study is mainly at Master’s level (UZH IELTS 7.0, EPFL Computer Science certificate welcomed not required). Tuition 2026/27 for foreign students: ETH/EPFL CHF 2,190/semester (tripled since autumn 2025), UZH CHF 1,220 Bachelor / CHF 820 Master, Geneva CHF 500 total — but living costs dominate (ETH estimate CHF 20,000–26,000/year living+study; first-year ETH example about CHF 23,349–29,349 estimate). Work: maximum 15 hours/week outside holidays, only from six months after your course starts, with university + cantonal approval. After graduating: six months from graduation to look for a qualifying job (ETH financial proof CHF 10,500), not an open work permit. Swiss Government Excellence Scholarship: Bangladesh eligible for Research Fellowship/PhD only, CHF 2,450/month, supervisor letter required — but the Bangladesh deadline for 2027–2028 was 30 October 2026 and is closed; plan for the next call. Deadlines are early: ETH Master foreign Bachelor’s window for Autumn 2027 closed 30 November 2026, EPFL Master 15 December 2026/31 March 2027, UZH/UNIGE visa applicants by 28 February 2027.',
    'Switzerland EU/EEA-র সদস্য নয় — শুধু short stay-র জন্য Schengen — তাই Bangladeshi student-দের national visa D সঙ্গে cantonal residence permit (পড়ার জন্য সাধারণত Permit B) লাগে: Embassy of Switzerland in Bangladesh (Dhaka, email-এ appointment)-এ সশরীরে আবেদন করুন, canton সিদ্ধান্ত নেয়, পুরো process প্রায় তিন মাস, ঢাকায় student-visa fee বিনামূল্যে, আর পৌঁছানোর 14 দিনের মধ্যে commune-এ register করুন। দেখানোর টাকা জাতীয় নয়, cantonal: Zurich বছরে CHF 21,000 নিজের নামে FINMA-তালিকাভুক্ত bank-এ (সেখানে বাবা-মায়ের statement চলবে না), Geneva বছরে CHF 20,000 বা মাসে CHF 2,500; Vaud-এর non-EU অঙ্ক আজ নিশ্চিত হয়নি — অথচ ঢাকার checklist এখনো sponsor declaration, ছয় মাসের statement আর তিন বছরের tax return চায়, তাই দুটোই তৈরি রাখুন ও লিখিত নিশ্চিতকরণ নিন। শুধু HSC সরাসরি Bachelor’s ভর্তি নয় (ETH: HSC + Bangladeshi university admission + reduced entrance exam; Bern: অন্তত তিন বছরের প্রথম degree) আর Bachelor’s মূলত German (ETH/UZH, C1) বা French (EPFL/UNIGE, B2+); English-মাধ্যম পড়া মূলত Master’s স্তরে (UZH IELTS 7.0, EPFL Computer Science-এ সনদ স্বাগত কিন্তু আবশ্যক নয়)। বিদেশি student-দের tuition 2026/27: ETH/EPFL সেমিস্টারে CHF 2,190 (2025 autumn থেকে তিনগুণ), UZH Bachelor CHF 1,220 / Master CHF 820, Geneva মোট CHF 500 — কিন্তু থাকা-খাওয়ার খরচই বড় (ETH estimate বছরে CHF 20,000–26,000 থাকা-খাওয়া+পড়া; প্রথম বছরের ETH উদাহরণ প্রায় CHF 23,349–29,349 estimate)। কাজ: ছুটির বাইরে সপ্তাহে সর্বোচ্চ 15 ঘণ্টা, শুধু কোর্স শুরুর ছয় মাস পর থেকে, university + cantonal অনুমোদনসহ। গ্র্যাজুয়েশনের পর: যোগ্য চাকরি খুঁজতে graduation থেকে ছয় মাস (ETH financial proof CHF 10,500), open work permit নয়। Swiss Government Excellence Scholarship: Bangladesh শুধু Research Fellowship/PhD-র জন্য যোগ্য, মাসে CHF 2,450, supervisor letter লাগে — কিন্তু 2027–2028-এর Bangladesh deadline ছিল 30 October 2026, বন্ধ হয়ে গেছে; পরের call-এর পরিকল্পনা করুন। Deadline আগেই: Autumn 2027-এর ETH Master বিদেশি Bachelor’s window 30 November 2026-এ বন্ধ, EPFL Master 15 December 2026/31 March 2027, UZH/UNIGE visa আবেদনকারী 28 February 2027-এর মধ্যে।',
  ),
  overview: [
    qa(
      'mistakes',
      b('Which mistakes should you avoid?', 'কোন ভুলগুলো এড়াবেন?'),
      [b('Points from the official sources:', 'Official source থেকে:')],
      [CH_SEM_WORK_FAQ, CH_EDA_BD_CHECKLIST_2026, CH_BAG_STUDENTS, CH_ETHZ_ADMISSION_BD, CH_UZH_VISA_GUIDELINES],
      {
        kind: 'guidance',
        list: [
          b('Assuming Switzerland follows EU rules on study or work rights because it is in the Schengen area — it is not an EU/EEA member, and its own national (SEM) and cantonal rules apply, separately from the EU-member rules another country’s guide might describe.', 'ধরে নেওয়া যে Switzerland Schengen area-তে থাকায় পড়া বা কাজের অধিকারে EU নিয়ম অনুসরণ করে — এটা EU/EEA-র সদস্য না, আর এর নিজস্ব national (SEM) আর cantonal নিয়ম প্রযোজ্য, অন্য দেশের guide-এ বর্ণিত EU-সদস্য নিয়ম থেকে আলাদা।'),
          b('Assuming you can start a part-time job as soon as you arrive — non-EU/EFTA students may not work until six months after their course starts, and even then only up to 15 hours a week with university and cantonal approval.', 'ধরে নেওয়া যে পৌঁছানোর সাথে সাথে একটি part-time job শুরু করা যায় — non-EU/EFTA student-রা কোর্স শুরুর ছয় মাস পর্যন্ত কাজ করতে পারেন না, তারপরও university আর cantonal অনুমোদন সহ সপ্তাহে 15 ঘণ্টা পর্যন্ত।'),
          b('Assuming one official nationwide "minimum funds" figure exists — it does not on the pages read for this guide; the Embassy assesses a sponsor declaration and financial documents per application and canton instead.', 'ধরে নেওয়া যে একটি official জাতীয় "ন্যূনতম funds" সংখ্যা আছে — এই guide-এর জন্য পড়া page-এ এটা নেই; Embassy পরিবর্তে প্রতি application আর canton অনুযায়ী একটি sponsor declaration আর financial document মূল্যায়ন করে।'),
          b('Assuming low public tuition means low overall cost — Switzerland’s living costs are widely described as high even where tuition (e.g. CHF 500–2,190/semester) is comparatively low.', 'ধরে নেওয়া যে কম public tuition মানে কম সামগ্রিক খরচ — tuition (যেমন CHF 500–2,190/semester) তুলনামূলকভাবে কম হলেও Switzerland-এ থাকার খরচ ব্যাপকভাবে বেশি বলে বর্ণিত।'),
          b('Assuming the Swiss Government Excellence Scholarship covers Bachelor’s or Master’s study for Bangladeshi applicants — for Bangladesh it covers only the Research Fellowship and PhD scholarship types, for applicants who already hold a master’s degree, and its Bangladesh deadline for 2027–2028 (30 October 2026) is already closed.', 'ধরে নেওয়া যে Swiss Government Excellence Scholarship Bangladeshi আবেদনকারীদের জন্য Bachelor\'s বা Master\'s পড়া কভার করে — Bangladesh-এর জন্য এটা শুধু Research Fellowship আর PhD scholarship ধরন কভার করে, যাদের ইতিমধ্যে master\'s degree আছে তাদের জন্য, আর 2027–2028-এর Bangladesh deadline (30 October 2026) ইতিমধ্যে বন্ধ।'),
          b('Assuming HSC alone enters a Swiss Bachelor’s, or that Bachelor’s are in English — ETH requires HSC + Bangladeshi university admission + reduced entrance exam, Bern a first degree, and Bachelor’s are mainly German C1 or French B2+.', 'ধরে নেওয়া যে শুধু HSC দিয়ে Swiss Bachelor’s-এ ঢোকা যায়, বা Bachelor’s English-এ — ETH-তে HSC + Bangladeshi university admission + reduced entrance exam লাগে, Bern-এ প্রথম degree, আর Bachelor’s মূলত German C1 বা French B2+।'),
          b('Preparing only parents’ bank statements for Zurich — UZH states they will not be accepted; Zurich wants CHF 21,000/year in your own name at a FINMA-listed bank, even though Dhaka’s checklist asks for sponsor documents. Prepare both.', 'Zurich-এর জন্য শুধু বাবা-মায়ের bank statement তৈরি করা — UZH বলে তা চলবে না; Zurich বছরে CHF 21,000 নিজের নামে FINMA-তালিকাভুক্ত bank-এ চায়, যদিও ঢাকার checklist sponsor document চায়। দুটোই তৈরি রাখুন।'),
          b('Missing early deadlines — ETH Master (foreign Bachelor’s) for Autumn 2027 closed 30 November 2026; UZH/UNIGE visa applicants close 28 February 2027; EPFL Master visa applicants should use 15 December 2026.', 'আগের deadline মিস করা — Autumn 2027-এর ETH Master (বিদেশি Bachelor’s) 30 November 2026-এ বন্ধ; UZH/UNIGE visa আবেদনকারী 28 February 2027-এ বন্ধ; EPFL Master visa আবেদনকারীদের 15 December 2026 ব্যবহার করা উচিত।'),
        ],
      },
    ),
  ],
  faqs: [
    qa('requirements', b("What do you need to study a Bachelor's in Switzerland from Bangladesh?", "Bangladesh থেকে Switzerland-এ Bachelor's পড়তে কী কী লাগে?"), [b('A secondary-school certificate your institution assesses for country-specific equivalence, the language proficiency the programme is taught in, an application through the institution’s own system, and — since Bangladesh is not EU/EFTA — a national visa D plus cantonal residence permit from the Embassy of Switzerland in Bangladesh.', 'আপনার institution country-specific সমতুল্যতার জন্য মূল্যায়ন করে এমন একটি secondary-school সনদ, programme যে ভাষায় পড়ানো হয় তার দক্ষতা, institution-এর নিজস্ব system-এর মাধ্যমে একটি application, আর — Bangladesh EU/EFTA না হওয়ায় — Embassy of Switzerland in Bangladesh থেকে একটি national visa D সঙ্গে cantonal residence permit।')], [CH_ETHZ_BACHELOR_APPLY, CH_EDA_BD_STUDENT_VISA_CHECKLIST], { status: 'partly-verified' }),
    qa('hsc', b('Can you go straight into a Bachelor’s after HSC?', 'HSC শেষ করে কি সরাসরি Bachelor\'s-এ যাওয়া যায়?'), [b('No, not directly on official tables read 14 December 2026: ETH Zurich requires HSC + admission to the desired subject at a recognised Bangladeshi university + reduced entrance examination (otherwise comprehensive); EPFL routes non-EU/EFTA/UK certificates through its entrance examination with French B2; University of Bern requires a first university degree of at least three years. Ask your institution in writing which route applies to your HSC subjects/grades before paying any fee.', 'না, 14 December 2026-এ পড়া official তালিকা অনুযায়ী সরাসরি নয়: ETH Zurich-এ HSC + স্বীকৃত Bangladeshi university-তে কাঙ্ক্ষিত বিষয়ে ভর্তি + reduced entrance examination লাগে (নইলে comprehensive); EPFL non-EU/EFTA/UK সনদকে French B2-সহ তার entrance examination দিয়ে নেয়; University of Bern অন্তত তিন বছরের প্রথম university degree চায়। কোনো fee দেওয়ার আগে আপনার HSC-র বিষয়/grade-এ কোন পথ প্রযোজ্য তা institution-কে লিখে জিজ্ঞাসা করুন।')], [CH_ETHZ_ADMISSION_BD, CH_EPFL_BACHELOR_ADMISSION, CH_UNIBE_ADMISSION_BD], { status: 'partly-verified' }),
    qa('cost', b('How much does it cost to study in Switzerland?', 'Switzerland-এ পড়াশোনার খরচ কত?'), [b('There is no single national figure, but public-university tuition is comparatively low: ETH Zurich/EPFL charge CHF 730 or CHF 2,190 a semester depending on fee group, the University of Zurich CHF 720 plus a CHF 100–500 surcharge for foreign students, and the University of Geneva a flat CHF 500 a semester — plus living costs, which several sources describe as high, though no single official figure was confirmed.', 'কোনো একক জাতীয় সংখ্যা নেই, কিন্তু public-university tuition তুলনামূলকভাবে কম: ETH Zurich/EPFL fee group অনুযায়ী সেমিস্টারে CHF 730 বা CHF 2,190 চার্জ করে, University of Zurich CHF 720 সঙ্গে বিদেশি student-দের জন্য CHF 100–500 surcharge, আর University of Geneva সেমিস্টারে একটি flat CHF 500 — সঙ্গে থাকার খরচ, যা কয়েকটি source বেশি বলে বর্ণনা করে, যদিও কোনো একক official সংখ্যা নিশ্চিত হয়নি।')], [CH_ETHZ_TUITION, CH_UZH_FEES, CH_UNIGE_FEES], { status: 'partly-verified' }),
    qa('ielts', b('How much IELTS do you need for Switzerland?', 'Switzerland-এ IELTS কত লাগে?'), [b('Not a single national minimum; the University of Zurich asks IELTS 7.0 overall for its English-taught programmes, while EPFL’s English-taught Master’s says a certificate is welcomed but not required — always check your own institution and programme.', 'একক জাতীয় ন্যূনতম না; University of Zurich তার ইংরেজি-মাধ্যম programme-এর জন্য IELTS 7.0 overall চায়, আর EPFL-এর ইংরেজি-মাধ্যম Master\'s বলে একটি সনদ স্বাগত কিন্তু আবশ্যক না — সবসময় আপনার নিজের institution আর programme দেখুন।')], [CH_UZH_LANGUAGE_REQUIREMENTS], { status: 'partly-verified' }),
    qa('visa', b('What do you need for the student visa and residence permit?', 'Student visa আর residence permit-এর জন্য কী কী লাগে?'), [b('A national visa D application submitted in person at the Embassy of Switzerland in Bangladesh (Dhaka), with an acceptance letter, academic certificates, financial-resources proof, a language certificate, a police-clearance certificate and more — the Embassy forwards it to the cantonal authority, which decides and issues the actual residence permit, taking about three months in total.', 'Embassy of Switzerland in Bangladesh (Dhaka)-এ সশরীরে জমা দেওয়া একটি national visa D application, একটি acceptance letter, academic সনদ, financial-resources প্রমাণ, একটি language সনদ, একটি police-clearance certificate আর আরও অনেক কিছু সহ — Embassy এটা cantonal authority-তে পাঠায়, যারা সিদ্ধান্ত নেয় আর আসল residence permit ইস্যু করে, সামগ্রিকভাবে প্রায় তিন মাস লাগে।')], [CH_EDA_BD_STUDENT_VISA_CHECKLIST, CH_EDA_BD_PROCESS]),
    qa('work', b('Can you work while studying in Switzerland?', 'Switzerland-এ পড়ার পাশাপাশি কাজ করা যায়?'), [b('Yes, up to 15 hours a week outside holidays, but only from six months after your course starts, and only with your university confirming it is compatible with your studies and your employer securing cantonal approval.', 'হ্যাঁ, ছুটির বাইরে সপ্তাহে 15 ঘণ্টা পর্যন্ত, কিন্তু কোর্স শুরুর ছয় মাস পর থেকেই, আর শুধু আপনার university সামঞ্জস্যতা নিশ্চিত করলে আর আপনার employer cantonal অনুমোদন পেলে।')], [CH_SEM_WORK_FAQ]),
    qa('scholarships', b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'), [b('The Swiss Government Excellence Scholarship (SGS) is genuinely open to Bangladeshi applicants by country listing, but for Research Fellowship/PhD scholarship types only — not Bachelor’s or standalone Master’s study — requires a Swiss academic supervisor’s letter of support, pays CHF 2,450/month — and the Bangladesh deadline for 2027–2028 was 30 October 2026, already closed; plan for the next call (estimate August/October 2027).', 'Swiss Government Excellence Scholarship (SGS) দেশের তালিকার দিক থেকে Bangladeshi আবেদনকারীদের জন্য আসলেই খোলা, কিন্তু শুধু Research Fellowship/PhD scholarship ধরনের জন্য — Bachelor\'s বা standalone Master\'s পড়ার জন্য না — একজন Swiss academic supervisor-এর letter of support লাগে, মাসে CHF 2,450 দেয় — আর 2027–2028-এর Bangladesh deadline ছিল 30 October 2026, ইতিমধ্যে বন্ধ; পরের call-এর পরিকল্পনা করুন (estimate August/October 2027)।')], [CH_SBFI_SGS_ASIA_LIST], { status: 'partly-verified' }),
    qa('after', b('Can you stay in Switzerland after graduating?', 'পড়া শেষে Switzerland-এ থাকা যায়?'), [b('Yes, for up to six months from your graduation date to look for a job matching your qualifications, per SEM’s own rule, confirmed by ETH Zurich’s own residence-permit-extension page for its students.', 'হ্যাঁ, SEM-র নিজের নিয়ম অনুযায়ী, আপনার যোগ্যতার সাথে মেলে এমন একটি চাকরি খোঁজার জন্য graduation-এর তারিখ থেকে ছয় মাস পর্যন্ত, ETH Zurich-এর নিজের student-দের জন্য residence-permit-extension page দ্বারা নিশ্চিত।')], [CH_SEM_WORK_FAQ, CH_ETHZ_JOBSEEKING]),
    qa('funds', b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'), [b('Cantonal: Zurich CHF 21,000/year in your own name at a FINMA-listed bank (parents’ statements not accepted there); Geneva CHF 20,000/year or CHF 2,500/month; Vaud non-EU figure not confirmed 14 December 2026. Dhaka Embassy also asks sponsor declaration, six months of statements and three years of tax returns — prepare both sets and get written confirmation from Embassy + university before paying tuition.', 'Cantonal: Zurich বছরে CHF 21,000 নিজের নামে FINMA-তালিকাভুক্ত bank-এ (সেখানে বাবা-মায়ের statement চলবে না); Geneva বছরে CHF 20,000 বা মাসে CHF 2,500; Vaud non-EU অঙ্ক 14 December 2026-এ নিশ্চিত হয়নি। Dhaka Embassy sponsor declaration, ছয় মাসের statement আর তিন বছরের tax return-ও চায় — দুই সেটই তৈরি রাখুন আর tuition দেওয়ার আগে Embassy + university থেকে লিখিত নিশ্চিতকরণ নিন।')], [CH_UZH_VISA_GUIDELINES, CH_GE_STUDENT_FAQ, CH_EDA_BD_CHECKLIST_2026], { status: 'partly-verified' }),
    qa('documents', b('Which documents are needed?', 'কী কী documents লাগে?'), [b('Before the visa stage: admission/acceptance letter, apostilled academic certificates, a language certificate. At the visa stage: financial-resources proof, a police-clearance certificate, proof of family bonds. Throughout your stay: health-insurance registration within three months, and commune registration within 14 days of arrival.', 'Visa পর্যায়ের আগে: admission/acceptance letter, apostilled academic সনদ, একটি language সনদ। Visa পর্যায়ে: financial-resources প্রমাণ, একটি police-clearance certificate, family bond-এর প্রমাণ। থাকার পুরো সময়: তিন মাসের মধ্যে health-insurance registration, আর পৌঁছানোর 14 দিনের মধ্যে commune registration।')], [CH_EDA_BD_STUDENT_VISA_CHECKLIST, CH_BAG_HEALTH_INSURANCE]),
    qa('masters', b("What do you need for a Master's?", "Master's-এ কী লাগে?"), [b('A Bachelor’s degree (or equivalent) relevant to the programme; EPFL’s Master’s programmes (e.g. Computer Science) are taught entirely in English, with an application fee of CHF 150 for a foreign Bachelor’s-degree holder.', 'Programme-এর সাথে সম্পর্কিত একটি Bachelor\'s degree (বা সমতুল্য); EPFL-এর Master\'s programme (যেমন Computer Science) সম্পূর্ণ ইংরেজিতে পড়ানো হয়, একটি বিদেশি Bachelor\'s-degree holder-এর জন্য CHF 150 application fee সহ।')], [CH_EPFL_MASTER_ADMISSION]),
    qa('phd', b('What do you need for a PhD?', 'PhD-তে কী লাগে?'), [b('Not verified yet as general national rules: usually a relevant master’s degree and either an advertised doctoral-assistant position (often paid/employed) or the Swiss Government Excellence Scholarship (PhD scholarship type for Bangladesh), which needs a Swiss academic supervisor’s letter of support before applying.', 'সাধারণ জাতীয় নিয়ম হিসেবে এখনো যাচাই হয়নি: সাধারণত একটি সম্পর্কিত master\'s degree আর হয় একটি বিজ্ঞাপিত doctoral-assistant position (প্রায়ই paid/employed) বা Swiss Government Excellence Scholarship (Bangladesh-এর জন্য PhD scholarship ধরন), যার আবেদনের আগে একজন Swiss academic supervisor-এর একটি letter of support লাগে।')], [CH_SBFI_SGS], { status: 'not-verified' }),
    qa('universities', b('Which universities are there?', 'কোন কোন university আছে?'), [b('Examples on each degree page — ETH Zurich, EPFL, the University of Zurich and the University of Geneva — are listed alphabetically, not ordered by quality.', 'প্রতিটি degree page-এ উদাহরণ — ETH Zurich, EPFL, University of Zurich, আর University of Geneva — বর্ণানুক্রমে, মান অনুযায়ী সাজানো নয়।')], [CH_ETHZ_TUITION]),
    qa('family', b('Can you bring your spouse or children?', 'Spouse বা সন্তান আনা যায় কি?'), [b('Not as an automatic student right — in any canton. National law (Foreign Nationals and Integration Act, Art. 44, fedlex.admin.ch) says the spouse and unmarried children under 18 of a B-permit (residence permit) holder may be granted a residence permit — "may", not "must" — if all of these hold: you live together, suitable housing is available, you do not depend on social assistance, your spouse can communicate in the local national language (enrolling in a language course is enough for the first grant; children under 18 are exempt), and you receive no annual supplementary benefits. The claim must be made within five years (12 months for children over 12). That framework is the same in Zurich, Vaud and Geneva — Geneva’s official page is simply the worked example this guide verified (spouse French communication there). What is NOT published nationally, and was not verified for Zurich/Vaud on 14 December 2026: the exact income/funds amount, housing size, language level in practice, fees and processing time — each canton decides these, so no figure is shown here as fact. SGS holders get no family allowance and SBFI calls accompanying-person policy restrictive. What you do now: before accepting a place or signing a lease, email your canton’s migration office exactly: "As a Bangladeshi student on a study B permit in [canton], can my spouse and children under 18 join me under Art. 44, and what exact income/funds amount, housing size, language level, fees and deadlines apply?" Keep the written reply; do not move family on an agent’s promise.', 'Student হিসেবে স্বয়ংক্রিয় অধিকার নয় — কোনো canton-এই নয়। জাতীয় আইন (Foreign Nationals and Integration Act, Art. 44, fedlex.admin.ch) বলে B-permit (residence permit) holder-এর spouse ও 18 বছরের কম অবিবাহিত সন্তানকে residence permit দেওয়া যেতে পারে — "যেতে পারে", "দিতেই হবে" নয় — যদি সবগুলো শর্ত মেলে: একসঙ্গে থাকা, উপযুক্ত বাসা থাকা, social assistance-এর ওপর নির্ভরতা না থাকা, spouse-এর স্থানীয় জাতীয় ভাষায় যোগাযোগ করতে পারা (প্রথম permit-এর জন্য language course-এ ভর্তিই যথেষ্ট; 18 বছরের কম সন্তানদের ক্ষেত্রে এই শর্ত নেই), আর বার্ষিক supplementary benefit না পাওয়া। দাবি পাঁচ বছরের মধ্যে করতে হয় (12 বছরের বেশি সন্তানের জন্য 12 মাস)। এই কাঠামো Zurich, Vaud ও Geneva সব জায়গায় একই — Geneva-র official page শুধু এই guide-এর যাচাই করা উদাহরণ (সেখানে spouse-এর French যোগাযোগ)। যা জাতীয়ভাবে প্রকাশিত নয়, আর 14 December 2026-এ Zurich/Vaud-এর জন্য যাচাই হয়নি: সঠিক আয়/টাকার অঙ্ক, বাসার আকার, বাস্তবে ভাষার level, fee ও processing time — প্রতিটি canton এগুলো ঠিক করে, তাই এখানে কোনো অঙ্ক fact হিসেবে দেখানো হয়নি। SGS holder পরিবারের allowance পান না আর SBFI accompanying-person নীতিকে restrictive বলে। আপনি এখন যা করবেন: জায়গা গ্রহণ বা lease সই করার আগে আপনার canton-এর migration office-কে email করে হুবহু জিজ্ঞাসা করুন: "[Canton]-এ study B permit-এ Bangladeshi student হিসেবে Art. 44 অনুযায়ী আমার spouse ও 18 বছরের কম সন্তান কি যোগ দিতে পারবে, আর সঠিক আয়/টাকার অঙ্ক, বাসার আকার, ভাষার level, fee ও deadline কী প্রযোজ্য?" লিখিত উত্তর রেখে দিন; agent-এর প্রতিশ্রুতিতে পরিবার সরাবেন না।')], [CH_AIG_FAMILY, CH_GE_FAMILY, CH_CH_FAMILY, CH_SBFI_SGS_GLANCE], { status: 'partly-verified' }),
    qa('first-steps', b('What are your first three steps?', 'আপনার প্রথম তিনটি পদক্ষেপ কী?'), [b('(1) Pick level honestly: HSC-only Bachelor’s means entrance-exam/degree routes and German/French — Master’s is the English route; check ETH (Master foreign window closed 30 Nov 2026 for Autumn 2027), EPFL (15 Dec 2026/31 Mar 2027), UZH/UNIGE (28 Feb 2027) deadlines now. (2) Email the institution your HSC/degree subjects, grades and language level and get the exact route in writing before paying CHF 150. (3) Prepare cantonal funds in the right name/format (Zurich CHF 21,000 own-name FINMA bank) plus Dhaka sponsor/tax documents, and only then book the Embassy appointment.', '(১) স্তর সৎভাবে বাছুন: শুধু HSC দিয়ে Bachelor’s মানে entrance-exam/degree পথ আর German/French — Master’s-ই English পথ; এখনই ETH (Autumn 2027-এর Master বিদেশি window 30 Nov 2026-এ বন্ধ), EPFL (15 Dec 2026/31 Mar 2027), UZH/UNIGE (28 Feb 2027) deadline দেখুন। (২) HSC/degree-র বিষয়, grade ও ভাষার level institution-কে email করে CHF 150 দেওয়ার আগে সঠিক পথ লিখিতভাবে নিন। (৩) সঠিক নাম/ধরনে cantonal টাকা তৈরি করুন (Zurich CHF 21,000 নিজের নামে FINMA bank) সঙ্গে ঢাকার sponsor/tax document, তারপরই Embassy appointment বুক করুন।')], [CH_ETHZ_MASTER_DATES, CH_UZH_DEADLINES, CH_UZH_VISA_GUIDELINES], { kind: 'guidance' }),
    qa('first-year-cost', b('What does the first year cost in total?', 'প্রথম বছরে মোট খরচ কত?'), [b('Estimate example (ETH Zurich): living+study CHF 20,000–26,000 + threefold-tuition difference about CHF 2,920 + application CHF 150 + permit/authorisation/registration about CHF 279 = about CHF 23,349–29,349. Tuition alone is CHF 2,190/semester at ETH/EPFL, CHF 1,220/820 at UZH, CHF 500 at Geneva. Excluded unknowns: flight, rental deposit, insurance premium if outside the living figure, entrance-exam fees. Showing CHF 21,000 (Zurich) is proof, not an extra charge.', 'Estimate উদাহরণ (ETH Zurich): থাকা-খাওয়া+পড়া CHF 20,000–26,000 + threefold-tuition পার্থক্য প্রায় CHF 2,920 + application CHF 150 + permit/অনুমোদন/registration প্রায় CHF 279 = প্রায় CHF 23,349–29,349। শুধু tuition ETH/EPFL-এ সেমিস্টারে CHF 2,190, UZH-তে CHF 1,220/820, Geneva-তে CHF 500। বাইরে থাকা অজানা: বিমান, বাসার deposit, থাকার অঙ্কের বাইরে হলে insurance premium, entrance-exam fee। CHF 21,000 (Zurich) দেখানো প্রমাণ, বাড়তি চার্জ নয়।')], [CH_ETHZ_FINANCIAL, CH_SWISSUNI_TUITION], { status: 'partly-verified', kind: 'estimate' }),
    qa('bangladesh', b('What should a Bangladeshi student know?', 'Bangladesh-এর student-দের কী জানা দরকার?'), [
      b('Verified for Bangladesh: the Embassy of Switzerland in Bangladesh (Dhaka) is the mission that handles your visa D application and publishes its own student-visa checklist, and the SBFI’s official country list confirms the Swiss Government Excellence Scholarship (Research Fellowship/PhD types) is open to Bangladesh via that Embassy. ETH’s Bangladesh HSC route and cantonal funds (Zurich CHF 21,000 own-name, Geneva CHF 20,000) are verified; Vaud non-EU funds, UZH/UNIGE Bangladesh HSC rules, insurance premium and any Bangladesh visa approval rate were not verified today.', 'Bangladesh-এর জন্য যাচাই করা: Embassy of Switzerland in Bangladesh (Dhaka) সেই mission যারা আপনার visa D application পরিচালনা করে আর নিজের student-visa checklist প্রকাশ করে, আর SBFI-র official country list নিশ্চিত করে Swiss Government Excellence Scholarship (Research Fellowship/PhD ধরন) সেই Embassy-র মাধ্যমে Bangladesh-এর জন্য খোলা। ETH-র Bangladesh HSC পথ আর cantonal টাকা (Zurich CHF 21,000 নিজের নামে, Geneva CHF 20,000) যাচাই করা; Vaud non-EU টাকা, UZH/UNIGE Bangladesh HSC নিয়ম, insurance premium আর Bangladesh visa approval rate আজ যাচাই হয়নি।'),
    ], [CH_EDA_BD_EMBASSY, CH_EDA_BD_STUDENT_VISA_CHECKLIST, CH_SBFI_SGS_ASIA_LIST], { status: 'partly-verified' }),
  ],
  life: [
    qa('arrival', b('What happens when you arrive?', 'পৌঁছানোর পর কী হয়?'), [b('Register with your local commune’s residents’ registration office within 14 days of entry, per the Dhaka Embassy’s own checklist; you must also take out compulsory Swiss health insurance within three months of taking up residence, per the Federal Office of Public Health.', 'Dhaka Embassy-র নিজের checklist অনুযায়ী প্রবেশের 14 দিনের মধ্যে আপনার স্থানীয় commune-এর residents’ registration office-এ register করুন; Federal Office of Public Health অনুযায়ী থাকা শুরুর তিন মাসের মধ্যে compulsory Swiss health insurance-ও নিতে হবে।')], [CH_EDA_BD_STUDENT_VISA_CHECKLIST, CH_BAG_HEALTH_INSURANCE]),
  ],
  documents: CH_DOCUMENTS,
  degrees: { bachelors: BACHELORS, masters: MASTERS, phd: PHD },
  factors: [
    { id: 'public-tuition', kind: 'fact', status: 'verified', value: { min: 500, max: 2190, unit: 'CHF/semester', text: b('CHF 500/semester flat at the University of Geneva, up to CHF 2,190/semester at ETH Zurich/EPFL for most foreign students (CHF 730 for those who qualify for the lower fee group).', 'University of Geneva-তে flat CHF 500/semester, ETH Zurich/EPFL-এ অধিকাংশ বিদেশি student-এর জন্য CHF 2,190/semester পর্যন্ত (কম fee group-এর জন্য যোগ্য student-দের জন্য CHF 730)।') }, source: CH_ETHZ_TUITION },
    { id: 'funds-to-show', kind: 'fact', status: 'partly-verified', value: { min: 20000, max: 21000, unit: 'CHF/year (cantonal)', text: b('Zurich CHF 21,000/year own-name FINMA bank; Geneva CHF 20,000/year or CHF 2,500/month; Vaud non-EU not confirmed.', 'Zurich বছরে CHF 21,000 নিজের নামে FINMA bank; Geneva বছরে CHF 20,000 বা মাসে CHF 2,500; Vaud non-EU নিশ্চিত নয়।') }, source: CH_UZH_VISA_GUIDELINES },
    { id: 'work-during-study', kind: 'fact', status: 'verified', value: { min: 15, max: 15, unit: 'hours/week (from 6 months after course start)', text: b('Up to 15 hours a week outside holidays, only from six months after the course starts, with university and cantonal approval.', 'ছুটির বাইরে সপ্তাহে 15 ঘণ্টা পর্যন্ত, শুধু কোর্স শুরুর ছয় মাস পর থেকে, university আর cantonal অনুমোদন সহ।') }, source: CH_SEM_WORK_FAQ },
    { id: 'post-study-stay', kind: 'fact', status: 'verified', value: { min: 6, max: 6, unit: 'months', text: b('6 months from graduation to look for a job matching your qualifications.', 'Graduation থেকে আপনার যোগ্যতার সাথে মেলে এমন একটি চাকরি খোঁজার জন্য 6 মাস।') }, source: CH_SEM_WORK_FAQ },
    { id: 'visa-fee', kind: 'fact', status: 'verified', value: { min: 0, max: 0, unit: 'CHF', text: b('Dhaka student-visa fee free; Swiss permit/authorisation/registration extra (Zurich CHF 95 + about CHF 144 + CHF 40 = about CHF 279).', 'ঢাকায় student-visa fee বিনামূল্যে; Swiss permit/অনুমোদন/registration বাড়তি (Zurich CHF 95 + প্রায় CHF 144 + CHF 40 = প্রায় CHF 279)।') }, source: CH_EDA_BD_CHECKLIST_2026 },
  ],
};
