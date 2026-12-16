import type { Bilingual, SourceRef } from '@/lib/models';
import type { CountryGuide, DegreeGuide, GuideAnswer, GuideCost, GuideDocument, GuideKind, GuideStatus } from '@/lib/abroad/guides';
import {
  NZ_AUCKLAND_FEES,
  NZ_AUT_ENTRY,
  NZ_AUT_MANAAKI,
  NZ_BIOMETRICS,
  NZ_CHILD_STUDENT,
  NZ_CHILD_VISITOR,
  NZ_EVISA,
  NZ_CONDITIONS,
  NZ_COSTS,
  NZ_FAMILY,
  NZ_IVL,
  NZ_LINCOLN_ENTRY,
  NZ_MANAAKI,
  NZ_MASSEY_ENTRY,
  NZ_MASSEY_FEES,
  NZ_MASSEY_GRANT_PG,
  NZ_MASSEY_GRANT_UG,
  NZ_MASSEY_INSURANCE,
  NZ_MASSEY_NONTUITION,
  NZ_NZQF,
  NZ_ONLINE,
  NZ_PARTNER_GUIDE,
  NZ_PARTNER_VISITOR,
  NZ_PANEL,
  NZ_PHD,
  NZ_PSW,
  NZ_READ,
  NZ_TB,
  NZ_VISA,
  NZ_VUW_ENTRY,
  NZ_WAIT,
  NZ_WAIKATO_ENTRY,
  NZ_WAIKATO_FEES,
  NZ_WORK,
} from './nz-sources';

