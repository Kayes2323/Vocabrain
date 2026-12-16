import type { Bilingual, SourceRef } from '@/lib/models';
import type { CountryGuide, DegreeGuide, GuideAnswer, GuideCost, GuideDocument, GuideKind, GuideStatus } from '@/lib/abroad/guides';
import {
  FI_ADMISSIONS,
  FI_AFTER,
  FI_AFTER_EXT,
  FI_DOCTORAL_FUNDING,
  FI_DVISA,
  FI_EDUFI_END,
  FI_FEES,
  FI_APP_FEE,
  FI_EMB_RP,
  FI_EMB_VERIFY,
  FI_FUNDING,
  FI_INCOME,
  FI_INSURANCE,
  FI_JOINT_2027,
  FI_OKM_TUITION,
  FI_PERMIT,
  FI_PR_2026,
  FI_SCHOLARSHIP_FACTS,
  FI_SCHOLARSHIPS_PAGE,
  FI_READ,
  FI_UH_FEES,
} from './fi-sources';

/**
 * Finland reading guide, researched on its own from Finnish official sources
 * (Migri, Finland abroad: Bangladesh, Studyinfo.fi, Study in Finland and
 * university pages). Nothing is taken from another country's guide. Amounts
 * stay in euros (EUR) and are never converted. It covers English-taught
 * programmes for non-EU/EEA (Bangladeshi) students.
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
  'Requirements are not the same for every Finnish programme: each university and programme sets its own, including English test scores and entrance exams. Always check the programme on Studyinfo.fi and the university page.',
  'সব Finnish programme-এ শর্ত এক নয়: প্রতিটি university আর programme নিজের শর্ত ঠিক করে, English test score আর entrance exam-সহ। Studyinfo.fi-তে programme আর university-র page অবশ্যই দেখে নিন।',
);

// ------------------------------------------------------------------ shared answers

const permit = (id: string) =>
  qa(
    id,
    b('What do you need for a Finnish residence permit for studies?', 'Finland-এর পড়ার residence permit-এর জন্য কী কী লাগে?'),
    [
      b(
        'Admission to a Finnish institution for studies that end in a degree, proof that the tuition fee is paid (or a scholarship), at least EUR 800 a month for living — for studies of a year or longer, EUR 9,600 must be in your own bank account when you apply, with a bank statement for the past six months; a sponsor promise is not accepted — and private insurance covering medical and medicine costs. The processing fee is EUR 600 online (EUR 750 on paper). Higher-education degree students get a continuous (A) permit, usually for the whole duration of the studies. You cannot cover the first permit with future work income.',
        'Finland-এর প্রতিষ্ঠানে degree-র জন্য ভর্তি, tuition fee দেওয়ার প্রমাণ (বা scholarship), থাকার জন্য মাসে অন্তত EUR 800 — এক বছর বা বেশি পড়লে আবেদনের সময় নিজের bank account-এ EUR 9,600 থাকতে হবে, গত ছয় মাসের bank statement-সহ; sponsor-এর প্রতিশ্রুতি গ্রহণ করা হয় না — আর চিকিৎসা ও ওষুধের খরচ কভার করা private insurance। Processing fee online-এ EUR 600 (কাগজে EUR 750)। Higher education degree-র student-রা ধারাবাহিক (A) permit পান, সাধারণত পুরো পড়ার মেয়াদের জন্য। প্রথম permit-এর টাকা ভবিষ্যতের কাজের আয় দিয়ে দেখানো যায় না।',
      ),
      b(
        'From Bangladesh: apply in Migri\'s online service Enter Finland, then book an appointment and prove your identity with your passport at the VFS Global Application Centre in New Delhi (India). You can pay in Enter Finland or at the centre, plus a possible VFS service fee; the fee is not refunded if you cancel or are refused. Family-tie certificates of Bangladeshi origin (birth, marriage, bachelorhood/spinsterhood, divorce) that the Embassy must legalise first need Ministry of Foreign Affairs legalisation and VFS Global verification (from 3 November 2025; about 45 working days), so start early if you need them. You may also apply for a 100-day D visa with the permit to travel as soon as the permit is issued, collecting the card in Finland. Who can get it: you as a student (residence permit for studies), and your spouse and children under 18 applying at the same time for a family-ties permit; the parent or guardian of an underage student can also apply. It has its own fee in addition to the permit fee: in 2026, EUR 95 online or EUR 120 on paper (check Migri before paying, as fees can change). Migri advises it only if you can travel within two weeks of the decision, and advises against it if you must travel to another country to prove your identity or cannot leave your passport at the Finnish mission while the application is processed — both matter from Bangladesh, so check the sticker and passport arrangements before choosing it. What you should do now: prepare the six-month statement, insurance and the New Delhi trip (Indian visa) before you submit.',
        'Bangladesh থেকে: Migri-র online service Enter Finland-এ আবেদন, তারপর appointment নিয়ে New Delhi (India)-র VFS Global Application Centre-এ passport দিয়ে পরিচয় প্রমাণ করতে হয়। Fee Enter Finland-এ বা centre-এ দেওয়া যায়, সম্ভাব্য VFS service fee-সহ; বাতিল বা প্রত্যাখ্যান হলেও fee ফেরত হয় না। Bangladesh-এর পারিবারিক সনদ (জন্ম, বিয়ে, অবিবাহিত থাকার সনদ, তালাক) দূতাবাসকে সত্যায়ন করতে হলে আগে পররাষ্ট্র মন্ত্রণালয়ের সত্যায়ন আর VFS Global-এর যাচাই লাগে (৩ November 2025 থেকে; প্রায় ৪৫ কর্মদিবস), তাই লাগলে আগেভাগে শুরু করুন। Permit-এর সঙ্গে ১০০ দিনের D-visa-র আবেদনও করা যায়, যাতে permit হলেই যাওয়া যায় আর card Finland-এ সংগ্রহ করা যায়। কে পাবেন: student হিসেবে আপনি (পড়ার residence permit), আর একই সময়ে পারিবারিক permit-এর আবেদন করা আপনার স্বামী/স্ত্রী ও ১৮ বছরের কম সন্তান; অপ্রাপ্তবয়স্ক student-এর বাবা-মা বা অভিভাবকও আবেদন করতে পারেন। Permit fee-র বাইরে এর আলাদা fee আছে: 2026-এ online-এ EUR 95, কাগজে EUR 120 (দেওয়ার আগে Migri দেখুন, fee বদলাতে পারে)। Migri বলে সিদ্ধান্তের দুই সপ্তাহের মধ্যে যেতে পারলেই এটা করুন, আর পরিচয় প্রমাণে অন্য দেশে যেতে হলে বা আবেদন চলার সময় passport Finland-এর মিশনে রেখে আসতে না পারলে এটা না করতে বলে — Bangladesh থেকে দুটোই গুরুত্বপূর্ণ, তাই বেছে নেওয়ার আগে sticker আর passport-এর ব্যবস্থা যাচাই করুন। আপনি এখন কী করবেন: জমা দেওয়ার আগে ছয় মাসের statement, insurance আর New Delhi যাত্রা (India-র visa) তৈরি রাখুন।',
      ),
    ],
    [FI_PERMIT, FI_INCOME, FI_EMB_RP, FI_EMB_VERIFY, FI_DVISA, FI_FEES],
    { allDegrees: true },
  );

const funds = (id: string) =>
  qa(
    id,
    b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'),
    [b('At least EUR 800 a month. If your studies last one year or longer, you must have EUR 9,600 in your own bank account when you submit the application (proof for the first year, six-month statement); if they are shorter, EUR 800 for each month. If tuition is paid later, that amount must also be in your account — living money cannot pay tuition. Example calculation (not a bill): tuition EUR 13,000 unpaid + EUR 9,600 living = EUR 22,600 in the account. A living-cost grant counts: EUR 9,600 minus a EUR 2,000 grant = EUR 7,600 to show. If your institution gives free accommodation, the requirement is EUR 400 a month (EUR 270 with free meals too). Note: EUR 800 is Migri\'s minimum; Study in Finland puts realistic living costs at about EUR 900–1,200 a month, so budget above the minimum.', 'মাসে অন্তত EUR 800। পড়া এক বছর বা বেশি হলে আবেদন জমার সময় নিজের bank account-এ EUR 9,600 থাকতে হবে (প্রথম বছরের প্রমাণ, ছয় মাসের statement); কম হলে প্রতি মাসের জন্য EUR 800। Tuition পরে দিলে সেই টাকাও account-এ থাকতে হবে — থাকার টাকা দিয়ে tuition দেওয়া যায় না। হিসাবের উদাহরণ (bill নয়): বকেয়া tuition EUR 13,000 + থাকা EUR 9,600 = account-এ EUR 22,600। থাকার grant হিসেবে ধরা হয়: EUR 9,600 থেকে EUR 2,000 grant বাদ দিলে দেখাতে হয় EUR 7,600। প্রতিষ্ঠান বিনা খরচে বাসা দিলে শর্ত মাসে EUR 400 (বিনা খরচে খাবারও দিলে EUR 270)। মনে রাখুন: EUR 800 Migri-র সর্বনিম্ন; Study in Finland-এর হিসাবে বাস্তব থাকার খরচ মাসে প্রায় EUR 900–1,200, তাই সর্বনিম্নের বেশি বাজেট করুন।'), b('What you should do now: keep the money in your own account, keep the six-month history clean, and be ready to document where sponsor money came from if Migri asks.', 'আপনি এখন কী করবেন: টাকা নিজের account-এ রাখুন, ছয় মাসের ইতিহাস পরিষ্কার রাখুন, আর Migri চাইলে sponsor-এর টাকার উৎসের প্রমাণ দিতে তৈরি থাকুন।')],
    [FI_INCOME, FI_PERMIT],
    { allDegrees: true },
  );

const work = (id: string) =>
  qa(
    id,
    b('Can you work while studying in Finland?', 'Finland-এ পড়ার পাশাপাশি কাজ করা যায়?'),
    [b('Yes: with a residence permit for studies you may work in any field for an average of 30 hours a week (120 hours a month or 1,560 hours a year on average). Some weeks can be longer, and you may work full-time in holidays, as long as the yearly average stays within the limit. Internships and thesis work agreed in advance as part of your studies (for credits) are not limited; registering work as an internship afterwards does not remove the limit. Study in Finland warns part-time jobs can be hard to find, especially without Finnish or Swedish — do not make work your main funding plan.', 'হ্যাঁ: পড়ার residence permit নিয়ে যেকোনো ক্ষেত্রে গড়ে সপ্তাহে ৩০ ঘণ্টা কাজ করা যায় (গড়ে মাসে ১২০ বা বছরে ১,৫৬০ ঘণ্টা)। কোনো সপ্তাহে বেশি হতে পারে, ছুটিতে full-time-ও করা যায়, যদি বছরের গড় সীমার মধ্যে থাকে। পড়ার অংশ হিসেবে আগে থেকে চুক্তি করা (credit-এর জন্য) internship আর thesis-এর কাজে সীমা নেই; পরে কাজকে internship হিসেবে নথিভুক্ত করলে সীমা উঠে যায় না। Study in Finland সতর্ক করে part-time কাজ পাওয়া কঠিন হতে পারে, বিশেষ করে Finnish বা Swedish না জানলে — কাজকে মূল টাকার পরিকল্পনা করবেন না।')],
    [FI_PERMIT, FI_INCOME],
    { allDegrees: true },
  );

const after = (id: string) =>
  qa(
    id,
    b('Can you stay in Finland after graduating?', 'পড়া শেষে Finland-এ থাকা যায়?'),
    [b('Yes: after completing a degree in Finland you can apply for a residence permit to look for work or start a business, for up to two years, with an unrestricted right to work. You can take it in up to three parts of at least six months each, the last part ending within three years of the first part starting. Apply before your current permit expires as an extended permit, or later within five years of your study permit expiring. The exact fees were not re-verified on 2026-12-14 — check Migri before paying. It does not promise permanent residence: from 8 January 2026 permanent residence generally needs six years on an A permit plus B1 Finnish/Swedish and two years of work, but a master\'s, licentiate, doctoral or university bachelor\'s degree completed in Finland has its own path with developing language skills (A2 or 15 credits); a UAS bachelor\'s is not on that path.', 'হ্যাঁ: Finland-এ degree শেষ করে কাজ খোঁজা বা ব্যবসা শুরুর জন্য সর্বোচ্চ দুই বছরের residence permit-এর আবেদন করা যায়, সীমাহীন কাজের অধিকারসহ। এটা সর্বোচ্চ তিন ভাগে নেওয়া যায়, প্রতিটি অন্তত ছয় মাস, শেষ ভাগ প্রথম ভাগ শুরুর তিন বছরের মধ্যে শেষ হতে হবে। বর্তমান permit শেষ হওয়ার আগে extended permit হিসেবে, বা পরে study permit শেষের পাঁচ বছরের মধ্যে আবেদন করুন। সঠিক fee 2026-12-14-এ পুনঃযাচাই হয়নি — দেওয়ার আগে Migri দেখুন। এটা স্থায়ী বসবাসের নিশ্চয়তা দেয় না: ৮ January 2026 থেকে স্থায়ী বসবাসে সাধারণত A permit-এ ছয় বছর, B1 Finnish/Swedish আর দুই বছরের কাজ লাগে, কিন্তু Finland-এ করা master\'s, licentiate, doctoral বা university bachelor\'s degree-র আলাদা পথ আছে developing ভাষা দক্ষতায় (A2 বা ১৫ credit); UAS bachelor\'s সেই পথে নেই।'), b('What you should do now: learn Finnish or Swedish during your studies — it matters for both jobs and permanent residence.', 'আপনি এখন কী করবেন: পড়ার সময় Finnish বা Swedish শিখুন — চাকরি আর স্থায়ী বসবাস দুটোতেই কাজে লাগে।')],
    [FI_AFTER, FI_AFTER_EXT, FI_PR_2026],
    { allDegrees: true, status: 'partly-verified' },
  );

const insurance = (id: string) =>
  qa(
    id,
    b('What insurance do you need?', 'কী insurance লাগে?'),
    [
      b('Private insurance that covers medical and medicine expenses, valid throughout your stay (at least one year without interruption if studies exceed a year; renew it if the permit outlasts it). Migri sets one minimum sum insured, depending on how long your studies last — the two cases are alternatives, not two amounts you add together:', 'চিকিৎসা আর ওষুধের খরচ কভার করা private insurance, পুরো থাকার সময় জুড়ে বৈধ (পড়া এক বছরের বেশি হলে অন্তত এক বছর বিরতিহীন; permit তার চেয়ে লম্বা হলে নবায়ন করুন)। Migri পড়ার মেয়াদ অনুযায়ী একটি ন্যূনতম cover-এর অঙ্ক ঠিক করে — দুটি ক্ষেত্র বিকল্প, দুটি অঙ্ক যোগ করতে হয় না:'),
      b('In both cases the excess may be at most EUR 300, there must be no restrictions on validity, and it cannot be 90-day travel insurance. Note the wording carefully: Migri says the insurance in general must cover medical and medicine expenses, but its list states a minimum sum only for the category shown in your row — it does not state a separate EUR minimum for medicine in the under-two-years row, nor a separate EUR minimum for medical care in the two-years-or-more row (so EUR 120,000 medical cover is not listed as a requirement there). Before buying, get a policy whose certificate clearly shows medical and medicine cover, the sum insured and the excess, and check it against Migri\'s page. Attach the insurance certificate to your application.', 'দুই ক্ষেত্রেই excess সর্বোচ্চ EUR 300, বৈধতায় কোনো সীমাবদ্ধতা থাকতে পারবে না, আর এটা ৯০ দিনের travel insurance হতে পারবে না। কথাটা মন দিয়ে পড়ুন: Migri সাধারণভাবে বলে insurance-এ চিকিৎসা আর ওষুধ দুটোই কভার থাকতে হবে, কিন্তু তার তালিকায় ন্যূনতম অঙ্ক দেওয়া আছে শুধু আপনার সারির খাতের জন্য — দুই বছরের কমের সারিতে ওষুধের আলাদা EUR ন্যূনতম দেওয়া নেই, দুই বছর বা বেশির সারিতে চিকিৎসার আলাদা EUR ন্যূনতমও দেওয়া নেই (তাই সেখানে EUR 120,000 চিকিৎসার cover শর্ত হিসেবে তালিকায় নেই)। কেনার আগে এমন policy নিন যার certificate-এ চিকিৎসা ও ওষুধের cover, cover-এর অঙ্ক আর excess স্পষ্ট লেখা থাকে, আর Migri-র page-এর সঙ্গে মিলিয়ে দেখুন। Insurance certificate আবেদনের সঙ্গে দিন।'),
    ],
    [FI_INSURANCE, FI_PERMIT],
    {
      allDegrees: true,
      list: [
        b('Studies lasting less than two years: medical expenses covered up to at least EUR 120,000.', 'পড়া দুই বছরের কম: চিকিৎসার খরচ অন্তত EUR 120,000 পর্যন্ত cover।'),
        b('Studies lasting two years or longer: pharmaceutical (medicine) expenses covered up to at least EUR 40,000.', 'পড়া দুই বছর বা বেশি: ওষুধের খরচ অন্তত EUR 40,000 পর্যন্ত cover।'),
      ],
    },
  );

const scholarships = (id: string) =>
  qa(
    id,
    b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'),
    [b('Study in Finland states plainly (10 November 2026): there are no governmental scholarships for bachelor\'s or master\'s studies in Finland — posts promising a Finnish government scholarship that covers everything are misleading. Individual universities offer competitive tuition-fee waivers, usually covering tuition only, not living costs. There is no single national waiver procedure: with some universities you apply for the scholarship at the same time as admission (the instructions sit alongside the application information), while elsewhere scholarships only become available after you have started, rewarding progress or academic success. So do not assume a separate application, and do not assume it is automatic either — check each programme on Studyinfo.fi and the university page before the application window.', 'Study in Finland স্পষ্ট বলে (১০ November 2026): Finland-এ bachelor\'s বা master\'s পড়ায় কোনো সরকারি scholarship নেই — পুরো খরচের Finland সরকারি scholarship-এর পোস্ট বিভ্রান্তিকর। আলাদা university-গুলো প্রতিযোগিতামূলক tuition-fee waiver দেয়, সাধারণত শুধু tuition, থাকার খরচ নয়। সারা দেশে একটাই waiver পদ্ধতি নেই: কিছু university-তে ভর্তির আবেদনের সঙ্গেই scholarship-এর আবেদন করা যায় (নির্দেশ আবেদনের তথ্যের পাশেই থাকে), আবার কোথাও পড়া শুরু হওয়ার পরেই scholarship মেলে, অগ্রগতি বা ভালো ফলের জন্য। তাই আলাদা আবেদন লাগবেই ধরে নেবেন না, আবার নিজে নিজে হয়ে যাবে তাও ধরে নেবেন না — আবেদনের সময়ের আগে Studyinfo.fi-তে প্রতিটি programme আর university-র page দেখুন।'), b('Example (University of Helsinki, master\'s): no separate form — you apply for the waiver on the same application form as the master\'s programme, choosing the 50% or 100% category (most waivers are 50%; 2027 round, two years, at least 55 ECTS a year, no living-cost scholarship). To be eligible you must be eligible for the programme, liable for tuition fees (non-EU/EEA without permanent residence in Finland), meet the visa/residence-permit requirements, and show excellent previous study results; selection is an academic overall assessment (previous performance, possible motivation letters and your grounds in the application). The result comes with the admission e-mail and you must accept a scholarship agreement. Note how university-specific this is: Helsinki offers no tuition waivers at all for its English-language bachelor\'s degrees. What you should do now: for each of your programmes, note whether the waiver is applied for with admission or later, and budget as if you will pay full tuition plus EUR 9,600.', 'উদাহরণ (University of Helsinki, master\'s): আলাদা form নেই — master\'s programme-এর একই আবেদন form-এ waiver-এর আবেদন করতে হয়, ৫০% বা ১০০% বেছে নিয়ে (বেশিরভাগ waiver ৫০%; 2027 round, দুই বছর, বছরে অন্তত ৫৫ ECTS, থাকার খরচের scholarship নেই)। যোগ্য হতে হলে programme-এর যোগ্যতা থাকতে হবে, tuition দেওয়ার দায় থাকতে হবে (non-EU/EEA, Finland-এ স্থায়ী বসবাস ছাড়া), visa/residence permit-এর শর্ত পূরণ করতে হবে, আর আগের পড়ায় চমৎকার ফল দেখাতে হবে; বাছাই হয় সামগ্রিক academic মূল্যায়নে (আগের ফল, সম্ভাব্য motivation letter আর আবেদনে আপনার যুক্তি)। ফল ভর্তির e-mail-এর সঙ্গে আসে আর scholarship agreement গ্রহণ করতে হয়। খেয়াল করুন এটা কতটা university-নির্ভর: Helsinki তার ইংরেজি-মাধ্যম bachelor\'s-এ কোনো tuition waiver-ই দেয় না। আপনি এখন কী করবেন: প্রতিটি programme-এর জন্য লিখে রাখুন waiver ভর্তির সঙ্গে আবেদন করতে হয় নাকি পরে, আর পুরো tuition + EUR 9,600 ধরে বাজেট করুন।')],
    [FI_FUNDING, FI_SCHOLARSHIP_FACTS, FI_SCHOLARSHIPS_PAGE, FI_UH_FEES],
    { status: 'partly-verified' },
  );

const apply = (id: string) =>
  qa(
    id,
    b('When and how do you apply?', 'কখন আর কীভাবে আবেদন করবেন?'),
    [b('Most English-taught programmes are in the joint application on Studyinfo.fi: one application to up to six programmes. For studies starting in autumn 2027 the period is 7–21 January 2027; results come from February 2027 and by 6 July 2027 at the latest, and you can accept only one study place per term. A limited number of English-taught programmes are in the autumn joint application for a January start, and some institutions run separate or rolling applications. Applicants from outside the EU/EEA/Switzerland pay a EUR 100 application fee per starting term within seven days of submitting; it cannot be paid late, an unpaid application is not processed, and it is not refunded. What you should do now: shortlist programmes and documents before 7 January 2027 — the window is only two weeks.', 'বেশিরভাগ ইংরেজি-মাধ্যম programme Studyinfo.fi-র joint application-এ: একটি আবেদনে সর্বোচ্চ ছয়টি programme। Autumn 2027-এ শুরুর জন্য সময় ৭–২১ January 2027; ফল February 2027 থেকে, সর্বশেষ ৬ July 2027-এর মধ্যে, আর প্রতি term-এ একটি মাত্র study place গ্রহণ করা যায়। সীমিত কিছু ইংরেজি-মাধ্যম programme autumn joint application-এ January-তে শুরুর জন্য থাকে, আর কিছু প্রতিষ্ঠান আলাদা বা rolling আবেদন নেয়। EU/EEA/Switzerland-এর বাইরের আবেদনকারীরা প্রতি starting term-এ EUR 100 আবেদন fee জমার সাত দিনের মধ্যে দেন; দেরিতে দেওয়া যায় না, না দিলে আবেদন প্রক্রিয়া হয় না, আর ফেরতও হয় না। আপনি এখন কী করবেন: ৭ January 2027-এর আগে programme আর document বাছাই করে রাখুন — সময় মাত্র দুই সপ্তাহ।')],
    [FI_ADMISSIONS, FI_JOINT_2027, FI_APP_FEE],
    { kind: 'guidance' },
  );

// ------------------------------------------------------------------ documents

const MIGRI = b('Migri (the Finnish Immigration Service).', 'Finland-এর অভিবাসন দপ্তর Migri।');

export const FI_DOCUMENTS: GuideDocument[] = [
  {
    id: 'passport',
    name: b('Passport', 'Passport (পাসপোর্ট)'),
    why: b('Needed for the university application and to prove your identity for the residence permit.', 'University-র আবেদনে আর residence permit-এ পরিচয় প্রমাণে লাগে।'),
    who: MIGRI,
    when: b('From the application to the identity appointment.', 'আবেদন থেকে পরিচয় যাচাইয়ের appointment পর্যন্ত।'),
    where: b('Shown at the VFS Global Application Centre in New Delhi.', 'New Delhi-র VFS Global Application Centre-এ দেখাতে হয়।'),
    prepare: b('Bring the passport itself (a travel document) to the appointment.', 'Appointment-এ মূল passport (travel document) নিয়ে যান।'),
    groups: ['general', 'visa'],
    sources: [FI_EMB_RP],
  },
  {
    id: 'academic',
    name: b('Certificates and transcripts', 'সনদ আর transcript'),
    why: b('University documents (before admission): show that your previous studies qualify you for the programme.', 'University-র document (ভর্তির আগে): দেখায় যে আগের পড়া programme-এর যোগ্যতা দেয়।'),
    who: b('The university.', 'যে university-তে আবেদন করছেন।'),
    when: b('As the programme instructs after the application.', 'আবেদনের পর programme-এর নির্দেশ অনুযায়ী।'),
    where: b('Through Studyinfo.fi or the university.', 'Studyinfo.fi বা university-র মাধ্যমে।'),
    prepare: b('Each university lists the documents and certification it needs.', 'কোন document আর কেমন সত্যায়ন লাগবে, প্রতিটি university জানায়।'),
    groups: ['general', 'program'],
    sources: [FI_ADMISSIONS],
  },
  {
    id: 'english',
    name: b('English test result', 'ইংরেজি test-এর ফল'),
    why: b('University document if the programme requires proof of English; accepted tests and scores vary by university and programme.', 'Programme ইংরেজির প্রমাণ চাইলে university-র document; কোন test আর কত score, university আর programme অনুযায়ী আলাদা।'),
    who: b('The university.', 'যে university-তে আবেদন করছেন।'),
    when: b('By the programme\'s deadline.', 'Programme-এর শেষ তারিখের মধ্যে।'),
    where: b('As instructed by the university.', 'University-র নির্দেশ অনুযায়ী।'),
    prepare: b('Commonly accepted: IELTS, TOEFL, PTE or Cambridge English.', 'সাধারণত গ্রহণযোগ্য: IELTS, TOEFL, PTE বা Cambridge English।'),
    groups: ['program'],
    sources: [FI_ADMISSIONS],
  },
  {
    id: 'research',
    name: b('Doctoral application documents (PhD)', 'Doctoral আবেদনের document (PhD)'),
    why: b('Doctoral admission is decided by each university and doctoral programme.', 'Doctoral ভর্তির সিদ্ধান্ত নেয় প্রতিটি university আর doctoral programme।'),
    who: b('The university.', 'যে university-তে আবেদন করছেন।'),
    when: b('By the doctoral programme\'s deadline.', 'Doctoral programme-এর শেষ তারিখের মধ্যে।'),
    where: b('The university\'s doctoral admissions page.', 'University-র doctoral admissions page।'),
    prepare: b('Not verified here as a general rule — follow the programme.', 'সাধারণ নিয়ম হিসেবে এখানে যাচাই হয়নি — programme অনুসরণ করুন।'),
    groups: ['program'],
    degrees: ['phd'],
    status: 'not-verified',
    sources: [FI_FUNDING],
  },
  {
    id: 'tuition-paid',
    name: b('Tuition payment or scholarship document', 'Tuition দেওয়ার প্রমাণ বা scholarship-এর document'),
    why: b('Residence permit requirement: documentation of the paid tuition fee or of a scholarship.', 'Residence permit-এর শর্ত: tuition দেওয়া বা scholarship-এর প্রমাণ।'),
    who: b('Your university; checked by Migri.', 'আপনার university; যাচাই করে Migri।'),
    when: b('Before the permit application.', 'Permit আবেদনের আগে।'),
    where: b('Attached in Enter Finland.', 'Enter Finland-এ সংযুক্ত।'),
    prepare: b('If you pay later, the amount must be in your bank account when you apply.', 'পরে দিলে আবেদনের সময় সেই টাকা bank account-এ থাকতে হবে।'),
    groups: ['visa'],
    sources: [FI_PERMIT],
  },
  {
    id: 'finance',
    name: b('Bank statement (EUR 9,600 for the first year)', 'Bank statement (প্রথম বছরের জন্য EUR 9,600)'),
    why: b('Residence permit requirement: EUR 800 a month; for studies of a year or longer, EUR 9,600 in your bank account when you apply.', 'Residence permit-এর শর্ত: মাসে EUR 800; এক বছর বা বেশি পড়লে আবেদনের সময় bank account-এ EUR 9,600।'),
    who: MIGRI,
    when: b('When you submit the application.', 'আবেদন জমার সময়।'),
    where: b('Attached in Enter Finland.', 'Enter Finland-এ সংযুক্ত।'),
    prepare: b('Six-month statement in your own name, showing account holder, bank and currency; sponsor promises are not accepted.', 'নিজের নামে ছয় মাসের statement, account holder, bank আর currency-সহ; sponsor-এর প্রতিশ্রুতি গ্রহণ করা হয় না।'),
    groups: ['visa', 'bangladesh'],
    sources: [FI_INCOME],
  },
  {
    id: 'insurance',
    name: b('Insurance certificate', 'Insurance certificate (বিমার সনদ)'),
    why: b('Residence permit requirement: private insurance covering medical and medicine expenses, with one minimum sum by study length (excess at most EUR 300; under two years: at least EUR 120,000 for medical expenses; two years or more: at least EUR 40,000 for pharmaceutical expenses — Migri lists no separate EUR minimum for the other category in either case).', 'Residence permit-এর শর্ত: চিকিৎসা আর ওষুধের খরচ কভার করা private insurance, পড়ার মেয়াদ অনুযায়ী একটি ন্যূনতম অঙ্কসহ (excess সর্বোচ্চ EUR 300; দুই বছরের কম: চিকিৎসায় অন্তত EUR 120,000; দুই বছর বা বেশি: ওষুধে অন্তত EUR 40,000 — কোনো ক্ষেত্রেই অন্য খাতের আলাদা EUR ন্যূনতম Migri দেয়নি)।'),
    who: MIGRI,
    when: b('With the application; valid on arrival.', 'আবেদনের সঙ্গে; পৌঁছানোর সময় বৈধ।'),
    where: b('Attached in Enter Finland.', 'Enter Finland-এ সংযুক্ত।'),
    prepare: b('Check the policy meets every condition before buying.', 'কেনার আগে policy সব শর্ত পূরণ করে কিনা দেখুন।'),
    groups: ['visa', 'arrival'],
    sources: [FI_INSURANCE],
  },
  {
    id: 'vfs-delhi',
    name: b('Identity appointment at VFS New Delhi', 'VFS New Delhi-তে পরিচয় যাচাইয়ের appointment'),
    why: b('Applicants from Bangladesh prove their identity and pay the fee at the VFS Global Application Centre in New Delhi (India).', 'Bangladesh-এর আবেদনকারীরা New Delhi (India)-র VFS Global Application Centre-এ পরিচয় প্রমাণ আর fee দেন।'),
    who: b('The Embassy of Finland in New Delhi, which serves Bangladesh.', 'Bangladesh-এর দায়িত্বে থাকা New Delhi-র Finland দূতাবাস।'),
    when: b('After the online application in Enter Finland.', 'Enter Finland-এ online আবেদনের পরে।'),
    where: b('VFS Global Application Centre, New Delhi.', 'New Delhi-র VFS Global Application Centre।'),
    prepare: b('Plan travel to India (an Indian visa is needed — not verified here). Bangladeshi family-tie certificates to be legalised need foreign-ministry legalisation then VFS Global verification (about 45 working days) before the appointment.', 'India যাওয়ার পরিকল্পনা করুন (India-র visa লাগবে — এখানে যাচাই হয়নি)। সত্যায়নের জন্য Bangladesh-এর পারিবারিক সনদে আগে পররাষ্ট্র মন্ত্রণালয়ের সত্যায়ন, তারপর VFS Global-এর যাচাই (প্রায় ৪৫ কর্মদিবস) লাগে, appointment-এর আগে।'),
    groups: ['visa', 'bangladesh'],
    sources: [FI_EMB_RP, FI_EMB_VERIFY],
  },
];

// ------------------------------------------------------------------ costs (EUR, never converted)

const PERMIT_FEE: GuideCost = { id: 'visa-fee', label: b('Residence permit for studies (online)', 'পড়ার residence permit (online)'), value: b('EUR 600 (EUR 750 on paper)', 'EUR 600 (কাগজে EUR 750)'), amount: { value: 600, currency: 'EUR', period: 'one-time' }, source: FI_PERMIT };
const FUNDS: GuideCost = { id: 'funds-living', label: b('Funds in your account (studies of a year or longer)', 'Account-এ টাকা (এক বছর বা বেশি পড়া)'), value: b('EUR 9,600 for the first year (EUR 800 a month)', 'প্রথম বছরের জন্য EUR 9,600 (মাসে EUR 800)'), amount: { value: 9600, currency: 'EUR', period: 'year' }, source: FI_INCOME };
const APP_FEE: GuideCost = { id: 'application-fee', label: b('Studyinfo application fee (non-EU/EEA)', 'Studyinfo-র আবেদন fee (non-EU/EEA)'), value: b('EUR 100', 'EUR 100'), amount: { value: 100, currency: 'EUR', period: 'one-time' }, source: FI_APP_FEE };
const TUITION_RANGE: GuideCost = { id: 'tuition', label: b("Tuition — English-taught bachelor's and master's (Study in Finland)", "Tuition — ইংরেজি-মাধ্যম bachelor's আর master's (Study in Finland)"), value: b('Typically EUR 9,000–20,000 a year', 'সাধারণত বছরে EUR 9,000–20,000'), status: 'partly-verified', amount: { value: 9000, max: 20000, currency: 'EUR', period: 'year' }, source: FI_FUNDING };
const TUITION_UH: GuideCost = { id: 'tuition', label: b("Tuition — example (University of Helsinki master's)", "Tuition — উদাহরণ (University of Helsinki master's)"), value: b('EUR 13,000, 15,000 or 18,000 a year by programme', 'Programme অনুযায়ী বছরে EUR 13,000, 15,000 বা 18,000'), status: 'partly-verified', amount: { value: 13000, max: 18000, currency: 'EUR', period: 'year' }, source: FI_UH_FEES };
const TUITION_PHD: GuideCost = { id: 'tuition', label: b('Tuition — doctoral programmes', 'Tuition — doctoral programme'), value: b('No tuition fees', 'কোনো tuition fee নেই'), source: FI_FUNDING };
const UNVERIFIED: GuideCost[] = [
  { id: 'insurance', label: b('Student insurance', 'Student insurance'), value: b('Not verified — depends on the policy', 'যাচাই হয়নি — policy-র উপর নির্ভর করে'), status: 'not-verified', source: FI_INSURANCE },
  { id: 'rent', label: b('Living costs (realistic estimate, Study in Finland)', 'থাকার খরচ (বাস্তব হিসাব, Study in Finland)'), value: b('About EUR 900–1,200 a month (Migri minimum EUR 800)', 'মাসে প্রায় EUR 900–1,200 (Migri-র সর্বনিম্ন EUR 800)'), status: 'partly-verified', amount: { value: 900, max: 1200, currency: 'EUR', period: 'month' }, source: FI_FUNDING },
  { id: 'india-trip', label: b('Travel to New Delhi for the identity appointment', 'পরিচয় যাচাইয়ের জন্য New Delhi যাতায়াত'), value: b('Not verified', 'যাচাই হয়নি'), status: 'not-verified', source: FI_EMB_RP },
];

// ------------------------------------------------------------------ common sections

const commonTail = () => [
  { id: 'costs', title: b('Costs', 'খরচ'), items: [{ embed: 'costs' as const }, funds('funds')] },
  { id: 'documents', title: b('Documents', 'Documents'), items: [{ embed: 'documents' as const }] },
  {
    id: 'universities',
    title: b('Universities', 'University'),
    items: [
      qa('types', b('Which universities are there?', 'কোন কোন university আছে?'), [b('The examples below are Finnish universities, listed alphabetically, not ordered by quality. Fees, entrance exams and scholarships differ at each, so check the official page.', 'নিচের উদাহরণগুলো Finland-এর university, বর্ণানুক্রমে, মান অনুযায়ী নয়। Fee, entrance exam আর scholarship প্রতিটিতে আলাদা, তাই official page দেখুন।')], [FI_ADMISSIONS]),
      { embed: 'universities' as const },
    ],
  },
  { id: 'work', title: b('Working while studying', 'পড়ার সময় কাজ'), items: [work('work')] },
  { id: 'visa', title: b('Residence permit', 'Residence permit'), items: [permit('visa'), insurance('insurance')] },
  { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [after('after')] },
];

// ------------------------------------------------------------------ Bachelor's

const BACHELORS: DegreeGuide = {
  level: 'bachelors',
  card: b('Joint application in January · EUR 9,600 in your account', 'January-তে joint application · account-এ EUR 9,600'),
  intro: b(
    "For an English-taught bachelor's in Finland you need a school-leaving certificate that qualifies you for higher education in your home country, plus the programme's own requirements (often an English test, and sometimes an entrance exam). You apply in the January joint application on Studyinfo.fi, pay tuition, and apply for a residence permit — from Bangladesh, your identity is checked at VFS New Delhi.",
    "Finland-এ ইংরেজি-মাধ্যম bachelor's-এর জন্য লাগে এমন স্কুল-শেষের সনদ, যা আপনার দেশে উচ্চশিক্ষার যোগ্যতা দেয়, সঙ্গে programme-এর নিজের শর্ত (প্রায়ই English test, কখনো entrance exam)। Studyinfo.fi-র January joint application-এ আবেদন, tuition দেওয়া, আর residence permit — Bangladesh থেকে পরিচয় যাচাই হয় VFS New Delhi-তে।",
  ),
  costs: { official: [PERMIT_FEE, FUNDS, APP_FEE], estimates: [TUITION_RANGE, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Most asked: requirements and HSC', 'সবচেয়ে বেশি জিজ্ঞাসা: শর্ত আর HSC'),
      items: [
        qa(
          'requirements',
          b("What do you need to study a Bachelor's in Finland from Bangladesh?", "Bangladesh থেকে Finland-এ Bachelor's পড়তে কী কী লাগে?"),
          [b('A school-leaving certificate that qualifies you for higher education at home, the programme\'s requirements (English test, possibly an entrance exam), the Studyinfo application and EUR 100 fee, tuition paid, EUR 9,600 in your account, insurance and a residence permit with an identity check at VFS New Delhi.', 'দেশে উচ্চশিক্ষার যোগ্যতা দেয় এমন স্কুল-শেষের সনদ, programme-এর শর্ত (English test, হয়তো entrance exam), Studyinfo-তে আবেদন আর EUR 100 fee, tuition দেওয়া, account-এ EUR 9,600, insurance আর VFS New Delhi-তে পরিচয় যাচাইসহ residence permit।'), CHECK_UNI],
          [FI_ADMISSIONS, FI_APP_FEE, FI_INCOME, FI_EMB_RP],
        ),
        qa(
          'hsc',
          b("Can you go straight into a Bachelor's after HSC?", "HSC শেষ করে কি সরাসরি Bachelor's-এ যাওয়া যায়?"),
          [b('Not verified yet for Bangladesh specifically: Study in Finland says you need a high-school diploma that qualifies you for higher education in your home country, but how each Finnish university treats the Bangladesh HSC was not verified. Check the programme\'s eligibility on Studyinfo.fi and the university page.', 'Bangladesh-এর জন্য নির্দিষ্টভাবে এখনো যাচাই হয়নি: Study in Finland বলে দেশে উচ্চশিক্ষার যোগ্যতা দেয় এমন high-school diploma লাগে, কিন্তু প্রতিটি Finland-এর university Bangladesh-এর HSC কীভাবে দেখে, যাচাই হয়নি। Studyinfo.fi আর university-র page-এ programme-এর যোগ্যতা দেখুন।')],
          [FI_ADMISSIONS],
          { status: 'not-verified' },
        ),
      ],
    },
    { id: 'apply', title: b('Applying', 'আবেদন'), items: [apply('process')] },
    {
      id: 'language',
      title: b('English, Finnish and Swedish', 'ইংরেজি, Finnish আর Swedish'),
      items: [
        qa(
          'english',
          b("How much IELTS do you need for a Bachelor's in Finland?", "Finland-এ Bachelor's-এ IELTS কত লাগে?"),
          [b('There is no single national IELTS minimum for Finland. Study in Finland states that accepted tests and minimum scores vary by university and degree programme — each programme sets its own. Commonly accepted tests are IELTS, TOEFL, PTE or Cambridge English, and some applicants may qualify through other evidence or exemptions. Study in Finland gives no typical or indicative score, so this guide does not invent one: your preparation target is the highest minimum among the programmes you shortlist. Find it in the programme description on Studyinfo.fi and on the university website. This guide covers English-taught programmes; requirements for Finnish- or Swedish-taught programmes were not verified.', 'Finland-এর জন্য সবার এক জাতীয় IELTS minimum নেই। Study in Finland বলে কোন test গ্রহণযোগ্য আর ন্যূনতম score কত, তা university আর degree programme অনুযায়ী আলাদা — প্রতিটি programme নিজেরটা ঠিক করে। সাধারণত IELTS, TOEFL, PTE বা Cambridge English গ্রহণযোগ্য, আর কেউ কেউ অন্য প্রমাণ বা ছাড়েও যোগ্য হতে পারেন। Study in Finland কোনো প্রচলিত বা নির্দেশক score দেয় না, তাই এই guide বানিয়ে কোনো score বলবে না: আপনার প্রস্তুতির লক্ষ্য হলো বাছাই করা programme-গুলোর মধ্যে সবচেয়ে বেশি ন্যূনতম score-টা। সেটা পাবেন Studyinfo.fi-তে programme-এর বিবরণে আর university-র website-এ। এই guide ইংরেজি-মাধ্যম programme নিয়ে; Finnish বা Swedish-মাধ্যম programme-এর শর্ত যাচাই হয়নি।'), CHECK_UNI],
          [FI_ADMISSIONS],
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
          b("How much is a Bachelor's in Finland?", "Finland-এ Bachelor's-এ খরচ কত?"),
          [b("Students from outside the EU/EEA/Switzerland usually pay tuition for English-taught bachelor's programmes: typically EUR 9,000–20,000 a year (Study in Finland, updated 3 December 2026). Since 1 August 2026 tuition for new non-EU/EEA students must by law cover the cost of the education, so check the exact fee for your starting cohort on the programme page — older fee tables may not apply to you.", "EU/EEA/Switzerland-এর বাইরের student-রা সাধারণত ইংরেজি-মাধ্যম bachelor's-এ tuition দেন: সাধারণত বছরে EUR 9,000–20,000 (Study in Finland, হালনাগাদ ৩ December 2026)। ১ August 2026 থেকে নতুন non-EU/EEA student-দের tuition আইন অনুযায়ী শিক্ষার খরচ কভার করতে হয়, তাই আপনার শুরুর বছরের সঠিক fee programme page-এ দেখুন — পুরনো fee table আপনার জন্য নাও হতে পারে।")],
          [FI_FUNDING, FI_OKM_TUITION],
          { kind: 'estimate', status: 'partly-verified' },
        ),
        scholarships('scholarships'),
      ],
    },
    ...commonTail(),
  ],
};

// ------------------------------------------------------------------ Master's

const MASTERS: DegreeGuide = {
  level: 'masters',
  card: b("Bachelor's needed · UAS master's also need work experience", "Bachelor's লাগে · UAS master's-এ কাজের অভিজ্ঞতাও"),
  intro: b(
    "A Finnish master's needs a bachelor's degree; master's programmes at universities of applied sciences (UAS) also require two years of relevant work experience. Most English-taught master's are in the January joint application. Tuition is usually charged (for example EUR 13,000–18,000 a year at the University of Helsinki), and universities offer competitive scholarships.",
    "Finland-এর master's-এ bachelor's degree লাগে; universities of applied sciences (UAS)-এর master's-এ দুই বছরের প্রাসঙ্গিক কাজের অভিজ্ঞতাও লাগে। বেশিরভাগ ইংরেজি-মাধ্যম master's January joint application-এ। সাধারণত tuition নেওয়া হয় (যেমন University of Helsinki-তে বছরে EUR 13,000–18,000), আর university-গুলো প্রতিযোগিতামূলক scholarship দেয়।",
  ),
  costs: { official: [PERMIT_FEE, FUNDS, APP_FEE], estimates: [TUITION_UH, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'bachelor',
          b("What do you need for a Master's in Finland?", "Finland-এ Master's-এ কী লাগে?"),
          [b("A bachelor's degree, plus the programme's requirements (English test, and sometimes entrance exams, GMAT or interviews). For master's programmes at universities of applied sciences you also need two years of relevant work experience. How Finnish universities assess a Bangladeshi degree was not verified here.", "Bachelor's degree, সঙ্গে programme-এর শর্ত (English test, কখনো entrance exam, GMAT বা interview)। Universities of applied sciences-এর master's-এ দুই বছরের প্রাসঙ্গিক কাজের অভিজ্ঞতাও লাগে। Finland-এর university Bangladesh-এর degree কীভাবে মূল্যায়ন করে, এখানে যাচাই হয়নি।"), CHECK_UNI],
          [FI_ADMISSIONS],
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
          b("How much IELTS do you need for a Master's?", "Master's-এ IELTS কত লাগে?"),
          [b('There is no single national IELTS minimum for Finland: Study in Finland states that accepted tests and minimum scores vary by university and degree programme, so each programme sets its own. Commonly accepted tests are IELTS, TOEFL, PTE or Cambridge English, and some applicants may qualify through other evidence or exemptions. No typical score is given officially, so none is invented here — aim for the highest minimum among your shortlisted programmes, found in the programme description on Studyinfo.fi and on the university website.', 'Finland-এর জন্য সবার এক জাতীয় IELTS minimum নেই: Study in Finland বলে কোন test গ্রহণযোগ্য আর ন্যূনতম score কত, তা university আর degree programme অনুযায়ী আলাদা, তাই প্রতিটি programme নিজেরটা ঠিক করে। সাধারণত IELTS, TOEFL, PTE বা Cambridge English গ্রহণযোগ্য, আর কেউ কেউ অন্য প্রমাণ বা ছাড়েও যোগ্য হতে পারেন। অফিসিয়ালভাবে কোনো প্রচলিত score দেওয়া নেই, তাই এখানে বানানো হয়নি — লক্ষ্য রাখুন বাছাই করা programme-গুলোর মধ্যে সবচেয়ে বেশি ন্যূনতম score, যা পাবেন Studyinfo.fi-তে programme-এর বিবরণে আর university-র website-এ।'), CHECK_UNI],
          [FI_ADMISSIONS],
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
          b("How much is a Master's in Finland?", "Finland-এ Master's-এ খরচ কত?"),
          [b("Typically EUR 9,000–20,000 a year for students from outside the EU/EEA/Switzerland (Study in Finland). Example: the University of Helsinki's English-taught master's programmes cost EUR 13,000, 15,000 or 18,000 a year depending on the programme, and the university runs a scholarship programme.", "EU/EEA/Switzerland-এর বাইরের student-দের জন্য সাধারণত বছরে EUR 9,000–20,000 (Study in Finland)। উদাহরণ: University of Helsinki-র ইংরেজি-মাধ্যম master's programme অনুযায়ী বছরে EUR 13,000, 15,000 বা 18,000, আর university-র একটি scholarship programme আছে।")],
          [FI_FUNDING, FI_UH_FEES],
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
  card: b('No tuition · apply to the doctoral programme', 'Tuition নেই · doctoral programme-এ আবেদন'),
  intro: b(
    'Doctoral programmes in Finland do not charge tuition fees, but you must fund your living costs. Admission, supervision and funding are arranged with each university\'s doctoral programme; Migri directs doctoral students to a residence permit for researchers. The EDUFI Fellowship ended at the end of 2025 (no new applications after 17 October 2025), so do not plan on it.',
    'Finland-এ doctoral programme-এ tuition fee নেই, কিন্তু থাকার খরচ নিজেকে দিতে হয়। ভর্তি, supervision আর funding প্রতিটি university-র doctoral programme-এর সঙ্গে ঠিক হয়; Migri doctoral student-দের researcher residence permit-এর দিকে নির্দেশ করে। EDUFI Fellowship 2025-এর শেষে বন্ধ হয়ে গেছে (১৭ October 2025-এর পর নতুন আবেদন নয়), তাই ওটার উপর পরিকল্পনা করবেন না।',
  ),
  costs: { official: [PERMIT_FEE, FUNDS], estimates: [TUITION_PHD, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'position',
          b('How do you get a PhD in Finland?', 'Finland-এ কীভাবে PhD পাওয়া যায়?'),
          [
            b('Doctoral programmes do not charge tuition fees, but living costs are yours. Entry requirements, application rounds, English scores and funding (paid doctoral positions or grants) are set by each university and were not verified here as general rules. EDUFI Fellowships were discontinued in October 2025 and ended at the end of 2025. What you should do now: find a supervisor and a funded position first; tuition-free does not mean cost-free.', 'Doctoral programme-এ tuition fee নেই, কিন্তু থাকার খরচ আপনার। ভর্তির শর্ত, আবেদনের সময়, English score আর funding (বেতনসহ doctoral position বা grant) প্রতিটি university ঠিক করে, সাধারণ নিয়ম হিসেবে এখানে যাচাই হয়নি। EDUFI Fellowship October 2025-এ বন্ধ করা হয়েছে, 2025-এর শেষে শেষ। আপনি এখন কী করবেন: আগে supervisor আর funding-সহ position খুঁজুন; tuition না থাকা মানে খরচ না থাকা নয়।'),
            CHECK_UNI,
          ],
          [FI_FUNDING, FI_DOCTORAL_FUNDING, FI_EDUFI_END],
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
          [b('Not verified yet as a general rule: each doctoral programme states its own English requirement.', 'সাধারণ নিয়ম হিসেবে এখনো যাচাই হয়নি: প্রতিটি doctoral programme নিজের ইংরেজি শর্ত দেয়।')],
          [FI_ADMISSIONS],
          { status: 'not-verified' },
        ),
      ],
    },
    ...commonTail(),
  ],
};

// ------------------------------------------------------------------ the country

export const FI_GUIDE: CountryGuide = {
  code: 'FI',
  checkedAt: FI_READ,
  sourcesPerSection: true,
  intro: b(
    "Finland's main joint application for English-taught bachelor's and master's starting in autumn 2027 runs 7–21 January 2027 on Studyinfo.fi (EUR 100 fee for non-EU/EEA applicants, within seven days, non-refundable). Students from outside the EU/EEA pay tuition (typically EUR 9,000–20,000 a year); doctoral programmes are tuition-free. For the residence permit you need EUR 9,600 in your account for the first year and private insurance, and from Bangladesh you prove your identity at VFS New Delhi. You may work 30 hours a week on average, and graduates can get a permit to look for work for up to two years. There is no Finnish government scholarship for bachelor's or master's studies; university waivers usually cover tuition only. This guide is built from Migri, Finland abroad, Studyinfo.fi, Study in Finland and university pages.",
    "Finland-এ autumn 2027-এ শুরুর ইংরেজি-মাধ্যম bachelor's আর master's-এর মূল joint application Studyinfo.fi-তে ৭–২১ January 2027 (non-EU/EEA আবেদনকারীদের fee EUR 100, সাত দিনের মধ্যে, ফেরত হয় না)। EU/EEA-র বাইরের student-রা tuition দেন (সাধারণত বছরে EUR 9,000–20,000); doctoral programme-এ tuition নেই। Residence permit-এ প্রথম বছরের জন্য account-এ EUR 9,600 আর private insurance লাগে, আর Bangladesh থেকে পরিচয় প্রমাণ করতে হয় VFS New Delhi-তে। গড়ে সপ্তাহে ৩০ ঘণ্টা কাজ করা যায়, আর graduate-রা কাজ খোঁজার জন্য সর্বোচ্চ দুই বছরের permit পান। Bachelor's বা master's-এ Finland সরকারের কোনো scholarship নেই; university-র waiver সাধারণত শুধু tuition কভার করে। এই guide Migri, Finland abroad, Studyinfo.fi, Study in Finland আর university-র page থেকে তৈরি।",
  ),
  overview: [
    qa(
      'mistakes',
      b('Which mistakes should you avoid?', 'কোন ভুলগুলো এড়াবেন?'),
      [b('Points from the official sources:', 'Official source থেকে:')],
      [FI_EMB_RP, FI_EMB_VERIFY, FI_INCOME, FI_FUNDING, FI_INSURANCE, FI_JOINT_2027, FI_SCHOLARSHIP_FACTS],
      {
        kind: 'guidance',
        list: [
          b('Not planning for the identity appointment in New Delhi — Bangladeshi applicants must go to VFS New Delhi.', 'New Delhi-তে পরিচয় যাচাইয়ের appointment-এর পরিকল্পনা না করা — Bangladesh-এর আবেদনকারীদের VFS New Delhi-তে যেতে হয়।'),
          b('Applying without EUR 9,600 in your own bank account at the time of the application.', 'আবেদনের সময় নিজের bank account-এ EUR 9,600 ছাড়া আবেদন করা।'),
          b('Believing posts about Finnish "government scholarships" for degree studies — scholarships come from the universities.', 'Degree-র জন্য Finland-এর "সরকারি scholarship"-এর পোস্ট বিশ্বাস করা — scholarship দেয় university-গুলো।'),
          b('Buying insurance with an excess above EUR 300.', 'EUR 300-এর বেশি excess-এর insurance কেনা।'),
          b('Missing the Studyinfo application fee (EUR 100, within seven days, non-refundable) or the 7–21 January 2027 joint application window.', 'Studyinfo-র আবেদন fee (EUR 100, সাত দিনের মধ্যে, ফেরত হয় না) বা ৭–২১ January 2027 joint application-এর সময় মিস করা।'),
          b('Budgeting only Migri\'s EUR 800 minimum when realistic living costs are about EUR 900–1,200 a month, or counting on part-time work as the main funding plan.', 'বাস্তব থাকার খরচ মাসে প্রায় EUR 900–1,200 হলেও শুধু Migri-র EUR 800 সর্বনিম্ন ধরে বাজেট করা, বা part-time কাজকে মূল টাকার পরিকল্পনা করা।'),
          b('Leaving Bangladeshi family-certificate verification (about 45 working days) until after admission.', 'Bangladesh-এর পারিবারিক সনদের যাচাই (প্রায় ৪৫ কর্মদিবস) ভর্তির পরে ফেলে রাখা।'),
        ],
      },
    ),
  ],
  faqs: [
    qa('requirements', b("What do you need to study a Bachelor's in Finland from Bangladesh?", "Bangladesh থেকে Finland-এ Bachelor's পড়তে কী কী লাগে?"), [b('A school certificate that qualifies you for higher education at home, the programme\'s requirements, the Studyinfo joint application (EUR 100 fee), tuition paid, EUR 9,600 in your account, insurance, and a residence permit with an identity check at VFS New Delhi.', 'দেশে উচ্চশিক্ষার যোগ্যতা দেয় এমন স্কুল-সনদ, programme-এর শর্ত, Studyinfo joint application (EUR 100 fee), tuition দেওয়া, account-এ EUR 9,600, insurance, আর VFS New Delhi-তে পরিচয় যাচাইসহ residence permit।')], [FI_ADMISSIONS, FI_APP_FEE, FI_INCOME, FI_EMB_RP]),
    qa('hsc', b("Can you go straight into a Bachelor's after HSC?", "HSC শেষ করে কি সরাসরি Bachelor's-এ যাওয়া যায়?"), [b('Not verified yet for Bangladesh specifically: you need a diploma that qualifies you for higher education at home; how universities treat the HSC was not verified. Check Studyinfo.fi.', 'Bangladesh-এর জন্য নির্দিষ্টভাবে এখনো যাচাই হয়নি: দেশে উচ্চশিক্ষার যোগ্যতা দেয় এমন diploma লাগে; university-গুলো HSC কীভাবে দেখে, যাচাই হয়নি। Studyinfo.fi দেখুন।')], [FI_ADMISSIONS], { status: 'not-verified' }),
    qa('cost', b('How much does it cost to study in Finland?', 'Finland-এ পড়াশোনার খরচ কত?'), [b("Tuition typically EUR 9,000–20,000 a year for English-taught bachelor's and master's (University of Helsinki master's: EUR 13,000–18,000); doctoral programmes free. Living: Migri minimum EUR 800 a month (EUR 9,600 in your account for the first year), realistic estimate EUR 900–1,200. First-year example: tuition EUR 13,000 + EUR 9,600 = EUR 22,600 to show/pay, before permit EUR 600 online and application fee EUR 100.", "ইংরেজি-মাধ্যম bachelor's আর master's-এ tuition সাধারণত বছরে EUR 9,000–20,000 (University of Helsinki master's: EUR 13,000–18,000); doctoral programme বিনা খরচে। থাকা: Migri-র সর্বনিম্ন মাসে EUR 800 (প্রথম বছরের জন্য account-এ EUR 9,600), বাস্তব হিসাব EUR 900–1,200। প্রথম বছরের উদাহরণ: tuition EUR 13,000 + EUR 9,600 = EUR 22,600 দেখানো/দেওয়া, permit online-এ EUR 600 আর আবেদন fee EUR 100-এর আগে।")], [FI_FUNDING, FI_UH_FEES, FI_INCOME, FI_PERMIT, FI_APP_FEE], { status: 'partly-verified' }),
    qa('ielts', b('How much IELTS do you need for Finland?', 'Finland-এ IELTS কত লাগে?'), [b('There is no single national IELTS minimum: Study in Finland states that accepted tests and minimum scores vary by university and degree programme, so each programme sets its own (commonly IELTS, TOEFL, PTE or Cambridge English). No typical score is given officially — aim for the highest minimum among your shortlisted programmes, in the programme description on Studyinfo.fi and on the university website.', 'সবার এক জাতীয় IELTS minimum নেই: Study in Finland বলে কোন test গ্রহণযোগ্য আর ন্যূনতম score কত, তা university আর degree programme অনুযায়ী আলাদা, তাই প্রতিটি programme নিজেরটা ঠিক করে (সাধারণত IELTS, TOEFL, PTE বা Cambridge English)। অফিসিয়ালভাবে কোনো প্রচলিত score দেওয়া নেই — লক্ষ্য রাখুন বাছাই করা programme-গুলোর মধ্যে সবচেয়ে বেশি ন্যূনতম score, Studyinfo.fi-তে programme-এর বিবরণে আর university-র website-এ।')], [FI_ADMISSIONS], { status: 'partly-verified' }),
    qa('visa', b('What do you need for the residence permit?', 'Residence permit-এর জন্য কী কী লাগে?'), [b('Admission, tuition paid (or a scholarship), EUR 800 a month (EUR 9,600 in your own account for a year or longer, six-month statement), private insurance (excess at most EUR 300; one minimum sum — at least EUR 120,000 medical cover if studies last under two years, or at least EUR 40,000 pharmaceutical cover if two years or more; no separate EUR minimum is listed for the other category), and the EUR 600 online fee (EUR 750 paper). From Bangladesh: apply in Enter Finland, prove your identity at VFS New Delhi. The optional 100-day D visa (student, plus spouse and children under 18 applying at the same time; own fee EUR 95 online / EUR 120 paper in 2026) only makes sense if you can travel within two weeks of the decision.', 'ভর্তি, tuition দেওয়া (বা scholarship), মাসে EUR 800 (এক বছর বা বেশি পড়লে নিজের account-এ EUR 9,600, ছয় মাসের statement), private insurance (excess সর্বোচ্চ EUR 300; একটি ন্যূনতম অঙ্ক — পড়া দুই বছরের কম হলে চিকিৎসায় অন্তত EUR 120,000, দুই বছর বা বেশি হলে ওষুধে অন্তত EUR 40,000; অন্য খাতের আলাদা EUR ন্যূনতম তালিকায় নেই), আর online-এ EUR 600 fee (কাগজে EUR 750)। Bangladesh থেকে: Enter Finland-এ আবেদন, VFS New Delhi-তে পরিচয় প্রমাণ। ঐচ্ছিক ১০০ দিনের D-visa (student, সঙ্গে একই সময়ে আবেদন করা স্বামী/স্ত্রী ও ১৮ বছরের কম সন্তান; 2026-এ আলাদা fee online-এ EUR 95 / কাগজে EUR 120) শুধু তখনই যুক্তিযুক্ত, যখন সিদ্ধান্তের দুই সপ্তাহের মধ্যে যেতে পারবেন।')], [FI_PERMIT, FI_INCOME, FI_EMB_RP, FI_INSURANCE, FI_DVISA, FI_FEES]),
    qa('work', b('Can you work while studying in Finland?', 'Finland-এ পড়ার পাশাপাশি কাজ করা যায়?'), [b('Yes, an average of 30 hours a week (1,560 hours a year); more in some weeks and full-time in holidays, as long as the yearly average holds.', 'হ্যাঁ, গড়ে সপ্তাহে ৩০ ঘণ্টা (বছরে ১,৫৬০ ঘণ্টা); কোনো সপ্তাহে বেশি আর ছুটিতে full-time, যদি বছরের গড় ঠিক থাকে।')], [FI_PERMIT]),
    qa('scholarships', b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'), [b('There are no governmental scholarships for bachelor\'s or master\'s studies in Finland (Study in Finland, 10 November 2026). University waivers are competitive and usually cover tuition only. There is no single national procedure: some universities let you apply with the admission application, elsewhere scholarships come after you start — check each programme on Studyinfo.fi. Example: Helsinki master\'s waiver (50% or 100%, mostly 50%) is applied for on the same form as admission; Helsinki bachelor\'s has no waivers. Doctoral programmes charge no tuition, but EDUFI Fellowships ended in 2025.', 'Finland-এ bachelor\'s বা master\'s-এ কোনো সরকারি scholarship নেই (Study in Finland, ১০ November 2026)। University-র waiver প্রতিযোগিতামূলক, সাধারণত শুধু tuition কভার করে। সারা দেশে একটাই পদ্ধতি নেই: কিছু university-তে ভর্তির আবেদনের সঙ্গেই আবেদন করা যায়, কোথাও পড়া শুরুর পরে scholarship মেলে — Studyinfo.fi-তে প্রতিটি programme দেখুন। উদাহরণ: Helsinki master\'s waiver (৫০% বা ১০০%, বেশিরভাগ ৫০%) ভর্তির একই form-এ আবেদন করতে হয়; Helsinki bachelor\'s-এ waiver নেই। Doctoral programme-এ tuition নেই, কিন্তু EDUFI Fellowship 2025-এ শেষ হয়ে গেছে।')], [FI_FUNDING, FI_SCHOLARSHIP_FACTS, FI_SCHOLARSHIPS_PAGE, FI_UH_FEES], { status: 'partly-verified' }),
    qa('after', b('Can you stay in Finland after graduating?', 'পড়া শেষে Finland-এ থাকা যায়?'), [b('Yes: a residence permit to look for work or start a business for up to two years (up to three parts of at least six months, last part ending within three years of the first), with unrestricted work rights; apply within five years of your study permit expiring. Permanent residence tightened on 8 January 2026 — a Finnish master\'s/university bachelor\'s has its own path with A2 Finnish/Swedish, a UAS bachelor\'s does not.', 'হ্যাঁ: কাজ খোঁজা বা ব্যবসা শুরুর জন্য সর্বোচ্চ দুই বছরের residence permit (অন্তত ছয় মাসের সর্বোচ্চ তিন ভাগে, শেষ ভাগ প্রথম ভাগের তিন বছরের মধ্যে শেষ), সীমাহীন কাজের অধিকারসহ; study permit শেষের পাঁচ বছরের মধ্যে আবেদন। স্থায়ী বসবাস ৮ January 2026 থেকে কঠিন হয়েছে — Finland-এর master\'s/university bachelor\'s-এর A2 Finnish/Swedish-সহ আলাদা পথ আছে, UAS bachelor\'s-এর নেই।')], [FI_AFTER]),
    qa('funds', b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'), [b('At least EUR 800 a month; for studies of a year or longer, EUR 9,600 in your bank account when you apply. Less if your institution provides free housing (EUR 400) or housing and meals (EUR 270).', 'মাসে অন্তত EUR 800; এক বছর বা বেশি পড়লে আবেদনের সময় bank account-এ EUR 9,600। প্রতিষ্ঠান বিনা খরচে বাসা দিলে কম (EUR 400), বাসা আর খাবার দিলে EUR 270।')], [FI_INCOME]),
    qa('documents', b('Which documents are needed?', 'কী কী documents লাগে?'), [b('Before admission (university): passport, certificates and transcripts, an English test; for a PhD, the doctoral programme\'s documents. After admission (permit): tuition payment or scholarship document, a bank statement with EUR 9,600, an insurance certificate, and your passport at the VFS New Delhi identity appointment.', 'ভর্তির আগে (university): passport, সনদ আর transcript, English test; PhD-তে doctoral programme-এর document। ভর্তির পরে (permit): tuition দেওয়া বা scholarship-এর document, EUR 9,600-সহ bank statement, insurance certificate, আর VFS New Delhi-র পরিচয় যাচাইয়ে passport।')], [FI_ADMISSIONS, FI_PERMIT, FI_EMB_RP]),
    qa('masters', b("What do you need for a Master's?", "Master's-এ কী লাগে?"), [b("A bachelor's degree and the programme's requirements; UAS master's also need two years of relevant work experience. Tuition example: University of Helsinki EUR 13,000–18,000 a year.", "Bachelor's degree আর programme-এর শর্ত; UAS master's-এ দুই বছরের প্রাসঙ্গিক কাজের অভিজ্ঞতাও লাগে। Tuition উদাহরণ: University of Helsinki বছরে EUR 13,000–18,000।")], [FI_ADMISSIONS, FI_UH_FEES]),
    qa('phd', b('What do you need for a PhD?', 'PhD-তে কী লাগে?'), [b('Apply to a university\'s doctoral programme; there are no tuition fees but living costs are yours, and Migri directs doctoral students to a researcher residence permit. EDUFI Fellowships ended in 2025. Entry rules and funding are set per programme (not verified here as general rules).', 'University-র doctoral programme-এ আবেদন; tuition fee নেই কিন্তু থাকার খরচ আপনার, আর Migri doctoral student-দের researcher residence permit-এর দিকে নির্দেশ করে। EDUFI Fellowship 2025-এ শেষ। ভর্তির নিয়ম আর funding প্রতিটি programme-এ আলাদা (সাধারণ নিয়ম হিসেবে এখানে যাচাই হয়নি)।')], [FI_FUNDING], { status: 'partly-verified' }),
    qa('universities', b('Which universities are there?', 'কোন কোন university আছে?'), [b('Examples on each degree page — Aalto University, LUT University, Tampere University and the universities of Helsinki, Oulu and Turku — are listed alphabetically, not ordered by quality.', 'প্রতিটি degree page-এ উদাহরণ — Aalto University, LUT University, Tampere University, আর Helsinki, Oulu ও Turku-র university — বর্ণানুক্রমে, মান অনুযায়ী সাজানো নয়।')], [FI_ADMISSIONS]),
    qa('family', b('Can your spouse and children come with you?', 'স্বামী/স্ত্রী আর সন্তান কি সঙ্গে আসতে পারেন?'), [b('Yes: a spouse, registered partner and children under 18 can apply on family ties. Family of higher-education degree students can get a continuous (A) permit (first permit at most one year, never ending after yours) with unrestricted work and study rights, but Migri prioritises students, so family decisions may not come at the same time. The family must show enough money for the first year: in the Helsinki metropolitan area EUR 800 a month for the student + EUR 610 for a second adult + EUR 610 for the first child + EUR 480 for the second + EUR 360 for each further child; elsewhere 10–15% lower. Example: student + spouse + one child in Helsinki = EUR 2,020 a month, EUR 24,240 for the year, plus tuition. Your spouse and children under 18 can also apply for the 100-day D visa at the same time as their family-ties permit if you apply together (own fee each: EUR 95 online / EUR 120 paper in 2026). Bangladeshi marriage/birth certificates need legalisation and VFS verification (about 45 working days) — start before admission results.', 'হ্যাঁ: স্বামী/স্ত্রী, registered partner আর ১৮ বছরের কম সন্তান পারিবারিক সম্পর্কে আবেদন করতে পারেন। Higher education degree student-এর পরিবার ধারাবাহিক (A) permit পেতে পারে (প্রথম permit সর্বোচ্চ এক বছর, আপনার permit-এর পরে শেষ হবে না), সীমাহীন কাজ আর পড়ার অধিকারসহ, কিন্তু Migri student-দের অগ্রাধিকার দেয়, তাই পরিবারের সিদ্ধান্ত একই সময়ে নাও আসতে পারে। পরিবারকে প্রথম বছরের জন্য যথেষ্ট টাকা দেখাতে হয়: Helsinki metropolitan area-তে student মাসে EUR 800 + দ্বিতীয় প্রাপ্তবয়স্ক EUR 610 + প্রথম সন্তান EUR 610 + দ্বিতীয় EUR 480 + পরের প্রতিটি EUR 360; অন্যত্র ১০–১৫% কম। উদাহরণ: Helsinki-তে student + স্বামী/স্ত্রী + এক সন্তান = মাসে EUR 2,020, বছরে EUR 24,240, tuition ছাড়া। একসঙ্গে আবেদন করলে আপনার স্বামী/স্ত্রী ও ১৮ বছরের কম সন্তান পারিবারিক permit-এর সঙ্গে ১০০ দিনের D-visa-র আবেদনও করতে পারেন (প্রত্যেকের আলাদা fee: 2026-এ online-এ EUR 95 / কাগজে EUR 120)। Bangladesh-এর বিয়ে/জন্ম সনদে সত্যায়ন আর VFS যাচাই (প্রায় ৪৫ কর্মদিবস) লাগে — ভর্তির ফলের আগেই শুরু করুন।')], [FI_INSURANCE, FI_EMB_VERIFY, FI_DVISA, FI_FEES]),
    qa('bangladesh', b('What should a Bangladeshi student know?', 'Bangladesh-এর student-দের কী জানা দরকার?'), [
      b('Verified for Bangladesh: the Embassy of Finland in New Delhi serves Bangladesh; you prove your identity at the VFS Global Application Centre in New Delhi, and Bangladeshi family-tie certificates to be legalised need foreign-ministry legalisation then VFS Global verification (from 3 November 2025, about 45 working days) before the appointment. Joint application 7–21 January 2027 for autumn 2027. How universities assess the HSC or a Bangladeshi degree, the Indian visa for the trip and processing times: not verified yet. What you should do now: shortlist by December 2026 and start any certificate verification early.', 'Bangladesh-এর জন্য যাচাই করা: New Delhi-র Finland দূতাবাস Bangladesh-এর দায়িত্বে; New Delhi-র VFS Global Application Centre-এ পরিচয় প্রমাণ করতে হয়, আর সত্যায়নের জন্য Bangladesh-এর পারিবারিক সনদে আগে পররাষ্ট্র মন্ত্রণালয়ের সত্যায়ন, তারপর VFS Global-এর যাচাই (৩ November 2025 থেকে, প্রায় ৪৫ কর্মদিবস) লাগে appointment-এর আগে। Autumn 2027-এর joint application ৭–২১ January 2027। University-গুলো HSC বা Bangladesh-এর degree কীভাবে দেখে, যাত্রার জন্য India-র visa আর processing time: এখনো যাচাই হয়নি। আপনি এখন কী করবেন: December 2026-এর মধ্যে বাছাই শেষ করুন আর সনদ যাচাই লাগলে আগেভাগে শুরু করুন।'),
    ], [FI_EMB_RP, FI_EMB_VERIFY]),
  ],
  life: [
    qa('health-care', b('How does healthcare work?', 'চিকিৎসা ব্যবস্থা কেমন?'), [b('As a student you must personally cover the costs if you become ill in Finland, so the residence permit requires private insurance covering medical and medicine expenses (excess at most EUR 300; one minimum sum — at least EUR 120,000 for medical expenses if studies last under two years, or at least EUR 40,000 for pharmaceutical expenses if two years or more; Migri lists no separate EUR minimum for the other category).', 'Student হিসেবে Finland-এ অসুস্থ হলে খরচ নিজেকে দিতে হয়, তাই residence permit-এ চিকিৎসা আর ওষুধের খরচ কভার করা private insurance লাগে (excess সর্বোচ্চ EUR 300; একটি ন্যূনতম অঙ্ক — পড়া দুই বছরের কম হলে চিকিৎসায় অন্তত EUR 120,000, দুই বছর বা বেশি হলে ওষুধে অন্তত EUR 40,000; অন্য খাতের আলাদা EUR ন্যূনতম Migri দেয়নি)।')], [FI_INSURANCE]),
  ],
  documents: FI_DOCUMENTS,
  degrees: { bachelors: BACHELORS, masters: MASTERS, phd: PHD },
  factors: [
    { id: 'public-tuition', kind: 'estimate', status: 'partly-verified', value: { min: 9000, max: 20000, unit: 'EUR/year', text: b("Typically EUR 9,000–20,000 a year for English-taught bachelor's and master's; doctoral programmes free.", "ইংরেজি-মাধ্যম bachelor's আর master's-এ সাধারণত বছরে EUR 9,000–20,000; doctoral বিনা খরচে।") }, source: FI_FUNDING },
    { id: 'funds-to-show', kind: 'fact', status: 'verified', value: { min: 9600, unit: 'EUR/year', text: b('EUR 800 a month; EUR 9,600 in your account for the first year of studies lasting a year or longer.', 'মাসে EUR 800; এক বছর বা বেশি পড়ায় প্রথম বছরের জন্য account-এ EUR 9,600।') }, source: FI_INCOME },
    { id: 'living-cost', kind: 'estimate', status: 'partly-verified', value: { min: 900, max: 1200, unit: 'EUR/month', text: b('Realistic living costs about EUR 900–1,200 a month (Study in Finland); Migri minimum EUR 800.', 'বাস্তব থাকার খরচ মাসে প্রায় EUR 900–1,200 (Study in Finland); Migri-র সর্বনিম্ন EUR 800।') }, source: FI_FUNDING },
    { id: 'work-during-study', kind: 'fact', status: 'verified', value: { max: 30, unit: 'hours/week', text: b('An average of 30 hours a week (1,560 hours a year).', 'গড়ে সপ্তাহে ৩০ ঘণ্টা (বছরে ১,৫৬০ ঘণ্টা)।') }, source: FI_PERMIT },
    { id: 'post-study-stay', kind: 'fact', status: 'partly-verified', value: { max: 24, unit: 'months', text: b('Permit to look for work or start a business for up to two years.', 'কাজ খোঁজা বা ব্যবসা শুরুর জন্য সর্বোচ্চ দুই বছরের permit।') }, source: FI_AFTER },
    { id: 'english-programs', kind: 'fact', status: 'verified', value: { unit: 'programs', text: b("Joint application 7–21 January 2027 for English-taught bachelor's and master's starting autumn 2027; up to six programmes.", "Autumn 2027-এ শুরুর ইংরেজি-মাধ্যম bachelor's আর master's-এর joint application ৭–২১ January 2027; সর্বোচ্চ ছয়টি programme।") }, source: FI_JOINT_2027 },
    { id: 'visa-fee', kind: 'fact', status: 'verified', value: { min: 600, unit: 'EUR', text: b('EUR 600 online (EUR 750 on paper).', 'Online-এ EUR 600 (কাগজে EUR 750)।') }, source: FI_PERMIT },
  ],
};
