import type { Bilingual, SourceRef } from '@/lib/models';
import type { CountryGuide, DegreeGuide, GuideAnswer, GuideCost, GuideDocument, GuideKind, GuideStatus } from '@/lib/abroad/guides';
import {
  SE_AFTER,
  SE_COSTS,
  SE_DHAKA_EMBASSY,
  SE_DHAKA_FAQ,
  SE_MAINT_RULE,
  SE_NEW_RULES,
  SE_PERMIT,
  SE_PRISBASBELOPP,
  SE_READ,
  SE_DOCTORAL,
  SE_SI_WOMEN,
  SE_SISGP,
  SE_UA_APPLY,
  SE_UA_BD_BA,
  SE_UA_BD_MA,
  SE_UA_DATES,
  SE_UA_ENGLISH,
  SE_UA_FEES,
  SE_UA_TUITION,
  SE_UU_FEES,
  SE_UU_FINANCING,
} from './se-sources';

/**
 * Sweden reading guide, researched on its own from Swedish official sources
 * (Migrationsverket, University Admissions in Sweden, Study in Sweden, the
 * Swedish Institute and university pages), including the new study-permit
 * rules in force from 11 June 2026. Amounts stay in Swedish kronor (SEK) and
 * are never converted. EU/EEA students are not covered: this guide is for
 * Bangladeshi (non-EU/EEA) students.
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
  'Requirements are not the same for every Swedish programme: each university and programme sets its own specific requirements. Always check the programme on universityadmissions.se and the university page.',
  'সব Swedish programme-এ শর্ত এক নয়: প্রতিটি university আর programme নিজের নির্দিষ্ট শর্ত ঠিক করে। universityadmissions.se-তে programme আর university-র page অবশ্যই দেখে নিন।',
);

const WORK_CHANGE = b(
  'The rule changed on 11 June 2026: before, students with a study permit could work without an hour limit. Permits granted before 11 June 2026 keep the old rule until they are extended; advice online written before June 2026 is out of date.',
  'নিয়মটি ১১ June 2026-এ বদলেছে: আগে study permit-ধারী student-রা ঘণ্টার সীমা ছাড়া কাজ করতে পারতেন। ১১ June 2026-এর আগে পাওয়া permit-এ extension না হওয়া পর্যন্ত পুরোনো নিয়ম থাকে; June 2026-এর আগে লেখা অনলাইন পরামর্শ এখন পুরোনো।',
);

// ------------------------------------------------------------------ shared answers

const permit = (id: string) =>
  qa(
    id,
    b('What do you need for a Swedish study permit?', 'Sweden-এর study permit-এর জন্য কী কী লাগে?'),
    [
      b(
        'A residence permit for studies at higher education needs: admission to full-time studies (30 credits a semester), any tuition fee already paid before you apply, the ability to support yourself (calculated as SEK 10,728 a month for applications in 2027, SEK 10,656 in 2026, for the whole permit period), and comprehensive health insurance if your studies last less than a year. The fee is SEK 1,500 for adults. You apply online, and the permit must be issued before you travel.',
        'Higher education-এর study permit-এ লাগে: full-time পড়ায় ভর্তি (প্রতি semester-এ ৩০ credit), আবেদনের আগেই tuition fee দেওয়া, নিজের খরচ চালানোর সামর্থ্য (2027-এ আবেদনে হিসাব অনুযায়ী মাসে SEK 10,728, 2026-এ SEK 10,656, permit-এর পুরো সময়ের জন্য), আর পড়া এক বছরের কম হলে comprehensive health insurance। প্রাপ্তবয়স্কদের fee SEK 1,500। আবেদন online-এ, আর যাওয়ার আগেই permit পেতে হবে।',
      ),
      b(
        'How long the decision takes: Migrationsverket says 75% of cases decided in the last 12 months were decided within 3 months. For the remaining 25% it gives no maximum time — its page says plainly that exactly how long you will wait cannot be stated, and incomplete applications, requests for more information or checks with other authorities make it longer. So plan with 3 months as a statistic, not a deadline: do not book non-refundable travel or housing around it. Passport and interview: before a decision you must present your passport; most applicants get an email to do a digital passport check in an app. You need an embassy appointment only if Migrationsverket tells you to present the passport in person, summons you to an interview, or you need an entry visa and must give fingerprints and a photo for the residence permit card. From Bangladesh: the Embassy of Sweden in Dhaka states that only Migrationsverket decides whether passport verification or an interview is required, and that you do not need to contact the Embassy unless Migrationsverket explicitly instructs you after applying; VFS in Dhaka handles Schengen (short-stay) visa questions, not study permits. If your permit card is sent to the Dhaka Embassy, you get an email when it arrives and the Embassy allocates a pick-up time (card production usually takes about 4 weeks after the decision). If an instruction does arrive and the venue is unclear, confirm in writing with the Embassy\'s migration section (migration.dhaka@gov.se) before travelling. From 11 June 2026 the study-result requirement is stricter: 37.5 credits in the first year and 45 credits a year after that, and you must notify Migrationsverket of your address within 30 days of getting the permit and of every move (unless population registration is complete). Children under 18 pay SEK 750; holders of a Swedish Institute living-cost scholarship pay no permit fee. What you do now: pay the first tuition instalment as soon as the university tells you how — the permit process does not start before that — then apply online straight away and do not book travel before the permit is issued.',
        'সিদ্ধান্তে কতদিন: Migrationsverket বলে শেষ ১২ মাসে সিদ্ধান্ত হওয়া মামলার ৭৫% হয়েছে ৩ মাসের মধ্যে। বাকি ২৫%-এর জন্য তারা কোনো সর্বোচ্চ সময় দেয় না — page-এ স্পষ্ট লেখা ঠিক কতদিন অপেক্ষা করতে হবে তা বলা যায় না, আর আবেদন অসম্পূর্ণ হলে, বাড়তি তথ্য চাইলে বা অন্য কর্তৃপক্ষের যাচাই লাগলে সময় বাড়ে। তাই ৩ মাসকে deadline নয়, পরিসংখ্যান ধরে পরিকল্পনা করুন: এর ওপর ভরসা করে ফেরত-অযোগ্য ticket বা বাসার টাকা আটকাবেন না। Passport ও interview: সিদ্ধান্তের আগে passport দেখাতেই হবে; বেশিরভাগ আবেদনকারী email-এ app দিয়ে digital passport check-এর নির্দেশ পান। দূতাবাসে appointment লাগে শুধু যদি Migrationsverket সশরীরে passport দেখাতে বলে, interview-তে ডাকে, অথবা entry visa লাগলে residence permit card-এর জন্য fingerprint ও ছবি দিতে হয়। Bangladesh থেকে: Dhaka-র Swedish Embassy জানিয়েছে passport যাচাই বা interview লাগবে কিনা একমাত্র Migrationsverket ঠিক করে, আর আবেদনের পর Migrationsverket স্পষ্টভাবে না বললে দূতাবাসে যোগাযোগের দরকার নেই; Dhaka-তে VFS শুধু Schengen (স্বল্পমেয়াদি) visa-র প্রশ্নের জন্য, study permit-এর জন্য নয়। Permit card Dhaka দূতাবাসে পাঠানো হলে পৌঁছালে email পাবেন এবং দূতাবাসই তোলার সময় ঠিক করে দেবে (card তৈরি হতে সাধারণত সিদ্ধান্তের পর প্রায় ৪ সপ্তাহ)। নির্দেশ এলে আর জায়গা অস্পষ্ট থাকলে যাওয়ার আগে দূতাবাসের migration section-এ (migration.dhaka@gov.se) লিখিতভাবে নিশ্চিত করুন। ১১ June 2026 থেকে পড়ার ফলের শর্ত কড়া: প্রথম বছরে ৩৭.৫ credit, তারপর প্রতি বছরে ৪৫ credit; আর permit পাওয়ার ও প্রতিবার বাসা বদলের ৩০ দিনের মধ্যে Migrationsverket-কে ঠিকানা জানাতে হবে (population registration শেষ হয়ে গেলে এই বাধ্যবাধকতা নেই)। ১৮ বছরের কম বয়সীদের fee SEK 750; Swedish Institute-এর living-cost scholarship পেলে permit fee লাগে না। আপনি এখন কী করবেন: university payment-এর নির্দেশনা দিলেই প্রথম tuition কিস্তি দিন — তার আগে permit প্রক্রিয়া শুরু হয় না — তারপর সঙ্গে সঙ্গে online আবেদন করুন, permit হাতে না পেয়ে বিমানের ticket কাটবেন না।',
      ),
    ],
    [SE_PERMIT, SE_NEW_RULES, SE_DHAKA_EMBASSY, SE_DHAKA_FAQ],
    { allDegrees: true },
  );

const funds = (id: string) =>
  qa(
    id,
    b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'),
    [b('For an application in 2027 (the usual case for autumn 2027, since you apply after admission in spring/summer 2027) the amount can already be calculated: Migrationsverket\'s regulation (MIGRFS 2026:14) sets maintenance at 18% of that year\'s price base amount (prisbasbelopp) per month, and the Swedish government set the 2027 price base amount at SEK 59,600 on 24 September 2026. So 18% of 59,600 = SEK 10,728 a month; SEK 128,736 for 12 months, SEK 107,280 for 10 months, plus any tuition fee paid before you apply. Honest limit: on 14 December 2026 Migrationsverket\'s application page still printed only the 2026 amount (SEK 10,656 a month; 2025: SEK 10,584) and had not yet added a 2027 line — so treat SEK 10,728 as the planning figure calculated from the official rule and the official 2027 base amount, and check the printed figure on that page when you actually apply. Budgeting with the 2026 figure would leave you SEK 72 a month (SEK 864 over 12 months) short. Extra amounts apply for a spouse or cohabiting partner (SEK 4,440 a month on the current page) and each child (SEK 2,664 a month) — for example student + spouse + one child = SEK 17,760 a month at 2026 amounts, SEK 213,120 for 12 months; the page does not year-label the family amounts, so re-check them for 2027. Free food or housing from the institution reduces the monthly amount (2026: by SEK 2,960 for food and SEK 4,736 for housing; the regulation sets the reductions at 5% and 8% of the price base amount). Money from relatives must be in a bank account in your own name; a private person cannot be your sponsor. What you do now: multiply SEK 10,728 by your permit months, add family amounts, and keep that sum available in your own account before you apply.', '2027-এ আবেদন করলে (autumn 2027-এর ক্ষেত্রে সাধারণত তাই, কারণ ভর্তির পর 2027-এর বসন্ত/গ্রীষ্মে permit-এর আবেদন) অঙ্কটা এখনই হিসাব করা যায়: Migrationsverket-এর নিয়মে (MIGRFS 2026:14) maintenance হলো সে বছরের prisbasbelopp-এর (মূল্যভিত্তি অঙ্ক) ১৮% প্রতি মাস, আর Swedish সরকার 2027-এর prisbasbelopp ঠিক করেছে SEK 59,600 (২৪ September 2026 প্রকাশিত)। তাই 59,600-এর ১৮% = মাসে SEK 10,728; ১২ মাসে SEK 128,736, ১০ মাসে SEK 107,280, সঙ্গে আবেদনের আগে দেওয়া tuition fee। সৎ সীমা: ১৪ December 2026-এ Migrationsverket-এর আবেদন page-এ এখনো শুধু 2026-এর অঙ্ক ছাপা আছে (মাসে SEK 10,656; 2025-এ SEK 10,584), 2027-এর লাইন ওঠেনি — তাই SEK 10,728-কে অফিসিয়াল নিয়ম আর অফিসিয়াল 2027 অঙ্ক থেকে হিসাব করা পরিকল্পনার অঙ্ক ধরুন, আর আসল আবেদনের সময় ওই page-এ ছাপা চূড়ান্ত অঙ্ক মিলিয়ে নিন। 2026-এর অঙ্ক দিয়ে বাজেট করলে মাসে SEK 72 (১২ মাসে SEK 864) কম পড়বে। Spouse বা cohabiting partner-এর জন্য মাসে SEK 4,440 আর প্রতিটি সন্তানের জন্য মাসে SEK 2,664 অতিরিক্ত (বর্তমান page-এর অঙ্ক) — যেমন student + spouse + একটি সন্তান = 2026-এর অঙ্কে মাসে SEK 17,760, ১২ মাসে SEK 213,120; পরিবারের অঙ্কে page-এ বছর লেখা নেই, তাই 2027-এর জন্য আবার মিলিয়ে নিন। প্রতিষ্ঠান বিনামূল্যে খাবার বা বাসা দিলে মাসের অঙ্ক কমে (2026-এ খাবারে SEK 2,960, বাসায় SEK 4,736; নিয়মে ছাড় prisbasbelopp-এর ৫% ও ৮%)। আত্মীয়ের টাকা আপনার নিজের নামের bank account-এ থাকতে হবে; কোনো ব্যক্তি আপনার sponsor হতে পারবেন না। আপনি এখন কী করবেন: SEK 10,728-কে আপনার permit-এর মাস দিয়ে গুণ করুন, পরিবারের অঙ্ক যোগ করুন, আর আবেদনের আগেই সেই টাকা নিজের account-এ প্রস্তুত রাখুন।')],
    [SE_PERMIT, SE_MAINT_RULE, SE_PRISBASBELOPP],
    { allDegrees: true },
  );

const living = (id: string) =>
  qa(
    id,
    b('How much are living costs?', 'থাকা-খাওয়ার খরচ কত?'),
    [b('Study in Sweden estimates around SEK 10,656 a month: food SEK 2,716, accommodation SEK 4,900, local travel SEK 650, phone/internet SEK 400 and miscellaneous SEK 1,990. Textbooks can add about SEK 750 a month. Housing is usually the largest cost and differs by city. With textbooks the estimate is about SEK 11,406 a month (SEK 10,656 + 750) — an estimate, not a bill; your city and rent decide the real figure.', 'Study in Sweden-এর হিসাবে মাসে প্রায় SEK 10,656: খাবার SEK 2,716, বাসা SEK 4,900, স্থানীয় যাতায়াত SEK 650, phone/internet SEK 400, অন্যান্য SEK 1,990। বইয়ের জন্য মাসে প্রায় SEK 750 বাড়তে পারে। বাসাই সাধারণত সবচেয়ে বড় খরচ, শহরভেদে আলাদা। বইসহ হিসাব দাঁড়ায় মাসে প্রায় SEK 11,406 (SEK 10,656 + 750) — এটা estimate, bill নয়; আসল অঙ্ক আপনার শহর আর বাসাভাড়াই ঠিক করবে।')],
    [SE_COSTS],
    { kind: 'estimate', status: 'partly-verified', allDegrees: true },
  );

const workUgPg = (id: string) =>
  qa(
    id,
    b('Can you work while studying in Sweden?', 'Sweden-এ পড়ার পাশাপাশি কাজ করা যায়?'),
    [b("Yes, but limited: at bachelor's or master's level, if your permit was granted on or after 11 June 2026, you may work at most 15 hours a week during semesters, and without limit in June, July and August. Work that is part of your education (for example an internship), student representation, administration or research at your own institution, and artistic research are also unlimited. After completing at least two semesters you may work without limit for the rest of the permit, as long as you do not apply for a new study permit below doctoral level. Working more than allowed can get your permit withdrawn or an extension refused — do not risk it for a part-time job. What you do now: plan your budget as if part-time work pays nothing, and treat any job within 15 hours as a bonus.", "হ্যাঁ, তবে সীমিত: bachelor's বা master's পর্যায়ে ১১ June 2026 বা পরে permit পেলে semester-এ সপ্তাহে সর্বোচ্চ ১৫ ঘণ্টা, আর June, July ও August-এ সীমা ছাড়া কাজ করা যায়। পড়ার অংশ এমন কাজ (যেমন internship), নিজের প্রতিষ্ঠানে student representation, administration বা research, আর artistic research-এও সীমা নেই। অন্তত দুই semester শেষ করার পর permit-এর বাকি সময় সীমা ছাড়া কাজ করা যায়, যদি doctoral-এর নিচের পর্যায়ে নতুন study permit-এর আবেদন না করেন। সীমার বেশি কাজ করলে permit বাতিল হতে পারে বা extension নাকচ হতে পারে — part-time কাজের জন্য এই ঝুঁকি নেবেন না। আপনি এখন কী করবেন: বাজেট এমনভাবে সাজান যেন part-time কাজ থেকে কিছুই আসবে না; ১৫ ঘণ্টার মধ্যে কাজ পেলে সেটা বাড়তি।")],
    [SE_PERMIT, SE_NEW_RULES],
    { discrepancy: WORK_CHANGE },
  );

const afterUgPg = (id: string) =>
  qa(
    id,
    b('Can you stay in Sweden after graduating?', 'পড়া শেষে Sweden-এ থাকা যায়?'),
    [b("You can apply, before your study permit expires, for a residence permit to look for work or start a business: up to one year after completing bachelor's or master's level studies. You must have completed the entire programme you were admitted to, with passing grades in all courses, and be able to support yourself (the amount for the year you apply — SEK 10,656 a month in 2026, so SEK 127,872 for 12 months; calculated SEK 10,728 a month in 2027); the fee is SEK 1,500. If your permit is about to expire before all grades arrive, apply anyway before it expires and supplement the certificate later. Family members can get the same period, and adult family members may work. It does not promise permanent residence. What you do now: in your final semester, keep the maintenance money ready and apply before the study permit expires — missing that date loses the option.", "Study permit শেষ হওয়ার আগে কাজ খোঁজা বা ব্যবসা শুরুর জন্য residence permit-এর আবেদন করা যায়: bachelor's বা master's পর্যায় শেষে সর্বোচ্চ এক বছর। যে programme-এ ভর্তি হয়েছিলেন তার পুরোটা শেষ করে সব course-এ পাশ করতে হবে, আর নিজের খরচ চালানোর সামর্থ্য লাগবে (যে বছর আবেদন সে বছরের অঙ্ক — 2026-এ মাসে SEK 10,656, অর্থাৎ ১২ মাসে SEK 127,872; 2027-এ হিসাব অনুযায়ী মাসে SEK 10,728); fee SEK 1,500। সব grade আসার আগেই permit শেষ হয়ে আসছে? তবুও মেয়াদ শেষের আগেই আবেদন করুন, সনদ পরে যোগ করা যাবে। পরিবারের সদস্যরা একই মেয়াদ পেতে পারেন, আর প্রাপ্তবয়স্ক সদস্যরা কাজ করতে পারেন। এটা স্থায়ী বসবাসের নিশ্চয়তা দেয় না। আপনি এখন কী করবেন: শেষ semester-এ maintenance-এর টাকা প্রস্তুত রাখুন আর study permit-এর মেয়াদ শেষের আগেই আবেদন করুন — তারিখ মিস করলে সুযোগটাই যাবে।")],
    [SE_AFTER],
  );

// ------------------------------------------------------------------ documents

const MIGRATION = b('The Swedish Migration Agency (Migrationsverket).', 'Sweden-এর অভিবাসন দপ্তর Migrationsverket।');

export const SE_DOCUMENTS: GuideDocument[] = [
  {
    id: 'passport',
    name: b('Passport', 'Passport (পাসপোর্ট)'),
    why: b('Identification for University Admissions and the study permit; you may have to show it at a Swedish embassy.', 'University Admissions আর study permit-এর পরিচয়পত্র; Swedish দূতাবাসে দেখাতে হতে পারে।'),
    who: MIGRATION,
    when: b('From the application to the permit decision.', 'আবেদন থেকে permit-এর সিদ্ধান্ত পর্যন্ত।'),
    where: b('A copy of the photo page to universityadmissions.se; the original at the embassy if asked.', 'Photo page-এর কপি universityadmissions.se-তে; বলা হলে মূলটা দূতাবাসে।'),
    prepare: b('The page with your personal data and photograph.', 'ব্যক্তিগত তথ্য আর ছবির page।'),
    groups: ['general', 'visa'],
    sources: [SE_UA_BD_BA, SE_PERMIT],
  },
  {
    id: 'english',
    name: b('English test result', 'ইংরেজি test-এর ফল'),
    why: b('University Admissions document: Bangladeshi upper secondary English does not meet the Swedish English requirement, so a test (or certain university studies) is needed.', 'University Admissions-এর document: Bangladesh-এর উচ্চমাধ্যমিকের ইংরেজি Sweden-এর ইংরেজি শর্ত পূরণ করে না, তাই test (বা নির্দিষ্ট university-র পড়া) লাগে।'),
    who: b('University Admissions in Sweden.', 'Sweden-এর University Admissions।'),
    when: b('By the document deadline of the admission round.', 'Admission round-এর document-এর শেষ তারিখের মধ্যে।'),
    where: b('Submitted to universityadmissions.se.', 'universityadmissions.se-তে জমা।'),
    prepare: b('Check whether your programme asks for English 6 or English 7.', 'আপনার programme English 6 না English 7 চায়, দেখে নিন।'),
    groups: ['program', 'bangladesh'],
    sources: [SE_UA_ENGLISH, SE_UA_BD_BA],
  },
  {
    id: 'hsc',
    name: b('HSC certificate with marks sheet (bachelor\'s)', 'HSC সনদ আর marks sheet (bachelor\'s)'),
    why: b("University Admissions document: the HSC (and some other Bangladeshi certificates) can give general eligibility for bachelor's studies.", "University Admissions-এর document: HSC (আর Bangladesh-এর আরও কিছু সনদ) bachelor's-এর সাধারণ যোগ্যতা দিতে পারে।"),
    who: b('University Admissions in Sweden.', 'Sweden-এর University Admissions।'),
    when: b('With the application.', 'আবেদনের সঙ্গে।'),
    where: b('Submitted to universityadmissions.se.', 'universityadmissions.se-তে জমা।'),
    prepare: b('Issued by the Education Board (not the school); if you graduated after 2009 you need a pass in Mathematics (from the HSC or the SSC).', 'শিক্ষা বোর্ডের দেওয়া (স্কুলের নয়); 2009-এর পরে পাশ করলে Mathematics-এ পাশ লাগে (HSC বা SSC থেকে)।'),
    groups: ['program', 'bangladesh'],
    degrees: ['bachelors'],
    sources: [SE_UA_BD_BA],
  },
  {
    id: 'degree',
    name: b('University transcripts and diploma (master\'s)', 'University-র transcript আর diploma (master\'s)'),
    why: b("University Admissions document: shows your bachelor's degree for master's eligibility.", "University Admissions-এর document: master's-এর যোগ্যতার জন্য আপনার bachelor's degree দেখায়।"),
    who: b('University Admissions in Sweden.', 'Sweden-এর University Admissions।'),
    when: b('By the document deadline.', 'Document-এর শেষ তারিখের মধ্যে।'),
    where: b('Submitted to universityadmissions.se.', 'universityadmissions.se-তে জমা।'),
    prepare: b("For Bangladesh: issued and attested (stamped and signed) by the university itself — college-issued mark sheets and MyGov e-apostilles are not accepted. The transcript must be sent by your university directly to University Admissions in a sealed envelope, issued to University Admissions (not to you); start this early, it is the slowest step.", "Bangladesh-এর জন্য: university নিজে দেবে আর সত্যায়ন (সিল ও স্বাক্ষর) করবে — college-এর mark sheet আর MyGov-এর e-apostille গ্রহণযোগ্য নয়। Transcript আপনার university সরাসরি sealed envelope-এ University Admissions-কে পাঠাবে, University Admissions-এর নামে দেওয়া (আপনার নামে নয়); এটা আগেভাগে শুরু করুন, এটাই সবচেয়ে ধীর ধাপ।"),
    groups: ['program', 'bangladesh'],
    degrees: ['masters'],
    sources: [SE_UA_BD_MA],
  },
  {
    id: 'research',
    name: b('Doctoral application documents (PhD)', 'Doctoral আবেদনের document (PhD)'),
    why: b('Doctoral positions are applied for directly at the university, not through University Admissions.', 'Doctoral position-এ সরাসরি university-তে আবেদন করতে হয়, University Admissions-এর মাধ্যমে নয়।'),
    who: b('The university.', 'যে university-তে আবেদন করছেন।'),
    when: b('By the deadline in the advert.', 'বিজ্ঞাপনের শেষ তারিখের মধ্যে।'),
    where: b("The university's vacancy page.", 'University-র vacancy page।'),
    prepare: b('Not verified here as a general rule — follow the advert.', 'সাধারণ নিয়ম হিসেবে এখানে যাচাই হয়নি — বিজ্ঞাপন অনুসরণ করুন।'),
    groups: ['program'],
    degrees: ['phd'],
    status: 'not-verified',
    sources: [SE_UA_FEES],
  },
  {
    id: 'tuition-paid',
    name: b('Proof of tuition payment', 'Tuition দেওয়ার প্রমাণ'),
    why: b('Study permit requirement: any tuition fee must be paid before you apply for the permit; the process does not start until the first instalment is paid.', 'Study permit-এর শর্ত: permit-এর আবেদনের আগেই tuition দিতে হয়; প্রথম কিস্তি না দেওয়া পর্যন্ত প্রক্রিয়া শুরু হয় না।'),
    who: b('Your university.', 'আপনার university।'),
    when: b('As soon as the university sends payment instructions.', 'University payment-এর নির্দেশনা পাঠানো মাত্র।'),
    where: b('Paid to the university.', 'University-কে দিতে হয়।'),
    prepare: b('Keep the receipt for the permit application.', 'Permit আবেদনের জন্য রসিদ রেখে দিন।'),
    groups: ['visa'],
    sources: [SE_PERMIT, SE_UA_FEES],
  },
  {
    id: 'finance',
    name: b('Proof of funds', 'টাকার প্রমাণ'),
    why: b('Study permit requirement: maintenance for the whole permit period — calculated as SEK 10,728 a month for applications in 2027 (18% of the 2027 price base amount SEK 59,600; the application page still printed only the 2026 figure, SEK 10,656, on 14 December 2026).', 'Study permit-এর শর্ত: permit-এর পুরো সময়ের maintenance — 2027-এ আবেদনে হিসাব অনুযায়ী মাসে SEK 10,728 (2027-এর prisbasbelopp SEK 59,600-এর ১৮%; ১৪ December 2026-এ আবেদন page-এ এখনো শুধু 2026-এর অঙ্ক SEK 10,656 ছাপা ছিল)।'),
    who: MIGRATION,
    when: b('With the online application.', 'Online আবেদনের সঙ্গে।'),
    where: b("Uploaded in the Migration Agency's e-service.", 'Migrationsverket-এর e-service-এ upload।'),
    prepare: b('Your own bank account (only you and an accompanying partner may withdraw), scholarship, student loan/grant, an institutional sponsor, or employment income. Relatives\' money must first be transferred to your account; credit, funds, shares and microfinance-bank assets are not accepted.', 'নিজের bank account (শুধু আপনি আর সঙ্গে আসা partner টাকা তুলতে পারবেন), scholarship, student loan/grant, প্রাতিষ্ঠানিক sponsor, বা চাকরির আয়। আত্মীয়ের টাকা আগে আপনার account-এ আনতে হবে; credit, fund, share আর microfinance bank-এর সম্পদ গ্রহণযোগ্য নয়।'),
    groups: ['visa'],
    sources: [SE_PERMIT],
  },
  {
    id: 'insurance',
    name: b('Comprehensive health insurance (studies under one year)', 'Comprehensive health insurance (এক বছরের কম পড়া)'),
    why: b('Study permit requirement only if your studies last less than one year.', 'শুধু পড়া এক বছরের কম হলে study permit-এর শর্ত।'),
    who: MIGRATION,
    when: b('Before the permit decision.', 'Permit-এর সিদ্ধান্তের আগে।'),
    where: b('Uploaded with the application.', 'আবেদনের সঙ্গে upload।'),
    prepare: b('Longer programmes: check what applies after arrival.', 'দীর্ঘ programme: পৌঁছানোর পর কী প্রযোজ্য দেখে নিন।'),
    groups: ['visa'],
    sources: [SE_PERMIT],
  },
  {
    id: 'embassy',
    name: b('Passport check or interview at a Swedish embassy (if asked)', 'Swedish দূতাবাসে passport দেখানো বা interview (বলা হলে)'),
    why: b('Before a decision you must present your passport — most applicants by digital passport check in an app. An embassy visit is needed only if Migrationsverket requires in-person presentation or an interview, or you need an entry visa and must give fingerprints and a photo for the permit card. Only Migrationsverket decides whether this step is required.', 'সিদ্ধান্তের আগে passport দেখাতেই হবে — বেশিরভাগের ক্ষেত্রে app দিয়ে digital passport check। দূতাবাসে যেতে হয় শুধু Migrationsverket সশরীরে দেখাতে বললে বা interview-তে ডাকলে, অথবা entry visa লাগলে permit card-এর জন্য fingerprint ও ছবি দিতে হলে। এই ধাপ লাগবে কিনা একমাত্র Migrationsverket ঠিক করে।'),
    who: b('Migrationsverket decides; a Swedish embassy carries out the visit if instructed.', 'সিদ্ধান্ত Migrationsverket-এর; নির্দেশ এলে Swedish দূতাবাস ধাপটি সম্পন্ন করে।'),
    when: b('After you apply, only when Migrationsverket instructs you — the Dhaka Embassy says do not contact it before that.', 'আবেদনের পর, শুধু Migrationsverket নির্দেশ দিলে — Dhaka দূতাবাস বলেছে তার আগে যোগাযোগ না করতে।'),
    where: b('Digitally in an app for most applicants; otherwise the embassy/consulate-general named in the instruction. For Bangladesh the Embassy of Sweden in Dhaka (migration section: migration.dhaka@gov.se) handles permit-card pick-up and allocates the time; VFS Dhaka is for Schengen short-stay visas, not study permits. The exact venue for a Bangladeshi applicant\'s interview, if one is required, was not stated on the official pages read — confirm in writing with the migration section if instructed.', 'বেশিরভাগের ক্ষেত্রে app-এ digital-ভাবে; নইলে নির্দেশনায় নাম থাকা দূতাবাস/consulate-general-এ। Bangladesh-এর জন্য Dhaka-র Swedish Embassy (migration section: migration.dhaka@gov.se) permit card তোলার ব্যবস্থা করে ও সময় ঠিক করে দেয়; Dhaka-তে VFS Schengen স্বল্পমেয়াদি visa-র জন্য, study permit-এর জন্য নয়। Bangladeshi আবেদনকারীর interview লাগলে ঠিক কোথায় হবে, পড়া অফিসিয়াল page-গুলোতে বলা ছিল না — নির্দেশ এলে migration section-এর কাছে লিখিতভাবে নিশ্চিত করুন।'),
    prepare: b('Apply early, watch the email you applied with, and do not pay anyone for an appointment — VFS cannot book study-permit steps.', 'আগেভাগে আবেদন করুন, আবেদনের email-এ নজর রাখুন, আর appointment-এর জন্য কাউকে টাকা দেবেন না — VFS study permit-এর ধাপ book করতে পারে না।'),
    groups: ['visa', 'bangladesh'],
    status: 'partly-verified',
    sources: [SE_PERMIT, SE_DHAKA_EMBASSY, SE_DHAKA_FAQ],
  },
  {
    id: 'address',
    name: b('Notify your address', 'ঠিকানা জানানো'),
    why: b('Under the rules from 11 June 2026 you must notify the Migration Agency of your address within 30 days of receiving the permit and within 30 days of every change of address in Sweden, unless population registration is complete.', '১১ June 2026-এর নিয়মে permit পাওয়ার ৩০ দিনের মধ্যে আর Sweden-এ প্রতিবার ঠিকানা বদলের ৩০ দিনের মধ্যে Migrationsverket-কে ঠিকানা জানাতে হবে, population registration শেষ হয়ে গেলে এই বাধ্যবাধকতা নেই।'),
    who: MIGRATION,
    when: b('Within 30 days.', '৩০ দিনের মধ্যে।'),
    where: b('To the Migration Agency.', 'Migrationsverket-কে।'),
    prepare: b('Permits granted before 11 June 2026: the duty starts when you extend.', '১১ June 2026-এর আগে পাওয়া permit: extension-এর পর থেকে এই বাধ্যবাধকতা।'),
    groups: ['arrival'],
    sources: [SE_NEW_RULES],
  },
];

// ------------------------------------------------------------------ costs (SEK, never converted)

const PERMIT_FEE: GuideCost = { id: 'visa-fee', label: b('Study permit fee (adults)', 'Study permit fee (প্রাপ্তবয়স্ক)'), value: b('SEK 1,500', 'SEK 1,500'), amount: { value: 1500, currency: 'SEK', period: 'one-time' }, source: SE_PERMIT };
const FUNDS: GuideCost = { id: 'funds-living', label: b('Funds to show (applications in 2027, calculated)', 'দেখাতে হবে (2027-এ আবেদন, হিসাব করা)'), value: b('SEK 10,728 a month for the permit period (18% of the 2027 price base amount SEK 59,600; application page still showed the 2026 figure SEK 10,656 on 14 Dec 2026 — re-check when applying)', 'Permit-এর সময় জুড়ে মাসে SEK 10,728 (2027-এর prisbasbelopp SEK 59,600-এর ১৮%; ১৪ Dec 2026-এ আবেদন page-এ তখনো 2026-এর অঙ্ক SEK 10,656 ছিল — আবেদনের সময় মিলিয়ে নিন)'), status: 'partly-verified', amount: { value: 10728, currency: 'SEK', period: 'month' }, source: SE_MAINT_RULE };
const APP_FEE: GuideCost = { id: 'application-fee', label: b('University Admissions application fee', 'University Admissions-এর আবেদন fee'), value: b('SEK 900 per semester you apply', 'যে semester-এ আবেদন, সেই semester-এ SEK 900'), amount: { value: 900, currency: 'SEK', period: 'one-time' }, source: SE_UA_FEES };
const TUITION_UU: GuideCost = { id: 'tuition', label: b("Tuition — example (Uppsala University master's)", "Tuition — উদাহরণ (Uppsala University master's)"), value: b('SEK 49,500–90,000 per semester (SEK 99,000–180,000 a year), depending on the programme; exact fee on the programme catalogue page', 'Programme অনুযায়ী প্রতি semester-এ SEK 49,500–90,000 (বছরে SEK 99,000–180,000); সঠিক fee programme catalogue page-এ'), status: 'partly-verified', amount: { value: 49500, max: 90000, currency: 'SEK', period: 'semester' }, source: SE_UU_FEES };
const TUITION_UG: GuideCost = { id: 'tuition', label: b("Tuition — bachelor's/master's (Study in Sweden range)", "Tuition — bachelor's/master's (Study in Sweden-এর range)"), value: b('About SEK 80,000–320,000 per academic year (average around SEK 160,000; some subjects 80,000–135,000, some 140,000–185,000, architecture/design 210,000–320,000); exact first instalment and total per programme on universityadmissions.se', 'শিক্ষাবর্ষে প্রায় SEK 80,000–320,000 (গড় প্রায় SEK 160,000; কিছু বিষয়ে 80,000–135,000, কিছুতে 140,000–185,000, architecture/design 210,000–320,000); programme অনুযায়ী সঠিক প্রথম কিস্তি ও মোট universityadmissions.se-তে'), status: 'partly-verified', amount: { value: 80000, max: 320000, currency: 'SEK', period: 'year' }, source: SE_COSTS };
const TUITION_PHD: GuideCost = { id: 'tuition', label: b('Tuition — doctoral studies', 'Tuition — doctoral'), value: b('Doctoral students are exempt from tuition fees', 'Doctoral student-রা tuition fee থেকে ছাড়প্রাপ্ত'), source: SE_UA_FEES };
const UNVERIFIED: GuideCost[] = [
  { id: 'rent', label: b('Accommodation (estimate)', 'বাসাভাড়া (estimate)'), value: b('About SEK 4,900 a month in Study in Sweden\'s budget; varies by city', 'Study in Sweden-এর বাজেটে মাসে প্রায় SEK 4,900; শহর অনুযায়ী আলাদা'), status: 'partly-verified', amount: { value: 4900, currency: 'SEK', period: 'month' }, source: SE_COSTS },
  { id: 'insurance', label: b('Health insurance (studies under one year)', 'Health insurance (এক বছরের কম পড়া)'), value: b('Not verified — depends on the policy', 'যাচাই হয়নি — policy-র উপর নির্ভর করে'), status: 'not-verified', source: SE_PERMIT },
];

// ------------------------------------------------------------------ common sections

const commonTail = () => [
  { id: 'costs', title: b('Costs', 'খরচ'), items: [living('living'), { embed: 'costs' as const }, funds('funds')] },
  { id: 'documents', title: b('Documents', 'Documents'), items: [{ embed: 'documents' as const }] },
  {
    id: 'universities',
    title: b('Universities', 'University'),
    items: [
      qa('types', b('Which universities are there?', 'কোন কোন university আছে?'), [b('The examples below are Swedish universities, listed alphabetically, not ordered by quality. Programmes in English are searched and applied for on universityadmissions.se.', 'নিচের উদাহরণগুলো Sweden-এর university, বর্ণানুক্রমে, মান অনুযায়ী নয়। ইংরেজি-মাধ্যম programme universityadmissions.se-তে খোঁজা আর আবেদন করা হয়।')], [SE_UA_APPLY]),
      { embed: 'universities' as const },
    ],
  },
  { id: 'visa', title: b('Study permit', 'Study permit'), items: [permit('visa')] },
];

// ------------------------------------------------------------------ Bachelor's

const BACHELORS: DegreeGuide = {
  level: 'bachelors',
  card: b('HSC accepted · English test needed · 15 h/week work', 'HSC গ্রহণযোগ্য · English test লাগে · সপ্তাহে ১৫ ঘণ্টা কাজ'),
  intro: b(
    "University Admissions in Sweden accepts the Bangladesh HSC (issued by the Education Board) for general eligibility for bachelor's studies, but Bangladeshi school English does not meet the English requirement, so you need an English test. You apply centrally on universityadmissions.se (fee SEK 900), pay tuition before the study permit, and may work up to 15 hours a week during semesters.",
    "University Admissions in Sweden bachelor's-এর সাধারণ যোগ্যতায় Bangladesh-এর HSC (শিক্ষা বোর্ডের দেওয়া) গ্রহণ করে, কিন্তু Bangladesh-এর স্কুলের ইংরেজি ইংরেজির শর্ত পূরণ করে না, তাই English test লাগে। universityadmissions.se-তে কেন্দ্রীয়ভাবে আবেদন (fee SEK 900), study permit-এর আগে tuition দেওয়া, আর semester-এ সপ্তাহে ১৫ ঘণ্টা পর্যন্ত কাজ।",
  ),
  costs: { official: [PERMIT_FEE, FUNDS, APP_FEE], estimates: [TUITION_UG, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Most asked: requirements and HSC', 'সবচেয়ে বেশি জিজ্ঞাসা: শর্ত আর HSC'),
      items: [
        qa(
          'requirements',
          b("What do you need to study a Bachelor's in Sweden from Bangladesh?", "Bangladesh থেকে Sweden-এ Bachelor's পড়তে কী কী লাগে?"),
          [b("The HSC (or another accepted Bangladeshi certificate) issued by the Education Board, a pass in Mathematics if you graduated after 2009, an English test, any programme-specific requirements, an application on universityadmissions.se, tuition paid, maintenance (calculated SEK 10,728 a month for a 2027 application), and a study permit.", "শিক্ষা বোর্ডের দেওয়া HSC (বা Bangladesh-এর অন্য গ্রহণযোগ্য সনদ), 2009-এর পরে পাশ করলে Mathematics-এ পাশ, English test, programme-এর নির্দিষ্ট শর্ত, universityadmissions.se-তে আবেদন, tuition দেওয়া, maintenance (2027-এর আবেদনে হিসাব অনুযায়ী মাসে SEK 10,728), আর study permit।"), CHECK_UNI],
          [SE_UA_BD_BA, SE_PERMIT],
        ),
        qa(
          'hsc',
          b("Can you go straight into a Bachelor's after HSC?", "HSC শেষ করে কি সরাসরি Bachelor's-এ যাওয়া যায়?"),
          [b("Yes for general eligibility: University Admissions lists the Higher Secondary Certificate, the Madrasah Alim Certificate, the Vocational HSC and some diplomas as Bangladeshi qualifications. Submit the certificate with marks sheet from the Education Board (BISE or the Technical Education Board, not the school). If you graduated after 2009, a pass in Mathematics is required (from the HSC or, if missing, the SSC). Programmes can add specific requirements.", "সাধারণ যোগ্যতার জন্য হ্যাঁ: University Admissions Bangladesh-এর qualification হিসেবে Higher Secondary Certificate, Madrasah Alim Certificate, Vocational HSC আর কিছু diploma দেখায়। শিক্ষা বোর্ডের (BISE বা Technical Education Board, স্কুলের নয়) marks sheet-সহ সনদ জমা দিন। 2009-এর পরে পাশ করলে Mathematics-এ পাশ লাগে (HSC থেকে, না থাকলে SSC থেকে)। Programme নির্দিষ্ট শর্ত যোগ করতে পারে।"), CHECK_UNI],
          [SE_UA_BD_BA],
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
          [b('Apply in the first admission round. For autumn 2027: applications 16 October 2026 – 15 January 2027, and the SEK 900 application fee and supporting documents are due by 1 February 2027. The second round is only recommended for EU/EEA students who need no residence permit — as a Bangladeshi applicant you would most likely not get the permit in time. What you do now: choose programmes and rank them before 15 January 2027, then pay the fee and upload documents well before 1 February.', 'প্রথম admission round-এ আবেদন করুন। Autumn 2027-এর জন্য: আবেদন ১৬ October 2026 – ১৫ January 2027, আর SEK 900 আবেদন fee ও document জমার শেষ তারিখ ১ February 2027। দ্বিতীয় round শুধু EU/EEA student-দের জন্য সুপারিশ করা হয় যাদের residence permit লাগে না — Bangladeshi আবেদনকারী হিসেবে সময়মতো permit পাওয়ার সম্ভাবনা কম। আপনি এখন কী করবেন: ১৫ January 2027-এর আগে programme বেছে rank করুন, তারপর ১ February-র অনেক আগেই fee দিয়ে document upload করুন।')],
          [SE_UA_APPLY, SE_UA_FEES, SE_UA_DATES],
          { kind: 'guidance' },
        ),
      ],
    },
    {
      id: 'language',
      title: b('English and IELTS', 'ইংরেজি আর IELTS'),
      items: [
        qa(
          'english',
          b('How much IELTS do you need for Sweden?', 'Sweden-এ IELTS কত লাগে?'),
          [b('The standard requirement "English 6" means IELTS Academic 6.5 overall with no section below 5.5; "English 7" means 7.0 with no section below 6.0. Upper secondary English from Bangladesh does not count, even if you studied English at school.', 'সাধারণ শর্ত "English 6" মানে IELTS Academic overall 6.5, কোনো section 5.5-এর নিচে নয়; "English 7" মানে 7.0, কোনো section 6.0-এর নিচে নয়। Bangladesh-এর উচ্চমাধ্যমিকের ইংরেজি গণ্য হয় না, স্কুলে ইংরেজি পড়লেও।'), CHECK_UNI],
          [SE_UA_ENGLISH, SE_UA_BD_BA],
        ),
      ],
    },
    {
      id: 'tuition',
      title: b('Tuition and scholarships', 'Tuition আর scholarship'),
      items: [
        qa(
          'tuition',
          b("How much is a Bachelor's in Sweden?", "Sweden-এ Bachelor's-এ খরচ কত?"),
          [b("Study in Sweden gives a general range for bachelor's and master's programmes: about SEK 80,000–320,000 per academic year, average around SEK 160,000. It narrows that range by subject band — some subjects about SEK 80,000–135,000 a year, some SEK 140,000–185,000, and architecture/design at the upper end, SEK 210,000–320,000 — but the range alone never tells you your fee. How to pin down your own programme's fee before you rank it: (1) search the programme on universityadmissions.se — the search result shows the first tuition instalment and the total tuition fee for that programme; (2) cross-check the programme page on the university's own website; (3) after admission the university sends payment instructions/invoice, and that amount is final. Budget only with that programme figure, never with the average. First-year frame with 2027 maintenance (SEK 10,728 × 12 = SEK 128,736): at average tuition SEK 160,000 the total is about SEK 288,736; across the full tuition range it is about SEK 208,736–448,736, before travel and start-up costs (estimate, not a bill). The first instalment must be paid before the residence permit process starts. What you do now: for every programme you might rank, write down its total tuition from universityadmissions.se first, then rank — a programme you cannot fund is not a real choice.", "Study in Sweden bachelor's ও master's programme-এর সাধারণ range দেয়: শিক্ষাবর্ষে প্রায় SEK 80,000–320,000, গড় প্রায় SEK 160,000। বিষয়ভেদে range সংকীর্ণও করে — কিছু বিষয়ে বছরে প্রায় SEK 80,000–135,000, কিছুতে SEK 140,000–185,000, আর architecture/design সবচেয়ে উপরে SEK 210,000–320,000 — কিন্তু শুধু range দিয়ে আপনার fee জানা যাবে না। Rank করার আগেই নিজের programme-এর fee নিশ্চিত করার পথ: (১) universityadmissions.se-তে programme খুঁজুন — search result-এ ওই programme-এর প্রথম tuition কিস্তি আর মোট tuition fee দেখায়; (২) university-র নিজের website-এর programme page-এর সঙ্গে মিলিয়ে নিন; (৩) ভর্তির পর university payment-এর নির্দেশনা/invoice পাঠায়, সেই অঙ্কই চূড়ান্ত। বাজেট করুন শুধু সেই programme-এর অঙ্ক দিয়ে, গড় দিয়ে কখনো নয়। 2027-এর maintenance ধরে (SEK 10,728 × ১২ = SEK 128,736) প্রথম বছরের কাঠামো: গড় tuition SEK 160,000 হলে মোট প্রায় SEK 288,736; পুরো tuition range জুড়ে প্রায় SEK 208,736–448,736, বিমানভাড়া ও শুরুর খরচ বাদে (estimate, bill নয়)। Residence permit প্রক্রিয়া শুরুর আগে প্রথম কিস্তি দিতে হয়। আপনি এখন কী করবেন: rank করতে পারেন এমন প্রতিটি programme-এর মোট tuition আগে universityadmissions.se থেকে লিখে রাখুন, তারপর rank করুন — যে programme-এর টাকা জোগাড় হবে না সেটা আসল পছন্দ নয়।")],
          [SE_COSTS, SE_UA_FEES, SE_UA_TUITION],
          { kind: 'estimate', status: 'partly-verified' },
        ),
        qa(
          'scholarships',
          b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'),
          [b("The Swedish Institute scholarships open to Bangladeshi citizens (Global Professionals and Pioneering Women in STEM) are for master's studies only, not bachelor's. For bachelor's studies, only university scholarships may exist — Uppsala University, for example, says it has a very limited number for bachelor's students, covering tuition but not living costs. Check each university before you apply; no bachelor's scholarship is guaranteed.", "Bangladesh-এর নাগরিকদের জন্য খোলা Swedish Institute-এর scholarship (Global Professionals আর Pioneering Women in STEM) শুধু master's-এর জন্য, bachelor's-এর নয়। Bachelor's-এর জন্য শুধু university-র scholarship থাকতে পারে — যেমন Uppsala University বলে bachelor's student-দের জন্য তাদের scholarship খুবই সীমিত সংখ্যায়, tuition দেয় কিন্তু থাকার খরচ নয়। আবেদনের আগে প্রতিটি university দেখুন; bachelor's-এ কোনো scholarship নিশ্চিত নয়।")],
          [SE_SISGP, SE_SI_WOMEN, SE_UU_FINANCING],
          { status: 'partly-verified' },
        ),
      ],
    },
    { id: 'work', title: b('Working while studying', 'পড়ার সময় কাজ'), items: [workUgPg('work')] },
    { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [afterUgPg('after')] },
    ...commonTail(),
  ],
};

// ------------------------------------------------------------------ Master's

const MASTERS: DegreeGuide = {
  level: 'masters',
  card: b('Two SI scholarships for Bangladesh · apply by 15 Jan 2027', 'Bangladesh-এর জন্য দুটি SI scholarship · আবেদন ১৫ Jan 2027-এর মধ্যে'),
  intro: b(
    "For Bangladesh, a Swedish master's needs a 4-year bachelor's degree (or bachelor's + master's totalling 4 years), English 6 and any programme requirements. You apply on universityadmissions.se (up to four programmes; for autumn 2027 by 15 January 2027). Bangladeshi citizens can apply for two Swedish Institute scholarships: Global Professionals, and Pioneering Women in STEM for women. After graduating you can apply for up to one year to look for work.",
    "Bangladesh-এর জন্য Sweden-এর master's-এ লাগে ৪ বছরের bachelor's degree (বা bachelor's + master's মিলে মোট ৪ বছর), English 6 আর programme-এর শর্ত। universityadmissions.se-তে আবেদন (সর্বোচ্চ চারটি programme; autumn 2027-এর জন্য ১৫ January 2027-এর মধ্যে)। Bangladesh-এর নাগরিকরা Swedish Institute-এর দুটি scholarship-এর আবেদন করতে পারেন: Global Professionals, আর নারীদের জন্য Pioneering Women in STEM। পড়া শেষে কাজ খোঁজার জন্য সর্বোচ্চ এক বছরের আবেদন করা যায়।",
  ),
  costs: { official: [PERMIT_FEE, FUNDS, APP_FEE], estimates: [TUITION_UU, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'bachelor',
          b("What do you need for a Master's in Sweden?", "Sweden-এ Master's-এ কী লাগে?"),
          [b("For Bangladesh, University Admissions requires a 4-year bachelor's degree, or a bachelor's followed by a master's (4 years in total). A 3-year bachelor's with honours in certain social science or humanities majors may be considered; a 3-year bachelor's without honours does not meet the requirement. You also need English 6 and the programme's specific requirements, and you can apply for up to four programmes in one round. Transcripts and the diploma must be issued and attested (stamped and signed) by the university itself — college-issued mark sheets and MyGov e-apostilles are not accepted — and your university must send the transcript directly to University Admissions in a sealed envelope. What you do now: check your degree length first, then ask your university registrar about the sealed-envelope transcript; it is the slowest step.", "Bangladesh-এর জন্য University Admissions চায় ৪ বছরের bachelor's degree, অথবা bachelor's-এর পর master's (মোট ৪ বছর)। নির্দিষ্ট social science বা humanities বিষয়ে honours-সহ ৩ বছরের bachelor's বিবেচনা করা হতে পারে; honours ছাড়া ৩ বছরের bachelor's শর্ত পূরণ করে না। সঙ্গে English 6 আর programme-এর নির্দিষ্ট শর্ত লাগে, আর এক round-এ সর্বোচ্চ চারটি programme-এ আবেদন করা যায়। Transcript আর diploma university নিজে দেবে আর সত্যায়ন (সিল ও স্বাক্ষর) করবে — college-এর mark sheet আর MyGov-এর e-apostille গ্রহণযোগ্য নয় — আর আপনার university transcript সরাসরি sealed envelope-এ University Admissions-কে পাঠাবে। আপনি এখন কী করবেন: আগে নিজের degree-র মেয়াদ মিলিয়ে দেখুন, তারপর university registrar-এর কাছে sealed-envelope transcript-এর খোঁজ নিন; এটাই সবচেয়ে ধীর ধাপ।"), CHECK_UNI],
          [SE_UA_APPLY, SE_UA_BD_MA],
        ),
        qa(
          'deadline',
          b("When do you apply for a Master's?", "Master's-এ কখন আবেদন করতে হয়?"),
          [b('In the first admission round. For autumn 2027: apply 16 October 2026 – 15 January 2027 (last day to rank choices), pay the SEK 900 fee and submit documents by 1 February 2027, admissions announcement 1 April 2027. Non-EU/EEA students should not rely on the second round, because there is usually not enough time for the residence permit, and there are no scholarships for spring-start programmes. What you do now: if you want autumn 2027, submit and rank before 15 January 2027 — that date is close.', 'প্রথম admission round-এ। Autumn 2027-এর জন্য: আবেদন ১৬ October 2026 – ১৫ January 2027 (rank করার শেষ দিন), SEK 900 fee ও document জমা ১ February 2027-এর মধ্যে, ভর্তির ফল ১ April 2027। Non-EU/EEA student-দের দ্বিতীয় round-এর উপর ভরসা করা উচিত নয়, কারণ residence permit-এর জন্য সাধারণত সময় থাকে না, আর spring-এ শুরু হওয়া programme-এর জন্য scholarship নেই। আপনি এখন কী করবেন: autumn 2027 চাইলে ১৫ January 2027-এর আগেই আবেদন জমা দিয়ে rank করুন — তারিখটা কাছেই।')],
          [SE_UA_APPLY, SE_UA_DATES],
        ),
      ],
    },
    {
      id: 'language',
      title: b('English and IELTS', 'ইংরেজি আর IELTS'),
      items: [
        qa(
          'english',
          b("How much IELTS do you need for a Master's?", "Master's-এ IELTS কত লাগে?"),
          [b('Usually English 6: IELTS Academic 6.5 overall with no section below 5.5. Some programmes require English 7: IELTS 7.0 with no section below 6.0.', 'সাধারণত English 6: IELTS Academic overall 6.5, কোনো section 5.5-এর নিচে নয়। কিছু programme English 7 চায়: IELTS 7.0, কোনো section 6.0-এর নিচে নয়।'), CHECK_UNI],
          [SE_UA_ENGLISH],
        ),
      ],
    },
    {
      id: 'tuition',
      title: b('Tuition and scholarships', 'Tuition আর scholarship'),
      items: [
        qa(
          'tuition',
          b("How much is a Master's in Sweden?", "Sweden-এ Master's-এ খরচ কত?"),
          [b("Each university sets its fees per programme, so confirm yours the same way as for a bachelor's: the programme's entry on universityadmissions.se shows the first instalment and total tuition, the university's programme page cross-checks it, and the invoice after admission is final. Example: Uppsala University's master's fees page gives SEK 49,500–90,000 per semester depending on the programme (SEK 99,000–180,000 for a two-semester year) and says the exact fee is on each programme's page in its programme catalogue. Until you have that exact figure, budget with the upper end of the range, not the middle. The first instalment must be paid before the residence permit process starts.", "প্রতিটি university programme অনুযায়ী নিজের fee ঠিক করে, তাই নিজেরটা bachelor's-এর মতোই নিশ্চিত করুন: universityadmissions.se-তে programme-এর entry-তে প্রথম কিস্তি আর মোট tuition দেখায়, university-র programme page-এর সঙ্গে মিলিয়ে নিন, আর ভর্তির পর invoice-ই চূড়ান্ত। উদাহরণ: Uppsala University-র master's fee page programme অনুযায়ী প্রতি semester-এ SEK 49,500–90,000 দেখায় (দুই semester-এর বছরে SEK 99,000–180,000) এবং বলে সঠিক fee programme catalogue-এ প্রতিটি programme-এর page-এ আছে। সেই সঠিক অঙ্ক হাতে না পাওয়া পর্যন্ত range-এর উপরের দিক ধরে বাজেট করুন, মাঝামাঝি নয়। Residence permit প্রক্রিয়া শুরুর আগে প্রথম কিস্তি দিতে হয়।")],
          [SE_UU_FEES, SE_UU_FINANCING, SE_UA_FEES, SE_UA_TUITION],
          {
            kind: 'estimate',
            status: 'partly-verified',
            discrepancy: b("Uppsala University's own pages disagree: the fees page says SEK 49,500–90,000 per semester, while the financing page says SEK 50,000–72,500 (SEK 100,000–145,000 a year). The financing page also still claims students face no work-hour limit, which has not matched Migrationsverket's rules since 11 June 2026 — so treat its fee range as outdated and do not budget from it. Neither range is your fee: use the exact fee on your programme's catalogue page and, after admission, the university's invoice.", "Uppsala University-র নিজের page-গুলো মেলে না: fee page বলে প্রতি semester-এ SEK 49,500–90,000, আর financing page বলে SEK 50,000–72,500 (বছরে SEK 100,000–145,000)। Financing page-এ এখনো লেখা আছে student-দের কাজে কোনো ঘণ্টার সীমা নেই, যা ১১ June 2026 থেকে Migrationsverket-এর নিয়মের সঙ্গে মেলে না — তাই ওই page-এর fee range পুরনো ধরে নিন, ওটা দিয়ে বাজেট করবেন না। কোনো range-ই আপনার fee নয়: programme catalogue-এ আপনার programme page-এর সঠিক fee, আর ভর্তির পর university-র invoice-ই ধরুন।"),
          },
        ),
        qa(
          'sisgp',
          b('Is there a scholarship for Bangladeshi students?', 'Bangladesh-এর student-দের জন্য কোনো scholarship আছে?'),
          [b("Yes — two Swedish Institute scholarships include Bangladesh. (1) SI Scholarship for Global Professionals: citizens of 34 countries including Bangladesh, for full-time master's studies in Governance, Public Health, Entrepreneurship and Innovation or STEM, only in programmes on SI's eligible list. It covers full tuition, SEK 12,000 a month for living and a one-time travel grant of SEK 15,000 (insurance and the SEK 900 application fee are not included, and there is no extra grant for family). Bangladeshi applicants need at least 3,000 hours of work experience before February 2027 (from at most three employers) and leadership experience. The order matters: first apply to master's programmes on universityadmissions.se by 15 January 2027, then apply to SI in its portal 8–24 February 2027 (closes 14:59 CET on 24 February); results 22 April 2027, and you must be admitted to an eligible programme on 1 April 2027. (2) Pioneering Women in STEM: female citizens of 10 countries including Bangladesh, for eligible STEM master's programmes, same package (full tuition, SEK 12,000 a month, SEK 15,000 travel grant) and the same dates and 3,000-hour work requirement. What you do now: check SI's eligible programme list for 2027/2028 first, apply to those programmes by 15 January 2027, and prepare work/leadership proof on SI's templates for the February portal.", "হ্যাঁ — Swedish Institute-এর দুটি scholarship-এ Bangladesh আছে। (১) SI Scholarship for Global Professionals: Bangladesh-সহ ৩৪টি দেশের নাগরিকদের জন্য, Governance, Public Health, Entrepreneurship and Innovation বা STEM-এ full-time master's-এ, শুধু SI-র eligible তালিকার programme-এ। এটা পুরো tuition, থাকার জন্য মাসে SEK 12,000 আর এককালীন SEK 15,000 travel grant দেয় (insurance আর SEK 900 আবেদন fee এর মধ্যে নেই, পরিবারের জন্য বাড়তি grant-ও নেই)। Bangladeshi আবেদনকারীদের February 2027-এর আগে অন্তত ৩,০০০ ঘণ্টার কাজের অভিজ্ঞতা (সর্বোচ্চ তিনজন employer থেকে) আর নেতৃত্বের অভিজ্ঞতা লাগে। ক্রমটা জরুরি: আগে ১৫ January 2027-এর মধ্যে universityadmissions.se-তে master's programme-এ আবেদন, তারপর SI-র portal-এ ৮–২৪ February 2027 (২৪ February 14:59 CET-এ বন্ধ); ফল ২২ April 2027, আর ১ April 2027-এ eligible programme-এ ভর্তি (বা শর্তসাপেক্ষ ভর্তি) থাকতে হবে। (২) Pioneering Women in STEM: Bangladesh-সহ ১০টি দেশের নারী নাগরিকদের জন্য, eligible STEM master's programme-এ, একই package (পুরো tuition, মাসে SEK 12,000, SEK 15,000 travel grant) আর একই তারিখ ও ৩,০০০ ঘণ্টা কাজের শর্ত। আপনি এখন কী করবেন: আগে 2027/2028-এর SI eligible programme তালিকা দেখুন, ১৫ January 2027-এর মধ্যে সেই programme-গুলোতে আবেদন করুন, আর February-র portal-এর জন্য SI-র template-এ কাজ ও নেতৃত্বের প্রমাণ তৈরি রাখুন।")],
          [SE_SISGP, SE_SI_WOMEN],
        ),
        { embed: 'scholarships' as const },
      ],
    },
    { id: 'work', title: b('Working while studying', 'পড়ার সময় কাজ'), items: [workUgPg('work')] },
    { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [afterUgPg('after')] },
    ...commonTail(),
  ],
};

// ------------------------------------------------------------------ PhD

const PHD: DegreeGuide = {
  level: 'phd',
  card: b('No tuition · apply to the university directly', 'Tuition নেই · সরাসরি university-তে আবেদন'),
  intro: b(
    'Doctoral students in Sweden are exempt from tuition fees and from the University Admissions application fee. Doctoral positions are applied for at each university. After completing doctoral studies, you can apply for a residence permit to look for work for between one year and 18 months.',
    'Sweden-এ doctoral student-রা tuition fee আর University Admissions-এর আবেদন fee থেকে ছাড়প্রাপ্ত। Doctoral position-এ প্রতিটি university-তে আবেদন করতে হয়। Doctoral পড়া শেষে কাজ খোঁজার জন্য এক বছর থেকে ১৮ মাসের residence permit-এর আবেদন করা যায়।',
  ),
  costs: { official: [PERMIT_FEE, FUNDS], estimates: [TUITION_PHD, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'position',
          b('How do you get a PhD in Sweden?', 'Sweden-এ কীভাবে PhD পাওয়া যায়?'),
          [
            b('Doctoral students are exempt from tuition and application fees. Entry requirements, the application process, funding and whether the position is employment are set by each university and were not verified here as general rules — read the position advert.', 'Doctoral student-রা tuition আর আবেদন fee থেকে ছাড়প্রাপ্ত। ভর্তির শর্ত, আবেদনের প্রক্রিয়া, funding আর position চাকরি কিনা — প্রতিটি university ঠিক করে, সাধারণ নিয়ম হিসেবে এখানে যাচাই হয়নি — position-এর বিজ্ঞাপন পড়ুন।'),
            CHECK_UNI,
          ],
          [SE_UA_FEES],
          { status: 'partly-verified' },
        ),
      ],
    },
    {
      id: 'work',
      title: b('Working while studying', 'পড়ার সময় কাজ'),
      items: [
        qa(
          'work',
          b('Can doctoral students work alongside their studies?', 'Doctoral student-রা কি পড়ার পাশাপাশি কাজ করতে পারেন?'),
          [b("The 15-hour weekly limit from 11 June 2026 is for bachelor's and master's level, not doctoral studies. Migrationsverket's doctoral-studies page says you can work with teaching, research or administration alongside your education up to 20% of full time (industrial doctoral students may work more under certain conditions). Since 11 June 2026, doctoral students with a hosting agreement from an approved research principal can instead apply for a residence permit for research, with researchers' rights. This was read from Migrationsverket search-result text on 14 December 2026 (the pages themselves hit a rate limit), so confirm your exact permit type with Migrationsverket and your university. What you do now: ask the university in writing whether your position comes with a hosting agreement and which permit you should apply for.", "১১ June 2026-এর সপ্তাহে ১৫ ঘণ্টার সীমা bachelor's ও master's পর্যায়ের জন্য, doctoral পড়ার জন্য নয়। Migrationsverket-এর doctoral-studies page বলে পড়ার পাশাপাশি teaching, research বা administration-এ full time-এর ২০% পর্যন্ত কাজ করা যায় (industrial doctoral student-রা নির্দিষ্ট শর্তে আরও বেশি পারতে পারেন)। ১১ June 2026 থেকে অনুমোদিত research principal-এর hosting agreement থাকলে doctoral student-রা বদলে residence permit for research-এর আবেদন করতে পারেন, researcher-দের অধিকারসহ। এটা ১৪ December 2026-এ Migrationsverket-এর search-result পাঠ থেকে পড়া (page সরাসরি খুলতে rate limit এসেছিল), তাই আপনার সঠিক permit ধরন Migrationsverket ও university-র কাছে নিশ্চিত করুন। আপনি এখন কী করবেন: university-কে লিখিতভাবে জিজ্ঞেস করুন আপনার position-এ hosting agreement আছে কিনা আর কোন permit-এর আবেদন করবেন।")],
          [SE_DOCTORAL, SE_NEW_RULES],
          { status: 'partly-verified' },
        ),
      ],
    },
    {
      id: 'after',
      title: b('After your studies', 'পড়া শেষে'),
      items: [
        qa(
          'after',
          b('Can you stay in Sweden after a PhD?', 'PhD-র পরে Sweden-এ থাকা যায়?'),
          [b('After completing doctoral studies you can apply, before your permit expires, for a residence permit to look for work or start a business for between one year and 18 months. You must be able to support yourself (the amount for the year you apply — SEK 10,656 a month in 2026, calculated SEK 10,728 in 2027); the fee is SEK 1,500. It does not promise permanent residence.', 'Doctoral পড়া শেষে permit শেষ হওয়ার আগে কাজ খোঁজা বা ব্যবসা শুরুর জন্য এক বছর থেকে ১৮ মাসের residence permit-এর আবেদন করা যায়। নিজের খরচ চালানোর সামর্থ্য লাগে (যে বছর আবেদন সে বছরের অঙ্ক — 2026-এ মাসে SEK 10,656, 2027-এ হিসাব অনুযায়ী SEK 10,728); fee SEK 1,500। এটা স্থায়ী বসবাসের নিশ্চয়তা দেয় না।')],
          [SE_AFTER],
        ),
      ],
    },
    ...commonTail(),
  ],
};

// ------------------------------------------------------------------ the country

export const SE_GUIDE: CountryGuide = {
  code: 'SE',
  checkedAt: SE_READ,
  sourcesPerSection: true,
  intro: b(
    "Sweden offers bachelor's and master's programmes in English through one central application site, universityadmissions.se (fee SEK 900; for autumn 2027 apply by 15 January 2027). Bangladeshi students pay tuition — about SEK 80,000–320,000 a year (doctoral students pay none) — must show maintenance for the permit period (calculated as SEK 10,728 a month for 2027 applications), and under new rules from 11 June 2026 may work at most 15 hours a week during semesters at bachelor's or master's level. Master's applicants from Bangladesh can apply for two Swedish Institute scholarships. This guide is built from Migrationsverket, University Admissions in Sweden, Study in Sweden, the Swedish Institute and university pages, re-checked 14 December 2026.",
    "Sweden-এ ইংরেজিতে bachelor's আর master's programme একটি কেন্দ্রীয় আবেদন site-এ, universityadmissions.se-তে (fee SEK 900; autumn 2027-এর জন্য আবেদন ১৫ January 2027-এর মধ্যে)। Bangladesh-এর student-রা tuition দেন — বছরে প্রায় SEK 80,000–320,000 (doctoral student-রা দেন না) — permit-এর সময় জুড়ে maintenance দেখাতে হয় (2027-এর আবেদনে হিসাব অনুযায়ী মাসে SEK 10,728), আর ১১ June 2026-এর নতুন নিয়মে bachelor's বা master's পর্যায়ে semester-এ সপ্তাহে সর্বোচ্চ ১৫ ঘণ্টা কাজ করা যায়। Bangladesh-এর master's আবেদনকারীরা Swedish Institute-এর দুটি scholarship-এর আবেদন করতে পারেন। এই guide Migrationsverket, University Admissions in Sweden, Study in Sweden, Swedish Institute আর university-র page থেকে তৈরি, পুনঃযাচাই ১৪ December 2026।",
  ),
  overview: [
    qa(
      'mistakes',
      b('Which mistakes should you avoid?', 'কোন ভুলগুলো এড়াবেন?'),
      [b('Points from the official sources:', 'Official source থেকে:')],
      [SE_NEW_RULES, SE_UA_BD_BA, SE_UA_BD_MA, SE_UA_APPLY, SE_PERMIT],
      {
        kind: 'guidance',
        list: [
          b('Believing old advice that students can work unlimited hours — from 11 June 2026 it is 15 hours a week during semesters.', 'পুরোনো পরামর্শ বিশ্বাস করা যে student-রা সীমা ছাড়া কাজ করতে পারেন — ১১ June 2026 থেকে semester-এ সপ্তাহে ১৫ ঘণ্টা।'),
          b('Using school English instead of an English test — Bangladeshi upper secondary English does not count.', 'English test-এর বদলে স্কুলের ইংরেজি ব্যবহার — Bangladesh-এর উচ্চমাধ্যমিকের ইংরেজি গণ্য হয় না।'),
          b("Submitting college-issued mark sheets or a MyGov e-apostille for a master's application — they are not accepted.", "Master's আবেদনে college-এর mark sheet বা MyGov-এর e-apostille দেওয়া — গ্রহণযোগ্য নয়।"),
          b('Applying in the second admission round when you need a residence permit.', 'Residence permit লাগলেও দ্বিতীয় admission round-এ আবেদন করা।'),
          b('Falling behind in credits — from 11 June 2026 you need 37.5 credits in the first year and 45 a year after that.', 'Credit-এ পিছিয়ে পড়া — ১১ June 2026 থেকে প্রথম বছরে ৩৭.৫ আর পরে প্রতি বছরে ৪৫ credit লাগে।'),
          b('Sending your master\'s transcript yourself — your university must send it directly in a sealed envelope.', 'Master\'s transcript নিজে পাঠানো — আপনার university সরাসরি sealed envelope-এ পাঠাবে।'),
          b('Applying for the SI scholarship before applying to programmes — programmes first (by 15 January 2027), SI portal second (8–24 February 2027).', 'Programme-এ আবেদনের আগেই SI scholarship-এ আবেদন করা — আগে programme (১৫ January 2027-এর মধ্যে), তারপর SI portal (৮–২৪ February 2027)।'),
          b('Keeping maintenance money in a relative\'s account — it must be in your own name.', 'Maintenance-এর টাকা আত্মীয়ের account-এ রাখা — নিজের নামে থাকতে হবে।'),
          b('Budgeting a 2027 application with the 2026 maintenance figure (SEK 10,656) — calculated 2027 figure is SEK 10,728 a month, and the printed figure must be re-checked when you apply.', '2027-এর আবেদনের বাজেট 2026-এর maintenance অঙ্ক (SEK 10,656) দিয়ে করা — 2027-এর হিসাব করা অঙ্ক মাসে SEK 10,728, আর আবেদনের সময় ছাপা অঙ্ক মিলিয়ে নিতে হবে।'),
          b('Ordering your programme choices by the SEK 80,000–320,000 tuition range or the SEK 160,000 average — check each programme\'s exact first instalment and total on universityadmissions.se first.', 'SEK 80,000–320,000 tuition range বা SEK 160,000 গড় দিয়ে programme-এর পছন্দক্রম সাজানো — আগে universityadmissions.se-তে প্রতিটি programme-এর সঠিক প্রথম কিস্তি ও মোট দেখুন।'),
          b('Going to VFS or the Embassy for the study permit before Migrationsverket instructs you — VFS Dhaka handles Schengen short-stay visas, and only Migrationsverket decides passport checks and interviews.', 'Migrationsverket নির্দেশ দেওয়ার আগেই study permit-এর জন্য VFS বা দূতাবাসে যাওয়া — Dhaka-তে VFS Schengen স্বল্পমেয়াদি visa-র জন্য, আর passport check ও interview-র সিদ্ধান্ত একমাত্র Migrationsverket-এর।'),
          b('Treating \'75% decided within 3 months\' as a promise — the other 25% have no official maximum, so keep travel and housing refundable.', '\'৭৫% সিদ্ধান্ত ৩ মাসে\'-কে নিশ্চয়তা ধরা — বাকি ২৫%-এর কোনো অফিসিয়াল সর্বোচ্চ সময় নেই, তাই ticket ও বাসা ফেরতযোগ্য রাখুন।'),
        ],
      },
    ),
  ],
  faqs: [
    qa('requirements', b("What do you need to study a Bachelor's in Sweden from Bangladesh?", "Bangladesh থেকে Sweden-এ Bachelor's পড়তে কী কী লাগে?"), [b('The HSC from the Education Board (with a Mathematics pass if you graduated after 2009), an English test (IELTS 6.5, no section below 5.5), an application on universityadmissions.se, tuition paid, maintenance (calculated SEK 10,728 a month for a 2027 application) and a study permit.', 'শিক্ষা বোর্ডের HSC (2009-এর পরে পাশ করলে Mathematics-এ পাশসহ), English test (IELTS 6.5, কোনো section 5.5-এর নিচে নয়), universityadmissions.se-তে আবেদন, tuition দেওয়া, maintenance (2027-এর আবেদনে হিসাব অনুযায়ী মাসে SEK 10,728) আর study permit।')], [SE_UA_BD_BA, SE_UA_ENGLISH, SE_PERMIT]),
    qa('hsc', b("Can you go straight into a Bachelor's after HSC?", "HSC শেষ করে কি সরাসরি Bachelor's-এ যাওয়া যায়?"), [b('Yes for general eligibility: University Admissions accepts the Bangladesh HSC (also the Alim and Vocational HSC), issued by the Education Board. Programmes can add specific requirements, and you still need an English test.', 'সাধারণ যোগ্যতার জন্য হ্যাঁ: University Admissions শিক্ষা বোর্ডের দেওয়া Bangladesh-এর HSC (Alim আর Vocational HSC-ও) গ্রহণ করে। Programme নির্দিষ্ট শর্ত যোগ করতে পারে, আর English test তবুও লাগে।')], [SE_UA_BD_BA]),
    qa('cost', b('How much does it cost to study in Sweden?', 'Sweden-এ পড়াশোনার খরচ কত?'), [b("Tuition about SEK 80,000–320,000 per academic year, average around SEK 160,000 (Study in Sweden; some subjects SEK 80,000–135,000, some SEK 140,000–185,000, architecture/design SEK 210,000–320,000; example: Uppsala University master's SEK 49,500–90,000 per semester); doctoral students pay none. Your exact fee is the first instalment and total shown for your programme on universityadmissions.se, confirmed by the university's invoice after admission — budget with that, not the range. Maintenance to show for a 2027 application is calculated at SEK 10,728 a month (SEK 128,736 for 12 months). Rough first year at average tuition: about SEK 288,736 before travel (estimate). Application fee SEK 900; permit fee SEK 1,500.", "Tuition শিক্ষাবর্ষে প্রায় SEK 80,000–320,000, গড় প্রায় SEK 160,000 (Study in Sweden; কিছু বিষয়ে SEK 80,000–135,000, কিছুতে SEK 140,000–185,000, architecture/design SEK 210,000–320,000; উদাহরণ: Uppsala University master's প্রতি semester-এ SEK 49,500–90,000); doctoral student-রা দেন না। আপনার সঠিক fee হলো universityadmissions.se-তে আপনার programme-এর জন্য দেখানো প্রথম কিস্তি ও মোট, যা ভর্তির পর university-র invoice দিয়ে নিশ্চিত হয় — range দিয়ে নয়, ওই অঙ্ক দিয়ে বাজেট করুন। 2027-এর আবেদনে দেখাতে হবে হিসাব অনুযায়ী মাসে SEK 10,728 (১২ মাসে SEK 128,736)। গড় tuition ধরে প্রথম বছর মোটামুটি SEK 288,736, বিমানভাড়া বাদে (estimate)। আবেদন fee SEK 900; permit fee SEK 1,500।")], [SE_UU_FEES, SE_COSTS, SE_UA_FEES, SE_UA_TUITION, SE_PERMIT, SE_MAINT_RULE, SE_PRISBASBELOPP], { status: 'partly-verified' }),
    qa('ielts', b('How much IELTS do you need for Sweden?', 'Sweden-এ IELTS কত লাগে?'), [b('English 6 (the usual requirement): IELTS Academic 6.5 with no section below 5.5. English 7: 7.0 with no section below 6.0.', 'English 6 (সাধারণ শর্ত): IELTS Academic 6.5, কোনো section 5.5-এর নিচে নয়। English 7: 7.0, কোনো section 6.0-এর নিচে নয়।')], [SE_UA_ENGLISH]),
    qa('visa', b('What do you need for the study permit?', 'Study permit-এর জন্য কী কী লাগে?'), [b('Admission to full-time studies, tuition paid before applying, maintenance for the whole permit period (calculated SEK 10,728 a month for 2027 applications; SEK 10,656 in 2026), and health insurance if studying under a year. Apply online; fee SEK 1,500. Most applicants present their passport by digital check in an app; an embassy visit happens only if Migrationsverket instructs it (in-person check, interview, or fingerprints/photo for the card) — from Bangladesh do not go to VFS for this, and do not contact the Dhaka Embassy before Migrationsverket tells you to. 75% of recent cases were decided within 3 months, with no official maximum for the rest. The permit must be issued before you travel.', 'Full-time পড়ায় ভর্তি, আবেদনের আগে tuition দেওয়া, permit-এর পুরো সময়ের maintenance (2027-এর আবেদনে হিসাব অনুযায়ী মাসে SEK 10,728; 2026-এ SEK 10,656), আর এক বছরের কম পড়লে health insurance। Online-এ আবেদন; fee SEK 1,500। বেশিরভাগ আবেদনকারী app-এ digital check-এ passport দেখান; দূতাবাসে যেতে হয় শুধু Migrationsverket নির্দেশ দিলে (সশরীরে check, interview, বা card-এর জন্য fingerprint/ছবি) — Bangladesh থেকে এজন্য VFS-এ যাবেন না, আর Migrationsverket না বললে Dhaka দূতাবাসেও যোগাযোগ করবেন না। সাম্প্রতিক মামলার ৭৫% সিদ্ধান্ত হয়েছে ৩ মাসে, বাকিদের কোনো অফিসিয়াল সর্বোচ্চ সময় নেই। যাওয়ার আগেই permit পেতে হবে।')], [SE_PERMIT, SE_MAINT_RULE, SE_PRISBASBELOPP, SE_DHAKA_EMBASSY, SE_DHAKA_FAQ]),
    qa('work', b('Can you work while studying in Sweden?', 'Sweden-এ পড়ার পাশাপাশি কাজ করা যায়?'), [b("At bachelor's or master's level, with a permit granted on or after 11 June 2026: at most 15 hours a week during semesters, unlimited in June, July and August.", "Bachelor's বা master's পর্যায়ে, ১১ June 2026 বা পরে permit পেলে: semester-এ সপ্তাহে সর্বোচ্চ ১৫ ঘণ্টা, June, July ও August-এ সীমা নেই।")], [SE_PERMIT, SE_NEW_RULES], { discrepancy: WORK_CHANGE }),
    qa('scholarships', b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'), [b("For master's studies: yes, two Swedish Institute scholarships include Bangladesh — Global Professionals (34 countries) and Pioneering Women in STEM (women, 10 countries). Both: full tuition, SEK 12,000 a month, SEK 15,000 travel grant, 3,000 hours of work experience; apply to programmes by 15 January 2027, then to SI 8–24 February 2027. For bachelor's: university scholarships only, very limited. Doctoral students pay no tuition.", "Master's-এর জন্য: হ্যাঁ, Swedish Institute-এর দুটি scholarship-এ Bangladesh আছে — Global Professionals (৩৪টি দেশ) আর Pioneering Women in STEM (নারী, ১০টি দেশ)। দুটোতেই: পুরো tuition, মাসে SEK 12,000, SEK 15,000 travel grant, ৩,০০০ ঘণ্টা কাজের অভিজ্ঞতা; programme-এ আবেদন ১৫ January 2027-এর মধ্যে, তারপর SI-তে ৮–২৪ February 2027। Bachelor's-এর জন্য: শুধু university-র scholarship, খুব সীমিত। Doctoral student-রা tuition দেন না।")], [SE_SISGP, SE_SI_WOMEN, SE_UA_FEES], { status: 'partly-verified' }),
    qa('after', b('Can you stay in Sweden after graduating?', 'পড়া শেষে Sweden-এ থাকা যায়?'), [b("Yes, you can apply before your study permit expires for a permit to look for work: up to one year after bachelor's or master's studies, and between one year and 18 months after doctoral studies. You must have completed a programme of at least two semesters. It does not promise permanent residence.", "হ্যাঁ, study permit শেষ হওয়ার আগে কাজ খোঁজার permit-এর আবেদন করা যায়: bachelor's বা master's-এর পরে সর্বোচ্চ এক বছর, doctoral-এর পরে এক বছর থেকে ১৮ মাস। অন্তত দুই semester-এর programme শেষ করতে হবে। এটা স্থায়ী বসবাসের নিশ্চয়তা দেয় না।")], [SE_AFTER]),
    qa('funds', b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'), [b('Calculated SEK 10,728 a month if you apply in 2027 (18% of the 2027 price base amount SEK 59,600; SEK 128,736 for 12 months), for the whole permit period, plus tuition paid before you apply. On 14 December 2026 the application page still printed only 2026 (SEK 10,656), so re-check the printed figure when you apply. Spouse +SEK 4,440 a month, each child +SEK 2,664 (current page). The money must be in your own account.', '2027-এ আবেদন করলে হিসাব অনুযায়ী মাসে SEK 10,728 (2027-এর prisbasbelopp SEK 59,600-এর ১৮%; ১২ মাসে SEK 128,736), permit-এর পুরো সময়ের জন্য, সঙ্গে আবেদনের আগে দেওয়া tuition। ১৪ December 2026-এ আবেদন page-এ তখনো শুধু 2026-এর অঙ্ক (SEK 10,656) ছাপা ছিল, তাই আবেদনের সময় ছাপা অঙ্ক মিলিয়ে নিন। Spouse-এর জন্য মাসে আরও SEK 4,440, প্রতিটি সন্তানের জন্য SEK 2,664 (বর্তমান page)। টাকা নিজের account-এ থাকতে হবে।')], [SE_PERMIT, SE_MAINT_RULE, SE_PRISBASBELOPP]),
    qa('documents', b('Which documents are needed?', 'কী কী documents লাগে?'), [b("Before admission (University Admissions): passport copy, English test, and the HSC with marks sheet (bachelor's) or university-attested transcripts and diploma (master's); for a PhD, the documents in the university's advert. After admission (permit): tuition payment, proof of funds, insurance if studying under a year, and a passport check or interview if asked.", "ভর্তির আগে (University Admissions): passport-এর কপি, English test, আর marks sheet-সহ HSC (bachelor's) বা university-সত্যায়িত transcript ও diploma (master's); PhD-তে university-র বিজ্ঞাপনের document। ভর্তির পরে (permit): tuition দেওয়া, টাকার প্রমাণ, এক বছরের কম পড়লে insurance, আর বলা হলে passport দেখানো বা interview।")], [SE_UA_BD_BA, SE_UA_BD_MA, SE_PERMIT]),
    qa('masters', b("What do you need for a Master's?", "Master's-এ কী লাগে?"), [b("For Bangladesh: a 4-year bachelor's (or bachelor's + master's totalling 4 years; 3-year honours in certain subjects may be considered), English 6 (IELTS 6.5, no section below 5.5), programme requirements, and university-attested documents with the transcript sent by your university in a sealed envelope. For autumn 2027 apply by 15 January 2027; up to four programmes.", "Bangladesh-এর জন্য: ৪ বছরের bachelor's (বা bachelor's + master's মিলে ৪ বছর; নির্দিষ্ট বিষয়ে ৩ বছরের honours বিবেচনা হতে পারে), English 6 (IELTS 6.5, কোনো section 5.5-এর নিচে নয়), programme-এর শর্ত, আর university-সত্যায়িত document, transcript university sealed envelope-এ পাঠাবে। Autumn 2027-এর জন্য আবেদন ১৫ January 2027-এর মধ্যে; সর্বোচ্চ চারটি programme।")], [SE_UA_APPLY, SE_UA_ENGLISH, SE_UA_BD_MA]),
    qa('phd', b('What do you need for a PhD?', 'PhD-তে কী লাগে?'), [b('Apply to the university for a doctoral position; doctoral students are exempt from tuition and the application fee. Entry rules and funding are set per position (not verified here as general rules).', 'Doctoral position-এর জন্য university-তে আবেদন; doctoral student-রা tuition আর আবেদন fee থেকে ছাড়প্রাপ্ত। ভর্তির নিয়ম আর funding প্রতিটি position-এ আলাদা (সাধারণ নিয়ম হিসেবে এখানে যাচাই হয়নি)।')], [SE_UA_FEES], { status: 'partly-verified' }),
    qa('universities', b('Which universities are there?', 'কোন কোন university আছে?'), [b('Examples on each degree page — Chalmers University of Technology, KTH Royal Institute of Technology, Lund University, Stockholm University and Uppsala University — are listed alphabetically, not ordered by quality.', 'প্রতিটি degree page-এ উদাহরণ — Chalmers University of Technology, KTH Royal Institute of Technology, Lund University, Stockholm University আর Uppsala University — বর্ণানুক্রমে, মান অনুযায়ী সাজানো নয়।')], [SE_UA_APPLY]),
    qa('bangladesh', b('What should a Bangladeshi student know?', 'Bangladesh-এর student-দের কী জানা দরকার?'), [
      b("Verified for Bangladesh: the HSC, Alim and Vocational HSC from the Education Board give general eligibility for bachelor's; school English does not count; master's needs a 4-year bachelor's (or 4 years in total) and documents issued and attested by the university, transcript sent by the university in a sealed envelope (no college mark sheets or MyGov e-apostilles); Bangladesh is eligible for both SI scholarships (Global Professionals and, for women, Pioneering Women in STEM). Migrationsverket says 75% of cases decided in the last 12 months were decided within 3 months, with no official maximum for the remaining 25%. Most applicants present their passport by digital check in an app; the Embassy of Sweden in Dhaka says only Migrationsverket decides whether passport verification or an interview is needed and not to contact the Embassy unless Migrationsverket instructs you — VFS Dhaka is for Schengen short-stay visas, not study permits. The exact interview venue for a Bangladeshi applicant, if one is required, was not stated on the official pages read; if instructed, confirm in writing with the Embassy\'s migration section (migration.dhaka@gov.se).", "Bangladesh-এর জন্য যাচাই করা: শিক্ষা বোর্ডের HSC, Alim আর Vocational HSC bachelor's-এর সাধারণ যোগ্যতা দেয়; স্কুলের ইংরেজি গণ্য হয় না; master's-এ ৪ বছরের bachelor's (বা মোট ৪ বছর) লাগে আর document university নিজে দেবে ও সত্যায়ন করবে, transcript university sealed envelope-এ পাঠাবে (college-এর mark sheet বা MyGov e-apostille নয়); Bangladesh দুটি SI scholarship-এরই যোগ্য (Global Professionals আর নারীদের জন্য Pioneering Women in STEM)। Migrationsverket বলে শেষ ১২ মাসে সিদ্ধান্ত হওয়া মামলার ৭৫% হয়েছে ৩ মাসের মধ্যে, বাকি ২৫%-এর কোনো অফিসিয়াল সর্বোচ্চ সময় নেই। বেশিরভাগ আবেদনকারী app-এ digital check-এ passport দেখান; Dhaka-র Swedish Embassy বলেছে passport যাচাই বা interview লাগবে কিনা একমাত্র Migrationsverket ঠিক করে এবং তারা নির্দেশ না দিলে দূতাবাসে যোগাযোগ না করতে — Dhaka-তে VFS Schengen স্বল্পমেয়াদি visa-র জন্য, study permit-এর জন্য নয়। Bangladeshi আবেদনকারীর interview লাগলে ঠিক কোথায় হবে, পড়া অফিসিয়াল page-গুলোতে বলা ছিল না; নির্দেশ এলে দূতাবাসের migration section-এর (migration.dhaka@gov.se) কাছে লিখিতভাবে নিশ্চিত করুন।"),
    ], [SE_UA_BD_BA, SE_UA_BD_MA, SE_SISGP, SE_SI_WOMEN, SE_PERMIT, SE_DHAKA_EMBASSY, SE_DHAKA_FAQ]),
    qa('family', b('Can your spouse and children come with you?', 'Spouse আর সন্তানরা কি আপনার সঙ্গে যেতে পারবেন?'), [b('Yes: spouse, registered or cohabiting partner and children under 18 can apply at the same time as you (or later with their own application). You must show extra maintenance: SEK 4,440 a month for a spouse/partner and SEK 2,664 a month for each child (current Migrationsverket page; re-check for the year you apply — your own amount is calculated at SEK 10,728 a month for 2027), for their whole planned time; permit fee SEK 1,500 per adult and SEK 750 per child under 18. Adult family members may work while their permit is valid. If your permit is revoked or the family tie ends, their permits can also be revoked. The SI scholarships give no extra grant for family. What you do now: add the family amounts to your maintenance calculation before deciding — for 12 months a spouse adds SEK 53,280 to what you must show.', 'হ্যাঁ: spouse, registered বা cohabiting partner আর ১৮ বছরের কম বয়সী সন্তানরা আপনার সঙ্গে একই সময়ে আবেদন করতে পারেন (বা পরে নিজেদের আবেদনে)। বাড়তি maintenance দেখাতে হবে: spouse/partner-এর জন্য মাসে SEK 4,440 আর প্রতিটি সন্তানের জন্য মাসে SEK 2,664 (বর্তমান Migrationsverket page; আবেদনের বছরের জন্য মিলিয়ে নিন — আপনার নিজের অঙ্ক 2027-এ হিসাব অনুযায়ী মাসে SEK 10,728), তাদের পুরো পরিকল্পিত সময়ের জন্য; permit fee প্রাপ্তবয়স্কপ্রতি SEK 1,500 আর ১৮ বছরের কম বয়সী সন্তানপ্রতি SEK 750। প্রাপ্তবয়স্ক পরিবারের সদস্যরা permit বৈধ থাকাকালে কাজ করতে পারেন। আপনার permit বাতিল হলে বা পারিবারিক সম্পর্ক শেষ হলে তাদের permit-ও বাতিল হতে পারে। SI scholarship-এ পরিবারের জন্য বাড়তি grant নেই। আপনি এখন কী করবেন: সিদ্ধান্তের আগে maintenance হিসেবে পরিবারের অঙ্ক যোগ করুন — ১২ মাসে spouse থাকলে দেখাতে হবে আরও SEK 53,280।')], [SE_PERMIT, SE_AFTER, SE_SISGP]),
  ],
  life: [
    qa('health-care', b('How does healthcare work?', 'চিকিৎসা ব্যবস্থা কেমন?'), [b('Not verified yet beyond the permit rule: comprehensive health insurance is required if your studies last less than one year. What applies for longer programmes was not verified here — check with the Migration Agency and your university.', 'Permit-এর নিয়মের বাইরে এখনো যাচাই হয়নি: পড়া এক বছরের কম হলে comprehensive health insurance লাগে। দীর্ঘ programme-এ কী প্রযোজ্য, এখানে যাচাই হয়নি — Migrationsverket আর আপনার university-র কাছে জেনে নিন।')], [SE_PERMIT], { status: 'not-verified' }),
  ],
  documents: SE_DOCUMENTS,
  degrees: { bachelors: BACHELORS, masters: MASTERS, phd: PHD },
  factors: [
    { id: 'public-tuition', kind: 'estimate', status: 'partly-verified', value: { min: 80000, max: 320000, unit: 'SEK/year', text: b("About SEK 80,000–320,000 per academic year, average around SEK 160,000 (Study in Sweden; some subjects 80,000–135,000, some 140,000–185,000, architecture/design 210,000–320,000); exact fee per programme on universityadmissions.se. Doctoral students pay none.", "শিক্ষাবর্ষে প্রায় SEK 80,000–320,000, গড় প্রায় SEK 160,000 (Study in Sweden; কিছু বিষয়ে 80,000–135,000, কিছুতে 140,000–185,000, architecture/design 210,000–320,000); programme অনুযায়ী সঠিক fee universityadmissions.se-তে। Doctoral student-রা দেন না।") }, source: SE_COSTS },
     { id: 'funds-to-show', kind: 'fact', status: 'partly-verified', value: { min: 10728, unit: 'SEK/month', text: b('Calculated SEK 10,728 a month for applications in 2027 (18% of the 2027 price base amount SEK 59,600) for the whole permit period; re-check the printed figure when applying.', '2027-এ আবেদনে হিসাব অনুযায়ী মাসে SEK 10,728 (2027-এর prisbasbelopp SEK 59,600-এর ১৮%), permit-এর পুরো সময়ের জন্য; আবেদনের সময় ছাপা অঙ্ক মিলিয়ে নিন।') }, source: SE_MAINT_RULE },
    { id: 'living-cost', kind: 'estimate', status: 'partly-verified', value: { min: 10656, unit: 'SEK/month', text: b('About SEK 10,656 a month (Study in Sweden).', 'মাসে প্রায় SEK 10,656 (Study in Sweden)।') }, source: SE_COSTS },
    { id: 'work-during-study', kind: 'fact', status: 'verified', value: { max: 15, unit: 'hours/week', text: b("Bachelor's/master's permits from 11 June 2026: at most 15 hours a week in semesters; unlimited June–August.", "১১ June 2026 থেকে bachelor's/master's permit: semester-এ সপ্তাহে সর্বোচ্চ ১৫ ঘণ্টা; June–August সীমা নেই।") }, source: SE_NEW_RULES },
    { id: 'post-study-stay', kind: 'fact', status: 'verified', value: { max: 12, unit: 'months', text: b("Up to one year to look for work after bachelor's/master's studies (one year to 18 months after doctoral studies).", "Bachelor's/master's-এর পরে কাজ খোঁজার জন্য সর্বোচ্চ এক বছর (doctoral-এর পরে এক বছর থেকে ১৮ মাস)।") }, source: SE_AFTER },
    { id: 'english-programs', kind: 'fact', status: 'verified', value: { unit: 'programs', text: b("Bachelor's and master's programmes taught in English, applied for on universityadmissions.se.", "ইংরেজি-মাধ্যম bachelor's আর master's programme, universityadmissions.se-তে আবেদন।") }, source: SE_UA_APPLY },
    { id: 'visa-fee', kind: 'fact', status: 'verified', value: { min: 1500, unit: 'SEK', text: b('Study permit fee SEK 1,500 (adults).', 'Study permit fee SEK 1,500 (প্রাপ্তবয়স্ক)।') }, source: SE_PERMIT },
  ],
};
