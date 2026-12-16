import type { Bilingual, SourceRef } from '@/lib/models';
import type { CountryGuide, DegreeGuide, GuideAnswer, GuideCost, GuideDocument, GuideKind, GuideStatus } from '@/lib/abroad/guides';
import {
  CZ_CTU_ENTRANCE,
  CZ_CTU_FEL_TUITION,
  CZ_CTU_FIT_BACHELOR,
  CZ_CUNI_APPLY,
  CZ_CUNI_TUITION,
  CZ_IPC_FUNDS,
  CZ_IPC_INSURANCE,
  CZ_IPC_JOBSEEK,
  CZ_IPC_LT_PERMIT,
  CZ_IPC_FAMILY,
  CZ_IPC_LT_VISA,
  CZ_MSMT_GUIDELINES,
  CZ_MUNI_FSS_ENGLISH,
  CZ_MSMT_RECOGNITION,
  CZ_MSMT_SCHOLARSHIPS,
  CZ_MUNI_APPLY,
  CZ_MUNI_RECOGNITION,
  CZ_MUNI_TUITION,
  CZ_MZV_DHAKA_HONORARY,
  CZ_MZV_FAMILY,
  CZ_MZV_NEWDELHI_BOOKING,
  CZ_MZV_NEWDELHI_JURISDICTION,
  CZ_MZV_NEWDELHI_LT,
  CZ_STUDYIN_HE,
  CZ_MUNI_LIFE,
  CZ_CTU_LIFE,
  CZ_IPC_FREE_ACCESS,
  CZ_IPC_CHANGE_PURPOSE,
  CZ_MZV_SCHOLARSHIP_BD,
  CZ_READ,
  CZ_STUDYIN_VISAS,
  CZ_STUDYIN_WORK,
} from './cz-sources';

