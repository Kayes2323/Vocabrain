import type { Bilingual, SourceRef } from '@/lib/models';
import type { CountryGuide, DegreeGuide, GuideAnswer, GuideCost, GuideDocument, GuideKind, GuideStatus } from '@/lib/abroad/guides';
import {
  MY_CPA_ASIA,
  MY_CUSTOMS_SST,
  MY_EMGS_COST_OF_LIVING,
  MY_EMGS_FEES,
  MY_EMGS_PERSONAL_BOND,
  MY_KLN_DHAKA_VISA,
  MY_MONASH_ADMISSION_BRIEFING,
  MY_MONASH_CS,
  MY_MONASH_ENGLISH_TESTS,
  MY_UM_BIOCHEM,
  MY_EMGS_FAQ,
  MY_EMGS_GRADUATE_PASS,
  MY_EMGS_INSURANCE,
  MY_EMGS_PART_TIME_WORK,
  MY_EMGS_REQUIRED_DOCS,
  MY_IMI_SEV_LIST,
  MY_IMI_STUDENT_PASS,
  MY_MOHE_MIS_GUIDELINES,
  MY_READ,
  MY_UM_HOW_TO_APPLY,
  MY_EMGS_MYCAS_LIVING,
  MY_MONASH_LIVING,
  MY_UM_MASTER_AI,
  MY_MONASH_FEB_INTAKE,
  MY_MONASH_JULY_INTAKE,
  MY_UTM_APPLY,
  MY_UKM_HOW_TO_APPLY,
  MY_UPM_PG_HANDBOOK,
} from './my-sources';

