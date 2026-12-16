import type { Bilingual, SourceRef } from '@/lib/models';
import type { CountryGuide, DegreeGuide, GuideAnswer, GuideCost, GuideDocument, GuideKind, GuideStatus } from '@/lib/abroad/guides';
import {
  ES_AECID_BECAS_FAQ,
  ES_AECID_BECAS_LATAM_AFRICA_ASIA,
  ES_BLS_DHAKA_LONG_TERM,
  ES_EC_STUDY_IN_EUROPE,
  ES_EMBAJADA_DHAKA,
  ES_EMBAJADA_SLU_CHECKLIST,
  ES_GENCAT_CONVOCATORIES,
  ES_GENCAT_PREUS,
  ES_HCCH_BANGLADESH_APOSTILLE,
  ES_IEU_ADMISSION_PROCESS,
  ES_IEU_BIR_FEES,
  ES_IEU_MIR_FEES,
  ES_MIGRACIONES_EMPLEO,
  ES_MIGRACIONES_ESTANCIA,
  ES_MIGRACIONES_IPREM,
  ES_MIGRACIONES_MODIFICACIONES,
  ES_READ,
  ES_UAB_MASTER_CALENDAR,
  ES_UAB_PRICES,
  ES_UB_ENROLMENT,
  ES_UCM_FEES,
  ES_UCM_PRECIOS_GRADO,
  ES_UCM_PRECIOS_MASTER,
  ES_UNEDASISS_FAQ,
} from './es-sources';

