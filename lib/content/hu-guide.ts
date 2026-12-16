import type { Bilingual, SourceRef } from '@/lib/models';
import type { CountryGuide, DegreeGuide, GuideAnswer, GuideCost, GuideDocument, GuideKind, GuideStatus } from '@/lib/abroad/guides';
import {
  HU_BME_ADMISSION,
  HU_BME_TUITION,
  HU_DEBRECEN_ADMISSION,
  HU_DEBRECEN_FEES,
  HU_ELTE,
  HU_DEBRECEN_VISA,
  HU_ELTE_SCIENCE_FEE,
  HU_EMBASSY_DHAKA_VISA,
  HU_OIF_D_VISA_PICKUP,
  HU_OIF_JOBSEEKING_PERMIT,
  HU_OIF_PROCEDURAL_FEES,
  HU_OIF_STUDENT_PERMIT,
  HU_READ,
  HU_SEMMELWEIS_FEES,
  HU_SH_ABOUT,
  HU_SH_APPLY,
  HU_SH_CALL_BA_MA_OTM,
  HU_SH_NEWS_OPEN_SOON,
  HU_SH_PARTNERS,
  HU_SH_PARTNERS_BD,
  HU_SIH_HEALTH,
  HU_SIH_TUITION,
  HU_SIH_VISA,
  HU_VFS_DHAKA,
  HU_SHED_2026_NOMINATION,
  HU_DEBRECEN_COST_LIVING,
  HU_BME_FAQ,
  HU_DEBRECEN_PROGRAMME_IELTS,
  HU_ELTE_PROGRAMME_IELTS,
  HU_ELTE_PHD_IELTS,
} from './hu-sources';