/**
 * Czech Republic reading guide, researched on its own from Czech official
 * sources (the Ministry of the Interior\'s Information Portal for Foreigners
 * — ipc.gov.cz, the Ministry of Foreign Affairs — mzv.gov.cz, the Ministry
 * of Education, Youth and Sports — msmt.gov.cz, the government-backed Study
 * in Czechia portal — studyin.gov.cz, and university pages). Nothing is
 * taken from another country\'s guide. Amounts stay in Czech korunas (CZK)
 * or euros exactly as each source states them and are never converted. It
 * covers English-taught programmes for non-EU/EEA (Bangladeshi) students;
 * the Czech Republic is an EU/Schengen member, so EU/EEA/Switzerland
 * citizens follow a separate, much lighter route noted where relevant.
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
  'Czech public universities are not identical: each one, and often each faculty, sets its own English-taught programmes, tuition fee, deadline and entrance test. Always check the exact programme on the university\'s (or faculty\'s) own admissions page.',
  'Czech-এর public university-গুলো একরকম না: প্রতিটি university, আর প্রায়ই প্রতিটি faculty, নিজের ইংরেজি-মাধ্যম programme, tuition fee, deadline আর entrance test ঠিক করে। প্রতিটি programme-এর জন্য university-র (বা faculty-র) নিজের admissions page অবশ্যই দেখে নিন।',
);

// ------------------------------------------------------------------ shared answers

const visa = (id: string) =>
  qa(
    id,
    b('What do you need for a Czech student visa or residence permit?', 'Czech student visa বা residence permit-এর জন্য কী কী লাগে?'),
    [
      b(
        'Non-EU/EEA students coming for more than 90 days apply for a long-term visa for the purpose of studies (valid up to 1 year, consular fee CZK 2,500, decided within 60 days) at a Czech embassy or consulate, or apply directly for a long-term residence permit for the purpose of studies instead. Which is safer for a multi-year degree? The New Delhi Embassy says a long-stay visa is primarily for several months and a residence permit primarily for several years; a visa (with extensions) lasts at most 1 year in total, after which you must switch to a residence permit, while a study residence permit can usually be extended repeatedly for up to 2 years at a time. Two later rights also turn on holding a residence permit, not just a visa: family reunification (sponsor with a long-term/permanent permit + 15 months in Czechia) and the 9-month post-study job-seeking permit (for study residence-permit holders). So for a bachelor\'s/master\'s lasting over a year, the safer path is to ask New Delhi and your university in writing, before registering, whether you can lodge the residence-permit application directly in your slot — do not choose the visa by default and discover the conversion later. Either way you need: a completed application form, a valid passport, a passport photo, an acceptance letter or confirmation of studies/enrolment from your university, proof of accommodation, proof of funds for your stay, valid travel/comprehensive medical insurance, and (for citizens 15 or older) a document similar to a criminal record certificate issued by your home country.',
        'যারা ৯০ দিনের বেশি Czechia-তে আসবেন, তাদের জন্য EU/EEA-র বাইরের student-রা পড়ার জন্য একটি long-term visa-এর আবেদন করেন (সর্বোচ্চ ১ বছর বৈধ, consular fee CZK 2,500, ৬০ দিনের মধ্যে সিদ্ধান্ত) Czech embassy বা consulate-এ, বা তার বদলে সরাসরি পড়ার জন্য long-term residence permit-এর আবেদন করতে পারেন। বহু বছরের degree-র জন্য কোনটা নিরাপদ? New Delhi Embassy বলে long-stay visa মূলত কয়েক মাসের জন্য আর residence permit মূলত কয়েক বছরের জন্য; visa (extension সহ) সর্বোচ্চ মোট ১ বছর, তারপর residence permit-এ যেতে হয়, আর study residence permit সাধারণত একবারে ২ বছর পর্যন্ত বারবার extend করা যায়। পরের দুটি অধিকারও শুধু visa নয়, residence permit থাকার উপর নির্ভর করে: family reunification (sponsor-এর long-term/permanent permit + Czechia-তে ১৫ মাস) আর পড়া শেষের ৯-মাসের job-seeking permit (study residence-permit ধারীদের জন্য)। তাই এক বছরের বেশি bachelor\'s/master\'s হলে নিরাপদ পথ: register করার আগে New Delhi ও university-কে লিখিতভাবে জিজ্ঞাসা করুন আপনার slot-এ সরাসরি residence-permit আবেদন জমা দেওয়া যায় কিনা — default হিসেবে visa বেছে পরে conversion আবিষ্কার করবেন না। যেটাই হোক লাগে: পূর্ণ করা application form, valid passport, passport photo, university-র acceptance letter বা confirmation of studies/enrolment, থাকার জায়গার প্রমাণ, থাকার সময়ের টাকার প্রমাণ, valid travel/comprehensive medical insurance, আর (১৫ বছর বা তার বেশি বয়সের নাগরিকদের জন্য) নিজ দেশের ইস্যু করা অপরাধমুক্ত থাকার সনদের মতো document।',
      ),
      b(
        'Where does a Bangladeshi applicant lodge it? Not in Dhaka and not at VFS on the official pages read: the Embassy of the Czech Republic in New Delhi has territorial jurisdiction over Bangladesh, and its study-visa page is expressly for citizens of Bangladesh (among others) booking registration slots to submit long-term visa / residence-permit applications for study in New Delhi. Dhaka has only an Honorary Consulate. Registration is in limited windows — for January–March 2027 submission the window was 7 December 2026, repeated 9 December 2026 (11:00–17:00 Indian time), both already past on 14 December 2026; the page says further 2027 registration periods follow, but the exact dates were not readable in the page text fetched, so do not guess them. You now: (1) ask your university in writing whether it will nominate you for the Student Facilitation Programme (Režim Student); (2) email the New Delhi consular section (newdelhi.consulate@mzv.gov.cz) asking exactly: the next registration date for Bangladeshi study applicants, how to register, how the CZK 2,500 fee is paid (cash/card/transfer and in which currency), and whether your slot accepts a residence-permit application directly; submission itself is in person at the Embassy in New Delhi with a prior booked appointment, on its official page. (3) budget for travel to India — no official page read promised a Dhaka/VFS submission route. Document formalities for Bangladesh (New Delhi page): originals or official copies, plus copies of everything; all documents in Czech with officially certified translation (bank statements may be accepted without Czech translation); foreign public documents from Bangladesh need superlegalisation (not apostille), provided by the Czech Embassy; required documents must not be older than 180 days except travel document and a current photo; the criminal-record extract must come from your country of citizenship and from any state where you lived over 6 months in total in the last 3 years. Before ordering translations, get the Embassy\'s written list for your exact documents and the superlegalisation fee/order — pay a translator only after checking the translator is currently authorised (the Embassy warns some authorisations ended 1 January 2026). Incomplete applications cannot be accepted.',
        'Bangladesh-এর আবেদনকারী কোথায় জমা দেবেন? পড়া অফিসিয়াল পেজ অনুযায়ী Dhaka-তে নয়, VFS-এও নয়: Bangladesh-এর territorial jurisdiction New Delhi-তে Czech Republic-এর Embassy-র, আর তাদের study-visa পেজ স্পষ্টভাবে Bangladesh-এর (অন্যান্যদের সঙ্গে) নাগরিকদের জন্য — New Delhi-তে পড়ার long-term visa / residence permit জমার registration slot বুক করার জন্য। Dhaka-তে আছে শুধু একটি Honorary Consulate। Registration সীমিত সময়ের জানালায় হয় — January–March 2027-এ জমার জন্য জানালা ছিল ৭ December 2026, আবার ৯ December 2026 (ভারতীয় সময় 11:00–17:00), দুটোই ১৪ December 2026-এর আগেই শেষ; পেজে বলা আছে 2027-এ আরও registration সময় আসবে, কিন্তু আনা পেজের লেখায় সঠিক তারিখ পড়া যায়নি, তাই অনুমান করবেন না। আপনি এখন: (১) university-কে লিখিতভাবে জিজ্ঞাসা করুন তারা আপনাকে Student Facilitation Programme (Režim Student)-এর জন্য নমিনেট করবে কিনা; (২) New Delhi consular section-এ (newdelhi.consulate@mzv.gov.cz) হুবহু জিজ্ঞাসা করুন: Bangladesh-এর study আবেদনকারীদের পরের registration তারিখ, কীভাবে register করতে হয়, CZK 2,500 fee কীভাবে দিতে হয় (cash/card/transfer, কোন currency-তে), আর আপনার slot-এ সরাসরি residence-permit আবেদন নেওয়া হয় কিনা; জমা নিজে অফিসিয়াল পেজ অনুযায়ী আগের booked appointment নিয়ে New Delhi Embassy-তে সশরীরে। (৩) ভারতে যাওয়ার খরচ বাজেটে রাখুন — পড়া কোনো অফিসিয়াল পেজ Dhaka/VFS জমার পথের প্রতিশ্রুতি দেয়নি। Bangladesh-এর জন্য document formalities (New Delhi পেজ): original বা official copy, সঙ্গে সবকিছুর copy; সব document Czech ভাষায় officially certified translation সহ (bank statement Czech translation ছাড়া গ্রহণ হতে পারে); Bangladesh-এর foreign public document-এ superlegalisation লাগে (apostille নয়), যা Czech Embassy দেয়; প্রয়োজনীয় document ১৮০ দিনের বেশি পুরনো হতে পারে না, travel document আর বর্তমান ছবি বাদে; অপরাধমুক্ত সনদ নিজ নাগরিকত্বের দেশ থেকে আর গত ৩ বছরে মোট ৬ মাসের বেশি থেকেছেন এমন প্রতিটি দেশ থেকে লাগে। Translation তোলার আগে আপনার ঠিক document-গুলোর জন্য Embassy-র লিখিত তালিকা আর superlegalisation fee/ক্রম নিন — translator বর্তমানে authorised কিনা যাচাই করেই টাকা দিন (Embassy সতর্ক করেছে কিছু authorisation ১ January 2026-এ শেষ হয়েছে)। অসম্পূর্ণ আবেদন গ্রহণ করা যায় না।',
      ),
      b(
        'EU/EEA/Switzerland citizens do not need a visa at all: enter with a valid passport or national ID card, and if you plan to stay longer than 30 days, register your place of residence with the Foreign Police within 30 working days of arrival (your dormitory may do this for you). Non-EU students must register with the Foreign Police within 3 business days of arriving in the Czech Republic.',
        'EU/EEA/Switzerland-এর নাগরিকদের visa-র কোনো প্রয়োজনই নেই: valid passport বা national ID card দিয়ে ঢুকুন, আর ৩০ দিনের বেশি থাকার পরিকল্পনা হলে পৌঁছানোর ৩০ কর্মদিনের মধ্যে Foreign Police-এর কাছে থাকার জায়গা register করুন (আপনার dormitory এটা করে দিতে পারে)। Non-EU student-দের Czech Republic-এ পৌঁছানোর ৩ কর্মদিনের মধ্যে Foreign Police-এর কাছে register করতে হয়।',
      ),
    ],
    [CZ_IPC_LT_VISA, CZ_IPC_LT_PERMIT, CZ_STUDYIN_VISAS, CZ_MZV_NEWDELHI_BOOKING, CZ_MZV_NEWDELHI_JURISDICTION, CZ_MZV_DHAKA_HONORARY, CZ_MZV_NEWDELHI_LT],
    { allDegrees: true },
  );

const extension = (id: string) =>
  qa(
    id,
    b('What happens when your visa or permit is about to expire?', 'Visa বা permit-এর মেয়াদ শেষ হওয়ার কাছাকাছি হলে কী হয়?'),
    [
      b(
        'A long-term visa (including extensions) can be valid for a maximum of 1 year in total. If you want to stay longer, you must apply for a long-term residence permit instead; once on a residence permit for studies, Study in Czechia states you can usually extend it repeatedly for up to 2 years at a time as long as you continue in an accredited university programme (a language or preparatory course permit can usually be extended only once). The exact extension rules depend on your specific permit, so always check the official portal before your current one expires.',
        'একটি long-term visa (extension সহ) সর্বোচ্চ মোট ১ বছর বৈধ হতে পারে। আরও বেশি দিন থাকতে চাইলে এর বদলে long-term residence permit-এর আবেদন করতে হয়; পড়ার জন্য residence permit হয়ে গেলে, Study in Czechia বলে সাধারণত accredited university programme-এ থাকলে একবারে ২ বছর পর্যন্ত বারবার extend করা যায় (language বা preparatory course-এর permit সাধারণত একবারই extend করা যায়)। সঠিক extension নিয়ম আপনার নির্দিষ্ট permit-এর উপর নির্ভর করে, তাই বর্তমান permit শেষ হওয়ার আগে অবশ্যই official portal দেখুন।',
      ),
    ],
    [CZ_IPC_LT_VISA, CZ_STUDYIN_VISAS],
    { allDegrees: true, status: 'partly-verified' },
  );

const funds = (id: string) =>
  qa(
    id,
    b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'),
    [
      b(
        'The formula is tied to the Czech existential (subsistence) minimum — in Czech existenční minimum — CZK 3,130 a month since 1 January 2023 on the Ministry page read on 14 December 2026. Do not confuse it with the separate, higher living minimum (životní minimum) used for some family/income tests; for this student proof the Ministry CZK 3,130 figure is the one to use: you must prove funds of 15 times the subsistence minimum, plus 2 times the subsistence minimum for every further whole month of your stay beyond the first. For a one-year stay (1 September–31 August) that works out to CZK 115,810 (15 × 3,130 + 11 × 2 × 3,130); for six months it is CZK 78,250. This is money you must show, not a fee you pay — but you still need real living money in addition to tuition (see the first-year estimate in the cost answer). If you are applying for a residence permit for studies specifically, you may instead submit a commitment from your university or a public authority covering the subsistence minimum for 1 month, topped up with your own funds for the difference (capped at 6 times the subsistence minimum), or proof that the receiving institution covers all costs of your stay.',
        'এই হিসাব Czech existential (subsistence) minimum-এর — Czech ভাষায় existenční minimum — সাথে যুক্ত: ১৪ December 2026-এ পড়া Ministry পেজ অনুযায়ী ১ January 2023 থেকে মাসে CZK 3,130। এটাকে আলাদা, বেশি living minimum (životní minimum)-এর সঙ্গে গুলিয়ে ফেলবেন না, যা কিছু পরিবার/আয়ের পরীক্ষায় ব্যবহার হয়; এই student প্রমাণের জন্য Ministry-র CZK 3,130 সংখ্যাটাই ব্যবহার করবেন: প্রমাণ করতে হয় subsistence minimum-এর 15 গুণ টাকা, সাথে প্রথম মাসের পরে থাকার প্রতিটি পূর্ণ মাসের জন্য subsistence minimum-এর 2 গুণ। এক বছরের থাকার জন্য (১ September–৩১ August) এটা হয় CZK 115,810 (15 × 3,130 + 11 × 2 × 3,130); ছয় মাসের জন্য CZK 78,250। এটা দেখানোর টাকা, দেওয়ার fee নয় — কিন্তু tuition-এর বাইরে আসল থাকা-খাওয়ার টাকাও লাগবে (খরচের উত্তরে প্রথম বছরের estimate দেখুন)। নির্দিষ্টভাবে পড়ার residence permit-এর আবেদন করলে, এর বদলে university বা কোনো public authority-র ১ মাসের subsistence minimum কভার করার commitment দিতে পারেন, বাকি অংশ নিজের টাকা দিয়ে পূরণ করে (সর্বোচ্চ subsistence minimum-এর 6 গুণ পর্যন্ত), বা প্রমাণ দিতে পারেন যে গ্রহণকারী প্রতিষ্ঠান থাকার সব খরচ কভার করবে।',
      ),
      b(
        'Practical proof rules (Ministry page): a statement from an account held in your name at a bank/financial institution, showing the required amount is at your disposal during your stay; if that is not clear you may be asked for a valid internationally recognised payment card for that account, or another proof that the amount is at your disposal / stay costs are covered. A parent/sponsor account in someone else\'s name is not stated as accepted — the safe path is the money in your own name, unless New Delhi confirms a sponsor form in writing before you register. No minimum holding period or statement-history length is stated on the page read, and documents generally must not be older than 180 days; do not invent a 3- or 6-month rule, but ask the Embassy in writing: (1) must the account be solely in my name, (2) how recent must the statement be and must it show history, (3) which currencies/banks are accepted, (4) is tuition shown separately from the CZK 115,810 or must tuition already be paid? The formula itself does not add tuition, so budget tuition separately until the university/Embassy confirms otherwise in writing. Worked first-year totals are in the FAQ cost answer and each degree tuition answer.',
        'ব্যবহারিক প্রমাণের নিয়ম (Ministry পেজ): bank/financial institution-এ আপনার নিজের নামে থাকা account-এর statement, যাতে দেখা যায় থাকার সময় প্রয়োজনীয় টাকা আপনার হাতে আছে; স্পষ্ট না হলে ওই account-এর valid internationally recognised payment card, বা টাকা আপনার হাতে আছে / থাকার খরচ কভার — এমন অন্য প্রমাণ চাইতে পারে। অন্য কারো নামে বাবা-মা/sponsor account গ্রহণযোগ্য বলা হয়নি — নিরাপদ পথ টাকা নিজের নামে রাখা, যদি না register করার আগে New Delhi sponsor-এর ধরন লিখিতভাবে নিশ্চিত করে। পড়া পেজে ন্যূনতম কতদিন টাকা রাখতে হবে বা statement history কতদিনের, বলা নেই, আর document সাধারণত ১৮০ দিনের বেশি পুরনো হতে পারে না; ৩ বা ৬ মাসের নিয়ম বানাবেন না, বরং Embassy-কে লিখিতভাবে জিজ্ঞাসা করুন: (১) account শুধু আমার নামেই হতে হবে কিনা, (২) statement কত সাম্প্রতিক ও history লাগবে কিনা, (৩) কোন currency/bank গ্রহণযোগ্য, (৪) tuition CZK 115,810-এর বাইরে আলাদা দেখাতে হবে নাকি আগেই পরিশোধ থাকতে হবে? Formula নিজে tuition যোগ করে না, তাই university/Embassy লিখিতভাবে অন্যরকম না বললে tuition উপরে বাজেট করুন। প্রথম বছরের হিসাব FAQ-র খরচ উত্তরে আর প্রতিটি degree-র tuition উত্তরে আছে।',
      ),
    ],
    [CZ_IPC_FUNDS],
    { allDegrees: true },
  );

const insurance = (id: string) =>
  qa(
    id,
    b('What insurance do you need?', 'কী insurance লাগে?'),
    [
      b(
        'Since 20 September 2023 you can arrange your comprehensive travel and medical insurance with any insurance company authorised to provide it in the Czech Republic. The agreed coverage limit per insured event must be at least EUR 400,000, with no cost sharing by you. If you apply at an embassy abroad, you must show either insurance covering urgent and necessary care for your first 90 days plus a separate agreement for comprehensive insurance for the rest of your stay, or one policy covering the whole stay, before you can collect your visa. The EUR 400,000 is the coverage limit, not the price: no official page read states the premium, which depends on the insurer and your age/health — no official premium or authorised-insurer list was found on the pages read, so: (1) ask your university and New Delhi Embassy in writing which insurers/certificates they accept, (2) get at least two written quotes stating EUR 400,000 per event, no cost sharing, comprehensive cover, exact start/end dates and refund terms if the visa is refused, (3) pay only after the Embassy/university confirms that insurer and wording in writing; do not pay an agent who cannot show Czech authorisation. You do not need to submit a separate certificate if you are already in the Czech public health insurance system or your care is covered under an international agreement (for example Erasmus+ or Fulbright).',
        '২০ September 2023 থেকে Czech Republic-এ insurance দেওয়ার অনুমোদিত যে কোনো insurance company-র কাছে আপনার comprehensive travel আর medical insurance ঠিক করা যায়। প্রতি insured event-এ সম্মত coverage limit অন্তত EUR 400,000 হতে হবে, আপনার কোনো cost sharing ছাড়া। বিদেশে embassy-তে আবেদন করলে, visa সংগ্রহের আগে আপনাকে দেখাতে হবে প্রথম ৯০ দিনের জন্য urgent আর necessary care কভার করা insurance সাথে বাকি সময়ের জন্য আলাদা comprehensive insurance agreement, বা পুরো থাকার সময় কভার করা একটি policy। EUR 400,000 হলো coverage-এর সীমা, দাম নয়: পড়া কোনো অফিসিয়াল পেজ premium বলে না, যা insurer আর আপনার বয়স/স্বাস্থ্যের উপর নির্ভর করে — পড়া পেজে অফিসিয়াল premium বা অনুমোদিত insurer-এর তালিকা পাওয়া যায়নি, তাই: (১) university ও New Delhi Embassy-কে লিখিতভাবে জিজ্ঞাসা করুন কোন insurer/certificate তারা গ্রহণ করে, (২) অন্তত দুটি লিখিত quote নিন যেখানে EUR 400,000/event, cost sharing নেই, comprehensive cover, সঠিক শুরু/শেষ তারিখ আর visa refuse হলে refund শর্ত লেখা থাকে, (৩) Embassy/university ওই insurer ও wording লিখিতভাবে নিশ্চিত করার পরেই টাকা দিন; যে agent Czech authorisation দেখাতে পারে না তাকে টাকা দেবেন না। আপনি যদি আগে থেকেই Czech public health insurance system-এ থাকেন বা কোনো international agreement (যেমন Erasmus+ বা Fulbright) এর অধীনে আপনার চিকিৎসা কভার হয়, তাহলে আলাদা certificate জমা দিতে হয় না।',
      ),
    ],
    [CZ_IPC_INSURANCE],
    { allDegrees: true },
  );

const work = (id: string) =>
  qa(
    id,
    b('Can you work while studying in the Czech Republic?', 'Czech Republic-এ পড়ার পাশাপাশি কাজ করা যায়?'),
    [
      b(
        'Yes, in most cases. EU/EEA/Switzerland citizens have the same access to the labour market as Czech citizens and need no work permit. A non-EU student on a full-time, university-accredited programme does not need a separate work authorisation for a specific job either (your employer must still report the employment); exchange or short-stay students instead fall under narrower exceptions (for example, under-26s working no more than 7 consecutive days or 30 days in total per calendar year without a permit). The 300-hour / 20-hour figures below are limits of those contract types, not a student-visa hour cap stated on the official page; your main purpose must remain study. A full employment contract is not ruled out by the free-access rule for full-time accredited students (employer reporting still applies); DPP/DPČ are simply the common student forms. Students often work under an Agreement on Work Performance (DPP, up to 300 hours a year for one employer) or an Agreement on Work Activity (DPČ, up to an average of 20 hours a week) rather than a full employment contract; the national minimum wage was CZK 134.40 an hour / CZK 22,400 a month as of May 2026.',
        'হ্যাঁ, বেশিরভাগ ক্ষেত্রে। EU/EEA/Switzerland-এর নাগরিকদের Czech নাগরিকদের মতোই labour market-এ প্রবেশাধিকার আছে আর কোনো work permit লাগে না। Full-time, university-accredited programme-এর non-EU student-দেরও নির্দিষ্ট কাজের জন্য আলাদা work authorisation লাগে না (তবে employer-কে employment report করতে হয়); exchange বা short-stay student-দের জন্য আলাদা, আরও সংকীর্ণ ব্যতিক্রম আছে (যেমন ২৬ বছরের কম বয়সীরা permit ছাড়া একাধারে ৭ দিন বা বছরে মোট ৩০ দিন পর্যন্ত কাজ করতে পারেন)। নিচের ৩০০ ঘণ্টা / ২০ ঘণ্টার সংখ্যা ওই contract ধরনের সীমা, অফিসিয়াল পেজে বলা student-visa ঘণ্টার সীমা নয়; আপনার মূল উদ্দেশ্য পড়াই থাকতে হবে। Full-time accredited student-দের free-access নিয়মে পূর্ণ employment contract নিষেধ বলা হয়নি (employer reporting তবু লাগে); DPP/DPČ শুধু সাধারণ student ধরন। Student-রা প্রায়ই Agreement on Work Performance (DPP, এক employer-এর জন্য বছরে ৩০০ ঘণ্টা পর্যন্ত) বা Agreement on Work Activity (DPČ, সপ্তাহে গড়ে ২০ ঘণ্টা পর্যন্ত) ব্যবহার করে কাজ করেন; May 2026-এর হিসাবে জাতীয় minimum wage ছিল ঘণ্টায় CZK 134.40 / মাসে CZK 22,400।',
      ),
    ],
    [CZ_STUDYIN_WORK],
    { allDegrees: true, status: 'partly-verified' },
  );

const after = (id: string) =>
  qa(
    id,
    b('Can you stay in the Czech Republic after graduating?', 'পড়া শেষে Czech Republic-এ থাকা যায়?'),
    [
      b(
        'Yes: if you completed a university-accredited study programme on a residence permit for studies (or completed scientific research on a research permit), you can apply for a long-term residence permit for the purpose of seeking employment or starting a business. It is valid for up to 9 months with no possibility of extension, costs a CZK 2,500 administrative fee, is decided within 60 days, and must be applied for in person at a Ministry of the Interior office before your current permit expires. While you hold it you have free access to the labour market with no limitations. Important: if you only ever held a long-term visa and never converted to a study residence permit, this 9-month permit is not stated for you — convert before you finish (see extension answer). If you find a job, the next step before your current permit ends is an employee card (or this job-seeking permit first); the Ministry free-access page names both routes and says graduates who completed university education in Czechia have free labour-market access, but the exact employee-card documents/fee must be checked on ipc.gov.cz at that time — do not let the 9 months expire without filing.',
        'হ্যাঁ: পড়ার residence permit-এ university-accredited study programme শেষ করলে (বা research permit-এ scientific research শেষ করলে), চাকরি খোঁজা বা ব্যবসা শুরুর জন্য long-term residence permit-এর আবেদন করা যায়। এটা সর্বোচ্চ ৯ মাস বৈধ, extend করা যায় না, CZK 2,500 administrative fee লাগে, ৬০ দিনের মধ্যে সিদ্ধান্ত হয়, আর বর্তমান permit শেষ হওয়ার আগে Ministry of the Interior-এর office-এ সশরীরে আবেদন করতে হয়। এটা থাকা অবস্থায় labour market-এ কোনো সীমা ছাড়াই পূর্ণ প্রবেশাধিকার থাকে। গুরুত্বপূর্ণ: শুধু long-term visa থাকলে আর study residence permit-এ কখনো না গেলে এই ৯-মাসের permit আপনার জন্য বলা হয়নি — পড়া শেষের আগেই convert করুন (extension উত্তর দেখুন)। চাকরি পেলে বর্তমান permit শেষের আগে পরের ধাপ employee card (বা আগে এই job-seeking permit); Ministry-র free-access পেজ দুটি পথই বলে আর Czechia-তে university শেষ করা graduate-দের free labour-market access আছে বলে, কিন্তু employee card-এর সঠিক document/fee তখন ipc.gov.cz-তে দেখতে হবে — আবেদন না করে ৯ মাস শেষ হতে দেবেন না।',
      ),
    ],
    [CZ_IPC_JOBSEEK, CZ_STUDYIN_WORK, CZ_IPC_FREE_ACCESS, CZ_IPC_CHANGE_PURPOSE],
    { allDegrees: true },
  );

const scholarships = (id: string) =>
  qa(
    id,
    b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'),
    [
      b(
        'Yes: the Government of the Czech Republic\'s scholarship for developing countries, run by the Ministry of Education, Youth and Sports with the Ministry of Foreign Affairs, names Bangladesh among its eligible countries for the 2027/2028 academic year (alongside Bosnia and Herzegovina, Georgia, Ukraine, Belarus, Ethiopia, Gabon, Mauritania, Zambia, Cambodia, Palestine, Guatemala and Honduras). It covers the standard length of full-time study at selected English-taught follow-up master\'s (2-year) and doctoral (3–4-year) programmes at Czech public universities, open to applicants from all eligible countries; a master\'s applicant must already hold a bachelor\'s degree, a doctoral applicant a master\'s degree, and every applicant for an English-medium programme must sit an online English entrance test as part of the application. The Embassy of the Czech Republic in New Delhi confirmed the scholarship is open to Bangladeshi students for Master\'s and Doctoral study in the 2027/2028 academic year, with the online application period running until 30 September 2026. There is no legal entitlement to the award, and it is not open to Czech or EU citizens or anyone already holding Czech permanent residence. It is not a bachelor scholarship. The 2026 Guidelines state the monthly amount currently at CZK 16,000 for follow-up master students and CZK 24,960 for doctoral students (the amount in your award Decision is what counts; accommodation, food and transport are paid from it). Tuition warning: the 2026 Guidelines say the monthly scholarship is intended to cover necessary staying/studying costs and that accommodation, food and transport are paid from it, but the text read does not state in so many words that English-programme tuition is waived or paid separately to the university. Do not assume either way: before accepting, get in writing from the Ministry/DZS and the university (1) the exact tuition for your selected programme, (2) who pays it — you from the monthly amount, the university waiving it, or the Ministry paying the university, (3) any other fees you must pay. Apply through the studyin.gov.cz portal (Foreign Development Cooperation call / Submit Application after registration); the overview of selected English programmes is on the Ministry scholarship page — only programmes on that call list count. The application is complete only after the motivation letter and mandatory tests; the Embassy then interviews selected applicants, and for 2027/2028 decisions were due through the Embassy by end of June 2027. Travel to Czechia and back is at your own (or nominating party\'s) cost. If awarded, the scholarship Decision replaces the purpose, funds and travel-insurance documents for the visa/permit application. Note the timing: the 2027/2028 application window (21 August–30 September 2026) had already closed by 14 December 2026 — if you missed it, the next call date is not confirmed in the pages read — check the Ministry page regularly from mid-2027, prepare documents/English test in advance, and confirm dates, country list and selected programmes rather than assuming Bangladesh stays eligible or the same August–September window repeats.',
        'হ্যাঁ: Czech Republic সরকারের developing countries-এর জন্য scholarship, Ministry of Education, Youth and Sports আর Ministry of Foreign Affairs একসাথে চালায়, 2027/2028 শিক্ষাবর্ষের জন্য যোগ্য দেশের তালিকায় Bangladesh-কে রাখে (সাথে Bosnia and Herzegovina, Georgia, Ukraine, Belarus, Ethiopia, Gabon, Mauritania, Zambia, Cambodia, Palestine, Guatemala আর Honduras)। এটা Czech public university-তে নির্বাচিত ইংরেজি-মাধ্যম follow-up master\'s (২ বছর) আর doctoral (৩–৪ বছর) programme-এ full-time পড়ার পুরো স্বাভাবিক সময় কভার করে, সব যোগ্য দেশের আবেদনকারীদের জন্য খোলা; master\'s আবেদনকারীর বাধ্যতামূলক bachelor\'s degree থাকতে হবে, doctoral আবেদনকারীর master\'s degree, আর ইংরেজি-মাধ্যম programme-এর প্রতিটি আবেদনকারীকে আবেদনের অংশ হিসেবে একটি online English entrance test দিতে হয়। New Delhi-তে Czech Republic-এর Embassy নিশ্চিত করেছে যে এই scholarship 2027/2028 শিক্ষাবর্ষে Master\'s আর Doctoral পড়ার জন্য Bangladesh-এর student-দের জন্য খোলা, online আবেদনের সময় ৩০ September 2026 পর্যন্ত। এতে কোনো আইনি অধিকার নেই, আর এটা Czech বা EU নাগরিক বা Czech permanent residence থাকা কারো জন্য খোলা নয়। এটা bachelor scholarship নয়। 2026 Guidelines অনুযায়ী মাসিক অঙ্ক বর্তমানে follow-up master\'s student-দের জন্য CZK 16,000 আর doctoral student-দের জন্য CZK 24,960 (আপনার award Decision-এর অঙ্কটাই আসল; থাকা, খাওয়া আর যাতায়াত এখান থেকেই দিতে হয়)। Tuition সতর্কতা: 2026 Guidelines বলে মাসিক scholarship থাকা/পড়ার প্রয়োজনীয় খরচ কভার করার জন্য আর থাকা, খাওয়া, যাতায়াত এখান থেকে দিতে হয়, কিন্তু পড়া লেখায় স্পষ্ট কথায় বলা নেই ইংরেজি programme-এর tuition মাফ হয় নাকি university-কে আলাদা পরিশোধ হয়। কোনোটাই ধরে নেবেন না: গ্রহণের আগে Ministry/DZS ও university-র কাছে লিখিতভাবে নিন (১) নির্বাচিত programme-এর সঠিক tuition, (২) কে দেয় — মাসিক টাকা থেকে আপনি, university মাফ করে, নাকি Ministry university-কে দেয়, (৩) আর কোন fee আপনাকে দিতে হবে। আবেদন studyin.gov.cz portal-এ (Foreign Development Cooperation call / register-এর পর Submit Application); নির্বাচিত ইংরেজি programme-এর তালিকা Ministry scholarship পেজে — শুধু ওই call-এর তালিকার programme-ই চলবে। Motivation letter ও বাধ্যতামূলক test শেষ হলেই আবেদন সম্পূর্ণ; তারপর Embassy নির্বাচিতদের interview নেয়, আর 2027/2028-এর সিদ্ধান্ত Embassy দিয়ে June 2027-এর শেষে দেওয়ার কথা। Czechia যাওয়া-আসা নিজের (বা nominating party-র) খরচে। পেলে scholarship Decision visa/permit আবেদনে purpose, funds ও travel-insurance document-এর বদলে চলে। সময়টা খেয়াল করুন: 2027/2028 আবেদনের জানালা (২১ August–৩০ September 2026) ১৪ December 2026-এর আগেই বন্ধ হয়ে গেছে — মিস করে থাকলে পরের call-এর তারিখ পড়া পেজে নিশ্চিত নয় — 2027-এর মাঝামাঝি থেকে Ministry পেজ নিয়মিত দেখুন, document/English test আগে প্রস্তুত রাখুন, আর Bangladesh যোগ্য থাকবে বা একই August–September জানালা ফিরবে ধরে না নিয়ে তারিখ, দেশের তালিকা ও নির্বাচিত programme নিশ্চিত করুন।',
      ),
    ],
    [CZ_MSMT_SCHOLARSHIPS, CZ_MSMT_GUIDELINES, CZ_MZV_SCHOLARSHIP_BD],
  );

const apply = (id: string) =>
  qa(
    id,
    b('When and how do you apply?', 'কখন আর কীভাবে আবেদন করবেন?'),
    [
      b(
        'There is no single national joint application: most Czech public universities (Charles University, for example, has 17 independent faculties and no central admission office) run their own online application, their own deadline, their own application fee and their own entrance requirements per faculty and programme. Once admitted, you receive a letter of acceptance (and, for the government scholarship route, a scholarship decision) that you use for your visa or residence-permit application. Some Czech universities nominate eligible non-EU students for the Student Facilitation Programme ("Režim Student"), which gets you a faster embassy appointment — you cannot apply for it yourself; your university nominates you.',
        'কোনো একক জাতীয় joint application নেই: Czech-এর অধিকাংশ public university (যেমন Charles University-র ১৭টি independent faculty আছে আর কোনো central admission office নেই) নিজস্ব online application, নিজস্ব deadline, নিজস্ব application fee আর প্রতিটি faculty আর programme অনুযায়ী নিজস্ব ভর্তির শর্ত চালায়। ভর্তি হলে, আপনি letter of acceptance পান (আর সরকারি scholarship route-এ, একটি scholarship decision) যা visa বা residence-permit আবেদনে ব্যবহার করবেন। কিছু Czech university যোগ্য non-EU student-দের Student Facilitation Programme ("Režim Student")-এর জন্য নমিনেট করে, যা embassy-তে দ্রুত appointment পাইয়ে দেয় — নিজে এর আবেদন করা যায় না; university আপনাকে নমিনেট করে।',
      ),
      b(
        'Usable timeline (examples, not a national deadline): Study in Czechia says the academic year usually has a winter semester starting in October and a summer semester in February, application deadlines are usually end of February/March, and entrance exams mostly June–September. Masaryk University instead says its academic year starts in September (some faculties February) with faculty deadlines such as Science 28 February, Education 31 March, Arts/Economics/Informatics 30 April for September intake and Social Studies 15 May — both are official, so your programme start date governs. CTU FIT 2027 example: apply 1 January–31 March 2027, SCIO online dates 30 January/20 February/20 March/24 April 2027 or Prague maths test 12 May 2027, enrolment registration 30 June–15 September 2027. Because New Delhi study registration is in limited windows and the visa decision takes 60 days, start 12 months before intake, apply to universities at the opening of their window (Masaryk Arts even advises visa-needing applicants to apply by 28 February), and email New Delhi about registration as soon as you have admission — missing a registration window can cost a whole intake.',
        'ব্যবহারযোগ্য timeline (উদাহরণ, জাতীয় deadline নয়): Study in Czechia বলে শিক্ষাবর্ষে সাধারণত October-এ winter semester আর February-তে summer semester, আবেদনের deadline সাধারণত February-র শেষ/March, entrance exam বেশিরভাগ June–September। Masaryk University আবার বলে তাদের শিক্ষাবর্ষ September-এ শুরু (কিছু faculty February) আর faculty deadline যেমন Science ২৮ February, Education ৩১ March, Arts/Economics/Informatics September intake-এ ৩০ April, Social Studies ১৫ May — দুটোই অফিসিয়াল, তাই আপনার programme-এর শুরুর তারিখই আসল। CTU FIT 2027 উদাহরণ: আবেদন ১ January–৩১ March 2027, SCIO online তারিখ ৩০ January/২০ February/২০ March/২৪ April 2027 বা Prague maths test ১২ May 2027, enrolment registration ৩০ June–১৫ September 2027। New Delhi study registration সীমিত জানালায় আর visa সিদ্ধান্ত ৬০ দিন বলে intake-এর ১২ মাস আগে শুরু করুন, university জানালা খুললেই আবেদন করুন (Masaryk Arts visa লাগা আবেদনকারীদের ২৮ February-র মধ্যে আবেদনের পরামর্শও দেয়), আর ভর্তি পেলেই New Delhi-কে registration নিয়ে email করুন — registration জানালা মিস মানে পুরো intake মিস হতে পারে।',
      ),
    ],
    [CZ_CUNI_APPLY, CZ_STUDYIN_VISAS, CZ_STUDYIN_HE, CZ_MUNI_APPLY, CZ_CTU_FIT_BACHELOR],
    { kind: 'guidance' },
  );

// ------------------------------------------------------------------ documents

const MOI = b('The Ministry of the Interior (visa and residence-permit office; cizinci.cz / ipc.gov.cz).', 'Ministry of the Interior (visa আর residence-permit office; cizinci.cz / ipc.gov.cz)।');

export const CZ_DOCUMENTS: GuideDocument[] = [
  {
    id: 'passport',
    name: b('Passport', 'Passport (পাসপোর্ট)'),
    why: b('Needed for the university application and as your identity document for the visa or residence-permit application.', 'University-র আবেদনে আর visa বা residence-permit আবেদনে পরিচয়ের document হিসেবে লাগে।'),
    who: MOI,
    when: b('From the application through the whole visa or residence-permit process.', 'আবেদন থেকে পুরো visa বা residence-permit প্রক্রিয়া পর্যন্ত।'),
    where: b('Submitted at the diplomatic mission (if applying abroad) or the Ministry of the Interior office (if applying in Czechia).', 'Diplomatic mission-এ (বিদেশে আবেদন করলে) বা Ministry of the Interior office-এ (Czechia-তে আবেদন করলে) জমা দিতে হয়।'),
    prepare: b('Keep it valid for well beyond your expected stay.', 'প্রত্যাশিত থাকার সময়ের চেয়ে বেশি সময় ধরে valid রাখুন।'),
    groups: ['general', 'visa'],
    sources: [CZ_IPC_LT_VISA],
  },
  {
    id: 'acceptance',
    name: b('Confirmation of studies / acceptance letter', 'পড়ার confirmation / acceptance letter'),
    why: b('Proves your purpose of stay for the visa or residence-permit application; issued once your university admits you.', 'Visa বা residence-permit আবেদনে আপনার থাকার উদ্দেশ্য প্রমাণ করে; university ভর্তি করার পর ইস্যু হয়।'),
    who: b('The university you apply to.', 'যে university-তে আবেদন করছেন।'),
    when: b('After admission, before you submit the visa/permit application.', 'ভর্তির পর, visa/permit আবেদনের আগে।'),
    where: b('Submitted with the visa or residence-permit application.', 'Visa বা residence-permit আবেদনের সঙ্গে জমা দিতে হয়।'),
    prepare: b('An original is required; keep a copy for your own records.', 'একটি original লাগে; নিজের কাছে একটি copy রাখুন।'),
    groups: ['general', 'visa'],
    sources: [CZ_IPC_LT_VISA],
  },
  {
    id: 'academic',
    name: b('Certificates and transcripts', 'সনদ আর transcript'),
    why: b('University document (before admission): shows your previous education and is used for academic recognition at your chosen faculty.', 'University-র document (ভর্তির আগে): আগের পড়া দেখায় আর আপনার faculty-তে academic recognition-এ ব্যবহার হয়।'),
    who: b('The university/faculty you apply to.', 'যে university/faculty-তে আবেদন করছেন।'),
    when: b('With your application, by the faculty\'s own deadline.', 'Faculty-র নিজস্ব শেষ তারিখের মধ্যে আবেদনের সঙ্গে।'),
    where: b('Uploaded to the university\'s own online application system.', 'University-র নিজস্ব online application system-এ upload।'),
    prepare: b('Recognition is required: regional-authority nostrification for secondary certificates (CZK 3,000) or faculty verification for that programme/round (examples CZK 800-900); degree nostrification by a similar public university (CZK 3,000). Ask the faculty in writing about legalisation/apostille and translation before paying.', 'স্বীকৃতি লাগবেই: secondary সনদের জন্য regional authority nostrification (CZK 3,000) বা ওই programme/round-এর জন্য faculty verification (উদাহরণ CZK 800-900); degree nostrification একই ধরনের public university দিয়ে (CZK 3,000)। Fee দেওয়ার আগে legalisation/apostille আর translation নিয়ে faculty-কে লিখিতভাবে জিজ্ঞাসা করুন।'),
    groups: ['general', 'program'],
    sources: [CZ_CTU_ENTRANCE],
  },
  {
    id: 'english',
    name: b('English proficiency proof', 'ইংরেজি দক্ষতার প্রমাণ'),
    why: b('University document for English-taught programmes; accepted tests and minimum scores are set by each university/faculty (for example Masaryk\'s Faculty of Social Studies accepts IELTS Academic/General 5.5–6.5, TOEFL iBT 72, telc B2 or similar, at B2 level).', 'ইংরেজি-মাধ্যম programme-এর university document; গ্রহণযোগ্য test আর ন্যূনতম score প্রতিটি university/faculty ঠিক করে (যেমন Masaryk-এর Faculty of Social Studies IELTS Academic/General 5.5–6.5, TOEFL iBT 72, telc B2 বা সমমান B2 level গ্রহণ করে)।'),
    who: b('The university/faculty you apply to.', 'যে university/faculty-তে আবেদন করছেন।'),
    when: b('By the programme\'s deadline.', 'Programme-এর শেষ তারিখের মধ্যে।'),
    where: b('As instructed by the faculty\'s own admissions page.', 'Faculty-র নিজস্ব admissions page-এর নির্দেশ অনুযায়ী।'),
    prepare: b('IELTS, TOEFL and telc are commonly accepted, but the exact list and minimum score is set per university/faculty — check before applying.', 'IELTS, TOEFL আর telc সাধারণত গ্রহণযোগ্য, কিন্তু সঠিক তালিকা আর ন্যূনতম score প্রতিটি university/faculty ঠিক করে — আবেদনের আগে দেখে নিন।'),
    groups: ['program'],
    sources: [CZ_MUNI_APPLY],
  },
  {
    id: 'funds',
    name: b('Proof of funds', 'টাকার প্রমাণ'),
    why: b('Visa or residence-permit requirement: a bank statement, a university/public-authority commitment, or proof the receiving organisation covers your costs, showing enough money tied to the Czech subsistence minimum.', 'Visa বা residence-permit-এর শর্ত: bank statement, university/public-authority-র commitment, বা প্রমাণ যে গ্রহণকারী প্রতিষ্ঠান খরচ কভার করবে, যা Czech subsistence minimum-এর সাথে যুক্ত পর্যাপ্ত টাকা দেখায়।'),
    who: MOI,
    when: b('When you submit the application.', 'আবেদন জমার সময়।'),
    where: b('Submitted with the visa or residence-permit application.', 'Visa বা residence-permit আবেদনের সঙ্গে জমা দিতে হয়।'),
    prepare: b('Account statement in your own name showing the amount at your disposal; parent/sponsor account not stated as accepted — get Embassy written confirmation before relying on it. Ask about statement recency/history, currency/bank, and whether tuition is separate.', 'নিজের নামে account statement যাতে টাকা আপনার হাতে আছে দেখা যায়; বাবা-মা/sponsor account গ্রহণযোগ্য বলা হয়নি — নির্ভর করার আগে Embassy-র লিখিত নিশ্চিতকরণ নিন। Statement সাম্প্রতিকতা/history, currency/bank, tuition আলাদা কিনা জিজ্ঞাসা করুন।'),
    groups: ['visa', 'bangladesh'],
    sources: [CZ_IPC_FUNDS],
  },
  {
    id: 'insurance',
    name: b('Health insurance document', 'Health insurance-এর document'),
    why: b('Visa or residence-permit requirement: travel/comprehensive medical insurance covering at least EUR 400,000 per insured event, with no cost sharing.', 'Visa বা residence-permit-এর শর্ত: প্রতি insured event-এ অন্তত EUR 400,000 কভার করা, কোনো cost sharing ছাড়া travel/comprehensive medical insurance।'),
    who: MOI,
    when: b('Before collecting a visa issued abroad, or with an application filed inside the Czech Republic.', 'বিদেশে ইস্যু করা visa সংগ্রহের আগে, বা Czech Republic-এর ভেতর থেকে জমা দেওয়া আবেদনের সঙ্গে।'),
    where: b('Shown at the diplomatic mission or the Ministry of the Interior office.', 'Diplomatic mission-এ বা Ministry of the Interior office-এ দেখাতে হয়।'),
    prepare: b('Any Czech-authorised insurer; premium/list not verified — written quote (EUR 400,000/event, no cost sharing, dates, visa-refusal refund) plus Embassy/university confirmation before paying.', 'Czech-authorised যে কোনো insurer; premium/তালিকা যাচাই হয়নি — লিখিত quote (EUR 400,000/event, cost sharing নেই, তারিখ, visa-refusal refund) ও Embassy/university নিশ্চিতকরণ নিয়ে তারপর টাকা দিন।'),
    groups: ['visa', 'arrival'],
    sources: [CZ_IPC_INSURANCE],
  },
  {
    id: 'criminal-record',
    name: b('Criminal record document', 'অপরাধমুক্ত থাকার document'),
    why: b('Visa requirement for applicants 15 or older: a document similar to a criminal record certificate, issued by your own country.', '১৫ বছর বা তার বেশি বয়সী আবেদনকারীদের visa-র শর্ত: নিজ দেশের ইস্যু করা অপরাধমুক্ত থাকার সনদের মতো document।'),
    who: b('An authority of your home country (Bangladesh).', 'নিজ দেশের (Bangladesh) একটি কর্তৃপক্ষ।'),
    when: b('With the long-term visa application.', 'Long-term visa আবেদনের সঙ্গে।'),
    where: b('Submitted at the Czech Embassy in New Delhi (Bangladesh jurisdiction), not Dhaka/VFS on official pages read.', 'New Delhi-তে Czech Embassy-তে জমা (Bangladesh jurisdiction), পড়া অফিসিয়াল পেজ অনুযায়ী Dhaka/VFS-এ নয়।'),
    prepare: b('New Delhi page: extract from your country of citizenship and any state where you lived over 6 months in total in the last 3 years; documents not older than 180 days; Bangladeshi public documents need superlegalisation and officially certified Czech translation. Email newdelhi.consulate@mzv.gov.cz for your exact list before ordering.', 'New Delhi পেজ: নিজ নাগরিকত্বের দেশ ও গত ৩ বছরে মোট ৬ মাসের বেশি থেকেছেন এমন দেশ থেকে সনদ; document ১৮০ দিনের বেশি পুরনো নয়; Bangladesh-এর public document-এ superlegalisation ও officially certified Czech translation লাগে। তোলার আগে সঠিক তালিকার জন্য newdelhi.consulate@mzv.gov.cz-এ email করুন।'),
    groups: ['visa', 'bangladesh'],
    status: 'partly-verified',
    sources: [CZ_IPC_LT_VISA],
  },
  {
    id: 'research',
    name: b('Doctoral application documents (PhD)', 'Doctoral আবেদনের document (PhD)'),
    why: b('Doctoral admission requirements (research proposal, supervisor agreement) are decided by each university\'s own doctoral programme.', 'Doctoral ভর্তির শর্ত (research proposal, supervisor agreement) প্রতিটি university-র নিজস্ব doctoral programme ঠিক করে।'),
    who: b('The university\'s doctoral programme.', 'University-র doctoral programme।'),
    when: b('By the doctoral programme\'s own deadline.', 'Doctoral programme-এর নিজস্ব শেষ তারিখের মধ্যে।'),
    where: b('The university\'s doctoral admissions page.', 'University-র doctoral admissions page।'),
    prepare: b('Not verified here as a general rule — follow the programme.', 'সাধারণ নিয়ম হিসেবে এখানে যাচাই হয়নি — programme অনুসরণ করুন।'),
    groups: ['program'],
    degrees: ['phd'],
    status: 'not-verified',
    sources: [CZ_CTU_ENTRANCE],
  },
  {
    id: 'residence-registration',
    name: b('Registration with the Foreign Police', 'Foreign Police-এর কাছে registration'),
    why: b('A legal obligation after arrival: non-EU students register within 3 business days, EU/EEA/Switzerland students (staying over 30 days) within 30 working days.', 'পৌঁছানোর পরে একটি আইনি বাধ্যবাধকতা: non-EU student-রা ৩ কর্মদিনের মধ্যে, EU/EEA/Switzerland student-রা (৩০ দিনের বেশি থাকলে) ৩০ কর্মদিনের মধ্যে register করেন।'),
    who: b('The Foreign Police (often done for you by a dormitory).', 'Foreign Police (প্রায়ই dormitory আপনার জন্য করে দেয়)।'),
    when: b('Immediately after arrival.', 'পৌঁছানোর সঙ্গে সঙ্গেই।'),
    where: b('At a Foreign Police office, or automatically by your accommodation provider.', 'Foreign Police office-এ, বা আপনার accommodation provider স্বয়ংক্রিয়ভাবে।'),
    prepare: b('Check with your dormitory or landlord first — many register you automatically.', 'প্রথমে আপনার dormitory বা landlord-এর কাছে জিজ্ঞাসা করুন — অনেকেই স্বয়ংক্রিয়ভাবে register করে দেয়।'),
    groups: ['visa', 'arrival'],
    sources: [CZ_STUDYIN_VISAS],
  },
];

// ------------------------------------------------------------------ costs (CZK/EUR, never converted)

const APP_FEE: GuideCost = { id: 'application-fee', label: b('University application fee (example: CTU FIT, 2027 admission)', 'University-র application fee (উদাহরণ: CTU FIT, 2027 ভর্তি)'), value: b('CZK 1,050 per application', 'প্রতি আবেদনে CZK 1,050'), amount: { value: 1050, currency: 'CZK', period: 'one-time' }, source: CZ_CTU_FIT_BACHELOR };
const VISA_FEE: GuideCost = { id: 'visa-fee', label: b('Long-term visa for studies (consular fee)', 'পড়ার long-term visa (consular fee)'), value: b('CZK 2,500', 'CZK 2,500'), amount: { value: 2500, currency: 'CZK', period: 'one-time' }, source: CZ_IPC_LT_VISA };
const FUNDS: GuideCost = { id: 'funds-living', label: b('Funds to show (official formula, one academic year)', 'দেখানোর টাকা (official formula, এক শিক্ষাবর্ষ)'), value: b('CZK 115,810 for a one-year stay (15 + 11×2 times the CZK 3,130/month subsistence minimum)', 'এক বছরের থাকার জন্য CZK 115,810 (CZK 3,130/মাস subsistence minimum-এর 15 + 11×2 গুণ)'), amount: { value: 115810, currency: 'CZK', period: 'year' }, source: CZ_IPC_FUNDS };
const TUITION_CZECH: GuideCost = { id: 'tuition-czech', label: b('Tuition for Czech-taught programmes (all degree levels)', 'Czech-মাধ্যম programme-এর tuition (সব degree level)'), value: b('Free of charge for the standard length of study plus one year, at Czech public universities, for any nationality', 'Czech-এর public university-তে, যে কোনো জাতীয়তার জন্য, পড়ার স্বাভাবিক সময় + এক বছর পর্যন্ত বিনা খরচে'), amount: { value: 0, currency: 'CZK', period: 'year' }, source: CZ_CUNI_TUITION };
const TUITION_BACHELORS: GuideCost = { id: 'tuition', label: b("Tuition — Bachelor\'s, English-taught (examples)", "Tuition — Bachelor\'s, ইংরেজি-মাধ্যম (উদাহরণ)"), value: b('CZK 64,000 a semester = CZK 128,000 a year (CTU FIT) or CZK 110,000 a year (CTU Electrical Engineering). Charles University\'s EUR 40-30,620/year range across all foreign-language programmes is not usable for budgeting (which programme costs EUR 40 was not verified) — use only your exact programme fee', 'সেমিস্টারে CZK 64,000 = বছরে CZK 128,000 (CTU FIT) বা বছরে CZK 110,000 (CTU Electrical Engineering)। Charles University-র সব foreign-language programme জুড়ে EUR 40-30,620/বছর range বাজেটে ব্যবহারযোগ্য নয় (কোন programme EUR 40 যাচাই হয়নি) — শুধু আপনার সঠিক programme fee ব্যবহার করুন'), status: 'partly-verified', amount: { value: 64000, max: 110000, currency: 'CZK', period: 'year' }, source: CZ_CUNI_TUITION };
const TUITION_MASTERS: GuideCost = { id: 'tuition', label: b("Tuition — Master\'s, English-taught (examples)", "Tuition — Master\'s, ইংরেজি-মাধ্যম (উদাহরণ)"), value: b('CTU Electrical Engineering CZK 132,000/year. Masaryk examples: Education CZK 68,000/year, Social Studies EUR 3,000 (Sep 2026 intake; EUR 3,500 Feb 2027), Medicine CZK 380,000/year, Dentistry CZK 400,000/year — programme decides, never budget from a range', 'CTU Electrical Engineering CZK 132,000/বছর। Masaryk উদাহরণ: Education CZK 68,000/বছর, Social Studies EUR 3,000 (Sep 2026 intake; EUR 3,500 Feb 2027), Medicine CZK 380,000/বছর, Dentistry CZK 400,000/বছর — programme-ই ঠিক করে, range ধরে বাজেট নয়'), status: 'partly-verified', amount: { value: 132000, currency: 'CZK', period: 'year' }, source: CZ_MUNI_TUITION };
const TUITION_PHD: GuideCost = { id: 'tuition', label: b('Tuition — PhD, English-taught (example)', 'Tuition — PhD, ইংরেজি-মাধ্যম (উদাহরণ)'), value: b('CZK 1,000 a year at CTU\'s Faculty of Electrical Engineering; doctoral fees elsewhere were not itemized on the pages read, and the Czech government scholarship may support Bangladeshi doctoral applicants (tuition waiver/payment not stated — confirm in writing)', "CTU-র Faculty of Electrical Engineering-এ বছরে CZK 1,000; অন্য জায়গার doctoral fee পড়া page-এ তালিকাভুক্ত ছিল না, আর Czech সরকারের scholarship Bangladesh-এর doctoral আবেদনকারীদের সহায়তা করতে পারে (tuition মাফ/পরিশোধ বলা নেই — লিখিতভাবে নিশ্চিত করুন)"), status: 'partly-verified', amount: { value: 1000, currency: 'CZK', period: 'year' }, source: CZ_CTU_FIT_BACHELOR };
const UNVERIFIED: GuideCost[] = [
  { id: 'living', label: b('Living costs (official estimates, not a promise)', 'থাকা-খাওয়ার খরচ (অফিসিয়াল estimate, প্রতিশ্রুতি নয়)'), value: b('Brno (Masaryk FSS, 2026 estimate): EUR 600-850/month total (accommodation EUR 250-400 + meals about EUR 200 + pocket money EUR 150-200) = EUR 7,200-10,200/year. Prague partial example (CTU FEL): dormitory about CZK 4,000/month (private about CZK 7,000), canteen lunches about CZK 2,000/month, Prague transport CZK 130/month — other food, personal costs and insurance premium are extra. Currencies are not converted; your city/room decides.', 'Brno (Masaryk FSS, 2026 estimate): মোট EUR 600-850/মাস (বাসা EUR 250-400 + খাওয়া প্রায় EUR 200 + হাতখরচ EUR 150-200) = EUR 7,200-10,200/বছর। Prague আংশিক উদাহরণ (CTU FEL): dormitory প্রায় CZK 4,000/মাস (private প্রায় CZK 7,000), canteen lunch প্রায় CZK 2,000/মাস, Prague transport CZK 130/মাস — অন্য খাওয়া, ব্যক্তিগত খরচ আর insurance premium আলাদা। Currency রূপান্তর করা হয়নি; আপনার শহর/room-ই ঠিক করবে।'), status: 'partly-verified', source: CZ_MUNI_LIFE },
  { id: 'rent', label: b('Accommodation (examples)', 'বাসাভাড়া (উদাহরণ)'), value: b('CTU dormitory about CZK 4,000/month in Prague (private about CZK 7,000/month); Masaryk Brno accommodation EUR 250-400/month in its 2026 estimate. Deposit/reservation terms were not verified — get the dormitory contract and total first payment in writing before paying.', 'Prague-এ CTU dormitory প্রায় CZK 4,000/মাস (private প্রায় CZK 7,000/মাস); Masaryk Brno বাসা 2026 estimate-এ EUR 250-400/মাস। Deposit/reservation শর্ত যাচাই হয়নি — টাকা দেওয়ার আগে dormitory contract আর প্রথম মোট payment লিখিতভাবে নিন।'), status: 'partly-verified', source: CZ_CTU_LIFE },
  { id: 'insurance-premium', label: b('Insurance premium', 'Insurance premium'), value: b('Not verified: EUR 400,000 is coverage, not price. Get written quotes from Czech-authorised insurers and Embassy/university confirmation before paying (see insurance answer).', 'যাচাই হয়নি: EUR 400,000 coverage, দাম নয়। Czech-authorised insurer-এর লিখিত quote আর Embassy/university নিশ্চিতকরণ নিয়ে তারপর টাকা দিন (insurance উত্তর দেখুন)।'), status: 'not-verified', source: CZ_IPC_INSURANCE },
];

// ------------------------------------------------------------------ common sections

const commonTail = () => [
  { id: 'costs', title: b('Costs', 'খরচ'), items: [{ embed: 'costs' as const }, funds('funds')] },
  { id: 'documents', title: b('Documents', 'Documents'), items: [{ embed: 'documents' as const }] },
  {
    id: 'universities',
    title: b('Universities', 'University'),
    items: [
      qa('types', b('Which universities are there?', 'কোন কোন university আছে?'), [b('Examples (alphabetical, not ordered by quality): Brno University of Technology (Brno — no tuition example verified here, check its faculty page); Charles University (Prague — foreign-language fee range EUR 40-30,620/year is not a budget figure, exact faculty fee required); Czech Technical University in Prague (CTU FIT bachelor CZK 64,000/semester, CTU Electrical bachelor CZK 110,000/year, master CZK 132,000/year); Masaryk University (Brno — examples Education CZK 68,000/year, Social Studies EUR 3,000-3,500, Medicine CZK 380,000/year). Tuition, entry requirements and scholarships differ at each one — and often at each faculty — so check the official page for your exact programme before paying any fee.', 'উদাহরণ (বর্ণানুক্রমে, মান অনুযায়ী নয়): Brno University of Technology (Brno — এখানে tuition উদাহরণ যাচাই হয়নি, faculty page দেখুন); Charles University (Prague — foreign-language fee range EUR 40-30,620/বছর বাজেটের সংখ্যা নয়, সঠিক faculty fee লাগবে); Czech Technical University in Prague (CTU FIT bachelor সেমিস্টারে CZK 64,000, CTU Electrical bachelor CZK 110,000/বছর, master CZK 132,000/বছর); Masaryk University (Brno — উদাহরণ Education CZK 68,000/বছর, Social Studies EUR 3,000-3,500, Medicine CZK 380,000/বছর)। Tuition, ভর্তির শর্ত আর scholarship প্রতিটিতে — আর প্রায়ই প্রতিটি faculty-তে — আলাদা, তাই কোনো fee দেওয়ার আগে আপনার সঠিক programme-এর official page দেখুন।')], [CZ_CUNI_TUITION]),
      { embed: 'universities' as const },
    ],
  },
  { id: 'work', title: b('Working while studying', 'পড়ার সময় কাজ'), items: [work('work')] },
  { id: 'visa', title: b('Visa and residence permit', 'Visa আর residence permit'), items: [visa('visa'), extension('extension'), insurance('insurance')] },
  { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [after('after')] },
];

// ------------------------------------------------------------------ Bachelor\'s

const BACHELORS: DegreeGuide = {
  level: 'bachelors',
  card: b('No national joint application · Czech-taught programmes are free', 'কোনো জাতীয় joint application নেই · Czech-মাধ্যম programme বিনা খরচে'),
  intro: b(
    "For an English-taught bachelor\'s in the Czech Republic you need a secondary-school certificate that qualifies you for higher education, plus the university\'s (often faculty\'s) own requirements (an entrance exam or exemption, an English proof, an application fee). You apply directly to each university/faculty\'s own online system (there is no national joint application), pay the application fee and tuition, and then apply for a long-term visa or residence permit for studies.",
    "Czech Republic-এ ইংরেজি-মাধ্যম bachelor\'s-এর জন্য লাগে উচ্চশিক্ষার যোগ্যতা দেয় এমন secondary-school সনদ, সঙ্গে university-র (প্রায়ই faculty-র) নিজস্ব শর্ত (entrance exam বা exemption, English প্রমাণ, application fee)। আবেদন করতে হয় সরাসরি প্রতিটি university/faculty-র নিজস্ব online system-এ (কোনো জাতীয় joint application নেই), application fee আর tuition দিয়ে, আর তারপর পড়ার জন্য long-term visa বা residence permit-এর আবেদন করে।",
  ),
  costs: { official: [VISA_FEE, FUNDS, APP_FEE], estimates: [TUITION_CZECH, TUITION_BACHELORS, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Most asked: requirements and HSC', 'সবচেয়ে বেশি জিজ্ঞাসা: শর্ত আর HSC'),
      items: [
        qa(
          'requirements',
          b("What do you need to study a Bachelor\'s in the Czech Republic from Bangladesh?", "Bangladesh থেকে Czech Republic-এ Bachelor\'s পড়তে কী কী লাগে?"),
          [b('A secondary-school certificate that qualifies you for higher education, the university/faculty\'s own entrance requirements (an entrance exam or scored national test, or an exemption), an English-proficiency proof for English-taught programmes, the admission-procedure fee (around CZK 1,050 at CTU), tuition paid once admitted, proof of funds, insurance, and a long-term visa or residence permit for studies (consular/administrative fee CZK 2,500).', 'উচ্চশিক্ষার যোগ্যতা দেয় এমন secondary-school সনদ, university/faculty-র নিজস্ব ভর্তির শর্ত (entrance exam বা score করা জাতীয় test, বা exemption), ইংরেজি-মাধ্যম programme-এর জন্য English-proficiency-র প্রমাণ, admission-procedure fee (CTU-তে প্রায় CZK 1,050), ভর্তির পর tuition দেওয়া, টাকার প্রমাণ, insurance, আর পড়ার জন্য long-term visa বা residence permit (consular/administrative fee CZK 2,500)।'), CHECK_UNI],
          [CZ_CTU_ENTRANCE, CZ_CTU_FIT_BACHELOR, CZ_IPC_LT_VISA],
        ),
        qa(
          'hsc',
          b("Can you go straight into a Bachelor\'s after HSC?", "HSC শেষ করে কি সরাসরি Bachelor\'s-এ যাওয়া যায়?"),
          [b('The route exists, but HSC alone is not automatic admission. Your foreign secondary certificate must be recognised: either general nostrification by a Czech regional authority (education department; fee CZK 3,000 from 1 March 2025 on the Masaryk page read; the authority compares content/scope and may order a recognition exam, with a 30-day handling limit from complete documents) or the faculty/university own verification during admission (valid only for that faculty/programme and admission round; examples CZK 800-900 at Masaryk faculties). Bangladesh is not among the bilateral automatic-recognition countries listed (Hungary, Poland, Slovenia, Germany, Slovakia). Example: CTU FIT 2027 lets you choose nostrification or CTU verification, requires English B2 (IELTS 5.5+) by 13 September 2027, and admission by its maths test (12 May 2027, in person in Prague) or SCIO online test (percentile 70+). What is still not verified: how a Bangladeshi HSC (science/humanities/commerce, GPA, subjects) is judged in that comparison. You now: email the exact faculty before paying any fee, attaching HSC certificate/transcript, and ask in writing: (1) Is Bangladeshi HSC accepted for verification, or is regional nostrification required? (2) Which subjects/grades are compared, and is a recognition exam possible from Bangladesh? (3) What legalisation/apostille and Czech/English translation do you require? (4) Can the entrance test be taken online from Bangladesh? For CTU FIT the safe route from Bangladesh is the SCIO online test (accepted dates 30 January, 20 February, 20 March, 24 April 2027; percentile 70+, result uploaded by 12 May 2027) — the Prague maths test on 12 May 2027 needs you in Prague before admission, and no official page read guarantees a visa for that trip, so do not book travel for it without the faculty invitation letter and Embassy written advice.', 'পথ আছে, কিন্তু শুধু HSC মানেই স্বয়ংক্রিয় ভর্তি নয়। আপনার বিদেশি secondary সনদ স্বীকৃত হতে হবে: হয় Czech regional authority-র (education department) general nostrification (পড়া Masaryk পেজ অনুযায়ী ১ March 2025 থেকে fee CZK 3,000; কর্তৃপক্ষ বিষয়/পরিধি তুলনা করে recognition exam দিতে বলতে পারে, সম্পূর্ণ document থেকে ৩০ দিনের handling সীমা) অথবা ভর্তির সময় faculty/university-র নিজস্ব verification (শুধু ওই faculty/programme আর ভর্তির round-এর জন্য বৈধ; Masaryk faculty-তে উদাহরণ CZK 800-900)। Bangladesh স্বয়ংক্রিয় স্বীকৃতির bilateral দেশের তালিকায় নেই (Hungary, Poland, Slovenia, Germany, Slovakia)। উদাহরণ: CTU FIT 2027-এ nostrification বা CTU verification বাছা যায়, ১৩ September 2027-এর মধ্যে English B2 (IELTS 5.5+) লাগে, আর ভর্তি তাদের maths test (১২ May 2027, Prague-এ সশরীরে) বা SCIO online test (percentile 70+) দিয়ে। এখনো যাচাই হয়নি: ওই তুলনায় Bangladesh-এর HSC (বিজ্ঞান/মানবিক/ব্যবসায়, GPA, বিষয়) কীভাবে বিচার হয়। আপনি এখন: কোনো fee দেওয়ার আগে HSC সনদ/transcript জুড়ে ঠিক ওই faculty-কে email করে লিখিতভাবে জিজ্ঞাসা করুন: (১) Bangladesh-এর HSC verification-এ গ্রহণযোগ্য, নাকি regional nostrification লাগবে? (২) কোন বিষয়/grade তুলনা হয়, আর Bangladesh থেকে recognition exam সম্ভব কিনা? (৩) কোন legalisation/apostille আর Czech/English translation লাগে? (৪) Entrance test Bangladesh থেকে online দেওয়া যায় কিনা? CTU FIT-এর জন্য Bangladesh থেকে নিরাপদ পথ SCIO online test (গ্রহণযোগ্য তারিখ ৩০ January, ২০ February, ২০ March, ২৪ April 2027; percentile 70+, ফল ১২ May 2027-এর মধ্যে upload) — ১২ May 2027 Prague maths test-এ ভর্তির আগেই Prague থাকতে হয়, আর পড়া কোনো অফিসিয়াল পেজ ওই যাত্রার visa নিশ্চিত করে না, তাই faculty invitation letter ও Embassy-র লিখিত পরামর্শ ছাড়া যাত্রা বুক করবেন না।')],
          [CZ_MSMT_RECOGNITION, CZ_MUNI_RECOGNITION, CZ_CTU_FIT_BACHELOR],
          { status: 'partly-verified' },
        ),
      ],
    },
    { id: 'apply', title: b('Applying', 'আবেদন'), items: [apply('process')] },
    {
      id: 'language',
      title: b('English and Czech', 'ইংরেজি আর Czech'),
      items: [
        qa(
          'english',
          b("How much IELTS do you need for a Bachelor\'s in the Czech Republic?", "Czech Republic-এ Bachelor\'s-এ IELTS কত লাগে?"),
          [b("Set by each university/faculty: Masaryk University\'s Faculty of Social Studies, for example, requires B2 English: IELTS Academic/General 5.5-6.5 is the B2 band range, so 5.5 is the minimum in that example (not 6.5), with TOEFL iBT 72 / telc B2 equivalents; certificates are typically no more than two years old in Masaryk FSS programme pages. CTU FIT likewise B2 (IELTS 5.5+). Other faculties set their own list. This guide covers English-taught programmes only; Czech-taught programmes are tuition-free but need serious Czech: Masaryk says a serious working knowledge is required, and some Czech-taught programmes require a B2 Czech certificate - exact level per programme, ask in writing.", "প্রতিটি university/faculty নিজে ঠিক করে: যেমন Masaryk University-র Faculty of Social Studies-এ B2 English লাগে: IELTS Academic/General 5.5-6.5 হলো B2 band range, তাই ওই উদাহরণে ন্যূনতম 5.5 (6.5 নয়), সঙ্গে TOEFL iBT 72 / telc B2 সমমান; Masaryk FSS programme পেজে সনদ সাধারণত দুই বছরের বেশি পুরনো নয়। CTU FIT-এও B2 (IELTS 5.5+)। অন্য faculty নিজস্ব তালিকা ঠিক করে। এই guide শুধু ইংরেজি-মাধ্যম programme নিয়ে; Czech-মাধ্যম programme tuition-free কিন্তু ভালো Czech লাগে: Masaryk বলে গুরুত্বপূর্ণ দক্ষতা লাগে, আর কিছু Czech-মাধ্যম programme-এ B2 Czech সনদ লাগে - সঠিক level programme অনুযায়ী, লিখিতভাবে জিজ্ঞাসা করুন।"), CHECK_UNI],
          [CZ_MUNI_APPLY],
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
          b("How much is a Bachelor\'s in the Czech Republic?", "Czech Republic-এ Bachelor\'s-এ খরচ কত?"),
          [b('Czech-taught bachelor\'s programmes are free of charge at public universities, for any nationality, for the standard length of study plus one year. English-taught programmes charge fees set per university and faculty: examples read range from around CZK 64,000 a semester at CTU\'s Faculty of Information Technology to CZK 110,000 a year at its Faculty of Electrical Engineering, Charles University\'s EUR 40-30,620/year range across all foreign-language programmes cannot be used for budgeting (which programme is EUR 40 was not verified). First-year estimate (estimate, not a promise): CTU FIT tuition CZK 128,000/year + application CZK 1,050 + visa CZK 2,500 + recognition CZK 800-3,000 = CZK 132,350-134,550, plus Prague partial living (dormitory CZK 48,000/year + canteen lunches CZK 24,000/year + transport CZK 1,560/year = CZK 73,560) = about CZK 205,910-208,110 before other food/personal costs, insurance premium, New Delhi/Czechia travel and translation/superlegalisation. CTU Electrical bachelor on the same basis: about CZK 187,910-190,110. Brno living estimate instead: EUR 7,200-10,200/year (Masaryk FSS 2026), not converted. Funds to show (CZK 115,810) are shown, not paid, but hold real living money.', "Czech-মাধ্যম bachelor\'s programme public university-তে, যে কোনো জাতীয়তার জন্য, পড়ার স্বাভাবিক সময় + এক বছর পর্যন্ত বিনা খরচে। ইংরেজি-মাধ্যম programme-এর fee প্রতিটি university আর faculty ঠিক করে: পড়া উদাহরণ অনুযায়ী CTU-র Faculty of Information Technology-তে প্রায় CZK 64,000/সেমিস্টার থেকে এর Faculty of Electrical Engineering-এ বছরে CZK 110,000 পর্যন্ত, Charles University-র সব foreign-language programme জুড়ে EUR 40-30,620/বছর range বাজেটে ব্যবহার করা যায় না (কোন programme EUR 40 যাচাই হয়নি)। প্রথম বছরের estimate (estimate, প্রতিশ্রুতি নয়): CTU FIT tuition CZK 128,000/বছর + application CZK 1,050 + visa CZK 2,500 + recognition CZK 800-3,000 = CZK 132,350-134,550, সঙ্গে Prague আংশিক থাকা (dormitory CZK 48,000/বছর + canteen lunch CZK 24,000/বছর + transport CZK 1,560/বছর = CZK 73,560) = অন্য খাওয়া/ব্যক্তিগত খরচ, insurance premium, New Delhi/Czechia যাওয়া ও translation/superlegalisation-এর আগে প্রায় CZK 205,910-208,110। একই হিসাবে CTU Electrical bachelor: প্রায় CZK 187,910-190,110। Brno থাকার estimate বরং EUR 7,200-10,200/বছর (Masaryk FSS 2026), রূপান্তর ছাড়া। দেখানোর টাকা (CZK 115,810) দেখানোর, দেওয়ার নয়, কিন্তু আসল থাকার টাকা রাখুন।")],
          [CZ_CUNI_TUITION, CZ_CTU_FIT_BACHELOR, CZ_CTU_FEL_TUITION],
          { kind: 'estimate', status: 'partly-verified' },
        ),
        scholarships('scholarships'),
      ],
    },
    ...commonTail(),
  ],
};

// ------------------------------------------------------------------ Master\'s

const MASTERS: DegreeGuide = {
  level: 'masters',
  card: b("Bachelor\'s needed · the Czech government scholarship names Bangladesh", "Bachelor\'s লাগে · Czech সরকারের scholarship-তে Bangladesh আছে"),
  intro: b(
    "A Czech master\'s needs a recognised bachelor\'s degree plus the university/faculty\'s own requirements. Each university runs its own application and sets its own tuition for English-taught programmes (English-taught fees vary widely by faculty, examples read from CZK 68,000/EUR 3,000 up to CZK 400,000 a year for dentistry); Czech-taught programmes stay tuition-free. The Czech Government\'s scholarship for developing countries names Bangladesh as an eligible country for selected English-taught master\'s programmes, covering the standard 2-year length of study.",
    "Czech-এর master\'s-এ লাগে স্বীকৃত bachelor\'s degree সঙ্গে university/faculty-র নিজস্ব শর্ত। প্রতিটি university নিজস্ব আবেদন চালায় আর ইংরেজি-মাধ্যম programme-এর নিজস্ব tuition ঠিক করে (পড়া উদাহরণে CZK 68,000/EUR 3,000 থেকে dentistry-তে বছরে CZK 400,000 পর্যন্ত); Czech-মাধ্যম programme tuition-free থাকে। Czech সরকারের developing countries-এর scholarship নির্বাচিত ইংরেজি-মাধ্যম master\'s programme-এর জন্য Bangladesh-কে যোগ্য দেশ হিসেবে নামে, যা পড়ার স্বাভাবিক ২-বছরের সময় কভার করে।",
  ),
  costs: { official: [VISA_FEE, FUNDS, APP_FEE], estimates: [TUITION_CZECH, TUITION_MASTERS, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'bachelor',
          b("What do you need for a Master\'s in the Czech Republic?", "Czech Republic-এ Master\'s-এ কী লাগে?"),
          [b("A bachelor\'s degree (or equivalent) recognised as giving access to the programme, plus the university/faculty\'s own requirements (English proof, sometimes an entrance exam or interview). Recognition route: general nostrification of a foreign degree is decided by a public university with a similar accredited programme (fee CZK 3,000), or the admitting faculty verifies it for that programme/round only (Masaryk examples CZK 800-900); Bangladesh is not in the automatic bilateral list. How a specific Bangladeshi degree (duration, credits, institution) is judged was not verified - email the faculty your degree/transcript before paying and ask which route, what legalisation/translation, and whether your degree gives access to that programme.", "Programme-এর যোগ্যতা দেয় বলে স্বীকৃত bachelor\'s degree (বা সমমান), সঙ্গে university/faculty-র নিজস্ব শর্ত (English প্রমাণ, কখনো entrance exam বা interview)। স্বীকৃতির পথ: বিদেশি degree-র general nostrification সিদ্ধান্ত নেয় একই ধরনের accredited programme থাকা public university (fee CZK 3,000), অথবা ভর্তি নেওয়া faculty শুধু ওই programme/round-এর জন্য verification করে (Masaryk উদাহরণ CZK 800-900); Bangladesh স্বয়ংক্রিয় bilateral তালিকায় নেই। নির্দিষ্ট Bangladesh-এর degree (মেয়াদ, credit, প্রতিষ্ঠান) কীভাবে বিচার হয় যাচাই হয়নি - fee দেওয়ার আগে faculty-কে degree/transcript email করে জিজ্ঞাসা করুন কোন পথ, কোন legalisation/translation, আর আপনার degree ওই programme-এর যোগ্যতা দেয় কিনা।"), CHECK_UNI],
          [CZ_CTU_ENTRANCE],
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
          b("How much IELTS do you need for a Master\'s?", "Master\'s-এ IELTS কত লাগে?"),
          [b('Set by each university/faculty, with no single national minimum for master\'s programmes — examples differ sharply: Masaryk Education master\'s requires C1 (IELTS 7.0+, TOEFL iBT 95+), Masaryk Science master\'s states no required English level (upload your highest certificate), Masaryk FSS master\'s pages use B2 certificates (IELTS 5.5-6.5). So never assume 5.5 or 6.5 nationally; get your programme minimum in writing. Government scholarship English-medium applicants must also pass the scholarship online English test.', 'প্রতিটি university/faculty ঠিক করে; master\'s programme-এর জন্য একক জাতীয় ন্যূনতম নেই — উদাহরণ অনেক আলাদা: Masaryk Education master\'s-এ C1 (IELTS 7.0+, TOEFL iBT 95+), Masaryk Science master\'s-এ নির্দিষ্ট English level নেই (সর্বোচ্চ সনদ upload), Masaryk FSS master\'s পেজে B2 সনদ (IELTS 5.5-6.5)। তাই জাতীয়ভাবে 5.5 বা 6.5 ধরে নেবেন না; programme-এর ন্যূনতম লিখিতভাবে নিন। সরকারি scholarship-এর ইংরেজি-মাধ্যম আবেদনকারীদের scholarship online English test-ও দিতে হয়।'), CHECK_UNI],
          [CZ_MSMT_SCHOLARSHIPS],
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
          b("How much is a Master\'s in the Czech Republic?", "Czech Republic-এ Master\'s-এ খরচ কত?"),
          [b("English-taught master\'s fees by example: CTU Electrical Engineering CZK 132,000/year; Masaryk Education CZK 68,000/year, Arts CZK 76,000/year, Economics CZK 100,000-120,000/year, Social Studies EUR 3,000 (Sep 2026) / EUR 3,500 (Feb 2027), Medicine CZK 380,000/year, Dentistry CZK 400,000/year. Never budget from a range — use your programme exact fee. First-year estimate example (CTU Electrical master): tuition CZK 132,000 + application CZK 1,050 + visa CZK 2,500 + recognition CZK 800-3,000 = CZK 136,350-138,550, plus Prague partial living CZK 73,560/year (dormitory+canteen lunches+transport) = about CZK 209,910-212,110 before other food/personal, insurance premium, travel and translation/superlegalisation (estimate, not a promise). Czech-taught master\'s programmes remain tuition-free for any nationality.", "ইংরেজি-মাধ্যম master\'s fee উদাহরণ অনুযায়ী: CTU Electrical Engineering CZK 132,000/বছর; Masaryk Education CZK 68,000/বছর, Arts CZK 76,000/বছর, Economics CZK 100,000-120,000/বছর, Social Studies EUR 3,000 (Sep 2026) / EUR 3,500 (Feb 2027), Medicine CZK 380,000/বছর, Dentistry CZK 400,000/বছর। Range ধরে বাজেট নয় — programme-এর সঠিক fee ব্যবহার করুন। প্রথম বছরের estimate উদাহরণ (CTU Electrical master): tuition CZK 132,000 + application CZK 1,050 + visa CZK 2,500 + recognition CZK 800-3,000 = CZK 136,350-138,550, সঙ্গে Prague আংশিক থাকা CZK 73,560/বছর (dormitory+canteen lunch+transport) = অন্য খাওয়া/ব্যক্তিগত, insurance premium, যাতায়াত ও translation/superlegalisation-এর আগে প্রায় CZK 209,910-212,110 (estimate, প্রতিশ্রুতি নয়)। Czech-মাধ্যম master\'s programme যে কোনো জাতীয়তার জন্য tuition-free থাকে।")],
          [CZ_CTU_FEL_TUITION, CZ_MUNI_TUITION],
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
  card: b('Government scholarship for Bangladeshi doctoral applicants (tuition terms to confirm in writing)', 'Bangladesh-এর doctoral আবেদনকারীদের সরকারি scholarship (tuition শর্ত লিখিতভাবে নিশ্চিত করুন)'),
  intro: b(
    "A Czech PhD needs a recognised master\'s degree. The Czech Government\'s scholarship for developing countries names Bangladesh as eligible for selected English-taught doctoral programmes (3–4 years), for the standard length of study (monthly amount stated; whether tuition is waived/paid separately must be confirmed in writing — see scholarship answer); outside that scholarship, paid doctoral places also exist, examples CZK 1,000/year (CTU Electrical) and EUR 1,500/year (Masaryk FSS). Admission, supervision and funding are otherwise arranged with each university\'s own doctoral programme.",
    "Czech-এর PhD-তে লাগে স্বীকৃত master\'s degree। Czech সরকারের developing countries-এর scholarship নির্বাচিত ইংরেজি-মাধ্যম doctoral programme-এর (৩–৪ বছর) জন্য Bangladesh-কে যোগ্য দেশ হিসেবে নামে, পড়ার স্বাভাবিক সময়ের জন্য (মাসিক অঙ্ক বলা আছে; tuition মাফ/আলাদা পরিশোধ লিখিতভাবে নিশ্চিত করতে হবে — scholarship উত্তর দেখুন); এই scholarship-এর বাইরেও paid doctoral জায়গা আছে, উদাহরণ CZK 1,000/বছর (CTU Electrical) ও EUR 1,500/বছর (Masaryk FSS)। ভর্তি, supervision আর funding অন্যথায় প্রতিটি university-র নিজস্ব doctoral programme-এর সঙ্গে ঠিক হয়।",
  ),
  costs: { official: [VISA_FEE, FUNDS], estimates: [TUITION_CZECH, TUITION_PHD, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'position',
          b('How do you get a PhD in the Czech Republic?', 'Czech Republic-এ কীভাবে PhD পাওয়া যায়?'),
          [
            b('You need a recognised master\'s degree. Bangladeshi applicants can apply for the Czech government scholarship\'s English-taught doctoral route (standard length covered, after passing its online English test), or apply directly to a university\'s own doctoral programme outside the scholarship. Entry requirements, application rounds and supervisor arrangements beyond that are set by each university\'s own doctoral school and were not verified here as general rules.', 'লাগে স্বীকৃত master\'s degree। Bangladesh-এর আবেদনকারীরা Czech সরকারের scholarship-এর ইংরেজি-মাধ্যম doctoral route-এ আবেদন করতে পারেন (এর online English test পাস করার পর স্বাভাবিক সময় কভার হয়), বা scholarship-এর বাইরে সরাসরি university-র নিজস্ব doctoral programme-এ আবেদন করতে পারেন। এর বাইরে ভর্তির শর্ত, আবেদনের সময় আর supervisor-এর ব্যবস্থা প্রতিটি university-র নিজস্ব doctoral school ঠিক করে, সাধারণ নিয়ম হিসেবে এখানে যাচাই হয়নি।'),
            CHECK_UNI,
          ],
          [CZ_MSMT_SCHOLARSHIPS, CZ_CTU_ENTRANCE],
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
          [b('No general rule: each doctoral school sets its own — example Masaryk FSS doctoral programmes require proof of English at minimum B2 (or equivalent) plus recommendations, and list English doctoral tuition EUR 750/semester (EUR 1,500/year). The government scholarship route requires its own online English entrance test. Get your doctoral programme English minimum and tuition in writing before applying.', 'সাধারণ নিয়ম নেই: প্রতিটি doctoral school নিজে ঠিক করে — উদাহরণ Masaryk FSS doctoral programme-এ অন্তত B2 English প্রমাণ (বা সমমান) ও recommendation লাগে, আর ইংরেজি doctoral tuition EUR 750/সেমিস্টার (EUR 1,500/বছর) তালিকাভুক্ত। সরকারি scholarship route-এ নিজস্ব online English entrance test লাগে। আবেদনের আগে doctoral programme-এর English ন্যূনতম ও tuition লিখিতভাবে নিন।')],
          [CZ_MSMT_SCHOLARSHIPS, CZ_MUNI_FSS_ENGLISH],
          { status: 'partly-verified' },
        ),
      ],
    },
    ...commonTail(),
  ],
};

// ------------------------------------------------------------------ the country

export const CZ_GUIDE: CountryGuide = {
  code: 'CZ',
  checkedAt: CZ_READ,
  sourcesPerSection: true,
  intro: b(
    "The Czech Republic has no national joint application: you apply directly to each university — often each faculty — with its own entrance requirements, deadline and, for English-taught programmes, its own tuition fee; Czech-taught programmes stay tuition-free for any nationality (for the standard length of study plus one year). Non-EU/EEA students apply for a long-term visa for studies (consular fee CZK 2,500, decided within 60 days) or a long-term residence permit for studies - Bangladeshi applicants lodge in New Delhi, not Dhaka/VFS on official pages read - need funds tied to the Czech subsistence minimum (CZK 115,810 for a one-year stay) and comprehensive insurance of at least EUR 400,000, and can generally work on a full-time accredited programme without a separate work permit. Encouragingly, the Czech Government\'s scholarship for developing countries names Bangladesh as an eligible country for selected English-taught master\'s and doctoral programmes. After graduating, you may apply once for a 9-month permit to look for work or start a business. This guide is built from the Ministry of the Interior\'s Information Portal for Foreigners (ipc.gov.cz), the Ministry of Foreign Affairs, the Ministry of Education, Youth and Sports, the government-backed Study in Czechia portal, and university pages.",
    "Czech Republic-এ কোনো জাতীয় joint application নেই: সরাসরি প্রতিটি university-তে — প্রায়ই প্রতিটি faculty-তে — আবেদন করতে হয়, নিজস্ব ভর্তির শর্ত, deadline আর, ইংরেজি-মাধ্যম programme-এর জন্য, নিজস্ব tuition fee সহ; Czech-মাধ্যম programme যে কোনো জাতীয়তার জন্য tuition-free থাকে (পড়ার স্বাভাবিক সময় + এক বছর পর্যন্ত)। EU/EEA-র বাইরের student-রা পড়ার জন্য long-term visa-এর আবেদন করেন (consular fee CZK 2,500, ৬০ দিনের মধ্যে সিদ্ধান্ত) বা long-term residence permit - Bangladesh-এর আবেদনকারীরা পড়া অফিসিয়াল পেজ অনুযায়ী New Delhi-তে জমা দেন, Dhaka/VFS-এ নয় - Czech subsistence minimum-এর সাথে যুক্ত টাকা লাগে (এক বছরের থাকার জন্য CZK 115,810) আর অন্তত EUR 400,000-এর comprehensive insurance, আর সাধারণত full-time accredited programme-এ আলাদা work permit ছাড়াই কাজ করা যায়। সুখবর হলো, Czech সরকারের developing countries-এর scholarship নির্বাচিত ইংরেজি-মাধ্যম master\'s আর doctoral programme-এর জন্য Bangladesh-কে যোগ্য দেশ হিসেবে নামে। পড়া শেষে, একবার কাজ খোঁজা বা ব্যবসা শুরুর জন্য ৯-মাসের permit-এর আবেদন করা যায়। এই guide Ministry of the Interior-এর Information Portal for Foreigners (ipc.gov.cz), Ministry of Foreign Affairs, Ministry of Education, Youth and Sports, government-backed Study in Czechia portal, আর university-র page থেকে তৈরি।",
  ),
  overview: [
    qa(
      'mistakes',
      b('Which mistakes should you avoid?', 'কোন ভুলগুলো এড়াবেন?'),
      [b('Points from the official sources:', 'Official source থেকে:')],
      [CZ_IPC_LT_VISA, CZ_IPC_FUNDS, CZ_IPC_INSURANCE, CZ_MSMT_SCHOLARSHIPS, CZ_STUDYIN_WORK],
      {
        kind: 'guidance',
        list: [
          b('Assuming all public universities are tuition-free — only Czech-taught programmes are; English-taught programmes charge fees that vary widely by university and faculty.', 'ধরে নেওয়া যে সব public university tuition-free — শুধু Czech-মাধ্যম programme তাই; ইংরেজি-মাধ্যম programme-এর fee university আর faculty অনুযায়ী ব্যাপকভাবে আলাদা।'),
          b('Using a flat proof-of-funds figure instead of the official 15x + 2x-per-month subsistence-minimum formula for your exact stay length.', 'আপনার সঠিক থাকার সময়ের জন্য official 15x + 2x-per-month subsistence-minimum formula-র বদলে একটি স্থির proof-of-funds সংখ্যা ব্যবহার করা।'),
          b('Looking for one national application deadline — each Czech university (often each faculty) sets its own.', 'একটি জাতীয় আবেদনের শেষ তারিখ খোঁজা — প্রতিটি Czech university (প্রায়ই প্রতিটি faculty) নিজের তারিখ ঠিক করে।'),
          b('Missing the Czech government scholarship\'s annual window (21 August–30 September for the following academic year) because it is easy to assume Bangladesh is not on a European scholarship\'s country list — here it is.', 'Czech সরকারের scholarship-এর বছরের একমাত্র সময় (পরের শিক্ষাবর্ষের জন্য ২১ August–৩০ September) মিস করা, কারণ ধরে নেওয়া সহজ যে কোনো European scholarship-এর দেশের তালিকায় Bangladesh নেই — কিন্তু এখানে আছে।'),
          b('Assuming you can lodge the study visa in Dhaka or at VFS - official pages put Bangladeshi study submission in New Delhi, in limited registration windows.', 'ধরে নেওয়া যে study visa Dhaka-তে বা VFS-এ জমা দেওয়া যাবে - অফিসিয়াল পেজ অনুযায়ী Bangladesh-এর study জমা New Delhi-তে, সীমিত registration জানালায়।'),
          b('Forgetting to register with the Foreign Police within 3 business days of arrival (non-EU students) — check first whether your dormitory does this for you.', 'পৌঁছানোর ৩ কর্মদিনের মধ্যে Foreign Police-এর কাছে register করতে ভুলে যাওয়া (non-EU student) — প্রথমে দেখুন আপনার dormitory এটা করে দেয় কিনা।'),
        ],
      },
    ),
  ],
  faqs: [
    qa('requirements', b("What do you need to study a Bachelor\'s in the Czech Republic from Bangladesh?", "Bangladesh থেকে Czech Republic-এ Bachelor\'s পড়তে কী কী লাগে?"), [b('A secondary-school certificate that qualifies you for higher education, the university/faculty\'s own entrance requirements and English proof, the admission-procedure fee (around CZK 1,050 at CTU), tuition paid once admitted (unless Czech-taught, which is free), proof of funds, insurance and a long-term visa or residence permit for studies (CZK 2,500).', 'উচ্চশিক্ষার যোগ্যতা দেয় এমন secondary-school সনদ, university/faculty-র নিজস্ব ভর্তির শর্ত আর English প্রমাণ, admission-procedure fee (CTU-তে প্রায় CZK 1,050), ভর্তির পর tuition দেওয়া (Czech-মাধ্যম না হলে, যা বিনা খরচে), টাকার প্রমাণ, insurance আর পড়ার জন্য long-term visa বা residence permit (CZK 2,500)।')], [CZ_CTU_ENTRANCE, CZ_IPC_LT_VISA]),
    qa('hsc', b("Can you go straight into a Bachelor\'s after HSC?", "HSC শেষ করে কি সরাসরি Bachelor\'s-এ যাওয়া যায়?"), [b('Possibly, but not automatically: HSC must pass nostrification (regional authority, CZK 3,000, possible recognition exam) or faculty verification (that programme/round only, examples CZK 800-900), plus the faculty entrance test and English B2 (example IELTS 5.5). How Bangladeshi HSC subjects/GPA are judged is not verified - email the faculty your HSC/transcript before paying and ask the four questions in the Bachelor HSC answer.', 'সম্ভব, কিন্তু স্বয়ংক্রিয় নয়: HSC-কে nostrification (regional authority, CZK 3,000, recognition exam হতে পারে) বা faculty verification (শুধু ওই programme/round, উদাহরণ CZK 800-900) পাস করতে হবে, সঙ্গে faculty entrance test আর English B2 (উদাহরণ IELTS 5.5)। Bangladesh-এর HSC বিষয়/GPA কীভাবে বিচার হয় যাচাই হয়নি - fee দেওয়ার আগে faculty-কে HSC/transcript email করে Bachelor HSC উত্তরের চারটি প্রশ্ন জিজ্ঞাসা করুন।')], [CZ_MSMT_RECOGNITION, CZ_MUNI_RECOGNITION, CZ_CTU_FIT_BACHELOR], { status: 'partly-verified' }),
    qa('cost', b('How much does it cost to study in the Czech Republic?', 'Czech Republic-এ পড়াশোনার খরচ কত?'), [b('Czech-taught programmes are free at public universities for any nationality (for the standard length plus one year). English-taught programmes charge fees that vary widely: CTU FIT CZK 64,000/semester, CTU Electrical CZK 110,000/year bachelor; exact programme fee only. You also need funds to show for your visa (CZK 115,810 for a one-year stay, official formula - shown, not paid) and the visa/permit fee (CZK 2,500). First-year estimate (known items only, estimate not a promise): CTU FIT bachelor tuition CZK 64,000/semester = CZK 128,000/year + application CZK 1,050 + visa CZK 2,500 + recognition CZK 800-3,000 = about CZK 132,350-134,550 before living costs; CTU Electrical bachelor CZK 110,000 tuition gives about CZK 114,350-116,550 on the same basis. Living estimates (official, not a promise): Prague partial dormitory+canteen lunches+transport CZK 73,560/year, giving CTU FIT about CZK 205,910-208,110 and CTU Electrical bachelor about CZK 187,910-190,110 before other food/personal costs; Brno total EUR 7,200-10,200/year (Masaryk FSS 2026, not converted). Still unknown: insurance premium (EUR 400,000 is coverage, not price), travel to New Delhi/Czechia, translation/superlegalisation fees — get written quotes before paying. Charles EUR 40-30,620 range is not a budget figure. Do not add the CZK 115,810 proof as an extra fee, but do hold real living money separately.', 'Czech-মাধ্যম programme public university-তে যে কোনো জাতীয়তার জন্য বিনা খরচে (স্বাভাবিক সময় + এক বছর পর্যন্ত)। ইংরেজি-মাধ্যম programme-এর fee ব্যাপকভাবে আলাদা: CTU FIT সেমিস্টারে CZK 64,000, CTU Electrical bachelor CZK 110,000/বছর; শুধু সঠিক programme fee। Visa-র জন্য টাকা দেখাতেও হয় (official formula অনুযায়ী এক বছরের থাকার জন্য CZK 115,810 - দেখানোর, দেওয়ার নয়) আর visa/permit fee (CZK 2,500)। প্রথম বছরের estimate (শুধু জানা খাত, estimate প্রতিশ্রুতি নয়): CTU FIT bachelor tuition সেমিস্টারে CZK 64,000 = বছরে CZK 128,000 + application CZK 1,050 + visa CZK 2,500 + recognition CZK 800-3,000 = থাকা-খাওয়ার আগে প্রায় CZK 132,350-134,550; CTU Electrical bachelor tuition CZK 110,000 হলে একই হিসাবে প্রায় CZK 114,350-116,550। থাকার estimate (অফিসিয়াল, প্রতিশ্রুতি নয়): Prague আংশিক dormitory+canteen lunch+transport CZK 73,560/বছর, ফলে CTU FIT প্রায় CZK 205,910-208,110 আর CTU Electrical bachelor প্রায় CZK 187,910-190,110 অন্য খাওয়া/ব্যক্তিগত খরচের আগে; Brno মোট EUR 7,200-10,200/বছর (Masaryk FSS 2026, রূপান্তর ছাড়া)। এখনো অজানা: insurance premium (EUR 400,000 coverage, দাম নয়), New Delhi/Czechia যাওয়া, translation/superlegalisation fee — টাকা দেওয়ার আগে লিখিত quote নিন। Charles EUR 40-30,620 range বাজেটের সংখ্যা নয়। CZK 115,810 প্রমাণকে fee হিসেবে উপরে যোগ করবেন না, কিন্তু আসল থাকার টাকা আলাদা রাখুন।')], [CZ_CUNI_TUITION, CZ_CTU_FIT_BACHELOR, CZ_IPC_FUNDS, CZ_IPC_LT_VISA], { status: 'partly-verified' }),
    qa('ielts', b('How much IELTS do you need for the Czech Republic?', 'Czech Republic-এ IELTS কত লাগে?'), [b('Set by each university/faculty; example bachelor B2 minimum IELTS 5.5 at Masaryk FSS/CTU FIT (5.5-6.5 is the B2 band); master examples range from no stated level (Masaryk Science) to IELTS 7.0 C1 (Masaryk Education). No national minimum — programme minimum in writing.', 'প্রতিটি university/faculty নিজে ঠিক করে; উদাহরণ bachelor B2 ন্যূনতম IELTS 5.5 Masaryk FSS/CTU FIT-এ (5.5-6.5 B2 band); master উদাহরণ নির্দিষ্ট level নেই (Masaryk Science) থেকে IELTS 7.0 C1 (Masaryk Education) পর্যন্ত। জাতীয় ন্যূনতম নেই — programme ন্যূনতম লিখিতভাবে নিন।')], [CZ_MUNI_APPLY], { status: 'partly-verified' }),
    qa('visa', b('What do you need for the visa or residence permit?', 'Visa বা residence permit-এর জন্য কী কী লাগে?'), [b('An acceptance letter from your university, proof of funds (the official subsistence-minimum formula), proof of accommodation, comprehensive insurance of at least EUR 400,000, a criminal-record document, and the CZK 2,500 fee for a long-term visa for studies (decided within 60 days).', 'University-র acceptance letter, টাকার প্রমাণ (official subsistence-minimum formula), থাকার জায়গার প্রমাণ, অন্তত EUR 400,000-এর comprehensive insurance, অপরাধমুক্ত থাকার document, আর পড়ার জন্য long-term visa-এর CZK 2,500 fee (৬০ দিনের মধ্যে সিদ্ধান্ত)।')], [CZ_IPC_LT_VISA, CZ_IPC_FUNDS, CZ_IPC_INSURANCE]),
    qa('work', b('Can you work while studying in the Czech Republic?', 'Czech Republic-এ পড়ার পাশাপাশি কাজ করা যায়?'), [b('Yes: a non-EU student on a full-time accredited university programme does not need a separate work permit (the employer must report the job); most part-time student jobs run on a DPP (up to 300 hours/year per employer) or DPČ (up to an average of 20 hours/week) agreement.', 'হ্যাঁ: full-time accredited university programme-এর non-EU student-দের আলাদা work permit লাগে না (employer-কে কাজ report করতে হয়); অধিকাংশ part-time student job DPP (এক employer-এর জন্য বছরে ৩০০ ঘণ্টা পর্যন্ত) বা DPČ (সপ্তাহে গড়ে ২০ ঘণ্টা পর্যন্ত) agreement-এ চলে।')], [CZ_STUDYIN_WORK], { status: 'partly-verified' }),
    qa('scholarships', b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'), [b('Yes: the Czech Government\'s scholarship for developing countries names Bangladesh as eligible for selected English-taught master\'s and doctoral programmes, covering the standard length of study. Applicants must already hold the previous degree and pass an online English test; the annual application window runs from late August to 30 September for the following academic year.', 'হ্যাঁ: Czech সরকারের developing countries-এর scholarship নির্বাচিত ইংরেজি-মাধ্যম master\'s আর doctoral programme-এর জন্য Bangladesh-কে যোগ্য দেশ হিসেবে নামে, যা পড়ার স্বাভাবিক সময় কভার করে। আবেদনকারীদের আগের degree থাকতে হবে আর online English test পাস করতে হবে; পরের শিক্ষাবর্ষের জন্য বছরের আবেদনের সময় August-এর শেষ থেকে ৩০ September পর্যন্ত।')], [CZ_MSMT_SCHOLARSHIPS, CZ_MZV_SCHOLARSHIP_BD]),
    qa('after', b('Can you stay in the Czech Republic after graduating?', 'পড়া শেষে Czech Republic-এ থাকা যায়?'), [b('Yes: a 9-month residence permit (not extendable) to look for work or start a business, costing CZK 2,500 and decided within 60 days, applied for in person before your study permit expires.', 'হ্যাঁ: কাজ খোঁজা বা ব্যবসা শুরুর জন্য ৯-মাসের residence permit (extend করা যায় না), CZK 2,500 খরচ, ৬০ দিনের মধ্যে সিদ্ধান্ত, আপনার study permit শেষ হওয়ার আগে সশরীরে আবেদন করতে হয়।')], [CZ_IPC_JOBSEEK]),
    qa('funds', b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'), [b('Tied to the Czech subsistence minimum (CZK 3,130/month since 2023): 15 times that amount, plus 2 times for every further month of your stay. For a one-year stay this is CZK 115,810.', 'Czech subsistence minimum-এর (2023 থেকে মাসে CZK 3,130) সাথে যুক্ত: তার 15 গুণ, সাথে থাকার প্রতিটি পরের মাসের জন্য 2 গুণ। এক বছরের থাকার জন্য এটা CZK 115,810।')], [CZ_IPC_FUNDS]),
    qa('documents', b('Which documents are needed?', 'কী কী documents লাগে?'), [b('Before admission (university): passport, certificates and transcripts, an English proof. After admission (visa/residence permit): acceptance letter, proof of funds, proof of accommodation, an insurance certificate, a criminal-record document, and — after arrival — registration with the Foreign Police.', 'ভর্তির আগে (university): passport, সনদ আর transcript, English প্রমাণ। ভর্তির পরে (visa/residence permit): acceptance letter, টাকার প্রমাণ, থাকার জায়গার প্রমাণ, insurance certificate, অপরাধমুক্ত থাকার document, আর — পৌঁছানোর পরে — Foreign Police-এর কাছে registration।')], [CZ_IPC_LT_VISA, CZ_IPC_FUNDS, CZ_IPC_INSURANCE]),
    qa('masters', b("What do you need for a Master\'s?", "Master\'s-এ কী লাগে?"), [b("A recognised bachelor\'s degree and the university/faculty\'s own requirements; English-taught tuition varies widely by faculty, but the Czech government scholarship names Bangladesh as eligible for selected English-medium master\'s programmes.", "স্বীকৃত bachelor\'s degree আর university/faculty-র নিজস্ব শর্ত; ইংরেজি-মাধ্যম tuition faculty অনুযায়ী ব্যাপকভাবে আলাদা, কিন্তু Czech সরকারের scholarship নির্বাচিত ইংরেজি-মাধ্যম master\'s programme-এর জন্য Bangladesh-কে যোগ্য দেশ হিসেবে নামে।")], [CZ_CTU_ENTRANCE, CZ_MSMT_SCHOLARSHIPS]),
    qa('phd', b('What do you need for a PhD?', 'PhD-তে কী লাগে?'), [b('A recognised master\'s degree; apply to a university\'s own doctoral programme, or through the Czech government scholarship\'s English-taught doctoral route, which names Bangladesh as eligible. Entry rules outside the scholarship are set per university (not verified here as general rules).', 'স্বীকৃত master\'s degree; university-র নিজস্ব doctoral programme-এ আবেদন করুন, বা Czech সরকারের scholarship-এর ইংরেজি-মাধ্যম doctoral route-এর মাধ্যমে, যা Bangladesh-কে যোগ্য দেশ হিসেবে নামে। Scholarship-এর বাইরে ভর্তির নিয়ম প্রতিটি university ঠিক করে (সাধারণ নিয়ম হিসেবে এখানে যাচাই হয়নি)।')], [CZ_MSMT_SCHOLARSHIPS, CZ_CTU_ENTRANCE], { status: 'partly-verified' }),
    qa('universities', b('Which universities are there?', 'কোন কোন university আছে?'), [b('Brno University of Technology (Brno), Charles University (Prague), Czech Technical University in Prague (CTU FIT/Electrical examples in guide) and Masaryk University (Brno) — alphabetical, not quality order; exact programme/tuition per faculty in the degree Universities section.', 'Brno University of Technology (Brno), Charles University (Prague), Czech Technical University in Prague (guide-এ CTU FIT/Electrical উদাহরণ) আর Masaryk University (Brno) — বর্ণানুক্রমে, মান অনুযায়ী নয়; সঠিক programme/tuition faculty অনুযায়ী degree Universities অংশে।')], [CZ_CUNI_TUITION]),
    qa('family', b('Can your spouse or children come with you?', 'আপনার spouse বা সন্তান কি সঙ্গে আসতে পারে?'), [b('Not automatically with a student visa. Two official routes were read: (1) long-term visa for family purposes (max 1 year) for an elementary family living with a residence-permit holder - work needs a work permit; (2) long-term residence permit for family reunification, where for a spouse the sponsor must hold a long-term/permanent permit and have resided in Czechia at least 15 months, and both spouses must be at least 20 (fee CZK 2,500 on the embassy page read; decision up to 270 days from abroad). Income rule (embassy page): total monthly family income after reunification must be at least the sum of living-minimum amounts for all family members plus normative housing costs (or proven actual reasonable housing costs); housing and insurance conditions also apply. The exact current living-minimum/normative-housing amounts and who counts as elementary family / child age limit were not verified from an official page in this check — before any plan or payment, ask the Ministry (ipc.gov.cz) and New Delhi Embassy in writing, in this order: (1) with my study residence permit and 15 months, which route fits my spouse/children (ages stated)? (2) exact monthly income figure for our family size and city, and which income documents count? (3) housing size/contract and insurance required? Get the figure in writing; do not rely on agent numbers. Do not assume a first-year bachelor student can bring family immediately.', 'Student visa-র সঙ্গে স্বয়ংক্রিয়ভাবে নয়। দুটি অফিসিয়াল পথ পড়া হয়েছে: (১) family purposes long-term visa (সর্বোচ্চ ১ বছর) residence-permit ধারীর সঙ্গে থাকা elementary family-র জন্য - কাজে work permit লাগে; (২) family reunification long-term residence permit, যেখানে spouse-এর ক্ষেত্রে sponsor-এর long-term/permanent permit থাকতে হবে, Czechia-তে অন্তত ১৫ মাস থাকতে হবে, আর দুই spouse-এরই বয়স অন্তত ২০ হতে হবে (পড়া embassy পেজে fee CZK 2,500; বিদেশ থেকে সিদ্ধান্ত সর্বোচ্চ ২৭০ দিন)। আয়ের নিয়ম (embassy পেজ): reunification-এর পর পরিবারের মোট মাসিক আয় অন্তত সব সদস্যের living-minimum অঙ্কের যোগ + normative housing খরচ (বা প্রমাণিত আসল যুক্তিসংগত বাসা খরচ) হতে হবে; বাসা ও insurance শর্তও আছে। সঠিক বর্তমান living-minimum/normative-housing অঙ্ক আর elementary family কারা / সন্তানের বয়সসীমা এই যাচাইয়ে অফিসিয়াল পেজ থেকে যাচাই হয়নি — কোনো পরিকল্পনা বা টাকা দেওয়ার আগে এই ক্রমে Ministry (ipc.gov.cz) ও New Delhi Embassy-কে লিখিতভাবে জিজ্ঞাসা করুন: (১) আমার study residence permit ও ১৫ মাসে spouse/সন্তানদের (বয়স উল্লেখ করে) কোন পথ? (২) আমাদের পরিবারের আকার ও শহরের জন্য সঠিক মাসিক আয়ের অঙ্ক, কোন আয়ের document চলবে? (৩) বাসার আকার/contract ও insurance কী লাগবে? অঙ্ক লিখিতভাবে নিন; agent-এর সংখ্যায় নির্ভর করবেন না। প্রথম বছরের bachelor student সঙ্গে সঙ্গে পরিবার আনতে পারবেন ধরে নেবেন না।')], [CZ_IPC_FAMILY, CZ_MZV_FAMILY], { status: 'partly-verified' }),
    qa('first-steps', b('What should you do first?', 'আপনি প্রথমে কী করবেন?'), [b('1) Pick exact programmes/faculties and email each with your HSC or degree/transcript asking recognition route, entrance test from Bangladesh, English/Czech level, exact tuition and deadline - before paying. 2) If master/PhD and scholarship-minded, note the government scholarship 2027/2028 window closed 30 September 2026; prepare documents/English test for the next call and re-check Bangladesh eligibility. 3) After admission, ask the university about Rezim Student nomination and email New Delhi consulate for the next Bangladeshi study registration date - submission is in New Delhi on official pages read, not Dhaka/VFS. 4) Prepare funds proof in your own name by formula (CZK 115,810 for one year; ask Embassy about sponsor/statement/tuition-separate in writing), accommodation proof, EUR 400,000-coverage insurance quotes confirmed by Embassy/university, superlegalisation and certified Czech translations. Start 12 months before intake; for a multi-year degree ask about lodging a residence permit directly, not only a visa.', '১) সঠিক programme/faculty বাছুন আর প্রতিটিকে HSC বা degree/transcript দিয়ে email করে recognition পথ, Bangladesh থেকে entrance test, English/Czech level, সঠিক tuition ও deadline জিজ্ঞাসা করুন - fee দেওয়ার আগে। ২) Master/PhD ও scholarship চাইলে খেয়াল করুন সরকারি scholarship 2027/2028 জানালা ৩০ September 2026-এ বন্ধ হয়েছে; পরের call-এর জন্য document/English test প্রস্তুত করুন আর Bangladesh যোগ্যতা আবার দেখুন। ৩) ভর্তির পর university-কে Rezim Student nomination নিয়ে জিজ্ঞাসা করুন আর New Delhi consulate-এ Bangladesh-এর study registration-এর পরের তারিখ email করুন - পড়া অফিসিয়াল পেজ অনুযায়ী জমা New Delhi-তে, Dhaka/VFS-এ নয়। ৪) নিজের নামে formula অনুযায়ী funds প্রমাণ (এক বছরে CZK 115,810; sponsor/statement/tuition আলাদা কিনা Embassy-কে লিখিতভাবে জিজ্ঞাসা করুন), থাকার প্রমাণ, Embassy/university নিশ্চিত করা EUR 400,000-coverage insurance quote, superlegalisation ও certified Czech translation প্রস্তুত করুন। Intake-এর ১২ মাস আগে শুরু করুন; বহু বছরের degree হলে শুধু visa নয়, সরাসরি residence permit জমার কথা জিজ্ঞাসা করুন।')], [CZ_MZV_NEWDELHI_BOOKING, CZ_MSMT_SCHOLARSHIPS, CZ_IPC_FUNDS]),
    qa('bangladesh', b('What should a Bangladeshi student know?', 'Bangladesh-এর student-দের কী জানা দরকার?'), [
      b('Verified for Bangladesh: the Czech Government\'s scholarship for developing countries names Bangladesh as eligible for selected English-taught master\'s and doctoral programmes for the 2027/2028 academic year, confirmed separately by the Czech Embassy in New Delhi, with an online application period until 30 September 2026 (now closed). Visa submission for Bangladeshi study applicants is through the Czech Embassy in New Delhi (Dhaka has only an Honorary Consulate; no Dhaka/VFS route on official pages read). How individual faculties judge Bangladeshi HSC/degree documents in recognition, and exact legalisation/translation, still need written faculty/embassy confirmation.', 'Bangladesh-এর জন্য যাচাই করা: Czech সরকারের developing countries-এর scholarship 2027/2028 শিক্ষাবর্ষের জন্য নির্বাচিত ইংরেজি-মাধ্যম master\'s আর doctoral programme-এর জন্য Bangladesh-কে যোগ্য দেশ হিসেবে নামে, New Delhi-তে Czech Embassy আলাদাভাবে এটা নিশ্চিত করেছে, online আবেদনের সময় ৩০ September 2026 পর্যন্ত (এখন বন্ধ)। Bangladesh-এর study আবেদনকারীদের visa জমা New Delhi-তে Czech Embassy দিয়ে (Dhaka-তে শুধু Honorary Consulate; পড়া অফিসিয়াল পেজে Dhaka/VFS পথ নেই)। Faculty-গুলো recognition-এ Bangladesh-এর HSC/degree document কীভাবে বিচার করে, আর সঠিক legalisation/translation, এখনো faculty/embassy-র লিখিত নিশ্চিতকরণ লাগবে।'),
    ], [CZ_MSMT_SCHOLARSHIPS, CZ_MZV_SCHOLARSHIP_BD]),
  ],
  life: [
    qa('health-care', b('How does healthcare work?', 'চিকিৎসা ব্যবস্থা কেমন?'), [b('As a student you need travel/comprehensive medical insurance covering at least EUR 400,000 per insured event for your visa or residence permit, arranged with any insurer authorised in the Czech Republic since September 2023; you do not need a separate certificate once you are in the Czech public health insurance system.', 'Student হিসেবে visa বা residence permit-এর জন্য প্রতি insured event-এ অন্তত EUR 400,000 কভার করা travel/comprehensive medical insurance লাগে, September 2023 থেকে Czech Republic-এ অনুমোদিত যে কোনো insurer-এর সাথে ঠিক করা যায়; Czech public health insurance system-এ ঢুকে গেলে আলাদা certificate লাগে না।')], [CZ_IPC_INSURANCE]),
  ],
  documents: CZ_DOCUMENTS,
  degrees: { bachelors: BACHELORS, masters: MASTERS, phd: PHD },
  factors: [
    { id: 'public-tuition', kind: 'estimate', status: 'partly-verified', value: { min: 0, unit: 'CZK/year', text: b('Free for Czech-taught programmes (any nationality); English-taught examples: CTU FIT CZK 64,000/semester, CTU Electrical CZK 110,000/year bachelor; exact programme fee only (Charles range not usable for budgeting).', 'Czech-মাধ্যম programme-এ বিনা খরচে (যে কোনো জাতীয়তা); ইংরেজি-মাধ্যম উদাহরণ: CTU FIT সেমিস্টারে CZK 64,000, CTU Electrical bachelor CZK 110,000/বছর; শুধু সঠিক programme fee (Charles range বাজেটে ব্যবহারযোগ্য নয়)।') }, source: CZ_CUNI_TUITION },
    { id: 'funds-to-show', kind: 'fact', status: 'verified', value: { min: 115810, unit: 'CZK/year', text: b('CZK 115,810 for a one-year stay, by the official 15x + 2x-per-month subsistence-minimum formula (CZK 3,130/month since 2023).', 'এক বছরের থাকার জন্য CZK 115,810, official 15x + 2x-per-month subsistence-minimum formula অনুযায়ী (2023 থেকে মাসে CZK 3,130)।') }, source: CZ_IPC_FUNDS },
    { id: 'work-during-study', kind: 'fact', status: 'partly-verified', value: { max: 20, unit: 'hours/week', text: b('No separate work permit needed on a full-time accredited programme; most part-time jobs run on a DPP (300 hours/year/employer) or DPČ (avg. 20 hours/week) agreement.', 'Full-time accredited programme-এ আলাদা work permit লাগে না; অধিকাংশ part-time job DPP (বছরে ৩০০ ঘণ্টা/employer) বা DPČ (গড়ে সপ্তাহে ২০ ঘণ্টা) agreement-এ চলে।') }, source: CZ_STUDYIN_WORK },
    { id: 'post-study-stay', kind: 'fact', status: 'verified', value: { max: 9, unit: 'months', text: b('Permit to look for work or start a business for up to 9 months, not extendable.', 'কাজ খোঁজা বা ব্যবসা শুরুর জন্য সর্বোচ্চ ৯ মাসের permit, extend করা যায় না।') }, source: CZ_IPC_JOBSEEK },
    { id: 'visa-fee', kind: 'fact', status: 'verified', value: { min: 2500, unit: 'CZK', text: b('CZK 2,500 for a long-term visa for the purpose of studies, decided within 60 days.', 'পড়ার জন্য long-term visa-র জন্য CZK 2,500, ৬০ দিনের মধ্যে সিদ্ধান্ত।') }, source: CZ_IPC_LT_VISA },
  ],
};