/**
 * Spain reading guide, re-verified 2026-12-14 (Batch 7) from Spanish
 * official sources: Ministerio de Inclusión (inclusion.gob.es Hojas 1,
 * 4 bis, 58 — new Reglamento de Extranjería RD 1155/2024, in force
 * 20 May 2025), Embassy of Spain in Dhaka (exteriores.gob.es, 23 Nov 2026)
 * and BLS Dhaka (the two disagree on where a student hands in the file —
 * both are shown), SEPE (IPREM 2026 = EUR 600/month), AECID 2026/2027
 * country lists (Bangladesh is not on them), UNEDasiss (homologación +
 * PCE), HCCH (Bangladesh apostille from 30 Mar 2025) and university fee
 * pages. Post-study job-seeking is 24 months (not 12), with no right to
 * work during it. Public tuition is regional: Madrid charges non-resident
 * grado students the fourth-registration rate (EUR 113.71–136.44/credit
 * 2026/27), Catalonia's general grado price is EUR 17.69/credit with
 * university-set non-EU master prices. Amounts stay in the source's own
 * currency and are never converted.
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
  'IE University, the Universitat Autònoma de Barcelona, the Universidad Autónoma de Madrid, the Universitat de Barcelona and the Universidad Complutense de Madrid are not identical: public tuition is set by each autonomous region (Madrid charges non-residents far more than Catalonia’s general price), IE is private and sets its own fees, and every institution sets its own admission, deadlines and language rules. Always check the exact programme on the institution’s own page.',
  'IE University, Universitat Autònoma de Barcelona, Universidad Autónoma de Madrid, Universitat de Barcelona আর Universidad Complutense de Madrid একরকম নয়: public tuition প্রতিটি autonomous region ঠিক করে (Madrid non-resident-দের Catalonia-র সাধারণ দামের চেয়ে অনেক বেশি নেয়), IE private বলে নিজের fee নিজে ঠিক করে, আর প্রতিটি institution-এর ভর্তি, deadline ও ভাষার নিয়ম আলাদা। সবসময় প্রতিষ্ঠানের নিজের page-এ সঠিক programme দেখে নিন।',
);

const EU_NOTE = b(
  'Spain is an EU/EEA and Schengen member, but Bangladesh is not, so you are a "third-country national" and need Spain’s own long-stay study authorisation ("autorización de estancia de larga duración por estudios"). A study stay is not residence — for tuition you still count as a non-resident.',
  'Spain EU/EEA ও Schengen সদস্য, কিন্তু Bangladesh নয় — তাই আপনি "third-country national" এবং আপনার Spain-এর নিজের long-stay study authorisation ("autorización de estancia de larga duración por estudios") লাগবে। Study stay মানে residence নয় — tuition-এর ক্ষেত্রে আপনি non-resident-ই থাকবেন।',
);

// ------------------------------------------------------------------ shared answers

const visaRequired = (id: string) =>
  qa(
    id,
    b('Does a Bangladeshi student need a visa/residence authorisation to study in Spain?', 'Bangladesh-এর student-দের Spain-এ পড়তে visa/residence authorisation লাগে কি?'),
    [
      b(
        'Yes. For studies over 90 days you need the long-stay study authorisation, applied for before travelling at the Spanish mission for your place of residence — for Bangladesh that is the Embassy of Spain in Dhaka (Navana Pristine Pavilion, 128 Gulshan Avenue, Gulshan-2). You do not need a third country. What you must settle first is where the file is handed in, because the two official pages disagree (next answer).',
        'হ্যাঁ। 90 দিনের বেশি পড়াশোনার জন্য long-stay study authorisation লাগবে, যাওয়ার আগেই আপনার বসবাসের এলাকার Spanish mission-এ আবেদন করতে হয় — Bangladesh-এর জন্য সেটা Dhaka-তে Spain-এর Embassy (Navana Pristine Pavilion, 128 Gulshan Avenue, Gulshan-2)। তৃতীয় কোনো দেশে যেতে হবে না। আগে ঠিক করতে হবে file কোথায় জমা দেবেন, কারণ দুটি official page দুই রকম বলছে (পরের উত্তর)।',
      ),
      EU_NOTE,
      b(
        'You now do this: (1) get admitted and pay the enrolment fees the institution asks for — the visa file needs proof of both; (2) book the appointment and confirm the submission desk in writing (next answer); (3) apply at least two months before classes start.',
        'আপনি এখন যা করবেন: (১) ভর্তি নিন আর institution যে enrolment fee চায় তা দিন — visa file-এ দুটোরই প্রমাণ লাগবে; (২) appointment নিন আর জমার desk লিখিতভাবে নিশ্চিত করুন (পরের উত্তর); (৩) ক্লাস শুরুর অন্তত দুই মাস আগে আবেদন করুন।',
      ),
    ],
    [ES_MIGRACIONES_ESTANCIA, ES_EMBAJADA_DHAKA],
    { allDegrees: true },
  );

const visaProcess = (id: string) =>
  qa(
    id,
    b('How does the application work, what does it cost, and how long does it take?', 'Application কীভাবে হয়, খরচ কত, আর কত সময় লাগে?'),
    [
      b(
        'Safe sequence first: (1) email emb.dhaka.vis@maec.es and phone the appointment numbers below to confirm the desk, appointment and total fee in writing; (2) only then prepare the file to the Embassy SLU checklist and pay at submission; (3) apply at least two months before studies begin (unless a fixed enrolment date makes that impossible). The consulate must notify a decision within one month of filing; silence in that month means refusal. Collect an approved visa within two months or it is treated as abandoned. If the stay is over six months, apply in person for the TIE identity card within one month of entering Spain. For higher-education studies the authorisation lasts the whole official duration of the studies, and if it runs over a year you must file proof of continuing enrolment each year.',
        'আগে নিরাপদ ক্রম: (১) emb.dhaka.vis@maec.es-এ email ও নিচের appointment নম্বরে ফোন করে desk, appointment ও মোট fee লিখিতভাবে নিশ্চিত করুন; (২) তারপরই Embassy SLU checklist অনুযায়ী file তৈরি করুন ও জমার সময় fee দিন; (৩) পড়াশোনা শুরুর অন্তত দুই মাস আগে আবেদন করুন (নির্দিষ্ট ভর্তির তারিখের কারণে অসম্ভব হলে ব্যতিক্রম)। জমার এক মাসের মধ্যে consulate-কে সিদ্ধান্ত জানাতে হয়; ওই মাসে নীরবতা মানেই প্রত্যাখ্যান। অনুমোদিত visa দুই মাসের মধ্যে তুলতে হবে, নইলে পরিত্যক্ত ধরা হয়। থাকা ছয় মাসের বেশি হলে Spain-এ ঢোকার এক মাসের মধ্যে সশরীরে TIE identity card-এর আবেদন করুন। Higher-education পড়াশোনায় authorisation পুরো official মেয়াদের জন্য হয়; এক বছরের বেশি হলে প্রতি বছর continuing enrolment-এর প্রমাণ জমা দিতে হয়।',
      ),
      b(
        'Where to hand it in — the official pages disagree. The Embassy’s own page (23 November 2026) says national-visa applications are handed in at BLS, with a prior appointment booked by phone (+88-09606556656 / +88-09606556659, Sunday–Thursday 14:00–15:30); the BLS centre is at Concord Niharika Tower, Banani. BLS’s own long-term page still says students apply directly at the Embassy, appointment on +8801609208089 (14:00–15:30), while its guidelines section says national-visa applicants submit at BLS by appointment. Safe path: phone both numbers and email emb.dhaka.vis@maec.es asking exactly: "As a Bangladeshi student admitted for more than 90 days, do I submit my national study-visa file at BLS Banani or at the Embassy, which phone number books my appointment, and what is the total cash fee in BDT?" Do not pay any agent or travel on an old screenshot — follow the written reply.',
        'কোথায় জমা দেবেন — official page দুটো একমত নয়। Embassy-র নিজের page (23 November 2026) বলে national visa-র আবেদন BLS-এ জমা হয়, আগে ফোনে appointment নিতে হয় (+88-09606556656 / +88-09606556659, রবি–বৃহস্পতি 14:00–15:30); BLS centre Concord Niharika Tower, Banani-তে। BLS-এর নিজের long-term page এখনো বলে student-রা সরাসরি Embassy-তে আবেদন করে, appointment +8801609208089 (14:00–15:30), আবার তার guidelines অংশ বলে national-visa আবেদনকারী appointment অনুযায়ী BLS-এ জমা দেন। নিরাপদ পথ: দুই নম্বরেই ফোন করুন আর emb.dhaka.vis@maec.es-এ email করে হুবহু জিজ্ঞাসা করুন: "90 দিনের বেশি পড়াশোনায় ভর্তি হওয়া Bangladeshi student হিসেবে আমি national study-visa file BLS Banani-তে জমা দেব, নাকি Embassy-তে? কোন ফোন নম্বরে appointment হবে, আর মোট cash fee কত BDT?" পুরনো screenshot ধরে agent-কে টাকা বা যাত্রা নয় — লিখিত উত্তরের পথে চলুন।',
      ),
      b(
        'Fee: BDT 12,587 + BLS service BDT 2,402 = BDT 14,989, and the Embassy’s SLU checklist (more than 180 days) says the visa fee is paid at BLS on the day of submission — so do not pay a bank EUR 90 equivalent from an older checklist unless the Embassy tells you to in writing. Whether an appointment is needed is still disputed (Embassy page: prior phone appointment; SLU checklist footer: submission at BLS, no appointment needed, with a long-term appointment number also printed), which is why step (1) comes first. Legal decision period: one month.',
        'Fee: BDT 12,587 + BLS service BDT 2,402 = BDT 14,989, আর Embassy-র SLU checklist (180 দিনের বেশি) বলে visa fee জমার দিন BLS-এ দিতে হয় — তাই Embassy লিখিতভাবে না বললে পুরনো checklist ধরে ব্যাংকে EUR 90-এর সমপরিমাণ দেবেন না। Appointment লাগবে কিনা এখনো দ্বিমত (Embassy page: আগে ফোনে appointment; SLU checklist-এর নিচে: BLS-এ জমা, appointment লাগবে না, আবার long-term appointment নম্বরও ছাপা) — তাই ধাপ (১) সবার আগে। আইনি সিদ্ধান্তের মেয়াদ: এক মাস।',
      ),
    ],
    [ES_MIGRACIONES_ESTANCIA, ES_EMBAJADA_DHAKA, ES_BLS_DHAKA_LONG_TERM, ES_EMBAJADA_SLU_CHECKLIST],
    {
      allDegrees: true,
      discrepancy: b(
        'Embassy page (23 Nov 2026): national visas are handed in at BLS with a prior phone appointment. BLS long-term page: students apply directly at the Embassy (+8801609208089), yet its guidelines say submit at BLS by appointment. Confirm in writing before paying or travelling.',
        'Embassy page (23 Nov 2026): national visa BLS-এ জমা, আগে ফোনে appointment। BLS long-term page: student সরাসরি Embassy-তে (+8801609208089), আবার guidelines-এ BLS-এ জমা। টাকা বা যাত্রার আগে লিখিতভাবে নিশ্চিত করুন।',
      ),
    },
  );

const funds = (id: string) =>
  qa(
    id,
    b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'),
    [
      b(
        '100% of the IPREM per month for yourself. In 2026 the IPREM is EUR 600/month (SEPE’s official table; the figure comes from the 2023 budget law, extended because no new budget has replaced it), so plan EUR 600 × the months of your stay — EUR 7,200 for 12 months, EUR 5,400 for 9 months. Tuition money does not count towards this. If accommodation for the whole stay is already paid and proven, the monthly amount can be reduced — ask the Embassy how much reduction it accepts before relying on it. The IPREM can change with a new budget law, so re-check the figure for the year you apply.',
        'নিজের জন্য মাসে IPREM-এর 100%। 2026-এ IPREM মাসে EUR 600 (SEPE-র official table; অঙ্কটা 2023-এর budget law থেকে, নতুন budget না আসায় বাড়ানো হয়েছে), তাই পরিকল্পনা করুন EUR 600 × থাকার মাস — 12 মাসে EUR 7,200, 9 মাসে EUR 5,400। Tuition-এর টাকা এতে গণনা হয় না। পুরো থাকার আবাসন আগে দেওয়া ও প্রমাণিত থাকলে মাসিক অঙ্ক কমতে পারে — নির্ভর করার আগে Embassy-কে জিজ্ঞাসা করুন কতটা ছাড় তারা মানে। নতুন budget law-তে IPREM বদলাতে পারে, তাই আবেদনের বছরের অঙ্ক আবার দেখুন।',
      ),
      b(
        'Family: first family member 75% of the IPREM = EUR 450/month, each additional member 50% = EUR 300/month (2026 figures). So you + spouse for 12 months = (600 + 450) × 12 = EUR 12,600 to show, before tuition. How Dhaka wants it shown (Embassy SLU checklist, one place): sponsor’s passport/ID copy, proof of family relationship, sponsor’s letter of guarantee/affidavit of support, sponsor’s bank statement of at least 6 months, sponsor’s two years of income-tax certificate and return slips, and company certificate plus previous 6 months’ salary slips if applicable. Still unknown: whether your own account alone is accepted instead of a sponsor, how recent the statement must be, whether the balance must be held for a minimum period, and how much prepaid accommodation reduces the amount. You now do this: email emb.dhaka.vis@maec.es exactly: "For a 12-month study stay showing EUR 7,200, can I use my own account instead of a sponsor? How recent must the 6-month statement be, must the balance be held for a minimum period, and how much does prepaid accommodation reduce the amount?" Keep the reply with your file; do not borrow a lump sum for one day on an agent’s word.',
        'পরিবার: প্রথম সদস্য IPREM-এর 75% = মাসে EUR 450, পরের প্রতিজন 50% = মাসে EUR 300 (2026-এর অঙ্ক)। অর্থাৎ আপনি + spouse 12 মাসে দেখাতে হবে (600 + 450) × 12 = EUR 12,600, tuition ছাড়া। ঢাকায় কীভাবে দেখাতে হবে (Embassy SLU checklist, এক জায়গায়): sponsor-এর passport/ID copy, পরিবারের সম্পর্কের প্রমাণ, sponsor-এর letter of guarantee/affidavit of support, sponsor-এর অন্তত 6 মাসের bank statement, sponsor-এর দুই বছরের income-tax certificate ও return slip, আর প্রযোজ্য হলে company certificate ও আগের 6 মাসের salary slip। এখনো অজানা: sponsor-এর বদলে শুধু নিজের account চলবে কিনা, statement কত সাম্প্রতিক হতে হবে, balance ন্যূনতম সময় ধরে রাখতে হবে কিনা, আর আগাম আবাসনে কতটা ছাড়। আপনি এখন যা করবেন: emb.dhaka.vis@maec.es-এ হুবহু লিখুন: "12 মাসের study stay-তে EUR 7,200 দেখাতে sponsor-এর বদলে নিজের account চলবে কি? 6 মাসের statement কত সাম্প্রতিক হতে হবে, balance ন্যূনতম কতদিন ধরে রাখতে হবে, আর আগাম আবাসনে অঙ্ক কত কমবে?" উত্তর file-এর সঙ্গে রাখুন; agent-এর কথায় একদিনের জন্য ধার করা টাকা দেখাবেন না।',
      ),
    ],
    [ES_MIGRACIONES_ESTANCIA, ES_MIGRACIONES_IPREM, ES_EMBAJADA_SLU_CHECKLIST],
    { allDegrees: true },
  );

const insurance = (id: string) =>
  qa(
    id,
    b('Is health insurance compulsory?', 'Health insurance কি বাধ্যতামূলক?'),
    [
      b(
        'Yes — a policy with an insurer authorised in Spain, with cover similar to the National Health System’s common basic package, for the whole stay, and again at any extension. The price is not fixed officially; a cheap travel policy or a EUR 30,000 Schengen travel cover is not the same thing. You now do this: before buying, ask the insurer in writing whether the policy states cover equivalent to the Spanish public system, with no co-payments or waiting periods that the consulate rejects, and keep that certificate for the file.',
        'হ্যাঁ — Spain-এ অনুমোদিত insurer-এর policy, National Health System-এর common basic package-এর মতো cover, পুরো থাকার সময়ের জন্য, extension-এও আবার। দাম officially ঠিক করা নেই; সস্তা travel policy বা EUR 30,000 Schengen travel cover এক জিনিস নয়। আপনি এখন যা করবেন: কেনার আগে insurer-কে লিখিতভাবে জিজ্ঞাসা করুন policy-তে Spanish public system-এর সমতুল্য cover বলা আছে কিনা, consulate আপত্তি করে এমন co-payment বা waiting period আছে কিনা, আর সেই certificate file-এ রাখুন।',
      ),
    ],
    [ES_MIGRACIONES_ESTANCIA],
    { allDegrees: true },
  );

const work = (id: string) =>
  qa(
    id,
    b('Can you work while studying in Spain, and how many hours?', 'Spain-এ পড়ার পাশাপাশি কাজ করা যায় কি, আর কত ঘণ্টা?'),
    [
      b(
        'Yes. For higher-education studies (grado, master, doctorate) the study authorisation itself automatically authorises employed and self-employed work — no separate permit — as long as the work is compatible with your studies. Limit: 30 hours a week in total; going over can end your study authorisation. Work is limited to one autonomous community (neighbouring localities allowed). Family members on a student-family stay may not work. Do not budget tuition on part-time work: 30 hours is support money, not a funding plan, and the job must never make your studies impossible.',
        'হ্যাঁ। Higher-education পড়াশোনায় (grado, master, doctorate) study authorisation নিজেই employed ও self-employed কাজের অনুমতি দেয় — আলাদা permit লাগে না — যতক্ষণ কাজ পড়াশোনার সঙ্গে compatible থাকে। সীমা: সব মিলিয়ে সপ্তাহে 30 ঘণ্টা; বেশি হলে study authorisation শেষ হতে পারে। কাজ একটি autonomous community-তে সীমিত (পাশের এলাকা চলবে)। Student-family stay-তে থাকা পরিবারের সদস্যরা কাজ করতে পারেন না। Part-time কাজের ওপর tuition-এর বাজেট করবেন না: 30 ঘণ্টা সহায়ক টাকা, funding পরিকল্পনা নয়, আর কাজের কারণে পড়াশোনা অসম্ভব হওয়া চলবে না।',
      ),
    ],
    [ES_MIGRACIONES_EMPLEO, ES_MIGRACIONES_ESTANCIA],
    { allDegrees: true },
  );

const after = (id: string) =>
  qa(
    id,
    b('Can you stay in Spain to look for work after graduating?', 'পড়া শেষে কাজ খোঁজার জন্য Spain-এ থাকা যায়?'),
    [
      b(
        'Yes — up to 24 months, not 12. If you finish studies at least at Bachelor’s level (EQF level 6, "grado") while holding the study authorisation, you can apply for a residence authorisation to look for a suitable job or start a business (Ley 14/2013). It is non-extendable. Apply in the 60 days before your study authorisation expires or the 90 days after; the decision period is 20 days and silence counts as approval. Critical limit: this authorisation does not itself let you work — once a job offer or business plan is real, you need a separate work/residence authorisation before starting. Plan your money for a job search without salary, and start the application before graduation, not after the deadline.',
        'হ্যাঁ — 24 মাস পর্যন্ত, 12 নয়। Study authorisation থাকা অবস্থায় অন্তত Bachelor’s level (EQF level 6, "grado") শেষ করলে উপযুক্ত চাকরি খোঁজা বা ব্যবসা শুরুর residence authorisation চাইতে পারেন (Ley 14/2013)। এটা বাড়ানো যায় না। আবেদন করুন study authorisation শেষের আগের 60 দিনে বা পরের 90 দিনে; সিদ্ধান্তের মেয়াদ 20 দিন, নীরবতা মানেই অনুমোদন। বড় সীমা: এই authorisation নিজে কাজের অনুমতি দেয় না — চাকরির offer বা ব্যবসার plan বাস্তব হলে শুরু করার আগে আলাদা work/residence authorisation লাগবে। বেতন ছাড়া চাকরি খোঁজার টাকার পরিকল্পনা করুন, আর আবেদন graduation-এর আগেই শুরু করুন, deadline পার করে নয়।',
      ),
    ],
    [ES_MIGRACIONES_MODIFICACIONES],
  );

const scholarships = (id: string) =>
  qa(
    id,
    b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'),
    [
      b(
        'Not from MAEC-AECID as a Bangladeshi in the 2026/2027 calls read on 14 December 2026 — this is now verified, not a guess. AECID’s FAQ lists the eligible nationalities for the Escuela Diplomática master (EUR 1,500/month): Latin America, Africa and the Middle East, plus the Philippines and Ukraine — in Asia only the Philippines; Bangladesh is not listed. The África-Med Máster (EUR 2,000/month, up to 30 grants) lists African and Middle-Eastern countries only. Both are also aimed at public officials or fixed public-sector staff, and the 2026/2027 application windows (to 3 June and 2–15 July 2026) are closed. You now do this: budget as self-funded; when the next AECID call appears, check its country list first, and only count a university discount if it is written into your admission or enrolment document — an agent’s promise is not a scholarship.',
        'MAEC-AECID থেকে Bangladeshi হিসেবে নয় — 14 December 2026-এ পড়া 2026/2027 call অনুযায়ী এটা এখন যাচাই করা, অনুমান নয়। AECID-র FAQ-তে Escuela Diplomática master-এর (মাসে EUR 1,500) যোগ্য জাতীয়তার তালিকা: Latin America, Africa ও Middle East, সঙ্গে Philippines ও Ukraine — Asia-তে শুধু Philippines; Bangladesh নেই। África-Med Máster (মাসে EUR 2,000, সর্বোচ্চ 30টি) শুধু Africa ও Middle East-এর দেশের তালিকা দেয়। দুটোই মূলত সরকারি কর্মকর্তা বা স্থায়ী public-sector কর্মীর জন্য, আর 2026/2027-এর আবেদনের সময় (3 June পর্যন্ত ও 2–15 July 2026) শেষ। আপনি এখন যা করবেন: self-funded ধরে বাজেট করুন; পরের AECID call এলে আগে দেশের তালিকা দেখুন, আর university ছাড় শুধু তখনই ধরুন যখন তা admission বা enrolment document-এ লেখা আছে — agent-এর প্রতিশ্রুতি scholarship নয়।',
      ),
    ],
    [ES_AECID_BECAS_FAQ, ES_AECID_BECAS_LATAM_AFRICA_ASIA],
    { kind: 'guidance' },
  );

const family = (id: string) =>
  qa(
    id,
    b('Can you bring your spouse or children?', 'Spouse বা সন্তান আনা যায় কি?'),
    [
      b(
        'Yes, for higher-education studies. Spouse, registered or proven stable partner, and minor children (and adult children with specific support needs) can apply for visas at the same time as you or later, while at least 90 days of your authorisation remain. They stay for the same period, must show family link, health insurance, clean criminal record if adults staying over six months, and the family funds above (EUR 450/month first member, EUR 300 each additional, 2026). They may not work. You now do this: before accepting a place, add the family funds and insurance to your budget and ask the Embassy in the same email which kinship documents it accepts from Bangladesh and whether apostille plus sworn translation is enough.',
        'হ্যাঁ, higher-education পড়াশোনায়। Spouse, registered বা প্রমাণিত stable partner, আর অপ্রাপ্তবয়স্ক সন্তান (এবং বিশেষ support দরকার এমন প্রাপ্তবয়স্ক সন্তান) আপনার সঙ্গে একই সময়ে বা পরে visa চাইতে পারেন, যতক্ষণ আপনার authorisation-এর অন্তত 90 দিন বাকি থাকে। তারা একই মেয়াদে থাকেন; সম্পর্কের প্রমাণ, health insurance, ছয় মাসের বেশি থাকা প্রাপ্তবয়স্কের clean criminal record, আর উপরের পরিবারের টাকা (2026-এ প্রথমজন মাসে EUR 450, পরের প্রতিজন EUR 300) দেখাতে হয়। তারা কাজ করতে পারেন না। আপনি এখন যা করবেন: জায়গা গ্রহণের আগে পরিবারের টাকা ও insurance বাজেটে যোগ করুন আর একই email-এ Embassy-কে জিজ্ঞাসা করুন Bangladesh থেকে কোন সম্পর্কের document তারা মানে এবং apostille + sworn translation যথেষ্ট কিনা।',
      ),
    ],
    [ES_MIGRACIONES_ESTANCIA, ES_MIGRACIONES_IPREM],
    { allDegrees: true },
  );

// ------------------------------------------------------------------ documents

const AUTHORITY = b('The Embassy of Spain in Dhaka / BLS Dhaka, as confirmed in writing (the two official pages disagree on the desk).', 'Dhaka-তে Spain-এর Embassy / BLS Dhaka, লিখিতভাবে নিশ্চিত করা অনুযায়ী (desk নিয়ে দুটি official page একমত নয়)।');

export const ES_DOCUMENTS: GuideDocument[] = [
  {
    id: 'passport',
    name: b('Valid passport (at least one year of validity)', 'বৈধ passport (অন্তত এক বছর validity)'),
    why: b('Hoja 1 requires a passport valid in Spain with at least one year of validity remaining.', 'Hoja 1 অনুযায়ী Spain-এ বৈধ passport লাগবে, যার অন্তত এক বছর validity বাকি আছে।'),
    who: AUTHORITY,
    when: b('From the application through your stay.', 'Application থেকে থাকার পুরো সময়।'),
    where: b('Shown with copies at submission; originals are exhibited.', 'জমার সময় copy-সহ দেখাতে হয়; original দেখানো হয়।'),
    prepare: b('Renew early if validity is under a year.', 'Validity এক বছরের কম হলে আগে renew করুন।'),
    groups: ['general', 'visa'],
    sources: [ES_MIGRACIONES_ESTANCIA],
  },
  {
    id: 'admission',
    name: b('Proof of admission and paid enrolment fees', 'ভর্তি ও পরিশোধিত enrolment fee-র প্রমাণ'),
    why: b('Admission to a recognised institution for a full-time programme that results in a recognised higher-education title, with enrolment/registration fees paid.', 'Recognised institution-এ full-time programme-এ ভর্তি, যা recognised higher-education title দেয়, আর enrolment/registration fee পরিশোধিত।'),
    who: b('Your Spanish institution.', 'আপনার Spanish institution।'),
    when: b('After admission, before the visa application.', 'ভর্তির পর, visa application-এর আগে।'),
    where: b('In the visa file.', 'Visa file-এ।'),
    prepare: b('Ask the institution exactly which letter and payment receipt the Dhaka consulate accepts.', 'Institution-কে জিজ্ঞাসা করুন Dhaka consulate ঠিক কোন চিঠি ও payment receipt মানে।'),
    groups: ['general', 'program', 'visa'],
    sources: [ES_MIGRACIONES_ESTANCIA],
  },
  {
    id: 'homologacion-unedasiss',
    name: b('Homologación + UNEDasiss accreditation (Bachelor’s entry)', 'Homologación + UNEDasiss accreditation (Bachelor’s ভর্তি)'),
    why: b('For a public-university grado, a non-EU secondary title such as HSC must be homologated to the Spanish Bachiller (Ministry of Education) and UNEDasiss issues the access accreditation, normally with PCE subject exams. Private universities run their own entry assessment.', 'Public-university grado-র জন্য HSC-র মতো non-EU secondary title Spanish Bachiller-এর সঙ্গে homologate করতে হয় (Ministry of Education) আর UNEDasiss access accreditation দেয়, সাধারণত PCE বিষয় পরীক্ষাসহ। Private university নিজের entry assessment চালায়।'),
    who: b('Ministry of Education (homologación) and UNEDasiss (accreditation/PCE).', 'Ministry of Education (homologación) ও UNEDasiss (accreditation/PCE)।'),
    when: b('Months before applying — start as soon as HSC results are out.', 'আবেদনের মাসখানেক আগে — HSC result বেরোলেই শুরু করুন।'),
    where: b('Online/registry routes stated by the Ministry and UNEDasiss.', 'Ministry ও UNEDasiss-এর বলা online/registry পথে।'),
    prepare: b('Apostille and sworn-translate title and transcripts first; confirm PCE subjects with the target university.', 'আগে title ও transcript apostille ও sworn translation করুন; PCE বিষয় target university-র সঙ্গে নিশ্চিত করুন।'),
    groups: ['general', 'program', 'bangladesh'],
    sources: [ES_UNEDASISS_FAQ, ES_HCCH_BANGLADESH_APOSTILLE],
  },
  {
    id: 'funds',
    name: b('Proof of sufficient funds (100% IPREM/month)', 'যথেষ্ট টাকার প্রমাণ (মাসে IPREM-এর 100%)'),
    why: b('EUR 600/month in 2026 for yourself (EUR 7,200 for 12 months), plus EUR 450/month first family member and EUR 300 each additional; tuition money does not count.', '2026-এ নিজের জন্য মাসে EUR 600 (12 মাসে EUR 7,200), সঙ্গে পরিবারের প্রথমজন মাসে EUR 450 ও পরের প্রতিজন EUR 300; tuition-এর টাকা গণনা হয় না।'),
    who: AUTHORITY,
    when: b('With the application and again at extension.', 'Application-এর সঙ্গে, extension-এ আবার।'),
    where: b('In the visa file.', 'Visa file-এ।'),
    prepare: b('SLU checklist: sponsor ID, kinship proof, affidavit, at least 6 months of sponsor bank statements, 2 years of tax certificate/returns, salary slips if applicable. Confirm own-account alternative and balance-holding rule in writing.', 'SLU checklist: sponsor ID, সম্পর্কের প্রমাণ, affidavit, sponsor-এর অন্তত 6 মাসের bank statement, 2 বছরের tax certificate/return, প্রযোজ্য হলে salary slip। নিজের account-এর বিকল্প ও balance ধরে রাখার নিয়ম লিখিতভাবে নিশ্চিত করুন।'),
    groups: ['visa', 'bangladesh'],
    sources: [ES_MIGRACIONES_ESTANCIA, ES_MIGRACIONES_IPREM, ES_EMBAJADA_SLU_CHECKLIST],
  },
  {
    id: 'insurance',
    name: b('Health insurance equivalent to the public system', 'Public system-এর সমতুল্য health insurance'),
    why: b('Insurer authorised in Spain, cover similar to the National Health System common basic package, whole stay.', 'Spain-এ অনুমোদিত insurer, National Health System common basic package-এর মতো cover, পুরো থাকার সময়।'),
    who: b('An insurer authorised in Spain.', 'Spain-এ অনুমোদিত insurer।'),
    when: b('From application through the stay.', 'Application থেকে থাকার পুরো সময়।'),
    where: b('Certificate in the visa file.', 'Certificate visa file-এ।'),
    prepare: b('Get the equivalence wording confirmed in writing before buying.', 'কেনার আগে equivalence-এর ভাষা লিখিতভাবে নিশ্চিত করুন।'),
    groups: ['visa', 'bangladesh', 'arrival'],
    sources: [ES_MIGRACIONES_ESTANCIA],
  },
  {
    id: 'criminal-record',
    name: b('Criminal record certificate (stays over six months)', 'Criminal record certificate (ছয় মাসের বেশি থাকা)'),
    why: b('From origin and any country of residence in the last five years, for offences under Spanish law.', 'Origin দেশ ও গত পাঁচ বছরের বসবাসের দেশ থেকে, Spanish আইনের অপরাধের জন্য।'),
    who: AUTHORITY,
    when: b('With the application, before travel.', 'Application-এর সঙ্গে, যাওয়ার আগে।'),
    where: b('Apostilled/legalised and sworn-translated, in the visa file.', 'Apostille/legalise ও sworn translation করে visa file-এ।'),
    prepare: b('Bangladesh apostille has applied since 30 March 2025 and Spain did not object; still ask Dhaka whether it wants the MOFA apostille on this certificate.', 'Bangladesh-এ apostille 30 March 2025 থেকে চালু, Spain আপত্তি করেনি; তবু Dhaka-কে জিজ্ঞাসা করুন এই certificate-এ MOFA apostille চায় কিনা।'),
    groups: ['visa', 'bangladesh'],
    sources: [ES_MIGRACIONES_ESTANCIA, ES_HCCH_BANGLADESH_APOSTILLE],
  },
  {
    id: 'medical-certificate',
    name: b('Medical certificate (applying from outside Spain)', 'Medical certificate (Spain-র বাইরে থেকে আবেদন)'),
    why: b('No disease with serious public-health implications under the 2005 International Health Regulations; not required when applying from inside Spain in a regular situation.', '2005 International Health Regulations অনুযায়ী গুরুতর public-health রোগ নেই; Spain-র ভেতরে regular situation থেকে আবেদনে লাগে না।'),
    who: AUTHORITY,
    when: b('With the application, before travel.', 'Application-এর সঙ্গে, যাওয়ার আগে।'),
    where: b('In the visa file, translated as required.', 'Visa file-এ, দরকারমতো translation-সহ।'),
    prepare: b('Use the exact wording the consulate checklist asks for.', 'Consulate checklist যে হুবহু ভাষা চায় তা ব্যবহার করুন।'),
    groups: ['visa'],
    sources: [ES_MIGRACIONES_ESTANCIA],
  },
];

// ------------------------------------------------------------------ costs

const IPREM_FUNDS: GuideCost = {
  id: 'funds-amount',
  label: b('Funds to show (100% IPREM/month)', 'দেখানোর টাকা (মাসে IPREM-এর 100%)'),
  value: b('EUR 600/month in 2026 — EUR 7,200 for 12 months, EUR 5,400 for 9 months. Family: +EUR 450/month first member, +EUR 300 each additional. Proof of funds, not a fee; tuition does not count.', '2026-এ মাসে EUR 600 — 12 মাসে EUR 7,200, 9 মাসে EUR 5,400। পরিবার: প্রথমজন +মাসে EUR 450, পরের প্রতিজন +EUR 300। এটা টাকার প্রমাণ, fee নয়; tuition গণনা হয় না।'),
  amount: { value: 600, currency: 'EUR', period: 'month' },
  source: ES_MIGRACIONES_IPREM,
};
const VISA_FEE: GuideCost = {
  id: 'visa-fee-dhaka',
  label: b('National study visa + BLS service (Dhaka)', 'National study visa + BLS service (Dhaka)'),
  value: b('BDT 12,587 visa fee + BDT 2,402 BLS service = BDT 14,989 cash at submission (BLS page, 14 Dec 2026). Older checklist: EUR 90 equivalent at a bank — confirm payment method in writing.', 'Visa fee BDT 12,587 + BLS service BDT 2,402 = জমায় cash BDT 14,989 (BLS page, 14 Dec 2026)। পুরনো checklist: ব্যাংকে EUR 90-এর সমপরিমাণ — payment পদ্ধতি লিখিতভাবে নিশ্চিত করুন।'),
  amount: { value: 14989, currency: 'BDT', period: 'one-time' },
  status: 'partly-verified',
  source: ES_BLS_DHAKA_LONG_TERM,
};
const UCM_GRADO: GuideCost = {
  id: 'ucm-grado-nonresident',
  label: b('Tuition example: UCM grado, non-resident (2026/27)', 'Tuition উদাহরণ: UCM grado, non-resident (2026/27)'),
  value: b('Madrid charges non-resident grado students the fourth-registration rate: EUR 113.71–136.44 per ECTS by experimental level = EUR 6,823–8,186 for 60 ECTS, plus small secretariat fees. EU/resident first registration is EUR 16.92–20.68/credit — that is not your price.', 'Madrid non-resident grado student-দের fourth-registration rate নেয়: experimental level অনুযায়ী প্রতি ECTS EUR 113.71–136.44 = 60 ECTS-এ EUR 6,823–8,186, সঙ্গে ছোট secretariat fee। EU/resident first registration প্রতি credit EUR 16.92–20.68 — সেটা আপনার দাম নয়।'),
  amount: { value: 6823, max: 8186, currency: 'EUR', period: 'year' },
  source: ES_UCM_PRECIOS_GRADO,
};
const CATALONIA_GRADO: GuideCost = {
  id: 'catalonia-grado-general',
  label: b('Tuition example: Catalonia grado general price (2026/27)', 'Tuition উদাহরণ: Catalonia grado সাধারণ দাম (2026/27)'),
  value: b('General first-enrolment price EUR 17.69/credit = EUR 1,061 for 60 ECTS (Generalitat). Whether UB/UAB charge non-EU non-residents this same grado price was not confirmed on an official page read today — universities may set a higher non-EU price, so get your price in writing before budgeting EUR 1,061.', 'সাধারণ first-enrolment দাম প্রতি credit EUR 17.69 = 60 ECTS-এ EUR 1,061 (Generalitat)। UB/UAB non-EU non-resident-দের grado-তে এই একই দাম নেয় কিনা আজ পড়া official page-এ নিশ্চিত হয়নি — university বেশি non-EU দাম ঠিক করতে পারে, তাই EUR 1,061 ধরে বাজেটের আগে নিজের দাম লিখিতভাবে নিন।'),
  amount: { value: 1061, currency: 'EUR', period: 'year' },
  status: 'partly-verified',
  source: ES_GENCAT_PREUS,
};
const IE_BIR: GuideCost = {
  id: 'ie-bir',
  label: b('Tuition example: IE Bachelor in International Relations (2027/28)', 'Tuition উদাহরণ: IE Bachelor in International Relations (2027/28)'),
  value: b('EUR 27,300 first year + EUR 150 admission fee + one-time EUR 1,200 IE Foundation contribution. Private price, adjusted annually.', 'প্রথম বছর EUR 27,300 + admission fee EUR 150 + একবারের IE Foundation contribution EUR 1,200। Private দাম, প্রতি বছর বদলায়।'),
  amount: { value: 27300, currency: 'EUR', period: 'year' },
  source: ES_IEU_BIR_FEES,
};
const UAB_MASTER: GuideCost = {
  id: 'uab-master-nonue',
  label: b('Tuition example: UAB official master, non-UE (2026/27)', 'Tuition উদাহরণ: UAB official master, non-UE (2026/27)'),
  value: b('Professional-qualifying masters: EUR 66/credit non-UE = EUR 3,960 for 60 ECTS (UE price EUR 17.69). Other masters: UE EUR 19.37/credit, non-UE price via UAB fees calculator — check your programme. Plus equivalence study EUR 218.15 and record/services about EUR 139.80.', 'Professional-qualifying master: non-UE প্রতি credit EUR 66 = 60 ECTS-এ EUR 3,960 (UE দাম EUR 17.69)। অন্য master: UE প্রতি credit EUR 19.37, non-UE দাম UAB fees calculator-এ — নিজের programme দেখুন। সঙ্গে equivalence study EUR 218.15 ও record/services প্রায় EUR 139.80।'),
  amount: { value: 3960, currency: 'EUR', period: 'year' },
  status: 'partly-verified',
  source: ES_UAB_PRICES,
};
const UB_MASTER: GuideCost = {
  id: 'ub-master-nonue',
  label: b('Tuition example: UB master, non-EU non-resident (2026/27)', 'Tuition উদাহরণ: UB master, non-EU non-resident (2026/27)'),
  value: b('EUR 82/credit = EUR 4,920 for 60 ECTS (EU/resident EUR 19.37/credit), Decret 96/2026, plus enrolment charges.', 'প্রতি credit EUR 82 = 60 ECTS-এ EUR 4,920 (EU/resident প্রতি credit EUR 19.37), Decret 96/2026, সঙ্গে enrolment charge।'),
  amount: { value: 4920, currency: 'EUR', period: 'year' },
  source: ES_UB_ENROLMENT,
};
const UCM_MASTER: GuideCost = {
  id: 'ucm-master-nonresident',
  label: b('Tuition example: UCM master, non-resident (2026/27)', 'Tuition উদাহরণ: UCM master, non-resident (2026/27)'),
  value: b('General master: third-registration rate EUR 84.07/credit for non-residents = EUR 5,044 for 60 ECTS (first registration EUR 45.02). Qualifying masters have their own tables.', 'সাধারণ master: non-resident-দের third-registration rate প্রতি credit EUR 84.07 = 60 ECTS-এ EUR 5,044 (first registration EUR 45.02)। Qualifying master-এর আলাদা table আছে।'),
  amount: { value: 5044, currency: 'EUR', period: 'year' },
  source: ES_UCM_PRECIOS_MASTER,
};
const IE_MIR: GuideCost = {
  id: 'ie-mir',
  label: b('Tuition example: IE Master in International Relations', 'Tuition উদাহরণ: IE Master in International Relations'),
  value: b('EUR 36,000 for the programme (reviewed yearly; was EUR 34,500 in the previous guide), plus EUR 150 application fee.', 'Programme-এর জন্য EUR 36,000 (প্রতি বছর পুনর্বিবেচিত; আগের guide-এ ছিল EUR 34,500), সঙ্গে application fee EUR 150।'),
  amount: { value: 36000, currency: 'EUR', period: 'one-time' },
  source: ES_IEU_MIR_FEES,
};
const LIVING: GuideCost = {
  id: 'living-estimate',
  label: b('Living costs (estimate, not a bill)', 'থাকা-খাওয়া (estimate, bill নয়)'),
  value: b('European Commission Study in Europe: about EUR 1,000–1,200/month in Madrid/Barcelona, EUR 700–900 in smaller cities — EUR 12,000–14,400 or EUR 8,400–10,800 for 12 months. Your rent decides; EUR 600 IPREM proof is a legal floor, not a realistic Madrid budget.', 'European Commission Study in Europe: Madrid/Barcelona-তে মাসে প্রায় EUR 1,000–1,200, ছোট শহরে EUR 700–900 — 12 মাসে EUR 12,000–14,400 বা EUR 8,400–10,800। আপনার ভাড়াই ঠিক করবে; EUR 600 IPREM প্রমাণ আইনি floor, Madrid-এর বাস্তব বাজেট নয়।'),
  amount: { value: 700, max: 1200, currency: 'EUR', period: 'month' },
  status: 'partly-verified',
  source: ES_EC_STUDY_IN_EUROPE,
};
const FIRST_YEAR_BACHELOR: GuideCost = {
  id: 'first-year-bachelor',
  label: b('First year total, Bachelor’s example (estimate)', 'প্রথম বছর মোট, Bachelor’s উদাহরণ (estimate)'),
  value: b('UCM grado Madrid: tuition EUR 6,823–8,186 + living EUR 12,000–14,400 = about EUR 18,823–22,586, plus visa BDT 14,989 separately. IE example: EUR 27,300 + 1,200 + 150 + living = about EUR 40,650–43,050. Excluded unknowns: insurance premium, flight, housing deposit, homologación/PCE fees, sworn translations. Showing EUR 7,200 is proof, not an extra charge.', 'UCM grado Madrid: tuition EUR 6,823–8,186 + থাকা-খাওয়া EUR 12,000–14,400 = প্রায় EUR 18,823–22,586, সঙ্গে আলাদা visa BDT 14,989। IE উদাহরণ: EUR 27,300 + 1,200 + 150 + থাকা-খাওয়া = প্রায় EUR 40,650–43,050। বাইরে অজানা: insurance premium, বিমান, বাসার deposit, homologación/PCE fee, sworn translation। EUR 7,200 দেখানো প্রমাণ, বাড়তি চার্জ নয়।'),
  status: 'partly-verified',
  source: ES_UCM_PRECIOS_GRADO,
};
const FIRST_YEAR_MASTER: GuideCost = {
  id: 'first-year-master',
  label: b('First year total, Master’s example (estimate)', 'প্রথম বছর মোট, Master’s উদাহরণ (estimate)'),
  value: b('Barcelona public master: tuition EUR 3,960–4,920 + equivalence/application about EUR 248–358 + living EUR 12,000–14,400 = about EUR 16,208–19,678, plus visa BDT 14,989 separately. IE MIR alone is EUR 36,000 tuition. Excluded unknowns: insurance, flight, housing deposit, translations.', 'Barcelona public master: tuition EUR 3,960–4,920 + equivalence/application প্রায় EUR 248–358 + থাকা-খাওয়া EUR 12,000–14,400 = প্রায় EUR 16,208–19,678, সঙ্গে আলাদা visa BDT 14,989। IE MIR-এর শুধু tuition EUR 36,000। বাইরে অজানা: insurance, বিমান, বাসার deposit, translation।'),
  status: 'partly-verified',
  source: ES_UB_ENROLMENT,
};
const FIRST_YEAR_PHD: GuideCost = {
  id: 'first-year-phd',
  label: b('First year total, PhD (partly unknown)', 'প্রথম বছর মোট, PhD (আংশিক অজানা)'),
  value: b('Known: living estimate EUR 8,400–14,400 for 12 months by city + visa BDT 14,989 + funds proof EUR 7,200 (not a fee). Doctoral tuition for a Bangladeshi non-resident was not verified on an official page today — do not total a PhD budget until your doctoral school gives the per-year price in writing.', 'জানা: শহর অনুযায়ী 12 মাসে থাকা-খাওয়া estimate EUR 8,400–14,400 + visa BDT 14,989 + টাকার প্রমাণ EUR 7,200 (fee নয়)। Bangladeshi non-resident-এর doctoral tuition আজ official page-এ যাচাই হয়নি — doctoral school বছরের দাম লিখিতভাবে না দেওয়া পর্যন্ত PhD বাজেটের মোট ধরবেন না।'),
  status: 'partly-verified',
  source: ES_EC_STUDY_IN_EUROPE,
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
        b('Which universities are there?', 'কোন কোন university আছে?'),
        [b('Examples below — IE University, Universitat Autònoma de Barcelona, Universidad Autónoma de Madrid, Universitat de Barcelona and Universidad Complutense de Madrid — alphabetical by English name, not by quality. QS 2027 in the university layer: UB 165, UCM 199, UAB 211, UAM 226, IE 446. Public tuition is regional and non-residents often pay a higher tier; check the exact programme and your non-resident price on the institution’s own page.', 'নিচের উদাহরণ — IE University, Universitat Autònoma de Barcelona, Universidad Autónoma de Madrid, Universitat de Barcelona ও Universidad Complutense de Madrid — ইংরেজি নামের বর্ণানুক্রমে, মান অনুযায়ী নয়। University layer-এ QS 2027: UB 165, UCM 199, UAB 211, UAM 226, IE 446। Public tuition regional আর non-resident-রা প্রায়ই বেশি tier দেন; সঠিক programme ও নিজের non-resident দাম প্রতিষ্ঠানের page-এ দেখুন।')],
        [ES_UCM_PRECIOS_GRADO, ES_GENCAT_PREUS],
      ),
      { embed: 'universities' as const },
    ],
  },
  { id: 'work', title: b('Working while studying', 'পড়ার সময় কাজ'), items: [work('work'), insurance('insurance'), family('family')] },
  { id: 'visa', title: b('Student visa and residence authorisation', 'Student visa আর residence authorisation'), items: [visaRequired('visa-required'), visaProcess('visa-process'), funds('funds')] },
];

// ------------------------------------------------------------------ Bachelor's (Grado)

const BACHELORS: DegreeGuide = {
  level: 'bachelors',
  card: b('HSC → homologación + UNEDasiss/PCE for public grado · Madrid non-resident tuition EUR 6,823–8,186/year, IE EUR 27,300 · work 30 h/week automatic', 'HSC → public grado-তে homologación + UNEDasiss/PCE · Madrid non-resident tuition বছরে EUR 6,823–8,186, IE EUR 27,300 · কাজ সপ্তাহে 30 ঘণ্টা স্বয়ংক্রিয়'),
  intro: b(
    'A Bangladeshi HSC does not go straight into a Spanish public grado: first homologate it to the Spanish Bachiller, then get the UNEDasiss accreditation, normally with PCE subject exams. Most public grados are taught in Spanish (Catalan in Catalonia), so Spanish B2 is the usual expectation; English-taught private options such as IE ask IELTS 7. Tuition is regional — Madrid non-residents pay EUR 6,823–8,186/year at UCM, Catalonia’s general grado price is EUR 1,061/year but your non-EU price must be confirmed, IE is EUR 27,300. Show EUR 600/month (EUR 7,200/year), apply for the visa at least two months before classes, work up to 30 hours/week automatically, and after graduating you may get 24 months to seek work (without working during it). MAEC-AECID scholarships do not list Bangladesh.',
    'Bangladeshi HSC সরাসরি Spanish public grado-তে যায় না: আগে Spanish Bachiller-এর সঙ্গে homologate করুন, তারপর UNEDasiss accreditation নিন, সাধারণত PCE বিষয় পরীক্ষাসহ। বেশিরভাগ public grado Spanish-এ পড়ানো হয় (Catalonia-তে Catalan), তাই সাধারণত Spanish B2 লাগে; IE-র মতো English-taught private option IELTS 7 চায়। Tuition regional — UCM-এ Madrid non-resident বছরে EUR 6,823–8,186, Catalonia-র সাধারণ grado দাম বছরে EUR 1,061 কিন্তু নিজের non-EU দাম নিশ্চিত করতে হবে, IE EUR 27,300। মাসে EUR 600 দেখান (বছরে EUR 7,200), ক্লাসের অন্তত দুই মাস আগে visa-র আবেদন করুন, স্বয়ংক্রিয়ভাবে সপ্তাহে 30 ঘণ্টা কাজ করুন, আর graduation-এর পর চাকরি খুঁজতে 24 মাস পেতে পারেন (ওই সময় কাজ নয়)। MAEC-AECID scholarship-এ Bangladesh নেই।',
  ),
  costs: { official: [UCM_GRADO, CATALONIA_GRADO, IE_BIR, IPREM_FUNDS, VISA_FEE], estimates: [LIVING, FIRST_YEAR_BACHELOR] },
  sections: [
    {
      id: 'eligibility',
      title: b('Most asked: requirements and HSC', 'সবচেয়ে বেশি জিজ্ঞাসা: শর্ত আর HSC'),
      items: [
        qa(
          'requirements',
          b("What do you need to study a Bachelor's (Grado) in Spain from Bangladesh?", "Bangladesh থেকে Spain-এ Bachelor's (Grado) পড়তে কী কী লাগে?"),
          [
            b('Public grado: (1) homologación of HSC to the Spanish Bachiller through the Ministry of Education; (2) UNEDasiss accreditation with your access mark, normally plus PCE exams in the subjects your degree weights; (3) Spanish B2 for Spanish-taught degrees unless the programme states otherwise; (4) admission through the regional/university pre-enrolment; (5) the study visa file. Private IE: its own admission test and English score, and it assesses your school system case by case. You now do this: pick 2–3 target degrees, note their PCE weighted subjects and language, then start homologación — it is the slow step.', 'Public grado: (১) Ministry of Education দিয়ে HSC-র Spanish Bachiller homologación; (২) access mark-সহ UNEDasiss accreditation, সাধারণত degree যে বিষয়গুলোকে weight দেয় সেগুলোর PCE পরীক্ষাসহ; (৩) Spanish-taught degree-তে Spanish B2, programme অন্য কিছু না বললে; (৪) regional/university pre-enrolment-এ ভর্তি; (৫) study visa file। Private IE: নিজের admission test ও English score, আর school system case by case মূল্যায়ন করে। আপনি এখন যা করবেন: 2–3টি target degree বাছুন, তাদের PCE weighted বিষয় ও ভাষা লিখুন, তারপর homologación শুরু করুন — এটাই ধীর ধাপ।'),
            CHECK_UNI,
          ],
          [ES_UNEDASISS_FAQ, ES_MIGRACIONES_ESTANCIA],
          { status: 'partly-verified' },
        ),
        qa(
          'hsc',
          b('Can you go straight into a Bachelor’s after HSC?', 'HSC শেষ করে কি সরাসরি Bachelor’s-এ যাওয়া যায়?'),
          [
            b('No — not into a public grado on HSC alone. Bangladesh is outside the EU and has no access agreement named on the UNEDasiss pages read, so homologación is a mandatory step and UNEDasiss does not homologate titles itself. Without PCE exams your access mark sits around 5–6; UNEDasiss guidance for homologation-route students is to take at least 4 PCE subjects, and the accreditation is valid two years. Unknown today: the exact PCE exam centre/dates for a student in Bangladesh in 2027 and the current homologación fee. You now do this: email UNEDasiss and your target university exactly: "With a Bangladeshi HSC, which PCE subjects must I take for [degree], where can I sit them in 2027, and by what date must homologación and accreditation be final for September 2027 entry?" Do not pay a foundation/agent package until they answer.', 'না — শুধু HSC দিয়ে public grado-তে নয়। Bangladesh EU-র বাইরে এবং পড়া UNEDasiss page-এ কোনো access agreement-এর নাম নেই, তাই homologación বাধ্যতামূলক ধাপ আর UNEDasiss নিজে title homologate করে না। PCE পরীক্ষা ছাড়া access mark প্রায় 5–6-এ থাকে; homologation-route student-দের জন্য UNEDasiss-এর নির্দেশ অন্তত 4টি PCE বিষয়, আর accreditation দুই বছর বৈধ। আজ অজানা: 2027-এ Bangladesh-এর student-এর সঠিক PCE exam centre/তারিখ ও বর্তমান homologación fee। আপনি এখন যা করবেন: UNEDasiss ও target university-কে হুবহু লিখুন: "Bangladeshi HSC নিয়ে [degree]-র জন্য কোন PCE বিষয় দিতে হবে, 2027-এ কোথায় পরীক্ষা দিতে পারব, আর September 2027 entry-র জন্য homologación ও accreditation কোন তারিখের মধ্যে final হতে হবে?" উত্তর না পাওয়া পর্যন্ত foundation/agent package-এ টাকা নয়।'),
          ],
          [ES_UNEDASISS_FAQ],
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
            b('No single national deadline. IE 2027/28 rounds: Early Round and Round 1 closed (18 Sep and 6 Nov 2026); Round 2 by 15 January 2027 (decision by 19 February), Round 3 by 5 March 2027 (decision by 23 April), then places permitting. Public grado pre-enrolment is regional: Catalonia runs June and September convocatòries (Canal Universitats), Madrid uses one Distrito Único application; exact 2027 dates were still unpublished on 14 December 2026 (2026 reference: June, foreign-system applicants in Madrid into early July). Estimate: expect June 2027, check Distrito Único de Madrid and Canal Universitats from February 2027, and have homologación/PCE ready before June — visa file two months before classes. If IE is your route, Round 2 on 15 January 2027 is the next real deadline.', 'একক জাতীয় deadline নেই। IE 2027/28 round: Early Round ও Round 1 বন্ধ (18 Sep ও 6 Nov 2026); Round 2 15 January 2027-এর মধ্যে (সিদ্ধান্ত 19 February-এর মধ্যে), Round 3 5 March 2027-এর মধ্যে (সিদ্ধান্ত 23 April-এর মধ্যে), তারপর জায়গা থাকলে। Public grado pre-enrolment regional: Catalonia-তে June ও September convocatòria (Canal Universitats), Madrid-এ একটাই Distrito Único আবেদন; 2027-এর সঠিক তারিখ 14 December 2026-এও অপ্রকাশিত (2026-এর ধারণা: June, Madrid-এ foreign-system আবেদনকারী early July পর্যন্ত)। Estimate: June 2027 ধরে পরিকল্পনা করুন, February 2027 থেকে Distrito Único de Madrid ও Canal Universitats দেখুন, আর June-এর আগেই homologación/PCE তৈরি রাখুন — visa file ক্লাসের দুই মাস আগে। IE আপনার route হলে পরের আসল deadline Round 2, 15 January 2027।'),
          ],
          [ES_IEU_ADMISSION_PROCESS, ES_UNEDASISS_FAQ, ES_GENCAT_CONVOCATORIES],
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
          b('How much English or Spanish do you need for a Bachelor’s?', 'Bachelor’s-এ কত English বা Spanish লাগে?'),
          [
            b('It depends on the teaching language. Most public grados are in Spanish (or Catalan), and Spanish-taught degrees commonly require B2 Spanish for students from non-Spanish-speaking systems unless the degree states another level. English-taught IE programmes require IELTS 7 (7.5 recommended), TOEFL 100 (105 recommended) or Duolingo 130. There is no national IELTS minimum that opens a Spanish-taught grado. You now do this: decide Spanish-taught (start B2 now) or English-taught (book IELTS 7) before paying any application fee.', 'পড়ানোর ভাষার ওপর নির্ভর করে। বেশিরভাগ public grado Spanish-এ (বা Catalan-এ), আর Spanish-taught degree-তে non-Spanish-speaking system-এর student-দের সাধারণত Spanish B2 লাগে, degree অন্য level না বললে। English-taught IE programme-এ IELTS 7 (7.5 সুপারিশ), TOEFL 100 (105 সুপারিশ) বা Duolingo 130 লাগে। জাতীয় IELTS minimum দিয়ে Spanish-taught grado খোলে না। আপনি এখন যা করবেন: কোনো application fee দেওয়ার আগে ঠিক করুন Spanish-taught (এখনই B2 শুরু) নাকি English-taught (IELTS 7-এর প্রস্তুতি)।'),
          ],
          [ES_IEU_ADMISSION_PROCESS, ES_UNEDASISS_FAQ, ES_GENCAT_CONVOCATORIES],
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
          b("How much is a Bachelor's in Spain?", "Spain-এ Bachelor's-এ খরচ কত?"),
          [
            b('Region decides. Madrid (UCM 2026/27): non-resident grado EUR 113.71–136.44/credit = EUR 6,823–8,186/year. Catalonia general grado price EUR 17.69/credit = EUR 1,061/year, but your non-EU non-resident price at UB/UAB was not confirmed officially today — get it in writing; do not budget EUR 1,061 on hope. IE private: EUR 27,300 first year (2027/28) + EUR 150 + EUR 1,200. First-year estimate with living: UCM example about EUR 18,823–22,586; IE about EUR 40,650–43,050 (visa BDT 14,989 separate).', 'Region ঠিক করে। Madrid (UCM 2026/27): non-resident grado প্রতি credit EUR 113.71–136.44 = বছরে EUR 6,823–8,186। Catalonia সাধারণ grado দাম প্রতি credit EUR 17.69 = বছরে EUR 1,061, কিন্তু UB/UAB-তে আপনার non-EU non-resident দাম আজ officially নিশ্চিত হয়নি — লিখিতভাবে নিন; আশায় EUR 1,061 ধরে বাজেট নয়। IE private: প্রথম বছর EUR 27,300 (2027/28) + EUR 150 + EUR 1,200। থাকা-খাওয়াসহ প্রথম বছর estimate: UCM উদাহরণ প্রায় EUR 18,823–22,586; IE প্রায় EUR 40,650–43,050 (visa BDT 14,989 আলাদা)।'),
            CHECK_UNI,
          ],
          [ES_UCM_PRECIOS_GRADO, ES_GENCAT_PREUS, ES_IEU_BIR_FEES],
          { status: 'partly-verified' },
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
  card: b('Relevant Bachelor’s + equivalence study for non-EU degree · public master non-EU EUR 3,960–5,044/year examples, IE EUR 36,000 · IELTS 7 at IE', 'সম্পর্কিত Bachelor’s + non-EU degree-র equivalence study · public master non-EU উদাহরণ বছরে EUR 3,960–5,044, IE EUR 36,000 · IE-তে IELTS 7'),
  intro: b(
    'Master’s entry is per programme. UAB charges non-EU applicants an equivalence study for a degree from outside the EU (EUR 218.15) and a EUR 30.21 application fee; public master tuition for non-EU non-residents in the examples is EUR 3,960 (UAB qualifying), EUR 4,920 (UB) or EUR 5,044 (UCM general) for 60 ECTS — far above the EU price. IE’s Master in International Relations is EUR 36,000. English-taught programmes are more common than at grado level; IE asks IELTS 7. Same visa, funds (EUR 600/month), 30-hour work rule, family route and 24-month post-study job search as Bachelor’s. MAEC-AECID does not list Bangladesh.',
    'Master’s ভর্তি programme অনুযায়ী। UAB non-EU আবেদনকারীর EU-র বাইরের degree-র equivalence study নেয় EUR 218.15 আর application fee EUR 30.21; উদাহরণে public master-এ non-EU non-resident tuition 60 ECTS-এ EUR 3,960 (UAB qualifying), EUR 4,920 (UB) বা EUR 5,044 (UCM general) — EU দামের চেয়ে অনেক বেশি। IE-র Master in International Relations EUR 36,000। Grado-র চেয়ে English-taught programme বেশি; IE IELTS 7 চায়। Visa, টাকা (মাসে EUR 600), 30 ঘণ্টা কাজ, পরিবারের route ও graduation-এর পর 24 মাস চাকরি খোঁজা Bachelor’s-এর মতোই। MAEC-AECID-এ Bangladesh নেই।',
  ),
  costs: { official: [UAB_MASTER, UB_MASTER, UCM_MASTER, IE_MIR, IPREM_FUNDS, VISA_FEE], estimates: [LIVING, FIRST_YEAR_MASTER] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'bachelor',
          b("What do you need for a Master's in Spain?", "Spain-এ Master's-এ কী লাগে?"),
          [
            b('A relevant Bachelor’s degree. For a Bangladeshi degree, expect an equivalence/access check: UAB’s own prices page lists an "equivalence study for foreign degrees to gain access to master from outside the European Union" at EUR 218.15. That is not the same as full homologación of your degree, and each university states its own document list. You now do this: before paying, email the programme exactly: "With a Bangladeshi Bachelor’s in [subject, university, year], do I need an equivalence study or grade-equivalence certificate, which documents must be apostilled and sworn-translated, and what is my non-EU tuition per credit?"', 'সম্পর্কিত Bachelor’s degree। Bangladeshi degree-র ক্ষেত্রে equivalence/access check ধরুন: UAB-র নিজের prices page-এ "equivalence study for foreign degrees to gain access to master from outside the European Union" EUR 218.15। এটা degree-র পূর্ণ homologación নয়, আর প্রতিটি university নিজের document তালিকা দেয়। আপনি এখন যা করবেন: টাকা দেওয়ার আগে programme-কে হুবহু লিখুন: "[বিষয়, university, বছর]-এ Bangladeshi Bachelor’s নিয়ে আমার equivalence study বা grade-equivalence certificate লাগবে কি, কোন document apostille ও sworn translation করতে হবে, আর আমার non-EU tuition প্রতি credit কত?"'),
          ],
          [ES_UAB_PRICES],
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
            b('Per programme, no national deadline. UAB master application fee is EUR 30.21, non-refundable. IE master admission is rolling with no single deadline and takes about 4–6 weeks on its own page. UAB official masters for 2027/28 open pre-enrolment on 11 January 2027, with programme-specific periods after that (check your master’s calendar tab); other public universities set their own windows. Safe plan: apply January–spring 2027 for September 2027, keep two months before classes for the visa, and do not resign a job or pay a large deposit until admission and your non-EU price are in writing.', 'Programme অনুযায়ী, জাতীয় deadline নেই। UAB master application fee EUR 30.21, non-refundable। IE master admission rolling, একক deadline নেই, নিজের page অনুযায়ী প্রায় 4–6 সপ্তাহ লাগে। UAB official master-এ 2027/28 pre-enrolment খোলে 11 January 2027, তারপর programme অনুযায়ী period (নিজের master-এর calendar tab দেখুন); অন্য public university নিজের window ঠিক করে। নিরাপদ পরিকল্পনা: September 2027-এর জন্য January–spring 2027-এ আবেদন করুন, visa-র জন্য ক্লাসের দুই মাস রাখুন, আর ভর্তি ও non-EU দাম লিখিতভাবে না পাওয়া পর্যন্ত চাকরি ছাড়বেন না বা বড় deposit দেবেন না।'),
          ],
          [ES_UAB_PRICES, ES_IEU_MIR_FEES, ES_UAB_MASTER_CALENDAR],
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
          b('How much IELTS do you need for a Master’s?', 'Master’s-এ IELTS কত লাগে?'),
          [
            b('No national minimum. IE English-taught masters: IELTS 7 (7.5 recommended), TOEFL 100 (105 recommended) or Duolingo 130, certificate valid two years. Spanish-taught masters ask Spanish instead, commonly B2. Check your exact programme — an IELTS 6.5 that works elsewhere may not open IE.', 'জাতীয় minimum নেই। IE English-taught master: IELTS 7 (7.5 সুপারিশ), TOEFL 100 (105 সুপারিশ) বা Duolingo 130, certificate দুই বছর বৈধ। Spanish-taught master Spanish চায়, সাধারণত B2। সঠিক programme দেখুন — অন্য জায়গায় চলা IELTS 6.5 IE-তে নাও চলতে পারে।'),
          ],
          [ES_IEU_MIR_FEES],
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
          b("How much is a Master's in Spain?", "Spain-এ Master's-এ খরচ কত?"),
          [
            b('Public examples for 60 ECTS, non-EU non-resident: UAB qualifying EUR 3,960, UB EUR 4,920, UCM general EUR 5,044 — never budget the EU price (EUR 1,061–1,162). IE MIR EUR 36,000 for the programme. First-year estimate in Barcelona public example: about EUR 16,208–19,678 including living, visa BDT 14,989 separate.', '60 ECTS-এ public উদাহরণ, non-EU non-resident: UAB qualifying EUR 3,960, UB EUR 4,920, UCM general EUR 5,044 — EU দাম (EUR 1,061–1,162) ধরে কখনো বাজেট নয়। IE MIR programme-এর জন্য EUR 36,000। Barcelona public উদাহরণে থাকা-খাওয়াসহ প্রথম বছর estimate প্রায় EUR 16,208–19,678, visa BDT 14,989 আলাদা।'),
            CHECK_UNI,
          ],
          [ES_UAB_PRICES, ES_UB_ENROLMENT, ES_UCM_PRECIOS_MASTER, ES_IEU_MIR_FEES],
        ),
        scholarships('scholarships'),
      ],
    },
    ...commonTail(),
    { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [after('after')] },
  ],
};

// ------------------------------------------------------------------ PhD (Doctorado)

const PHD: DegreeGuide = {
  level: 'phd',
  card: b('Relevant Master’s + doctoral school/supervisor acceptance · doctoral tuition not verified today · same visa, 30 h work, family and 24-month job search', 'সম্পর্কিত Master’s + doctoral school/supervisor-এর গ্রহণ · doctoral tuition আজ যাচাই হয়নি · একই visa, 30 ঘণ্টা কাজ, পরিবার ও 24 মাস চাকরি খোঁজা'),
  intro: b(
    'A doctorate needs a relevant Master’s and acceptance by a doctoral school or supervisor; exact requirements are set by the university, not nationally, and doctoral tuition for a Bangladeshi non-resident was not verified on an official page today — get the yearly price in writing before budgeting. The immigration rules are the same as other degrees: study authorisation for the duration of the studies, EUR 600/month funds proof, automatic work up to 30 hours/week, family can accompany (they may not work), and 24 months after graduating to seek a suitable job or start a business, without working during that authorisation. No MAEC-AECID route lists Bangladesh.',
    'Doctorate-এ সম্পর্কিত Master’s আর doctoral school বা supervisor-এর গ্রহণ লাগে; সঠিক শর্ত university ঠিক করে, জাতীয়ভাবে নয়, আর Bangladeshi non-resident-এর doctoral tuition আজ official page-এ যাচাই হয়নি — বাজেটের আগে বছরের দাম লিখিতভাবে নিন। Immigration নিয়ম অন্য degree-র মতোই: পড়াশোনার মেয়াদের study authorisation, মাসে EUR 600 টাকার প্রমাণ, স্বয়ংক্রিয়ভাবে সপ্তাহে 30 ঘণ্টা কাজ, পরিবার সঙ্গে আসতে পারে (তারা কাজ করতে পারে না), আর graduation-এর পর উপযুক্ত চাকরি খোঁজা বা ব্যবসা শুরুর জন্য 24 মাস, ওই authorisation-এ কাজ নয়। MAEC-AECID-এর কোনো route-এ Bangladesh নেই।',
  ),
  costs: { official: [IPREM_FUNDS, VISA_FEE], estimates: [LIVING, FIRST_YEAR_PHD] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'position',
          b('How do you get a PhD in Spain?', 'Spain-এ কীভাবে PhD পাওয়া যায়?'),
          [
            b('Not verified yet as national rules: apply to a doctoral school/supervisor with a relevant Master’s; research proposal, interview and grade requirements are university-set. You now do this: email the doctoral school exactly: "With a Bangladeshi Master’s in [subject], what admission documents, equivalence or grade certificate, language level, yearly non-EU tuition and funded places, if any, apply for 2027 entry?" Do not pay an agent for a "funded PhD" that the university has not confirmed in writing.', 'এখনো যাচাই হয়নি, জাতীয় নিয়ম হিসেবে: সম্পর্কিত Master’s নিয়ে doctoral school/supervisor-কে আবেদন করুন; research proposal, interview ও grade-এর শর্ত university ঠিক করে। আপনি এখন যা করবেন: doctoral school-কে হুবহু লিখুন: "[বিষয়]-এ Bangladeshi Master’s নিয়ে 2027 entry-তে কোন admission document, equivalence বা grade certificate, ভাষার level, বছরের non-EU tuition আর funded জায়গা থাকলে তা কী?" University লিখিতভাবে নিশ্চিত না করা "funded PhD"-র জন্য agent-কে টাকা নয়।'),
            CHECK_UNI,
          ],
          [ES_MIGRACIONES_ESTANCIA],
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
          [b('Not verified yet as a single rule: each doctoral school/supervisor states its own language expectation. Ask in the same email above and keep the answer; do not assume IELTS 6.5 or Spanish B2 is enough for your programme.', 'এখনো যাচাই হয়নি, একক নিয়ম হিসেবে: প্রতিটি doctoral school/supervisor নিজের ভাষার প্রত্যাশা দেয়। উপরের একই email-এ জিজ্ঞাসা করে উত্তর রাখুন; IELTS 6.5 বা Spanish B2 আপনার programme-এ যথেষ্ট ধরে নেবেন না।')],
          [ES_MIGRACIONES_ESTANCIA],
          { status: 'not-verified' },
        ),
      ],
    },
    {
      id: 'tuition',
      title: b('Tuition and scholarships', 'Tuition আর scholarship'),
      items: [
        qa(
          'tuition',
          b('How much is a PhD in Spain, and are there funded places?', 'Spain-এ PhD-তে খরচ কত, আর funded জায়গা আছে কি?'),
          [b('Not verified yet: doctoral tuition and funded places for Bangladeshi applicants were not confirmed on an official page today. Known costs: living estimate EUR 700–1,200/month by city, visa BDT 14,989, funds proof EUR 600/month. MAEC-AECID lists do not include Bangladesh. Get tuition and any funding in the doctoral school’s writing before accepting.', 'এখনো যাচাই হয়নি: Bangladeshi আবেদনকারীর doctoral tuition ও funded জায়গা আজ official page-এ নিশ্চিত হয়নি। জানা খরচ: শহর অনুযায়ী থাকা-খাওয়া estimate মাসে EUR 700–1,200, visa BDT 14,989, টাকার প্রমাণ মাসে EUR 600। MAEC-AECID তালিকায় Bangladesh নেই। গ্রহণের আগে tuition ও funding doctoral school-এর লেখায় নিন।')],
          [ES_AECID_BECAS_FAQ, ES_EC_STUDY_IN_EUROPE],
          { status: 'not-verified' },
        ),
        scholarships('scholarships'),
      ],
    },
    ...commonTail(),
    { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [after('after')] },
  ],
};

// ------------------------------------------------------------------ the country

export const ES_GUIDE: CountryGuide = {
  code: 'ES',
  checkedAt: ES_READ,
  sourcesPerSection: true,
  intro: b(
    'Spain is EU/Schengen, but Bangladesh is not, so you need Spain’s long-stay study authorisation, applied for in Dhaka at least two months before classes; decision in one month, silence means refusal. Where you hand in the file is disputed: the Embassy page (23 Nov 2026) says BLS Banani by phone appointment, BLS still says students go directly to the Embassy — confirm in writing (emb.dhaka.vis@maec.es) before paying. Visa + BLS service is BDT 14,989 cash on the BLS page. Show EUR 600/month (EUR 7,200 for 12 months; spouse +EUR 450/month, each child +EUR 300), with health insurance equal to the public system. Work is automatic up to 30 hours/week; family may accompany but not work; after at least a grado you may get 24 months to seek work, without working during it. HSC alone does not enter a public grado — homologación + UNEDasiss/PCE first, and most public grados need Spanish B2. Tuition is regional: UCM Madrid non-resident grado EUR 6,823–8,186/year, Catalonia general grado EUR 1,061/year with your non-EU price to confirm, public master examples EUR 3,960–5,044, IE EUR 27,300 (bachelor) / EUR 36,000 (master). Living estimate EUR 700–900/month in smaller cities, EUR 1,000–1,200 in Madrid/Barcelona. MAEC-AECID 2026/2027 lists do not include Bangladesh. IE Round 2 closes 15 January 2027.',
    'Spain EU/Schengen, কিন্তু Bangladesh নয় — তাই Spain-এর long-stay study authorisation লাগবে, ক্লাসের অন্তত দুই মাস আগে Dhaka-তে আবেদন; সিদ্ধান্ত এক মাসে, নীরবতা মানেই প্রত্যাখ্যান। File কোথায় জমা দেবেন তা নিয়ে দ্বিমত: Embassy page (23 Nov 2026) বলে ফোনে appointment নিয়ে BLS Banani, BLS এখনো বলে student সরাসরি Embassy-তে — টাকা দেওয়ার আগে লিখিতভাবে নিশ্চিত করুন (emb.dhaka.vis@maec.es)। BLS page অনুযায়ী visa + BLS service cash BDT 14,989। মাসে EUR 600 দেখান (12 মাসে EUR 7,200; spouse +মাসে EUR 450, প্রতিটি সন্তান +EUR 300), public system-এর সমতুল্য health insurance-সহ। কাজ স্বয়ংক্রিয়ভাবে সপ্তাহে 30 ঘণ্টা; পরিবার সঙ্গে আসতে পারে কিন্তু কাজ নয়; অন্তত grado শেষে চাকরি খুঁজতে 24 মাস পেতে পারেন, ওই সময় কাজ নয়। শুধু HSC দিয়ে public grado হয় না — আগে homologación + UNEDasiss/PCE, আর বেশিরভাগ public grado-তে Spanish B2 লাগে। Tuition regional: UCM Madrid non-resident grado বছরে EUR 6,823–8,186, Catalonia সাধারণ grado বছরে EUR 1,061 তবে নিজের non-EU দাম নিশ্চিত করতে হবে, public master উদাহরণ EUR 3,960–5,044, IE EUR 27,300 (bachelor) / EUR 36,000 (master)। থাকা-খাওয়া estimate ছোট শহরে মাসে EUR 700–900, Madrid/Barcelona-তে EUR 1,000–1,200। MAEC-AECID 2026/2027 তালিকায় Bangladesh নেই। IE Round 2 বন্ধ 15 January 2027।',
  ),
  overview: [
    qa(
      'mistakes',
      b('Which mistakes should you avoid?', 'কোন ভুলগুলো এড়াবেন?'),
      [b('Points from the official sources:', 'Official source থেকে:')],
      [ES_MIGRACIONES_ESTANCIA, ES_EMBAJADA_DHAKA, ES_UNEDASISS_FAQ, ES_AECID_BECAS_FAQ],
      {
        kind: 'guidance',
        list: [
          b('Assuming HSC goes straight into a public grado — homologación to Bachiller plus UNEDasiss accreditation/PCE come first; without PCE your access mark is about 5–6.', 'ধরে নেওয়া HSC সরাসরি public grado-তে যায় — আগে Bachiller homologación ও UNEDasiss accreditation/PCE; PCE ছাড়া access mark প্রায় 5–6।'),
          b('Budgeting the EU/resident tuition price — Madrid non-resident grado is EUR 6,823–8,186/year at UCM, public master examples EUR 3,960–5,044; a study stay is not residence.', 'EU/resident tuition ধরে বাজেট করা — UCM-এ Madrid non-resident grado বছরে EUR 6,823–8,186, public master উদাহরণ EUR 3,960–5,044; study stay মানে residence নয়।'),
          b('Going to BLS or the Embassy on an old screenshot — the Embassy (23 Nov 2026) says national visas at BLS by phone appointment, BLS says students directly at the Embassy; confirm in writing first.', 'পুরনো screenshot ধরে BLS বা Embassy-তে যাওয়া — Embassy (23 Nov 2026) বলে ফোনে appointment নিয়ে national visa BLS-এ, BLS বলে student সরাসরি Embassy-তে; আগে লিখিতভাবে নিশ্চিত করুন।'),
          b('Treating EUR 600/month IPREM proof as a Madrid living budget — living estimate there is EUR 1,000–1,200/month.', 'মাসে EUR 600 IPREM প্রমাণকে Madrid-এর থাকা-খাওয়ার বাজেট ভাবা — সেখানে estimate মাসে EUR 1,000–1,200।'),
          b('Assuming the 24-month post-study authorisation lets you work — it does not; a separate work authorisation must come before starting a job.', 'ধরে নেওয়া graduation-এর পর 24 মাসের authorisation-এ কাজ করা যায় — যায় না; চাকরি শুরুর আগে আলাদা work authorisation লাগবে।'),
          b('Counting on MAEC-AECID because the call says "Asia" — the 2026/2027 lists name the Philippines in Asia, not Bangladesh, and target public officials.', 'Call-এ "Asia" আছে বলে MAEC-AECID ধরে রাখা — 2026/2027 তালিকায় Asia-তে Philippines আছে, Bangladesh নয়, আর লক্ষ্য সরকারি কর্মকর্তা।'),
          b('Working over 30 hours/week or in a second region — breaching the limit can end the study authorisation; family members may not work at all.', 'সপ্তাহে 30 ঘণ্টার বেশি বা দ্বিতীয় region-এ কাজ করা — সীমা ভাঙলে study authorisation শেষ হতে পারে; পরিবারের সদস্যরা একদমই কাজ করতে পারেন না।'),
        ],
      },
    ),
  ],
  faqs: [
    qa('requirements', b("What do you need to study a Bachelor's in Spain from Bangladesh?", "Bangladesh থেকে Spain-এ Bachelor's পড়তে কী কী লাগে?"), [b('Public grado: HSC homologación to Bachiller, UNEDasiss accreditation normally with at least 4 PCE subjects, Spanish B2 for Spanish-taught degrees, regional admission, then the visa file. IE private: own test + IELTS 7.', 'Public grado: HSC-র Bachiller homologación, সাধারণত অন্তত 4টি PCE বিষয়সহ UNEDasiss accreditation, Spanish-taught degree-তে Spanish B2, regional ভর্তি, তারপর visa file। IE private: নিজের test + IELTS 7।')], [ES_UNEDASISS_FAQ], { status: 'partly-verified' }),
    qa('hsc', b('Can you go straight into a Bachelor’s after HSC?', 'HSC শেষ করে সরাসরি Bachelor’s-এ যাওয়া যায় কি?'), [b('No, not into a public grado on HSC alone. Homologación is mandatory and UNEDasiss/PCE sets your access mark; without PCE it is about 5–6. Ask UNEDasiss and the university which PCE subjects and 2027 exam centre apply to you.', 'না, শুধু HSC দিয়ে public grado-তে নয়। Homologación বাধ্যতামূলক আর UNEDasiss/PCE access mark ঠিক করে; PCE ছাড়া প্রায় 5–6। UNEDasiss ও university-কে জিজ্ঞাসা করুন কোন PCE বিষয় ও 2027-এর exam centre আপনার জন্য।')], [ES_UNEDASISS_FAQ], { status: 'partly-verified' }),
    qa('cost', b('How much does it cost to study in Spain?', 'Spain-এ পড়াশোনার খরচ কত?'), [b('Examples: UCM grado non-resident EUR 6,823–8,186/year; Catalonia general grado EUR 1,061/year with non-EU price to confirm; public master EUR 3,960–5,044; IE EUR 27,300/36,000. Living EUR 700–1,200/month by city; visa BDT 14,989; show EUR 600/month.', 'উদাহরণ: UCM grado non-resident বছরে EUR 6,823–8,186; Catalonia সাধারণ grado বছরে EUR 1,061 তবে non-EU দাম নিশ্চিত করতে হবে; public master EUR 3,960–5,044; IE EUR 27,300/36,000। শহর অনুযায়ী থাকা-খাওয়া মাসে EUR 700–1,200; visa BDT 14,989; মাসে EUR 600 দেখান।')], [ES_UCM_PRECIOS_GRADO, ES_EC_STUDY_IN_EUROPE], { status: 'partly-verified', kind: 'estimate' }),
    qa('ielts', b('How much IELTS do you need for Spain?', 'Spain-এ IELTS কত লাগে?'), [b('No national minimum. Spanish-taught public degrees usually need Spanish B2; IE English-taught programmes need IELTS 7 (7.5 recommended).', 'জাতীয় minimum নেই। Spanish-taught public degree-তে সাধারণত Spanish B2 লাগে; IE English-taught programme-এ IELTS 7 (7.5 সুপারিশ)।')], [ES_IEU_ADMISSION_PROCESS], { status: 'partly-verified' }),
    qa('visa', b('What do you need for the student visa and residence authorisation?', 'Student visa আর residence authorisation-এর জন্য কী কী লাগে?'), [b('Admission + paid enrolment, passport (1+ year), funds EUR 600/month, public-equivalent insurance, criminal record and medical certificate for stays over six months, apostille/sworn translation where needed. Apply two months before classes; decision in one month, silence is refusal; confirm BLS vs Embassy desk in writing.', 'ভর্তি + পরিশোধিত enrolment, passport (1+ বছর), মাসে EUR 600 টাকা, public-সমতুল্য insurance, ছয় মাসের বেশি থাকায় criminal record ও medical certificate, দরকারে apostille/sworn translation। ক্লাসের দুই মাস আগে আবেদন; সিদ্ধান্ত এক মাসে, নীরবতা প্রত্যাখ্যান; BLS না Embassy desk লিখিতভাবে নিশ্চিত করুন।')], [ES_MIGRACIONES_ESTANCIA, ES_EMBAJADA_DHAKA]),
    qa('work', b('Can you work while studying in Spain?', 'Spain-এ পড়ার পাশাপাশি কাজ করা যায়?'), [b('Yes, automatically, employed or self-employed, up to 30 hours/week in one autonomous community if compatible with studies. Over the limit can end the authorisation; family may not work.', 'হ্যাঁ, স্বয়ংক্রিয়ভাবে, employed বা self-employed, পড়াশোনার সঙ্গে compatible হলে একটি autonomous community-তে সপ্তাহে 30 ঘণ্টা। সীমা ছাড়ালে authorisation শেষ হতে পারে; পরিবার কাজ করতে পারে না।')], [ES_MIGRACIONES_EMPLEO]),
    qa('scholarships', b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'), [b('MAEC-AECID 2026/2027: no for Bangladesh — Asia list is the Philippines only, África-Med is Africa/Middle East, both for public officials and now closed. Budget self-funded; count only discounts written into admission documents.', 'MAEC-AECID 2026/2027: Bangladesh-এর জন্য নয় — Asia তালিকায় শুধু Philippines, África-Med Africa/Middle East-এর, দুটোই সরকারি কর্মকর্তার জন্য ও এখন বন্ধ। Self-funded বাজেট করুন; শুধু admission document-এ লেখা ছাড় ধরুন।')], [ES_AECID_BECAS_FAQ]),
    qa('after', b('Can you stay in Spain after graduating?', 'পড়া শেষে Spain-এ থাকা যায়?'), [b('Yes, up to 24 months non-extendable to seek a suitable job or start a business after at least a grado; apply 60 days before to 90 days after study authorisation expiry, decision 20 days, silence is approval — but it does not permit working.', 'হ্যাঁ, অন্তত grado-র পর উপযুক্ত চাকরি খোঁজা বা ব্যবসা শুরুতে বাড়ানো যায় না এমন 24 মাস; study authorisation শেষের 60 দিন আগে থেকে 90 দিন পরে আবেদন, সিদ্ধান্ত 20 দিন, নীরবতা অনুমোদন — কিন্তু এতে কাজ করা যায় না।')], [ES_MIGRACIONES_MODIFICACIONES]),
    qa('funds', b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'), [b('EUR 600/month in 2026 for yourself (EUR 7,200/12 months), +EUR 450/month first family member, +EUR 300 each additional. Tuition does not count; confirm sponsor/statement rules with the Embassy in writing.', '2026-এ নিজের জন্য মাসে EUR 600 (12 মাসে EUR 7,200), পরিবারের প্রথমজন +মাসে EUR 450, পরের প্রতিজন +EUR 300। Tuition গণনা হয় না; sponsor/statement নিয়ম Embassy-র কাছে লিখিতভাবে নিশ্চিত করুন।')], [ES_MIGRACIONES_ESTANCIA, ES_MIGRACIONES_IPREM]),
    qa('documents', b('Which documents are needed?', 'কী কী documents লাগে?'), [b('Passport, admission + paid fees, funds proof, insurance, criminal record and medical certificate (over six months), homologación/UNEDasiss for grado entry; foreign public documents apostilled (Bangladesh since 30 Mar 2025) and sworn-translated where needed.', 'Passport, ভর্তি + পরিশোধিত fee, টাকার প্রমাণ, insurance, criminal record ও medical certificate (ছয় মাসের বেশি), grado ভর্তিতে homologación/UNEDasiss; বিদেশি public document apostille (Bangladesh-এ 30 Mar 2025 থেকে) ও দরকারে sworn translation।')], [ES_MIGRACIONES_ESTANCIA, ES_HCCH_BANGLADESH_APOSTILLE]),
    qa('masters', b("What do you need for a Master's?", "Master's-এ কী লাগে?"), [b('Relevant Bachelor’s; non-EU degree equivalence study at UAB EUR 218.15, application EUR 30.21; IE IELTS 7 and EUR 36,000 MIR example; public master non-EU examples EUR 3,960–5,044.', 'সম্পর্কিত Bachelor’s; UAB-তে non-EU degree equivalence study EUR 218.15, application EUR 30.21; IE-তে IELTS 7 ও MIR উদাহরণ EUR 36,000; public master non-EU উদাহরণ EUR 3,960–5,044।')], [ES_UAB_PRICES], { status: 'partly-verified' }),
    qa('phd', b('What do you need for a PhD?', 'PhD-তে কী লাগে?'), [b('Not verified yet nationally: relevant Master’s + doctoral school/supervisor acceptance; tuition and funded places unverified today — get both in writing from the doctoral school.', 'এখনো যাচাই হয়নি, জাতীয়ভাবে: সম্পর্কিত Master’s + doctoral school/supervisor-এর গ্রহণ; tuition ও funded জায়গা আজ অযাচাই — দুটোই doctoral school-এর লেখায় নিন।')], [ES_MIGRACIONES_ESTANCIA], { status: 'not-verified' }),
    qa('universities', b('Which universities are there?', 'কোন কোন university আছে?'), [b('Examples: IE University, UAB, UAM, UB and UCM, alphabetical not by quality. QS 2027: UB 165, UCM 199, UAB 211, UAM 226, IE 446.', 'উদাহরণ: IE University, UAB, UAM, UB ও UCM, বর্ণানুক্রমে মান অনুযায়ী নয়। QS 2027: UB 165, UCM 199, UAB 211, UAM 226, IE 446।')], [ES_UCM_FEES]),
    qa('first-steps', b('What are your first three steps?', 'আপনার প্রথম তিনটি পদক্ষেপ কী?'), [b('(1) Choose route and language: public grado (homologación + PCE + Spanish B2), public master (equivalence + non-EU price in writing), or IE (Round 2 by 15 Jan 2027, IELTS 7). (2) Email the university your exact Bangladeshi qualification and ask admission, PCE/equivalence, language and non-EU tuition in writing. (3) Email emb.dhaka.vis@maec.es to confirm BLS vs Embassy desk, total BDT fee/payment, and sponsor statement rules — then build the file two months before classes.', '(১) Route ও ভাষা বাছুন: public grado (homologación + PCE + Spanish B2), public master (equivalence + লিখিত non-EU দাম), বা IE (Round 2 15 Jan 2027-এর মধ্যে, IELTS 7)। (২) University-কে নিজের Bangladeshi যোগ্যতা হুবহু লিখে ভর্তি, PCE/equivalence, ভাষা ও non-EU tuition লিখিতভাবে জিজ্ঞাসা করুন। (৩) emb.dhaka.vis@maec.es-এ email করে BLS না Embassy desk, মোট BDT fee/payment ও sponsor statement নিয়ম নিশ্চিত করুন — তারপর ক্লাসের দুই মাস আগে file তৈরি করুন।')], [ES_UNEDASISS_FAQ, ES_EMBAJADA_DHAKA], { kind: 'guidance' }),
    qa('family', b('Can you bring your spouse or children?', 'Spouse বা সন্তান আনা যায় কি?'), [b('Yes for higher-education studies: spouse/partner and minor children, same period, funds +EUR 450/month first member and +EUR 300 each additional (2026), insurance and kinship proof; they may not work. Apply together or while 90+ days of your authorisation remain.', 'হ্যাঁ higher-education পড়াশোনায়: spouse/partner ও অপ্রাপ্তবয়স্ক সন্তান, একই মেয়াদ, টাকা প্রথমজন +মাসে EUR 450 ও পরের প্রতিজন +EUR 300 (2026), insurance ও সম্পর্কের প্রমাণ; তারা কাজ করতে পারে না। একসঙ্গে বা আপনার authorisation-এর 90+ দিন বাকি থাকতে আবেদন করুন।')], [ES_MIGRACIONES_ESTANCIA]),
    qa('first-year-cost', b('What does the first year cost in total?', 'প্রথম বছরে মোট খরচ কত?'), [b('Estimates including living: UCM grado Madrid about EUR 18,823–22,586; Barcelona public master about EUR 16,208–19,678; IE bachelor about EUR 40,650–43,050; visa BDT 14,989 separate. Excluded: insurance premium, flight, housing deposit, homologación/PCE and translation fees. EUR 7,200 shown is proof, not a charge.', 'থাকা-খাওয়াসহ estimate: UCM grado Madrid প্রায় EUR 18,823–22,586; Barcelona public master প্রায় EUR 16,208–19,678; IE bachelor প্রায় EUR 40,650–43,050; visa BDT 14,989 আলাদা। বাইরে: insurance premium, বিমান, বাসার deposit, homologación/PCE ও translation fee। দেখানো EUR 7,200 প্রমাণ, চার্জ নয়।')], [ES_UCM_PRECIOS_GRADO, ES_EC_STUDY_IN_EUROPE], { status: 'partly-verified', kind: 'estimate' }),
    qa('bangladesh', b('What should a Bangladeshi student know?', 'Bangladesh-এর student-দের কী জানা দরকার?'), [
      b('Verified for Bangladesh: Embassy in Dhaka, no third country; BLS/Embassy desk disputed — confirm in writing; visa + service BDT 14,989 on BLS page; apostille applies from 30 Mar 2025 and Spain did not object; HSC needs homologación + UNEDasiss/PCE for public grado; MAEC-AECID lists exclude Bangladesh. Not verified 14 Dec 2026: own-account alternative and balance-holding rule (sponsor documents are in the SLU checklist), UB/UAB non-EU grado price, public grado 2027 regional dates (unpublished; check from Feb 2027), PCE 2027 centre/dates for Bangladesh, doctoral tuition/funding, insurance premium, approval rate — get each in writing, do not guess.', 'Bangladesh-এর জন্য যাচাই করা: Dhaka-তে Embassy, তৃতীয় দেশ নয়; BLS/Embassy desk নিয়ে দ্বিমত — লিখিতভাবে নিশ্চিত করুন; BLS page-এ visa + service BDT 14,989; 30 Mar 2025 থেকে apostille চালু, Spain আপত্তি করেনি; public grado-তে HSC-র homologación + UNEDasiss/PCE লাগে; MAEC-AECID তালিকায় Bangladesh নেই। 14 Dec 2026-এ অযাচাই: নিজের account-এর বিকল্প ও balance ধরে রাখার নিয়ম (sponsor document SLU checklist-এ আছে), UB/UAB non-EU grado দাম, public grado 2027 regional তারিখ (অপ্রকাশিত; Feb 2027 থেকে দেখুন), Bangladesh-এর জন্য PCE 2027 centre/তারিখ, doctoral tuition/funding, insurance premium, অনুমোদনের হার — প্রতিটি লিখিতভাবে নিন, অনুমান নয়।'),
    ], [ES_EMBAJADA_DHAKA, ES_HCCH_BANGLADESH_APOSTILLE, ES_AECID_BECAS_FAQ], { status: 'partly-verified' }),
  ],
  life: [
    qa('arrival', b('What happens when you arrive?', 'পৌঁছানোর পর কী হয়?'), [b('If the stay is over six months, apply in person for the TIE card within one month of entering Spain at the police station for your residence area. Keep insurance active; if the authorisation runs over a year, file continuing-enrolment proof each year; extension is requested electronically in the two months before or three months after expiry, maximum two extensions, each up to one year.', 'থাকা ছয় মাসের বেশি হলে Spain-এ ঢোকার এক মাসের মধ্যে বসবাসের এলাকার police station-এ সশরীরে TIE card-এর আবেদন করুন। Insurance সক্রিয় রাখুন; authorisation এক বছরের বেশি হলে প্রতি বছর continuing-enrolment প্রমাণ দিন; extension electronically চাইতে হয় মেয়াদ শেষের দুই মাস আগে বা তিন মাস পরে, সর্বোচ্চ দুটি extension, প্রতিটি এক বছর পর্যন্ত।')], [ES_MIGRACIONES_ESTANCIA]),
  ],
  documents: ES_DOCUMENTS,
  degrees: { bachelors: BACHELORS, masters: MASTERS, phd: PHD },
  factors: [
    { id: 'funds-to-show', kind: 'fact', status: 'verified', value: { min: 600, max: 600, unit: 'EUR/month (100% IPREM 2026; family +450/+300)', text: b('EUR 600/month in 2026 (EUR 7,200 for 12 months); spouse +EUR 450/month, each additional family member +EUR 300/month.', '2026-এ মাসে EUR 600 (12 মাসে EUR 7,200); spouse +মাসে EUR 450, পরের প্রতিটি সদস্য +মাসে EUR 300।') }, source: ES_MIGRACIONES_IPREM },
    { id: 'visa-fee', kind: 'fact', status: 'partly-verified', value: { min: 14989, max: 14989, unit: 'BDT (visa 12,587 + BLS service 2,402, Dhaka)', text: b('BDT 14,989 cash at submission on the BLS page; confirm desk and payment method in writing.', 'BLS page অনুযায়ী জমায় cash BDT 14,989; desk ও payment পদ্ধতি লিখিতভাবে নিশ্চিত করুন।') }, source: ES_BLS_DHAKA_LONG_TERM },
    { id: 'work-during-study', kind: 'fact', status: 'verified', value: { min: 30, max: 30, unit: 'hours/week (automatic, no separate permit)', text: b('Up to 30 hours/week automatically, if compatible with studies; family may not work.', 'পড়াশোনার সঙ্গে compatible হলে স্বয়ংক্রিয়ভাবে সপ্তাহে 30 ঘণ্টা; পরিবার কাজ করতে পারে না।') }, source: ES_MIGRACIONES_EMPLEO },
    { id: 'post-study-stay', kind: 'fact', status: 'verified', value: { min: 24, max: 24, unit: 'months (non-extendable job-seeking, no work right)', text: b('24 months to seek a suitable job or start a business after at least a grado; the authorisation itself does not permit working.', 'অন্তত grado-র পর উপযুক্ত চাকরি খোঁজা বা ব্যবসা শুরুতে 24 মাস; এই authorisation-এ কাজ করা যায় না।') }, source: ES_MIGRACIONES_MODIFICACIONES },
    { id: 'public-tuition', kind: 'estimate', status: 'partly-verified', value: { min: 1061, max: 8186, unit: 'EUR/year examples (Catalonia general grado to Madrid non-resident grado)', text: b('Examples only: Catalonia general grado EUR 1,061/year (non-EU price to confirm), UCM non-resident grado EUR 6,823–8,186/year, public master EUR 3,960–5,044.', 'শুধু উদাহরণ: Catalonia সাধারণ grado বছরে EUR 1,061 (non-EU দাম নিশ্চিত করতে হবে), UCM non-resident grado বছরে EUR 6,823–8,186, public master EUR 3,960–5,044।') }, source: ES_UCM_PRECIOS_GRADO },
    { id: 'living-cost', kind: 'estimate', status: 'partly-verified', value: { min: 700, max: 1200, unit: 'EUR/month (Study in Europe estimate by city)', text: b('About EUR 700–900/month in smaller cities, EUR 1,000–1,200 in Madrid/Barcelona.', 'ছোট শহরে মাসে প্রায় EUR 700–900, Madrid/Barcelona-তে EUR 1,000–1,200।') }, source: ES_EC_STUDY_IN_EUROPE },
  ],
};