/**
 * Hungary reading guide, researched on its own from Hungarian official
 * sources (the National Directorate-General for Aliens Policing — OIF/
 * NDGAP, oif.gov.hu — the national immigration authority for the study
 * residence permit, the D-type visa and the post-study job-seeking permit;
 * the government-backed "Study in Hungary" portal, studyinhungary.hu, run
 * by Tempus Public Foundation; the Stipendium Hungaricum Scholarship
 * Programme’s own site, stipendiumhungaricum.hu, also run by Tempus Public
 * Foundation on behalf of the Ministry of Foreign Affairs and Trade; and
 * university pages). Nothing is taken from another country’s guide.
 * Hungary IS an EU/EEA and Schengen member, unlike Switzerland — but a
 * Bangladeshi applicant is still a third-country national under Hungary’s
 * own immigration law, so Hungary’s national rules (not an EU-wide rule
 * borrowed from another member state’s guide) apply throughout. Amounts
 * stay in the source’s own currency (HUF, EUR or USD, as each university or
 * authority states it) and are never converted. It covers Bachelor’s,
 * Master’s and PhD study for Bangladeshi (non-EU/EEA) students.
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
  'ELTE, BME, Semmelweis University and the University of Debrecen are not identical: each sets its own tuition, admission requirements and application deadlines per programme. Always check the exact programme on the institution’s own admissions page.',
  'ELTE, BME, Semmelweis University, আর University of Debrecen একরকম না: প্রতিটি নিজের tuition, ভর্তির শর্ত, আর প্রতি programme application deadline ঠিক করে। প্রতিটি programme-এর জন্য প্রতিষ্ঠানের নিজের admissions page অবশ্যই দেখে নিন।',
);

const EU_NOTE = b(
  'Hungary is an EU/EEA member and a full Schengen member — but Bangladesh is not an EU/EEA country, so a Bangladeshi applicant is still a "third-country national" under Hungarian immigration law and needs Hungary’s own residence permit for study purposes, not a simplified EU-citizen process.',
  'Hungary EU/EEA-র সদস্য আর একটি পূর্ণ Schengen সদস্য — কিন্তু Bangladesh EU/EEA দেশ না, তাই একজন Bangladeshi আবেদনকারী Hungarian immigration আইনের অধীনে এখনো একজন "third-country national", আর তার Hungary-র নিজের পড়ার জন্য residence permit লাগে, কোনো সহজ EU-নাগরিক process না।',
);

// ------------------------------------------------------------------ shared answers

const visaRequired = (id: string) =>
  qa(
    id,
    b('Does a Bangladeshi student need a visa to study in Hungary?', 'Bangladesh-এর student-দের Hungary-তে পড়তে visa লাগে কি?'),
    [
      b(
        'Yes. For a stay over 90 days you need a residence permit for the purpose of studies from OIF (the National Directorate-General for Aliens Policing, NDGAP). You apply outside Hungary, before the Hungarian mission covering Bangladesh — in Dhaka this is VFS Global, the official external service partner of the Dhaka Office of the Embassy of Hungary (Nafi Tower, 5th Floor, 53, South Gulshan Avenue, Gulshan 1, Dhaka-1212; Sunday–Thursday 09:00–17:00). OIF says no separate visa application is needed: the residence-permit application itself includes the entry visa to collect the permit. You now do: (1) get admission first, (2) contact the Consulate before booking, because the Embassy page says verification of certain documents is needed for appointment booking, (3) budget the VFS Dhaka charge: VFS Global’s own Bangladesh page (read 14 December 2026) lists, for Study, visa fee BDT 15,808 plus VFS service charge BDT 4,845 per applicant = BDT 20,653 total, both non-refundable; re-confirm the BDT amount in writing at booking because exchange-rate updates can change it.',
        'হ্যাঁ। 90 দিনের বেশি থাকতে OIF (National Directorate-General for Aliens Policing, NDGAP) থেকে পড়ার উদ্দেশ্যে residence permit লাগে। আবেদন Hungary-র বাইরে, Bangladesh-এর দায়িত্বে থাকা Hungarian mission-এ — ঢাকায় এটা VFS Global, Embassy of Hungary-র Dhaka Office-এর official external service partner (Nafi Tower, 5th Floor, 53, South Gulshan Avenue, Gulshan 1, Dhaka-1212; রবিবার–বৃহস্পতিবার 09:00–17:00)। OIF বলে আলাদা visa application লাগে না: residence-permit application-এর মধ্যেই permit সংগ্রহের entry visa ধরা থাকে। আপনি এখন কী করবেন: (১) আগে ভর্তি নিশ্চিত করুন, (২) appointment বুক করার আগে Consulate-এর সঙ্গে যোগাযোগ করুন, কারণ Embassy page বলে appointment booking-এর জন্য কিছু document যাচাই লাগে, (৩) VFS Dhaka charge-এর বাজেট রাখুন: VFS Global-এর নিজের Bangladesh page (14 December 2026-এ পড়া) Study-র জন্য visa fee BDT 15,808 সঙ্গে VFS service charge আবেদনকারীপ্রতি BDT 4,845 = মোট BDT 20,653 বলে, দুটোই non-refundable; booking-এর সময় BDT অঙ্ক লিখিতভাবে আবার নিশ্চিত করুন, কারণ exchange-rate হালনাগাদে বদলাতে পারে।',
      ),
      EU_NOTE,
    ],
    [HU_OIF_STUDENT_PERMIT, HU_EMBASSY_DHAKA_VISA, HU_VFS_DHAKA],
    { allDegrees: true },
  );

const visaProcess = (id: string) =>
  qa(
    id,
    b('How does the application work, how long does it take, and what is the fee?', 'Application কীভাবে কাজ করে, কত সময় লাগে, আর fee কত?'),
    [
      b(
        'Fee (OIF, read 14 December 2026): issuing a residence permit plus the entry visa to receive it costs EUR 110 at a diplomatic/consular post, paid in euros or another convertible currency (exceptionally in local currency). Extending a permit in Hungary costs HUF 26,000; a job-seeking permit applied for in Hungary via Enter Hungary falls under the HUF 26,000 Enter Hungary issuance fee. An appeal at the consulate costs EUR 160. In Dhaka, VFS Global’s own page prices the same Study application in BDT: visa fee BDT 15,808 + VFS service charge BDT 4,845 = BDT 20,653 per applicant, non-refundable (appeal BDT 23,828 there, versus EUR 160 on OIF — ask which currency you will actually pay before paying). Decision order: (1) admission letter, (2) Consulate document verification, (3) VFS appointment with written BDT total, (4) pay only against a receipt showing both lines. Timing: OIF procedural administration is 15 days and the decision on the merits comes within 60 days of submission, but time spent supplying missing documents does not count, so plan on about two months and submit a complete file. If approved, you get a single-entry D-type visa (stay of not more than 30 days, valid 3 months) to enter Hungary; the permit card (valid 1–3 years, extendable, never longer than your passport) is posted to your institution. If you do not enter within 3 months of approval, the approval becomes invalid. Extension is only in Hungary via Enter Hungary, at most 90 and at least 30 days before expiry, and only if you lived in Hungary at least 90 days in any 180-day period.',
        'Fee (OIF, 14 December 2026-এ পড়া): diplomatic/consular post-এ residence permit ও তা পাওয়ার entry visa মিলিয়ে EUR 110, euro বা অন্য convertible currency-তে (ব্যতিক্রমী ক্ষেত্রে স্থানীয় মুদ্রায়) দিতে হয়। Hungary-তে permit extension HUF 26,000; Enter Hungary দিয়ে Hungary-তে করা job-seeking permit-এর ক্ষেত্রে Enter Hungary issuance fee HUF 26,000 প্রযোজ্য। Consulate-এ appeal EUR 160। ঢাকায় VFS Global-এর নিজের page একই Study application BDT-তে বলে: visa fee BDT 15,808 + VFS service charge BDT 4,845 = আবেদনকারীপ্রতি BDT 20,653, non-refundable (সেখানে appeal BDT 23,828, OIF-এ EUR 160 — কোন currency-তে আসলে দেবেন টাকা দেওয়ার আগে জিজ্ঞাসা করুন)। সিদ্ধান্তের ক্রম: (১) admission letter, (২) Consulate document verification, (৩) লিখিত BDT মোটসহ VFS appointment, (৪) দুটি line দেখানো receipt ছাড়া টাকা নয়। সময়: OIF procedural administration 15 দিন, merits-এর সিদ্ধান্ত জমার 60 দিনের মধ্যে, কিন্তু ঘাটতি document দেওয়ার সময় এই হিসাবের বাইরে, তাই প্রায় দুই মাস ধরে সম্পূর্ণ file জমা দিন। অনুমোদন পেলে single-entry D-type visa পাবেন (সর্বোচ্চ 30 দিন থাকা, 3 মাস valid) Hungary-তে ঢোকার জন্য; permit card (1–3 বছর valid, বাড়ানো যায়, passport-এর মেয়াদের বেশি নয়) আপনার institution-এর ঠিকানায় ডাকে যাবে। অনুমোদনের 3 মাসের মধ্যে না ঢুকলে অনুমোদন বাতিল। Extension শুধু Hungary-তে Enter Hungary দিয়ে, মেয়াদ শেষের সর্বোচ্চ 90 ও অন্তত 30 দিন আগে, এবং যেকোনো 180 দিনে অন্তত 90 দিন Hungary-তে থাকলেই।',
      ),
    ],
    [HU_OIF_STUDENT_PERMIT, HU_OIF_PROCEDURAL_FEES, HU_EMBASSY_DHAKA_VISA, HU_VFS_DHAKA],
    { allDegrees: true },
  );

const funds = (id: string) =>
  qa(
    id,
    b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'),
    [
      b(
        'Not verified yet: no single official minimum amount exists on the OIF page read on 14 December 2026. OIF asks for documented "sufficient resources" for subsistence, accommodation, return/onward travel and healthcare, from legally acquired income and savings, proved by one of: a bank statement in your own name (OIF recommends adding a transaction statement showing you can dispose of the money), a notarised family declaration of support plus proof the supporter can provide it, a regular-income document, or other credible means such as a scholarship certificate. You must also attach proof of payment of tuition fees. Do not aim for an agent-quoted figure such as a monthly HUF amount — it was not confirmed as an OIF minimum. You now do: before paying tuition, write to the Dhaka Office / VFS and your university international office and ask exactly: "For a Bangladeshi study residence-permit applicant in 2027, what bank balance, statement period and sponsor documents do you require, and is a scholarship certificate enough for subsistence?" Keep the written reply with your file. Order matters: ask (a) the Consulate/VFS first — they judge the file, (b) then the university — it issues visa-supporting documents, (c) only then pay tuition, because OIF requires tuition-payment proof and a wrong funds file can waste that payment. If either refuses a figure, prepare to document 12 months of living costs at the university estimate below (Budapest about EUR 700+/month; Debrecen about USD 800/month) plus tuition already paid — that is a preparation target, NOT an official OIF minimum. Before paying anyone get in writing: balance figure, statement months, sponsor wording/notarisation, and whether scholarship certificate alone suffices.',
        'এখনো যাচাই হয়নি: 14 December 2026-এ পড়া OIF page-এ একক কোনো অফিসিয়াল ন্যূনতম অঙ্ক নেই। OIF চায় documented "sufficient resources" — থাকা-খাওয়া, বাসস্থান, ফিরতি/পরবর্তী travel ও স্বাস্থ্যসেবার জন্য, আইনগত income ও savings থেকে — যেকোনো একটি দিয়ে প্রমাণ: নিজের নামে bank statement (OIF সঙ্গে transaction statement দিতে পরামর্শ দেয়, যাতে টাকাটা আপনার ব্যবহারের অধিকারে আছে বোঝা যায়), notarised family declaration of support সঙ্গে supporter দিতে পারার প্রমাণ, নিয়মিত income-এর document, বা scholarship certificate-এর মতো অন্য credible means। Tuition fee পরিশোধের প্রমাণও সঙ্গে দিতে হয়। Agent-এর বলা মাসিক HUF অঙ্কের পেছনে ছুটবেন না — তা OIF minimum হিসেবে নিশ্চিত হয়নি। আপনি এখন কী করবেন: tuition দেওয়ার আগে Dhaka Office / VFS ও আপনার university-র international office-কে লিখে ঠিক এই প্রশ্ন করুন: "2027-এ বাংলাদেশি study residence-permit আবেদনকারীর জন্য কত bank balance, কত মাসের statement ও কী sponsor document লাগবে, আর scholarship certificate কি subsistence-এর জন্য যথেষ্ট?" লিখিত উত্তরটা file-এর সঙ্গে রাখুন। ক্রম জরুরি: (ক) আগে Consulate/VFS-কে জিজ্ঞাসা করুন — তারাই file বিচার করে, (খ) তারপর university-কে — তারাই visa-supporting document দেয়, (গ) তারপরই tuition দিন, কারণ OIF tuition পরিশোধের প্রমাণ চায় আর ভুল funds file-এ সেই টাকা আটকে যেতে পারে। কেউ অঙ্ক না দিলে প্রস্তুতির লক্ষ্য হিসেবে নিচের university estimate অনুযায়ী 12 মাসের থাকা-খাওয়া (Budapest মাসে প্রায় EUR 700+; Debrecen মাসে প্রায় USD 800) সঙ্গে ইতিমধ্যে দেওয়া tuition document করার প্রস্তুতি রাখুন — এটা প্রস্তুতির লক্ষ্য, অফিসিয়াল OIF minimum নয়। কাউকে টাকা দেওয়ার আগে লিখিতভাবে নিন: balance-এর অঙ্ক, statement-এর মাস, sponsor-এর wording/notarisation, আর scholarship certificate একাই যথেষ্ট কিনা।',
      ),
    ],
    [HU_OIF_STUDENT_PERMIT],
    { allDegrees: true, status: 'not-verified' },
  );

const insurance = (id: string) =>
  qa(
    id,
    b('Is health insurance compulsory?', 'Health insurance কি বাধ্যতামূলক?'),
    [
      b(
        'Yes — it is a condition of the permit itself. OIF requires documentary proof of comprehensive health insurance covering all healthcare services, or proof you can cover those costs: social-security health cover, an international agreement, or subsistence documents that can cover healthcare. A Stipendium Hungaricum holder is covered by the scholarship (Hungarian legislation plus supplementary insurance up to HUF 65,000/year, about EUR 178 in the 2027/2028 call). The University of Debrecen states health insurance, medical checkup and student card are included in its tuition fee. For other self-financed students the current NEAK agreement price was not re-verified on an official page on 14 December 2026 (an older Study in Hungary page mentioned 30% of the minimum wage) — you now do: ask your institution in writing, in this order, before you travel or pay: (1) “Is insurance included in my tuition (as at Debrecen) or separate?” (2) “What exact yearly price and start date?” (3) “Does it cover all healthcare services from day 1, or emergency only at first?” (4) “Will OIF/Consulate accept this document for the permit?” Do not buy a NEAK agreement or private policy until the institution answers (1)–(4) in writing; unofficial monthly NEAK figures found online were not used here.',
        'হ্যাঁ — এটা permit-এরই শর্ত। OIF চায় সব healthcare service কভার করা comprehensive health insurance-এর documentary প্রমাণ, অথবা সেই খরচ বহনের সক্ষমতার প্রমাণ: social-security health cover, international agreement, বা স্বাস্থ্যখরচ কভার করতে পারে এমন subsistence document। Stipendium Hungaricum holder scholarship দিয়েই কভার পান (Hungarian আইন অনুযায়ী সেবা সঙ্গে বছরে সর্বোচ্চ HUF 65,000 supplementary insurance, 2027/2028 call-এ প্রায় EUR 178)। University of Debrecen বলে health insurance, medical checkup ও student card তার tuition fee-র মধ্যে ধরা। অন্য self-financed student-দের জন্য বর্তমান NEAK agreement-এর দাম 14 December 2026-এ অফিসিয়াল page-এ পুনর্যাচাই হয়নি (পুরনো Study in Hungary page-এ minimum wage-এর 30% ছিল) — আপনি এখন কী করবেন: যাওয়ার বা টাকা দেওয়ার আগে এই ক্রমে institution-কে লিখে জিজ্ঞাসা করুন: (১) “Insurance কি আমার tuition-এর মধ্যে ধরা (Debrecen-এর মতো), নাকি আলাদা?” (২) “বছরে ঠিক কত ও কোন তারিখ থেকে?” (৩) “প্রথম দিন থেকে সব healthcare service কভার করে, নাকি প্রথমে শুধু emergency?” (৪) “OIF/Consulate কি permit-এর জন্য এই document গ্রহণ করবে?” Institution (১)–(৪)-এর লিখিত উত্তর না দিলে NEAK agreement বা private policy কিনবেন না; online পাওয়া অনানুষ্ঠানিক মাসিক NEAK অঙ্ক এখানে ব্যবহার হয়নি।',
      ),
    ],
    [HU_OIF_STUDENT_PERMIT, HU_SH_CALL_BA_MA_OTM, HU_DEBRECEN_FEES],
    { allDegrees: true, status: 'partly-verified' },
  );

const work = (id: string) =>
  qa(
    id,
    b('Can you work while studying in Hungary, and how many hours?', 'Hungary-তে পড়ার পাশাপাশি কাজ করা যায় কি, আর কত ঘণ্টা?'),
    [
      b(
        'Yes. OIF (factsheet last edited 2 March 2026): with a study residence permit you may work at most 30 hours a week during the study period, and full-time outside the study period for at most 90 days a year. An older Study in Hungary page phrases the holiday limit as "66 working days ... or a period not exceeding 90 days" — both agree on 30 hours/week in term; for holidays this guide follows OIF, and you should confirm your exact holiday dates with your institution before accepting full-time work. No official wage figure is given here, so do not budget as if part-time work will pay your tuition.',
        'হ্যাঁ। OIF (factsheet সর্বশেষ সম্পাদনা 2 March 2026): study residence permit থাকলে পড়ার সময়কালে সপ্তাহে সর্বোচ্চ 30 ঘণ্টা, আর পড়ার সময়কালের বাইরে বছরে সর্বোচ্চ 90 দিন full-time কাজ করা যায়। পুরনো Study in Hungary page ছুটির সীমা বলে "66 working days ... বা 90 দিনের বেশি নয় এমন সময়" — দুটোই term-এ সপ্তাহে 30 ঘণ্টায় একমত; ছুটির ক্ষেত্রে এই guide OIF অনুসরণ করে, আর full-time কাজ নেওয়ার আগে আপনার সঠিক ছুটির তারিখ institution থেকে নিশ্চিত করুন। এখানে কোনো অফিসিয়াল মজুরির অঙ্ক দেওয়া হয়নি, তাই part-time কাজে tuition উঠবে ধরে বাজেট করবেন না।',
      ),
    ],
    [HU_OIF_STUDENT_PERMIT, HU_SIH_VISA],
    { allDegrees: true, discrepancy: b('OIF (current, 2026.03.02) says 90 days/year outside the study period; an older Study in Hungary page says "66 working days ... or ... 90 days" — both are cited.', 'OIF (বর্তমান, 2026.03.02) বলে পড়ার সময়কালের বাইরে বছরে 90 দিন; পুরনো Study in Hungary page বলে "66 working days ... বা ... 90 দিন" — দুটোই উল্লেখ করা হলো।') },
  );

const after = (id: string) =>
  qa(
    id,
    b('Can you stay in Hungary to look for work after graduating?', 'পড়া শেষে কাজ খোঁজার জন্য Hungary-তে থাকা যায়?'),
    [
      b(
        'Yes, but only briefly. If you hold a valid study residence permit, have successfully completed your studies, and the job or business matches the level of your studies, you apply in Hungary via Enter Hungary — at least 15 days before your study permit expires — for a residence permit for seeking a job or starting a business. It lasts at most 9 months and cannot be extended; your passport must stay valid at least 3 more months after it expires. During those 9 months you may apply in Hungary for a Hungarian Card, EU Blue Card or guest self-employment permit if you qualify. There is no longer renewable post-study work route on the OIF pages read. You now do: diarise the 15-day deadline in your final semester — applying after the study permit expires is too late.',
        'হ্যাঁ, তবে অল্প সময়ের জন্য। Valid study residence permit থাকলে, পড়া সফলভাবে শেষ করলে, আর চাকরি বা ব্যবসা আপনার পড়ার স্তরের সঙ্গে মিললে, Hungary-তে Enter Hungary দিয়ে — study permit শেষের অন্তত 15 দিন আগে — job-seeking / business-starting residence permit-এর আবেদন করবেন। মেয়াদ সর্বোচ্চ 9 মাস, বাড়ানো যায় না; মেয়াদ শেষের পরেও passport অন্তত আরও 3 মাস valid থাকতে হবে। এই 9 মাসের মধ্যে যোগ্য হলে Hungary-তেই Hungarian Card, EU Blue Card বা guest self-employment permit-এর আবেদন করা যায়। পড়া OIF page-এ এর চেয়ে লম্বা renewable post-study work route নেই। আপনি এখন কী করবেন: শেষ semester-এই 15 দিনের deadline diary-তে তুলুন — study permit শেষের পর আবেদন করলে দেরি হয়ে যাবে।',
      ),
    ],
    [HU_OIF_JOBSEEKING_PERMIT, HU_OIF_PROCEDURAL_FEES],
  );

const scholarships = (id: string) =>
  qa(
    id,
    b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'),
    [
      b(
        'Yes — Stipendium Hungaricum is open to Bangladesh, and the 2027/2028 call is published. Read this carefully, because two official signals differ: the 2027/2028 Call for Applications (bachelor’s/master’s/one-tier master’s) gives the deadline as 15 January 2027, 2 p.m. Central European Time (7 p.m. in Dhaka), lists the People’s Republic of Bangladesh among eligible Sending Partners, and the Bangladesh partner page offers full-degree bachelor, master, one-tier master (including Medicine and Health Science) and doctoral studies in any field; but Tempus news of 11 December 2026 still said the 2027/2028 application period "will open soon". So on 14 December 2026 treat it as: call published, deadline fixed, opening announcement still awaited — prepare now, submit as soon as the system opens, and do not wait for January. No Bangladesh quota number for 2027/2028 is stated in the call (the word quota does not appear) and no SHED circular for 2027/2028 was found on shed.gov.bd on 14 December 2026 — do not treat any agent figure as this year’s quota. For scale only, the last official figure found is SHED’s own nomination memo of 26 February 2026 for 2026/27: quota 140, with 210 nominees (150% of quota) across bachelor’s, master’s, one-tier master’s, doctoral and Nuclear Energetics; 2027/28 may differ and only the new SHED circular can confirm it. What it pays: tuition fully waived; stipend HUF 43,700/month (about EUR 120) for 12 months a year; free dormitory place if capacity allows or HUF 40,000/month (about EUR 110) towards rent — the call warns this will not cover full rent in Budapest; medical cover plus supplementary insurance up to HUF 65,000/year (about EUR 178). It is a contribution, not full living costs: you need your own extra money, and travel is not listed among the provisions. Two applications, both mandatory: (1) online to Tempus Public Foundation by 15 January 2027, 2 p.m. CET, up to two programmes; (2) to Bangladesh’s Sending Partner, the Secondary and Higher Education Division, Ministry of Education — the partner page says its deadline is the same as Tempus, while the call says each Sending Partner may set different deadlines and requirements, so follow the SHED circular when it appears. Without SHED nomination your application is not considered at all. Nomination list reaches Tempus by 28 February 2027; institutional exams March–May 2027. You must be 18 by 31 August 2027 (born on or before 31 August 2009, Dance excepted). First-year Hungarian-as-a-foreign-language course is compulsory for non-Hungarian-taught holders: not attending stops the stipend, failing reduces it to HUF 30,000/month. SAFE ORDER before 15 January 2027 (because system-opening and SHED deadline are both unconfirmed): (1) THIS WEEK email SHED at ds_stp@moedu.gov.bd exactly: “Please send the Stipendium Hungaricum 2027/2028 circular for Bangladesh: quota by level, your exact deadline (online and hard copy), required documents, attestation, and where/how to submit.” Also check shed.gov.bd and stipendiumhungaricum.hu news every 2–3 days. (2) In parallel prepare everything now — two programmes, motivation letter (minimum 1 page), language proof, certificates/translations — so you can submit the same day the Tempus system opens; do not wait for the SHED circular to start documents. (3) Submit to Tempus well before 15 January 2027, 7 p.m. Dhaka (aim at least 3 days early; a saved-but-unsubmitted application does not count) AND submit to SHED by whichever deadline is earlier — if SHED gives no date by early January, treat 15 January 7 p.m. Dhaka as your SHED deadline too (the partner-page rule) and keep proof of both submissions. (4) Pay no agent for “quota” or nomination — nomination is SHED’s decision; get any claimed circular/deadline in writing from SHED itself.',
        'হ্যাঁ — Stipendium Hungaricum Bangladesh-এর জন্য খোলা, আর 2027/2028 call প্রকাশিত হয়েছে। মন দিয়ে পড়ুন, কারণ দুটি অফিসিয়াল সংকেত আলাদা: 2027/2028 Call for Applications (bachelor’s/master’s/one-tier master’s) deadline দেয় 15 January 2027, দুপুর 2টা Central European Time (ঢাকায় সন্ধ্যা 7টা), eligible Sending Partner তালিকায় People’s Republic of Bangladesh রাখে, আর Bangladesh partner page-এ যেকোনো field-এ full-degree bachelor, master, one-tier master (Medicine and Health Science সহ) ও doctoral studies আছে; কিন্তু 11 December 2026-এর Tempus news তখনো বলছিল 2027/2028 application period "will open soon"। তাই 14 December 2026-এ অবস্থা হলো: call প্রকাশিত, deadline নির্দিষ্ট, opening announcement বাকি — এখনই প্রস্তুতি নিন, system খুললেই জমা দিন, January পর্যন্ত অপেক্ষা করবেন না। 2027/2028-এর Bangladesh quota-র কোনো সংখ্যা call-এ নেই (quota শব্দটাই নেই), আর 14 December 2026-এ shed.gov.bd-তে 2027/2028-এর SHED circular পাওয়া যায়নি — agent-এর কোনো অঙ্ককে এবছরের quota ধরবেন না। শুধু ধারণার জন্য, পাওয়া সর্বশেষ অফিসিয়াল অঙ্ক SHED-এর নিজের 26 February 2026-এর nomination memo-তে 2026/27-এর জন্য: quota 140, nominee 210 (quota-র 150%), bachelor’s, master’s, one-tier master’s, doctoral ও Nuclear Energetics মিলিয়ে; 2027/28 আলাদা হতে পারে, নতুন SHED circular-ই তা নিশ্চিত করবে। যা দেয়: tuition সম্পূর্ণ মাফ; stipend মাসে HUF 43,700 (প্রায় EUR 120), বছরে 12 মাস; জায়গা থাকলে free dormitory, নইলে ভাড়ার জন্য মাসে HUF 40,000 (প্রায় EUR 110) — call সতর্ক করে এতে Budapest-এর পুরো ভাড়া উঠবে না; medical cover সঙ্গে বছরে সর্বোচ্চ HUF 65,000 (প্রায় EUR 178) supplementary insurance। এটা contribution, পুরো থাকা-খাওয়ার খরচ নয়: নিজের বাড়তি টাকা লাগবে, আর travel provisions-এর তালিকায় নেই। দুটি আবেদনই বাধ্যতামূলক: (১) Tempus Public Foundation-এ online, 15 January 2027 দুপুর 2টা CET-এর মধ্যে, সর্বোচ্চ দুটি programme; (২) Bangladesh-এর Sending Partner, Secondary and Higher Education Division, Ministry of Education-এ — partner page বলে এর deadline Tempus-এর সমান, আবার call বলে প্রতিটি Sending Partner আলাদা deadline ও শর্ত দিতে পারে, তাই SHED circular এলে সেটাই অনুসরণ করুন। SHED nomination ছাড়া আবেদন আদৌ বিবেচিত হবে না। Nomination list Tempus-এ পৌঁছাবে 28 February 2027-এর মধ্যে; institutional exam March–May 2027। 31 August 2027-এর মধ্যে বয়স 18 হতে হবে (জন্ম 31 August 2009 বা তার আগে, Dance ব্যতিক্রম)। Hungarian-মাধ্যম নয় এমন holder-দের জন্য প্রথম বছরে Hungarian-as-a-foreign-language course বাধ্যতামূলক: না গেলে stipend বন্ধ, fail করলে মাসে HUF 30,000-এ নেমে যাবে। 15 January 2027-এর আগে নিরাপদ ক্রম (কারণ system খোলা ও SHED deadline দুটোই অনিশ্চিত): (১) এই সপ্তাহেই SHED-কে ds_stp@moedu.gov.bd-তে হুবহু লিখুন: “Please send the Stipendium Hungaricum 2027/2028 circular for Bangladesh: quota by level, your exact deadline (online and hard copy), required documents, attestation, and where/how to submit.” পাশাপাশি প্রতি 2–3 দিনে shed.gov.bd ও stipendiumhungaricum.hu news দেখুন। (২) সমান্তরালে এখনই সব তৈরি করুন — দুটি programme, motivation letter (কমপক্ষে 1 পৃষ্ঠা), ভাষার প্রমাণ, সনদ/অনুবাদ — যাতে Tempus system খোলার দিনই জমা দিতে পারেন; document শুরু করতে SHED circular-এর অপেক্ষা করবেন না। (৩) 15 January 2027 সন্ধ্যা 7টা ঢাকার অনেক আগে Tempus-এ জমা দিন (অন্তত 3 দিন আগে লক্ষ্য রাখুন; save করা কিন্তু submit না করা application গণ্য নয়) এবং SHED-এ দুই deadline-এর মধ্যে যেটি আগে সেটির মধ্যে জমা দিন — জানুয়ারির শুরু পর্যন্ত SHED তারিখ না দিলে 15 January সন্ধ্যা 7টা ঢাকাকেই SHED deadline ধরুন (partner page-এর নিয়ম) ও দুই জমার প্রমাণ রাখুন। (৪) “Quota” বা nomination-এর জন্য কোনো agent-কে টাকা দেবেন না — nomination SHED-এর সিদ্ধান্ত; দাবি করা circular/deadline SHED থেকেই লিখিতভাবে নিন।',
      ),
    ],
    [HU_SH_CALL_BA_MA_OTM, HU_SH_PARTNERS_BD, HU_SH_NEWS_OPEN_SOON, HU_SHED_2026_NOMINATION],
    { status: 'partly-verified', kind: 'guidance', discrepancy: b('Call published with a 15 January 2027 deadline, but Tempus news of 11 December 2026 said the period "will open soon"; partner page says SHED deadline equals Tempus, call says Sending Partners may differ. Both are shown.', 'Call প্রকাশিত, deadline 15 January 2027, কিন্তু 11 December 2026-এর Tempus news বলেছে period "will open soon"; partner page বলে SHED deadline Tempus-এর সমান, call বলে Sending Partner আলাদা হতে পারে। দুটোই দেখানো হলো।') },
  );


// ------------------------------------------------------------------ documents

const CONSULATE = b('VFS Global Dhaka, the official external service partner of the Dhaka Office of the Embassy of Hungary (Nafi Tower, 5th Floor, 53, South Gulshan Avenue, Gulshan 1, Dhaka-1212; Sunday–Thursday 09:00–17:00, per the Embassy page read on 14 December 2026).', 'VFS Global Dhaka, Embassy of Hungary-র Dhaka Office-এর official external service partner (Nafi Tower, 5th Floor, 53, South Gulshan Avenue, Gulshan 1, Dhaka-1212; রবিবার–বৃহস্পতিবার 09:00–17:00, 14 December 2026-এ পড়া Embassy page অনুযায়ী)।');

export const HU_DOCUMENTS: GuideDocument[] = [
  {
    id: 'passport',
    name: b('Valid passport', 'Valid passport (মেয়াদসম্পন্ন)'),
    why: b('Your identity document for the residence-permit (visa) application and throughout your stay; OIF’s own factsheet lists proof of meeting the "conditions of exit" (a valid passport, plus a valid return/onward ticket or the funds to cover it) among the mandatory attachments.', 'Residence-permit (visa) application-এর জন্য আর থাকার পুরো সময় আপনার পরিচয়ের document; OIF-এর নিজের factsheet mandatory attachment-এর মধ্যে "conditions of exit" পূরণের প্রমাণ (একটি valid passport, সঙ্গে একটি valid ফিরতি/চলমান টিকেট বা তা কভার করার টাকা) তালিকাভুক্ত করে।'),
    who: CONSULATE,
    when: b('From the application through your residence in Hungary.', 'Application থেকে Hungary-তে থাকার পুরো সময়।'),
    where: b('Submitted at the consulate covering Bangladesh, before entry.', 'প্রবেশের আগে, Bangladesh-এর জন্য দায়িত্বে থাকা consulate-এ জমা দিতে হয়।'),
    prepare: b('The validity period of your residence permit may not exceed the validity period of your passport, so keep it valid well beyond your intended stay.', 'আপনার residence permit-এর মেয়াদ আপনার passport-এর মেয়াদকে ছাড়াতে পারে না, তাই প্রত্যাশিত থাকার সময়ের চেয়ে বেশ বেশি valid রাখুন।'),
    groups: ['general', 'visa'],
    sources: [HU_OIF_STUDENT_PERMIT],
  },
  {
    id: 'admission',
    name: b('Certificate of admission / student-status document', 'ভর্তির certificate / student-status document'),
    why: b('OIF’s own factsheet accepts a certificate of admission from the relevant educational institution, a document verifying student status, or other credible means, as proof of the purpose of residence.', 'OIF-এর নিজের factsheet থাকার উদ্দেশ্যের প্রমাণ হিসেবে সংশ্লিষ্ট educational institution থেকে একটি certificate of admission, student status যাচাই করা একটি document, বা অন্য credible means গ্রহণ করে।'),
    who: b('The Hungarian institution you applied to.', 'যে Hungarian institution-এ আবেদন করছেন।'),
    when: b('After admission, before the residence-permit (visa) application.', 'ভর্তির পর, residence-permit (visa) application-এর আগে।'),
    where: b('Submitted with your application at the consulate covering Bangladesh.', 'Bangladesh-এর জন্য দায়িত্বে থাকা consulate-এ আপনার application-এর সঙ্গে জমা দিতে হয়।'),
    prepare: b('Each institution sets its own admission process and timeline, so confirm with your chosen institution how and when it issues this document.', 'প্রতিটি institution নিজস্ব ভর্তি process আর timeline ঠিক করে, তাই এই document কীভাবে আর কখন ইস্যু করে তা আপনার বাছা institution-এর সাথে নিশ্চিত করুন।'),
    groups: ['general', 'visa'],
    sources: [HU_OIF_STUDENT_PERMIT],
  },
  {
    id: 'language',
    name: b('Proof of the linguistic knowledge required for your studies', 'আপনার পড়ার জন্য প্রয়োজনীয় ভাষাগত দক্ষতার প্রমাণ'),
    why: b('OIF’s own factsheet states applicants must have the linguistic knowledge required for the pursuit of studies, verified by a language-proficiency certificate, an official diploma proving studies in a foreign language, or other credible means.', 'OIF-এর নিজের factsheet বলে আবেদনকারীদের পড়ার জন্য প্রয়োজনীয় ভাষাগত দক্ষতা থাকতে হয়, একটি language-proficiency সনদ, বিদেশি ভাষায় পড়া প্রমাণকারী একটি official diploma, বা অন্য credible means দিয়ে যাচাই করা হয়।'),
    who: b('The institution/programme you apply to (e.g. an IELTS/TOEFL certificate for an English-taught programme).', 'যে institution/programme-এ আবেদন করছেন (যেমন একটি ইংরেজি-মাধ্যম programme-এর জন্য IELTS/TOEFL সনদ)।'),
    when: b('With the application.', 'Application-এর সঙ্গে।'),
    where: b('Uploaded to the institution’s own application system and shown with your residence-permit (visa) application.', 'Institution-এর নিজস্ব application system-এ upload করতে হয় আর আপনার residence-permit (visa) application-এর সঙ্গে দেখাতে হয়।'),
    prepare: b('The exact minimum score (e.g. IELTS 5.5 or 6.0) is set per institution and programme, not by OIF nationally — check your own programme.', 'সঠিক ন্যূনতম স্কোর (যেমন IELTS 5.5 বা 6.0) প্রতি institution আর programme অনুযায়ী ঠিক হয়, জাতীয়ভাবে OIF দ্বারা না — আপনার নিজের programme দেখুন।'),
    groups: ['program', 'visa'],
    sources: [HU_OIF_STUDENT_PERMIT],
  },
  {
    id: 'funds',
    name: b('Proof of means of subsistence', 'Means of subsistence-র প্রমাণ'),
    why: b('OIF requirement: proof that you can cover subsistence, accommodation, return/onward travel and healthcare costs from legally acquired income and savings — a bank-account statement, a notarised family declaration of support with proof the supporter can provide it, a document on regular income, or other credible means such as a scholarship certificate.', 'OIF-এর শর্ত: আইনগতভাবে অর্জিত income আর savings থেকে subsistence, বাসস্থান, ফিরতি/চলমান travel, আর স্বাস্থ্যসেবার খরচ কভার করতে পারার প্রমাণ — একটি bank-account statement, একটি notarised family declaration of support (supporter দিতে পারেন এমন প্রমাণ সহ), নিয়মিত income-এর একটি document, বা একটি scholarship certificate-এর মতো অন্য credible means।'),
    who: CONSULATE,
    when: b('With the application, and again at any extension.', 'Application-এর সঙ্গে, আর যেকোনো extension-এর সময় আবার।'),
    where: b('Submitted at the consulate covering Bangladesh.', 'Bangladesh-এর জন্য দায়িত্বে থাকা consulate-এ জমা দিতে হয়।'),
    prepare: b('No single official minimum confirmed (re-checked 14 December 2026). Order: ask Consulate/VFS first, then university, then pay tuition; get balance figure, statement months and sponsor wording in writing before paying (exact question in funds answer).', 'একক অফিসিয়াল minimum নিশ্চিত হয়নি (14 December 2026-এ আবার দেখা)। ক্রম: আগে Consulate/VFS, তারপর university, তারপর tuition; টাকা দেওয়ার আগে balance-এর অঙ্ক, statement-এর মাস ও sponsor wording লিখিতভাবে নিন (হুবহু প্রশ্ন funds উত্তরে)।'),
    groups: ['visa', 'bangladesh'],
    status: 'not-verified',
    sources: [HU_OIF_STUDENT_PERMIT],
  },
  {
    id: 'insurance',
    name: b('Proof of health insurance', 'Health insurance-র প্রমাণ'),
    why: b('OIF requirement for the residence permit itself: documentary evidence of access to comprehensive health insurance covering all healthcare services, or the ability to cover their cost.', 'Residence permit-এর জন্যই OIF-এর শর্ত: সব healthcare service কভার করা comprehensive health insurance-এ access-এর documentary প্রমাণ, বা তার খরচ কভার করার সক্ষমতা।'),
    who: b('A qualifying health-insurance arrangement, or the National Health Insurance Fund of Hungary (NEAK) by agreement.', 'একটি যোগ্য health-insurance ব্যবস্থা, বা agreement দিয়ে National Health Insurance Fund of Hungary (NEAK)।'),
    when: b('With the application, and maintained throughout your stay.', 'Application-এর সঙ্গে, আর থাকার পুরো সময় বজায় রাখা।'),
    where: b('Shown to the consulate with the application; arranged with NEAK or an insurer after admission.', 'Application-এর সঙ্গে consulate-কে দেখাতে হয়; ভর্তির পর NEAK বা একটি insurer-এর সাথে ব্যবস্থা করতে হয়।'),
    prepare: b('A Stipendium Hungaricum scholarship holder has this covered by the scholarship; a self-financed student should confirm the current arrangement and cost directly with their chosen institution’s international office, since the one cost figure found for this guide was on an older page.', 'একজন Stipendium Hungaricum scholarship holder-এর জন্য এটা scholarship দিয়ে কভার করা থাকে; একজন self-financed student-এর তার বাছা institution-এর international office-এর সাথে সরাসরি বর্তমান ব্যবস্থা আর খরচ নিশ্চিত করা উচিত, কারণ এই guide-এর জন্য পাওয়া একমাত্র খরচের সংখ্যাটা একটি পুরনো page-এ ছিল।'),
    groups: ['visa', 'arrival'],
    status: 'partly-verified',
    sources: [HU_OIF_STUDENT_PERMIT, HU_SIH_HEALTH],
  },
  {
    id: 'photo',
    name: b('Facial photograph (and fingerprints on arrival)', 'মুখের ছবি (আর পৌঁছানোর পর fingerprint)'),
    why: b('OIF requires one facial photograph attached to the application, and takes a facial photograph and fingerprints when the residence permit (comprising biometric data) is issued.', 'OIF application-এর সঙ্গে একটি মুখের ছবি সংযুক্ত করা চায়, আর residence permit (biometric data অন্তর্ভুক্ত) ইস্যু করার সময় একটি মুখের ছবি আর fingerprint নেয়।'),
    who: CONSULATE,
    when: b('With the application; fingerprints are taken as part of the issuance process.', 'Application-এর সঙ্গে; ইস্যু করার প্রক্রিয়ার অংশ হিসেবে fingerprint নেওয়া হয়।'),
    where: b('At the consulate covering Bangladesh.', 'Bangladesh-এর জন্য দায়িত্বে থাকা consulate-এ।'),
    prepare: b('Bring a recent, compliant photo; the application is only deemed received once the administrative fee is paid and the photo/fingerprint/signature are recorded.', 'একটি সাম্প্রতিক, উপযুক্ত ছবি সাথে নিয়ে যান; administrative fee পরিশোধ হলে আর ছবি/fingerprint/signature রেকর্ড হলেই application গ্রহণ করা হয়েছে বলে ধরা হয়।'),
    groups: ['general', 'visa'],
    sources: [HU_OIF_STUDENT_PERMIT],
  },
];

// ------------------------------------------------------------------ costs (source's own currency, never converted)

const BME_APPLICATION_FEE: GuideCost = { id: 'bme-application-fee', label: b('University application fee (example: BME)', 'University application fee (উদাহরণ: BME)'), value: b('EUR 150, a non-refundable application fee for Bachelor’s/Master’s/preparatory applicants at BME', 'BME-তে Bachelor\'s/Master\'s/preparatory আবেদনকারীদের জন্য EUR 150, একটি non-refundable application fee'), amount: { value: 150, currency: 'EUR', period: 'one-time' }, source: HU_BME_ADMISSION };
const DEBRECEN_FEES: GuideCost = { id: 'debrecen-application-fees', label: b('University application + entrance-exam fee (example: University of Debrecen)', 'University application + entrance-exam fee (উদাহরণ: University of Debrecen)'), value: b('USD 150 application fee plus USD 350 entrance-exam fee at the University of Debrecen, both non-refundable', 'University of Debrecen-এ USD 150 application fee সঙ্গে USD 350 entrance-exam fee, দুটোই non-refundable'), amount: { value: 150, max: 500, currency: 'USD', period: 'one-time' }, source: HU_DEBRECEN_FEES };
const SEMMELWEIS_ADMISSION_FEE: GuideCost = { id: 'semmelweis-admission-fee', label: b('Admission-procedure fee (example: Semmelweis University)', 'Admission-procedure fee (উদাহরণ: Semmelweis University)'), value: b('EUR 75 admission-procedure fee at Semmelweis University', 'Semmelweis University-তে EUR 75 admission-procedure fee'), amount: { value: 75, currency: 'EUR', period: 'one-time' }, source: HU_SEMMELWEIS_FEES };
const PERMIT_FEE: GuideCost = { id: 'residence-permit-fee', label: b('Residence permit + entry visa fee (consulate)', 'Residence permit + entry visa fee (consulate)'), value: b('EUR 110 at a diplomatic/consular post (OIF); in Dhaka VFS Global lists Study visa fee BDT 15,808 + service charge BDT 4,845 = BDT 20,653 per applicant, non-refundable (read 14 December 2026; re-confirm BDT total at booking). Extension in Hungary HUF 26,000; appeal EUR 160 (OIF) / BDT 23,828 (VFS page).', 'Diplomatic/consular post-এ EUR 110 (OIF); ঢাকায় VFS Global Study-র জন্য visa fee BDT 15,808 + service charge BDT 4,845 = আবেদনকারীপ্রতি BDT 20,653 বলে, non-refundable (14 December 2026-এ পড়া; booking-এ BDT মোট আবার নিশ্চিত করুন)। Hungary-তে extension HUF 26,000; appeal EUR 160 (OIF) / BDT 23,828 (VFS page)।'), amount: { value: 110, currency: 'EUR', period: 'one-time' }, source: HU_VFS_DHAKA };
const FIRST_YEAR_KNOWN: GuideCost = { id: 'first-year-known', label: b('First year total (estimate with living; cash-before-visa separate)', 'প্রথম বছর মোট (থাকা-খাওয়াসহ estimate; visa-র আগে নগদ আলাদা)'), value: b('ESTIMATE (university living estimates, not OIF figures; 12 months). BME bachelor, Budapest: tuition EUR 6,400–7,600 + application EUR 150 + permit EUR 110 + living about EUR 700+/month x12 = EUR 8,400+ (BME FAQ) = about EUR 15,060–16,260+ for year 1, plus VFS BDT 4,845 service charge, flight, insurance if separate, and rental deposit. Debrecen bachelor: tuition USD 6,000–10,000 + application/entrance USD 500 + living about USD 800/month x12 = USD 9,600 (University of Debrecen estimate) = about USD 16,100–20,100, plus BDT 20,653 Dhaka visa/VFS total and flight. CASH BEFORE VISA is different: Bangladeshi Debrecen applicants under USD 10,000 tuition must pre-pay before visa documents — yearly fee + general deposit (tuition page, deposit amount unstated) OR 1.5-year tuition (visa page; e.g. USD 7,000 tuition = USD 10,500 pre-pay, of which USD 3,500 is year-2 money paid early, not extra year-1 cost). Get the exact pre-pay amount, deposit, refund-on-visa-refusal and what it covers IN WRITING from Debrecen before transferring. Stipendium Hungaricum: tuition EUR 0, stipend HUF 43,700/month + dormitory or HUF 40,000/month — compare with EUR 700+/USD 800 monthly living estimates: you still need your own extra funds and travel money.', 'ESTIMATE (university-র থাকা-খাওয়ার estimate, OIF অঙ্ক নয়; 12 মাস)। BME bachelor, Budapest: tuition EUR 6,400–7,600 + application EUR 150 + permit EUR 110 + থাকা-খাওয়া মাসে প্রায় EUR 700+ x12 = EUR 8,400+ (BME FAQ) = প্রথম বছরে প্রায় EUR 15,060–16,260+, সঙ্গে VFS service charge BDT 4,845, বিমানভাড়া, আলাদা হলে insurance, ও বাসা deposit। Debrecen bachelor: tuition USD 6,000–10,000 + application/entrance USD 500 + থাকা-খাওয়া মাসে প্রায় USD 800 x12 = USD 9,600 (University of Debrecen estimate) = প্রায় USD 16,100–20,100, সঙ্গে ঢাকায় visa/VFS মোট BDT 20,653 ও বিমানভাড়া। VISA-র আগে নগদ আলাদা বিষয়: USD 10,000-র কম tuition-এ বাংলাদেশি Debrecen আবেদনকারীকে visa document-এর আগে আগাম দিতে হয় — বছরের fee + general deposit (tuition page, deposit-এর অঙ্ক বলা নেই) অথবা 1.5 বছরের tuition (visa page; যেমন USD 7,000 tuition হলে আগাম USD 10,500, যার USD 3,500 দ্বিতীয় বছরের টাকা আগাম দেওয়া, প্রথম বছরের বাড়তি খরচ নয়)। টাকা পাঠানোর আগে Debrecen থেকে সঠিক আগাম অঙ্ক, deposit, visa refuse হলে refund ও এতে কী কভার হয় লিখিতভাবে নিন। Stipendium Hungaricum: tuition EUR 0, stipend মাসে HUF 43,700 + dormitory বা মাসে HUF 40,000 — মাসিক EUR 700+/USD 800 থাকা-খাওয়ার estimate-এর সঙ্গে মেলান: নিজের বাড়তি টাকা ও travel-এর টাকা তবু লাগবে।'), status: 'partly-verified', source: HU_BME_FAQ };
const UNVERIFIED: GuideCost[] = [
  { id: 'funds-amount', label: b('Minimum funds to show', 'দেখানোর ন্যূনতম টাকা'), value: b('No single official nationwide figure was confirmed on OIF pages re-checked 14 December 2026; OIF asks for documented "sufficient resources". Before paying tuition, get balance figure, statement months and sponsor documents in writing from Consulate/VFS first, then the university (exact question in the funds answer). Preparation target only: 12 months living estimate (EUR 700+/month Budapest, USD 800/month Debrecen) — not an official minimum.', '14 December 2026-এ আবার দেখা OIF page-এ কোনো একক official জাতীয় সংখ্যা নিশ্চিত হয়নি; OIF documented "sufficient resources" চায়। Tuition দেওয়ার আগে আগে Consulate/VFS, তারপর university থেকে balance-এর অঙ্ক, statement-এর মাস ও sponsor document লিখিতভাবে নিন (হুবহু প্রশ্ন funds উত্তরে)। শুধু প্রস্তুতির লক্ষ্য: 12 মাসের থাকা-খাওয়ার estimate (Budapest মাসে EUR 700+, Debrecen মাসে USD 800) — অফিসিয়াল minimum নয়।'), status: 'not-verified', source: HU_OIF_STUDENT_PERMIT },
  { id: 'living', label: b('Living costs (university estimates)', 'থাকা-খাওয়ার খরচ (university estimate)'), value: b('Estimate, not an OIF figure: BME FAQ puts a Budapest student budget at about EUR 700 or more/month (shared room EUR 250–450, studio EUR 450–600); University of Debrecen estimates about USD 800/month in Debrecen (shared private accommodation, food, materials, local transport; tuition excluded). Your city, housing and lifestyle decide the real figure — get dormitory/rent price in writing before accepting.', 'Estimate, OIF অঙ্ক নয়: BME FAQ Budapest-এ student budget মাসে প্রায় EUR 700 বা বেশি বলে (shared room EUR 250–450, studio EUR 450–600); University of Debrecen Debrecen-এ মাসে প্রায় USD 800 estimate দেয় (shared private accommodation, খাবার, materials, local transport; tuition বাদে)। আসল অঙ্ক আপনার শহর, বাসা ও জীবনযাপনে ঠিক হবে — accept করার আগে dormitory/ভাড়ার দাম লিখিতভাবে নিন।'), status: 'partly-verified', source: HU_DEBRECEN_COST_LIVING },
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
        [b('The examples below — BME, Semmelweis University, ELTE and the University of Debrecen — are listed alphabetically by their English initials, not ordered by quality. Hungarian public universities set their own tuition, admission requirements and application deadlines per programme, and all four accept self-financed, fee-paying applicants alongside Stipendium Hungaricum scholarship holders through two separate application routes, so check the exact programme on the institution’s own admissions page.', 'নিচের উদাহরণ — BME, Semmelweis University, ELTE, আর University of Debrecen — তাদের ইংরেজি আদ্যক্ষর অনুযায়ী বর্ণানুক্রমে, মান অনুযায়ী নয়। Hungarian public university-গুলো প্রতি programme-এ নিজস্ব tuition, ভর্তির শর্ত, আর application deadline ঠিক করে, আর চারটাই দুটো আলাদা application route-এর মধ্য দিয়ে Stipendium Hungaricum scholarship holder-দের পাশাপাশি self-financed, fee-paying আবেদনকারীদের গ্রহণ করে, তাই institution-এর নিজের admissions page-এ সঠিক programme দেখুন।')], [HU_BME_ADMISSION]),
      { embed: 'universities' as const },
    ],
  },
  { id: 'work', title: b('Working while studying', 'পড়ার সময় কাজ'), items: [work('work'), insurance('insurance')] },
  { id: 'visa', title: b('Student visa and residence permit', 'Student visa আর residence permit'), items: [visaRequired('visa-required'), visaProcess('visa-process'), funds('funds')] },
];

// ------------------------------------------------------------------ Bachelor's

const BACHELORS: DegreeGuide = {
  level: 'bachelors',
  card: b('Mostly English-taught at the universities below · apply via each institution’s own system (self-financed) or Tempus Public Foundation (Stipendium Hungaricum) · residence-permit process ≈ 1–2 months', 'নিচের university-গুলোতে অধিকাংশ ইংরেজি-মাধ্যম · প্রতিষ্ঠানের নিজস্ব system-এ আবেদন (self-financed) বা Tempus Public Foundation (Stipendium Hungaricum) · residence-permit process ≈ 1–2 মাস'),
  intro: b(
    'Hungarian public universities offer many English-taught Bachelor’s programmes for international students. A Bangladeshi applicant applies either as a self-financed, fee-paying student directly through the university’s own online application system, or for the Stipendium Hungaricum scholarship through Tempus Public Foundation’s online system plus a mandatory nomination from Bangladesh’s own Sending Partner (the Secondary and Higher Education Division, Ministry of Education) — the two routes have different deadlines and are not interchangeable. As a Bangladeshi applicant you also need a Hungarian residence permit for the purpose of studies, applied for before a Hungarian diplomatic or consular mission, which OIF’s own factsheet says takes up to about two months to decide.',
    "Hungarian public university-গুলো international student-দের জন্য অনেক ইংরেজি-মাধ্যম Bachelor's programme দেয়। একজন Bangladeshi আবেদনকারী হয় university-র নিজস্ব online application system-এর মাধ্যমে সরাসরি self-financed, fee-paying student হিসেবে আবেদন করেন, বা Tempus Public Foundation-এর online system-এর মাধ্যমে Stipendium Hungaricum scholarship-এর জন্য আবেদন করেন সঙ্গে Bangladesh-এর নিজের Sending Partner (Secondary and Higher Education Division, Ministry of Education)-এর একটি বাধ্যতামূলক nomination — দুই route-এর আলাদা deadline আছে আর একটা অন্যটার বদলি না। Bangladeshi আবেদনকারী হিসেবে আপনার Hungarian diplomatic বা consular mission-এ আবেদন করা পড়ার উদ্দেশ্যে একটি Hungarian residence permit-ও লাগে, যা OIF-এর নিজের factsheet বলে সিদ্ধান্ত নিতে প্রায় দুই মাস পর্যন্ত সময় নেয়।",
  ),
  costs: { official: [BME_APPLICATION_FEE, DEBRECEN_FEES, PERMIT_FEE], estimates: [FIRST_YEAR_KNOWN, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Most asked: requirements and HSC', 'সবচেয়ে বেশি জিজ্ঞাসা: শর্ত আর HSC'),
      items: [
        qa(
          'requirements',
          b("What do you need to study a Bachelor's in Hungary from Bangladesh?", "Bangladesh থেকে Hungary-তে Bachelor's পড়তে কী কী লাগে?"),
          [b('A secondary-school leaving certificate (your institution assesses it; the University of Debrecen states general study-gap limits of up to 2 years for foundation/undergraduate applicants from Bangladesh, Pakistan, Syria, Afghanistan, Myanmar and Yemen specifically, a narrower limit than its general 4-year rule), the English (or other) language proficiency the programme is taught in, an application through the institution’s own system by its deadline (or through Tempus Public Foundation plus Bangladesh’s own nomination, for Stipendium Hungaricum), and — since Bangladesh is not EU/EEA — a Hungarian residence permit for study purposes applied for at the consulate covering Bangladesh.', 'একটি secondary-school leaving সনদ (আপনার institution এটা মূল্যায়ন করে; University of Debrecen বিশেষভাবে Bangladesh, Pakistan, Syria, Afghanistan, Myanmar, আর Yemen থেকে foundation/undergraduate আবেদনকারীদের জন্য সর্বোচ্চ 2 বছরের সাধারণ study-gap সীমা বলে, যা তার সাধারণ 4-বছরের নিয়মের চেয়ে সংকীর্ণ), programme যে ভাষায় (ইংরেজি বা অন্য) পড়ানো হয় তার দক্ষতা, institution-এর নিজস্ব system-এর মাধ্যমে deadline-এর মধ্যে একটি application (বা Stipendium Hungaricum-এর জন্য Tempus Public Foundation প্লাস Bangladesh-এর নিজের nomination-এর মাধ্যমে), আর — Bangladesh EU/EEA না হওয়ায় — Bangladesh-এর জন্য দায়িত্বে থাকা consulate-এ আবেদন করা পড়ার উদ্দেশ্যে একটি Hungarian residence permit।'), CHECK_UNI],
          [HU_DEBRECEN_ADMISSION, HU_OIF_STUDENT_PERMIT],
          { status: 'partly-verified' },
        ),
        qa(
          'hsc',
          b('Can you go straight into a Bachelor’s after HSC?', 'HSC শেষ করে কি সরাসরি Bachelor\'s-এ যাওয়া যায়?'),
          [b('Yes, in general — Hungarian institutions accept a secondary-school leaving certificate such as the Bangladeshi HSC for Bachelor’s admission, assessed per institution and programme, and several (e.g. the University of Debrecen) accept applications directly from students in their final year of secondary school. A dedicated, nationwide HSC-grade-conversion rule was not found on an official page for this guide — each institution converts or assesses grades its own way, so check with your chosen institution’s admissions office directly. Decision path (no national conversion exists, so the institution’s written answer IS the rule for you): before any fee, email the programme admissions office exactly: “I have a Bangladeshi HSC (GPA X, year Y, subjects ...). (1) Is it accepted for direct bachelor entry to [programme, intake]? (2) What grade conversion/minimum do you apply to HSC? (3) Is a foundation/preparatory year required for me? (4) What entrance exam subjects?” Send transcript scan with the email, keep the written reply, and do not pay application/tuition until (1)–(3) are answered. If two institutions answer differently, both can be right — apply where direct entry is confirmed in writing.', 'হ্যাঁ, সাধারণভাবে — Hungarian institution-গুলো Bachelor\'s ভর্তির জন্য Bangladeshi HSC-র মতো একটি secondary-school leaving সনদ গ্রহণ করে, প্রতি institution আর programme অনুযায়ী মূল্যায়িত, আর কয়েকটা (যেমন University of Debrecen) secondary school-এর শেষ বর্ষের student-দের থেকে সরাসরি application গ্রহণ করে। এই guide-এর জন্য একটি নির্দিষ্ট, জাতীয় HSC-grade-conversion নিয়ম কোনো official page-এ পাওয়া যায়নি — প্রতিটি institution নিজের উপায়ে grade convert বা মূল্যায়ন করে, তাই সরাসরি আপনার বাছা institution-এর admissions office-এর সাথে চেক করুন। সিদ্ধান্ত-পথ (জাতীয় conversion নেই, তাই institution-এর লিখিত উত্তরই আপনার জন্য নিয়ম): কোনো fee-র আগে programme admissions office-কে হুবহু লিখুন: “I have a Bangladeshi HSC (GPA X, year Y, subjects ...). (1) Is it accepted for direct bachelor entry to [programme, intake]? (2) What grade conversion/minimum do you apply to HSC? (3) Is a foundation/preparatory year required for me? (4) What entrance exam subjects?” Email-এর সঙ্গে transcript scan পাঠান, লিখিত উত্তর রাখুন, আর (১)–(৩)-এর উত্তর না পেলে application/tuition দেবেন না। দুই institution আলাদা উত্তর দিলে দুটোই ঠিক হতে পারে — যেখানে সরাসরি ভর্তি লিখিতভাবে নিশ্চিত, সেখানে আবেদন করুন।')],
          [HU_DEBRECEN_ADMISSION],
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
          [b('For self-financed study at BME: applications for the February 2027 intake run 15 October – 15 November 2026, with a non-refundable EUR 150 application fee. At the University of Debrecen: 1 November 2026 for January/February 2027 intake, and 15 May 2027 for September 2027 intake, with a USD 150 application fee plus a USD 350 entrance-exam fee. At ELTE: applications generally open in November, with self-funded deadlines between the end of April and mid-July depending on the programme. For Stipendium Hungaricum instead, submit to Tempus Public Foundation by 15 January 2027, 2 p.m. CET (7 p.m. Dhaka), and separately to Bangladesh’s Sending Partner by its own deadline — do not use the university’s own self-financed application form if you are applying for the scholarship.', 'BME-তে self-financed পড়ার জন্য: February 2027 intake-এর জন্য application 15 October – 15 November 2026 চলে, একটি non-refundable EUR 150 application fee সহ। University of Debrecen-এ: January/February 2027 intake-এর জন্য 1 November 2026, আর September 2027 intake-এর জন্য 15 May 2027, একটি USD 150 application fee সঙ্গে USD 350 entrance-exam fee সহ। ELTE-তে: application সাধারণত November-এ খোলে, programme অনুযায়ী self-funded deadline end of April থেকে mid-July-র মধ্যে। Stipendium Hungaricum-এর জন্য পরিবর্তে, 15 January 2027, 2 p.m. CET (7 p.m. Dhaka)-এর মধ্যে Tempus Public Foundation-এ জমা দিন, আর আলাদাভাবে Bangladesh-এর Sending Partner-এর নিজের deadline-এর মধ্যে — scholarship-এর জন্য আবেদন করলে university-র নিজস্ব self-financed application form ব্যবহার করবেন না।')],
          [HU_BME_ADMISSION, HU_DEBRECEN_ADMISSION, HU_ELTE, HU_SH_CALL_BA_MA_OTM],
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
          b('How much IELTS do you need for a Bachelor’s?', 'Bachelor\'s-এ IELTS কত লাগে?'),
          [b('Not a single national minimum — set per institution and programme. BME’s general minimum for Bachelor’s/one-tier Master’s programmes is IELTS 5.5 overall (Cambridge B2 First 160, TOEFL iBT 72, or equivalent, at CEFR level B2), with a lower B1-level requirement (IELTS 4.5) for its preparatory programmes; the University of Debrecen requires an "upper-intermediate (B2)" proctored certificate — its own programme pages give the IELTS equivalent as 5.5 for BSc examples (e.g. Commerce and Marketing, Vehicle/Computer Science Engineering) — with exemptions for native speakers or English-medium secondary/higher education. ELTE is programme-specific, not one figure: e.g. International Business Economics BA requires IELTS 6.0 overall. Semmelweis General Medicine IELTS figure was not found on its official admission pages re-checked 14 December 2026 — before paying its EUR 75 admission fee, email Semmelweis: “What IELTS overall (and per-band) score is required for General Medicine, and is an entrance exam taken instead?” Always confirm your exact programme in writing.', 'একক জাতীয় ন্যূনতম না — প্রতি institution আর programme অনুযায়ী ঠিক হয়। BME-র Bachelor\'s/one-tier Master\'s programme-এর জন্য সাধারণ ন্যূনতম IELTS 5.5 overall (Cambridge B2 First 160, TOEFL iBT 72, বা সমতুল্য, CEFR level B2-তে), তার preparatory programme-এর জন্য একটি কম B1-level শর্ত (IELTS 4.5) সহ; University of Debrecen "upper-intermediate (B2)" proctored সনদ চায় — তার নিজের programme page BSc উদাহরণে (যেমন Commerce and Marketing, Vehicle/Computer Science Engineering) IELTS সমতুল্য 5.5 দেয় — native speaker বা ইংরেজি-মাধ্যম secondary/higher education-এর exemption সহ। ELTE programme অনুযায়ী, একক অঙ্ক নয়: যেমন International Business Economics BA-তে IELTS 6.0 overall লাগে। Semmelweis General Medicine-এর IELTS অঙ্ক 14 December 2026-এ আবার দেখা তার অফিসিয়াল admission page-এ পাওয়া যায়নি — EUR 75 admission fee দেওয়ার আগে Semmelweis-কে লিখুন: “What IELTS overall (and per-band) score is required for General Medicine, and is an entrance exam taken instead?” সবসময় নির্দিষ্ট programme লিখিতভাবে নিশ্চিত করুন।')],
          [HU_BME_ADMISSION, HU_DEBRECEN_ADMISSION, HU_DEBRECEN_PROGRAMME_IELTS, HU_ELTE_PROGRAMME_IELTS],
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
          b("How much is a Bachelor's in Hungary?", "Hungary-তে Bachelor's-এ খরচ কত?"),
          [b('There is no single national figure: most non-EU Bachelor’s programmes at BME range from about EUR 3,200 to EUR 3,800 per semester (preparatory programmes are in the same range); the University of Debrecen’s non-medical Bachelor’s programmes range from about USD 6,000 to USD 10,000 a year (medicine and dentistry cost far more, both USD 19,500 a year in 2027/28), and the University of Debrecen states a Bangladesh-specific rule that for programmes under USD 10,000, the full yearly tuition fee plus a general deposit must be paid before receiving visa-supporting documents. Discrepancy on the same university site: its tuition page says yearly fee plus a general deposit, while its Visa and Residence Permit page says, from September 2025, 1.5-year tuition before visa documents for programmes under USD 10,000. Both are official Debrecen pages, re-checked 14 December 2026, and the general-deposit amount is stated on neither. Cash example: USD 7,000/year tuition = USD 10,500 pre-pay under the 1.5-year rule (USD 3,500 of it is year-2 money early). Before transferring, get from Debrecen in writing: (1) exact pre-pay total for your programme, (2) deposit amount and when it is returned/used, (3) refund if visa is refused or you withdraw, (4) bank account/reference wording. Do not pay an agent’s figure. Stipendium Hungaricum waives tuition entirely.', 'কোনো একক জাতীয় সংখ্যা নেই: BME-তে অধিকাংশ non-EU Bachelor\'s programme প্রতি সেমিস্টারে প্রায় EUR 3,200 থেকে EUR 3,800-র মধ্যে (preparatory programme একই range-এ); University of Debrecen-এর non-medical Bachelor\'s programme বছরে প্রায় USD 6,000 থেকে USD 10,000-র মধ্যে (medicine আর dentistry অনেক বেশি, 2027/28-এ দুটোই বছরে USD 19,500), আর University of Debrecen একটি Bangladesh-specific নিয়ম বলে যে USD 10,000-র কম programme-এর জন্য, visa-সহায়ক document পাওয়ার আগে পূর্ণ বছরের tuition fee সঙ্গে একটি general deposit দিতে হবে। একই university site-এ দ্বিমত: tuition page বলে বছরের fee সঙ্গে general deposit, আবার Visa and Residence Permit page বলে September 2025 থেকে USD 10,000-র কম programme-এ visa document-এর আগে 1.5 বছরের tuition। দুটোই Debrecen-এর অফিসিয়াল page, 14 December 2026-এ আবার দেখা, আর general deposit-এর অঙ্ক কোনোটিতেই বলা নেই। নগদের উদাহরণ: বছরে USD 7,000 tuition হলে 1.5-বছর নিয়মে আগাম USD 10,500 (এর USD 3,500 দ্বিতীয় বছরের টাকা আগাম)। পাঠানোর আগে Debrecen থেকে লিখিতভাবে নিন: (১) আপনার programme-এর সঠিক আগাম মোট, (২) deposit-এর অঙ্ক ও কবে ফেরত/ব্যবহার হবে, (৩) visa refuse বা withdraw করলে refund, (৪) bank account/reference-এর wording। Agent-এর অঙ্ক দেবেন না। Stipendium Hungaricum-এ tuition সম্পূর্ণ মাফ।'), CHECK_UNI],
          [HU_BME_TUITION, HU_DEBRECEN_FEES, HU_DEBRECEN_VISA],
          { status: 'partly-verified', discrepancy: b('Debrecen tuition page: yearly fee + general deposit. Debrecen visa page: 1.5-year tuition from September 2025. Confirm in writing before paying.', 'Debrecen tuition page: বছরের fee + general deposit। Debrecen visa page: September 2025 থেকে 1.5 বছরের tuition। টাকা দেওয়ার আগে লিখিতভাবে নিশ্চিত করুন।') },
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
  card: b('A relevant Bachelor’s needed · many programmes taught in English · same two application routes as Bachelor’s', 'সম্পর্কিত Bachelor\'s লাগে · অনেক programme ইংরেজিতে পড়ানো হয় · Bachelor\'s-এর মতোই একই দুটো application route'),
  intro: b(
    'Master’s study in Hungary follows the same two-route pattern as Bachelor’s: apply directly to the university as a self-financed applicant, or through Tempus Public Foundation plus Bangladesh’s own Sending Partner nomination for Stipendium Hungaricum. You need a Bachelor’s degree (or equivalent) relevant to the programme; the University of Debrecen allows a longer study gap for graduate applicants from Bangladesh (up to 4 years, versus its general 6-year rule). English-taught options are wide at BME, Semmelweis University (postgraduate programmes such as its MSc courses) and others. As a Bangladeshi applicant you still need the Hungarian residence permit for study purposes once admitted.',
    "Hungary-তে Master's পড়া Bachelor's-এর মতোই একই দুই-route ধারা অনুসরণ করে: university-তে সরাসরি self-financed আবেদনকারী হিসেবে আবেদন করুন, বা Stipendium Hungaricum-এর জন্য Tempus Public Foundation প্লাস Bangladesh-এর নিজের Sending Partner nomination-এর মাধ্যমে। Programme-এর সাথে সম্পর্কিত একটি Bachelor's degree (বা সমতুল্য) লাগে; University of Debrecen Bangladesh থেকে graduate আবেদনকারীদের জন্য একটি দীর্ঘতর study gap অনুমতি দেয় (সর্বোচ্চ 4 বছর, তার সাধারণ 6-বছরের নিয়মের তুলনায়)। BME, Semmelweis University (এর MSc course-এর মতো postgraduate programme), আর অন্যদের মধ্যে ইংরেজি-মাধ্যম option অনেক বিস্তৃত। Bangladeshi আবেদনকারী হিসেবে ভর্তি হলে আপনার এখনো পড়ার উদ্দেশ্যে Hungarian residence permit লাগে।",
  ),
  costs: { official: [BME_APPLICATION_FEE, DEBRECEN_FEES, SEMMELWEIS_ADMISSION_FEE, PERMIT_FEE], estimates: [FIRST_YEAR_KNOWN, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'bachelor',
          b("What do you need for a Master's in Hungary?", "Hungary-তে Master's-এ কী লাগে?"),
          [b('A Bachelor’s degree (or equivalent) from a university, generally in a field related to the Master’s programme, plus two recommendation letters and a detailed CV for graduate applications at the University of Debrecen; other institutions set their own faculty-level academic requirements. The University of Debrecen specifically caps the acceptable study gap at 4 years for graduate applicants who are citizens of Bangladesh, Pakistan, Syria, Afghanistan, Myanmar or Yemen (its general rule for other applicants is up to 6 years).', 'একটি university-র একটি Bachelor\'s degree (বা সমতুল্য), সাধারণত Master\'s programme-এর সাথে সম্পর্কিত একটি field-এ, সঙ্গে University of Debrecen-এ graduate application-এর জন্য দুটো recommendation letter আর একটি বিস্তারিত CV; অন্য institution নিজস্ব faculty-level academic শর্ত ঠিক করে। University of Debrecen বিশেষভাবে Bangladesh, Pakistan, Syria, Afghanistan, Myanmar, বা Yemen-এর নাগরিক graduate আবেদনকারীদের জন্য গ্রহণযোগ্য study gap 4 বছরে সীমাবদ্ধ করে (অন্য আবেদনকারীদের জন্য তার সাধারণ নিয়ম সর্বোচ্চ 6 বছর)।')],
          [HU_DEBRECEN_ADMISSION],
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
          [b('The same deadlines and two routes as Bachelor’s generally apply: self-financed applicants use each university’s own online system by its own deadline (BME: 15 October–15 November 2026 for the February 2027 intake; University of Debrecen: 1 November 2026 or 15 May 2027 depending on intake), while Stipendium Hungaricum applicants submit to Tempus Public Foundation by 15 January 2027, 2 p.m. CET (7 p.m. Dhaka), plus a separate nomination from Bangladesh’s Sending Partner. Semmelweis University’s admission-procedure fee for its programmes is EUR 75, separate from any university application fee.', 'Bachelor\'s-এর মতোই একই deadline আর দুই route সাধারণত প্রযোজ্য: self-financed আবেদনকারীরা প্রতিটি university-র নিজস্ব online system তার নিজের deadline-এর মধ্যে ব্যবহার করেন (BME: February 2027 intake-এর জন্য 15 October–15 November 2026; University of Debrecen: intake অনুযায়ী 1 November 2026 বা 15 May 2027), যখন Stipendium Hungaricum আবেদনকারীরা 15 January 2027, 2 p.m. CET (7 p.m. Dhaka)-এর মধ্যে Tempus Public Foundation-এ জমা দেন, সঙ্গে Bangladesh-এর Sending Partner থেকে একটি আলাদা nomination। Semmelweis University-র programme-এর জন্য admission-procedure fee EUR 75, যেকোনো university application fee থেকে আলাদা।')],
          [HU_BME_ADMISSION, HU_DEBRECEN_ADMISSION, HU_SEMMELWEIS_FEES, HU_SH_CALL_BA_MA_OTM],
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
          [b('Not a single national minimum — set per institution and programme. BME’s general minimum for Master’s programmes is IELTS 5.5 overall (CEFR B2), the same as its Bachelor’s-level requirement; the University of Debrecen requires the same upper-intermediate (B2) proctored certificate, but MSc examples can be higher — Computer Science Engineering MSc states IELTS 6.0 (upper-B2) — so BSc 5.5 does not guarantee MSc entry. ELTE MA examples range IELTS 5.5–6.0 (some C1 programmes 7.0). Before paying, get your programme’s IELTS overall/per-band and MOI-exemption answer in writing.', 'একক জাতীয় ন্যূনতম না — প্রতি institution আর programme অনুযায়ী ঠিক হয়। BME-র Master\'s programme-এর জন্য সাধারণ ন্যূনতম IELTS 5.5 overall (CEFR B2), তার Bachelor\'s-level শর্তের মতোই; University of Debrecen একই upper-intermediate (B2) proctored সনদ চায়, কিন্তু MSc উদাহরণ বেশি হতে পারে — Computer Science Engineering MSc IELTS 6.0 (upper-B2) বলে — তাই BSc-তে 5.5 মানেই MSc-তে চলবে না। ELTE MA উদাহরণে IELTS 5.5–6.0 (কিছু C1 programme-এ 7.0)। টাকা দেওয়ার আগে programme-এর IELTS overall/per-band ও MOI-exemption-এর উত্তর লিখিতভাবে নিন।')],
          [HU_BME_ADMISSION, HU_DEBRECEN_ADMISSION],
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
          b("How much is a Master's in Hungary?", "Hungary-তে Master's-এ খরচ কত?"),
          [b('BME’s Master’s programmes for non-EU students mostly range from about EUR 2,200 to EUR 4,000 per semester depending on the faculty and programme; Semmelweis University’s General Medicine programme (an MD/one-tier Master’s-equivalent) costs EUR 12,000 a semester or EUR 22,000 an academic year, with a 50% discount for Semmelweis alumni/students; the University of Debrecen’s non-medical Master’s programmes range from about USD 5,500 to USD 10,000 a year in 2027/28. None of this includes living costs, for which no single official figure was confirmed for this guide.', 'BME-র Master\'s programme non-EU student-দের জন্য faculty আর programme অনুযায়ী মূলত প্রতি সেমিস্টারে প্রায় EUR 2,200 থেকে EUR 4,000-র মধ্যে; Semmelweis University-র General Medicine programme (একটি MD/one-tier Master\'s-সমতুল্য) সেমিস্টারে EUR 12,000 বা academic year-এ EUR 22,000, Semmelweis alumni/student-দের জন্য 50% ছাড় সহ; University of Debrecen-এর non-medical Master\'s programme 2027/28-এ বছরে প্রায় USD 5,500 থেকে USD 10,000-র মধ্যে। এর মধ্যে থাকা-খাওয়ার খরচ ধরা নেই, যার জন্য এই guide-এর জন্য কোনো একক official সংখ্যা নিশ্চিত হয়নি।'), CHECK_UNI],
          [HU_BME_TUITION, HU_SEMMELWEIS_FEES, HU_DEBRECEN_FEES],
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
  card: b('A relevant Master’s needed · Stipendium Hungaricum doctoral scholarships use a separate call · same residence-permit process as other degrees', 'সম্পর্কিত Master\'s লাগে · Stipendium Hungaricum doctoral scholarship আলাদা call ব্যবহার করে · অন্য degree-র মতোই একই residence-permit process'),
  intro: b(
    'A Hungarian PhD generally needs a Master’s degree (or equivalent), two recommendation letters from former professors, and a proposed research topic (either from the host doctoral school’s own list or a new topic with a detailed description), per the University of Debrecen’s own requirements. Stipendium Hungaricum doctoral scholarships are covered by a separate Call for Applications from the bachelor’s/master’s/non-degree call reviewed for this guide, so its exact deadlines and Bangladesh eligibility were not independently re-confirmed here — check the doctoral call directly on stipendiumhungaricum.hu. As with other degree levels, Bangladeshi applicants need the Hungarian residence permit for study purposes once admitted.',
    "একটি Hungarian PhD-তে সাধারণত লাগে একটি Master's degree (বা সমতুল্য), আগের professor-দের থেকে দুটো recommendation letter, আর একটি প্রস্তাবিত research topic (host doctoral school-এর নিজের তালিকা থেকে বা একটি বিস্তারিত বিবরণ সহ নতুন topic), University of Debrecen-এর নিজের শর্ত অনুযায়ী। Stipendium Hungaricum doctoral scholarship এই guide-এর জন্য পড়া bachelor's/master's/non-degree call থেকে একটি আলাদা Call for Applications-এ চলে, তাই এর সঠিক deadline আর Bangladesh-র যোগ্যতা এখানে আলাদাভাবে পুনরায় নিশ্চিত করা হয়নি — stipendiumhungaricum.hu-এ সরাসরি doctoral call দেখুন। অন্য degree level-এর মতোই, Bangladeshi আবেদনকারীদের ভর্তি হলে পড়ার উদ্দেশ্যে Hungarian residence permit লাগে।",
  ),
  costs: { official: [PERMIT_FEE], estimates: [FIRST_YEAR_KNOWN, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'position',
          b('How do you get a PhD in Hungary?', 'Hungary-তে কীভাবে PhD পাওয়া যায়?'),
          [
            b('Apply to a doctoral school’s own programme as a self-financed, fee-paying applicant (the University of Debrecen’s PhD programmes range from about USD 6,500 to USD 16,900 a year in 2027/28 (Medical Sciences at the upper end), needing a Master’s degree, detailed CV, academic transcript, two recommendation letters and a research-topic proposal), or apply for a Stipendium Hungaricum doctoral scholarship — covered by its own separate doctoral Call; the Bangladesh partner page lists full-degree doctoral studies in any field, and the programme About page gives doctoral stipend HUF 140,000/month for the first 4 semesters and HUF 180,000/month for the second 4 (exchange-rate note dated 13 October 2025, so re-check in the 2027/2028 doctoral call itself, whose PDF was not directly read on 14 December 2026 due to a 429 limit). Exact institution-specific doctoral-admission processes beyond this general shape were not itemized nationally for this guide.', 'একটি doctoral school-এর নিজের programme-এ self-financed, fee-paying আবেদনকারী হিসেবে আবেদন করুন (University of Debrecen-এর PhD programme 2027/28-এ বছরে প্রায় USD 6,500 থেকে USD 16,900-র মধ্যে (সবচেয়ে ওপরে Medical Sciences), একটি Master\'s degree, বিস্তারিত CV, academic transcript, দুটো recommendation letter, আর একটি research-topic proposal চায়), বা একটি Stipendium Hungaricum doctoral scholarship-এর জন্য আবেদন করুন — তার নিজের আলাদা doctoral Call-এ কভার করা; Bangladesh partner page-এ যেকোনো field-এ full-degree doctoral studies আছে, আর programme-এর About page doctoral stipend দেয় প্রথম 4 semester মাসে HUF 140,000 ও পরের 4 semester মাসে HUF 180,000 (exchange-rate note 13 October 2025-এর, তাই 2027/2028 doctoral call-এই মিলিয়ে নিন; 429 সীমার কারণে 14 December 2026-এ সেই PDF সরাসরি পড়া যায়নি)। এই সাধারণ ধারার বাইরে সঠিক institution-specific doctoral-admission process এই guide-এর জন্য জাতীয়ভাবে তালিকাভুক্ত হয়নি।'),
            CHECK_UNI,
          ],
          [HU_DEBRECEN_FEES, HU_DEBRECEN_ADMISSION, HU_SH_PARTNERS_BD, HU_SH_ABOUT],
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
          [b('No single national PhD IELTS figure — doctoral schools differ widely. ELTE examples re-checked 14 December 2026: Earth Sciences/Biology/Physics PhD IELTS 5.5 (B2), Interdisciplinary Social Research IELTS 6, Education/Psychology IELTS 7.0 (C1); English-medium prior degree can exempt at ELTE. Decision path: shortlist doctoral school first, then email it: "What IELTS overall/per-band (or MOI exemption) do you require for [doctoral school, 2027 intake], and must it be valid at application or enrolment?" Do not book/pay for a test or application until answered. Stipendium doctoral deadline: the 2027/2028 doctoral call PDF was still not found on stipendiumhungaricum.hu on 14 December 2026 (2026/27 doctoral deadline was 15 January 2026, 2 p.m. CET); plan as if 15 January 2027, 2 p.m. CET (7 p.m. Dhaka) applies — prepare supervisor statement/research plan now, check the Apply page weekly, and confirm the real deadline in the doctoral call before relying on it.', 'জাতীয় একক PhD IELTS অঙ্ক নেই — doctoral school অনুযায়ী অনেক আলাদা। 14 December 2026-এ আবার দেখা ELTE উদাহরণ: Earth Sciences/Biology/Physics PhD IELTS 5.5 (B2), Interdisciplinary Social Research IELTS 6, Education/Psychology IELTS 7.0 (C1); ELTE-তে ইংরেজি-মাধ্যম আগের degree exemption দিতে পারে। সিদ্ধান্ত-পথ: আগে doctoral school বাছুন, তারপর লিখুন: "What IELTS overall/per-band (or MOI exemption) do you require for [doctoral school, 2027 intake], and must it be valid at application or enrolment?" উত্তর না পেলে test/application-এর টাকা দেবেন না। Stipendium doctoral deadline: 2027/2028 doctoral call PDF 14 December 2026-এও stipendiumhungaricum.hu-তে পাওয়া যায়নি (2026/27 doctoral deadline ছিল 15 January 2026, দুপুর 2টা CET); পরিকল্পনায় 15 January 2027 দুপুর 2টা CET (ঢাকায় সন্ধ্যা 7টা) ধরুন — supervisor statement/research plan এখনই তৈরি করুন, প্রতি সপ্তাহে Apply page দেখুন, আর আসল deadline doctoral call-এ নিশ্চিত না করে তার ওপর নির্ভর করবেন না।')],
          [HU_ELTE_PHD_IELTS, HU_SH_APPLY],
          { status: 'partly-verified' },
        ),
      ],
    },
    ...commonTail(),
    { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [after('after')] },
  ],
};

// ------------------------------------------------------------------ the country

export const HU_GUIDE: CountryGuide = {
  code: 'HU',
  checkedAt: HU_READ,
  sourcesPerSection: true,
  intro: b(
    'Start here: Stipendium Hungaricum 2027/2028 call is published, Bangladesh is eligible in any field at bachelor, master, one-tier master and doctoral level, deadline 15 January 2027, 2 p.m. CET (7 p.m. Dhaka) — but Tempus news of 11 December 2026 said the period will open soon, and no SHED circular was found on 14 December 2026, so prepare documents now and watch stipendiumhungaricum.hu and shed.gov.bd. It waives tuition and pays HUF 43,700/month plus dormitory or HUF 40,000/month, which does not cover all living costs; SHED nomination is mandatory. Self-financed tuition examples: BME about EUR 3,200–3,800/semester, Debrecen USD 6,000–10,000/year bachelor (2027/28; medicine/dentistry USD 19,500/year), Semmelweis General Medicine EUR 12,000/semester. Hungary is EU/Schengen but Bangladesh is not, so you need a study residence permit via VFS Global Dhaka (Nafi Tower, Gulshan 1): fee EUR 110 (Dhaka VFS total BDT 20,653 incl. BDT 4,845 service charge), decision within 60 days, no single official minimum-funds figure — documented sufficient resources plus tuition-payment proof; living estimate EUR 700+/month Budapest, USD 800/month Debrecen, so year-1 estimate about EUR 15,060–16,260+ (BME) or USD 16,100–20,100 (Debrecen) before flight/deposit. IELTS examples: BME/Debrecen BSc 5.5, Debrecen MSc/ELTE BA examples 6.0, PhD 5.5–7.0 by doctoral school. Work: 30 hours/week in term, full-time up to 90 days/year outside term. After graduating: job-seeking permit at most 9 months, not extendable. Family reunification is not granted to study-permit holders (exception: a child born in Hungary). First steps are in the FAQ below.',
    'এখান থেকে শুরু করুন: Stipendium Hungaricum 2027/2028 call প্রকাশিত, Bangladesh যেকোনো field-এ bachelor, master, one-tier master ও doctoral level-এ যোগ্য, deadline 15 January 2027 দুপুর 2টা CET (ঢাকায় সন্ধ্যা 7টা) — কিন্তু 11 December 2026-এর Tempus news বলেছে period শীঘ্রই খুলবে, আর 14 December 2026-এ SHED circular পাওয়া যায়নি, তাই এখনই document তৈরি করুন আর stipendiumhungaricum.hu ও shed.gov.bd দেখুন। এতে tuition মাফ, মাসে HUF 43,700 সঙ্গে dormitory বা মাসে HUF 40,000, যা পুরো থাকা-খাওয়ার খরচ নয়; SHED nomination বাধ্যতামূলক। Self-financed tuition উদাহরণ: BME সেমিস্টারে প্রায় EUR 3,200–3,800, Debrecen bachelor বছরে USD 6,000–10,000 (2027/28; medicine/dentistry বছরে USD 19,500), Semmelweis General Medicine সেমিস্টারে EUR 12,000। Hungary EU/Schengen হলেও Bangladesh নয়, তাই VFS Global Dhaka (Nafi Tower, Gulshan 1) দিয়ে study residence permit লাগবে: fee EUR 110 (ঢাকায় VFS মোট BDT 20,653, service charge BDT 4,845সহ), সিদ্ধান্ত 60 দিনের মধ্যে, একক অফিসিয়াল ন্যূনতম-funds অঙ্ক নেই — documented sufficient resources সঙ্গে tuition পরিশোধের প্রমাণ; থাকা-খাওয়ার estimate Budapest মাসে EUR 700+, Debrecen মাসে USD 800, তাই প্রথম বছরের estimate প্রায় EUR 15,060–16,260+ (BME) বা USD 16,100–20,100 (Debrecen), বিমানভাড়া/deposit বাদে। IELTS উদাহরণ: BME/Debrecen BSc 5.5, Debrecen MSc/ELTE BA উদাহরণে 6.0, PhD doctoral school অনুযায়ী 5.5–7.0। কাজ: term-এ সপ্তাহে 30 ঘণ্টা, term-এর বাইরে বছরে সর্বোচ্চ 90 দিন full-time। পড়া শেষে: job-seeking permit সর্বোচ্চ 9 মাস, বাড়ানো যায় না। Study-permit holder-কে family reunification দেওয়া হয় না (ব্যতিক্রম: Hungary-তে জন্ম নেওয়া সন্তান)। প্রথম পদক্ষেপ নিচের FAQ-তে।',
  ),
  overview: [
    qa(
      'mistakes',
      b('Which mistakes should you avoid?', 'কোন ভুলগুলো এড়াবেন?'),
      [b('Points from the official sources:', 'Official source থেকে:')],
      [HU_OIF_STUDENT_PERMIT, HU_SH_PARTNERS, HU_SIH_VISA],
      {
        kind: 'guidance',
        list: [
          b('Assuming Hungary’s EU/Schengen membership means a simplified visa process for Bangladeshi applicants — Bangladesh is not EU/EEA, so a Bangladeshi applicant is a third-country national and needs the full Hungarian residence-permit process.', 'ধরে নেওয়া যে Hungary-র EU/Schengen সদস্যতা Bangladeshi আবেদনকারীদের জন্য একটি সরলীকৃত visa process মানে — Bangladesh EU/EEA না, তাই একজন Bangladeshi আবেদনকারী একজন third-country national আর পূর্ণ Hungarian residence-permit process লাগে।'),
          b('Submitting a Stipendium Hungaricum application to Tempus Public Foundation without also getting nominated by Bangladesh’s own Sending Partner — an application that is not nominated is not considered at all, however complete it is.', 'Bangladesh-এর নিজের Sending Partner দ্বারা নমিনেট না হয়ে Tempus Public Foundation-এ একটি Stipendium Hungaricum application জমা দেওয়া — নমিনেট না হওয়া একটি application যতই সম্পূর্ণ হোক, আদৌ বিবেচিত হয় না।'),
          b('Using a university’s own self-financed application form when applying for Stipendium Hungaricum, or vice versa — the two routes are separate; the University of Debrecen’s own page explicitly asks scholarship applicants not to submit its self-financed form.', 'Stipendium Hungaricum-এর জন্য আবেদন করার সময় university-র নিজস্ব self-financed application form ব্যবহার করা, বা বিপরীতে — দুই route আলাদা; University of Debrecen-এর নিজের page স্পষ্টভাবে scholarship আবেদনকারীদের তার self-financed form জমা না দিতে বলে।'),
          b('Assuming one official nationwide "minimum funds" figure exists — it does not on the pages read for this guide; OIF instead assesses documented "sufficient resources" per application.', 'ধরে নেওয়া যে একটি official জাতীয় "ন্যূনতম funds" সংখ্যা আছে — এই guide-এর জন্য পড়া page-এ এটা নেই; OIF পরিবর্তে প্রতি application অনুযায়ী documented "sufficient resources" মূল্যায়ন করে।'),
          b('Assuming low tuition at some programmes means low cost everywhere — medicine and dentistry cost many times more than most non-medical Bachelor’s/Master’s programmes at the same universities.', 'ধরে নেওয়া যে কিছু programme-এ কম tuition মানে সব জায়গায় কম খরচ — একই university-তে medicine আর dentistry অধিকাংশ non-medical Bachelor\'s/Master\'s programme-এর চেয়ে অনেকগুণ বেশি খরচ।'),
        ],
      },
    ),
  ],
  faqs: [
    qa('requirements', b("What do you need to study a Bachelor's in Hungary from Bangladesh?", "Bangladesh থেকে Hungary-তে Bachelor's পড়তে কী কী লাগে?"), [b('A secondary-school leaving certificate, the language proficiency the programme is taught in, an application through the institution’s own system (or via Tempus Public Foundation plus Bangladesh’s Sending Partner nomination for Stipendium Hungaricum), and a Hungarian residence permit for study purposes applied for at the consulate covering Bangladesh.', 'একটি secondary-school leaving সনদ, programme যে ভাষায় পড়ানো হয় তার দক্ষতা, institution-এর নিজস্ব system-এর মাধ্যমে একটি application (বা Stipendium Hungaricum-এর জন্য Tempus Public Foundation প্লাস Bangladesh-এর Sending Partner nomination-এর মাধ্যমে), আর Bangladesh-এর জন্য দায়িত্বে থাকা consulate-এ আবেদন করা পড়ার উদ্দেশ্যে একটি Hungarian residence permit।')], [HU_OIF_STUDENT_PERMIT, HU_DEBRECEN_ADMISSION], { status: 'partly-verified' }),
    qa('hsc', b('Can you go straight into a Bachelor’s after HSC?', 'HSC শেষ করে কি সরাসরি Bachelor\'s-এ যাওয়া যায়?'), [b('Yes, generally — HSC accepted, assessed per institution; no nationwide HSC conversion exists. Before any fee, email the programme with your HSC GPA/year/subjects + transcript and get direct-entry, conversion/minimum and foundation-year answers in writing (exact wording in Bachelor’s HSC answer).', 'হ্যাঁ, সাধারণভাবে — HSC গ্রহণযোগ্য, প্রতি institution অনুযায়ী মূল্যায়িত; জাতীয় HSC conversion নেই। কোনো fee-র আগে HSC GPA/year/subjects + transcriptসহ programme-কে email করে সরাসরি ভর্তি, conversion/minimum ও foundation year-এর উত্তর লিখিতভাবে নিন (হুবহু wording Bachelor\'s HSC উত্তরে)।')], [HU_DEBRECEN_ADMISSION], { status: 'partly-verified' }),
    qa('cost', b('How much does it cost to study in Hungary?', 'Hungary-তে পড়াশোনার খরচ কত?'), [b('There is no single national figure: non-EU Bachelor’s tuition runs roughly EUR 3,200–3,800/semester at BME or USD 6,000–10,000/year at the University of Debrecen, medicine costs far more (Semmelweis University’s General Medicine: EUR 12,000/semester), and Stipendium Hungaricum is the only route that waives tuition entirely — plus application/entrance fees of roughly EUR 75–150 or USD 150–500. With living estimates (EUR 700+/month Budapest, USD 800/month Debrecen), year-1 estimate is about EUR 15,060–16,260+ at BME or USD 16,100–20,100 at Debrecen, before flight/deposit/insurance-if-separate; Dhaka visa/VFS total BDT 20,653.', 'কোনো একক জাতীয় সংখ্যা নেই: non-EU Bachelor\'s tuition প্রায় BME-তে EUR 3,200–3,800/semester বা University of Debrecen-এ USD 6,000–10,000/year, medicine অনেক বেশি (Semmelweis University-র General Medicine: EUR 12,000/semester), আর Stipendium Hungaricum একমাত্র route যা tuition সম্পূর্ণ মাফ করে — সঙ্গে প্রায় EUR 75–150 বা USD 150–500 application/entrance fee। থাকা-খাওয়ার estimateসহ (Budapest মাসে EUR 700+, Debrecen মাসে USD 800) প্রথম বছরের estimate BME-তে প্রায় EUR 15,060–16,260+ বা Debrecen-এ USD 16,100–20,100, বিমানভাড়া/deposit/আলাদা insurance বাদে; ঢাকায় visa/VFS মোট BDT 20,653।')], [HU_BME_TUITION, HU_DEBRECEN_FEES, HU_SEMMELWEIS_FEES], { status: 'partly-verified' }),
    qa('ielts', b('How much IELTS do you need for Hungary?', 'Hungary-তে IELTS কত লাগে?'), [b('No single national minimum. Examples: BME 5.5, Debrecen BSc 5.5 / MSc example 6.0, ELTE BA example 6.0 (MA 5.5–6.0, C1 programmes 7.0), PhD 5.5–7.0 by doctoral school; Semmelweis Medicine figure not found officially — ask in writing before paying. Always confirm exact programme.', 'একক জাতীয় ন্যূনতম নেই। উদাহরণ: BME 5.5, Debrecen BSc 5.5 / MSc উদাহরণে 6.0, ELTE BA উদাহরণে 6.0 (MA 5.5–6.0, C1 programme-এ 7.0), PhD doctoral school অনুযায়ী 5.5–7.0; Semmelweis Medicine-এর অঙ্ক অফিসিয়ালভাবে পাওয়া যায়নি — টাকা দেওয়ার আগে লিখিতভাবে জিজ্ঞাসা করুন। সবসময় নির্দিষ্ট programme নিশ্চিত করুন।')], [HU_BME_ADMISSION, HU_DEBRECEN_ADMISSION], { status: 'partly-verified' }),
    qa('visa', b('What do you need for the student visa and residence permit?', 'Student visa আর residence permit-এর জন্য কী কী লাগে?'), [b('A residence-permit application submitted at the consulate covering Bangladesh, with a certificate of admission, proof of the required language proficiency, proof of means of subsistence, proof of health insurance and more — OIF decides within 60 days, after which a single-entry "D"-type visa lets you travel to Hungary to collect the actual residence-permit card.', 'Bangladesh-এর জন্য দায়িত্বে থাকা consulate-এ জমা দেওয়া একটি residence-permit application, একটি certificate of admission, প্রয়োজনীয় language proficiency-র প্রমাণ, means of subsistence-র প্রমাণ, health insurance-র প্রমাণ আর আরও অনেক কিছু সহ — OIF 60 দিনের মধ্যে সিদ্ধান্ত নেয়, তারপর একটি single-entry "D"-type visa আপনাকে আসল residence-permit card সংগ্রহ করতে Hungary-তে যাওয়ার অনুমতি দেয়।')], [HU_OIF_STUDENT_PERMIT, HU_OIF_D_VISA_PICKUP]),
    qa('work', b('Can you work while studying in Hungary?', 'Hungary-তে পড়ার পাশাপাশি কাজ করা যায়?'), [b('Yes, up to 30 hours a week during the study period, and full-time for up to 90 days a year outside it, per OIF’s current factsheet.', 'হ্যাঁ, OIF-এর বর্তমান factsheet অনুযায়ী পড়ার সময়কালে সপ্তাহে 30 ঘণ্টা পর্যন্ত, আর তার বাইরে বছরে 90 দিন পর্যন্ত পুরো সময়।')], [HU_OIF_STUDENT_PERMIT]),
    qa('scholarships', b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'), [b('Yes — the Stipendium Hungaricum Scholarship Programme genuinely lists Bangladesh as an eligible Sending Partner and waives tuition entirely for Bachelor’s, Master’s and one-tier Master’s (PhD scholarships use a separate call), but a mandatory nomination by Bangladesh’s own Sending Partner authority is required in addition to the online application.', 'হ্যাঁ — Stipendium Hungaricum Scholarship Programme Bangladesh-কে একটি যোগ্য Sending Partner হিসেবে আসলেই তালিকাভুক্ত করে আর Bachelor\'s, Master\'s, আর one-tier Master\'s-এর জন্য tuition সম্পূর্ণ মাফ করে (PhD scholarship আলাদা call ব্যবহার করে), কিন্তু online application-এর পাশাপাশি Bangladesh-এর নিজের Sending Partner authority দ্বারা একটি বাধ্যতামূলক nomination লাগে।')], [HU_SH_PARTNERS, HU_SH_CALL_BA_MA_OTM], { status: 'partly-verified' }),
    qa('after', b('Can you stay in Hungary after graduating?', 'পড়া শেষে Hungary-তে থাকা যায়?'), [b('Yes, for up to 9 months (not extendable) through a separate residence permit to seek a job or start a business matching the level of your completed studies, per OIF’s own factsheet.', 'হ্যাঁ, OIF-এর নিজের factsheet অনুযায়ী আপনার সম্পন্ন পড়ার স্তরের সাথে মেলে এমন একটি চাকরি খোঁজার বা ব্যবসা শুরু করার জন্য একটি আলাদা residence permit দিয়ে 9 মাস পর্যন্ত (বাড়ানো যায় না)।')], [HU_OIF_JOBSEEKING_PERMIT]),
    qa('funds', b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'), [b('Not verified yet: no single official figure (re-checked 14 December 2026); OIF asks documented "sufficient resources". Order: Consulate/VFS first, then university, then pay tuition — get balance, statement months, sponsor documents in writing (exact question in funds answer). Preparation target: 12 months living estimate, not an official minimum.', 'এখনো যাচাই হয়নি: একক অফিসিয়াল অঙ্ক নেই (14 December 2026-এ আবার দেখা); OIF documented "sufficient resources" চায়। ক্রম: আগে Consulate/VFS, তারপর university, তারপর tuition — balance, statement-এর মাস, sponsor document লিখিতভাবে নিন (হুবহু প্রশ্ন funds উত্তরে)। প্রস্তুতির লক্ষ্য: 12 মাসের থাকা-খাওয়ার estimate, অফিসিয়াল minimum নয়।')], [HU_OIF_STUDENT_PERMIT], { status: 'not-verified' }),
    qa('documents', b('Which documents are needed?', 'কী কী documents লাগে?'), [b('Before the residence-permit stage: certificate of admission, language-proficiency proof. At the residence-permit stage: proof of means of subsistence, proof of health insurance, a facial photograph, proof of exit conditions (passport and return ticket or funds). Throughout your stay: valid health insurance and your residence-permit card.', 'Residence-permit পর্যায়ের আগে: certificate of admission, language-proficiency প্রমাণ। Residence-permit পর্যায়ে: means of subsistence-র প্রমাণ, health insurance-র প্রমাণ, একটি মুখের ছবি, exit condition-র প্রমাণ (passport আর ফিরতি টিকেট বা টাকা)। থাকার পুরো সময়: valid health insurance আর আপনার residence-permit card।')], [HU_OIF_STUDENT_PERMIT]),
    qa('masters', b("What do you need for a Master's?", "Master's-এ কী লাগে?"), [b('A Bachelor’s degree (or equivalent) relevant to the programme; BME’s Master’s programmes mostly require IELTS 5.5 (CEFR B2), and the University of Debrecen caps the acceptable study gap at 4 years for Bangladeshi graduate applicants.', 'Programme-এর সাথে সম্পর্কিত একটি Bachelor\'s degree (বা সমতুল্য); BME-র Master\'s programme মূলত IELTS 5.5 (CEFR B2) চায়, আর University of Debrecen Bangladeshi graduate আবেদনকারীদের জন্য গ্রহণযোগ্য study gap 4 বছরে সীমাবদ্ধ করে।')], [HU_BME_ADMISSION, HU_DEBRECEN_ADMISSION]),
    qa('phd', b('What do you need for a PhD?', 'PhD-তে কী লাগে?'), [b('Not verified yet as general national rules: usually a relevant Master’s degree, two recommendation letters and a research-topic proposal for a self-financed doctoral-school position; Stipendium Hungaricum doctoral study is listed for Bangladesh in any field, stipend HUF 140,000 then HUF 180,000/month per the About page; confirm deadline in the separate 2027/2028 doctoral call.', 'সাধারণ জাতীয় নিয়ম হিসেবে এখনো যাচাই হয়নি: সাধারণত একটি সম্পর্কিত Master\'s degree, দুটো recommendation letter, আর একটি self-financed doctoral-school position-এর জন্য research-topic proposal; Bangladesh-এর জন্য যেকোনো field-এ Stipendium Hungaricum doctoral study তালিকাভুক্ত, About page অনুযায়ী stipend মাসে HUF 140,000 তারপর HUF 180,000; deadline আলাদা 2027/2028 doctoral call-এ নিশ্চিত করুন।')], [HU_DEBRECEN_FEES], { status: 'not-verified' }),
    qa('universities', b('Which universities are there?', 'কোন কোন university আছে?'), [b('Examples on each degree page — BME, Semmelweis University, ELTE and the University of Debrecen — are listed alphabetically by English initials, not ordered by quality.', 'প্রতিটি degree page-এ উদাহরণ — BME, Semmelweis University, ELTE, আর University of Debrecen — ইংরেজি আদ্যক্ষর অনুযায়ী বর্ণানুক্রমে, মান অনুযায়ী সাজানো নয়।')], [HU_BME_ADMISSION]),
    qa('first-steps', b('What are your first 3 steps?', 'আপনার প্রথম ৩ পদক্ষেপ কী?'), [b('1) This week: choose your route — Stipendium Hungaricum (prepare two programmes, motivation letter, language proof, certificates/translations; email SHED at ds_stp@moedu.gov.bd for the 2027/2028 circular; deadline 15 January 2027, 2 p.m. CET) or self-financed (check each university deadline; BME February 2027 intake closed 15 November 2026, Debrecen September 2027 deadline 15 May 2027, ELTE self-funded end-April to mid-July by programme). 2) Before paying any tuition or agent: get written answers on HSC/degree acceptance and IELTS for your exact programme, Debrecen advance-payment amount if relevant, and funds documents required. 3) After admission: contact the Consulate for document verification, book VFS Global Dhaka, pay Dhaka VFS total BDT 20,653 (visa BDT 15,808 + service BDT 4,845, re-confirm at booking), submit a complete file about two months before travel. Stipendium safe order: email SHED this week, prepare documents in parallel, submit Tempus at least 3 days before 15 January 2027 7 p.m. Dhaka and SHED by the earlier deadline (treat 15 January as SHED deadline if none is given).', '১) এই সপ্তাহে route বাছুন — Stipendium Hungaricum (দুটি programme, motivation letter, ভাষার প্রমাণ, সনদ/অনুবাদ তৈরি করুন; 2027/2028 circular-এর জন্য SHED-কে ds_stp@moedu.gov.bd-তে email করুন; deadline 15 January 2027 দুপুর 2টা CET) অথবা self-financed (প্রতিটি university-র deadline দেখুন; BME February 2027 intake বন্ধ হয়েছে 15 November 2026, Debrecen September 2027 deadline 15 May 2027, ELTE self-funded programme অনুযায়ী end-April থেকে mid-July)। ২) কোনো tuition বা agent-কে টাকা দেওয়ার আগে লিখিত উত্তর নিন: আপনার নির্দিষ্ট programme-এ HSC/degree গ্রহণ ও IELTS, প্রযোজ্য হলে Debrecen advance-payment-এর অঙ্ক, আর funds document কী লাগবে। ৩) ভর্তির পর: document verification-এর জন্য Consulate-এর সঙ্গে যোগাযোগ করুন, VFS Global Dhaka-তে appointment নিন, ঢাকায় VFS মোট BDT 20,653 দিন (visa BDT 15,808 + service BDT 4,845, booking-এ আবার নিশ্চিত করুন), যাত্রার প্রায় দুই মাস আগে সম্পূর্ণ file জমা দিন। Stipendium নিরাপদ ক্রম: এই সপ্তাহে SHED-কে email, সমান্তরালে document তৈরি, 15 January 2027 সন্ধ্যা 7টা ঢাকার অন্তত 3 দিন আগে Tempus-এ ও আগে deadline-এ SHED-এ জমা (তারিখ না দিলে 15 January-কেই SHED deadline ধরুন)।')], [HU_SH_CALL_BA_MA_OTM, HU_SH_PARTNERS_BD, HU_EMBASSY_DHAKA_VISA, HU_OIF_PROCEDURAL_FEES], { status: 'partly-verified', kind: 'guidance' }),
    qa('family', b('Can your spouse or children come with you?', 'আপনার spouse বা সন্তান কি সঙ্গে আসতে পারবেন?'), [b('Generally no on a study permit. OIF states a third-country national holding or applying for a study residence permit shall not be granted a residence permit for family reunification. The only exception stated is a child born in Hungary during the permit validity, who receives a family-reunification permit after birth notification. Plan on studying without family reunification; if family circumstances are decisive, get written advice from OIF/the Consulate before accepting a place — do not rely on an agent promise.', 'সাধারণত না, study permit-এ নয়। OIF বলে study residence permit থাকা বা আবেদন করা third-country national-কে family reunification-এর residence permit দেওয়া হবে না। উল্লেখিত একমাত্র ব্যতিক্রম: permit চলাকালে Hungary-তে জন্ম নেওয়া সন্তান, জন্মের notification-এর পর সে family-reunification permit পায়। পরিবার ছাড়া পড়ার পরিকল্পনা করুন; পরিবার নির্ণায়ক হলে জায়গা accept করার আগে OIF/Consulate থেকে লিখিত পরামর্শ নিন — agent-এর প্রতিশ্রুতিতে ভরসা করবেন না।')], [HU_OIF_STUDENT_PERMIT]),
    qa('bangladesh', b('What should a Bangladeshi student know?', 'Bangladesh-এর student-দের কী জানা দরকার?'), [
      b('Verified for Bangladesh: the Stipendium Hungaricum Scholarship Programme names the "People’s Republic of Bangladesh" directly in its 2027/2028 Sending Partner list and names Bangladesh’s own Sending Partner authority (Secondary and Higher Education Division, Ministry of Education) on its Partners page; the University of Debrecen states Bangladesh-specific study-gap limits and a Bangladesh-specific advance-tuition-payment rule. Hungary visa applications from Bangladesh go through the Hungary Visa Application Centre run by VFS Global in Dhaka, the official partner of the Dhaka Office of the Embassy of Hungary. No official page read for this guide gives a Bangladeshi-HSC-specific grade-conversion formula or a single official minimum-funds figure — these are not verified here.', 'Bangladesh-এর জন্য যাচাই করা: Stipendium Hungaricum Scholarship Programme তার 2027/2028 Sending Partner list-এ সরাসরি "People’s Republic of Bangladesh"-এর নাম দেয় আর তার Partners page-এ Bangladesh-এর নিজের Sending Partner authority (Secondary and Higher Education Division, Ministry of Education)-এর নাম দেয়; University of Debrecen Bangladesh-specific study-gap সীমা আর একটি Bangladesh-specific advance-tuition-payment নিয়ম বলে। Bangladesh থেকে Hungary visa application Dhaka-য় VFS Global-এর পরিচালিত Hungary Visa Application Centre-এর মাধ্যমে যায়, যা Embassy of Hungary-র Dhaka Office-এর official partner। পড়া কোনো official page এই guide-এর জন্য একটি Bangladeshi-HSC-specific grade-conversion formula বা একটি একক official ন্যূনতম-funds সংখ্যা দেয় না — এগুলো এখানে যাচাই হয়নি।'),
    ], [HU_SH_PARTNERS, HU_SH_CALL_BA_MA_OTM, HU_DEBRECEN_ADMISSION, HU_DEBRECEN_FEES], { status: 'partly-verified' }),
  ],
  life: [
    qa('arrival', b('What happens when you arrive?', 'পৌঁছানোর পর কী হয়?'), [b('You must enter Hungary within 3 months of your residence-permit approval, per OIF’s own factsheet, otherwise the approval becomes invalid; the actual residence-permit card for study purposes is then delivered by post to the address of your educational institution. Keep your comprehensive health insurance active throughout your stay, as it is a continuing condition of the permit.', 'OIF-এর নিজের factsheet অনুযায়ী আপনার residence-permit অনুমোদনের 3 মাসের মধ্যে Hungary-তে প্রবেশ করতে হয়, নাহলে অনুমোদন invalid হয়ে যায়; পড়ার উদ্দেশ্যে আসল residence-permit card তারপর আপনার educational institution-এর address-এ ডাকযোগে পাঠানো হয়। থাকার পুরো সময় আপনার comprehensive health insurance সক্রিয় রাখুন, কারণ এটা permit-এর একটি চলমান শর্ত।')], [HU_OIF_STUDENT_PERMIT]),
  ],
  documents: HU_DOCUMENTS,
  degrees: { bachelors: BACHELORS, masters: MASTERS, phd: PHD },
  factors: [
    { id: 'public-tuition', kind: 'fact', status: 'verified', value: { min: 3200, max: 12500, unit: 'EUR or USD/semester or /year (varies by institution and currency)', text: b('Roughly EUR 3,200–4,000/semester at BME, or USD 5,500–12,500/year at the University of Debrecen, depending on programme; medicine costs far more.', 'Programme অনুযায়ী প্রায় BME-তে EUR 3,200–4,000/semester, বা University of Debrecen-এ USD 5,500–12,500/year; medicine অনেক বেশি।') }, source: HU_BME_TUITION },
    { id: 'funds-to-show', kind: 'guidance', status: 'not-verified', source: HU_OIF_STUDENT_PERMIT },
    { id: 'work-during-study', kind: 'fact', status: 'verified', value: { min: 30, max: 30, unit: 'hours/week (during study period)', text: b('Up to 30 hours a week during the study period, full-time for up to 90 days a year outside it.', 'পড়ার সময়কালে সপ্তাহে 30 ঘণ্টা পর্যন্ত, তার বাইরে বছরে 90 দিন পর্যন্ত পুরো সময়।') }, source: HU_OIF_STUDENT_PERMIT },
    { id: 'post-study-stay', kind: 'fact', status: 'verified', value: { min: 9, max: 9, unit: 'months (not extendable)', text: b('9 months (not extendable) to seek a job or start a business matching your completed studies.', 'আপনার সম্পন্ন পড়ার সাথে মেলে এমন একটি চাকরি খোঁজা বা ব্যবসা শুরু করার জন্য 9 মাস (বাড়ানো যায় না)।') }, source: HU_OIF_JOBSEEKING_PERMIT },
    { id: 'visa-fee', kind: 'fact', status: 'verified', value: { min: 110, max: 110, unit: 'EUR (consulate, permit + entry visa)', text: b('EUR 110 consulate fee; Dhaka VFS total BDT 20,653 (visa BDT 15,808 + service BDT 4,845).', 'Consulate fee EUR 110; ঢাকায় VFS মোট BDT 20,653 (visa BDT 15,808 + service BDT 4,845)।') }, source: HU_VFS_DHAKA },
  ],
};