/**
 * New Zealand reading guide, researched on its own from New Zealand official
 * sources (Immigration New Zealand, Education New Zealand and university
 * pages). Nothing is taken from another country's guide. Amounts stay in New
 * Zealand dollars (NZD) and are never converted.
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
  'Requirements are not the same at every New Zealand university: each university and program sets its own. Always check the official page of the university you apply to.',
  'New Zealand-এর সব university-তে শর্ত এক নয়: প্রতিটি university আর program নিজের শর্ত ঠিক করে। যে university-তে আবেদন করবেন, তার official page অবশ্যই দেখে নিন।',
);

// ------------------------------------------------------------------ shared answers

const visa = (id: string) =>
  qa(
    id,
    b('What do you need for the New Zealand student visa?', 'New Zealand-এর student visa-র জন্য কী কী লাগে?'),
    [
      b(
        'The Fee Paying Student Visa needs an offer of place from an approved education provider, enough money for your tuition fees (or a scholarship) and your living expenses (or an acceptable sponsor), a way to leave New Zealand at the end (a ticket or money for one), good health, good character, a genuine reason to study, and full medical and travel insurance for your stay. Your provider must also declare that you have the English ability to pass the course.',
        'Fee Paying Student Visa-র জন্য লাগে: অনুমোদিত education provider-এর offer of place, tuition fee (বা scholarship) আর থাকার খরচের মতো টাকা (বা গ্রহণযোগ্য sponsor), শেষে New Zealand ছাড়ার ব্যবস্থা (টিকিট বা টিকিটের টাকা), ভালো স্বাস্থ্য, ভালো চরিত্র, পড়ার প্রকৃত কারণ, আর থাকার পুরো সময়ের medical ও travel insurance। Provider-কে ঘোষণাও দিতে হয় যে course পাশ করার মতো ইংরেজি আপনার আছে।',
      ),
      b(
        'The visa costs from NZD 850 (student visas also carry the NZD 100 International Visitor Levy, IVL, which is not refunded even if declined; confirm your exact total in Immigration New Zealand\'s fees tool before paying), lets you stay up to 4 years, and since 18 September 2025 the Fee Paying Student Visa must be applied for online — paper applications are no longer accepted. In the last 4 weeks reported on 14 December 2026, university student visas averaged 2 weeks and most (80%) were completed within 4.5 weeks, but Immigration New Zealand strongly advises applying at least 3 months before travel, especially from Bangladesh. All visas are issued as an eVisa — no sticker in your passport is needed for the visa to be valid, and the application asks for a scan of your passport and a photo. Immigration New Zealand collects biometric information (photograph and fingerprints), but whether a Bangladeshi applicant must attend anywhere in Dhaka to give fingerprints or hand in a passport was not verified on official pages, and unofficial sites disagree. Decision path: assume no Dhaka visit and no passport hand-in unless your own Immigration Online account instructs it; do not pay any agent or centre that your account has not named. If the account is unclear, ask Immigration New Zealand in writing: “As a Bangladeshi Fee Paying Student Visa applicant applying online from Bangladesh, must I attend a centre in Dhaka for biometrics or submit my physical passport? If yes, where and by when?” Keep the reply. Applying from outside New Zealand you can apply with a conditional offer: the visa can be approved in principle, but you need an unconditional offer and proof that your fees are paid before the visa is issued. If you apply from Bangladesh, only immediate family (partner, parents, siblings, grandparents, parents-in-law) can sponsor you or give a financial undertaking. What to do now: get the offer of place first, then start the online application 3 months ahead — do not wait for the unconditional offer to begin.',
        'Visa-র খরচ NZD 850 থেকে শুরু (student visa-তে NZD 100 International Visitor Levy, IVL-ও থাকে, আবেদন বাতিল হলেও তা ফেরত হয় না; টাকা দেওয়ার আগে Immigration New Zealand-এর fees tool-এ আপনার সঠিক মোট মিলিয়ে নিন), সর্বোচ্চ ৪ বছর থাকা যায়, আর ১৮ September 2025 থেকে Fee Paying Student Visa শুধু online-এ আবেদন করতে হয় — কাগজের আবেদন আর নেওয়া হয় না। ১৪ December 2026-এ জানানো শেষ ৪ সপ্তাহে university student visa-র গড় সময় ছিল ২ সপ্তাহ, বেশিরভাগ (৮০%) শেষ হয়েছে ৪.৫ সপ্তাহের মধ্যে, তবু Immigration New Zealand জোর দিয়ে বলে যাত্রার অন্তত ৩ মাস আগে আবেদন করতে, বিশেষ করে Bangladesh থেকে। সব visa eVisa হিসেবে দেওয়া হয় — visa বৈধ হতে passport-এ sticker লাগে না, আর আবেদনে passport-এর scan আর ছবি চাওয়া হয়। Immigration New Zealand biometric তথ্য (ছবি আর আঙুলের ছাপ) সংগ্রহ করে, তবে Bangladesh-এর আবেদনকারীকে Dhaka-তে কোথাও গিয়ে আঙুলের ছাপ দিতে বা passport জমা দিতে হয় কিনা অফিসিয়াল page-এ যাচাই হয়নি, আর অনানুষ্ঠানিক সাইটগুলো একমত নয়। সিদ্ধান্ত-পথ: নিজের Immigration Online account নির্দেশ না দিলে ধরে নিন Dhaka-তে কোথাও যেতে হবে না, passport-ও জমা দিতে হবে না; account-এ নাম না থাকা কোনো agent বা centre-কে টাকা দেবেন না। Account-এ স্পষ্ট না হলে Immigration New Zealand-কে লিখিতভাবে জিজ্ঞেস করুন: “Bangladesh থেকে online-এ আবেদন করা Bangladeshi Fee Paying Student Visa আবেদনকারী হিসেবে আমাকে কি Dhaka-তে কোনো centre-এ biometrics দিতে বা আসল passport জমা দিতে হবে? হলে কোথায়, কবে নাগাদ?” উত্তরটি রেখে দিন। New Zealand-এর বাইরে থেকে conditional offer নিয়েও আবেদন করা যায়: visa নীতিগতভাবে অনুমোদন হতে পারে, কিন্তু visa দেওয়ার আগে unconditional offer আর fee দেওয়ার প্রমাণ লাগবে। Bangladesh থেকে আবেদন করলে শুধু নিকট পরিবার (partner, বাবা-মা, ভাইবোন, দাদা-দাদি/নানা-নানি, শ্বশুর-শাশুড়ি) sponsor হতে বা আর্থিক অঙ্গীকার দিতে পারেন। আপনি এখন কী করবেন: আগে offer of place নিন, তারপর ৩ মাস হাতে রেখে online আবেদন শুরু করুন — unconditional offer-এর জন্য বসে থাকবেন না।',
      ),
    ],
    [NZ_VISA, NZ_IVL, NZ_ONLINE, NZ_WAIT, NZ_EVISA, NZ_BIOMETRICS],
    { allDegrees: true, status: 'partly-verified' },
  );

const funds = (id: string) =>
  qa(
    id,
    b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'),
    [
      b(
        'Living expenses of NZD 20,000 for each year of tertiary study (or NZD 1,667 a month if the study is shorter than a year), plus proof that you can pay tuition for one course or one year, whichever is shorter — usually a receipt from your provider — plus a ticket out of New Zealand or money to buy one (in addition to living money). A sponsor or guarantor can cover these; from Bangladesh only immediate family can. For study longer than a year you do not need later years\' money now, but a credible plan for paying it (for example family income) strengthens the application.',
        'Tertiary পড়াশোনার প্রতি বছরের জন্য থাকার খরচ NZD 20,000 (পড়া এক বছরের কম হলে মাসে NZD 1,667), সঙ্গে এক course বা এক বছরের (যেটা কম) tuition দেওয়ার প্রমাণ — সাধারণত provider-এর রসিদ — সঙ্গে New Zealand ছাড়ার টিকিট বা টিকিটের টাকা (থাকার টাকার বাইরে)। Sponsor বা guarantor এগুলো দিতে পারেন; Bangladesh থেকে শুধু নিকট পরিবার। এক বছরের বেশি পড়ায় পরের বছরগুলোর টাকা এখনই থাকতে হবে না, তবে তা দেওয়ার বিশ্বাসযোগ্য পরিকল্পনা (যেমন পরিবারের আয়) আবেদন শক্ত করে।',
      ),
      b(
        'First-year estimate with verified examples (an estimate, not a bill). Bachelor\'s example, Massey Bachelor of Arts 2027: tuition NZD 35,250 + student services fee NZD 1,236 (NZD 10.30 × 120 credits on campus) + Studentsafe insurance NZD 999 for one academic year + visa from NZD 850 + living money to show NZD 20,000 = NZD 58,335 to show or pay. Master\'s example, Massey Master of Arts low end: tuition NZD 40,010 + the same NZD 1,236 + NZD 999 + NZD 850 + NZD 20,000 = NZD 63,095. Still unknown and extra: chest X-ray and police certificate fees in Bangladesh, airfare and the return ticket or its money, and living above the NZD 20,000 minimum (universities estimate up to NZD 27,000 in Auckland/Wellington, i.e. up to NZD 7,000 more). Planning ceiling (estimate): hold about NZD 65,335 for the bachelor\'s example or NZD 70,095 for the master\'s example, plus the actual quoted prices for the X-ray, police certificate and airfare, before you decide — if your city\'s living cost is near the minimum, the extra NZD 7,000 stays as buffer. Budget the visa at NZD 850 and treat the Immigration New Zealand fees-tool total on the day you apply as final; any difference comes from the buffer. What to do now: put your own programme\'s tuition into this same sum before you accept an offer.',
        'প্রথম বছরের হিসাব, যাচাই করা উদাহরণসহ (আনুমানিক হিসাব, bill নয়)। Bachelor\'s উদাহরণ, Massey Bachelor of Arts 2027: tuition NZD 35,250 + student services fee NZD 1,236 (campus-এ NZD 10.30 × 120 credits) + এক শিক্ষাবছরের Studentsafe insurance NZD 999 + visa NZD 850 থেকে + দেখাতে হবে থাকার টাকা NZD 20,000 = NZD 58,335 দেখাতে বা দিতে হবে। Master\'s উদাহরণ, Massey Master of Arts-এর নিচের দিক: tuition NZD 40,010 + একই NZD 1,236 + NZD 999 + NZD 850 + NZD 20,000 = NZD 63,095। এখনো অজানা ও বাড়তি: Bangladesh-এ chest X-ray ও police certificate-এর fee, বিমানভাড়া আর ফেরার টিকিট বা তার টাকা, আর NZD 20,000 minimum-এর বেশি থাকার খরচ (Auckland/Wellington-এ university-র হিসাব NZD 27,000 পর্যন্ত, অর্থাৎ আরও NZD 7,000 পর্যন্ত)। পরিকল্পনার সর্বোচ্চ ধারণা (estimate): সিদ্ধান্তের আগে bachelor\'s উদাহরণে প্রায় NZD 65,335 বা master\'s উদাহরণে NZD 70,095 হাতে রাখুন, সঙ্গে X-ray, police certificate আর বিমানভাড়ার আসল দাম (quote নিয়ে); আপনার শহরে থাকার খরচ minimum-এর কাছাকাছি হলে বাড়তি NZD 7,000 buffer হিসেবে থাকবে। Visa-র জন্য NZD 850 ধরুন, আর আবেদনের দিন Immigration New Zealand-এর fees tool-এর মোটই চূড়ান্ত ধরুন; পার্থক্য হলে buffer থেকে যাবে। আপনি এখন কী করবেন: offer গ্রহণের আগে নিজের programme-এর tuition এই একই হিসাবে বসান।',
      ),
    ],
    [NZ_VISA, NZ_MASSEY_FEES, NZ_MASSEY_NONTUITION, NZ_MASSEY_INSURANCE],
    { allDegrees: true, status: 'partly-verified' },
  );

const work = (id: string) =>
  qa(
    id,
    b('Can you work while studying in New Zealand?', 'New Zealand-এ পড়ার পাশাপাশি কাজ করা যায়?'),
    [
      b(
        'Yes, if your visa conditions allow it: part-time up to 25 hours a week while studying, and full-time during scheduled holidays and the Christmas and New Year break. On 3 November 2025 the limit rose from 20 to 25 hours; a visa granted before that date with 20 hours stays at 20 unless you apply for a variation of conditions. Tertiary students qualify if studying full-time for at least 2 academic years, or for a New Zealand qualification at level 4 or higher, or on an approved exchange/Study Abroad semester; full-time holiday work needs a course of at least 1 academic year, 120 credits and 2 semesters over at least 8 months. You cannot be self-employed — you must work for an employer with an employment agreement. Immigration New Zealand says PhD students have no limit on hours, but must keep studying full-time.',
        'হ্যাঁ, আপনার visa-র শর্ত অনুমতি দিলে: পড়ার সময় সপ্তাহে সর্বোচ্চ ২৫ ঘণ্টা part-time, আর নির্ধারিত ছুটি আর Christmas-New Year-এর ছুটিতে full-time। ৩ November 2025-এ সীমা ২০ থেকে বেড়ে ২৫ ঘণ্টা হয়েছে; ওই তারিখের আগে ২০ ঘণ্টা নিয়ে পাওয়া visa ২০-তেই থাকবে, যদি না শর্ত বদলের (variation of conditions) আবেদন করেন। Tertiary student-রা যোগ্য হন যদি full-time অন্তত ২ শিক্ষাবছর পড়েন, বা level 4 বা তার বেশি New Zealand qualification-এ পড়েন, বা অনুমোদিত exchange/Study Abroad semester-এ থাকেন; ছুটিতে full-time কাজের জন্য course অন্তত ১ শিক্ষাবছর, 120 credits আর অন্তত ৮ মাসে ২ semester হতে হবে। নিজের ব্যবসা (self-employment) করা যাবে না — নিয়োগকর্তার অধীনে employment agreement নিয়ে কাজ করতে হবে। Immigration New Zealand বলে PhD student-দের ঘণ্টার সীমা নেই, তবে full-time পড়া চালিয়ে যেতে হবে।',
      ),
      b('The exact rights are printed on your visa — check them before you start work.', 'সঠিক অধিকার আপনার visa-তে লেখা থাকে — কাজ শুরুর আগে দেখে নিন।'),
    ],
    [NZ_WORK, NZ_CONDITIONS, NZ_VISA],
    { allDegrees: true },
  );

const after = (id: string) =>
  qa(
    id,
    b('What are the options to stay and work in New Zealand after your studies?', 'পড়া শেষে New Zealand-এ থাকা বা কাজ করার সুযোগ কী?'),
    [
      b(
        'The Post-Study Work Visa: from NZD 1,670, available once, and you must show at least NZD 5,000. Length depends on the qualification (all with full-time study in New Zealand): master\'s or doctorate with at least 30 weeks — up to 3 years; bachelor\'s or level 8 postgraduate diploma/certificate with at least 30 weeks — the same length as your study, up to 3 years (so a 1-year postgraduate diploma gives about 1 year, a 3-year bachelor\'s about 3); level 7 graduate diploma plus a bachelor\'s (from New Zealand or overseas) — study length up to 1 year; listed level 4–7 non-degree qualifications — study length up to 2 years. With a bachelor\'s degree or level 8–10 qualification you can work for any employer in any legal job (sole trader allowed, but you cannot employ others); with a non-degree level 7 or lower qualification the job must relate to your studies.',
        'Post-Study Work Visa: NZD 1,670 থেকে, শুধু একবার পাওয়া যায়, আর অন্তত NZD 5,000 দেখাতে হয়। মেয়াদ qualification অনুযায়ী (সবই New Zealand-এ full-time পড়া): master\'s বা doctorate, অন্তত ৩০ সপ্তাহ — সর্বোচ্চ ৩ বছর; bachelor\'s বা level 8 postgraduate diploma/certificate, অন্তত ৩০ সপ্তাহ — পড়ার সময়ের সমান, সর্বোচ্চ ৩ বছর (অর্থাৎ ১ বছরের postgraduate diploma-তে প্রায় ১ বছর, ৩ বছরের bachelor\'s-এ প্রায় ৩ বছর); level 7 graduate diploma সঙ্গে bachelor\'s (New Zealand বা বিদেশের) — পড়ার সময়ের সমান, সর্বোচ্চ ১ বছর; তালিকাভুক্ত level 4–7 non-degree qualification — পড়ার সময়ের সমান, সর্বোচ্চ ২ বছর। Bachelor\'s degree বা level 8–10 qualification থাকলে যেকোনো নিয়োগকর্তার যেকোনো বৈধ চাকরি করা যায় (একক ব্যবসা যায়, তবে অন্যকে চাকরি দেওয়া যাবে না); non-degree level 7 বা নিচে হলে চাকরি পড়ার বিষয়ের সঙ্গে সম্পর্কিত হতে হবে।',
      ),
      b(
        'Apply no later than 3 months after your student visa expires (6 months after a doctoral degree; doctoral students can apply once the thesis is submitted). It is temporary and does not promise permanent residence. Family while studying: a bachelor\'s degree is NZQF level 7, so a bachelor\'s student can support a Partner of a Student Work Visa only if that exact qualification is specified on the Green List or the Post-Study Work Visa qualifications list — otherwise the partner can only apply for a Partner of a Student Visitor Visa (normally the same duration as the student visa, no work allowed, at least NZD 1,000 a month to show, or NZD 400 if accommodation is already paid). A master\'s (level 9) or PhD (level 10) student can support a Partner of a Student Work Visa for the same period as the student visa, with open work conditions. Dependent children\'s student visas are only for PhD, government exchange and MFAT scholarship students; a master\'s or bachelor\'s student\'s child instead applies for a Child of a Student Visitor Visa (at least NZD 1,000 per child per month, or NZD 400 if accommodation is paid) — domestic school status is not verified for that route, so ask the school and Immigration New Zealand in writing about enrolment and fees before planning on it. What to do now: before choosing a programme, check its level and study length against this table — a short course can mean a short post-study visa.',
        'Student visa শেষ হওয়ার ৩ মাসের মধ্যে আবেদন করুন (doctoral degree-র পরে ৬ মাস; doctoral student thesis জমা দিলেই আবেদন করতে পারেন)। এটা অস্থায়ী, স্থায়ী বসবাসের নিশ্চয়তা দেয় না। পড়ার সময় পরিবার: bachelor\'s degree NZQF level 7, তাই bachelor\'s student partner-এর Partner of a Student Work Visa-তে সমর্থন দিতে পারেন শুধু তখনই, যদি ঠিক সেই qualification Green List বা Post-Study Work Visa qualification তালিকায় নির্দিষ্ট থাকে — নইলে partner শুধু Partner of a Student Visitor Visa-র আবেদন করতে পারেন (সাধারণত student visa-র সমান মেয়াদ, কাজ করা যাবে না, মাসে অন্তত NZD 1,000 দেখাতে হবে, বাসা আগেই দেওয়া থাকলে NZD 400)। Master\'s (level 9) বা PhD (level 10) student partner-এর Partner of a Student Work Visa-তে সমর্থন দিতে পারেন student visa-র সমান মেয়াদের জন্য, open work শর্তে। সন্তানদের student visa শুধু PhD, সরকারি exchange আর MFAT scholarship student-দের জন্য; master\'s বা bachelor\'s student-এর সন্তান বরং Child of a Student Visitor Visa-র আবেদন করে (প্রতি সন্তানের জন্য মাসে অন্তত NZD 1,000, বাসা দেওয়া থাকলে NZD 400) — এই পথে দেশীয় student হিসেবে school-এ ভর্তি যাচাই হয়নি, তাই পরিকল্পনার আগে school আর Immigration New Zealand-কে ভর্তি ও fee নিয়ে লিখিতভাবে জিজ্ঞেস করুন। আপনি এখন কী করবেন: programme বাছার আগে তার level আর পড়ার মেয়াদ এই হিসাবের সঙ্গে মেলান — ছোট course মানে ছোট post-study visa হতে পারে।',
      ),
    ],
    [NZ_PSW, NZ_FAMILY, NZ_NZQF, NZ_PARTNER_GUIDE, NZ_PARTNER_VISITOR, NZ_CHILD_VISITOR, NZ_CHILD_STUDENT],
    { allDegrees: true, status: 'partly-verified' },
  );

const health = (id: string) =>
  qa(
    id,
    b('What health checks and insurance do you need?', 'কী স্বাস্থ্য পরীক্ষা আর insurance লাগে?'),
    [
      b(
        'Bangladesh is not on Immigration New Zealand\'s list of countries with a low incidence of tuberculosis, so if you are coming for 6 months or longer you need a chest X-ray, done by an approved panel physician if there is one in your country, and the evidence must be less than 3 months old when received, so do not book it too early. The specific Dhaka clinic and its fee were not verified here — the approved list on Immigration New Zealand\'s panel-physician page is filtered by country and could not be read in full. Decision path: filter that list by Bangladesh, then ask the clinic in writing before booking: (1) Are you currently an Immigration New Zealand panel physician for chest X-rays? (2) Will you submit electronically (eMedical) and give me the reference number? (3) What is the total fee? Book only on a written yes to (1) and (2). A full medical certificate is not usually needed for fee-paying students, but you must be in good health.',
        'Immigration New Zealand-এর যক্ষ্মা (TB)-কম দেশের তালিকায় Bangladesh নেই, তাই ৬ মাস বা তার বেশি সময়ের জন্য গেলে chest X-ray লাগবে — দেশে অনুমোদিত panel physician থাকলে তাঁর কাছ থেকে, আর প্রমাণ পৌঁছানোর সময় ৩ মাসের কম পুরোনো হতে হবে, তাই খুব আগেভাগে appointment নেবেন না। নির্দিষ্ট Dhaka clinic আর তার fee এখানে যাচাই হয়নি — Immigration New Zealand-এর panel-physician page-এর অনুমোদিত তালিকা দেশ দিয়ে filter করতে হয়, পুরোটা পড়া যায়নি। সিদ্ধান্ত-পথ: ওই তালিকায় Bangladesh filter করুন, তারপর appointment-এর আগে clinic-কে লিখিতভাবে জিজ্ঞেস করুন: (১) আপনারা কি বর্তমানে chest X-ray-এর জন্য Immigration New Zealand-এর panel physician? (২) Electronic-ভাবে (eMedical) পাঠিয়ে reference number দেবেন কি? (৩) মোট fee কত? (১) ও (২)-তে লিখিত হ্যাঁ পেলেই appointment নিন। Fee-paying student-দের সাধারণত পূর্ণ medical certificate লাগে না, তবে ভালো স্বাস্থ্য থাকতে হবে।',
      ),
      b(
        'Travel and health insurance from the start of your course until your visa expires is a visa condition; your provider tells you what it must cover (it must meet the Education Code of Practice and be acceptable to the provider) or may arrange it. Verified example: Massey charges NZD 999 for one academic year of Studentsafe insurance in 2027 (Waikato publishes the same NZD 999 annual rate). Immigration New Zealand says PhD students do not need to have insurance. A police certificate may be needed if you are 17 or older and will be in New Zealand for 24 months or longer. What to do now: ask your university in writing which insurance policy it accepts and the price for your course length, before you pay anyone.',
        'Course শুরু থেকে visa শেষ হওয়া পর্যন্ত travel আর health insurance visa-র শর্ত; কী কভার করতে হবে provider জানায় (Education Code of Practice মানতে হবে আর provider-এর কাছে গ্রহণযোগ্য হতে হবে), বা ব্যবস্থা করে দিতে পারে। যাচাই করা উদাহরণ: Massey 2027-এ এক শিক্ষাবছরের Studentsafe insurance-এর জন্য NZD 999 নেয় (Waikato-ও একই NZD 999 বার্ষিক দাম প্রকাশ করে)। Immigration New Zealand বলে PhD student-দের insurance লাগে না। ১৭ বা তার বেশি বয়স হলে আর New Zealand-এ ২৪ মাস বা বেশি থাকলে police certificate লাগতে পারে। আপনি এখন কী করবেন: কাউকে টাকা দেওয়ার আগে university-কে লিখিতভাবে জিজ্ঞেস করুন কোন insurance policy তারা মানে আর আপনার course-এর মেয়াদে দাম কত।',
      ),
    ],
    [NZ_TB, NZ_VISA, NZ_PANEL, NZ_MASSEY_INSURANCE],
    { allDegrees: true, status: 'partly-verified' },
  );

const tuition = (id: string, level: 'bachelors' | 'masters') =>
  qa(
    id,
    b('How much is tuition in New Zealand?', 'New Zealand-এ tuition কত?'),
    [
      level === 'bachelors'
        ? b('Official 2027 examples (full-time year, estimates): Waikato Bachelor of Arts NZD 34,020–44,342; Massey Bachelor of Arts or Science NZD 35,250–43,570; Auckland Bachelor of Arts NZD 42,236 and Bachelor of Science NZD 49,582–60,910. Medicine, veterinary science and aviation cost far more. The exact fee depends on the university, subject and papers, and rises most years — use your programme\'s current fee page, not an old range. What to do now: shortlist by the programme fee table, then check the same programme at a second university.', 'অফিসিয়াল 2027 উদাহরণ (full-time বছর, আনুমানিক): Waikato Bachelor of Arts NZD 34,020–44,342; Massey Bachelor of Arts বা Science NZD 35,250–43,570; Auckland Bachelor of Arts NZD 42,236 আর Bachelor of Science NZD 49,582–60,910। Medicine, veterinary science আর aviation-এর খরচ অনেক বেশি। সঠিক fee university, বিষয় আর paper অনুযায়ী, আর প্রায় প্রতি বছর বাড়ে — পুরনো সীমা নয়, নিজের programme-এর বর্তমান fee page ব্যবহার করুন। আপনি এখন কী করবেন: programme-এর fee table দিয়ে shortlist করুন, তারপর একই programme দ্বিতীয় university-তে মেলান।')
        : b('Official 2027 examples (full-time year of 120 credits, estimates): Massey Master of Arts NZD 40,010–47,990 and Master of Science NZD 47,990–52,720; a 180-credit master\'s costs more in total. An older general range of NZD 20,000–45,000 for postgraduate study no longer matches these university tables, so do not budget from it. The exact fee depends on the university, subject and credits. What to do now: check whether your master\'s is 120 or 180 credits — that alone changes the total.', 'অফিসিয়াল 2027 উদাহরণ (120 credits-এর full-time বছর, আনুমানিক): Massey Master of Arts NZD 40,010–47,990 আর Master of Science NZD 47,990–52,720; 180-credit master\'s-এর মোট খরচ বেশি। Postgraduate-এর পুরনো সাধারণ সীমা NZD 20,000–45,000 এখন এই university table-গুলোর সঙ্গে মেলে না, তাই তা দিয়ে বাজেট করবেন না। সঠিক fee university, বিষয় আর credit অনুযায়ী। আপনি এখন কী করবেন: আপনার master\'s 120 না 180 credits দেখুন — শুধু এতেই মোট বদলে যায়।'),
    ],
    [NZ_MASSEY_FEES, NZ_AUCKLAND_FEES, NZ_WAIKATO_FEES],
    { kind: 'estimate', status: 'partly-verified' },
  );

const living = (id: string) =>
  qa(
    id,
    b('How much are living costs?', 'থাকা-খাওয়ার খরচ কত?'),
    [
      b(
        'The visa minimum is NZD 20,000 a year. Study with New Zealand gives universities\' own estimates: NZD 20,000–27,000 a year at Victoria University of Wellington and the University of Auckland, and NZD 18,000–21,000 at the University of Otago. Costs depend on the city and your lifestyle.',
        'Visa-র minimum বছরে NZD 20,000। Study with New Zealand university-গুলোর নিজের হিসাব দেয়: Victoria University of Wellington আর University of Auckland-এ বছরে NZD 20,000–27,000, University of Otago-তে NZD 18,000–21,000। খরচ শহর আর জীবনযাপনের উপর নির্ভর করে।',
      ),
    ],
    [NZ_COSTS, NZ_VISA],
    {
      kind: 'estimate',
      status: 'partly-verified',
      allDegrees: true,
      discrepancy: b(
        'The visa minimum (NZD 20,000) is at the low end of the universities\' own estimates (up to NZD 27,000 in Wellington and Auckland) — budget for the university\'s figure, not only the visa minimum.',
        'Visa-র minimum (NZD 20,000) university-গুলোর নিজের হিসাবের নিচের দিকে (Wellington আর Auckland-এ NZD 27,000 পর্যন্ত) — শুধু visa-র minimum নয়, university-র অঙ্ক ধরে বাজেট করুন।',
      ),
    },
  );

const scholarships = (id: string) =>
  qa(
    id,
    b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'),
    [
      b(
        'The New Zealand Government\'s Manaaki New Zealand Scholarships (funded by MFAT) are not open to Bangladesh: Bangladesh is not on the eligible-country list (the eligible Asian countries are Cambodia, Indonesia, Lao PDR, Malaysia, Nepal, the Philippines, Thailand, Timor-Leste and Viet Nam; the official eligible-countries page read on 14 December 2026 lists Pacific countries, and AUT\'s official FAQ lists the Asian countries — neither includes Bangladesh). For eligible scholars it covers full tuition, a living allowance, establishment and reintegration allowances, medical and travel insurance and return travel. The 2026 round opened 1 March 2026 and closed 10 April 2026 for study beginning in 2027; the next round\'s dates were not confirmed on the official pages read. Posts online that say Bangladesh can apply are wrong.',
        'New Zealand সরকারের Manaaki New Zealand Scholarship (MFAT-এর অর্থায়নে) Bangladesh-এর জন্য খোলা নয়: যোগ্য দেশের তালিকায় Bangladesh নেই (যোগ্য এশীয় দেশ: Cambodia, Indonesia, Lao PDR, Malaysia, Nepal, Philippines, Thailand, Timor-Leste আর Viet Nam; ১৪ December 2026-এ পড়া অফিসিয়াল eligible-countries page-এ Pacific দেশগুলো আছে, আর AUT-এর অফিসিয়াল FAQ-তে এশীয় দেশগুলো — কোনোটিতেই Bangladesh নেই)। যোগ্য scholar-দের জন্য এতে থাকে পুরো tuition, থাকার ভাতা, establishment ও reintegration ভাতা, medical ও travel insurance আর ফেরার যাতায়াত। 2026 round খুলেছিল ১ March 2026, বন্ধ হয়েছে ১০ April 2026, 2027-এ পড়া শুরুর জন্য; পরের round-এর তারিখ পড়া অফিসিয়াল page-গুলোতে নিশ্চিত ছিল না। Bangladesh আবেদন করতে পারে বলে অনলাইনের পোস্ট ভুল।',
      ),
      b('One verified university example: Massey University\'s 2027 International Study Grants — NZD 15,000 towards tuition for new full-time undergraduate students (the Bachelor of Arts is on the eligible list) and NZD 10,000 for new full-time postgraduate students, one year only, selected programmes, international students from any region, assessed at admission with no separate application and shown on the offer of place if successful; students whose entire study is already covered by a government scholarship are not eligible. \'Any region\' is Massey\'s wording — before relying on it, email InternationalRecruitment@massey.ac.nz and ask in writing whether a Bangladeshi citizen entering your exact programme in 2027 is eligible and whether the grant will show on the offer. Other universities\' scholarships are not verified here. What to do now: on each shortlisted university\'s scholarship page, check in writing whether Bangladeshi citizens are eligible, the amount, and whether it renews — do not count it in your budget until you hold a written offer.', 'একটি যাচাই করা university উদাহরণ: Massey University-র 2027 International Study Grants — নতুন full-time undergraduate student-দের tuition-এর জন্য NZD 15,000 (Bachelor of Arts যোগ্য তালিকায় আছে) আর নতুন full-time postgraduate student-দের NZD 10,000, শুধু এক বছর, নির্দিষ্ট programme-এ, যেকোনো অঞ্চলের international student-দের জন্য, আলাদা আবেদন ছাড়াই ভর্তির সময় মূল্যায়ন হয় আর সফল হলে offer of place-এ দেখা যায়; পুরো অর্থায়নের সরকারি scholarship পাওয়া student-রা যোগ্য নন। \'যেকোনো অঞ্চল\' Massey-র নিজের ভাষা — এর উপর ভরসা করার আগে InternationalRecruitment@massey.ac.nz-এ লিখিতভাবে জিজ্ঞেস করুন 2027-এ আপনার ঠিক programme-এ ভর্তি হওয়া বাংলাদেশি নাগরিক যোগ্য কিনা আর grant offer-এ দেখা যাবে কিনা। অন্য university-র scholarship এখানে যাচাই হয়নি। আপনি এখন কী করবেন: shortlist করা প্রতিটি university-র scholarship page-এ লিখিতভাবে দেখুন Bangladesh-এর নাগরিক যোগ্য কিনা, অঙ্ক কত, আর নবায়ন হয় কিনা — লিখিত offer হাতে না থাকলে বাজেটে ধরবেন না।'),
    ],
    [NZ_MANAAKI, NZ_AUT_MANAAKI, NZ_MASSEY_GRANT_UG, NZ_MASSEY_GRANT_PG],
    { status: 'partly-verified', allDegrees: true },
  );

// ------------------------------------------------------------------ documents

const INZ = b('Immigration New Zealand.', 'New Zealand-এর অভিবাসন দপ্তর Immigration New Zealand।');

export const NZ_DOCUMENTS: GuideDocument[] = [
  {
    id: 'passport',
    name: b('Passport', 'Passport (পাসপোর্ট)'),
    why: b('Needed for the university application and the visa.', 'University-র আবেদন আর visa — দুটোতেই লাগে।'),
    who: INZ,
    when: b('From the application to arrival.', 'আবেদন থেকে পৌঁছানো পর্যন্ত।'),
    where: b('A scan in the university and online visa applications; visas are eVisas, so no sticker or passport hand-in unless your Immigration Online account instructs it.', 'University আর online visa আবেদনে scan; visa eVisa, তাই Immigration Online account নির্দেশ না দিলে sticker বা passport জমা লাগে না।'),
    prepare: b('Check that it is valid for your whole stay.', 'পুরো থাকার সময় বৈধ কিনা দেখে নিন।'),
    groups: ['general', 'visa'],
    sources: [NZ_VISA],
  },
  {
    id: 'academic',
    name: b('Certificates and transcripts', 'সনদ আর transcript'),
    why: b('University documents (before admission): show you meet the academic entry requirement of your program.', 'University-র document (ভর্তির আগে): দেখায় যে আপনার program-এর academic শর্ত পূরণ করছেন।'),
    who: b('The university.', 'যে university-তে আবেদন করছেন।'),
    when: b('With the application.', 'আবেদনের সময়।'),
    where: b('The university\'s international application.', 'University-র international আবেদনে।'),
    prepare: b('SSC/HSC or degree certificates and full transcripts; each university lists what it needs.', 'SSC/HSC বা degree-র সনদ আর পূর্ণ transcript; কী লাগবে প্রতিটি university জানায়।'),
    groups: ['general', 'program'],
    sources: [NZ_WAIKATO_ENTRY, NZ_MASSEY_ENTRY],
  },
  {
    id: 'english',
    name: b('English test result', 'ইংরেজি test-এর ফল'),
    why: b('University document: the visa itself has no set score — your provider declares your English is enough to pass.', 'University-র document: visa-র নিজের কোনো নির্দিষ্ট score নেই — provider ঘোষণা দেয় যে আপনার ইংরেজি পাশ করার মতো।'),
    who: b('The university.', 'যে university-তে আবেদন করছেন।'),
    when: b('Before or with the application.', 'আবেদনের আগে বা সঙ্গে।'),
    where: b('Sent to the university.', 'University-তে পাঠাতে হয়।'),
    prepare: b('Example (Waikato): IELTS Academic 6.0 with no band below 5.5 for undergraduate, 6.5 with no band below 6.0 for postgraduate.', 'উদাহরণ (Waikato): undergraduate-এ IELTS Academic 6.0, কোনো band 5.5-এর নিচে নয়; postgraduate-এ 6.5, কোনো band 6.0-এর নিচে নয়।'),
    groups: ['program'],
    sources: [NZ_WAIKATO_ENTRY, NZ_VISA],
  },
  {
    id: 'research',
    name: b('Research experience and supervisor support (PhD)', 'গবেষণার অভিজ্ঞতা আর supervisor-এর সমর্থন (PhD)'),
    why: b('University requirement: you need experience in independent research and may need a supervisor\'s support before applying.', 'University-র শর্ত: স্বাধীন গবেষণার অভিজ্ঞতা লাগে, আর আবেদনের আগে supervisor-এর সমর্থন লাগতে পারে।'),
    who: b('The university.', 'যে university-তে আবেদন করছেন।'),
    when: b('Before applying.', 'আবেদনের আগে।'),
    where: b('Contact your preferred university directly.', 'পছন্দের university-র সঙ্গে সরাসরি যোগাযোগ করুন।'),
    prepare: b('Research proposal format: not verified here — check the university.', 'Research proposal-এর ধরন: এখানে যাচাই হয়নি — university দেখুন।'),
    groups: ['program'],
    degrees: ['phd'],
    status: 'partly-verified',
    sources: [NZ_PHD],
  },
  {
    id: 'offer',
    name: b('Offer of place (with the provider\'s declaration)', 'Offer of place (provider-এর ঘোষণাসহ)'),
    why: b('Visa document (after admission): from an approved provider; it includes a signed declaration that the course suits you and your English is adequate.', 'Visa-র document (ভর্তির পরে): অনুমোদিত provider-এর; এতে স্বাক্ষরিত ঘোষণা থাকে যে course আপনার জন্য উপযুক্ত আর আপনার ইংরেজি যথেষ্ট।'),
    who: b('Your education provider.', 'আপনার education provider।'),
    when: b('Before the visa is issued (a conditional offer is enough to apply from outside New Zealand).', 'Visa দেওয়ার আগে (বাইরে থেকে আবেদনের জন্য conditional offer-ই যথেষ্ট)।'),
    where: b('Uploaded with the visa application.', 'Visa আবেদনের সঙ্গে upload।'),
    prepare: b('An unconditional offer is needed before final approval.', 'চূড়ান্ত অনুমোদনের আগে unconditional offer লাগবে।'),
    groups: ['visa'],
    sources: [NZ_VISA],
  },
  {
    id: 'fees-paid',
    name: b('Tuition fee receipt', 'Tuition fee-র রসিদ'),
    why: b('Visa document: proof you paid fees for one course or one year, whichever is shorter.', 'Visa-র document: এক course বা এক বছরের (যেটা কম) fee দেওয়ার প্রমাণ।'),
    who: INZ,
    when: b('Before the visa is issued — from outside NZ you may pay after approval in principle.', 'Visa দেওয়ার আগে — বাইরে থেকে নীতিগত অনুমোদনের পরে দেওয়া যায়।'),
    where: b('A letter or receipt from your provider.', 'Provider-এর চিঠি বা রসিদ।'),
    prepare: b('Keep the receipt showing the course value.', 'Course-এর মূল্য লেখা রসিদ রেখে দিন।'),
    groups: ['visa'],
    sources: [NZ_VISA],
  },
  {
    id: 'finance',
    name: b('Proof of living funds and onward travel', 'থাকার খরচ আর ফেরার যাতায়াতের প্রমাণ'),
    why: b('Visa document: NZD 20,000 a year of study, and a ticket out or money for one.', 'Visa-র document: পড়ার প্রতি বছরে NZD 20,000, আর ফেরার টিকিট বা তার টাকা।'),
    who: INZ,
    when: b('With the visa application.', 'Visa আবেদনের সঙ্গে।'),
    where: b('Uploaded with the application.', 'আবেদনের সঙ্গে upload।'),
    prepare: b('Your own funds, or a sponsor\'s bank statements or guarantee.', 'নিজের টাকা, বা sponsor-এর bank statement বা guarantee।'),
    groups: ['visa'],
    sources: [NZ_VISA],
  },
  {
    id: 'xray',
    name: b('Chest X-ray', 'Chest X-ray (বুকের এক্স-রে)'),
    why: b('Visa health requirement: Bangladesh is not a low-TB-incidence country, so stays over 6 months need a chest X-ray.', 'Visa-র স্বাস্থ্য শর্ত: Bangladesh TB-কম দেশ নয়, তাই ৬ মাসের বেশি থাকলে chest X-ray লাগে।'),
    who: INZ,
    when: b('Before the visa application.', 'Visa আবেদনের আগে।'),
    where: b('An approved panel physician from Immigration New Zealand\'s list (filter by Bangladesh; the specific Dhaka clinic and fee were not verified here).', 'Immigration New Zealand-এর তালিকার অনুমোদিত panel physician (Bangladesh দিয়ে filter করুন; নির্দিষ্ট Dhaka clinic আর fee এখানে যাচাই হয়নি)।'),
    prepare: b('Before booking, get written confirmation that the clinic is currently an INZ panel physician, submits electronically (eMedical) with a reference number, and its total fee. Evidence must be under 3 months old when received.', 'Appointment-এর আগে লিখিত নিশ্চিতকরণ নিন যে clinic বর্তমানে INZ panel physician, electronic-ভাবে (eMedical) reference numberসহ পাঠায়, আর মোট fee কত। প্রমাণ পৌঁছানোর সময় ৩ মাসের কম পুরোনো হতে হবে।'),
    groups: ['visa', 'bangladesh'],
    status: 'partly-verified',
    sources: [NZ_TB, NZ_VISA, NZ_PANEL],
  },
  {
    id: 'police',
    name: b('Police certificate (if needed)', 'Police certificate (লাগলে)'),
    why: b('Visa character requirement: may be needed if you are 17+ and will be in New Zealand 24 months or longer.', 'Visa-র চরিত্রের শর্ত: ১৭+ বয়স আর New Zealand-এ ২৪ মাস বা বেশি থাকলে লাগতে পারে।'),
    who: INZ,
    when: b('Less than 6 months old when you apply.', 'আবেদনের সময় ৬ মাসের কম পুরোনো।'),
    where: b('Issued in each country you have lived in.', 'যে দেশে থেকেছেন, সেখান থেকে।'),
    prepare: b('Apply early — it can take time.', 'আগেভাগে আবেদন করুন — সময় লাগতে পারে।'),
    groups: ['visa'],
    sources: [NZ_VISA],
  },
  {
    id: 'insurance',
    name: b('Medical and travel insurance', 'Medical আর travel insurance'),
    why: b('Visa condition from the start of the course until the visa expires (not needed for PhD students).', 'Course শুরু থেকে visa শেষ পর্যন্ত visa-র শর্ত (PhD student-দের লাগে না)।'),
    who: b('Immigration New Zealand; your provider says what it must cover.', 'Immigration New Zealand; কী কভার করতে হবে provider জানায়।'),
    when: b('Before your course starts.', 'Course শুরুর আগে।'),
    where: b('Often arranged through the university.', 'প্রায়ই university-র মাধ্যমে।'),
    prepare: b('Check it is acceptable to your provider.', 'Provider-এর কাছে গ্রহণযোগ্য কিনা দেখে নিন।'),
    groups: ['visa', 'arrival'],
    sources: [NZ_VISA],
  },
];

// ------------------------------------------------------------------ costs (NZD, never converted)

const VISA_FEE: GuideCost = { id: 'visa-fee', label: b('Fee Paying Student Visa', 'Fee Paying Student Visa'), value: b('From NZD 850', 'NZD 850 থেকে'), status: 'partly-verified', amount: { value: 850, currency: 'NZD', period: 'one-time' }, note: b('Student visas also carry the NZD 100 IVL (non-refundable); confirm the exact total in the INZ fees tool. Online application only since 18 September 2025.', 'Student visa-তে NZD 100 IVL-ও থাকে (ফেরত হয় না); INZ fees tool-এ সঠিক মোট মিলিয়ে নিন। ১৮ September 2025 থেকে শুধু online আবেদন।'), source: NZ_IVL };
const LIVING: GuideCost = { id: 'funds-living', label: b('Living costs to show (visa minimum)', 'দেখাতে হবে থাকার খরচ (visa-র minimum)'), value: b('NZD 20,000 per year of study', 'পড়ার প্রতি বছরে NZD 20,000'), amount: { value: 20000, currency: 'NZD', period: 'year' }, source: NZ_VISA };
const PSW_FEE: GuideCost = { id: 'psw-fee', label: b('Post-Study Work Visa (later)', 'Post-Study Work Visa (পরে)'), value: b('From NZD 1,670, plus NZD 5,000 funds to show', 'NZD 1,670 থেকে, সঙ্গে NZD 5,000 দেখাতে হবে'), status: 'partly-verified', amount: { value: 1670, currency: 'NZD', period: 'one-time' }, source: NZ_PSW };
const TUITION_UG: GuideCost = { id: 'tuition', label: b('Tuition — bachelor\'s (2027 university examples)', 'Tuition — bachelor\'s (2027 university উদাহরণ)'), value: b('About NZD 34,020–60,910 a year in the examples (Waikato/Massey/Auckland Arts–Science; medicine/vet/aviation far more)', 'উদাহরণে বছরে প্রায় NZD 34,020–60,910 (Waikato/Massey/Auckland Arts–Science; medicine/vet/aviation অনেক বেশি)'), status: 'partly-verified', amount: { value: 34020, max: 60910, currency: 'NZD', period: 'year' }, source: NZ_MASSEY_FEES };
const TUITION_PG: GuideCost = { id: 'tuition', label: b('Tuition — master\'s (2027 Massey examples, 120 credits)', 'Tuition — master\'s (2027 Massey উদাহরণ, 120 credits)'), value: b('About NZD 40,010–52,720 a year in the examples', 'উদাহরণে বছরে প্রায় NZD 40,010–52,720'), status: 'partly-verified', amount: { value: 40010, max: 52720, currency: 'NZD', period: 'year' }, source: NZ_MASSEY_FEES };
const TUITION_PHD: GuideCost = { id: 'tuition', label: b('Tuition — PhD (same as domestic students)', 'Tuition — PhD (দেশীয় student-দের সমান)'), value: b('About NZD 6,500–9,000 a year for most subjects', 'বেশিরভাগ বিষয়ে বছরে প্রায় NZD 6,500–9,000'), status: 'partly-verified', amount: { value: 6500, max: 9000, currency: 'NZD', period: 'year' }, source: NZ_COSTS };
const UNVERIFIED: GuideCost[] = [
  { id: 'application-fee', label: b('University application fee', 'University-র আবেদন fee'), value: b('Not verified — set by each university', 'যাচাই হয়নি — প্রতিটি university ঠিক করে'), status: 'not-verified', source: NZ_COSTS },
  { id: 'insurance', label: b('Medical and travel insurance (2027 example)', 'Medical আর travel insurance (2027 উদাহরণ)'), value: b('NZD 999 for one academic year (Massey Studentsafe; Waikato publishes the same annual rate)', 'এক শিক্ষাবছরে NZD 999 (Massey Studentsafe; Waikato-ও একই বার্ষিক দাম প্রকাশ করে)'), status: 'partly-verified', amount: { value: 999, currency: 'NZD', period: 'year' }, source: NZ_MASSEY_INSURANCE },
  { id: 'rent', label: b('Accommodation', 'বাসাভাড়া'), value: b('Not verified — varies by city', 'যাচাই হয়নি — শহর অনুযায়ী আলাদা'), status: 'not-verified', source: NZ_COSTS },
  { id: 'health-checks', label: b('Chest X-ray and police certificate', 'Chest X-ray আর police certificate'), value: b('Not verified — get the clinic fee in writing before booking; keep it in your buffer with airfare', 'যাচাই হয়নি — appointment-এর আগে clinic-এর fee লিখিতভাবে নিন; বিমানভাড়াসহ buffer-এ রাখুন'), status: 'not-verified', source: NZ_TB },
];

// ------------------------------------------------------------------ common sections

const commonTail = () => [
  { id: 'costs', title: b('Costs', 'খরচ'), items: [living('living'), { embed: 'costs' as const }, funds('funds')] },
  { id: 'documents', title: b('Documents', 'Documents'), items: [{ embed: 'documents' as const }] },
  {
    id: 'universities',
    title: b('Universities', 'University'),
    items: [
      qa('types', b('Which universities are there?', 'কোন কোন university আছে?'), [b('The examples below are New Zealand universities, listed alphabetically, not ordered by quality. Entry rules, fees and scholarships differ at each, so check the official page.', 'নিচের উদাহরণগুলো New Zealand-এর university, বর্ণানুক্রমে, মান অনুযায়ী নয়। ভর্তির নিয়ম, fee আর scholarship প্রতিটিতে আলাদা, তাই official page দেখুন।')], [NZ_COSTS]),
      { embed: 'universities' as const },
    ],
  },
  { id: 'work', title: b('Working while studying', 'পড়ার সময় কাজ'), items: [work('work')] },
  { id: 'visa', title: b('Student visa', 'Student visa'), items: [visa('visa'), health('health')] },
  { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [after('after')] },
];

// ------------------------------------------------------------------ Bachelor's

const BACHELORS: DegreeGuide = {
  level: 'bachelors',
  card: b('After HSC with a GPA of 4.0/5.0 at many universities', 'অনেক university-তে HSC-তে GPA 4.0/5.0-এর পরে'),
  intro: b(
    "Several New Zealand universities accept the Bangladesh HSC directly for a bachelor's degree, usually with a GPA of 4.0 out of 5.0. You apply to the university, receive an offer of place, and apply for the Fee Paying Student Visa. Graduates with a degree can apply for a Post-Study Work Visa of up to 3 years.",
    "New Zealand-এর কয়েকটি university bachelor's-এ সরাসরি Bangladesh-এর HSC গ্রহণ করে, সাধারণত ৫-এর মধ্যে GPA 4.0 থাকলে। University-তে আবেদন করে offer of place নিয়ে Fee Paying Student Visa-র আবেদন। Degree শেষে সর্বোচ্চ ৩ বছরের Post-Study Work Visa-র আবেদন করা যায়।",
  ),
  costs: { official: [VISA_FEE, LIVING, PSW_FEE], estimates: [TUITION_UG, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Most asked: requirements and HSC', 'সবচেয়ে বেশি জিজ্ঞাসা: শর্ত আর HSC'),
      items: [
        qa(
          'requirements',
          b("What do you need to study a Bachelor's in New Zealand from Bangladesh?", "Bangladesh থেকে New Zealand-এ Bachelor's পড়তে কী কী লাগে?"),
          [b('Your HSC (or Alim, if the university accepts it) with the required GPA, an English test score, and the university\'s application. Then an offer of place, tuition payment, living funds, a chest X-ray and the student visa.', 'প্রয়োজনীয় GPA-সহ আপনার HSC (বা university মানলে Alim), English test score আর university-র আবেদন। তারপর offer of place, tuition দেওয়া, থাকার খরচের টাকা, chest X-ray আর student visa।'), CHECK_UNI],
          [NZ_WAIKATO_ENTRY, NZ_VISA, NZ_TB],
        ),
        qa(
          'hsc',
          b("Can you go straight into a Bachelor's after HSC?", "HSC শেষ করে কি সরাসরি Bachelor's-এ যাওয়া যায়?"),
          [
            b(
              'Yes at many universities: the University of Waikato, AUT and Lincoln University publish acceptance of the Bangladesh HSC with a GPA of 4.0 out of 5.0 (Lincoln also specifies the subject groups). Waikato and AUT note that each university decides whether it accepts the Alim as equivalent.',
              'অনেক university-তে হ্যাঁ: University of Waikato, AUT আর Lincoln University ৫-এর মধ্যে GPA 4.0-সহ Bangladesh-এর HSC গ্রহণ করে (Lincoln বিষয়ের গ্রুপও ঠিক করে দেয়)। Waikato আর AUT জানায়, Alim-কে সমমান ধরবে কিনা প্রতিটি university নিজে ঠিক করে।',
            ),
            CHECK_UNI,
          ],
          [NZ_WAIKATO_ENTRY, NZ_MASSEY_ENTRY, NZ_AUT_ENTRY, NZ_LINCOLN_ENTRY],
        ),
      ],
    },
    {
      id: 'apply',
      title: b('Applying', 'আবেদন'),
      items: [
        qa(
          'process',
          b('What is the full process, step by step?', 'পুরো প্রক্রিয়া ধাপে ধাপে কেমন?'),
          [b('1) Check the university\'s Bangladesh entry requirement. 2) Take an English test. 3) Apply to the university and get an offer of place. 4) Pay the first year\'s tuition (from outside New Zealand you may wait until the visa is approved in principle). 5) Get a chest X-ray and prepare proof of NZD 20,000 a year and a return ticket or funds. 6) Apply for the Fee Paying Student Visa. Intake dates and application deadlines are set by each university and are not verified here. The visa application is online only (since 18 September 2025); all visas are eVisas (no passport sticker needed) and the application uses a passport scan and photo; whether Bangladeshi applicants must attend anywhere in Dhaka for biometrics or hand in a passport was not verified on official pages and unofficial sites disagree — assume no visit and no hand-in unless your Immigration Online account instructs it, do not pay any centre your account has not named, and if unclear ask Immigration New Zealand in writing whether Dhaka biometrics or passport submission is required, where and by when. Apply at least 3 months before travel.', '১) University-র Bangladesh-এর ভর্তির শর্ত দেখুন। ২) English test দিন। ৩) University-তে আবেদন করে offer of place নিন। ৪) প্রথম বছরের tuition দিন (বাইরে থেকে visa নীতিগতভাবে অনুমোদন পর্যন্ত অপেক্ষা করা যায়)। ৫) Chest X-ray করান আর বছরে NZD 20,000 ও ফেরার টিকিট বা টাকার প্রমাণ তৈরি করুন। ৬) Fee Paying Student Visa-র আবেদন করুন। ভর্তির সময় আর শেষ তারিখ প্রতিটি university ঠিক করে, এখানে যাচাই হয়নি। Visa আবেদন শুধু online (১৮ September 2025 থেকে); সব visa eVisa (passport-এ sticker লাগে না) আর আবেদনে passport-এর scan ও ছবি লাগে; Bangladesh-এর আবেদনকারীকে Dhaka-তে কোথাও biometrics দিতে বা passport জমা দিতে হয় কিনা অফিসিয়াল page-এ যাচাই হয়নি আর অনানুষ্ঠানিক সাইট একমত নয় — Immigration Online account নির্দেশ না দিলে ধরে নিন যেতে বা জমা দিতে হবে না, account-এ নাম না থাকা centre-কে টাকা দেবেন না, আর স্পষ্ট না হলে Immigration New Zealand-কে লিখিতভাবে জিজ্ঞেস করুন Dhaka-তে biometrics বা passport জমা লাগবে কিনা, লাগলে কোথায় ও কবে নাগাদ। যাত্রার অন্তত ৩ মাস আগে আবেদন করুন।')],
          [NZ_WAIKATO_ENTRY, NZ_VISA, NZ_TB, NZ_ONLINE, NZ_WAIT],
          { kind: 'guidance', status: 'partly-verified' },
        ),
      ],
    },
    {
      id: 'language',
      title: b('English and IELTS', 'ইংরেজি আর IELTS'),
      items: [
        qa(
          'english',
          b('How much IELTS do you need for New Zealand?', 'New Zealand-এ IELTS কত লাগে?'),
          [b("For a bachelor's, examples: the University of Waikato asks for IELTS Academic 6.0 with no band below 5.5 (or TOEFL iBT 80 with writing 21, or PTE Academic 50 with no score below 42); Victoria University of Wellington also asks for IELTS 6.0 with no band below 5.5 (some programs, such as midwifery, need 7.0). The visa itself sets no score.", "Bachelor's-এর উদাহরণ: University of Waikato চায় IELTS Academic 6.0, কোনো band 5.5-এর নিচে নয় (বা TOEFL iBT 80, writing 21; বা PTE Academic 50, কোনো score 42-এর নিচে নয়); Victoria University of Wellington-ও IELTS 6.0, কোনো band 5.5-এর নিচে নয় চায় (midwifery-র মতো কিছু program-এ 7.0)। Visa-র নিজের কোনো score নেই।"), CHECK_UNI],
          [NZ_WAIKATO_ENTRY, NZ_VUW_ENTRY, NZ_VISA],
        ),
      ],
    },
    { id: 'scholarships', title: b('Scholarships', 'Scholarship'), items: [scholarships('scholarships')] },
    { id: 'tuition', title: b('Tuition', 'Tuition'), items: [tuition('tuition', 'bachelors')] },
    ...commonTail(),
  ],
};

// ------------------------------------------------------------------ Master's

const MASTERS: DegreeGuide = {
  level: 'masters',
  card: b("After a bachelor's · often with a B average", "Bachelor's-এর পরে · প্রায়ই B গড়সহ"),
  intro: b(
    "New Zealand master's degrees are taught or by thesis. Universities ask for a recognised bachelor's degree with a set average and a higher English score than for undergraduate study. After the course, a Post-Study Work Visa of up to 3 years is possible.",
    "New Zealand-এর master's হয় taught বা thesis-ভিত্তিক। University স্বীকৃত bachelor's degree আর নির্দিষ্ট গড় চায়, আর undergraduate-এর চেয়ে বেশি English score। Course শেষে সর্বোচ্চ ৩ বছরের Post-Study Work Visa সম্ভব।",
  ),
  costs: { official: [VISA_FEE, LIVING, PSW_FEE], estimates: [TUITION_PG, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'bachelor',
          b("What do you need for a Master's in New Zealand?", "New Zealand-এ Master's-এ কী লাগে?"),
          [b("Example (University of Waikato): a recognised bachelor's degree, or a qualification the Academic Board considers equivalent, with a B-/B/B+ average (B/B+ for a master's by thesis), and the same average in a relevant subject if required; some faculties require an honours degree.", "উদাহরণ (University of Waikato): স্বীকৃত bachelor's degree, বা Academic Board যাকে সমমান মনে করে, B-/B/B+ গড়সহ (thesis-ভিত্তিক master's-এ B/B+), আর লাগলে প্রাসঙ্গিক বিষয়েও একই গড়; কিছু faculty honours degree চায়।"), CHECK_UNI],
          [NZ_WAIKATO_ENTRY],
        ),
        qa(
          'cgpa',
          b('How is a Bangladeshi CGPA compared?', 'Bangladesh-এর CGPA কীভাবে তুলনা করা হয়?'),
          [b('Not verified yet: how each university converts a Bangladeshi CGPA to its B average, and whether a three-year degree is accepted, is not stated on the pages read. What to do now: email the university\'s international office (Waikato: info@international.waikato.ac.nz) with your degree, CGPA scale and transcript, and ask in writing: (1) Is my degree recognised as equivalent? (2) What average does my CGPA convert to? Keep the reply before paying any fee.', 'এখনো যাচাই হয়নি: প্রতিটি university Bangladesh-এর CGPA কীভাবে তাদের B গড়ে রূপান্তর করে, আর তিন বছরের degree গ্রহণ করে কিনা, পড়া page-গুলোতে লেখা নেই। আপনি এখন কী করবেন: university-র international office-এ (Waikato: info@international.waikato.ac.nz) আপনার degree, CGPA-র স্কেল আর transcript দিয়ে লিখিতভাবে জিজ্ঞেস করুন: (১) আমার degree সমমান হিসেবে স্বীকৃত কিনা? (২) আমার CGPA কোন গড়ে রূপান্তর হয়? কোনো fee দেওয়ার আগে উত্তরটি রেখে দিন।')],
          [NZ_WAIKATO_ENTRY],
          { status: 'not-verified' },
        ),
      ],
    },
    {
      id: 'language',
      title: b('English and IELTS', 'ইংরেজি আর IELTS'),
      items: [
        qa(
          'english',
          b('How much IELTS do you need for a Master\'s?', 'Master\'s-এ IELTS কত লাগে?'),
          [b('Example (University of Waikato, postgraduate): IELTS Academic 6.5 with no band below 6.0, TOEFL iBT 90 with writing 21, or PTE Academic 58 with no score below 50.', 'উদাহরণ (University of Waikato, postgraduate): IELTS Academic 6.5, কোনো band 6.0-এর নিচে নয়; TOEFL iBT 90, writing 21; বা PTE Academic 58, কোনো score 50-এর নিচে নয়।'), CHECK_UNI],
          [NZ_WAIKATO_ENTRY],
        ),
      ],
    },
    { id: 'scholarships', title: b('Scholarships', 'Scholarship'), items: [scholarships('scholarships')] },
    { id: 'tuition', title: b('Tuition', 'Tuition'), items: [tuition('tuition', 'masters')] },
    ...commonTail(),
  ],
};

// ------------------------------------------------------------------ PhD

const PHD: DegreeGuide = {
  level: 'phd',
  card: b('Research doctorate · domestic fees for international students', 'গবেষণা doctorate · international student-দের দেশীয় fee'),
  intro: b(
    "International PhD students in New Zealand pay the same fees as New Zealand students — about NZD 6,500–9,000 a year for most subjects. A PhD usually takes 3 or 4 years of full-time research; you need independent research experience and may need a supervisor's support before applying. Study with New Zealand says PhD students have no limit on work hours, and partners can apply for an open work visa.",
    "New Zealand-এ international PhD student-রা New Zealand-এর student-দের সমান fee দেন — বেশিরভাগ বিষয়ে বছরে প্রায় NZD 6,500–9,000। PhD-তে সাধারণত ৩ বা ৪ বছর full-time গবেষণা লাগে; স্বাধীন গবেষণার অভিজ্ঞতা লাগে, আর আবেদনের আগে supervisor-এর সমর্থন লাগতে পারে। Study with New Zealand বলে PhD student-দের কাজের ঘণ্টার সীমা নেই, আর partner open work visa-র আবেদন করতে পারেন।",
  ),
  costs: { official: [VISA_FEE, LIVING, PSW_FEE], estimates: [TUITION_PHD, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'master',
          b('What do you need for a PhD in New Zealand?', 'New Zealand-এ PhD-তে কী লাগে?'),
          [
            b('Your qualifications must show sufficient knowledge of your subject, and you must have experience in independent research. You may need the support of a research supervisor before you can apply — contact your preferred university directly.', 'আপনার qualification-এ বিষয়ে যথেষ্ট জ্ঞান দেখাতে হবে, আর স্বাধীন গবেষণার অভিজ্ঞতা থাকতে হবে। আবেদনের আগে research supervisor-এর সমর্থন লাগতে পারে — পছন্দের university-র সঙ্গে সরাসরি যোগাযোগ করুন।'),
            b('Minimum grades, research proposal and interview: not verified yet as general rules — each university sets its own.', 'Minimum grade, research proposal আর interview: সাধারণ নিয়ম হিসেবে এখনো যাচাই হয়নি — প্রতিটি university নিজে ঠিক করে।'),
            CHECK_UNI,
          ],
          [NZ_PHD],
          { status: 'partly-verified' },
        ),
      ],
    },
    {
      id: 'funding',
      title: b('Fees, funding and family', 'Fee, funding আর পরিবার'),
      items: [
        qa(
          'fees',
          b('How much does a PhD cost?', 'PhD-তে খরচ কত?'),
          [b('International PhD students living in New Zealand pay the same as New Zealand PhD students: about NZD 6,500 to 9,000 a year for most subjects (Education New Zealand). Verified example: Massey\'s 2027 fee table lists the Doctor of Philosophy at NZD 8,550 for international students studying in New Zealand — inside that range — while Massey\'s 2027 International Prospectus lists doctoral fees of NZD 8,570–10,650, above it; both are official Massey figures, so budget at the upper end of your subject\'s range until your offer states the exact fee. Living costs and the visa funds requirement still apply. PhD scholarships and stipends are set by each university and are not verified here.', 'New Zealand-এ থাকা international PhD student-রা New Zealand-এর PhD student-দের সমান দেন: বেশিরভাগ বিষয়ে বছরে প্রায় NZD 6,500 থেকে 9,000 (Education New Zealand)। যাচাই করা উদাহরণ: Massey-র 2027 fee table-এ New Zealand-এ পড়া international student-দের Doctor of Philosophy NZD 8,550 — এই সীমার ভিতরে — আবার Massey-র 2027 International Prospectus-এ doctoral fee NZD 8,570–10,650, সীমার উপরে; দুটোই Massey-র অফিসিয়াল অঙ্ক, তাই offer-এ সঠিক fee না আসা পর্যন্ত নিজের বিষয়ের সীমার উপরের দিক ধরে বাজেট করুন। থাকার খরচ আর visa-র টাকার শর্ত তবুও থাকে। PhD scholarship আর stipend প্রতিটি university ঠিক করে, এখানে যাচাই হয়নি।')],
          [NZ_COSTS, NZ_PHD, NZ_MASSEY_FEES],
          { kind: 'estimate', status: 'partly-verified' },
        ),
        qa(
          'family',
          b('Can your family come with you?', 'পরিবার সঙ্গে যেতে পারে কি?'),
          [b('Study with New Zealand says a PhD student\'s partner or spouse can apply for an open work visa for the duration of the studies, and children can be enrolled as domestic students in state schools. Immigration New Zealand: level 9/10 students can support a Partner of a Student Work Visa, a bachelor\'s is level 7, so level 7/8 only for Green List or Post-Study Work Visa list qualifications (otherwise a visitor visa with no work), partner work visas run for the same period as the student visa, dependent children\'s student visas are only for PhD/exchange/MFAT students, and other students\' children use a Child of a Student Visitor Visa. Each family member applies for their own visa.', 'Study with New Zealand বলে PhD student-এর partner বা spouse পড়ার পুরো সময়ের জন্য open work visa-র আবেদন করতে পারেন, আর সন্তানদের state school-এ দেশীয় student হিসেবে ভর্তি করা যায়। Immigration New Zealand: level 9/10 student partner-এর Partner of a Student Work Visa-তে সমর্থন দিতে পারেন, bachelor\'s level 7, তাই level 7/8 শুধু Green List বা Post-Study Work Visa তালিকার qualification-এ (নইলে কাজ ছাড়া visitor visa), partner work visa student visa-র সমান মেয়াদের হয়, সন্তানদের student visa শুধু PhD/exchange/MFAT student-দের জন্য, আর অন্য student-দের সন্তান Child of a Student Visitor Visa ব্যবহার করে। পরিবারের প্রত্যেকে নিজের visa-র আবেদন করেন।')],
          [NZ_PHD, NZ_FAMILY],
        ),
        scholarships('scholarships'),
      ],
    },
    {
      id: 'language',
      title: b('English and IELTS', 'ইংরেজি আর IELTS'),
      items: [
        qa(
          'english',
          b('How much IELTS do you need for a PhD?', 'PhD-তে IELTS কত লাগে?'),
          [b('Not verified yet as a general rule for doctoral study: each university sets its own score. For comparison, the University of Waikato\'s postgraduate requirement is IELTS Academic 6.5 with no band below 6.0.', 'Doctoral পড়াশোনার সাধারণ নিয়ম হিসেবে এখনো যাচাই হয়নি: প্রতিটি university নিজের score ঠিক করে। তুলনার জন্য, University of Waikato-র postgraduate শর্ত IELTS Academic 6.5, কোনো band 6.0-এর নিচে নয়।')],
          [NZ_WAIKATO_ENTRY],
          { status: 'not-verified' },
        ),
      ],
    },
    ...commonTail(),
  ],
};

// ------------------------------------------------------------------ the country

export const NZ_GUIDE: CountryGuide = {
  code: 'NZ',
  checkedAt: NZ_READ,
  sourcesPerSection: true,
  intro: b(
    "New Zealand offers bachelor's, master's and PhD degrees in English. Many universities accept the Bangladesh HSC directly; international PhD students pay domestic fees. You need an offer of place and the Fee Paying Student Visa, which allows up to 25 hours of work a week; afterwards a Post-Study Work Visa of up to 3 years is possible. This guide is built from Immigration New Zealand, Education New Zealand and university pages.",
    "New Zealand-এ ইংরেজিতে bachelor's, master's আর PhD পড়া যায়। অনেক university সরাসরি Bangladesh-এর HSC গ্রহণ করে; international PhD student-রা দেশীয় fee দেন। Offer of place আর Fee Paying Student Visa লাগে, যাতে সপ্তাহে ২৫ ঘণ্টা পর্যন্ত কাজ করা যায়; পরে সর্বোচ্চ ৩ বছরের Post-Study Work Visa সম্ভব। এই guide Immigration New Zealand, Education New Zealand আর university-র page থেকে তৈরি।",
  ),
  overview: [
    qa(
      'mistakes',
      b('Which mistakes should you avoid?', 'কোন ভুলগুলো এড়াবেন?'),
      [b('Points from the official sources:', 'Official source থেকে:')],
      [NZ_MANAAKI, NZ_VISA, NZ_TB, NZ_COSTS, NZ_PSW],
      {
        kind: 'guidance',
        list: [
          b('Believing online posts that Manaaki scholarships are open to Bangladesh — they are not.', 'Manaaki scholarship Bangladesh-এর জন্য খোলা — অনলাইনের এমন পোস্ট বিশ্বাস করা; আসলে খোলা নয়।'),
          b('Budgeting only the NZD 20,000 visa minimum when universities estimate up to NZD 27,000 a year.', 'University-র হিসাব বছরে NZD 27,000 পর্যন্ত হলেও শুধু visa-র NZD 20,000 ধরে বাজেট করা।'),
          b('Forgetting the chest X-ray (Bangladesh is not a low-TB-incidence country).', 'Chest X-ray ভুলে যাওয়া (Bangladesh TB-কম দেশ নয়)।'),
          b('Working more than the hours on your visa.', 'Visa-য় লেখা ঘণ্টার বেশি কাজ করা।'),
          b('Missing the Post-Study Work Visa deadline (3 months after your student visa expires).', 'Post-Study Work Visa-র শেষ তারিখ মিস করা (student visa শেষের ৩ মাস পরে)।'),
        ],
      },
    ),
  ],
  faqs: [
    qa('requirements', b("What do you need to study a Bachelor's in New Zealand from Bangladesh?", "Bangladesh থেকে New Zealand-এ Bachelor's পড়তে কী কী লাগে?"), [b('HSC with the required GPA (often 4.0 out of 5.0), an English score, a university offer of place, the first year\'s tuition paid, NZD 20,000 a year for living, a chest X-ray and the Fee Paying Student Visa.', 'প্রয়োজনীয় GPA-সহ HSC (প্রায়ই ৫-এর মধ্যে 4.0), English score, university-র offer of place, প্রথম বছরের tuition দেওয়া, থাকার জন্য বছরে NZD 20,000, chest X-ray আর Fee Paying Student Visa।')], [NZ_WAIKATO_ENTRY, NZ_VISA, NZ_TB]),
    qa('hsc', b("Can you go straight into a Bachelor's after HSC?", "HSC শেষ করে কি সরাসরি Bachelor's-এ যাওয়া যায়?"), [b('Yes at many universities: Waikato, AUT and Lincoln publish Bangladesh HSC entry with a GPA of 4.0 out of 5.0. Each university sets its own rules.', 'অনেক university-তে হ্যাঁ: Waikato, AUT আর Lincoln ৫-এর মধ্যে GPA 4.0-সহ Bangladesh-এর HSC ভর্তির শর্ত প্রকাশ করে। প্রতিটি university নিজের নিয়ম ঠিক করে।')], [NZ_WAIKATO_ENTRY, NZ_MASSEY_ENTRY, NZ_AUT_ENTRY, NZ_LINCOLN_ENTRY]),
    qa('cost', b('How much does it cost to study in New Zealand?', 'New Zealand-এ পড়াশোনার খরচ কত?'), [b('2027 university examples: bachelor\'s tuition about NZD 34,020–60,910 a year (Arts–Science examples), master\'s about NZD 40,010–52,720 (Massey, 120 credits), PhD NZD 6,500–9,000. Living costs: the visa minimum is NZD 20,000 a year; universities estimate NZD 18,000–27,000. Visa from NZD 850.', '2027 university উদাহরণ: বছরে bachelor\'s tuition প্রায় NZD 34,020–60,910 (Arts–Science উদাহরণ), master\'s প্রায় NZD 40,010–52,720 (Massey, 120 credits), PhD NZD 6,500–9,000। থাকার খরচ: visa-র minimum বছরে NZD 20,000; university-গুলোর হিসাব NZD 18,000–27,000। Visa NZD 850 থেকে।')], [NZ_COSTS, NZ_VISA], { status: 'partly-verified' }),
    qa('ielts', b('How much IELTS do you need for New Zealand?', 'New Zealand-এ IELTS কত লাগে?'), [b('Set by each university. Example (Waikato): IELTS 6.0 with no band below 5.5 for undergraduate, 6.5 with no band below 6.0 for postgraduate. The visa sets no score.', 'প্রতিটি university ঠিক করে। উদাহরণ (Waikato): undergraduate-এ IELTS 6.0, কোনো band 5.5-এর নিচে নয়; postgraduate-এ 6.5, কোনো band 6.0-এর নিচে নয়। Visa-র কোনো score নেই।')], [NZ_WAIKATO_ENTRY, NZ_VISA]),
    qa('visa', b('What do you need for the student visa?', 'Student visa-র জন্য কী কী লাগে?'), [b('An offer of place, tuition paid, NZD 20,000 a year for living, onward travel, health (chest X-ray for Bangladesh), character, a genuine intention to study and insurance. From NZD 850 including the NZD 100 IVL; online only; university visas averaged 2 weeks in the last 4 weeks reported 14 December 2026, but apply 3 months ahead; up to 4 years.', 'Offer of place, tuition দেওয়া, থাকার জন্য বছরে NZD 20,000, ফেরার যাতায়াত, স্বাস্থ্য (Bangladesh-এর জন্য chest X-ray), চরিত্র, পড়ার প্রকৃত ইচ্ছা আর insurance। NZD 100 IVL-সহ NZD 850 থেকে; শুধু online; ১৪ December 2026-এ জানানো শেষ ৪ সপ্তাহে university visa-র গড় ২ সপ্তাহ, তবু ৩ মাস আগে আবেদন করুন; সর্বোচ্চ ৪ বছর।')], [NZ_VISA, NZ_TB]),
    qa('work', b('Can you work while studying in New Zealand?', 'New Zealand-এ পড়ার পাশাপাশি কাজ করা যায়?'), [b('Up to 25 hours a week while studying (raised from 20 on 3 November 2025) and full-time in scheduled holidays, if your visa allows; no self-employment. PhD students have no limit on hours.', 'Visa অনুমতি দিলে পড়ার সময় সপ্তাহে ২৫ ঘণ্টা পর্যন্ত (৩ November 2025-এ ২০ থেকে বেড়েছে) আর নির্ধারিত ছুটিতে full-time; নিজের ব্যবসা নয়। PhD student-দের ঘণ্টার সীমা নেই।')], [NZ_WORK, NZ_CONDITIONS]),
    qa('scholarships', b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'), [b('The government\'s Manaaki New Zealand Scholarships do not include Bangladesh. International PhD students pay domestic fees, which lowers the cost. Verified example: Massey 2027 International Study Grants, NZD 15,000 undergraduate / NZD 10,000 postgraduate for one year, shown on the offer if successful.', 'সরকারের Manaaki New Zealand Scholarship-এ Bangladesh নেই। International PhD student-রা দেশীয় fee দেন, তাতে খরচ কমে। যাচাই করা উদাহরণ: Massey 2027 International Study Grants, এক বছরের জন্য undergraduate NZD 15,000 / postgraduate NZD 10,000, সফল হলে offer-এ দেখা যায়।')], [NZ_MANAAKI, NZ_PHD], { status: 'partly-verified' }),
    qa('after', b('What are the options to stay and work in New Zealand after your studies?', 'পড়া শেষে New Zealand-এ থাকা বা কাজ করার সুযোগ কী?'), [b('The Post-Study Work Visa: up to 3 years depending on level and study length (master\'s/doctorate 3 years; bachelor\'s/level 8 study-length), from NZD 1,670 plus NZD 5,000 to show, once only. Apply within 3 months of your student visa expiring (6 months after a doctorate). It does not promise permanent residence.', 'Post-Study Work Visa: level আর পড়ার মেয়াদ অনুযায়ী সর্বোচ্চ ৩ বছর (master\'s/doctorate ৩ বছর; bachelor\'s/level 8 পড়ার মেয়াদের সমান), NZD 1,670 থেকে সঙ্গে NZD 5,000 দেখাতে হবে, শুধু একবার। Student visa শেষের ৩ মাসের মধ্যে আবেদন (doctorate-এর পরে ৬ মাস)। এটা স্থায়ী বসবাসের নিশ্চয়তা দেয় না।')], [NZ_PSW]),
    qa('funds', b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'), [b('NZD 20,000 per year of study for living (NZD 1,667 a month for shorter study), tuition for one course or year, and a ticket out or money for one.', 'থাকার জন্য পড়ার প্রতি বছরে NZD 20,000 (কম সময়ের পড়ায় মাসে NZD 1,667), এক course বা এক বছরের tuition, আর ফেরার টিকিট বা তার টাকা।')], [NZ_VISA]),
    qa('documents', b('Which documents are needed?', 'কী কী documents লাগে?'), [b('Before admission (university): passport, HSC or degree certificates and transcripts, English test, and for a PhD research experience and supervisor support. After admission (visa): offer of place, fee receipt, proof of funds and onward travel, chest X-ray, police certificate if needed, and insurance.', 'ভর্তির আগে (university): passport, HSC বা degree-র সনদ আর transcript, English test, আর PhD-তে গবেষণার অভিজ্ঞতা ও supervisor-এর সমর্থন। ভর্তির পরে (visa): offer of place, fee-র রসিদ, টাকা আর ফেরার যাতায়াতের প্রমাণ, chest X-ray, লাগলে police certificate, আর insurance।')], [NZ_VISA, NZ_WAIKATO_ENTRY, NZ_PHD]),
    qa('masters', b("What do you need for a Master's?", "Master's-এ কী লাগে?"), [b("A recognised bachelor's with a set average (Waikato: B-/B/B+, B/B+ for a thesis master's) and IELTS 6.5 with no band below 6.0 at Waikato.", "নির্দিষ্ট গড়সহ স্বীকৃত bachelor's (Waikato: B-/B/B+, thesis master's-এ B/B+) আর Waikato-তে IELTS 6.5, কোনো band 6.0-এর নিচে নয়।")], [NZ_WAIKATO_ENTRY]),
    qa('phd', b('What do you need for a PhD?', 'PhD-তে কী লাগে?'), [b('Sufficient subject knowledge, independent research experience and often a supervisor\'s support. International PhD students pay domestic fees (about NZD 6,500–9,000 a year).', 'বিষয়ে যথেষ্ট জ্ঞান, স্বাধীন গবেষণার অভিজ্ঞতা আর প্রায়ই supervisor-এর সমর্থন। International PhD student-রা দেশীয় fee দেন (বছরে প্রায় NZD 6,500–9,000)।')], [NZ_PHD, NZ_COSTS]),
    qa('universities', b('Which universities are there?', 'কোন কোন university আছে?'), [b('Examples on each degree page — Auckland University of Technology, Lincoln University, Massey University, Te Herenga Waka—Victoria University of Wellington and the universities of Auckland, Otago and Waikato — are listed alphabetically, not ordered by quality.', 'প্রতিটি degree page-এ উদাহরণ — Auckland University of Technology, Lincoln University, Massey University, Te Herenga Waka—Victoria University of Wellington, আর Auckland, Otago ও Waikato-র university — বর্ণানুক্রমে, মান অনুযায়ী সাজানো নয়।')], [NZ_COSTS]),
    qa('bangladesh', b('What should a Bangladeshi student know?', 'Bangladesh-এর student-দের কী জানা দরকার?'), [
      b('Verified for Bangladesh: Waikato, AUT and Lincoln publish HSC GPA 4.0 out of 5.0 for bachelor\'s entry; Bangladesh is not a low-TB-incidence country, so a chest X-ray by a panel physician is needed for stays of 6 months or longer; Bangladesh is not eligible for Manaaki New Zealand Scholarships; only immediate family can sponsor you; apply online at least 3 months before travel. All visas are eVisas, so no passport sticker is needed; not verified: whether a Dhaka biometrics visit or passport hand-in is required — assume not unless your Immigration Online account instructs it, and ask Immigration New Zealand in writing if unclear. A bachelor\'s is NZQF level 7, so partner work visas normally need a master\'s/PhD or a listed level 7/8 qualification.', 'Bangladesh-এর জন্য যাচাই করা: Waikato, AUT আর Lincoln bachelor\'s ভর্তিতে HSC GPA ৫-এর মধ্যে 4.0 প্রকাশ করে; Bangladesh TB-কম দেশ নয়, তাই ৬ মাস বা বেশি থাকলে panel physician-এর chest X-ray লাগে; Bangladesh Manaaki New Zealand Scholarship-এ যোগ্য নয়; শুধু নিকট পরিবার sponsor হতে পারেন; যাত্রার অন্তত ৩ মাস আগে online আবেদন করুন। সব visa eVisa, তাই passport-এ sticker লাগে না; যাচাই হয়নি: Dhaka-তে biometrics-এর জন্য যাওয়া বা passport জমা লাগে কিনা — Immigration Online account নির্দেশ না দিলে ধরে নিন লাগবে না, স্পষ্ট না হলে Immigration New Zealand-কে লিখিতভাবে জিজ্ঞেস করুন। Bachelor\'s NZQF level 7, তাই partner work visa-র জন্য সাধারণত master\'s/PhD বা তালিকাভুক্ত level 7/8 qualification লাগে।'),
    ], [NZ_WAIKATO_ENTRY, NZ_AUT_ENTRY, NZ_LINCOLN_ENTRY, NZ_TB, NZ_MANAAKI, NZ_VISA, NZ_WAIT], { status: 'partly-verified' }),
  ],
  life: [
    qa('health-care', b('How does healthcare work?', 'চিকিৎসা ব্যবস্থা কেমন?'), [b('Through the medical and travel insurance that is a condition of your visa (PhD students are exempt). What a policy covers depends on the provider and is not verified here.', 'Visa-র শর্ত হিসেবে থাকা medical আর travel insurance-এর মাধ্যমে (PhD student-দের লাগে না)। Policy কী কভার করে, তা provider-এর উপর নির্ভর করে, এখানে যাচাই হয়নি।')], [NZ_VISA], { status: 'partly-verified' }),
  ],
  documents: NZ_DOCUMENTS,
  degrees: { bachelors: BACHELORS, masters: MASTERS, phd: PHD },
  factors: [
    { id: 'public-tuition', kind: 'estimate', status: 'partly-verified', value: { min: 34020, max: 60910, unit: 'NZD/year', text: b("2027 examples: bachelor's about NZD 34,020–60,910, master's NZD 40,010–52,720 (120 credits), PhD NZD 6,500–9,000 (domestic fees).", "2027 উদাহরণ: bachelor's প্রায় NZD 34,020–60,910, master's NZD 40,010–52,720 (120 credits), PhD NZD 6,500–9,000 (দেশীয় fee)।") }, source: NZ_MASSEY_FEES },
    { id: 'funds-to-show', kind: 'fact', status: 'verified', value: { min: 20000, unit: 'NZD/year', text: b('NZD 20,000 per year of study, plus tuition for one course or year and onward travel.', 'পড়ার প্রতি বছরে NZD 20,000, সঙ্গে এক course বা বছরের tuition আর ফেরার যাতায়াত।') }, source: NZ_VISA },
    { id: 'living-cost', kind: 'estimate', status: 'partly-verified', value: { min: 18000, max: 27000, unit: 'NZD/year', text: b('Universities estimate NZD 18,000–27,000 a year depending on the city.', 'শহর অনুযায়ী university-গুলোর হিসাব বছরে NZD 18,000–27,000।') }, source: NZ_COSTS },
    { id: 'work-during-study', kind: 'fact', status: 'verified', value: { max: 25, unit: 'hours/week', text: b('Up to 25 hours a week while studying; full-time in scheduled holidays.', 'পড়ার সময় সপ্তাহে ২৫ ঘণ্টা পর্যন্ত; নির্ধারিত ছুটিতে full-time।') }, source: NZ_VISA },
    { id: 'post-study-stay', kind: 'fact', status: 'verified', value: { max: 36, unit: 'months', text: b('Post-Study Work Visa up to 3 years, depending on what you studied.', 'কী পড়েছেন তার উপর নির্ভর করে Post-Study Work Visa সর্বোচ্চ ৩ বছর।') }, source: NZ_PSW },
    { id: 'english-programs', kind: 'fact', status: 'verified', value: { unit: 'programs', text: b('Programs are taught in English; universities set the IELTS score.', 'Program ইংরেজিতে পড়ানো হয়; IELTS score university ঠিক করে।') }, source: NZ_WAIKATO_ENTRY },
    { id: 'visa-fee', kind: 'fact', status: 'partly-verified', value: { min: 850, unit: 'NZD', text: b('From NZD 850 including NZD 100 IVL; confirm in INZ fees tool.', 'NZD 100 IVL-সহ NZD 850 থেকে; INZ fees tool-এ মিলিয়ে নিন।') }, source: NZ_IVL },
  ],
};