/**
 * Malaysia reading guide, researched on its own from Malaysian official
 * sources (the Immigration Department of Malaysia's own imi.gov.my, which
 * alone issues the eVAL and endorses the Student Pass; Education Malaysia
 * Global Services' own educationmalaysia.gov.my / visa.educationmalaysia.gov.my
 * — EMGS, the Ministry of Higher Education's centralised gateway every
 * international student's application must pass through; the High
 * Commission of Malaysia in Dhaka, kln.gov.my; MOHE's own scholarship
 * portal; and university pages). Nothing is taken from another country's
 * guide. Malaysia is NOT an EU/Schengen country, and its own EMGS→Immigration
 * two-step process, 20-hour/semester-break-only work rule and Graduate Pass
 * eligible-nationality list are read fresh — they are structurally different
 * from the national-immigration-office model used in the Europe-focused
 * guides built earlier this session, and from the South Korea university
 * layer's visa categories. Amounts stay in Ringgit Malaysia (RM/MYR), the
 * source's own currency, and are never converted. It covers Bachelor's,
 * Master's and PhD study for Bangladeshi students, who are on EMGS's own
 * Single Entry Visa (SEV)-required list.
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
  'Monash University Malaysia, Universiti Kebangsaan Malaysia, Universiti Malaya, Universiti Putra Malaysia and Universiti Teknologi Malaysia are not identical: public universities (UKM, UM, UPM, UTM) are government-funded with tuition far below private, international-branch institutions such as Monash, and every institution sets its own admission requirements, application windows and English-score rules. Always check the exact programme on the institution’s own admissions page.',
  'Monash University Malaysia, Universiti Kebangsaan Malaysia, Universiti Malaya, Universiti Putra Malaysia, আর Universiti Teknologi Malaysia একরকম না: public university (UKM, UM, UPM, UTM) সরকার-funded আর এর tuition Monash-এর মতো private, international-branch institution-এর চেয়ে অনেক কম, আর প্রতিটি institution নিজস্ব ভর্তির শর্ত, application window, আর English-score নিয়ম ঠিক করে। সবসময় প্রতিষ্ঠানের নিজের admissions page-এ সঠিক programme দেখে নিন।',
);

const EMGS_NOTE = b(
  'Malaysia is not an EU/Schengen country, and its student-visa system is not run by a single national immigration office the way several European countries’ are. Every international student’s application is first screened by Education Malaysia Global Services (EMGS) — a company limited by guarantee under the Ministry of Higher Education, and the official, MANDATORY gateway for all international-student applications to Malaysian institutions. EMGS forwards eligible applications to the Immigration Department of Malaysia, which alone issues the electronic Visa Approval Letter (eVAL) and later endorses the Student Pass in the passport after arrival. This two-body EMGS→Immigration structure is Malaysia’s own system.',
  'Malaysia EU/Schengen দেশ না, আর এর student-visa system একটিমাত্র জাতীয় immigration office দিয়ে চলে না, যেমন কিছু European দেশে চলে। প্রতিটি international student-এর application প্রথমে Education Malaysia Global Services (EMGS) দ্বারা screen হয় — Ministry of Higher Education-এর অধীনে একটি company limited by guarantee, আর Malaysian institution-এ সব international-student application-এর official, বাধ্যতামূলক গেটওয়ে। EMGS যোগ্য application Immigration Department of Malaysia-এ পাঠায়, যা একাই electronic Visa Approval Letter (eVAL) ইস্যু করে আর পরে পৌঁছানোর পর passport-এ Student Pass endorse করে। এই দুই-ধাপের EMGS→Immigration structure Malaysia-র নিজস্ব system।',
);

// ------------------------------------------------------------------ shared answers

const visaRequired = (id: string) =>
  qa(
    id,
    b('Does a Bangladeshi student need a visa/Student Pass to study in Malaysia?', 'Bangladesh-এর student-দের Malaysia-এ পড়তে visa/Student Pass লাগে কি?'),
    [
      b(
        'Yes — and the order matters. You must be outside Malaysia when you apply. First your institution gives an Offer Letter; then the application goes online through EMGS (its portal, the EMGS Hub app, or your institution via STARS). EMGS screens your academics and forwards eligible files to the Immigration Department, which alone issues the electronic Visa Approval Letter (eVAL). Only after the eVAL do you apply for the Single Entry Visa (SEV) — Bangladesh is on EMGS’s SEV-required list — through Malaysia’s eVISA portal. You may not enter Malaysia while the eVAL is still being processed. After arrival: post-arrival medical screening within 7 days, then your institution gets the Student Pass endorsed in your passport (usually up to 1 year at a time).',
        'হ্যাঁ — আর ক্রমটা গুরুত্বপূর্ণ। আবেদনের সময় আপনাকে Malaysia-র বাইরে থাকতে হবে। প্রথমে institution Offer Letter দেবে; তারপর application অনলাইনে EMGS-এর মাধ্যমে যাবে (EMGS portal, EMGS Hub app, বা STARS দিয়ে আপনার institution)। EMGS আপনার academic যাচাই করে যোগ্য file Immigration Department-এ পাঠায়, যারা একাই electronic Visa Approval Letter (eVAL) দেয়। eVAL পাওয়ার পরই Single Entry Visa (SEV)-র আবেদন — Bangladesh EMGS-এর SEV-প্রয়োজনীয় তালিকায় আছে — Malaysia-র eVISA portal দিয়ে। eVAL প্রসেস হওয়ার সময় Malaysia-এ ঢোকা যাবে না। পৌঁছানোর পর: 7 দিনের মধ্যে post-arrival medical screening, তারপর institution আপনার passport-এ Student Pass endorse করাবে (সাধারণত একবারে 1 বছর পর্যন্ত)।',
      ),
      b(
        'What you do now: (1) get the Offer Letter first — no offer, no EMGS file; (2) keep your passport valid for at least 18 months; (3) do not buy a flight or pay an agent for a "visa guarantee" before the eVAL is in your hand.',
        'আপনি এখন কী করবেন: (১) আগে Offer Letter নিন — offer ছাড়া EMGS file হয় না; (২) passport-এর validity অন্তত 18 মাস রাখুন; (৩) eVAL হাতে না পাওয়া পর্যন্ত flight কিনবেন না, "visa guarantee" বলে agent-কে টাকা দেবেন না।',
      ),
      EMGS_NOTE,
    ],
    [MY_IMI_STUDENT_PASS, MY_EMGS_FAQ, MY_IMI_SEV_LIST],
    { allDegrees: true },
  );

const visaProcess = (id: string) =>
  qa(
    id,
    b('How does the application work, how long does it take, and what does EMGS charge?', 'Application কীভাবে হয়, কত সময় লাগে, আর EMGS কত charge নেয়?'),
    [
      b(
        'Stages (EMGS): Offer Letter → online EMGS application → academic screening/document verification → eVAL from Immigration → SEV via eVISA (Bangladesh) → travel → medical screening within 7 days of arrival → Student Pass endorsement. EMGS’s client charter is 14 working days for a complete application; incomplete files take longer, and EMGS gives no guarantee. The eVAL is valid 6 months from issue. The SEV itself is valid 3 months from issue and dies on entry (High Commission of Malaysia, Dhaka).',
        'ধাপ (EMGS): Offer Letter → অনলাইনে EMGS application → academic screening/document verification → Immigration থেকে eVAL → eVISA দিয়ে SEV (Bangladesh) → যাত্রা → পৌঁছানোর 7 দিনের মধ্যে medical screening → Student Pass endorsement। সম্পূর্ণ application-এর জন্য EMGS-এর client charter 14 working days; অসম্পূর্ণ file-এ বেশি লাগে, আর EMGS কোনো guarantee দেয় না। eVAL ইস্যুর তারিখ থেকে 6 মাস valid। SEV নিজে ইস্যুর তারিখ থেকে 3 মাস valid, আর Malaysia-এ ঢুকলেই শেষ (High Commission of Malaysia, Dhaka)।',
      ),
      b(
        'Known EMGS/Immigration charges for a new student at a public or private institution in Peninsular Malaysia, course over 6 and up to 12 months (EMGS Schedule of Fees v1.8, re-read 14 Dec 2026): EMGS processing RM 1,600 + 8% service tax = RM 1,728; eVAL processing RM 150 + 8% = RM 162; medical screening RM 340 (private institutions: mandatory via EMGS; public universities: optional through EMGS if you use the university clinic — that clinic fee is not in this schedule); insurance RM 498–644/year (2026 plans); i-Kad RM 50 (courier to institution +RM 10); Student Pass sticker RM 60; Multiple Entry Visa for Bangladesh RM 20. Known total with EMGS medical: about RM 2,858–3,004. Separately: the refundable personal bond for Bangladesh is RM 750 (see funds), and the SEV in Dhaka costs visa fee RM 20 (about BDT 600) + eVISA processing RM 105 (about BDT 2,500) + an authorised-agency fee set at the agency’s discretion + card/eWallet convenience fee — the agency fee is not published, so the SEV total is not fully known.',
        'Peninsular Malaysia-র public বা private institution-এ নতুন student-এর জানা EMGS/Immigration charge, course 6 মাসের বেশি ও 12 মাস পর্যন্ত (EMGS Schedule of Fees v1.8, 14 Dec 2026-এ আবার পড়া): EMGS processing RM 1,600 + 8% service tax = RM 1,728; eVAL processing RM 150 + 8% = RM 162; medical screening RM 340 (private institution: EMGS দিয়ে বাধ্যতামূলক; public university: university clinic ব্যবহার করলে EMGS দিয়ে optional — ওই clinic-এর fee এই schedule-এ নেই); insurance বছরে RM 498–644 (2026 plan); i-Kad RM 50 (institution-এ courier +RM 10); Student Pass sticker RM 60; Bangladesh-এর Multiple Entry Visa RM 20। EMGS medical-সহ জানা মোট: প্রায় RM 2,858–3,004। আলাদা: Bangladesh-এর refundable personal bond RM 750 (funds অংশ দেখুন), আর ঢাকায় SEV-তে visa fee RM 20 (প্রায় BDT 600) + eVISA processing RM 105 (প্রায় BDT 2,500) + authorised agency-র নিজের ঠিক করা fee + card/eWallet convenience fee — agency fee প্রকাশিত নয়, তাই SEV-র পুরো মোট জানা নেই।',
      ),
      b(
        'What you do now: ask your institution in writing for an itemised EMGS invoice before paying anyone: "Please confirm each EMGS/Immigration charge for my course length, the insurance plan and premium, whether medical is via EMGS or the university clinic, and the personal-bond amount and refund condition." Pay only against that invoice; an agent quoting one round figure without items is a warning sign.',
        'আপনি এখন কী করবেন: কাউকে টাকা দেওয়ার আগে institution-এর কাছে লিখিতভাবে item অনুযায়ী EMGS invoice চান: "Please confirm each EMGS/Immigration charge for my course length, the insurance plan and premium, whether medical is via EMGS or the university clinic, and the personal-bond amount and refund condition." শুধু ওই invoice অনুযায়ী পরিশোধ করুন; item ছাড়া একটা গোল অঙ্ক বলা agent সতর্ক সংকেত।',
      ),
    ],
    [MY_EMGS_FAQ, MY_EMGS_FEES, MY_KLN_DHAKA_VISA],
    { allDegrees: true },
  );

const funds = (id: string) =>
  qa(
    id,
    b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'),
    [
      b(
        'For the student alone, no official minimum bank-balance figure was found: neither EMGS’s required-documents list nor the Immigration Department’s Student Pass document list asks a new student for a bank statement. What does exist is a refundable personal bond your institution signs with Immigration — for Bangladesh the EMGS bond table says RM 750, returned on completion/withdrawal if no immigration law was broken. That is a bond, not proof of living funds: you still need real money for tuition and living costs, and your institution may ask for its own payment schedule.',
        'শুধু student-এর জন্য কোনো official ন্যূনতম bank-balance অঙ্ক পাওয়া যায়নি: EMGS-এর required-documents তালিকা বা Immigration Department-এর Student Pass document তালিকা — কোনোটাই নতুন student-এর কাছে bank statement চায় না। যা আছে তা হলো refundable personal bond, যা আপনার institution Immigration-এর সঙ্গে সই করে — Bangladesh-এর জন্য EMGS bond table বলে RM 750, পড়া শেষ/সরে গেলে ফেরত, যদি immigration আইন না ভাঙা হয়। এটা bond, থাকা-খাওয়ার টাকার প্রমাণ নয়: tuition আর থাকা-খাওয়ার আসল টাকা আপনার লাগবেই, আর institution নিজের payment schedule চাইতে পারে।',
      ),
      b(
        'Different rule for dependants (Master’s/PhD only — see family): Immigration asks for proof of financial capability — the latest 3-month bank statements or scholarship/embassy sponsorship letters — but publishes no minimum amount. What you do now: before accepting an offer, ask the institution in writing: "For my Student Pass, do you require any bank statement or minimum balance beyond the RM 750 personal bond? If I bring dependants later, what balance and whose statement do you and Immigration accept?" Keep the written answer; do not park borrowed money on an agent’s word.',
        'Dependant-এর নিয়ম আলাদা (শুধু Master’s/PhD — পরিবার অংশ দেখুন): Immigration আর্থিক সামর্থ্যের প্রমাণ চায় — সর্বশেষ 3 মাসের bank statement বা scholarship/embassy sponsorship letter — কিন্তু কোনো ন্যূনতম অঙ্ক প্রকাশ করে না। আপনি এখন কী করবেন: offer গ্রহণের আগে institution-কে লিখে জিজ্ঞাসা করুন: "For my Student Pass, do you require any bank statement or minimum balance beyond the RM 750 personal bond? If I bring dependants later, what balance and whose statement do you and Immigration accept?" লিখিত উত্তর রেখে দিন; agent-এর কথায় ধার করা টাকা account-এ সাজাবেন না।',
      ),
    ],
    [MY_EMGS_REQUIRED_DOCS, MY_EMGS_PERSONAL_BOND, MY_IMI_STUDENT_PASS],
    { allDegrees: true, status: 'partly-verified' },
  );

const insurance = (id: string) =>
  qa(
    id,
    b('Is health insurance compulsory?', 'Health insurance কি বাধ্যতামূলক?'),
    [
      b(
        'Yes, for your whole study period, bought locally in Malaysia. Through your institution/EMGS you choose one of three EMGS-partnered insurers (Etiqa Family Takaful, Great Eastern Takaful, The Pacific Insurance) meeting MOHE minimum coverage. EMGS’s 2026 page and fee schedule list annual premiums RM 498–644 depending on plan (cover limit RM 30,000 or RM 50,000 per disability). Immigration requires a recognised policy of at least 12 months. Coverage through EMGS starts on your entry date; renew it to match each Student Pass year.',
        'হ্যাঁ, পুরো পড়ার সময়ের জন্য, Malaysia-তেই কেনা। Institution/EMGS-এর মাধ্যমে তিনটি EMGS-partnered insurer-এর (Etiqa Family Takaful, Great Eastern Takaful, The Pacific Insurance) একটি বাছবেন, যেগুলো MOHE-র ন্যূনতম coverage মেটায়। EMGS-এর 2026 page ও fee schedule অনুযায়ী বার্ষিক premium plan অনুযায়ী RM 498–644 (প্রতি disability-তে cover limit RM 30,000 বা RM 50,000)। Immigration অন্তত 12 মাসের স্বীকৃত policy চায়। EMGS দিয়ে নিলে coverage আপনার প্রবেশের তারিখ থেকে শুরু; প্রতি Student Pass বছরের সঙ্গে মিলিয়ে renew করুন।',
      ),
    ],
    [MY_EMGS_INSURANCE, MY_EMGS_FEES, MY_IMI_STUDENT_PASS],
    { allDegrees: true },
  );

const work = (id: string) =>
  qa(
    id,
    b('Can you work while studying in Malaysia, and how many hours?', 'Malaysia-এ পড়ার পাশাপাশি কাজ করা যায় কি, আর কত ঘণ্টা?'),
    [
      b(
        'Only with prior Immigration approval, and the two official pages do not fully agree — follow the safer one. EMGS’s FAQ says: public/private higher-education Student Pass holders may work part-time up to 20 hours/week ONLY during semester breaks or holidays longer than 7 days, at restaurants, petrol kiosks, mini markets and hotels (its other answer adds the institution campus); no cashier work, and in hotels no singer/masseur/musician/GRO work. The Immigration Department’s own Student Pass page says part-time work up to 20 hours/week "during their study period" at approved locations (restaurants, petrol stations, mini markets, hotels, university/college areas), prohibits front-desk duties and working as a student recruitment agent, and requires a job offer letter, an institution support letter stating semester schedule and holiday dates, and passport copies — approval is at Immigration’s discretion. Language-centre/training/accredited-centre students cannot work under either page. Breaking the rules can get your Student Pass revoked.',
        'শুধু Immigration-এর আগের অনুমোদন নিয়ে, আর দুটি official page পুরোপুরি একমত নয় — নিরাপদটাই মানুন। EMGS-এর FAQ বলে: public/private higher-education Student Pass holder-রা সপ্তাহে 20 ঘণ্টা পর্যন্ত part-time কাজ করতে পারেন শুধু semester break বা 7 দিনের বেশি ছুটিতে, restaurant, petrol kiosk, mini market ও hotel-এ (এর অন্য উত্তরে institution campus-ও আছে); cashier কাজ নয়, hotel-এ singer/masseur/musician/GRO কাজ নয়। Immigration Department-এর নিজের Student Pass page বলে পড়ার সময়কালে অনুমোদিত জায়গায় (restaurant, petrol station, mini market, hotel, university/college এলাকা) সপ্তাহে 20 ঘণ্টা পর্যন্ত part-time কাজ, front-desk দায়িত্ব ও student recruitment agent হিসেবে কাজ নিষেধ, আর লাগবে job offer letter, semester schedule ও ছুটির তারিখসহ institution-এর support letter, এবং passport copy — অনুমোদন Immigration-এর বিবেচনায়। Language-centre/training/accredited-centre student-রা কোনো page অনুযায়ীই কাজ করতে পারেন না। নিয়ম ভাঙলে Student Pass বাতিল হতে পারে।',
      ),
      b(
        'Safe path / what you do now: budget as if term-time work pays RM 0. If you want a job, first get written Immigration approval through your institution naming the employer, place and exact dates; work only inside those dates (semester break/holiday over 7 days) unless the approval letter itself clearly allows term-time dates. Never start on an employer’s or agent’s verbal promise.',
        'নিরাপদ পথ / আপনি এখন কী করবেন: বাজেট ধরুন term চলাকালীন কাজ থেকে RM 0। কাজ চাইলে আগে institution-এর মাধ্যমে লিখিত Immigration অনুমোদন নিন, যাতে employer, জায়গা ও ঠিক তারিখ লেখা থাকে; শুধু ওই তারিখের মধ্যে (semester break/7 দিনের বেশি ছুটি) কাজ করুন, যদি না অনুমোদনপত্রেই স্পষ্টভাবে term-এর তারিখ অনুমোদিত থাকে। Employer বা agent-এর মুখের কথায় কখনো শুরু করবেন না।',
      ),
    ],
    [MY_EMGS_FAQ, MY_EMGS_PART_TIME_WORK, MY_IMI_STUDENT_PASS],
    { allDegrees: true, status: 'partly-verified', discrepancy: b('EMGS FAQ: 20 hours/week only during semester breaks/holidays over 7 days. Immigration Department page: 20 hours/week during the study period at approved locations, with prior approval. Safe path: work only on approved break dates unless your written approval says otherwise.', 'EMGS FAQ: সপ্তাহে 20 ঘণ্টা শুধু semester break/7 দিনের বেশি ছুটিতে। Immigration Department page: পড়ার সময়কালে অনুমোদিত জায়গায় সপ্তাহে 20 ঘণ্টা, আগের অনুমোদনসহ। নিরাপদ পথ: লিখিত অনুমোদনে অন্য কথা না থাকলে শুধু অনুমোদিত ছুটির তারিখে কাজ করুন।') },
  );

const family = (id: string) =>
  qa(
    id,
    b('Can you bring your family (dependants)?', 'পরিবার (dependant) আনা যায় কি?'),
    [
      b(
        'Bachelor’s: no for Bangladesh. EMGS’s FAQ allows undergraduate dependants only for citizens of 17 listed countries (Saudi Arabia, Bahrain, UAE, Turkey, Qatar, Azerbaijan, Palestinian Territories, Kuwait, Yemen, Iran, Syria, Oman, Jordan, Lebanon, Iraq, Libya, Maldives) — Bangladesh is not listed. The Immigration Department page is stricter still: only Master’s or PhD Student Pass holders may bring dependants. Both pages agree on the outcome for a Bangladeshi Bachelor’s student: no dependants. Master’s/PhD: yes — spouse, children under 18 (disabled children: no age limit, medically certified), biological parents and parents-in-law. Dependants may not work or run a business. Known charges per dependant (EMGS schedule): processing RM 250, Dependant Pass sticker RM 90, visa by country (Bangladesh RM 20), plus their own insurance (price not in the schedule) and the 3-month bank-statement proof with no published minimum (see funds).',
        'Bachelor’s: Bangladesh-এর জন্য না। EMGS-এর FAQ undergraduate dependant অনুমোদন করে শুধু তালিকাভুক্ত 17 দেশের নাগরিকদের জন্য (Saudi Arabia, Bahrain, UAE, Turkey, Qatar, Azerbaijan, Palestinian Territories, Kuwait, Yemen, Iran, Syria, Oman, Jordan, Lebanon, Iraq, Libya, Maldives) — Bangladesh তালিকায় নেই। Immigration Department page আরও কড়া: শুধু Master’s বা PhD Student Pass holder-রা dependant আনতে পারেন। Bangladeshi Bachelor’s student-এর ক্ষেত্রে দুই page-ই একমত: dependant নয়। Master’s/PhD: হ্যাঁ — spouse, 18 বছরের কম সন্তান (প্রতিবন্ধী সন্তান: বয়সসীমা নেই, medical certificate লাগবে), নিজের বাবা-মা ও শ্বশুর-শাশুড়ি। Dependant কাজ বা ব্যবসা করতে পারবেন না। প্রতি dependant-এর জানা charge (EMGS schedule): processing RM 250, Dependant Pass sticker RM 90, দেশ অনুযায়ী visa (Bangladesh RM 20), সঙ্গে তাদের নিজের insurance (দাম schedule-এ নেই) আর প্রকাশিত ন্যূনতম ছাড়া 3 মাসের bank-statement প্রমাণ (funds অংশ দেখুন)।',
      ),
    ],
    [MY_EMGS_FAQ, MY_IMI_STUDENT_PASS, MY_EMGS_FEES],
    { allDegrees: true, status: 'partly-verified', discrepancy: b('EMGS FAQ: Bachelor’s dependants for 17 listed nationalities. Immigration Department: Master’s/PhD only. For Bangladesh both mean no Bachelor’s dependants.', 'EMGS FAQ: Bachelor’s dependant তালিকাভুক্ত 17 জাতীয়তার জন্য। Immigration Department: শুধু Master’s/PhD। Bangladesh-এর ক্ষেত্রে দুটোরই মানে Bachelor’s-এ dependant নয়।') },
  );

const after = (id: string) =>
  qa(
    id,
    b('Can you stay in Malaysia to work after graduating?', 'পড়া শেষে Malaysia-এ কাজের জন্য থাকা যায়?'),
    [
      b(
        'Not through the Graduate Pass — Bangladesh is not eligible. The Graduate Pass is live: a Social Visit Pass for Bachelor’s-or-higher graduates to stay and work in permitted sectors for 12 months without an employer sponsor, dependants allowed, if you hold a valid Student Pass when applying, have a completion letter, passport valid 18+ months, active insurance, a Malaysian-citizen bond sponsor earning at least RM 1,500/month, and no legal convictions in Malaysia. But EMGS’s FAQ lists the eligible nationalities (Australia, Bahrain, Brunei, Cambodia, Canada, China, Denmark, Finland, France, Germany, India, Indonesia, Japan, Kuwait, Laos, Myanmar, Netherlands, New Zealand, Norway, Oman, Philippines, Qatar, Saudi Arabia, Singapore, South Korea, Sweden, Switzerland, Thailand, UAE, United Kingdom, USA, Vietnam) — Bangladesh is not there. Plan your degree without a Malaysian post-study year; any work after graduation would need a separate employer-sponsored route, which this guide has not verified for Bangladeshi graduates.',
        'Graduate Pass দিয়ে নয় — Bangladesh যোগ্য নয়। Graduate Pass চালু আছে: Bachelor’s বা তার বেশি গ্র্যাজুয়েটদের জন্য Social Visit Pass, employer sponsor ছাড়া অনুমোদিত sector-এ 12 মাস থাকা ও কাজ, dependant আনা যায়, যদি আবেদনের সময় valid Student Pass থাকে, completion letter থাকে, passport 18+ মাস valid থাকে, active insurance থাকে, মাসে অন্তত RM 1,500 আয়ের Malaysian নাগরিক bond sponsor থাকে, আর Malaysia-তে কোনো legal conviction না থাকে। কিন্তু EMGS-এর FAQ যোগ্য জাতীয়তার তালিকা দেয় (Australia, Bahrain, Brunei, Cambodia, Canada, China, Denmark, Finland, France, Germany, India, Indonesia, Japan, Kuwait, Laos, Myanmar, Netherlands, New Zealand, Norway, Oman, Philippines, Qatar, Saudi Arabia, Singapore, South Korea, Sweden, Switzerland, Thailand, UAE, United Kingdom, USA, Vietnam) — Bangladesh সেখানে নেই। Malaysian post-study বছর ছাড়াই degree-র পরিকল্পনা করুন; পড়া শেষে কাজ হলে আলাদা employer-sponsored পথ লাগবে, যা Bangladeshi গ্র্যাজুয়েটদের জন্য এই guide যাচাই করেনি।',
      ),
    ],
    [MY_EMGS_GRADUATE_PASS, MY_EMGS_FAQ],
    { status: 'verified' },
  );

const scholarships = (id: string) =>
  qa(
    id,
    b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'),
    [
      b(
        'For Master’s/PhD, possibly — read the Malaysia International Scholarship (MIS) text carefully. MOHE’s MIS 2026 guidelines invite graduates from ASEAN countries, Commonwealth countries in the listed CPA regions (Africa, Asia, Australia, British Islands & Mediterranean, Canada, Caribbean/Americas/Atlantic, India, Pacific), plus a named list of other countries. CPA’s own site says its Asia Region is exactly Bangladesh, Pakistan, Sri Lanka and Maldives — so on the written text Bangladesh falls inside "Commonwealth countries (CPA Asia region)", even though the word Bangladesh is not spelled out. That corrects older summaries that said Bangladesh was simply absent. MIS pays full tuition to the university plus RM 1,500/month living allowance (paid every 4 months on a progress report), full-time Master’s/PhD only at 20 listed public + 4 private universities (UM, UPM, UKM, UTM are listed; Monash Malaysia is not), age at most 40 (Master’s) / 45 (PhD), CGPA 3.00+, IELTS 6.0+ or TOEFL PBT 550+ or English-medium degree letter. But the 2026/2027 cycle is already closed (checking period 8 Oct–31 Dec 2026) and the next cycle’s dates are not published.',
        'Master’s/PhD-তে সম্ভবত — Malaysia International Scholarship (MIS)-এর লেখাটা মন দিয়ে পড়ুন। MOHE-র MIS 2026 guidelines আমন্ত্রণ জানায় ASEAN দেশ, তালিকাভুক্ত CPA region-এর Commonwealth দেশ (Africa, Asia, Australia, British Islands & Mediterranean, Canada, Caribbean/Americas/Atlantic, India, Pacific), আর নাম দেওয়া অন্য দেশের গ্র্যাজুয়েটদের। CPA-র নিজের site বলে তার Asia Region ঠিক Bangladesh, Pakistan, Sri Lanka ও Maldives — তাই লিখিত পাঠ অনুযায়ী Bangladesh "Commonwealth countries (CPA Asia region)"-এর ভেতরে পড়ে, যদিও Bangladesh শব্দটা আলাদা করে লেখা নেই। এটা আগের সেই সারাংশ ঠিক করে যেখানে বলা হয়েছিল Bangladesh একেবারেই নেই। MIS university-কে পুরো tuition দেয়, সঙ্গে মাসে RM 1,500 living allowance (progress report-এ প্রতি 4 মাসে পরিশোধ), শুধু full-time Master’s/PhD, তালিকাভুক্ত 20টি public + 4টি private university-তে (UM, UPM, UKM, UTM আছে; Monash Malaysia নেই), বয়স সর্বোচ্চ 40 (Master’s) / 45 (PhD), CGPA 3.00+, IELTS 6.0+ বা TOEFL PBT 550+ বা English-medium degree-র চিঠি। কিন্তু 2026/2027 cycle ইতিমধ্যে বন্ধ (checking period 8 Oct–31 Dec 2026) আর পরের cycle-এর তারিখ প্রকাশিত হয়নি।',
      ),
      b(
        'What you do now: because Bangladesh is included by region, not by name, get it in writing before you rely on MIS. Email MOHE Scholarship Division (international@mohe.gov.my) exactly: "I am a citizen of Bangladesh. The MIS 2026 guidelines list Commonwealth countries in CPA regions including Asia, and CPA Asia Region includes Bangladesh. Please confirm in writing whether Bangladeshi citizens are eligible for the next MIS cycle, and when applications open." Until that reply, treat MIS as possible, not promised, and keep a self-funded plan. EMGS also says to check your own institution’s scholarships directly.',
        'আপনি এখন কী করবেন: Bangladesh নামে নয়, region দিয়ে অন্তর্ভুক্ত বলে MIS-এর ওপর নির্ভর করার আগে লিখিতভাবে নিন। MOHE Scholarship Division-কে (international@mohe.gov.my) হুবহু email করুন: "I am a citizen of Bangladesh. The MIS 2026 guidelines list Commonwealth countries in CPA regions including Asia, and CPA Asia Region includes Bangladesh. Please confirm in writing whether Bangladeshi citizens are eligible for the next MIS cycle, and when applications open." ওই উত্তর না পাওয়া পর্যন্ত MIS-কে সম্ভাব্য ধরুন, প্রতিশ্রুত নয়, আর self-funded পরিকল্পনা রাখুন। EMGS আরও বলে নিজের institution-এর scholarship সরাসরি চেক করতে।',
      ),
    ],
    [MY_MOHE_MIS_GUIDELINES, MY_CPA_ASIA, MY_EMGS_FAQ],
    { status: 'partly-verified', kind: 'guidance' },
  );

// ------------------------------------------------------------------ documents

const AUTHORITY = b('EMGS (educationmalaysia.gov.my / visa.educationmalaysia.gov.my), through your chosen institution.', 'EMGS (educationmalaysia.gov.my / visa.educationmalaysia.gov.my), আপনার বাছা institution-এর মাধ্যমে।');

export const MY_DOCUMENTS: GuideDocument[] = [
  {
    id: 'passport',
    name: b('Passport copy (18+ months validity)', 'Passport copy (18+ মাস validity)'),
    why: b('EMGS’s own "Required Documents" page requires a copy of the passport’s data page and all pages with visa information, with passport validity of at least 18 months (12 months longer than the study duration is recommended for a one-off application).', 'EMGS-এর নিজের "Required Documents" page passport-এর data page আর visa তথ্য থাকা সব page-এর একটি copy চায়, passport-এর validity অন্তত 18 মাস থাকতে হবে (একটি one-off application-এর জন্য study duration-এর চেয়ে 12 মাস বেশি সুপারিশ করা হয়)।'),
    who: AUTHORITY,
    when: b('With the online application to EMGS, before travel.', 'EMGS-কে online application-এর সঙ্গে, যাওয়ার আগে।'),
    where: b('Uploaded on the EMGS portal, or submitted by your institution.', 'EMGS portal-এ আপলোড করতে হয়, বা আপনার institution জমা দেয়।'),
    prepare: b('Renew a soon-to-expire passport before applying, since a short-validity passport can delay or block the eVAL.', 'আবেদনের আগে শীঘ্রই মেয়াদ শেষ হওয়া passport renew করুন, কারণ কম-validity passport eVAL দেরি করতে বা আটকাতে পারে।'),
    groups: ['general', 'visa'],
    sources: [MY_EMGS_REQUIRED_DOCS],
  },
  {
    id: 'offer-letter',
    name: b('Offer Letter', 'Offer Letter (ভর্তির offer letter)'),
    why: b('EMGS’s own page requires the institution’s Offer Letter before an online Student Pass application can be submitted and filled out.', 'EMGS-এর নিজের page একটি online Student Pass application জমা আর পূরণ করার আগে institution-এর Offer Letter চায়।'),
    who: b('The Malaysian institution you applied to.', 'যে Malaysian institution-এ আবেদন করছেন।'),
    when: b('Issued after admission, before the EMGS application.', 'ভর্তির পর ইস্যু হয়, EMGS application-এর আগে।'),
    where: b('Uploaded with your EMGS application.', 'আপনার EMGS application-এর সঙ্গে আপলোড করতে হয়।'),
    prepare: b('Each institution runs its own admission timeline — confirm it directly with your chosen institution.', 'প্রতিটি institution নিজস্ব ভর্তির timeline চালায় — আপনার বাছা institution-এর সাথে সরাসরি নিশ্চিত করুন।'),
    groups: ['general', 'program', 'visa'],
    sources: [MY_EMGS_REQUIRED_DOCS],
  },
  {
    id: 'health-declaration',
    name: b('Health Declaration Form', 'Health Declaration Form (স্বাস্থ্য ঘোষণা ফর্ম)'),
    why: b('EMGS’s own page requires a filled-in Health Declaration Form, uploaded as a scanned copy for an online application.', 'EMGS-এর নিজের page একটি পূরণ করা Health Declaration Form চায়, online application-এর জন্য scanned copy হিসেবে আপলোড করতে হয়।'),
    who: AUTHORITY,
    when: b('With the EMGS application, before travel.', 'EMGS application-এর সঙ্গে, যাওয়ার আগে।'),
    where: b('Uploaded on the EMGS portal.', 'EMGS portal-এ আপলোড করতে হয়।'),
    prepare: b('Download the form directly from EMGS’s own site rather than a third-party copy.', 'তৃতীয় পক্ষের copy না নিয়ে সরাসরি EMGS-এর নিজের site থেকে form download করুন।'),
    groups: ['general', 'visa'],
    sources: [MY_EMGS_REQUIRED_DOCS],
  },
  {
    id: 'transcripts',
    name: b('Academic certificates and transcripts', 'Academic certificate আর transcript'),
    why: b('EMGS’s own page requires copies of all academic records, certificates or transcripts of previous studies, plus original documents on arrival at UM, per UM’s own arrival checklist.', 'EMGS-এর নিজের page আগের পড়াশোনার সব academic record, certificate, বা transcript-এর copy চায়, আর UM-এর নিজের arrival checklist অনুযায়ী পৌঁছানোর পর original document।'),
    who: AUTHORITY,
    when: b('With the application, and originals on arrival.', 'Application-এর সঙ্গে, আর পৌঁছানোর পর original।'),
    where: b('Uploaded to EMGS; originals carried to Malaysia.', 'EMGS-এ আপলোড করতে হয়; original Malaysia-এ সঙ্গে আনতে হয়।'),
    prepare: b('Keep both digital scans and the physical originals, since institutions may ask for either.', 'Digital scan আর physical original দুটোই রাখুন, কারণ institution যেকোনোটা চাইতে পারে।'),
    groups: ['general', 'program', 'visa'],
    sources: [MY_EMGS_REQUIRED_DOCS, MY_UM_HOW_TO_APPLY],
  },
  {
    id: 'english-certificate',
    name: b('English-proficiency certificate (if required by your programme)', 'English-proficiency certificate (programme প্রয়োজন করলে)'),
    why: b('EMGS’s own page says applicants must demonstrate an acceptable level of English with the eVAL application; it accepts MUET, IELTS, TOEFL iBT, TOEFL Essentials, PTE Academic, several Cambridge English exams, Linguaskill and OET. EMGS warns that not attaching it can delay processing and may limit the Student Pass to less than the full course duration.', 'EMGS-এর নিজের page বলে আবেদনকারীদের eVAL application-এর সঙ্গে গ্রহণযোগ্য মাত্রার English দেখাতে হয়; এটা MUET, IELTS, TOEFL iBT, TOEFL Essentials, PTE Academic, কয়েকটি Cambridge English exam, Linguaskill, আর OET গ্রহণ করে। EMGS সতর্ক করে যে এটা সংযুক্ত না করলে processing দেরি হতে পারে আর Student Pass পূর্ণ course duration-এর চেয়ে কম সময়ের জন্য সীমিত হতে পারে।'),
    who: AUTHORITY,
    when: b('With the eVAL application.', 'eVAL application-এর সঙ্গে।'),
    where: b('Uploaded on the EMGS portal.', 'EMGS portal-এ আপলোড করতে হয়।'),
    prepare: b('Confirm your specific programme’s minimum score directly with the institution — EMGS lists accepted test types, not a single nationwide minimum score.', 'আপনার নির্দিষ্ট programme-এর ন্যূনতম score সরাসরি institution-এর সাথে নিশ্চিত করুন — EMGS গ্রহণযোগ্য test type তালিকাভুক্ত করে, কোনো একক জাতীয় ন্যূনতম score না।'),
    groups: ['general', 'program'],
    sources: [MY_EMGS_REQUIRED_DOCS],
  },
  {
    id: 'personal-bond',
    name: b('Personal Bond (institution-managed)', 'Personal Bond (institution-পরিচালিত)'),
    why: b('EMGS’s own page says the Immigration Department requires every institution to sign a refundable personal bond for each candidate, binding the institution for a specified sum (returned on completion or withdrawal, provided no immigration-law violation occurred).', 'EMGS-এর নিজের page বলে Immigration Department প্রতিটি institution-কে প্রতিটি candidate-এর জন্য একটি refundable personal bond সাইন করতে বাধ্য করে, একটি নির্দিষ্ট পরিমাণে institution-কে বাঁধে (সম্পন্ন করার বা সরে যাওয়ার সময় ফেরত দেওয়া হয়, যদি কোনো immigration-law ভাঙা না হয়)।'),
    who: AUTHORITY,
    when: b('The institution lodges it on your behalf; the form can be submitted after arrival for Student Pass endorsement.', 'Institution আপনার পক্ষে এটা জমা দেয়; endorsement-এর জন্য পৌঁছানোর পর form জমা দেওয়া যায়।'),
    where: b('Managed by your institution with the Immigration Department.', 'আপনার institution Immigration Department-এর সাথে এটা পরিচালনা করে।'),
    prepare: b('For Bangladesh, EMGS’s personal-bond table says RM 750, refundable on completion/withdrawal if no immigration law was broken. Confirm in writing who holds it and when it is returned.', 'Bangladesh-এর জন্য EMGS-এর personal-bond table বলে RM 750, পড়া শেষ/সরে গেলে ফেরত, যদি immigration আইন না ভাঙা হয়। কে রাখবে আর কবে ফেরত, লিখিতভাবে নিশ্চিত করুন।'),
    groups: ['visa', 'bangladesh'],
    sources: [MY_EMGS_REQUIRED_DOCS, MY_EMGS_PERSONAL_BOND],
  },
  {
    id: 'insurance',
    name: b('Health insurance (locally purchased, 12+ months)', 'Health insurance (স্থানীয়ভাবে কেনা, 12+ মাস)'),
    why: b('EMGS’s own page makes a locally purchased medical insurance scheme compulsory for the whole period of study, through one of three EMGS-partnered insurers or an institution-arranged equivalent meeting MOHE’s minimum coverage.', 'EMGS-এর নিজের page পুরো পড়াশোনার সময়ের জন্য একটি স্থানীয়ভাবে কেনা medical insurance scheme বাধ্যতামূলক করে, তিনটি EMGS-partnered insurer-এর একটি বা MOHE-র ন্যূনতম coverage পূরণ করা institution-arranged সমতুল্যের মাধ্যমে।'),
    who: b('An EMGS-partnered insurer (or institution-arranged equivalent) licensed in Malaysia.', 'Malaysia-তে লাইসেন্সপ্রাপ্ত একটি EMGS-partnered insurer (বা institution-arranged সমতুল্য)।'),
    when: b('From entry into Malaysia; renewed each year to match the Student Pass.', 'Malaysia-এ প্রবেশের পর থেকে; Student Pass-এর সাথে মিল রাখতে প্রতি বছর renew করতে হয়।'),
    where: b('Arranged through your institution.', 'আপনার institution-এর মাধ্যমে ব্যবস্থা হয়।'),
    prepare: b('Inform your institution of your entry date so coverage starts correctly.', 'Coverage ঠিকভাবে শুরু হওয়ার জন্য আপনার institution-কে প্রবেশের তারিখ জানান।'),
    groups: ['visa', 'bangladesh', 'arrival'],
    sources: [MY_EMGS_INSURANCE],
  },
  {
    id: 'sev',
    name: b('Single Entry Visa (SEV) — Bangladesh is on this list', 'Single Entry Visa (SEV) — Bangladesh এই তালিকায় আছে'),
    why: b('EMGS’s own page lists Bangladesh among the countries that require a Single Entry Visa (SEV) before entering Malaysia, obtained through Malaysia’s eVISA portal only after the eVAL is issued.', 'EMGS-এর নিজের page Malaysia-এ প্রবেশের আগে Single Entry Visa (SEV) প্রয়োজন এমন দেশের তালিকায় Bangladesh-কে অন্তর্ভুক্ত করে, যা eVAL ইস্যু হওয়ার পরই Malaysia-র eVISA portal-এর মাধ্যমে পাওয়া যায়।'),
    who: b('Malaysia’s eVISA system (malaysiavisa.imi.gov.my), after eVAL approval.', 'Malaysia-র eVISA system (malaysiavisa.imi.gov.my), eVAL approval-এর পর।'),
    when: b('After the eVAL is issued, before travel.', 'eVAL ইস্যু হওয়ার পর, যাওয়ার আগে।'),
    where: b('Applied for online worldwide (except from Malaysia, Israel and North Korea, per the Immigration Department’s own page).', 'অনলাইনে বিশ্বব্যাপী আবেদন করা যায় (Malaysia, Israel, আর North Korea থেকে ছাড়া, Immigration Department-এর নিজের page অনুযায়ী)।'),
    prepare: b('Apply only after your eVAL is issued. Dhaka charges (High Commission): visa fee RM 20 (about BDT 600) + eVISA processing RM 105 (about BDT 2,500) + authorised-agency fee at the agency’s discretion + convenience fee; SEV valid 3 months, single entry. Ask the agency for its fee in writing before paying; queries: dhaka@imi.gov.my.', 'eVAL ইস্যু হওয়ার পরই আবেদন করুন। ঢাকার charge (High Commission): visa fee RM 20 (প্রায় BDT 600) + eVISA processing RM 105 (প্রায় BDT 2,500) + agency-র নিজের ঠিক করা fee + convenience fee; SEV 3 মাস valid, single entry। টাকা দেওয়ার আগে agency-র fee লিখিতভাবে চান; প্রশ্ন: dhaka@imi.gov.my।'),
    groups: ['visa', 'bangladesh'],
    sources: [MY_IMI_SEV_LIST, MY_IMI_STUDENT_PASS, MY_KLN_DHAKA_VISA],
  },
];

// ------------------------------------------------------------------ costs (source's own currency, never converted)

const LIVING_ESTIMATE: GuideCost = {
  id: 'cost-of-living-estimate',
  label: b('Typical monthly cost of living (EMGS estimate, not a bill)', 'সাধারণ মাসিক থাকা-খাওয়ার খরচ (EMGS estimate, bill নয়)'),
  value: b('Two official RM estimates, and they differ — budget with the higher one for Kuala Lumpur/Sunway. EMGS MyCAS (undated page) says an international student can live comfortably for about RM 1,100/month including food, accommodation and daily expenses (about RM 13,200/year). Monash University Malaysia tells students to plan roughly RM 2,000–3,800/month for accommodation, food, transport and utilities (RM 24,000–45,600/year). EMGS also cites LivingCost.org at about USD 582/month (on-campus USD 50–150, off-campus USD 100–300) — kept in USD only as a cross-check, not converted, because exchange rates move and the RM estimates above already let you add up a first-year total in one currency. Your city, rent and lifestyle decide the real cost; this is an estimate, not a bill.', 'দুটি official RM estimate, আর দুটো আলাদা — Kuala Lumpur/Sunway-র জন্য বেশি অঙ্কটা ধরে বাজেট করুন। EMGS MyCAS (তারিখহীন page) বলে একজন international student খাবার, থাকা ও দৈনন্দিন খরচসহ মাসে প্রায় RM 1,100-এ স্বাচ্ছন্দ্যে থাকতে পারে (বছরে প্রায় RM 13,200)। Monash University Malaysia ছাত্রদের থাকা, খাবার, যাতায়াত ও utility-র জন্য মাসে মোটামুটি RM 2,000–3,800 ধরতে বলে (বছরে RM 24,000–45,600)। EMGS LivingCost.org-ও উদ্ধৃত করে মাসে প্রায় USD 582 (on-campus USD 50–150, off-campus USD 100–300) — এটা শুধু cross-check হিসেবে USD-তেই রাখা, রূপান্তর করা হয়নি, কারণ exchange rate বদলায় আর উপরের RM estimate দিয়েই এক currency-তে প্রথম বছরের মোট যোগ করা যায়। আপনার শহর, ভাড়া ও জীবনযাপনই আসল খরচ ঠিক করবে; এটা estimate, bill নয়।'),
  status: 'partly-verified',
  amount: { value: 1100, max: 3800, currency: 'RM', period: 'month' },
  source: MY_EMGS_MYCAS_LIVING,
};
const EMGS_FEES_COST: GuideCost = {
  id: 'emgs-immigration-fees',
  label: b('EMGS + Immigration charges, new student (known total)', 'EMGS + Immigration charge, নতুন student (জানা মোট)'),
  value: b('Public/private institution, Peninsular Malaysia, course over 6–12 months: processing RM 1,728 (RM 1,600 + 8% tax) + eVAL RM 162 (RM 150 + 8%) + medical RM 340 + insurance RM 498–644 + i-Kad RM 50 + Student Pass sticker RM 60 + Multiple Entry Visa (Bangladesh) RM 20 = about RM 2,858–3,004. Excluded: i-Kad courier RM 10, SEV in Dhaka (RM 125 known + unpublished agency fee), refundable personal bond RM 750, university application/registration fees, flight.', 'Public/private institution, Peninsular Malaysia, course 6–12 মাসের বেশি: processing RM 1,728 (RM 1,600 + 8% tax) + eVAL RM 162 (RM 150 + 8%) + medical RM 340 + insurance RM 498–644 + i-Kad RM 50 + Student Pass sticker RM 60 + Multiple Entry Visa (Bangladesh) RM 20 = প্রায় RM 2,858–3,004। বাদ: i-Kad courier RM 10, ঢাকায় SEV (জানা RM 125 + অপ্রকাশিত agency fee), refundable personal bond RM 750, university application/registration fee, বিমান।'),
  status: 'verified',
  amount: { value: 2858, max: 3004, currency: 'RM', period: 'year' },
  source: MY_EMGS_FEES,
};
const PUBLIC_TUITION_EXAMPLE: GuideCost = {
  id: 'public-tuition-example-um',
  label: b('Public tuition example: UM BSc Biochemistry (international)', 'Public tuition উদাহরণ: UM BSc Biochemistry (international)'),
  value: b('UM lists total international tuition RM 70,600 for the 4-year programme, not including 6% SST — about RM 17,650/year before SST, about RM 18,709/year with 6% SST added. One programme only; other UM programmes differ (medicine is far higher). Customs (MySST) says higher-education services for non-Malaysian students at public/private institutions and language centres are subject to 6% service tax from 1 July 2025 — always ask whether a quoted fee includes SST.', 'UM 4 বছরের programme-এর মোট international tuition RM 70,600 তালিকাভুক্ত করে, 6% SST ছাড়া — বছরে প্রায় RM 17,650 SST-র আগে, 6% SST যোগে বছরে প্রায় RM 18,709। শুধু একটি programme; অন্য UM programme আলাদা (medicine অনেক বেশি)। Customs (MySST) বলে 1 July 2025 থেকে public/private institution ও language centre-এ non-Malaysian student-দের higher-education service-এ 6% service tax প্রযোজ্য — সবসময় জিজ্ঞাসা করুন উদ্ধৃত fee-তে SST ধরা আছে কি না।'),
  status: 'verified',
  amount: { value: 18709, currency: 'RM', period: 'year' },
  source: MY_UM_BIOCHEM,
};
const PRIVATE_TUITION_EXAMPLE: GuideCost = {
  id: 'private-tuition-example-monash',
  label: b('Private branch-campus example: Monash Malaysia B. Computer Science 2027', 'Private branch-campus উদাহরণ: Monash Malaysia B. Computer Science 2027'),
  value: b('Monash lists 2027 international tuition RM 57,600/year for Bachelor of Computer Science, plus application RM 100 once, registration RM 200 once, general amenities RM 100/semester. Whether SST is included is not stated on that page — ask in writing; if excluded, 6% SST would make tuition RM 61,056/year. Note: Monash’s admission briefing lists Bangladesh HSC as not acceptable for undergraduate entry (see HSC answer).', 'Monash Bachelor of Computer Science-এর 2027 international tuition বছরে RM 57,600 তালিকাভুক্ত করে, সঙ্গে application একবার RM 100, registration একবার RM 200, general amenities প্রতি semester RM 100। ওই page-এ SST ধরা আছে কি না বলা নেই — লিখে জিজ্ঞাসা করুন; বাদ থাকলে 6% SST-তে tuition বছরে RM 61,056 হবে। মনে রাখুন: Monash-এর admission briefing Bangladesh HSC-কে undergraduate ভর্তিতে গ্রহণযোগ্য নয় বলে তালিকাভুক্ত করে (HSC উত্তর দেখুন)।'),
  status: 'partly-verified',
  amount: { value: 57600, currency: 'RM', period: 'year' },
  source: MY_MONASH_CS,
};
const FIRST_YEAR_EXAMPLE: GuideCost = {
  id: 'first-year-total-example',
  label: b('First-year total, UM Biochemistry example (estimate)', 'প্রথম বছর মোট, UM Biochemistry উদাহরণ (estimate)'),
  value: b('Known RM: tuition with SST about RM 18,709 + UM application RM 500 + EMGS/Immigration RM 2,858–3,004 + SEV known RM 125 = about RM 22,192–22,338. Add living in the same currency: with the EMGS MyCAS estimate RM 13,200/year the first-year total is about RM 35,392–35,538; with Monash’s higher RM 2,000/month planning figure (RM 24,000/year) it is about RM 46,192–46,338 — Kuala Lumpur rent decides where you land. Outside this total, still to pay: Dhaka SEV authorised-agency fee (unpublished — ask the agency in writing before paying; queries dhaka@imi.gov.my), refundable bond RM 750, flight, housing deposit, books, any university registration/other fees. Example estimate, not a quote for your programme.', 'জানা RM: SST-সহ tuition প্রায় RM 18,709 + UM application RM 500 + EMGS/Immigration RM 2,858–3,004 + SEV জানা RM 125 = প্রায় RM 22,192–22,338। একই currency-তে থাকা-খাওয়া যোগ করুন: EMGS MyCAS estimate বছরে RM 13,200 ধরলে প্রথম বছর মোট প্রায় RM 35,392–35,538; Monash-এর বেশি পরিকল্পনা-অঙ্ক মাসে RM 2,000 (বছরে RM 24,000) ধরলে প্রায় RM 46,192–46,338 — Kuala Lumpur-এর ভাড়াই ঠিক করবে আপনি কোথায় পড়বেন। এই মোটের বাইরে, তবু দিতে হবে: ঢাকায় SEV authorised-agency fee (অপ্রকাশিত — টাকা দেওয়ার আগে agency-র কাছে লিখিতভাবে চান; প্রশ্ন dhaka@imi.gov.my), refundable bond RM 750, বিমান, বাসার deposit, বই, university registration/অন্য fee থাকলে তা। উদাহরণ estimate, আপনার programme-এর quote নয়।'),
  status: 'partly-verified',
  amount: { value: 35392, max: 46338, currency: 'RM', period: 'year' },
  source: MY_UM_BIOCHEM,
};
const MONASH_FIRST_YEAR_EXAMPLE: GuideCost = {
  id: 'first-year-total-example-monash',
  label: b('First-year total, Monash Malaysia Computer Science example (estimate)', 'প্রথম বছর মোট, Monash Malaysia Computer Science উদাহরণ (estimate)'),
  value: b('Known RM before living: 2027 tuition RM 57,600 + application RM 100 + registration RM 200 + general amenities RM 200 (2 semesters) + EMGS/Immigration RM 2,858–3,004 + SEV known RM 125 = about RM 61,083–61,229. SST unknown: if the RM 57,600 excludes 6% SST, add RM 3,456, giving about RM 64,539–64,685 — ask Monash in writing which it is. Add Monash’s own living planning range RM 24,000–45,600/year and the first-year total is roughly RM 85,083–110,285. Outside this total: Dhaka SEV agency fee (unpublished), refundable bond RM 750, flight, housing deposit, books. Remember Bangladesh HSC alone does not enter Monash undergraduate — a foundation/diploma route adds its own year and fees.', 'থাকা-খাওয়ার আগে জানা RM: 2027 tuition RM 57,600 + application RM 100 + registration RM 200 + general amenities RM 200 (2 semester) + EMGS/Immigration RM 2,858–3,004 + SEV জানা RM 125 = প্রায় RM 61,083–61,229। SST অজানা: RM 57,600-এ 6% SST বাদ থাকলে আরও RM 3,456 যোগ হবে, তখন প্রায় RM 64,539–64,685 — কোনটা, Monash-কে লিখে জিজ্ঞাসা করুন। Monash-এর নিজের থাকা-খাওয়ার পরিকল্পনা বছরে RM 24,000–45,600 যোগ করলে প্রথম বছর মোট মোটামুটি RM 85,083–110,285। এই মোটের বাইরে: ঢাকায় SEV agency fee (অপ্রকাশিত), refundable bond RM 750, বিমান, বাসার deposit, বই। মনে রাখুন শুধু Bangladesh HSC দিয়ে Monash undergraduate-এ ঢোকা যায় না — foundation/diploma পথে আলাদা বছর ও fee যোগ হবে।'),
  status: 'partly-verified',
  amount: { value: 85083, max: 110285, currency: 'RM', period: 'year' },
  source: MY_MONASH_CS,
};
const MASTER_TUITION_EXAMPLE: GuideCost = {
  id: 'master-tuition-example-um',
  label: b('Master’s tuition examples: UM (international, whole programme)', 'Master’s tuition উদাহরণ: UM (international, পুরো programme)'),
  value: b('UM programme pages list whole-programme international tuition, excluding 6% SST: MA English Literature (3 semesters) RM 28,000, about RM 29,680 with SST; Master of Artificial Intelligence (2 semesters + 1 special semester, IELTS 6.0) RM 48,100, about RM 50,986 with SST. So a UM Master’s can cost roughly RM 29,680–50,986 in tuition for the whole programme in these examples — not per year. Your programme page/offer rules; add EMGS/Immigration RM 2,858–3,004, SEV, bond RM 750 and living (see living estimate) for a first-year budget.', 'UM programme page পুরো programme-এর international tuition তালিকাভুক্ত করে, 6% SST ছাড়া: MA English Literature (3 semester) RM 28,000, SST-সহ প্রায় RM 29,680; Master of Artificial Intelligence (2 semester + 1 special semester, IELTS 6.0) RM 48,100, SST-সহ প্রায় RM 50,986। অর্থাৎ এই উদাহরণগুলোতে UM Master’s-এর tuition পুরো programme-এ মোটামুটি RM 29,680–50,986 — বছরে নয়। আপনার programme page/offer-ই আসল; প্রথম বছরের বাজেটে EMGS/Immigration RM 2,858–3,004, SEV, bond RM 750 আর থাকা-খাওয়া (living estimate দেখুন) যোগ করুন।'),
  status: 'verified',
  source: MY_UM_MASTER_AI,
};
const ALL_COSTS = { official: [EMGS_FEES_COST, PUBLIC_TUITION_EXAMPLE, MASTER_TUITION_EXAMPLE], estimates: [LIVING_ESTIMATE, PRIVATE_TUITION_EXAMPLE, FIRST_YEAR_EXAMPLE, MONASH_FIRST_YEAR_EXAMPLE] };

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
        [
          b(
            'The examples below — Monash University Malaysia, Universiti Kebangsaan Malaysia, Universiti Malaya, Universiti Putra Malaysia and Universiti Teknologi Malaysia — are listed alphabetically, not ordered by quality. UKM, UM, UPM and UTM are public universities with much lower tuition than Monash, a private international-branch campus whose published fees for international students sit well above public-university levels. Each institution sets its own admission requirements, application windows and English-score rules, so always check the exact programme on the institution’s own admissions page.',
            'নিচের উদাহরণ — Monash University Malaysia, Universiti Kebangsaan Malaysia, Universiti Malaya, Universiti Putra Malaysia, আর Universiti Teknologi Malaysia — বর্ণানুক্রমে, মান অনুযায়ী নয়। UKM, UM, UPM, আর UTM public university, Monash-এর চেয়ে অনেক কম tuition, যা একটি private international-branch campus যার international student-দের জন্য প্রকাশিত fee public-university level-এর চেয়ে অনেক বেশি। প্রতিটি institution নিজস্ব ভর্তির শর্ত, application window, আর English-score নিয়ম ঠিক করে, তাই সবসময় প্রতিষ্ঠানের নিজের admissions page-এ সঠিক programme দেখুন।',
          ),
        ],
        [MY_UM_BIOCHEM, MY_MONASH_CS],
      ),
      { embed: 'universities' as const },
    ],
  },
  { id: 'work', title: b('Working while studying', 'পড়ার সময় কাজ'), items: [work('work'), insurance('insurance')] },
  { id: 'visa', title: b('Student Pass and visa (EMGS)', 'Student Pass আর visa (EMGS)'), items: [visaRequired('visa-required'), visaProcess('visa-process'), funds('funds'), family('family')] },
];

// ------------------------------------------------------------------ Bachelor's

const BACHELORS: DegreeGuide = {
  level: 'bachelors',
  card: b('12 years schooling · HSC direct at some public universities, not at Monash · work 20 hrs/week on approved breaks only · no dependants for Bangladesh', '12 বছরের schooling · কিছু public university-তে HSC সরাসরি, Monash-এ নয় · কাজ সপ্তাহে 20 ঘণ্টা শুধু অনুমোদিত ছুটিতে · Bangladesh-এর জন্য dependant নয়'),
  intro: b(
    'Start with the institution, not an agent. EMGS requires at least 12 years of education with a recognised national/international examination. UM’s International Channel lists HSC among accepted qualifications and its programme pages set subject/average rules (e.g. BSc Biochemistry: Senior High School Certificate average at least 65% with 60%/B- in Biology and Chemistry; IELTS 5.5). But Monash University Malaysia’s admission briefing lists Bangladesh HSC as NOT acceptable for undergraduate entry — there you would need a recognised foundation/diploma/A-Level-type route. Public tuition example: UM Biochemistry about RM 18,709/year including 6% SST; Monash Computer Science RM 57,600/year in 2027 (SST inclusion to confirm). EMGS/Immigration known charges about RM 2,858–3,004 plus SEV and a refundable RM 750 bond. Work only on approved semester breaks/holidays over 7 days, up to 20 hours/week, with prior Immigration approval. Bangladeshi Bachelor’s students cannot bring dependants, and the Graduate Pass after graduation is not open to Bangladesh.',
    'Agent দিয়ে নয়, institution দিয়ে শুরু করুন। EMGS অন্তত 12 বছরের education ও স্বীকৃত national/international examination চায়। UM-এর International Channel HSC-কে গ্রহণযোগ্য যোগ্যতার তালিকায় রাখে, আর programme page বিষয়/গড়ের নিয়ম দেয় (যেমন BSc Biochemistry: Senior High School Certificate গড় অন্তত 65%, Biology ও Chemistry-তে 60%/B-; IELTS 5.5)। কিন্তু Monash University Malaysia-র admission briefing Bangladesh HSC-কে undergraduate ভর্তিতে গ্রহণযোগ্য নয় বলে তালিকাভুক্ত করে — সেখানে স্বীকৃত foundation/diploma/A-Level ধরনের পথ লাগবে। Public tuition উদাহরণ: UM Biochemistry 6% SST-সহ বছরে প্রায় RM 18,709; Monash Computer Science 2027-এ বছরে RM 57,600 (SST ধরা কি না নিশ্চিত করুন)। EMGS/Immigration জানা charge প্রায় RM 2,858–3,004, সঙ্গে SEV ও refundable RM 750 bond। কাজ শুধু অনুমোদিত semester break/7 দিনের বেশি ছুটিতে, সপ্তাহে 20 ঘণ্টা পর্যন্ত, Immigration-এর আগের অনুমোদন নিয়ে। Bangladeshi Bachelor’s student dependant আনতে পারবেন না, আর পড়া শেষে Graduate Pass Bangladesh-এর জন্য খোলা নয়।',
  ),
  costs: ALL_COSTS,
  sections: [
    {
      id: 'eligibility',
      title: b('Most asked: requirements and HSC', 'সবচেয়ে বেশি জিজ্ঞাসা: শর্ত আর HSC'),
      items: [
        qa('requirements', b('What do you need to study a Bachelor’s in Malaysia from Bangladesh?', 'Bangladesh থেকে Malaysia-এ Bachelor’s পড়তে কী কী লাগে?'), [
          b('At least 12 years of education with a national/international examination recognised by Malaysia’s Ministry of Education (EMGS), an Offer Letter from a Malaysian institution, English proof the programme/EMGS accepts, passport valid 18+ months, then EMGS → eVAL → SEV. Full-time study only (mobility excepted).', 'Malaysia-র Ministry of Education-এর স্বীকৃত national/international examination-সহ অন্তত 12 বছরের education (EMGS), Malaysian institution-এর Offer Letter, programme/EMGS গ্রহণ করে এমন English প্রমাণ, 18+ মাস valid passport, তারপর EMGS → eVAL → SEV। শুধু full-time পড়া (mobility ছাড়া)।'),
          CHECK_UNI,
        ], [MY_EMGS_FAQ], { status: 'verified' }),
        qa('hsc', b('Can you go straight into a Bachelor’s after HSC?', 'HSC শেষ করে কি সরাসরি Bachelor’s-এ যাওয়া যায়?'), [
          b('Sometimes — it depends on the institution, and this is where students lose money. UM: yes in principle — its FAQ/International Channel lists HSC/Grade 12 as accepted, with programme rules (Biochemistry example above; other programmes set higher averages/subjects). UPM example (Faculty of Food Science page): HSC with C+ or 65% in three subjects plus IELTS 6.0/MUET Band 3/TOEFL 550 — treat as one faculty example, not a UPM-wide promise. Monash Malaysia: no — its admission briefing lists Bangladesh HSC among qualifications not acceptable for undergraduate entry, so plan a recognised foundation (e.g. MUFY via Sunway, IELTS 5.5/no band below 5.0 for MUFY entry), diploma or A-Level/IB route and confirm the exact pathway in writing. No single nationwide HSC grade-conversion formula was found.', 'কখনো হ্যাঁ — institution-এর ওপর নির্ভর করে, আর এখানেই student-রা টাকা হারায়। UM: নীতিগতভাবে হ্যাঁ — এর FAQ/International Channel HSC/Grade 12 গ্রহণযোগ্য বলে, programme অনুযায়ী নিয়মসহ (উপরে Biochemistry উদাহরণ; অন্য programme-এ গড়/বিষয় বেশি)। UPM উদাহরণ (Faculty of Food Science page): তিন বিষয়ে HSC C+ বা 65% সঙ্গে IELTS 6.0/MUET Band 3/TOEFL 550 — এক faculty-র উদাহরণ ধরুন, পুরো UPM-এর প্রতিশ্রুতি নয়। Monash Malaysia: না — এর admission briefing Bangladesh HSC-কে undergraduate ভর্তিতে গ্রহণযোগ্য নয় বলে তালিকাভুক্ত করে, তাই স্বীকৃত foundation (যেমন Sunway দিয়ে MUFY, MUFY ভর্তিতে IELTS 5.5/কোনো band 5.0-এর নিচে নয়), diploma বা A-Level/IB পথের পরিকল্পনা করুন আর ঠিক পথটা লিখিতভাবে নিশ্চিত করুন। একক জাতীয় HSC grade-conversion formula পাওয়া যায়নি।'),
          b('What you do now: before paying any application fee, email the exact programme: "I have Bangladeshi HSC [year, GPA, subjects/grades]. Am I eligible for direct entry to [programme, intake], or must I do foundation/diploma first? What average/subject grades and IELTS do you require?" Apply only on a written yes.', 'আপনি এখন কী করবেন: application fee দেওয়ার আগে ঠিক programme-কে email করুন: "I have Bangladeshi HSC [year, GPA, subjects/grades]. Am I eligible for direct entry to [programme, intake], or must I do foundation/diploma first? What average/subject grades and IELTS do you require?" লিখিত হ্যাঁ পেলেই আবেদন করুন।'),
        ], [MY_UM_HOW_TO_APPLY, MY_UM_BIOCHEM, MY_MONASH_ADMISSION_BRIEFING], { status: 'partly-verified' }),
      ],
    },
    {
      id: 'apply', title: b('Applying', 'আবেদন'),
      items: [
        qa('process', b('When and how do you apply?', 'কখন আর কীভাবে আবেদন করবেন?'), [
          b('No national deadline. UM example (re-read 14 Dec 2026): international undergraduate October 2026 intake was 9 Feb–30 Aug 2026 (closed; some programmes earlier); March 2027 intake is 7 Sept 2026–30 Jan 2027 — that window is open now. October 2027 dates are not yet published; do not let an agent invent them. UM international application fee RM 500. Monash Malaysia (international, most courses): February 2027 intake application deadline 18 December 2026 — days away — and July 2027 intake 14 May 2027 (student-visa deadline 21 May 2027); Medicine and Clinical Psychology closed earlier. UTM February 2027 intake (international undergraduate and taught/mixed postgraduate): 1 November–31 December 2026. UKM: international undergraduate online application opens in January each year (exact 2027 closing date not published on that page — check ukm.my/akademik/how-to-apply); UKM postgraduate coursework/mixed intakes open October–November (February intake) and April–May (September intake), research any time. UPM: no current undergraduate deadline verified — check akademik.upm.edu.my and ask UPM in writing; its 2024 postgraduate handbook pattern was international deadlines 30 June (September) and 30 November (March), confirm the current cycle before relying on it. Safe order: written HSC/English eligibility → apply → Offer Letter → EMGS → eVAL → SEV → flight.', 'জাতীয় deadline নেই। UM উদাহরণ (14 Dec 2026-এ আবার পড়া): international undergraduate October 2026 intake ছিল 9 Feb–30 Aug 2026 (বন্ধ; কিছু programme আগে); March 2027 intake 7 Sept 2026–30 Jan 2027 — এই window এখন খোলা। October 2027-এর তারিখ এখনো প্রকাশিত হয়নি; agent-কে তা বানাতে দেবেন না। UM international application fee RM 500। Monash Malaysia (international, অধিকাংশ course): February 2027 intake-এর application deadline 18 December 2026 — মাত্র কয়েক দিন বাকি — আর July 2027 intake 14 May 2027 (student-visa deadline 21 May 2027); Medicine ও Clinical Psychology আগেই বন্ধ। UTM February 2027 intake (international undergraduate ও taught/mixed postgraduate): 1 November–31 December 2026। UKM: international undergraduate online application প্রতি বছর January-তে খোলে (ওই page-এ 2027-এর ঠিক closing date প্রকাশিত নয় — ukm.my/akademik/how-to-apply দেখুন); UKM postgraduate coursework/mixed intake খোলে October–November (February intake) ও April–May (September intake), research যেকোনো সময়। UPM: বর্তমান undergraduate deadline যাচাই হয়নি — akademik.upm.edu.my দেখুন আর UPM-কে লিখে জিজ্ঞাসা করুন; এর 2024 postgraduate handbook-এর ধাঁচ ছিল international deadline 30 June (September) ও 30 November (March), নির্ভর করার আগে বর্তমান cycle নিশ্চিত করুন। নিরাপদ ক্রম: লিখিত HSC/English যোগ্যতা → আবেদন → Offer Letter → EMGS → eVAL → SEV → flight।'),
        ], [MY_UM_HOW_TO_APPLY], { status: 'verified' }),
      ],
    },
    {
      id: 'language', title: b('Language requirements', 'ভাষার শর্ত'),
      items: [
        qa('english', b('How much English do you need for an English-taught Bachelor’s?', 'English-taught Bachelor’s-এ কত English লাগে?'), [
          b('No single national score. EMGS accepts MUET, IELTS/IELTS Online, TOEFL iBT/Essentials, PTE Academic, Cambridge English/Linguaskill and OET for the eVAL file, and warns missing English proof can delay processing or shorten the pass. Programme examples: UM Biochemistry IELTS 5.5 (conditional route IELTS 4.5 + MUET within one academic session; MUET still needed to graduate at the programme band); UM Architecture IELTS 5.0; some UM programmes IELTS 6.0–7.0. Monash Malaysia general undergraduate/postgraduate coursework: IELTS 6.5, no band below 6.0 (Medicine 7.0/no band below 6.5; Diploma of Business 5.5/no band below 5.0), test within 3 years of course start. Safe target if undecided: IELTS 6.5 with no band below 6.0 covers Monash general and most UM examples — but your programme page rules.', 'একক জাতীয় score নেই। EMGS eVAL file-এর জন্য MUET, IELTS/IELTS Online, TOEFL iBT/Essentials, PTE Academic, Cambridge English/Linguaskill ও OET গ্রহণ করে, আর সতর্ক করে English প্রমাণ না থাকলে processing দেরি হতে পারে বা pass ছোট হতে পারে। Programme উদাহরণ: UM Biochemistry IELTS 5.5 (conditional পথ IELTS 4.5 + এক academic session-এর মধ্যে MUET; graduate হতে programme band-এ MUET তবু লাগবে); UM Architecture IELTS 5.0; কিছু UM programme IELTS 6.0–7.0। Monash Malaysia সাধারণ undergraduate/postgraduate coursework: IELTS 6.5, কোনো band 6.0-এর নিচে নয় (Medicine 7.0/কোনো band 6.5-এর নিচে নয়; Diploma of Business 5.5/কোনো band 5.0-এর নিচে নয়), course শুরুর 3 বছরের মধ্যে test। সিদ্ধান্ত না হলে নিরাপদ লক্ষ্য: IELTS 6.5, কোনো band 6.0-এর নিচে নয় — Monash সাধারণ ও অধিকাংশ UM উদাহরণ মেটে — কিন্তু আপনার programme page-ই আসল।'),
        ], [MY_EMGS_REQUIRED_DOCS, MY_UM_BIOCHEM, MY_MONASH_ENGLISH_TESTS], { status: 'partly-verified' }),
      ],
    },
    {
      id: 'tuition', title: b('Tuition and scholarships', 'Tuition আর scholarship'),
      items: [
        qa('tuition', b('How much is a Bachelor’s in Malaysia?', 'Malaysia-এ Bachelor’s-এ খরচ কত?'), [
          b('Per institution/programme, plus 6% SST for non-Malaysian higher-education students from 1 July 2025 (Customs) unless the quote already includes it — ask. Examples: UM Biochemistry RM 70,600 total/4 years before SST (about RM 18,709/year with SST); Monash Computer Science RM 57,600/year in 2027. Warning: an old UPM fee PDF still circulating is headed First Semester 2016/2017 (RM 5,000–8,125/semester) — do not budget on it as current UPM fees; current UPM programme fees were not verified from an official current schedule for this guide, so get UPM’s written fee for your intake. First-year totals (see costs): UM Biochemistry about RM 35,392–35,538 with the EMGS living estimate (up to about RM 46,338 at RM 2,000/month living); Monash Computer Science roughly RM 85,083–110,285 including Monash’s living range, SST treatment still to confirm. Dhaka SEV agency fee is unpublished and sits outside both totals.', 'Institution/programme অনুযায়ী, সঙ্গে 1 July 2025 থেকে non-Malaysian higher-education student-দের 6% SST (Customs), যদি quote-এ তা ধরা না থাকে — জিজ্ঞাসা করুন। উদাহরণ: UM Biochemistry মোট RM 70,600/4 বছর SST-র আগে (SST-সহ বছরে প্রায় RM 18,709); Monash Computer Science 2027-এ বছরে RM 57,600। সতর্কতা: ঘুরতে থাকা পুরনো UPM fee PDF-এর শিরোনাম First Semester 2016/2017 (প্রতি semester RM 5,000–8,125) — ওটাকে বর্তমান UPM fee ধরে বাজেট করবেন না; এই guide-এর জন্য বর্তমান official schedule থেকে UPM-এর বর্তমান programme fee যাচাই হয়নি, তাই আপনার intake-এর জন্য UPM-এর লিখিত fee নিন। প্রথম বছর মোট (খরচ অংশ দেখুন): EMGS living estimate ধরলে UM Biochemistry প্রায় RM 35,392–35,538 (মাসে RM 2,000 থাকা-খাওয়া ধরলে প্রায় RM 46,338 পর্যন্ত); Monash Computer Science Monash-এর living range-সহ মোটামুটি RM 85,083–110,285, SST ধরা কি না এখনো নিশ্চিত করা বাকি। ঢাকায় SEV agency fee অপ্রকাশিত আর দুই মোটেরই বাইরে।'),
          CHECK_UNI,
        ], [MY_UM_BIOCHEM, MY_MONASH_CS, MY_CUSTOMS_SST], { status: 'partly-verified' }),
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
  card: b('Relevant Bachelor’s · dependants allowed · MIS possible for Bangladesh by CPA-Asia text, cycle closed · Graduate Pass not for Bangladesh', 'সম্পর্কিত Bachelor’s · dependant অনুমোদিত · CPA-Asia পাঠ অনুযায়ী MIS Bangladesh-এর জন্য সম্ভব, cycle বন্ধ · Graduate Pass Bangladesh-এর জন্য নয়'),
  intro: b(
    'Master’s admission is institution-by-institution with a relevant Bachelor’s. Master’s Student Pass holders may bring dependants (spouse, children under 18, parents, parents-in-law; dependants cannot work), with 3-month bank-statement proof and no published minimum. MIS can fund full tuition + RM 1,500/month at listed universities and, on the CPA-Asia text, Bangladesh is inside the eligible Commonwealth group — but the 2026/2027 cycle is closed, the next dates are unpublished, and you should get MOHE’s written confirmation (international@mohe.gov.my) before relying on it. EMGS → eVAL → SEV, insurance, medical and the 20-hour approved-break work rule are the same as Bachelor’s. The Graduate Pass after graduation is not open to Bangladesh.',
    'Master’s ভর্তি institution অনুযায়ী, সম্পর্কিত Bachelor’s দিয়ে। Master’s Student Pass holder dependant আনতে পারেন (spouse, 18 বছরের কম সন্তান, বাবা-মা, শ্বশুর-শাশুড়ি; dependant কাজ করতে পারবেন না), 3 মাসের bank-statement প্রমাণসহ, প্রকাশিত ন্যূনতম ছাড়া। MIS তালিকাভুক্ত university-তে পুরো tuition + মাসে RM 1,500 দিতে পারে, আর CPA-Asia পাঠ অনুযায়ী Bangladesh যোগ্য Commonwealth দলের ভেতরে — কিন্তু 2026/2027 cycle বন্ধ, পরের তারিখ অপ্রকাশিত, আর নির্ভর করার আগে MOHE-র লিখিত নিশ্চিতকরণ (international@mohe.gov.my) নেওয়া উচিত। EMGS → eVAL → SEV, insurance, medical আর সপ্তাহে 20 ঘণ্টা অনুমোদিত-ছুটির কাজের নিয়ম Bachelor’s-এর মতোই। পড়া শেষে Graduate Pass Bangladesh-এর জন্য খোলা নয়।',
  ),
  costs: ALL_COSTS,
  sections: [
    {
      id: 'eligibility', title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa('bachelor', b('What do you need for a Master’s in Malaysia?', 'Malaysia-এ Master’s-এ কী লাগে?'), [
          b('A relevant Bachelor’s recognised by the institution. UM: one direct MAYA Portal channel for Master’s/Doctoral, Malaysian and international alike. For MIS specifically: CGPA 3.00+ at Bachelor’s, age at most 40, IELTS 6.0+/TOEFL PBT 550+/English-medium letter, research proposal (1,000+ words) for Master’s by research. Those are MIS rules, not every Master’s rules.', 'Institution-এর স্বীকৃত সম্পর্কিত Bachelor’s। UM: Master’s/Doctoral-এর জন্য একটাই সরাসরি MAYA Portal channel, Malaysian ও international দুটোর জন্যই। বিশেষভাবে MIS-এর জন্য: Bachelor’s-এ CGPA 3.00+, বয়স সর্বোচ্চ 40, IELTS 6.0+/TOEFL PBT 550+/English-medium চিঠি, research Master’s-এ research proposal (1,000+ শব্দ)। এগুলো MIS-এর নিয়ম, সব Master’s-এর নয়।'),
        ], [MY_UM_HOW_TO_APPLY, MY_MOHE_MIS_GUIDELINES], { status: 'verified' }),
      ],
    },
    {
      id: 'apply', title: b('Applying', 'আবেদন'),
      items: [
        qa('process', b('When and how do you apply?', 'কখন আর কীভাবে আবেদন করবেন?'), [
          b('Per institution. UM example: international postgraduate March 2027 intake 7 Sept 2026–30 Jan 2027 (open now); application fee RM 500. UTM February 2027 taught/mixed postgraduate (international): 1 November–31 December 2026. Monash international most courses: 18 December 2026 for February 2027, 14 May 2027 for July 2027. UKM postgraduate coursework/mixed: apply October–November (February intake) or April–May (September intake); research any time. UPM: current fee not verified (older documents cite USD 65/RM 280 — do not rely on it); its 2024 postgraduate handbook pattern was international deadlines 30 June (September intake) and 30 November (March intake) — confirm the current cycle and fee with UPM in writing. MIS next cycle: dates unpublished — email MOHE and watch biasiswa.mohe.gov.my/INTER. Order: eligibility in writing → apply → offer → EMGS → eVAL → SEV.', 'Institution অনুযায়ী। UM উদাহরণ: international postgraduate March 2027 intake 7 Sept 2026–30 Jan 2027 (এখন খোলা); application fee RM 500। UTM February 2027 taught/mixed postgraduate (international): 1 November–31 December 2026। Monash international অধিকাংশ course: February 2027-এর জন্য 18 December 2026, July 2027-এর জন্য 14 May 2027। UKM postgraduate coursework/mixed: October–November (February intake) বা April–May (September intake) আবেদন; research যেকোনো সময়। UPM: বর্তমান fee যাচাই হয়নি (পুরনো document-এ USD 65/RM 280 আছে — ওর ওপর নির্ভর করবেন না); এর 2024 postgraduate handbook-এর ধাঁচ ছিল international deadline 30 June (September intake) ও 30 November (March intake) — বর্তমান cycle ও fee UPM-এর কাছে লিখিতভাবে নিশ্চিত করুন। MIS পরের cycle: তারিখ অপ্রকাশিত — MOHE-কে email করুন আর biasiswa.mohe.gov.my/INTER দেখুন। ক্রম: লিখিত যোগ্যতা → আবেদন → offer → EMGS → eVAL → SEV।'),
        ], [MY_UM_HOW_TO_APPLY, MY_MOHE_MIS_GUIDELINES], { status: 'partly-verified' }),
      ],
    },
    {
      id: 'language', title: b('Language requirements', 'ভাষার শর্ত'),
      items: [
        qa('english', b('How much IELTS do you need for a Master’s?', 'Master’s-এ IELTS কত লাগে?'), [
          b('Programme-set. MIS: IELTS 6.0+. Monash general postgraduate coursework: IELTS 6.5, no band below 6.0 (some programmes higher). UM programme pages vary. Ask your programme for the exact score, band minima and test validity before booking a test.', 'Programme ঠিক করে। MIS: IELTS 6.0+। Monash সাধারণ postgraduate coursework: IELTS 6.5, কোনো band 6.0-এর নিচে নয় (কিছু programme-এ বেশি)। UM programme page আলাদা আলাদা। Test book করার আগে programme-এর কাছে ঠিক score, band minimum ও test validity জিজ্ঞাসা করুন।'),
        ], [MY_MOHE_MIS_GUIDELINES, MY_MONASH_ENGLISH_TESTS], { status: 'partly-verified' }),
      ],
    },
    {
      id: 'tuition', title: b('Tuition and scholarships', 'Tuition আর scholarship'),
      items: [
        qa('tuition', b('How much is a Master’s in Malaysia?', 'Malaysia-এ Master’s-এ খরচ কত?'), [
          b('Official UM examples (whole programme, international, excluding 6% SST): MA English Literature RM 28,000 (3 semesters; about RM 29,680 with SST) and Master of Artificial Intelligence RM 48,100 (2 semesters + special semester; about RM 50,986 with SST) — so budget roughly RM 29,680–50,986 tuition for the whole UM Master’s in these examples, not per year. Other institutions/programmes differ; your programme page/offer rules. Known non-tuition first-year charges still apply: EMGS/Immigration about RM 2,858–3,004 + SEV RM 125 known + unpublished Dhaka agency fee (outside any total here) + refundable bond RM 750 + living about RM 1,100/month (EMGS estimate) to RM 2,000–3,800/month (Monash planning range). If MIS is won, it pays tuition + RM 1,500/month at listed universities — but do not budget on MIS until MOHE confirms Bangladesh and you hold an award letter.', 'Official UM উদাহরণ (পুরো programme, international, 6% SST ছাড়া): MA English Literature RM 28,000 (3 semester; SST-সহ প্রায় RM 29,680) আর Master of Artificial Intelligence RM 48,100 (2 semester + special semester; SST-সহ প্রায় RM 50,986) — অর্থাৎ এই উদাহরণগুলোতে UM Master’s-এর পুরো tuition মোটামুটি RM 29,680–50,986 ধরুন, বছরে নয়। অন্য institution/programme আলাদা; আপনার programme page/offer-ই আসল। Tuition ছাড়া প্রথম বছরের জানা charge তবু প্রযোজ্য: EMGS/Immigration প্রায় RM 2,858–3,004 + SEV জানা RM 125 + অপ্রকাশিত ঢাকার agency fee (এখানকার যেকোনো মোটের বাইরে) + refundable bond RM 750 + থাকা-খাওয়া মাসে প্রায় RM 1,100 (EMGS estimate) থেকে RM 2,000–3,800 (Monash পরিকল্পনা range)। MIS পেলে তালিকাভুক্ত university-তে tuition + মাসে RM 1,500 দেয় — কিন্তু MOHE Bangladesh নিশ্চিত না করা ও award letter হাতে না পাওয়া পর্যন্ত MIS ধরে বাজেট করবেন না।'),
          CHECK_UNI,
        ], [MY_CUSTOMS_SST, MY_EMGS_FEES, MY_MOHE_MIS_GUIDELINES], { status: 'partly-verified' }),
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
  card: b('Relevant Master’s + proposal/supervisor · dependants allowed · MIS possible by CPA-Asia text, cycle closed · Graduate Pass not for Bangladesh', 'সম্পর্কিত Master’s + proposal/supervisor · dependant অনুমোদিত · CPA-Asia পাঠে MIS সম্ভব, cycle বন্ধ · Graduate Pass Bangladesh-এর জন্য নয়'),
  intro: b(
    'PhD admission is university/faculty-set: usually a relevant Master’s, research proposal and supervisor acceptance; UM uses one direct MAYA Portal channel for Master’s/Doctoral. MIS PhD rules: age at most 45, CGPA 3.00+ at Master’s, IELTS 6.0+, 1,000+ word proposal, full tuition + RM 1,500/month at listed universities — Bangladesh inside the CPA-Asia Commonwealth text, cycle closed, written MOHE confirmation needed. Dependants allowed (they cannot work). EMGS → eVAL → SEV, insurance/medical, and approved-break 20-hour work rule as other degrees. Graduate Pass: Bangladesh not eligible.',
    'PhD ভর্তি university/faculty ঠিক করে: সাধারণত সম্পর্কিত Master’s, research proposal ও supervisor-এর গ্রহণ; UM Master’s/Doctoral-এর জন্য একটাই সরাসরি MAYA Portal channel ব্যবহার করে। MIS PhD নিয়ম: বয়স সর্বোচ্চ 45, Master’s-এ CGPA 3.00+, IELTS 6.0+, 1,000+ শব্দের proposal, তালিকাভুক্ত university-তে পুরো tuition + মাসে RM 1,500 — Bangladesh CPA-Asia Commonwealth পাঠের ভেতরে, cycle বন্ধ, MOHE-র লিখিত নিশ্চিতকরণ দরকার। Dependant অনুমোদিত (তারা কাজ করতে পারবেন না)। EMGS → eVAL → SEV, insurance/medical, আর অনুমোদিত ছুটিতে 20 ঘণ্টা কাজের নিয়ম অন্য degree-র মতোই। Graduate Pass: Bangladesh যোগ্য নয়।',
  ),
  costs: ALL_COSTS,
  sections: [
    {
      id: 'eligibility', title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa('position', b('How do you get a PhD in Malaysia?', 'Malaysia-এ কীভাবে PhD পাওয়া যায়?'), [
          b('Apply directly to the university (UM: MAYA Portal) with a relevant Master’s and research proposal; interview, grade minima and supervisor acceptance are faculty-set and were not verified as one national rule. What you do now: email the faculty/supervisor first with CV, transcripts and a short proposal outline and ask exactly: "Are you accepting PhD students for [intake]? What CGPA, IELTS, proposal length and funding options apply to a Bangladeshi applicant?" Do not pay an agent for a supervisor.', 'সরাসরি university-তে আবেদন করুন (UM: MAYA Portal), সম্পর্কিত Master’s ও research proposal দিয়ে; interview, grade minimum ও supervisor গ্রহণ faculty ঠিক করে, এক জাতীয় নিয়ম হিসেবে যাচাই হয়নি। আপনি এখন কী করবেন: আগে faculty/supervisor-কে CV, transcript ও ছোট proposal outline দিয়ে email করে হুবহু জিজ্ঞাসা করুন: "Are you accepting PhD students for [intake]? What CGPA, IELTS, proposal length and funding options apply to a Bangladeshi applicant?" Supervisor-এর জন্য agent-কে টাকা দেবেন না।'),
          CHECK_UNI,
        ], [MY_UM_HOW_TO_APPLY], { status: 'partly-verified' }),
      ],
    },
    {
      id: 'language', title: b('Language requirements', 'ভাষার শর্ত'),
      items: [
        qa('english', b('How much IELTS do you need for a PhD?', 'PhD-তে IELTS কত লাগে?'), [
          b('Faculty/supervisor-set; MIS PhD scholars need IELTS 6.0+ (or TOEFL PBT 550+/English-medium letter). Confirm your faculty’s score and validity in writing before booking a test.', 'Faculty/supervisor ঠিক করে; MIS PhD scholar-দের IELTS 6.0+ লাগে (বা TOEFL PBT 550+/English-medium চিঠি)। Test book করার আগে faculty-র score ও validity লিখিতভাবে নিশ্চিত করুন।'),
        ], [MY_MOHE_MIS_GUIDELINES], { status: 'partly-verified' }),
      ],
    },
    ...commonTail(),
    { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [after('after')] },
  ],
};

// ------------------------------------------------------------------ the country

export const MY_GUIDE: CountryGuide = {
  code: 'MY',
  checkedAt: MY_READ,
  sourcesPerSection: true,
  intro: b(
    'Malaysia in one page (checked 14 Dec 2026): apply to the institution first, then EMGS screens you and Immigration issues the eVAL, then — because Bangladesh needs a Single Entry Visa — you get the SEV through eVISA (Dhaka known charges RM 20 visa + RM 105 processing + unpublished agency fee) before flying. EMGS charter 14 working days for a complete file; eVAL valid 6 months; medical within 7 days of arrival; insurance RM 498–644/year; known EMGS/Immigration charges about RM 2,858–3,004 plus a refundable RM 750 personal bond. No official minimum bank balance for the student alone was found. HSC can enter some public Bachelor’s programmes directly (UM lists HSC; programme averages apply) but Monash Malaysia lists Bangladesh HSC as not acceptable for undergraduate entry — foundation/diploma route there. Tuition examples: UM Biochemistry about RM 18,709/year with 6% SST; Monash Computer Science RM 57,600/year (2027). Work: 20 hours/week only on approved semester breaks/holidays over 7 days with prior Immigration approval (EMGS vs Immigration wording differs — follow the safer break-only rule). Family: Bachelor’s no for Bangladesh; Master’s/PhD yes, dependants cannot work. After graduation: Graduate Pass (12 months) is live but Bangladesh is not on the eligible list. Scholarship: MIS Master’s/PhD pays tuition + RM 1,500/month; Bangladesh is inside the written CPA-Asia Commonwealth group, but the 2026/2027 cycle is closed and you need MOHE’s written confirmation for the next cycle.',
    'এক পৃষ্ঠায় Malaysia (যাচাই 14 Dec 2026): আগে institution-এ আবেদন, তারপর EMGS screen করে ও Immigration eVAL দেয়, তারপর — Bangladesh-এর Single Entry Visa লাগে বলে — ওড়ার আগে eVISA দিয়ে SEV (ঢাকায় জানা charge visa RM 20 + processing RM 105 + অপ্রকাশিত agency fee)। সম্পূর্ণ file-এ EMGS charter 14 working days; eVAL 6 মাস valid; পৌঁছানোর 7 দিনের মধ্যে medical; insurance বছরে RM 498–644; জানা EMGS/Immigration charge প্রায় RM 2,858–3,004, সঙ্গে refundable RM 750 personal bond। শুধু student-এর জন্য official ন্যূনতম bank balance পাওয়া যায়নি। HSC দিয়ে কিছু public Bachelor’s programme-এ সরাসরি ঢোকা যায় (UM HSC তালিকাভুক্ত করে; programme গড় প্রযোজ্য) কিন্তু Monash Malaysia Bangladesh HSC-কে undergraduate ভর্তিতে গ্রহণযোগ্য নয় বলে — সেখানে foundation/diploma পথ। Tuition উদাহরণ: UM Biochemistry 6% SST-সহ বছরে প্রায় RM 18,709; Monash Computer Science বছরে RM 57,600 (2027)। কাজ: সপ্তাহে 20 ঘণ্টা শুধু অনুমোদিত semester break/7 দিনের বেশি ছুটিতে, Immigration-এর আগের অনুমোদন নিয়ে (EMGS বনাম Immigration-এর লেখা আলাদা — নিরাপদ ছুটি-শুধু নিয়ম মানুন)। পরিবার: Bachelor’s-এ Bangladesh-এর জন্য না; Master’s/PhD-তে হ্যাঁ, dependant কাজ করতে পারবেন না। পড়া শেষে: Graduate Pass (12 মাস) চালু, কিন্তু Bangladesh যোগ্য তালিকায় নেই। Scholarship: MIS Master’s/PhD tuition + মাসে RM 1,500 দেয়; Bangladesh লিখিত CPA-Asia Commonwealth দলের ভেতরে, কিন্তু 2026/2027 cycle বন্ধ আর পরের cycle-এর জন্য MOHE-র লিখিত নিশ্চিতকরণ দরকার।',
  ),
  overview: [
    qa('mistakes', b('Which mistakes should you avoid?', 'কোন ভুলগুলো এড়াবেন?'), [b('Points from the official sources:', 'Official source থেকে:')], [MY_IMI_STUDENT_PASS, MY_EMGS_FAQ, MY_EMGS_GRADUATE_PASS, MY_MONASH_ADMISSION_BRIEFING], {
      kind: 'guidance',
      list: [
        b('Paying for direct Bachelor’s entry with Bangladeshi HSC at an institution that does not accept it — Monash Malaysia lists Bangladesh HSC as not acceptable for undergraduate entry; get written eligibility for your exact programme first.', 'যে institution গ্রহণ করে না সেখানে Bangladeshi HSC দিয়ে সরাসরি Bachelor’s ভর্তির টাকা দেওয়া — Monash Malaysia Bangladesh HSC-কে undergraduate ভর্তিতে গ্রহণযোগ্য নয় বলে; আগে ঠিক programme-এর লিখিত যোগ্যতা নিন।'),
        b('Budgeting on the old UPM fee PDF (First Semester 2016/2017, RM 5,000–8,125/semester) as if it were current fees, or forgetting 6% SST on tuition.', 'পুরনো UPM fee PDF (First Semester 2016/2017, প্রতি semester RM 5,000–8,125)-কে বর্তমান fee ধরে বাজেট করা, বা tuition-এ 6% SST ভুলে যাওয়া।'),
        b('Flying before the eVAL, or applying for the SEV before the eVAL — order is offer → EMGS → eVAL → SEV → flight.', 'eVAL-এর আগে ওড়া, বা eVAL-এর আগে SEV-র আবেদন — ক্রম হলো offer → EMGS → eVAL → SEV → flight।'),
        b('Assuming term-time part-time work is allowed — EMGS says breaks/holidays over 7 days only, Immigration wording is broader; work only on dates your written approval allows.', 'ধরে নেওয়া term চলাকালীন part-time কাজ অনুমোদিত — EMGS বলে শুধু break/7 দিনের বেশি ছুটি, Immigration-এর লেখা বিস্তৃত; শুধু লিখিত অনুমোদনের তারিখে কাজ করুন।'),
        b('Assuming the Graduate Pass or Bachelor’s dependants are open to Bangladesh — neither is, on the official lists read 14 Dec 2026.', 'ধরে নেওয়া Graduate Pass বা Bachelor’s dependant Bangladesh-এর জন্য খোলা — 14 Dec 2026-এ পড়া official তালিকা অনুযায়ী কোনোটাই নয়।'),
        b('Assuming MIS is either guaranteed or impossible for Bangladesh — the written CPA-Asia text includes Bangladesh, the cycle is closed, and MOHE must confirm the next cycle in writing (international@mohe.gov.my).', 'ধরে নেওয়া MIS Bangladesh-এর জন্য হয় নিশ্চিত নয়তো অসম্ভব — লিখিত CPA-Asia পাঠে Bangladesh আছে, cycle বন্ধ, আর পরের cycle MOHE-কে লিখিতভাবে নিশ্চিত করতে হবে (international@mohe.gov.my)।'),
      ],
    }),
    qa('first-steps', b('What should you do first?', 'প্রথমে কী করবেন?'), [
      b('1) Pick 2–3 exact programmes and email each: HSC/degree eligibility, IELTS, tuition with/without SST, intake deadline, EMGS charges. 2) Apply only on written eligibility; pay application fee to the institution, not an agent’s personal account. 3) On offer, check the EMGS itemised invoice (about RM 2,858–3,004 known + RM 750 refundable bond). 4) eVAL first, then SEV (ask the Dhaka agency fee in writing; dhaka@imi.gov.my for queries), then flight. 5) Master’s/PhD: email MOHE about MIS next cycle now, but keep a self-funded plan.', '১) 2–3টি ঠিক programme বেছে প্রতিটিকে email করুন: HSC/degree যোগ্যতা, IELTS, SST-সহ/ছাড়া tuition, intake deadline, EMGS charge। ২) শুধু লিখিত যোগ্যতায় আবেদন করুন; application fee institution-কে দিন, agent-এর ব্যক্তিগত account-এ নয়। ৩) Offer পেলে EMGS item invoice মিলিয়ে দেখুন (জানা প্রায় RM 2,858–3,004 + refundable bond RM 750)। ৪) আগে eVAL, তারপর SEV (ঢাকার agency fee লিখিতভাবে চান; প্রশ্নে dhaka@imi.gov.my), তারপর flight। ৫) Master’s/PhD: MIS পরের cycle নিয়ে এখনই MOHE-কে email করুন, কিন্তু self-funded পরিকল্পনা রাখুন।'),
    ], [MY_EMGS_FEES, MY_KLN_DHAKA_VISA, MY_MOHE_MIS_GUIDELINES], { kind: 'guidance' }),
  ],
  faqs: [
    qa('requirements', b('What do you need to study a Bachelor’s in Malaysia from Bangladesh?', 'Bangladesh থেকে Malaysia-এ Bachelor’s পড়তে কী কী লাগে?'), [b('12 years schooling with recognised exam, Offer Letter, programme English proof, passport 18+ months, then EMGS → eVAL → SEV. HSC direct entry depends on institution (UM yes in principle; Monash Malaysia no).', 'স্বীকৃত পরীক্ষাসহ 12 বছরের schooling, Offer Letter, programme-এর English প্রমাণ, 18+ মাসের passport, তারপর EMGS → eVAL → SEV। HSC সরাসরি ভর্তি institution অনুযায়ী (UM নীতিগতভাবে হ্যাঁ; Monash Malaysia না)।')], [MY_EMGS_FAQ]),
    qa('hsc', b('Can you go straight into a Bachelor’s after HSC?', 'HSC শেষ করে কি সরাসরি Bachelor’s-এ যাওয়া যায়?'), [b('UM lists HSC as accepted (programme averages/subjects apply; Biochemistry average 65%+). Monash Malaysia lists Bangladesh HSC as not acceptable for undergraduate entry — foundation/diploma/A-Level route. Get written eligibility before paying.', 'UM HSC গ্রহণযোগ্য বলে (programme গড়/বিষয় প্রযোজ্য; Biochemistry গড় 65%+)। Monash Malaysia Bangladesh HSC-কে undergraduate ভর্তিতে গ্রহণযোগ্য নয় বলে — foundation/diploma/A-Level পথ। টাকা দেওয়ার আগে লিখিত যোগ্যতা নিন।')], [MY_UM_HOW_TO_APPLY, MY_MONASH_ADMISSION_BRIEFING], { status: 'partly-verified' }),
    qa('cost', b('How much does it cost to study in Malaysia?', 'Malaysia-এ পড়াশোনার খরচ কত?'), [b('Examples: UM Biochemistry tuition about RM 18,709/year with 6% SST; Monash Computer Science RM 57,600/year (2027, SST to confirm). EMGS/Immigration known RM 2,858–3,004 + SEV RM 125 known + agency fee + refundable bond RM 750. Living estimate RM 1,100/month (EMGS) to RM 2,000–3,800/month (Monash planning). First-year totals: UM Biochemistry about RM 35,392–46,338 depending on living; Monash Computer Science roughly RM 85,083–110,285. UM Master’s tuition examples RM 29,680–50,986 for the whole programme with SST. Dhaka SEV agency fee unpublished, outside these totals.', 'উদাহরণ: UM Biochemistry tuition 6% SST-সহ বছরে প্রায় RM 18,709; Monash Computer Science বছরে RM 57,600 (2027, SST নিশ্চিত করুন)। EMGS/Immigration জানা RM 2,858–3,004 + SEV জানা RM 125 + agency fee + refundable bond RM 750। থাকা-খাওয়ার estimate মাসে RM 1,100 (EMGS) থেকে RM 2,000–3,800 (Monash পরিকল্পনা)। প্রথম বছর মোট: থাকা-খাওয়া অনুযায়ী UM Biochemistry প্রায় RM 35,392–46,338; Monash Computer Science মোটামুটি RM 85,083–110,285। UM Master’s tuition উদাহরণ SST-সহ পুরো programme-এ RM 29,680–50,986। ঢাকায় SEV agency fee অপ্রকাশিত, এই মোটগুলোর বাইরে।')], [MY_UM_BIOCHEM, MY_MONASH_CS, MY_EMGS_FEES], { status: 'partly-verified' }),
    qa('ielts', b('How much IELTS do you need for Malaysia?', 'Malaysia-এ IELTS কত লাগে?'), [b('Programme-set: UM examples 5.0–6.0+ (Biochemistry 5.5); Monash general 6.5/no band below 6.0; MIS 6.0+. Safe undecided target 6.5/no band below 6.0.', 'Programme ঠিক করে: UM উদাহরণ 5.0–6.0+ (Biochemistry 5.5); Monash সাধারণ 6.5/কোনো band 6.0-এর নিচে নয়; MIS 6.0+। সিদ্ধান্ত না হলে নিরাপদ লক্ষ্য 6.5/কোনো band 6.0-এর নিচে নয়।')], [MY_UM_BIOCHEM, MY_MONASH_ENGLISH_TESTS, MY_MOHE_MIS_GUIDELINES], { status: 'partly-verified' }),
    qa('visa', b('What do you need for the Student Pass and visa?', 'Student Pass আর visa-এর জন্য কী কী লাগে?'), [b('Offer Letter, online EMGS application from outside Malaysia, eVAL, then SEV via eVISA (Bangladesh: RM 20 + RM 105 + agency fee), medical within 7 days of arrival, insurance, RM 750 refundable bond, Student Pass endorsement. Known EMGS/Immigration total about RM 2,858–3,004.', 'Offer Letter, Malaysia-র বাইরে থেকে অনলাইনে EMGS application, eVAL, তারপর eVISA দিয়ে SEV (Bangladesh: RM 20 + RM 105 + agency fee), পৌঁছানোর 7 দিনের মধ্যে medical, insurance, refundable bond RM 750, Student Pass endorsement। জানা EMGS/Immigration মোট প্রায় RM 2,858–3,004।')], [MY_IMI_STUDENT_PASS, MY_EMGS_FEES, MY_KLN_DHAKA_VISA]),
    qa('work', b('Can you work while studying in Malaysia?', 'Malaysia-এ পড়ার পাশাপাশি কাজ করা যায়?'), [b('Up to 20 hours/week only on approved semester breaks/holidays over 7 days with prior Immigration approval (safer reading; Immigration wording is broader). Approved workplaces only; no cashier/front-desk/recruitment-agent work.', 'সপ্তাহে 20 ঘণ্টা পর্যন্ত শুধু অনুমোদিত semester break/7 দিনের বেশি ছুটিতে, Immigration-এর আগের অনুমোদন নিয়ে (নিরাপদ পাঠ; Immigration-এর লেখা বিস্তৃত)। শুধু অনুমোদিত workplace; cashier/front-desk/recruitment-agent কাজ নয়।')], [MY_EMGS_FAQ, MY_IMI_STUDENT_PASS], { status: 'partly-verified' }),
    qa('scholarships', b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'), [b('MIS (Master’s/PhD) pays tuition + RM 1,500/month at listed universities. Bangladesh is inside the written Commonwealth CPA-Asia group, but the 2026/2027 cycle is closed and next dates are unpublished — email international@mohe.gov.my for written confirmation and keep a self-funded plan.', 'MIS (Master’s/PhD) তালিকাভুক্ত university-তে tuition + মাসে RM 1,500 দেয়। Bangladesh লিখিত Commonwealth CPA-Asia দলের ভেতরে, কিন্তু 2026/2027 cycle বন্ধ আর পরের তারিখ অপ্রকাশিত — লিখিত নিশ্চিতকরণের জন্য international@mohe.gov.my-তে email করুন আর self-funded পরিকল্পনা রাখুন।')], [MY_MOHE_MIS_GUIDELINES, MY_CPA_ASIA], { status: 'partly-verified' }),
    qa('after', b('Can you stay in Malaysia after graduating?', 'পড়া শেষে Malaysia-এ থাকা যায়?'), [b('Graduate Pass gives eligible graduates 12 months to work without employer sponsor, but Bangladesh is not on EMGS’s eligible-nationality list. Do not plan on a Malaysian post-study year.', 'Graduate Pass যোগ্য গ্র্যাজুয়েটদের employer sponsor ছাড়া 12 মাস কাজের সুযোগ দেয়, কিন্তু Bangladesh EMGS-এর যোগ্য-জাতীয়তা তালিকায় নেই। Malaysian post-study বছর ধরে পরিকল্পনা করবেন না।')], [MY_EMGS_GRADUATE_PASS, MY_EMGS_FAQ]),
    qa('funds', b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'), [b('No official minimum bank balance for the student alone was found; refundable personal bond RM 750 for Bangladesh. Dependants (Master’s/PhD) need latest 3-month bank statements, no published minimum.', 'শুধু student-এর জন্য official ন্যূনতম bank balance পাওয়া যায়নি; Bangladesh-এর refundable personal bond RM 750। Dependant-এর (Master’s/PhD) সর্বশেষ 3 মাসের bank statement লাগে, প্রকাশিত ন্যূনতম নেই।')], [MY_EMGS_PERSONAL_BOND, MY_IMI_STUDENT_PASS], { status: 'partly-verified' }),
    qa('family', b('Can you bring your family?', 'পরিবার আনা যায় কি?'), [b('Bachelor’s: no for Bangladesh. Master’s/PhD: spouse, children under 18, parents, parents-in-law; dependants cannot work; per dependant known RM 250 processing + RM 90 sticker + RM 20 visa + own insurance.', 'Bachelor’s: Bangladesh-এর জন্য না। Master’s/PhD: spouse, 18 বছরের কম সন্তান, বাবা-মা, শ্বশুর-শাশুড়ি; dependant কাজ করতে পারবেন না; প্রতি dependant জানা processing RM 250 + sticker RM 90 + visa RM 20 + নিজের insurance।')], [MY_EMGS_FAQ, MY_IMI_STUDENT_PASS, MY_EMGS_FEES], { status: 'partly-verified' }),
    qa('documents', b('Which documents are needed?', 'কী কী documents লাগে?'), [b('Passport (18+ months, all visa pages), photo, Offer Letter, health declaration, academic certificates/transcripts, English certificate, personal bond RM 750, insurance 12+ months, and SEV after eVAL.', 'Passport (18+ মাস, visa থাকা সব page), ছবি, Offer Letter, health declaration, academic certificate/transcript, English certificate, personal bond RM 750, 12+ মাসের insurance, আর eVAL-এর পর SEV।')], [MY_EMGS_REQUIRED_DOCS, MY_IMI_STUDENT_PASS]),
    qa('masters', b('What do you need for a Master’s?', 'Master’s-এ কী লাগে?'), [b('Relevant Bachelor’s; UM March 2027 international postgraduate window to 30 Jan 2027, fee RM 500. Dependants allowed. MIS possible by CPA-Asia text, cycle closed.', 'সম্পর্কিত Bachelor’s; UM March 2027 international postgraduate window 30 Jan 2027 পর্যন্ত, fee RM 500। Dependant অনুমোদিত। CPA-Asia পাঠে MIS সম্ভব, cycle বন্ধ।')], [MY_UM_HOW_TO_APPLY, MY_MOHE_MIS_GUIDELINES], { status: 'partly-verified' }),
    qa('phd', b('What do you need for a PhD?', 'PhD-তে কী লাগে?'), [b('Relevant Master’s, proposal and supervisor/faculty acceptance (faculty-set). MIS PhD: age ≤45, CGPA 3.00+, IELTS 6.0+. Dependants allowed.', 'সম্পর্কিত Master’s, proposal ও supervisor/faculty গ্রহণ (faculty ঠিক করে)। MIS PhD: বয়স ≤45, CGPA 3.00+, IELTS 6.0+। Dependant অনুমোদিত।')], [MY_UM_HOW_TO_APPLY, MY_MOHE_MIS_GUIDELINES], { status: 'partly-verified' }),
    qa('universities', b('Which universities are there?', 'কোন কোন university আছে?'), [b('Examples — Monash University Malaysia, UKM, UM, UPM, UTM — alphabetical, not by quality. Public examples are far cheaper than Monash; HSC acceptance also differs (UM yes, Monash no for Bangladesh HSC).', 'উদাহরণ — Monash University Malaysia, UKM, UM, UPM, UTM — বর্ণানুক্রমে, মান অনুযায়ী নয়। Public উদাহরণ Monash-এর চেয়ে অনেক সস্তা; HSC গ্রহণও আলাদা (UM হ্যাঁ, Bangladesh HSC-তে Monash না)।')], [MY_UM_BIOCHEM, MY_MONASH_CS]),
    qa('bangladesh', b('What should a Bangladeshi student know?', 'Bangladesh-এর student-দের কী জানা দরকার?'), [
      b('Bangladesh: SEV required (RM 20 + RM 105 + agency fee in Dhaka); personal bond RM 750; Multiple Entry Visa RM 20; Bachelor’s dependants no, Master’s/PhD yes; Graduate Pass no; MIS inside written CPA-Asia Commonwealth text but cycle closed — get MOHE written confirmation. High Commission queries: dhaka@imi.gov.my.', 'Bangladesh: SEV লাগবে (ঢাকায় RM 20 + RM 105 + agency fee); personal bond RM 750; Multiple Entry Visa RM 20; Bachelor’s dependant না, Master’s/PhD হ্যাঁ; Graduate Pass না; MIS লিখিত CPA-Asia Commonwealth পাঠের ভেতরে কিন্তু cycle বন্ধ — MOHE-র লিখিত নিশ্চিতকরণ নিন। High Commission-এ প্রশ্ন: dhaka@imi.gov.my।'),
    ], [MY_KLN_DHAKA_VISA, MY_IMI_SEV_LIST, MY_EMGS_GRADUATE_PASS, MY_MOHE_MIS_GUIDELINES], { status: 'partly-verified' }),
  ],
  life: [
    qa('arrival', b('What happens when you arrive?', 'পৌঁছানোর পর কী হয়?'), [b('Complete the Malaysia Digital Arrival Card (MDAC) online before arrival (as early as 3 days before, per UM/EMGS guidance in the earlier guide — re-check the current window before flying); show printed eVAL, SEV and Offer Letter at Immigration; medical screening within 7 days at an EMGS panel clinic or public-university clinic; then your institution submits Student Pass endorsement (usually up to 1 year, renewable; EMGS recommends renewal from 3 months before expiry). Keep insurance active for the whole pass.', 'পৌঁছানোর আগে Malaysia Digital Arrival Card (MDAC) অনলাইনে পূরণ করুন (আগের guide-এ UM/EMGS নির্দেশনা অনুযায়ী 3 দিন আগে থেকে — ওড়ার আগে বর্তমান window আবার দেখুন); Immigration-এ printed eVAL, SEV ও Offer Letter দেখান; EMGS panel clinic বা public-university clinic-এ 7 দিনের মধ্যে medical screening; তারপর institution Student Pass endorsement জমা দেবে (সাধারণত 1 বছর পর্যন্ত, renewable; EMGS মেয়াদ শেষের 3 মাস আগে থেকে renewal সুপারিশ করে)। পুরো pass জুড়ে insurance active রাখুন।')], [MY_EMGS_FAQ, MY_UM_HOW_TO_APPLY], { status: 'partly-verified' }),
  ],
  documents: MY_DOCUMENTS,
  degrees: { bachelors: BACHELORS, masters: MASTERS, phd: PHD },
  factors: [
    { id: 'funds-to-show', kind: 'guidance', status: 'partly-verified', source: MY_EMGS_PERSONAL_BOND },
    { id: 'visa-fee', kind: 'fact', status: 'verified', value: { min: 2858, max: 3004, unit: 'RM known EMGS/Immigration total (new student, public/private, >6–12 months; excl. SEV agency fee and RM 750 refundable bond)', text: b('Known EMGS/Immigration total about RM 2,858–3,004, plus SEV RM 125 known + agency fee and refundable bond RM 750.', 'জানা EMGS/Immigration মোট প্রায় RM 2,858–3,004, সঙ্গে SEV জানা RM 125 + agency fee ও refundable bond RM 750।') }, source: MY_EMGS_FEES },
    { id: 'work-during-study', kind: 'fact', status: 'partly-verified', value: { min: 20, max: 20, unit: 'hours/week (approved semester breaks/holidays over 7 days only on safer EMGS reading, prior Immigration approval)', text: b('Up to 20 hours/week on approved breaks/holidays over 7 days with prior Immigration approval.', 'সপ্তাহে 20 ঘণ্টা পর্যন্ত অনুমোদিত break/7 দিনের বেশি ছুটিতে, Immigration-এর আগের অনুমোদন নিয়ে।') }, source: MY_EMGS_FAQ },
    { id: 'post-study-stay', kind: 'fact', status: 'verified', value: { min: 0, max: 0, unit: 'months (Graduate Pass 12 months, Bangladesh not eligible)', text: b('Graduate Pass is 12 months but Bangladesh is not eligible.', 'Graduate Pass 12 মাস, কিন্তু Bangladesh যোগ্য নয়।') }, source: MY_EMGS_GRADUATE_PASS },
    { id: 'public-tuition', kind: 'estimate', status: 'partly-verified', value: { min: 18709, max: 18709, unit: 'RM/year example (UM BSc Biochemistry international with 6% SST; programme-specific)', text: b('UM Biochemistry example about RM 18,709/year with SST — one programme, not a national figure.', 'UM Biochemistry উদাহরণ SST-সহ বছরে প্রায় RM 18,709 — একটি programme, জাতীয় অঙ্ক নয়।') }, source: MY_UM_BIOCHEM },
  ],
};
