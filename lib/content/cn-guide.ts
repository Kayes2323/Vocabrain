import type { Bilingual, SourceRef } from '@/lib/models';
import type { CountryGuide, DegreeGuide, GuideAnswer, GuideCost, GuideDocument, GuideKind, GuideStatus } from '@/lib/abroad/guides';
import {
  CN_BJ_MEDICAL,
  CN_BJ_RP_FEE,
  CN_BJ_RP_WORK,
  CN_BJ_VISA,
  CN_CAMPUSCHINA,
  CN_EMB_CSC,
  CN_EMB_CSC_2023,
  CN_EMB_CSC_2027,
  CN_EMB_VISA,
  CN_EMB_VISA_FEE,
  CN_BJ_NIA12,
  CN_EMB_CONTACT,
  CN_HAINNU_CSC_A,
  CN_HIT_UG,
  CN_SDU_JW,
  CN_SH_CSCA,
  CN_READ,
  CN_TSINGHUA_ELIG,
  CN_XYPI_WORK,
  CN_ZJU_CSC_B,
  CN_ZJU_MA,
  CN_ZJU_PHD,
  CN_ZJU_UG,
  CN_ZJU_ZIBS,
} from './cn-sources';

/**
 * China reading guide, researched on its own from official Chinese sources
 * (the Chinese Embassy in Bangladesh, Beijing municipal government pages that
 * quote national exit-entry law, and university pages). Nothing is taken from
 * another country's guide. Amounts are shown in the currency the source uses
 * (CNY or USD) and never converted.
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
  'Requirements are not the same at every Chinese university: each university sets its own age limits, language rules, fees and deadlines. The examples here are from Zhejiang University and Tsinghua University — always check the official page of the university you apply to.',
  'China-র সব university-তে শর্ত এক নয়: প্রতিটি university নিজের বয়সসীমা, ভাষার নিয়ম, fee আর শেষ তারিখ ঠিক করে। এখানের উদাহরণ Zhejiang University আর Tsinghua University-র — যে university-তে আবেদন করবেন, তার official page অবশ্যই দেখে নিন।',
);

// ------------------------------------------------------------------ shared answers

const visa = (id: string) =>
  qa(
    id,
    b('What do you need for the Chinese student visa (X1)?', 'China-র student visa (X1)-র জন্য কী কী লাগে?'),
    [
      b(
        'For study longer than 180 days you need an X1 visa (X2 is for study of up to 180 days). For university students the Chinese Embassy in Bangladesh asks for the Confirmation Form for Study in China (Form JW201 or JW202) and the original admission letter. Scholarship holders give proof of the scholarship; self-funded applicants give a bank statement showing at least USD 2,500 for each year of study. Which form is yours: Shandong University\'s official page states Form JW201 is for scholarship students and Form JW202 for self-paying students — so a CSC holder should expect JW201 and a self-funded student JW202; you do not choose, the university/CSC issues it, and if the form does not match your funding, ask the university in writing before applying.',
        '১৮০ দিনের বেশি পড়ার জন্য X1 visa লাগে (X2 সর্বোচ্চ ১৮০ দিনের পড়ার জন্য)। University student-দের কাছে ঢাকার Chinese Embassy চায় Confirmation Form for Study in China (Form JW201 বা JW202) আর ভর্তির চিঠির মূল কপি। Scholarship থাকলে তার প্রমাণ; নিজের খরচে পড়লে প্রতি বছরের পড়ার জন্য অন্তত USD 2,500 দেখানো bank statement। কোন form আপনার: Shandong University-র official page অনুযায়ী Form JW201 scholarship student-দের জন্য আর Form JW202 নিজের খরচে পড়া student-দের জন্য — অর্থাৎ CSC পেলে JW201, নিজের খরচে পড়লে JW202 পাওয়ার কথা; আপনি বাছেন না, university/CSC দেয়, আর form আপনার funding-এর সঙ্গে না মিললে আবেদনের আগে university-কে লিখিতভাবে জিজ্ঞেস করুন।',
      ),
      b(
        'In Bangladesh you fill in the application online at the Chinese Visa Application Service Center (visaforchina.cn) and upload documents. A preliminary review usually comes within one working day; you may be asked to attend an in-person interview at the Embassy. After approval you (or a representative) submit the passport at the Visa Center, give fingerprints if required and pay the fee — no appointment needed. Regular processing takes about 4 working days, express 3.',
        'Bangladesh-এ Chinese Visa Application Service Center-এর website-এ (visaforchina.cn) online আবেদন পূরণ করে document upload করতে হয়। প্রাথমিক পর্যালোচনার ফল সাধারণত এক কর্মদিবসে আসে; Embassy-তে সশরীরে interview-তে ডাকা হতে পারে। অনুমোদনের পরে আপনি (বা প্রতিনিধি) Visa Center-এ passport জমা দেন, লাগলে আঙুলের ছাপ দেন আর fee দেন — appointment লাগে না। সাধারণ process-এ প্রায় ৪ কর্মদিবস, express-এ ৩।',
      ),
      b(
        'Fee (Embassy notice of 7 January 2026, reduced fees until 31 December 2026): a single-entry visa on a Bangladesh passport costs BDT 2,400 with regular delivery (4th working day), BDT 5,100 express (3rd working day) and BDT 6,400 urgent (2nd working day). The Visa Center service charge is separate: its amount is not on the Embassy notice and could not be verified from an official page for this guide, so treat it as an unknown extra line in your budget — before paying, ask the Visa Center in writing (dhakacenter@visaforchina.org, listed on the Embassy contact page) for the total for a single-entry X1, and keep the reply. The reduced Embassy fee also ends on 31 December 2026 and no post-2026 fee was found on an official page, so if you apply after that date, budget the Embassy fee itself as unknown too and confirm both amounts in writing first. The Embassy has not authorised any agency as an exclusive visa service provider, and warns applicants to ignore rumours about inflated fees.',
        'Fee (Embassy-র ৭ January ২০২৬-এর notice, কমানো fee ৩১ December ২০২৬ পর্যন্ত): Bangladesh-এর passport-এ single-entry visa সাধারণ delivery-তে (৪র্থ কর্মদিবস) ২,৪০০ টাকা, express-এ (৩য় কর্মদিবস) ৫,১০০ টাকা, urgent-এ (২য় কর্মদিবস) ৬,৪০০ টাকা। Visa Center-এর service charge আলাদা: তার অঙ্ক Embassy-র notice-এ নেই আর এই guide-এর জন্য official page থেকে যাচাই করা যায়নি, তাই বাজেটে এটাকে অজানা বাড়তি খাত ধরে রাখুন — টাকা দেওয়ার আগে Visa Center-কে লিখিতভাবে (dhakacenter@visaforchina.org, Embassy-র contact page-এ দেওয়া) single-entry X1-এর মোট অঙ্ক জিজ্ঞেস করুন আর উত্তরটা রেখে দিন। কমানো Embassy fee-ও শেষ হচ্ছে ৩১ December ২০২৬-এ, আর এর পরের fee official page-এ পাওয়া যায়নি, তাই ওই তারিখের পরে আবেদন করলে Embassy fee-টাকেও অজানা ধরে দুটো অঙ্কই আগে লিখিতভাবে নিশ্চিত করুন। Embassy কোনো agency-কে একমাত্র visa সেবাদাতা হিসেবে অনুমোদন দেয়নি, আর বাড়তি fee-র গুজব উপেক্ষা করতে বলে।',
      ),
      b(
        'What you should do now: (1) get the admission letter and JW201/JW202 form from the university; (2) apply online at visaforchina.cn and wait for "Online review completed"; (3) then submit your passport at the Visa Center in Dhaka with the originals and the fee.',
        'আপনি এখন কী করবেন: (১) university থেকে ভর্তির চিঠি আর JW201/JW202 form নিন; (২) visaforchina.cn-এ online আবেদন করে "Online review completed" দেখানোর অপেক্ষা করুন; (৩) তারপর মূল document আর fee নিয়ে ঢাকার Visa Center-এ passport জমা দিন।',
      ),
    ],
    [CN_EMB_VISA, CN_EMB_VISA_FEE, CN_BJ_VISA, CN_SDU_JW, CN_EMB_CONTACT],
    { allDegrees: true },
  );

const residence = (id: string) =>
  qa(
    id,
    b('What happens after you arrive — the residence permit and medical check?', 'পৌঁছানোর পরে কী — residence permit আর স্বাস্থ্য পরীক্ষা?'),
    [
      b(
        'An X1 visa holder must obtain a residence permit from the local Exit-Entry Administration within 30 days of arriving in China. Beijing\'s official guidance says anyone aged 18–70 applying for a residence permit valid for more than one year must submit the Verification Certificate of Medical Examination Records issued by a Chinese entry-exit health and quarantine authority.',
        'X1 visa থাকলে China-তে পৌঁছানোর ৩০ দিনের মধ্যে স্থানীয় Exit-Entry Administration থেকে residence permit নিতে হয়। Beijing-এর official নির্দেশনা অনুযায়ী ১৮–৭০ বছর বয়সী যে কেউ এক বছরের বেশি মেয়াদের residence permit চাইলে China-র entry-exit health and quarantine কর্তৃপক্ষের দেওয়া Verification Certificate of Medical Examination Records জমা দিতে হয়।',
      ),
      b(
        'The medical check: Beijing\'s health-entrance guidance says foreigners aged 16 or over who will study or stay in China for one year or longer must have a physical examination. If you had it done overseas within the past 6 months on the Physical Examination Record for Foreigner form — at a local public hospital, with your photo sealed by the hospital, the doctor\'s signature and the original reports (chest X-ray, ECG, blood tests including at least HIV and syphilis, ultrasound) — you bring the form and reports to the local health center for verification; the form is valid for six months from issue. Beijing\'s guidance gives a general examination fee of CNY 430 and a verification fee of CNY 60, and says the examination is free for students whose admission notice and JW form show study of more than one year and who hold a valid X1 visa; local charges prevail. It also says to complete the health procedures within 15 days of entry so residence procedures are not affected — note this 15-day health note alongside the 30-day residence-permit deadline, and follow your university\'s schedule.',
        'স্বাস্থ্য পরীক্ষা: Beijing-এর health-entrance নির্দেশনা অনুযায়ী ১৬ বছর বা তার বেশি বয়সী বিদেশি, যাঁরা এক বছর বা তার বেশি সময় China-তে পড়বেন বা থাকবেন, তাঁদের physical examination করাতে হয়। গত ৬ মাসের মধ্যে বিদেশে Physical Examination Record for Foreigner form-এ পরীক্ষা করা থাকলে — স্থানীয় সরকারি (public) hospital-এ, ছবিতে hospital-এর সিল, doctor-এর স্বাক্ষর আর মূল report-সহ (বুকের X-ray, ECG, অন্তত HIV ও syphilis-সহ রক্ত পরীক্ষা, ultrasound) — form আর report স্থানীয় health center-এ যাচাইয়ের (verification) জন্য নিতে হয়; form ইস্যুর তারিখ থেকে ছয় মাস বৈধ। Beijing-এর নির্দেশনায় সাধারণ পরীক্ষার fee CNY 430 আর verification fee CNY 60, আর যাঁদের admission notice ও JW form-এ এক বছরের বেশি পড়া দেখানো আছে এবং বৈধ X1 visa আছে, তাঁদের পরীক্ষা free বলা হয়েছে; স্থানীয় অঙ্কই প্রযোজ্য। এতে আরও বলা আছে, residence-এর কাজে সমস্যা এড়াতে পৌঁছানোর ১৫ দিনের মধ্যে health-এর কাজ শেষ করতে — residence permit-এর ৩০ দিনের সময়সীমার পাশাপাশি এই ১৫ দিনের কথাটাও খেয়াল রাখুন, আর university-র সময়সূচি মানুন।',
      ),
      b(
        'Residence permit fee (Beijing guidance): CNY 400 for validity under one year, CNY 800 for one to three years, CNY 1,000 for three to five years. Universities also require comprehensive medical insurance bought in mainland China for registration — Zhejiang University states this is a Ministry of Education regulation and gives an example fee of CNY 800 per academic year.',
        'Residence permit-এর fee (Beijing-এর নির্দেশনা): এক বছরের কম মেয়াদে CNY 400, এক থেকে তিন বছরে CNY 800, তিন থেকে পাঁচ বছরে CNY 1,000। Registration-এর জন্য university China-র মূল ভূখণ্ডে কেনা comprehensive medical insurance-ও চায় — Zhejiang University জানায় এটা Ministry of Education-এর নিয়ম, আর উদাহরণ হিসেবে প্রতি শিক্ষাবর্ষে CNY 800 fee দেয়।',
      ),
      b(
        'What you should do now: before you travel, ask your university in writing where and by when you must do the medical verification and the residence permit, and whether an examination done in Bangladesh will be accepted or must be repeated in China.',
        'আপনি এখন কী করবেন: যাত্রার আগে university-কে লিখিতভাবে জিজ্ঞেস করুন কোথায় আর কবে-র মধ্যে medical verification আর residence permit করতে হবে, আর Bangladesh-এ করা পরীক্ষা চলবে নাকি China-তে আবার করতে হবে।',
      ),
    ],
    [CN_BJ_VISA, CN_BJ_RP_WORK, CN_BJ_MEDICAL, CN_BJ_RP_FEE, CN_ZJU_ZIBS],
    { allDegrees: true, status: 'partly-verified' },
  );

const work = (id: string) =>
  qa(
    id,
    b('Can you work while studying in China?', 'China-তে পড়ার পাশাপাশি কাজ করা যায়?'),
    [
      b(
        'Only with permission. Under Article 22 of China\'s Regulations on Administration of the Entry and Exit of Foreigners, a student may do off-campus work-study or an internship only after the university approves it and the Exit-Entry Administration adds the location and duration to the residence permit. Without that annotation, off-campus work is not allowed.',
        'শুধু অনুমতি নিয়ে। China-র বিদেশিদের প্রবেশ-প্রস্থান প্রশাসন বিধিমালার ২২ নম্বর ধারা অনুযায়ী, university অনুমোদন দিলে আর Exit-Entry Administration residence permit-এ কাজের জায়গা আর সময়কাল যোগ করলে তবেই student campus-এর বাইরে work-study বা internship করতে পারেন। এই উল্লেখ ছাড়া campus-এর বাইরে কাজ করা যায় না।',
      ),
      b(
        'Hour limits: the 2021 national Measures for the Administration of Work-Study by International Students (reproduced on a Chinese university page; the Ministry of Education original was not opened for this guide) say work-study on or off campus is in principle no more than 8 hours a week and 40 hours a month in term time, and no more than 16 hours a week and 80 hours a month in the winter and summer vacations. The same text says off-campus work-study is for students who have studied continuously at the current school for more than one year. Each university makes its own implementing rules — check with your international student office before accepting any work, and do not treat this as a general part-time job permission.',
        'ঘণ্টার সীমা: ২০২১ সালের জাতীয় Measures for the Administration of Work-Study by International Students অনুযায়ী (একটি Chinese university-র page-এ দেওয়া পাঠ; Ministry of Education-এর মূল পাঠ এই guide-এর জন্য খোলা হয়নি) campus-এর ভিতরে বা বাইরে work-study নীতিগতভাবে ক্লাস চলাকালে সপ্তাহে সর্বোচ্চ ৮ ঘণ্টা ও মাসে ৪০ ঘণ্টা, আর শীত ও গ্রীষ্মের ছুটিতে সপ্তাহে সর্বোচ্চ ১৬ ঘণ্টা ও মাসে ৮০ ঘণ্টা। একই পাঠে বলা আছে, campus-এর বাইরের work-study তাঁদের জন্য যাঁরা বর্তমান প্রতিষ্ঠানে এক বছরের বেশি সময় ধরে পড়ছেন। প্রতিটি university নিজের বাস্তবায়ন নিয়ম করে — কোনো কাজ নেওয়ার আগে international student office-এর কাছে জেনে নিন, আর এটাকে সাধারণ part-time চাকরির অনুমতি ধরে নেবেন না।',
      ),
    ],
    [CN_BJ_RP_WORK, CN_XYPI_WORK],
    { allDegrees: true, status: 'partly-verified' },
  );

const after = (id: string) =>
  qa(
    id,
    b('Can you stay and work in China after your studies?', 'পড়া শেষে China-তে থাকা বা কাজ করা যায় কি?'),
    [
      b('No general job-seeker stay was verified: a study residence permit does not itself give work rights, and no official rule was found that lets every graduate stay on just to look for a job. Plan on the basis that after graduation you need a new basis to stay — a job with a work permit and an employment residence permit, further study, or a specific scheme below — and confirm your route with the Exit-Entry Administration and your university well before your permit expires.', 'সাধারণভাবে চাকরি খোঁজার জন্য থেকে যাওয়ার নিয়ম যাচাই হয়নি: পড়ার residence permit নিজে কাজের অধিকার দেয় না, আর সব graduate-কে শুধু চাকরি খুঁজতে থেকে যেতে দেয় এমন official নিয়ম পাওয়া যায়নি। পরিকল্পনা এভাবেই করুন যে পড়া শেষে থাকতে হলে নতুন ভিত্তি লাগবে — work permit ও employment residence permit-সহ চাকরি, আরও পড়া, বা নিচের নির্দিষ্ট scheme — আর permit-এর মেয়াদ শেষের অনেক আগেই Exit-Entry Administration আর university-র কাছে আপনার পথ নিশ্চিত করুন।'),
      b("One verified narrow route: the National Immigration Administration's Twelve Measures (effective 1 August 2019, published by Beijing's government) say outstanding foreign students who received a bachelor's degree or above from a well-established Chinese university and engage in innovative or entrepreneurial activities in China after graduation may apply, with their diploma and proof of that activity, for a residence permit valid for two to five years. That is an innovation/entrepreneurship route for outstanding graduates, not a general right to stay and job-hunt, and the detailed criteria and current local practice were not verified here.", 'একটি যাচাই করা সংকীর্ণ পথ: National Immigration Administration-এর Twelve Measures অনুযায়ী (১ August ২০১৯ থেকে কার্যকর, Beijing সরকারের প্রকাশিত) স্বনামধন্য Chinese university থেকে bachelor\'s বা তার বেশি degree পাওয়া মেধাবী বিদেশি student, যাঁরা পড়া শেষে China-তে উদ্ভাবনী বা উদ্যোক্তা কাজে যুক্ত হন, তাঁরা degree-র সনদ আর সেই কাজের প্রমাণ দিয়ে দুই থেকে পাঁচ বছর মেয়াদি residence permit-এর আবেদন করতে পারেন। এটা মেধাবী graduate-দের উদ্ভাবন/উদ্যোক্তা পথ, থেকে গিয়ে সাধারণভাবে চাকরি খোঁজার অধিকার নয়, আর বিস্তারিত শর্ত ও বর্তমান স্থানীয় প্রয়োগ এখানে যাচাই হয়নি।'),
    ],
    [CN_BJ_RP_WORK, CN_BJ_NIA12],
    { status: 'partly-verified', allDegrees: true },
  );

const costs = (id: string) =>
  qa(
    id,
    b('How much does it cost to study in China?', 'China-তে পড়াশোনার খরচ কত?'),
    [
      b(
        'There is no single national figure: tuition is set by each university and program and confirmed in the official admission notice. One verified example: Zhejiang University\'s English-taught Bachelor of Arts in Global Communication and Management charges CNY 65,000 a year, plus an application fee of CNY 800 and medical insurance of CNY 800 per academic year. A Chinese-taught example from another official page: Harbin Institute of Technology charges CNY 20,000 a year for Chinese-taught bachelor\'s programs (CNY 26,000 English-taught), accommodation CNY 800-1,000 a month per bed (excluding water, electricity and internet) and insurance CNY 1,000 a year. Two universities, two very different tuition levels — that is why there is no national range here; your program catalogue figure is the one that counts.',
        'একটিমাত্র জাতীয় অঙ্ক নেই: tuition প্রতিটি university আর program ঠিক করে, আর official admission notice-এ নিশ্চিত করা হয়। একটি যাচাই করা উদাহরণ: Zhejiang University-র ইংরেজি-মাধ্যম Bachelor of Arts in Global Communication and Management-এর tuition বছরে CNY 65,000, সঙ্গে আবেদন fee CNY 800 আর প্রতি শিক্ষাবর্ষে medical insurance CNY 800। Chinese-মাধ্যমের একটি উদাহরণ অন্য official page থেকে: Harbin Institute of Technology Chinese-মাধ্যম bachelor\'s program-এ বছরে CNY 20,000 নেয় (ইংরেজি-মাধ্যমে CNY 26,000), থাকা প্রতি bed-এ মাসে CNY 800-1,000 (পানি, বিদ্যুৎ আর internet ছাড়া), insurance বছরে CNY 1,000। দুটি university, দুই রকম tuition — তাই এখানে জাতীয় range নেই; আপনার program catalogue-এর অঙ্কটাই আসল।',
      ),
      b(
        'How to build your own budget (an estimate framework, not a bill). Known lines: first-year tuition from your admission notice + accommodation quoted by your university + insurance (examples CNY 800-1,000/year) + residence permit (CNY 400-1,000 by validity) + the Dhaka Embassy visa fee (BDT 2,400 regular, only until 31 December 2026). Unknown lines — keep them separate and do not guess a total until each is confirmed in writing: the Visa Center service charge, the Embassy fee after 31 December 2026, your monthly food and living costs in your city (no official figure verified here), utilities, and your flight. Worked example with the Harbin figures only (arithmetic, not a quote): tuition CNY 20,000 + accommodation CNY 9,600-12,000 for 12 months + insurance CNY 1,000 + residence permit CNY 400-1,000 = CNY 31,000-34,000 for the first year before food, living costs, utilities, visa charges and flights. With the Zhejiang English-taught example, tuition alone is CNY 65,000. Why the bank figure confuses people: self-funded X1 applicants must show at least USD 2,500 a year, but Harbin itself describes its CNY 20,000 Chinese-taught tuition as approximately USD 3,000 — so the visa minimum is below even one year of tuition at that example, let alone accommodation and living costs. Treat USD 2,500 as a paperwork floor, never as your budget.',
        'নিজের বাজেট কীভাবে বানাবেন (হিসাবের কাঠামো, bill নয়)। জানা খাত: admission notice-এর প্রথম বছরের tuition + university-র দেওয়া থাকার খরচ + insurance (উদাহরণ বছরে CNY 800-1,000) + residence permit (মেয়াদ অনুযায়ী CNY 400-1,000) + ঢাকার Embassy visa fee (সাধারণ ২,৪০০ টাকা, শুধু ৩১ December ২০২৬ পর্যন্ত)। অজানা খাত — আলাদা রাখুন, প্রতিটি লিখিতভাবে নিশ্চিত না হওয়া পর্যন্ত মোট অনুমান করবেন না: Visa Center-এর service charge, ৩১ December ২০২৬-এর পরের Embassy fee, আপনার শহরে মাসিক খাওয়া ও থাকা-খাওয়ার খরচ (official অঙ্ক এখানে যাচাই হয়নি), পানি-বিদ্যুৎ, আর বিমানভাড়া। শুধু Harbin-এর অঙ্ক দিয়ে উদাহরণ হিসাব (যোগ-বিয়োগ, quote নয়): tuition CNY 20,000 + ১২ মাসের থাকা CNY 9,600-12,000 + insurance CNY 1,000 + residence permit CNY 400-1,000 = প্রথম বছরে CNY 31,000-34,000, খাওয়া, থাকা-খাওয়া, পানি-বিদ্যুৎ, visa খরচ আর বিমানভাড়া বাদে। Zhejiang-এর ইংরেজি-মাধ্যম উদাহরণে শুধু tuition-ই CNY 65,000। Bank-এর অঙ্ক কেন বিভ্রান্ত করে: নিজের খরচে X1 আবেদনে বছরে অন্তত USD 2,500 দেখাতে হয়, কিন্তু Harbin নিজেই তার CNY 20,000 Chinese-মাধ্যম tuition-কে প্রায় USD 3,000 বলেছে — অর্থাৎ visa-র minimum ওই উদাহরণে এক বছরের tuition-এর চেয়েও কম, থাকা আর থাকা-খাওয়া তো দূরের কথা। USD 2,500-কে কাগজপত্রের সর্বনিম্ন ধরুন, কখনোই বাজেট নয়।',
      ),
    ],
    [CN_ZJU_UG, CN_ZJU_ZIBS, CN_HIT_UG, CN_EMB_VISA, CN_EMB_VISA_FEE, CN_BJ_RP_FEE],
    { status: 'partly-verified', kind: 'estimate', allDegrees: true },
  );

const csc = (id: string) =>
  qa(
    id,
    b('What is the Chinese Government Scholarship (CSC)?', 'Chinese Government Scholarship (CSC) কী?'),
    [
      b(
        'Type A (through the Embassy): the Chinese Embassy in Bangladesh announced on 16 November 2026 that the Chinese Government Scholarship 2027/2028 (Type A) is open to Bangladeshi applicants for bachelor\'s, master\'s, doctoral, General Scholar and Senior Scholar programs, covering tuition, accommodation, medical insurance etc. Apply online at campuschina.org on or before 10 January 2027. The Embassy notice itself does not print the stipend amount, but 2027 official university guides for this scholarship do: Hainan Normal University\'s 2027 Type A guide lists tuition, free dormitory (twin room), a stipend of CNY 2,500 a month for undergraduates, CNY 3,000 for master\'s students and general scholars and CNY 3,500 for doctoral students and senior scholars, and medical insurance of CNY 800 a year. Airfare is where sources disagree, so both are shown: the previous round\'s Embassy notice (19 December 2025) listed a round-trip international airfare, while the 2027 university coverage lists do not include international travel. Safe planning rule: budget your flight as your own cost unless your award documents say in writing that it is paid — do not plan on a free ticket.',
        'Type A (Embassy-র মাধ্যমে): ঢাকার Chinese Embassy ১৬ November ২০২৬-এ জানিয়েছে, Chinese Government Scholarship ২০২৭/২০২৮ (Type A) Bangladesh-এর আবেদনকারীদের জন্য খোলা — bachelor\'s, master\'s, doctoral, General Scholar আর Senior Scholar program-এ, tuition, থাকা, medical insurance ইত্যাদিসহ। আবেদন online-এ campuschina.org-এ, ১০ January ২০২৭-এর মধ্যে। Embassy-র notice-এ ভাতার অঙ্ক ছাপা নেই, কিন্তু এই scholarship-এর ২০২৭ সালের official university guide-এ আছে: Hainan Normal University-র ২০২৭ Type A guide অনুযায়ী tuition, free dormitory (twin room), undergraduate-দের মাসে CNY 2,500, master\'s student ও general scholar-দের CNY 3,000, doctoral student ও senior scholar-দের CNY 3,500 stipend, আর বছরে CNY 800 medical insurance। বিমানভাড়ায় সোর্সে দ্বিমত, তাই দুটোই দেখানো হলো: আগের round-এর Embassy notice-এ (১৯ December ২০২৫) আসা-যাওয়ার আন্তর্জাতিক বিমানভাড়া ছিল, কিন্তু ২০২৭ university coverage তালিকায় আন্তর্জাতিক যাতায়াত নেই। নিরাপদ পরিকল্পনার নিয়ম: award document-এ লিখিতভাবে না থাকলে বিমানভাড়া নিজের খরচ ধরে বাজেট করুন — free ticket ধরে পরিকল্পনা করবেন না।',
      ),
      b(
        'Type B (through a university): universities also recruit directly. Example: Zhejiang University\'s 2027 Chinese Government Scholarship – Chinese University Program (Type B, agency number 10335) had an application deadline of 31 December 2026 (Beijing time), covering tuition waiver, free on-campus accommodation or an accommodation allowance, a stipend "in accordance with the relevant standard" (amount not stated on that page) and comprehensive medical insurance. Each university sets its own Type B deadline and agency number.',
        'Type B (university-র মাধ্যমে): university-গুলো সরাসরিও নেয়। উদাহরণ: Zhejiang University-র ২০২৭ Chinese Government Scholarship – Chinese University Program (Type B, agency number 10335)-এর আবেদনের শেষ তারিখ ছিল ৩১ December ২০২৬ (Beijing সময়), এতে tuition মওকুফ, campus-এ free থাকা বা থাকার ভাতা, "সংশ্লিষ্ট standard অনুযায়ী" stipend (ওই page-এ অঙ্ক বলা নেই) আর comprehensive medical insurance। প্রতিটি university নিজের Type B শেষ তারিখ আর agency number ঠিক করে।',
      ),
      b(
        'Agency number and quota: the Embassy\'s 2027/2028 notice still does not print the Type A agency number or a Bangladesh quota, and neither was found on an official page in a fresh search — numbers circulating on unofficial sites are not used here. Hainan Normal University\'s 2027 Type A guide confirms the mechanism: the receiving agency number is obtained from the application receiving agency, generally the Chinese embassy in your country. Decision path: (1) email the Embassy\'s Cultural Section at dhaka@chinaculture.org (and chinaemb_bd@mfa.gov.cn), both on the Embassy contact page, asking in one message for the 2027/2028 Type A receiving agency number, whether there is a Bangladesh quota, and whether international airfare is covered; keep the written reply with your application records. (2) Fill in everything else on campuschina.org now so only the number is missing. (3) If no written reply arrives and the system will not let you submit without a number, do not guess or copy one — a wrong number can route your file to the wrong reviewing body; instead apply in parallel through Type B at a university whose own agency number and deadline are published, and keep chasing the Embassy before 10 January 2027. It is competitive: for 2023-2024, 55 Bangladeshi students received it (18 undergraduates, 23 master\'s, 14 doctoral); that is a past result, not a promised quota, so do not estimate your chances from it.',
        'Agency number আর quota: Embassy-র ২০২৭/২০২৮ notice-এ এখনো Type A-র agency number বা Bangladesh-এর quota ছাপা নেই, আর নতুন করে official page খুঁজেও পাওয়া যায়নি — বেসরকারি site-এ ঘোরা নম্বর এখানে তোলা হয়নি। Hainan Normal University-র ২০২৭ Type A guide পদ্ধতিটা নিশ্চিত করে: receiving agency number নিতে হয় application receiving agency-র কাছ থেকে, সাধারণত নিজের দেশের Chinese embassy থেকে। সিদ্ধান্ত-পথ: (১) Embassy-র Cultural Section-এ dhaka@chinaculture.org-এ (সঙ্গে chinaemb_bd@mfa.gov.cn), দুটোই Embassy-র contact page-এ দেওয়া, এক email-এ ২০২৭/২০২৮ Type A-র receiving agency number, Bangladesh-এর quota আছে কিনা আর আন্তর্জাতিক বিমানভাড়া covered কিনা জিজ্ঞেস করুন; লিখিত উত্তরটা আবেদনের record-এর সঙ্গে রাখুন। (২) campuschina.org-এ বাকি সব এখনই পূরণ করে রাখুন, যাতে শুধু number-টাই বাকি থাকে। (৩) লিখিত উত্তর না এলে আর number ছাড়া system জমা নিতে না চাইলে অনুমান বা নকল করবেন না — ভুল number-এ file ভুল পর্যালোচনাকারী কর্তৃপক্ষের কাছে যেতে পারে; বরং পাশাপাশি এমন university-তে Type B আবেদন করুন যার নিজের agency number আর শেষ তারিখ প্রকাশিত, আর ১০ January ২০২৭-এর আগে Embassy-র কাছে খোঁজ চালিয়ে যান। এটা প্রতিযোগিতামূলক: ২০২৩-২০২৪-এ ৫৫ জন Bangladesh-এর student পেয়েছিলেন (১৮ জন undergraduate, ২৩ জন master\'s, ১৪ জন doctoral); এটা আগের ফল, প্রতিশ্রুত quota নয়, তাই এ দিয়ে নিজের সম্ভাবনা হিসাব করবেন না।',
      ),
    ],
    [CN_EMB_CSC_2027, CN_EMB_CSC, CN_EMB_CSC_2023, CN_ZJU_CSC_B, CN_CAMPUSCHINA, CN_HAINNU_CSC_A, CN_EMB_CONTACT],
    { allDegrees: true },
  );

// ------------------------------------------------------------------ documents

const EMB = b('Embassy of China in Bangladesh.', 'ঢাকার Chinese Embassy (চীনা দূতাবাস)।');

export const CN_DOCUMENTS: GuideDocument[] = [
  {
    id: 'passport',
    name: b('Passport', 'Passport (পাসপোর্ট)'),
    why: b('Needed for the university application, the visa and the residence permit.', 'University-র আবেদন, visa আর residence permit — সবকিছুতে লাগে।'),
    who: EMB,
    when: b('From the application to the residence permit in China.', 'আবেদন থেকে China-তে residence permit পর্যন্ত।'),
    where: b('University online system, visaforchina.cn and the Visa Center.', 'University-র online system, visaforchina.cn আর Visa Center।'),
    prepare: b('Keep it valid; universities ask you to renew it in advance if it will expire.', 'বৈধ রাখুন; মেয়াদ শেষ হওয়ার আগে university নবায়ন করতে বলে।'),
    groups: ['general', 'visa'],
    sources: [CN_EMB_VISA, CN_ZJU_MA],
  },
  {
    id: 'academic',
    name: b('Diploma or degree certificates and transcripts', 'সনদ আর transcript'),
    why: b('University documents (before admission): your highest qualification and transcripts.', 'University-র document (ভর্তির আগে): আপনার সর্বোচ্চ qualification আর transcript।'),
    who: b('The university.', 'যে university-তে আবেদন করছেন।'),
    when: b('With the online application; originals or notarised copies by registration.', 'Online আবেদনের সঙ্গে; registration-এর মধ্যে মূল বা notarized কপি।'),
    where: b('The university\'s online application system.', 'University-র online application system-এ।'),
    prepare: b('Transcripts in Chinese or English; graduating students may first give a pre-graduation certificate.', 'Chinese বা ইংরেজিতে transcript; যাঁরা পাশ করছেন, আগে pre-graduation certificate দিতে পারেন।'),
    groups: ['general', 'program'],
    sources: [CN_ZJU_UG, CN_ZJU_MA, CN_TSINGHUA_ELIG],
  },
  {
    id: 'language',
    name: b('HSK or English test result', 'HSK বা English test-এর ফল'),
    why: b('University document: HSK for Chinese-taught programs, an English test for English-taught programs.', 'University-র document: Chinese-মাধ্যম program-এ HSK, ইংরেজি-মাধ্যম program-এ English test।'),
    who: b('The university.', 'যে university-তে আবেদন করছেন।'),
    when: b('With the application.', 'আবেদনের সময়।'),
    where: b('Uploaded to the university\'s system.', 'University-র system-এ upload।'),
    prepare: b('The required HSK level and English score differ by university and program.', 'HSK level আর English score university আর program অনুযায়ী আলাদা।'),
    groups: ['program'],
    sources: [CN_ZJU_UG, CN_ZJU_MA],
  },
  {
    id: 'supervisor',
    name: b('Study plan and supervisor\'s provisional acceptance (graduate)', 'Study plan আর supervisor-এর প্রাথমিক সম্মতি (graduate)'),
    why: b('University documents for master\'s and doctoral programs: Zhejiang University asks for a study or research plan of at least 1,500 words and encourages a supervisor\'s Form for Provisional Acceptance.', 'Master\'s আর doctoral program-এর university document: Zhejiang University অন্তত ১,৫০০ শব্দের study বা research plan চায়, আর supervisor-এর Form for Provisional Acceptance দিতে উৎসাহ দেয়।'),
    who: b('The university and your prospective supervisor.', 'University আর আপনার সম্ভাব্য supervisor।'),
    when: b('Before and with the application.', 'আবেদনের আগে আর সঙ্গে।'),
    where: b('Contact supervisors through the university\'s staff pages.', 'University-র শিক্ষক-page থেকে supervisor-দের সঙ্গে যোগাযোগ।'),
    prepare: b('Choose your research direction first, then contact supervisors.', 'আগে গবেষণার দিক ঠিক করুন, তারপর supervisor-দের সঙ্গে যোগাযোগ করুন।'),
    groups: ['program'],
    degrees: ['masters', 'phd'],
    sources: [CN_ZJU_MA, CN_ZJU_PHD],
  },
  {
    id: 'scholarship-docs',
    name: b('CSC scholarship application', 'CSC scholarship-এর আবেদন'),
    why: b('Scholarship documents — separate from the university and visa documents.', 'Scholarship-এর document — university আর visa-র document থেকে আলাদা।'),
    who: b('China Scholarship Council (through the Chinese Embassy in Bangladesh).', 'China Scholarship Council (ঢাকার Chinese Embassy-র মাধ্যমে)।'),
    when: b('Type A by 10 January 2027; Type B by each university\'s deadline (Zhejiang University example: 31 December 2026).', 'Type A ১০ January ২০২৭-এর মধ্যে; Type B প্রতিটি university-র শেষ তারিখের মধ্যে (Zhejiang University-র উদাহরণ: ৩১ December ২০২৬)।'),
    where: b('Online at campuschina.org.', 'Online-এ campuschina.org-এ।'),
    prepare: b('Confirm the agency number with the Embassy (Type A) or the university (Type B) before submitting; the full document list is not verified here.', 'জমা দেওয়ার আগে agency number Embassy (Type A) বা university (Type B)-র কাছ থেকে নিশ্চিত করুন; পূর্ণ document তালিকা এখানে যাচাই হয়নি।'),
    groups: ['program', 'bangladesh'],
    status: 'partly-verified',
    sources: [CN_EMB_CSC_2027, CN_ZJU_CSC_B],
  },
  {
    id: 'admission-jw',
    name: b('Admission letter and JW201 / JW202 form', 'ভর্তির চিঠি আর JW201 / JW202 form'),
    why: b('Visa documents (after admission): the original admission letter and the Confirmation Form for Study in China.', 'Visa-র document (ভর্তির পরে): ভর্তির চিঠির মূল কপি আর Confirmation Form for Study in China।'),
    who: b('Issued by the university (the JW form through the Ministry of Education system).', 'University দেয় (JW form Ministry of Education-এর system-এর মাধ্যমে)।'),
    when: b('After admission, before the visa application.', 'ভর্তির পরে, visa আবেদনের আগে।'),
    where: b('Uploaded at visaforchina.cn; originals shown at the Visa Center.', 'visaforchina.cn-এ upload; মূল কপি Visa Center-এ দেখাতে হয়।'),
    prepare: b('Keep the originals — you need them again for the residence permit.', 'মূল কপি রেখে দিন — residence permit-এর জন্য আবার লাগবে।'),
    groups: ['visa'],
    sources: [CN_EMB_VISA, CN_BJ_VISA],
  },
  {
    id: 'finance',
    name: b('Scholarship proof or bank statement', 'Scholarship-এর প্রমাণ বা bank statement'),
    why: b('Visa document: self-funded applicants show at least USD 2,500 for each year of study.', 'Visa-র document: নিজের খরচে পড়লে পড়ার প্রতি বছরের জন্য অন্তত USD 2,500 দেখাতে হয়।'),
    who: EMB,
    when: b('With the visa application.', 'Visa আবেদনের সঙ্গে।'),
    where: b('Uploaded at visaforchina.cn.', 'visaforchina.cn-এ upload।'),
    prepare: b('Scholarship holders give the scholarship proof instead.', 'Scholarship থাকলে তার প্রমাণ দিন।'),
    groups: ['visa', 'bangladesh'],
    sources: [CN_EMB_VISA],
  },
  {
    id: 'visa-center',
    name: b('Passport submission and fingerprints at the Visa Center, Dhaka', 'ঢাকার Visa Center-এ passport জমা আর আঙুলের ছাপ'),
    why: b('Visa step after the online preliminary review is approved; an in-person interview at the Embassy may be required first.', 'Online প্রাথমিক পর্যালোচনা অনুমোদনের পরের visa ধাপ; আগে Embassy-তে সশরীরে interview লাগতে পারে।'),
    who: EMB,
    when: b('After "Online review completed"; no appointment needed.', '"Online review completed" দেখানোর পরে; appointment লাগে না।'),
    where: b('Chinese Visa Application Service Center.', 'ঢাকার Chinese Visa Application Service Center।'),
    prepare: b('Bring the originals of documents marked "original"; keep your visaforchina.cn login safe.', '"Original" চিহ্নিত document-এর মূল কপি নিন; visaforchina.cn-এর login নিরাপদে রাখুন।'),
    groups: ['visa', 'bangladesh'],
    sources: [CN_EMB_VISA],
  },
  {
    id: 'residence-permit',
    name: b('Residence permit and medical examination record', 'Residence permit আর স্বাস্থ্য পরীক্ষার রেকর্ড'),
    why: b('After arrival: X1 holders must get a residence permit within 30 days.', 'পৌঁছানোর পরে: X1 visa থাকলে ৩০ দিনের মধ্যে residence permit নিতে হয়।'),
    who: b('Local Exit-Entry Administration (public security bureau).', 'স্থানীয় Exit-Entry Administration (জননিরাপত্তা ব্যুরো)।'),
    when: b('Within 30 days of arriving.', 'পৌঁছানোর ৩০ দিনের মধ্যে।'),
    where: b('In person, usually with the university\'s help.', 'সশরীরে, সাধারণত university-র সহায়তায়।'),
    prepare: b('For permits over one year (age 18–70), the verified medical examination record from a Chinese health and quarantine authority (Beijing guidance); an overseas Physical Examination Record for Foreigner is valid for six months. Permit fee CNY 400–1,000 by validity.', 'এক বছরের বেশি মেয়াদি permit-এ (বয়স ১৮–৭০) China-র health and quarantine কর্তৃপক্ষের যাচাই করা স্বাস্থ্য পরীক্ষার রেকর্ড (Beijing-এর নির্দেশনা); বিদেশে করা Physical Examination Record for Foreigner ছয় মাস বৈধ। Permit fee মেয়াদ অনুযায়ী CNY 400–1,000।'),
    groups: ['arrival'],
    status: 'partly-verified',
    sources: [CN_BJ_VISA, CN_BJ_RP_WORK, CN_BJ_MEDICAL, CN_BJ_RP_FEE],
  },
  {
    id: 'insurance',
    name: b('Comprehensive medical insurance in China', 'China-তে comprehensive medical insurance'),
    why: b('Required for registration each semester (Ministry of Education regulation, as stated by Zhejiang University).', 'প্রতি semester-এ registration-এর জন্য লাগে (Zhejiang University জানায় এটা Ministry of Education-এর নিয়ম)।'),
    who: b('Your university.', 'আপনার university।'),
    when: b('At registration.', 'Registration-এর সময়।'),
    where: b('Bought in mainland China, usually arranged through the university.', 'China-র মূল ভূখণ্ডে কেনা, সাধারণত university-র মাধ্যমে।'),
    prepare: b('Example price: CNY 800 per academic year at Zhejiang University; your university sets its own.', 'উদাহরণ দাম: Zhejiang University-তে প্রতি শিক্ষাবর্ষে CNY 800; আপনার university নিজের দাম ঠিক করে।'),
    groups: ['arrival'],
    status: 'partly-verified',
    sources: [CN_ZJU_ZIBS],
  },
];

// ------------------------------------------------------------------ costs (source currency, never converted)

const BANK_MIN: GuideCost = { id: 'funds-bank', label: b('Bank statement for a self-funded X1 visa', 'নিজের খরচে X1 visa-র bank statement'), value: b('At least USD 2,500 for each year of study', 'পড়ার প্রতি বছরের জন্য অন্তত USD 2,500'), amount: { value: 2500, currency: 'USD', period: 'year' }, note: b('A visa minimum set by the Embassy, not a budget.', 'Embassy-র ঠিক করা visa-র minimum, বাজেট নয়।'), source: CN_EMB_VISA };
const ZJU_FEE: GuideCost = { id: 'application-fee', label: b('Application fee — Zhejiang University undergraduate (example)', 'আবেদন fee — Zhejiang University undergraduate (উদাহরণ)'), value: b('CNY 800, non-refundable', 'CNY 800, ফেরতযোগ্য নয়'), amount: { value: 800, currency: 'CNY', period: 'one-time' }, source: CN_ZJU_UG };
const CSC_STIPEND: GuideCost = { id: 'csc-stipend', label: b('CSC scholarship monthly allowance (if awarded)', 'CSC scholarship-এর মাসিক ভাতা (পেলে)'), value: b('About CNY 2,500–3,500 a month, by level', 'Level অনুযায়ী মাসে প্রায় CNY 2,500–3,500'), amount: { value: 2500, max: 3500, currency: 'CNY', period: 'month' }, note: b('2027 university Type A guide: CNY 2,500 undergraduate, 3,000 master/general scholar, 3,500 doctoral/senior scholar.', '২০২৭ university Type A guide: undergraduate CNY 2,500, master/general scholar 3,000, doctoral/senior scholar 3,500।'), source: CN_HAINNU_CSC_A };
const VISA_FEE: GuideCost = { id: 'visa-fee', label: b('X1 visa fee, Dhaka (single entry, Bangladesh passport)', 'X1 visa fee, ঢাকা (single entry, Bangladesh-এর passport)'), value: b('BDT 2,400 regular (4th working day); BDT 5,100 express; BDT 6,400 urgent — reduced fees until 31 December 2026, Visa Center service charge extra (amount not verified)', 'সাধারণ ২,৪০০ টাকা (৪র্থ কর্মদিবস); express ৫,১০০ টাকা; urgent ৬,৪০০ টাকা — কমানো fee ৩১ December ২০২৬ পর্যন্ত, Visa Center-এর service charge বাড়তি (অঙ্ক যাচাই হয়নি)'), amount: { value: 2400, currency: 'BDT', period: 'one-time' }, source: CN_EMB_VISA_FEE };
const TUITION_EX: GuideCost = { id: 'tuition-example', label: b('Tuition example — Zhejiang University English-taught BA Global Communication and Management', 'Tuition-এর উদাহরণ — Zhejiang University-র ইংরেজি-মাধ্যম BA Global Communication and Management'), value: b('CNY 65,000 per year (one program example, not a national figure)', 'বছরে CNY 65,000 (একটি program-এর উদাহরণ, জাতীয় অঙ্ক নয়)'), amount: { value: 65000, currency: 'CNY', period: 'year' }, source: CN_ZJU_ZIBS };
const INSURANCE_EX: GuideCost = { id: 'insurance', label: b('Medical insurance (Zhejiang University example)', 'Medical insurance (Zhejiang University-র উদাহরণ)'), value: b('CNY 800 per academic year', 'প্রতি শিক্ষাবর্ষে CNY 800'), amount: { value: 800, currency: 'CNY', period: 'year' }, source: CN_ZJU_ZIBS };
const RP_FEE: GuideCost = { id: 'residence-permit-fee', label: b('Residence permit fee', 'Residence permit fee'), value: b('CNY 400 (under 1 year), CNY 800 (1–3 years), CNY 1,000 (3–5 years)', 'CNY 400 (১ বছরের কম), CNY 800 (১–৩ বছর), CNY 1,000 (৩–৫ বছর)'), amount: { value: 400, max: 1000, currency: 'CNY', period: 'one-time' }, source: CN_BJ_RP_FEE };
const UNVERIFIED: GuideCost[] = [
  { id: 'tuition', label: b('Tuition in general', 'সাধারণভাবে tuition'), value: b('Set by each university and program; confirmed in the admission notice — no national range verified', 'প্রতিটি university আর program ঠিক করে; admission notice-এ নিশ্চিত হয় — জাতীয় range যাচাই হয়নি'), status: 'partly-verified', source: CN_ZJU_UG },
  { id: 'rent', label: b('Accommodation', 'থাকার খরচ'), value: b('Not verified — set by each university', 'যাচাই হয়নি — প্রতিটি university ঠিক করে'), status: 'not-verified', source: CN_ZJU_UG },
  { id: 'living', label: b('Living costs', 'থাকা-খাওয়ার খরচ'), value: b('Not verified — depends on the city', 'যাচাই হয়নি — শহরের উপর নির্ভর করে'), status: 'not-verified', source: CN_EMB_VISA },
];

// ------------------------------------------------------------------ common sections

const commonTail = () => [
  { id: 'costs', title: b('Costs', 'খরচ'), items: [costs('cost-detail'), { embed: 'costs' as const }] },
  { id: 'documents', title: b('Documents', 'Documents'), items: [{ embed: 'documents' as const }] },
  {
    id: 'universities',
    title: b('Universities', 'University'),
    items: [
      qa('types', b('Which universities are there?', 'কোন কোন university আছে?'), [b('The examples below are Chinese universities, listed alphabetically, not ordered by quality. Entry rules, fees, languages of instruction and scholarships differ at each, so check the official page.', 'নিচের উদাহরণগুলো China-র university, বর্ণানুক্রমে, মান অনুযায়ী নয়। ভর্তির নিয়ম, fee, পড়ানোর ভাষা আর scholarship প্রতিটিতে আলাদা, তাই official page দেখুন।')], [CN_ZJU_UG]),
      { embed: 'universities' as const },
    ],
  },
  { id: 'work', title: b('Working while studying', 'পড়ার সময় কাজ'), items: [work('work')] },
  { id: 'visa', title: b('Student visa and residence permit', 'Student visa আর residence permit'), items: [visa('visa'), residence('residence')] },
  { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [after('after')] },
];

// ------------------------------------------------------------------ Bachelor's

const BACHELORS: DegreeGuide = {
  level: 'bachelors',
  card: b('4–6 years · after high school (HSC)', '৪–৬ বছর · high school (HSC)-এর পরে'),
  intro: b(
    "Chinese universities admit international students to bachelor's programs taught mostly in Chinese, with some taught in English. You need a completed high school education, an HSK certificate for Chinese-taught programs or an English test for English-taught programs, and you usually apply through the university's online system. After admission you receive the admission letter and JW form and apply for an X1 visa.",
    "China-র university international student-দের bachelor's program-এ ভর্তি নেয়, বেশিরভাগ Chinese-মাধ্যমে, কিছু ইংরেজি-মাধ্যমে। High school শেষ করা লাগে, Chinese-মাধ্যম program-এ HSK সনদ বা ইংরেজি-মাধ্যম program-এ English test, আর সাধারণত university-র online system-এ আবেদন করতে হয়। ভর্তির পরে ভর্তির চিঠি আর JW form পেয়ে X1 visa-র আবেদন।",
  ),
  costs: { official: [BANK_MIN, CSC_STIPEND, VISA_FEE, RP_FEE], estimates: [ZJU_FEE, TUITION_EX, INSURANCE_EX, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Most asked: requirements and HSC', 'সবচেয়ে বেশি জিজ্ঞাসা: শর্ত আর HSC'),
      items: [
        qa(
          'requirements',
          b("What do you need to study a Bachelor's in China from Bangladesh?", "Bangladesh থেকে China-তে Bachelor's পড়তে কী কী লাগে?"),
          [b('A foreign (non-Chinese) passport, a completed high school education (HSC), HSK for Chinese-taught programs or an English test for English-taught programs, the university\'s online application and fee, and often an interview. Then the admission letter, the JW201/JW202 form and an X1 visa.', 'বিদেশি (চীনা নয়) passport, শেষ করা high school (HSC), Chinese-মাধ্যম program-এ HSK বা ইংরেজি-মাধ্যম program-এ English test, university-র online আবেদন আর fee, আর প্রায়ই interview। তারপর ভর্তির চিঠি, JW201/JW202 form আর X1 visa।'), CHECK_UNI],
          [CN_ZJU_UG, CN_EMB_VISA],
        ),
        qa(
          'hsc',
          b("Can you go straight into a Bachelor's after HSC?", "HSC শেষ করে কি সরাসরি Bachelor's-এ যাওয়া যায়?"),
          [
            b(
              'Yes — Chinese universities ask for a completed high school education. Examples: Zhejiang University requires high school graduation and applicants under 25 (a pre-graduation certificate is accepted at application, with the diploma due by registration); Tsinghua University requires applicants to be at least 18 by 1 September of the entry year. Admission is competitive, based on school results, language ability and an interview.',
              'হ্যাঁ — China-র university শেষ করা high school চায়। উদাহরণ: Zhejiang University high school পাশ আর ২৫ বছরের কম বয়স চায় (আবেদনের সময় pre-graduation certificate চলে, registration-এর মধ্যে সনদ দিতে হয়); Tsinghua University চায় ভর্তির বছরের ১ September-এর মধ্যে অন্তত ১৮ বছর বয়স। ভর্তি প্রতিযোগিতামূলক — school-এর ফল, ভাষার দক্ষতা আর interview-এর ভিত্তিতে।',
            ),
            CHECK_UNI,
          ],
          [CN_ZJU_UG, CN_TSINGHUA_ELIG],
        ),
      ],
    },
    {
      id: 'language',
      title: b('HSK, English and IELTS', 'HSK, ইংরেজি আর IELTS'),
      items: [
        qa(
          'language',
          b('Do you need HSK or IELTS for China?', 'China-তে HSK লাগবে নাকি IELTS?'),
          [b('It depends on the teaching language. Example (Zhejiang University): Chinese-taught programs need an HSK certificate — its FAQ gives HSK Level 5 with at least 180 points, some colleges higher — unless your schooling was in Chinese; English-taught programs need an English test, for example IELTS 6.5 overall (TOEFL 80) for its Global Communication and Management bachelor\'s. Undergraduate applicants there must also provide a China Scholastic Competency Assessment (CSCA) score report. What CSCA is (Shanghai Municipal Education Commission page): a standardised test organised by the China Scholarship Council for international undergraduate applicants, assessing language proficiency and academic readiness, used by universities in admission and scholarship evaluation. Subjects: Professional Chinese (humanities or STEM version, in Chinese, 90 minutes, 80 multiple-choice questions) and Mathematics, Physics and Chemistry (Chinese or English, 60 minutes, 48 questions each); each subject is scored 0-100 and universities set their own admission criteria, so there is no single pass score in that source. For CSC undergraduate applicants Mathematics and Professional Chinese are required, with Physics/Chemistry depending on the university and major. From 2026 it runs in five sessions a year (January, March, April, June, December), mainly as a remote home-based online test; fees are CNY 450 for one subject and CNY 700 for two or more, with online results within 7 working days. Check the catalogue of your university for which subjects and scores it wants, and sit it early enough for the score report to reach your application. Levels are set by each university and program.', 'পড়ানোর ভাষার উপর নির্ভর করে। উদাহরণ (Zhejiang University): Chinese-মাধ্যম program-এ HSK সনদ লাগে — তার FAQ অনুযায়ী HSK Level 5-এ অন্তত ১৮০, কিছু college-এ আরও বেশি — স্কুল Chinese-মাধ্যমে না হলে; ইংরেজি-মাধ্যম program-এ English test, যেমন তার Global Communication and Management bachelor\'s-এ IELTS মোট ৬.৫ (TOEFL 80)। সেখানে undergraduate আবেদনকারীদের China Scholastic Competency Assessment (CSCA)-এর score report-ও দিতে হয়। CSCA কী (Shanghai Municipal Education Commission-এর page): China Scholarship Council আয়োজিত একটি standardised test, international undergraduate আবেদনকারীদের জন্য, ভাষার দক্ষতা আর academic প্রস্তুতি যাচাই করে, university ভর্তি ও scholarship মূল্যায়নে ব্যবহার করে। বিষয়: Professional Chinese (humanities বা STEM সংস্করণ, Chinese-এ, ৯০ মিনিট, ৮০টি multiple-choice প্রশ্ন) আর Mathematics, Physics ও Chemistry (Chinese বা ইংরেজিতে, ৬০ মিনিট, প্রতিটিতে ৪৮টি প্রশ্ন); প্রতি বিষয়ে score ০-১০০, আর university নিজের ভর্তির শর্ত ঠিক করে, তাই ওই সোর্সে একটিমাত্র pass score নেই। CSC undergraduate আবেদনকারীদের Mathematics আর Professional Chinese বাধ্যতামূলক, Physics/Chemistry university ও major অনুযায়ী। ২০২৬ থেকে বছরে পাঁচটি session (January, March, April, June, December), মূলত বাড়ি থেকে online; fee একটি বিষয়ে CNY 450, দুই বা তার বেশিতে CNY 700, online ফল ৭ কর্মদিবসের মধ্যে। আপনার university কোন বিষয় ও কত score চায় catalogue-এ দেখুন, আর score report আবেদনে পৌঁছানোর মতো আগেই পরীক্ষা দিন। Level প্রতিটি university আর program ঠিক করে।'), CHECK_UNI],
          [CN_ZJU_UG, CN_ZJU_ZIBS, CN_SH_CSCA, CN_HAINNU_CSC_A],
        ),
      ],
    },
    {
      id: 'apply',
      title: b('Applying and deadlines', 'আবেদন আর শেষ তারিখ'),
      items: [
        qa(
          'deadlines',
          b('When do you apply?', 'কখন আবেদন করবেন?'),
          [b('Each university sets its own window. Example: Zhejiang University undergraduate applications for 2027 entry are open from publication of its guide until 28 February 2027 (31 May 2027 for certain majors), with a CNY 800 non-refundable application fee, a CSCA score report, document review and interviews; graduate applications there also close on 28 February 2027 (certain programs 31 May 2027). What you should do now: pick programs first, check each program catalogue for its HSK/IELTS and CSCA requirements, and work backwards from the earliest deadline.', 'প্রতিটি university নিজের সময় ঠিক করে। উদাহরণ: Zhejiang University-তে ২০২৭ ভর্তির undergraduate আবেদন guide প্রকাশের পর থেকে ২৮ February ২০২৭ পর্যন্ত (কিছু major-এ ৩১ May ২০২৭), CNY 800 ফেরতযোগ্য নয় এমন আবেদন fee, CSCA score report, document পর্যালোচনা আর interview-সহ; সেখানে graduate আবেদনও বন্ধ ২৮ February ২০২৭-এ (কিছু program-এ ৩১ May ২০২৭)। আপনি এখন কী করবেন: আগে program বাছুন, প্রতিটি program catalogue-এ HSK/IELTS আর CSCA শর্ত দেখুন, আর সবচেয়ে আগের শেষ তারিখ থেকে পিছিয়ে পরিকল্পনা করুন।')],
          [CN_ZJU_UG],
        ),
      ],
    },
    { id: 'scholarships', title: b('Scholarships', 'Scholarship'), items: [csc('csc'), { embed: 'scholarships' }] },
    ...commonTail(),
  ],
};

// ------------------------------------------------------------------ Master's

const MASTERS: DegreeGuide = {
  level: 'masters',
  card: b("2–3 years · after a bachelor's", "২–৩ বছর · bachelor's-এর পরে"),
  intro: b(
    "Master's programs in China take 2–3 years and are generally taught in Chinese, with some English-taught programs. Universities ask for a bachelor's degree, a language certificate and a study plan, and encourage you to contact a supervisor first. The Chinese Government (CSC) Scholarship also covers master's study for Bangladeshi students.",
    "China-তে master's ২–৩ বছরের, সাধারণত Chinese-মাধ্যমে, কিছু ইংরেজি-মাধ্যম program-ও আছে। University bachelor's degree, ভাষার সনদ আর study plan চায়, আর আগে supervisor-এর সঙ্গে যোগাযোগ করতে উৎসাহ দেয়। Chinese Government (CSC) Scholarship Bangladesh-এর student-দের master's-এর খরচও দেয়।",
  ),
  costs: { official: [BANK_MIN, CSC_STIPEND, VISA_FEE, RP_FEE], estimates: [TUITION_EX, INSURANCE_EX, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'bachelor',
          b("What do you need for a Master's in China?", "China-তে Master's-এ কী লাগে?"),
          [b("Example (Zhejiang University): a bachelor's degree, age under 35 (flexible for healthy applicants with work experience and strong academic ability), the university's language requirement for graduate programs, bachelor's transcripts, a study plan of at least 1,500 words, and a supervisor's Form for Provisional Acceptance, which applicants are expected to include.", "উদাহরণ (Zhejiang University): bachelor's degree, বয়স ৩৫-এর কম (কাজের অভিজ্ঞতা আর ভালো academic দক্ষতা থাকলে শিথিল), graduate program-এর ভাষার শর্ত, bachelor's-এর transcript, অন্তত ১,৫০০ শব্দের study plan, আর supervisor-এর Form for Provisional Acceptance, যা আবেদনে দেওয়ার কথা।"), CHECK_UNI],
          [CN_ZJU_MA],
        ),
        qa(
          'cgpa',
          b('What CGPA is needed?', 'কত CGPA লাগে?'),
          [b('Not verified yet: no minimum CGPA for Bangladeshi degrees was found on the official pages read. Admission and scholarships are competitive; check the program page.', 'এখনো যাচাই হয়নি: পড়া official page-গুলোতে Bangladesh-এর degree-র জন্য কোনো minimum CGPA পাওয়া যায়নি। ভর্তি আর scholarship প্রতিযোগিতামূলক; program page দেখুন।')],
          [CN_ZJU_MA],
          { status: 'not-verified' },
        ),
      ],
    },
    {
      id: 'language',
      title: b('HSK, English and IELTS', 'HSK, ইংরেজি আর IELTS'),
      items: [
        qa(
          'language',
          b("Do you need HSK or IELTS for a Master's?", "Master's-এ HSK লাগবে নাকি IELTS?"),
          [b('Example (Zhejiang University FAQ): Chinese-taught programs need HSK Level 5 with at least 180 points (some colleges higher) or proof of Chinese-medium instruction; English-taught programs need IELTS 6.5, TOEFL iBT 90, Duolingo 120 or similar, or proof of English-medium instruction from your previous university. Check your program catalogue — levels differ.', 'উদাহরণ (Zhejiang University-র FAQ): Chinese-মাধ্যম program-এ HSK Level 5-এ অন্তত ১৮০ (কিছু college-এ আরও বেশি) বা Chinese-মাধ্যমে পড়ার প্রমাণ; ইংরেজি-মাধ্যম program-এ IELTS ৬.৫, TOEFL iBT 90, Duolingo 120 বা কাছাকাছি, অথবা আগের university থেকে ইংরেজি-মাধ্যমে পড়ার প্রমাণ। আপনার program catalogue দেখুন — level আলাদা হয়।')],
          [CN_ZJU_MA],
          { status: 'partly-verified' },
        ),
      ],
    },
    { id: 'scholarships', title: b('Scholarships', 'Scholarship'), items: [csc('csc'), { embed: 'scholarships' }] },
    ...commonTail(),
  ],
};

// ------------------------------------------------------------------ PhD

const PHD: DegreeGuide = {
  level: 'phd',
  card: b("3–4 years · after a master's", "৩–৪ বছর · master's-এর পরে"),
  intro: b(
    "Doctoral programs in China take 3–4 years and are generally taught in Chinese, with some in English. Universities such as Zhejiang University ask for a master's degree and a supervisor's provisional acceptance. The Chinese Government (CSC) Scholarship covers doctoral study for Bangladeshi students.",
    "China-তে doctoral program ৩–৪ বছরের, সাধারণত Chinese-মাধ্যমে, কিছু ইংরেজিতে। Zhejiang University-র মতো university master's degree আর supervisor-এর প্রাথমিক সম্মতি চায়। Chinese Government (CSC) Scholarship Bangladesh-এর student-দের doctoral পড়ার খরচ দেয়।",
  ),
  costs: { official: [BANK_MIN, CSC_STIPEND, VISA_FEE, RP_FEE], estimates: [TUITION_EX, INSURANCE_EX, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'master',
          b('What do you need for a PhD in China?', 'China-তে PhD-তে কী লাগে?'),
          [
            b("Example (Zhejiang University): a master's degree, age under 40 (flexible for applicants with work experience and strong academic ability), master's and bachelor's transcripts, a research plan of at least 1,500 words, published papers if any, and a supervisor's Form for Provisional Acceptance.", "উদাহরণ (Zhejiang University): master's degree, বয়স ৪০-এর কম (কাজের অভিজ্ঞতা আর ভালো academic দক্ষতা থাকলে শিথিল), master's আর bachelor's-এর transcript, অন্তত ১,৫০০ শব্দের research plan, থাকলে প্রকাশিত গবেষণাপত্র, আর supervisor-এর Form for Provisional Acceptance।"),
            CHECK_UNI,
          ],
          [CN_ZJU_PHD],
        ),
      ],
    },
    {
      id: 'language',
      title: b('HSK, English and IELTS', 'HSK, ইংরেজি আর IELTS'),
      items: [
        qa(
          'language',
          b('Do you need HSK or IELTS for a PhD?', 'PhD-তে HSK লাগবে নাকি IELTS?'),
          [b('Example (Zhejiang University FAQ): Chinese-taught programs need HSK Level 5 with at least 180 points (some colleges higher); English-taught programs need IELTS 6.5, TOEFL iBT 90, Duolingo 120 or similar, or proof of English-medium instruction. Check your program catalogue.', 'উদাহরণ (Zhejiang University-র FAQ): Chinese-মাধ্যম program-এ HSK Level 5-এ অন্তত ১৮০ (কিছু college-এ আরও বেশি); ইংরেজি-মাধ্যম program-এ IELTS ৬.৫, TOEFL iBT 90, Duolingo 120 বা কাছাকাছি, অথবা ইংরেজি-মাধ্যমে পড়ার প্রমাণ। আপনার program catalogue দেখুন।')],
          [CN_ZJU_PHD],
          { status: 'partly-verified' },
        ),
      ],
    },
    { id: 'funding', title: b('Scholarships and funding', 'Scholarship আর funding'), items: [csc('csc'), { embed: 'scholarships' }] },
    ...commonTail(),
  ],
};

// ------------------------------------------------------------------ the country

export const CN_GUIDE: CountryGuide = {
  code: 'CN',
  checkedAt: CN_READ,
  sourcesPerSection: true,
  intro: b(
    "China offers bachelor's, master's and doctoral programs, mostly taught in Chinese with some taught in English. You apply to each university online, receive an admission letter and JW201/JW202 form, and apply for an X1 visa through the Chinese Visa Application Service Center in Dhaka; within 30 days of arriving you must get a residence permit. The Chinese Government (CSC) Scholarship is open to Bangladeshi students. This guide is built from the Chinese Embassy in Bangladesh, Chinese government pages and university pages.",
    "China-তে bachelor's, master's আর doctoral program আছে, বেশিরভাগ Chinese-মাধ্যমে, কিছু ইংরেজিতে। প্রতিটি university-তে online আবেদন করে ভর্তির চিঠি আর JW201/JW202 form পেয়ে ঢাকার Chinese Visa Application Service Center-এর মাধ্যমে X1 visa-র আবেদন; পৌঁছানোর ৩০ দিনের মধ্যে residence permit নিতে হয়। Chinese Government (CSC) Scholarship Bangladesh-এর student-দের জন্য খোলা। এই guide ঢাকার Chinese Embassy, China-র সরকারি page আর university-র page থেকে তৈরি।",
  ),
  overview: [
    qa(
      'mistakes',
      b('Which mistakes should you avoid?', 'কোন ভুলগুলো এড়াবেন?'),
      [b('Points from the official sources:', 'Official source থেকে:')],
      [CN_EMB_VISA, CN_BJ_RP_WORK, CN_BJ_VISA, CN_ZJU_UG, CN_EMB_CSC_2027],
      {
        kind: 'guidance',
        list: [
          b('Paying an agency that claims to be the Embassy\'s exclusive visa service — the Embassy has authorised none.', 'Embassy-র একমাত্র visa সেবাদাতা দাবি করা agency-কে টাকা দেওয়া — Embassy কাউকে অনুমোদন দেয়নি।'),
          b('Losing the visaforchina.cn username or password — pending orders then block a new application with the same passport.', 'visaforchina.cn-এর username বা password হারানো — তখন একই passport দিয়ে নতুন আবেদন আটকে যায়।'),
          b('Working off campus without the university\'s approval and the residence-permit annotation.', 'University-র অনুমোদন আর residence permit-এ উল্লেখ ছাড়া campus-এর বাইরে কাজ করা।'),
          b('Missing the 30-day deadline for the residence permit after arrival.', 'পৌঁছানোর পরে residence permit-এর ৩০ দিনের শেষ সময় মিস করা।'),
          b('Choosing a Chinese-taught program without the required HSK level.', 'প্রয়োজনীয় HSK level ছাড়া Chinese-মাধ্যম program বেছে নেওয়া।'),
          b('Treating the USD 2,500 visa bank minimum as your real budget.', 'Visa-র USD 2,500 bank minimum-কে আসল বাজেট ধরে নেওয়া।'),
          b('Copying a CSC agency number from an unofficial website instead of confirming it with the Embassy or university.', 'Embassy বা university-র কাছ থেকে নিশ্চিত না করে বেসরকারি website থেকে CSC agency number নকল করা।'),
          b('Missing the CSC Type A deadline of 10 January 2027, or a university Type B deadline such as 31 December 2026.', 'CSC Type A-র ১০ January ২০২৭-এর শেষ তারিখ, বা university-র Type B শেষ তারিখ (যেমন ৩১ December ২০২৬) মিস করা।'),
          b('Forgetting the CSCA score report where a university requires it for bachelor\'s admission.', 'যেখানে university bachelor\'s ভর্তিতে CSCA score report চায়, সেটা ভুলে যাওয়া।'),
        ],
      },
    ),
  ],
  faqs: [
    qa('requirements', b("What do you need to study a Bachelor's in China from Bangladesh?", "Bangladesh থেকে China-তে Bachelor's পড়তে কী কী লাগে?"), [b('A completed HSC, HSK (Chinese-taught) or an English test (English-taught), the university\'s online application, then the admission letter, JW201/JW202 form and an X1 visa.', 'শেষ করা HSC, HSK (Chinese-মাধ্যম) বা English test (ইংরেজি-মাধ্যম), university-র online আবেদন, তারপর ভর্তির চিঠি, JW201/JW202 form আর X1 visa।')], [CN_ZJU_UG, CN_EMB_VISA]),
    qa('hsc', b("Can you go straight into a Bachelor's after HSC?", "HSC শেষ করে কি সরাসরি Bachelor's-এ যাওয়া যায়?"), [b('Yes, Chinese universities admit high school graduates. Examples: Zhejiang University (under 25) and Tsinghua University (at least 18). Admission is competitive and often includes an interview.', 'হ্যাঁ, China-র university high school পাশ করা student-দের ভর্তি নেয়। উদাহরণ: Zhejiang University (২৫-এর কম) আর Tsinghua University (অন্তত ১৮)। ভর্তি প্রতিযোগিতামূলক, প্রায়ই interview-সহ।')], [CN_ZJU_UG, CN_TSINGHUA_ELIG]),
    qa('cost', b('How much does it cost to study in China?', 'China-তে পড়াশোনার খরচ কত?'), [b('No single national figure: tuition and accommodation are set by each university (example: one Zhejiang University English-taught bachelor\'s at CNY 65,000/year plus CNY 800 insurance). Self-funded X1 applicants must show at least USD 2,500 per year of study — a visa minimum, not a budget. A Chinese-taught example (Harbin Institute of Technology) is CNY 20,000/year tuition plus CNY 800-1,000/month accommodation; the CSC scholarship, if awarded, covers tuition, accommodation, insurance and a stipend of CNY 2,500/3,000/3,500 a month by level in 2027 university guides, but budget your flight yourself unless the award says otherwise.', 'একটিমাত্র জাতীয় অঙ্ক নেই: tuition আর থাকার খরচ প্রতিটি university ঠিক করে (উদাহরণ: Zhejiang University-র একটি ইংরেজি-মাধ্যম bachelor\'s বছরে CNY 65,000, সঙ্গে insurance CNY 800)। নিজের খরচে X1 আবেদনে পড়ার প্রতি বছরে অন্তত USD 2,500 দেখাতে হয় — এটা visa-র minimum, বাজেট নয়। Chinese-মাধ্যমের একটি উদাহরণ (Harbin Institute of Technology) বছরে CNY 20,000 tuition আর মাসে CNY 800-1,000 থাকা; CSC scholarship পেলে tuition, থাকা, insurance আর ২০২৭ university guide অনুযায়ী level অনুযায়ী মাসে CNY 2,500/3,000/3,500 stipend পাওয়া যায়, কিন্তু award-এ অন্যথা না থাকলে বিমানভাড়া নিজের ধরে বাজেট করুন।')], [CN_EMB_VISA, CN_EMB_CSC_2027, CN_ZJU_ZIBS, CN_HIT_UG, CN_HAINNU_CSC_A], { status: 'partly-verified' }),
    qa('ielts', b('Do you need HSK or IELTS for China?', 'China-তে HSK লাগবে নাকি IELTS?'), [b('HSK for Chinese-taught programs (Zhejiang University example: HSK Level 5, at least 180); an English test for English-taught programs (example: IELTS 6.5). Levels are set by each university and program.', 'Chinese-মাধ্যম program-এ HSK (Zhejiang University-র উদাহরণ: HSK Level 5, অন্তত ১৮০); ইংরেজি-মাধ্যম program-এ English test (উদাহরণ: IELTS ৬.৫)। Level প্রতিটি university আর program ঠিক করে।')], [CN_ZJU_UG, CN_ZJU_ZIBS]),
    qa('visa', b('What do you need for the Chinese student visa?', 'China-র student visa-র জন্য কী কী লাগে?'), [b('An X1 visa (study over 180 days): the JW201 form for scholarship students or JW202 for self-paying students (Shandong University), the original admission letter, and scholarship proof or a bank statement of at least USD 2,500 a year. Apply online at visaforchina.cn, then submit the passport and fingerprints at the Visa Center in Dhaka; regular processing is about 4 working days and the single-entry Embassy fee on a Bangladesh passport is BDT 2,400 until 31 December 2026; the Visa Center service charge is extra and unverified here — ask dhakacenter@visaforchina.org for the written total before paying.', 'X1 visa (১৮০ দিনের বেশি পড়া): scholarship student-দের JW201 বা নিজের খরচে পড়লে JW202 form (Shandong University), ভর্তির চিঠির মূল কপি, আর scholarship-এর প্রমাণ বা বছরে অন্তত USD 2,500-এর bank statement। visaforchina.cn-এ online আবেদন, তারপর ঢাকার Visa Center-এ passport আর আঙুলের ছাপ; সাধারণ process-এ প্রায় ৪ কর্মদিবস, আর Bangladesh-এর passport-এ single-entry Embassy fee ৩১ December ২০২৬ পর্যন্ত ২,৪০০ টাকা; Visa Center-এর service charge বাড়তি আর এখানে যাচাই হয়নি — টাকা দেওয়ার আগে dhakacenter@visaforchina.org-এ লিখিত মোট অঙ্ক চান।')], [CN_EMB_VISA, CN_EMB_VISA_FEE, CN_SDU_JW, CN_EMB_CONTACT]),
    qa('work', b('Can you work while studying in China?', 'China-তে পড়ার পাশাপাশি কাজ করা যায়?'), [b('Only work-study or internships approved by your university, with off-campus work annotated on your residence permit. In principle at most 8 hours a week and 40 hours a month in term time (16/80 in vacations); off-campus work-study is for students at the school for more than one year. Otherwise off-campus work is not allowed.', 'শুধু university-অনুমোদিত work-study বা internship, campus-এর বাইরের কাজ residence permit-এ উল্লেখসহ। নীতিগতভাবে ক্লাস চলাকালে সপ্তাহে সর্বোচ্চ ৮ ঘণ্টা ও মাসে ৪০ ঘণ্টা (ছুটিতে ১৬/৮০); campus-এর বাইরের work-study এক বছরের বেশি সময় প্রতিষ্ঠানে পড়া student-দের জন্য। অন্যথায় campus-এর বাইরে কাজ করা যায় না।')], [CN_BJ_RP_WORK, CN_XYPI_WORK], { status: 'partly-verified' }),
    qa('scholarships', b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'), [b("Yes: the Chinese Government Scholarship 2027/2028 (Type A, through the Embassy) is open to Bangladeshi students for bachelor's, master's, doctoral, General Scholar and Senior Scholar programs — apply at campuschina.org by 10 January 2027. Universities also recruit directly under Type B with their own deadlines (Zhejiang University example: 31 December 2026, agency number 10335). 2027 university guides list a stipend of CNY 2,500/3,000/3,500 a month by level; airfare is disputed between sources, so budget it yourself unless the award says otherwise. It is competitive — 55 Bangladeshi students received it for 2023-2024, and no 2027/2028 quota or Type A agency number is published in the Embassy notice: email the Cultural Section (dhaka@chinaculture.org) for the number in writing and do not copy one from an unofficial site.", "হ্যাঁ: Chinese Government Scholarship ২০২৭/২০২৮ (Type A, Embassy-র মাধ্যমে) Bangladesh-এর student-দের bachelor's, master's, doctoral, General Scholar আর Senior Scholar program-এর জন্য খোলা — campuschina.org-এ ১০ January ২০২৭-এর মধ্যে আবেদন করুন। University-গুলো Type B-তে নিজেদের শেষ তারিখে সরাসরিও নেয় (Zhejiang University-র উদাহরণ: ৩১ December ২০২৬, agency number 10335)। ২০২৭ university guide অনুযায়ী level অনুযায়ী মাসে CNY 2,500/3,000/3,500 stipend; বিমানভাড়ায় সোর্সে দ্বিমত, তাই award-এ অন্যথা না থাকলে নিজের ধরে বাজেট করুন। এটা প্রতিযোগিতামূলক — ২০২৩-২০২৪-এ ৫৫ জন Bangladesh-এর student পেয়েছিলেন, আর Embassy-র notice-এ ২০২৭/২০২৮-এর quota বা Type A agency number দেওয়া নেই: Cultural Section-এ (dhaka@chinaculture.org) email করে লিখিতভাবে number চান, বেসরকারি site থেকে নকল করবেন না।")], [CN_EMB_CSC_2027, CN_ZJU_CSC_B, CN_EMB_CSC_2023, CN_HAINNU_CSC_A, CN_EMB_CONTACT]),
    qa('after', b('Can you stay and work in China after your studies?', 'পড়া শেষে China-তে থাকা বা কাজ করা যায় কি?'), [b('No general job-seeker stay was verified: a study residence permit gives no work rights, so you need a new basis such as a work permit with an employer, further study, or the narrow innovation/entrepreneurship residence permit (2-5 years) for outstanding graduates of well-established Chinese universities under the 2019 Twelve Measures.', 'সাধারণভাবে চাকরি খোঁজার জন্য থেকে যাওয়ার নিয়ম যাচাই হয়নি: পড়ার residence permit কাজের অধিকার দেয় না, তাই নতুন ভিত্তি লাগবে — employer-সহ work permit, আরও পড়া, বা ২০১৯-এর Twelve Measures অনুযায়ী স্বনামধন্য Chinese university-র মেধাবী graduate-দের সংকীর্ণ উদ্ভাবন/উদ্যোক্তা residence permit (২-৫ বছর)।')], [CN_BJ_RP_WORK, CN_BJ_NIA12], { status: 'partly-verified' }),
    qa('residence', b('What must you do after arriving?', 'পৌঁছানোর পরে কী করতে হবে?'), [b('Get a residence permit from the local Exit-Entry Administration within 30 days (fee CNY 400–1,000 by validity); complete the medical examination or verification — Beijing guidance says within 15 days of entry, and an overseas Physical Examination Record for Foreigner is valid for six months — and buy the Chinese medical insurance your university requires at registration.', 'পৌঁছানোর ৩০ দিনের মধ্যে স্থানীয় Exit-Entry Administration থেকে residence permit নিন (fee মেয়াদ অনুযায়ী CNY 400–1,000); স্বাস্থ্য পরীক্ষা বা verification শেষ করুন — Beijing-এর নির্দেশনা অনুযায়ী পৌঁছানোর ১৫ দিনের মধ্যে, আর বিদেশে করা Physical Examination Record for Foreigner ছয় মাস বৈধ — আর registration-এ university যে China-র medical insurance চায় তা কিনুন।')], [CN_BJ_VISA, CN_BJ_RP_WORK, CN_BJ_MEDICAL, CN_BJ_RP_FEE], { status: 'partly-verified' }),
    qa('documents', b('Which documents are needed?', 'কী কী documents লাগে?'), [b('Before admission (university): passport, certificates and transcripts, HSK or English test, and for graduate programs a study or research plan and a supervisor\'s provisional acceptance. After admission (visa): admission letter, JW201/JW202 form, scholarship proof or bank statement, Visa Center submission. Then the residence permit and insurance in China. Scholarship documents are separate.', 'ভর্তির আগে (university): passport, সনদ আর transcript, HSK বা English test, আর graduate program-এ study বা research plan ও supervisor-এর প্রাথমিক সম্মতি। ভর্তির পরে (visa): ভর্তির চিঠি, JW201/JW202 form, scholarship-এর প্রমাণ বা bank statement, Visa Center-এ জমা। তারপর China-তে residence permit আর insurance। Scholarship-এর document আলাদা।')], [CN_ZJU_UG, CN_ZJU_MA, CN_EMB_VISA, CN_EMB_CSC]),
    qa('masters', b("What do you need for a Master's?", "Master's-এ কী লাগে?"), [b("Example (Zhejiang University): a bachelor's degree, under 35 (flexible), a language certificate, a 1,500-word study plan and a supervisor's provisional acceptance; programs take 2–3 years.", "উদাহরণ (Zhejiang University): bachelor's degree, ৩৫-এর কম (শিথিলযোগ্য), ভাষার সনদ, ১,৫০০ শব্দের study plan আর supervisor-এর প্রাথমিক সম্মতি; program ২–৩ বছরের।")], [CN_ZJU_MA]),
    qa('phd', b('What do you need for a PhD?', 'PhD-তে কী লাগে?'), [b("Example (Zhejiang University): a master's degree, under 40 (flexible), a 1,500-word research plan and a supervisor's provisional acceptance; programs take 3–4 years.", "উদাহরণ (Zhejiang University): master's degree, ৪০-এর কম (শিথিলযোগ্য), ১,৫০০ শব্দের research plan আর supervisor-এর প্রাথমিক সম্মতি; program ৩–৪ বছরের।")], [CN_ZJU_PHD]),
    qa('universities', b('Which universities are there?', 'কোন কোন university আছে?'), [b('Examples on each degree page — Fudan University, Peking University, Shanghai Jiao Tong University, Tsinghua University and Zhejiang University — are listed alphabetically, not ordered by quality.', 'প্রতিটি degree page-এ উদাহরণ — Fudan University, Peking University, Shanghai Jiao Tong University, Tsinghua University আর Zhejiang University — বর্ণানুক্রমে, মান অনুযায়ী সাজানো নয়।')], [CN_ZJU_UG]),
    qa('bangladesh', b('What should a Bangladeshi student know?', 'Bangladesh-এর student-দের কী জানা দরকার?'), [
      b('Verified for Bangladesh: visa applications go online through visaforchina.cn with a preliminary review, a possible in-person interview at the Embassy, and passport submission at the Visa Center; self-funded X1 applicants show at least USD 2,500 a year; the Embassy has authorised no exclusive agency; the CSC Type A scholarship is open to Bangladeshi students. Other Bangladesh-specific requirements: not verified yet.', 'Bangladesh-এর জন্য যাচাই করা: visa-র আবেদন online-এ visaforchina.cn-এ, প্রাথমিক পর্যালোচনা, Embassy-তে সম্ভাব্য সশরীরে interview আর Visa Center-এ passport জমাসহ; নিজের খরচে X1 আবেদনে বছরে অন্তত USD 2,500 দেখাতে হয়; Embassy কোনো একমাত্র agency অনুমোদন করেনি; CSC Type A scholarship Bangladesh-এর student-দের জন্য খোলা। অন্যান্য Bangladesh-নির্দিষ্ট শর্ত: এখনো যাচাই হয়নি।'),
    ], [CN_EMB_VISA, CN_EMB_CSC]),
  ],
  life: [
    qa('health', b('How does healthcare work?', 'চিকিৎসা ব্যবস্থা কেমন?'), [b('Through the comprehensive medical insurance your university requires at registration. What it covers and costs is not verified here.', 'Registration-এ university যে comprehensive medical insurance চায়, তার মাধ্যমে। কী কভার করে আর খরচ কত, এখানে যাচাই হয়নি।')], [CN_ZJU_MA], { status: 'partly-verified' }),
  ],
  documents: CN_DOCUMENTS,
  degrees: { bachelors: BACHELORS, masters: MASTERS, phd: PHD },
  factors: [
    { id: 'public-tuition', kind: 'fact', status: 'partly-verified', value: { min: 65000, unit: 'CNY/year', text: b('No national figure; one verified example — Zhejiang University English-taught BA: CNY 65,000/year.', 'জাতীয় অঙ্ক নেই; একটি যাচাই করা উদাহরণ — Zhejiang University-র ইংরেজি-মাধ্যম BA: বছরে CNY 65,000।') }, source: CN_ZJU_ZIBS },
    { id: 'funds-to-show', kind: 'fact', status: 'verified', value: { min: 2500, unit: 'USD/year', text: b('Self-funded X1 applicants: a bank statement of at least USD 2,500 per year of study (Embassy in Bangladesh).', 'নিজের খরচে X1: পড়ার প্রতি বছরে অন্তত USD 2,500-এর bank statement (ঢাকার Embassy)।') }, source: CN_EMB_VISA },
    { id: 'living-cost', kind: 'estimate', status: 'not-verified' },
    { id: 'work-during-study', kind: 'fact', status: 'verified', value: { unit: 'hours/week', text: b('Work-study only with university approval (off-campus annotated on the residence permit); in principle max 8 hours/week and 40/month in term, 16/80 in vacations.', 'Work-study শুধু university-র অনুমোদনে (campus-এর বাইরে residence permit-এ উল্লেখসহ); নীতিগতভাবে ক্লাস চলাকালে সপ্তাহে সর্বোচ্চ ৮ ঘণ্টা ও মাসে ৪০, ছুটিতে ১৬/৮০।') }, source: CN_XYPI_WORK },
    { id: 'post-study-stay', kind: 'fact', status: 'partly-verified', value: { unit: 'years', text: b('No general job-seeker stay verified; outstanding graduates of well-established Chinese universities in innovation/entrepreneurship may apply for a 2-5 year residence permit (2019 Twelve Measures).', 'সাধারণভাবে চাকরি খোঁজার জন্য থাকার নিয়ম যাচাই হয়নি; স্বনামধন্য Chinese university-র মেধাবী graduate উদ্ভাবন/উদ্যোক্তা কাজে ২-৫ বছর মেয়াদি residence permit-এর আবেদন করতে পারেন (২০১৯-এর Twelve Measures)।') }, source: CN_BJ_NIA12 },
    { id: 'english-programs', kind: 'fact', status: 'verified', value: { unit: 'programs', text: b('Mostly Chinese-taught (HSK needed); some English-taught programs.', 'বেশিরভাগ Chinese-মাধ্যম (HSK লাগে); কিছু ইংরেজি-মাধ্যম program।') }, source: CN_ZJU_UG },
    { id: 'visa-fee', kind: 'fact', status: 'partly-verified', value: { min: 2400, unit: 'BDT', text: b('Single entry, Bangladesh passport: BDT 2,400 regular until 31 December 2026; Visa Center service charge extra, amount not verified.', 'Single entry, Bangladesh-এর passport: সাধারণ ২,৪০০ টাকা, ৩১ December ২০২৬ পর্যন্ত; Visa Center-এর service charge বাড়তি, অঙ্ক যাচাই হয়নি।') }, source: CN_EMB_VISA_FEE },
  ],
};
