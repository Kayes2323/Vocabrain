import type { Bilingual, SourceRef } from '@/lib/models';
import type { CountryGuide, DegreeGuide, GuideAnswer, GuideCost, GuideDocument, GuideKind, GuideStatus } from '@/lib/abroad/guides';
import {
  US_CPT,
  US_DS_FR,
  US_EDUSA_GRAD_FUNDS,
  US_EDUSA_UG_APPLY,
  US_EMBASSY_EDUSA,
  US_FEES,
  US_FULBRIGHT_BD,
  US_FUNDS,
  US_DEPENDENTS,
  US_EDUSA_CC_TESTS,
  US_EDUSA_IEP,
  US_EDUSA_UG_TESTS,
  US_EMBASSY_VISAS,
  US_GATECH_GRAD,
  US_I539,
  US_I765_FEE,
  US_INTEGRITY,
  US_INTERVIEW_WAIVER,
  US_OPT,
  US_PSU_BD,
  US_READ,
  US_RECIPROCITY_BD,
  US_SEVIS_FEE,
  US_SITS_365,
  US_SITS_ELT,
  US_SITS_I20,
  US_SITS_MAINTAIN,
  US_SOCIAL_VETTING,
  US_STEM_OPT,
  US_SYRACUSE_GRAD,
  US_TRAINING,
  US_TXST_BD,
  US_UCSD_INTL,
  US_UNR_GRAD,
  US_VISA,
  US_WAIT_TIMES,
  US_WORK,
} from './us-sources';

/**
 * United States reading guide, researched on its own from U.S. official
 * sources (Department of State, U.S. Embassy Dhaka / EducationUSA, DHS Study
 * in the States, ICE, USCIS, the Federal Register and university pages).
 * Nothing is taken from another country's guide. Amounts stay in U.S. dollars
 * and are never converted. Admission rules, deadlines and costs are set by
 * each university, so the guide keeps national (visa) rules apart from
 * university examples.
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
  'There is no single national admission system in the United States: each university sets its own requirements, test scores and deadlines. Always check the official page of the university and program you apply to.',
  'United States-এ কোনো একক জাতীয় ভর্তি ব্যবস্থা নেই: প্রতিটি university নিজের শর্ত, test score আর শেষ তারিখ ঠিক করে। যে university আর program-এ আবেদন করবেন, তার official page অবশ্যই দেখে নিন।',
);

const NEW_RULE = b(
  'The current rule in one sentence: you are admitted for duration of status (D/S) — you may stay while you maintain F-1 status, study full time in your I-20 program (or authorised OPT), and depart within 60 days after your program/OPT ends, with no four-year cap.',
  'এখনকার নিয়ম এক বাক্যে: আপনার থাকার অনুমতি duration of status (D/S) অনুযায়ী — F-1 status বজায় রেখে I-20-এর program-এ full-time পড়লে (বা অনুমোদিত OPT করলে) থাকা যায়, আর program/OPT শেষে ৬০ দিনের মধ্যে দেশ ছাড়তে হয়; চার বছরের কোনো সীমা নেই।',
);

// ------------------------------------------------------------------ shared answers

const visa = (id: string) =>
  qa(
    id,
    b('What do you need for the F-1 student visa?', 'F-1 student visa-র জন্য কী কী লাগে?'),
    [
      b(
        'First you need admission to a school certified by the Student and Exchange Visitor Program (SEVP). The school then issues your Form I-20 and registers you in SEVIS. You pay the I-901 SEVIS fee ($350) before the interview, complete the online DS-160 form with a photo, pay the $185 visa application fee, and attend a visa interview.',
        'প্রথমে Student and Exchange Visitor Program (SEVP)-স্বীকৃত একটি school-এ ভর্তি লাগবে। তারপর school আপনার Form I-20 দেয় আর SEVIS-এ আপনাকে নিবন্ধন করে। Interview-এর আগে I-901 SEVIS fee ($350) দিতে হয়, ছবিসহ online DS-160 form পূরণ করতে হয়, $185 visa application fee দিতে হয়, তারপর visa interview।',
      ),
      b(
        'Step by step, in order: 1) Admission to an SEVP-certified school (with financial evidence). 2) Form I-20 from the school — check the program start date on it. 3) Pay the $350 I-901 SEVIS fee (you need the SEVIS ID and school code from the I-20; pay before the interview/entry). 4) Complete the online DS-160 with a photo and print the confirmation. 5) Pay the $185 visa application fee as the Embassy instructs (before the interview if required). 6) Book the interview appointment and set social media profiles to public. 7) Attend the interview with your I-20 and documents. 8) If the visa is issued, enter the United States no earlier than 30 days before the program start date. The State Department notes the order of steps can vary by Embassy or Consulate, so follow the Dhaka instructions.',
        'ধাপে ধাপে, এই ক্রমে: ১) SEVP-স্বীকৃত school-এ ভর্তি (আর্থিক প্রমাণসহ)। ২) School থেকে Form I-20 — এতে লেখা program start date দেখুন। ৩) $350 I-901 SEVIS fee দিন (I-20-এর SEVIS ID আর school code লাগবে; interview/প্রবেশের আগে দিন)। ৪) ছবিসহ online DS-160 পূরণ করে confirmation ছাপুন। ৫) Embassy-র নির্দেশমতো $185 visa application fee দিন (লাগলে interview-এর আগে)। ৬) Interview appointment বুক করুন আর social media profile public করুন। ৭) I-20 আর document নিয়ে interview দিন। ৮) Visa পেলে program start date-এর ৩০ দিনের বেশি আগে নয় এমন সময়ে United States-এ ঢুকুন। State Department বলে ধাপের ক্রম Embassy/Consulate অনুযায়ী বদলাতে পারে, তাই ঢাকার নির্দেশ মানুন।',
      ),
      b(
        'Can you book the appointment before the I-20? Plan on no: the U.S. Embassy in Dhaka says you must have the I-20 before you apply for a visa, the State Department says you may apply after you receive the I-20 and register in SEVIS, and the SEVIS fee itself needs information from the I-20. The official pages checked do not say the Dhaka scheduling system lets you book before the I-20, so do not pay fees or make plans assuming an earlier booking — get the I-20 first, then move through steps 3–6 without delay.',
        'I-20-এর আগে appointment বুক করা যাবে? ধরে নিন, না: ঢাকার U.S. Embassy বলে visa-র আবেদনের আগে I-20 থাকতেই হবে, State Department বলে I-20 পেয়ে SEVIS-এ নিবন্ধনের পরে আবেদন করা যায়, আর SEVIS fee দিতেই I-20-এর তথ্য লাগে। দেখা official page-গুলোতে ঢাকার scheduling system I-20-এর আগে বুক করতে দেয় কিনা তা বলা নেই, তাই আগাম বুকিং ধরে fee দেবেন না বা পরিকল্পনা করবেন না — আগে I-20 নিন, তারপর দেরি না করে ৩–৬ ধাপ শেষ করুন।',
      ),
      b(
        'Timing, counting backwards: Dhaka\'s next available F/M/J appointment was 3.5 months away in the 24 November 2026 table (updated monthly, new slots released regularly, not a guarantee). So aim to have your I-20 in hand well over 3.5 months before your program start date — earlier is safer, because admission and the I-20 take time and a case can need further administrative processing after the interview. A new student visa can be issued up to 365 days before the program starts (the old 120-day limit was replaced in February 2023), but entry is still no more than 30 days before the start date, so an early interview does not mean early entry. If your I-20 arrives less than about 3.5 months before the start date, contact the university/DSO at once about your options for the start date instead of assuming a slot will appear.',
        'সময়ের হিসাব পেছন থেকে করুন: ২৪ November ২০২৬-এর table-এ ঢাকায় F/M/J পরের appointment ছিল ৩.৫ মাসে (মাসে মাসে হালনাগাদ হয়, নতুন slot নিয়মিত ছাড়া হয়, নিশ্চয়তা নয়)। তাই program start date-এর ৩.৫ মাসের বেশ আগেই I-20 হাতে পাওয়ার লক্ষ্য রাখুন — যত আগে, তত নিরাপদ, কারণ ভর্তি আর I-20-তে সময় লাগে এবং interview-এর পরে বাড়তি administrative processing-ও লাগতে পারে। নতুন student-এর visa program শুরুর ৩৬৫ দিন আগে পর্যন্ত দেওয়া যায় (পুরনো ১২০ দিনের সীমা February ২০২৩-এ বদলেছে), কিন্তু ঢোকা যায় শুরুর সর্বোচ্চ ৩০ দিন আগে, তাই আগাম interview মানেই আগাম প্রবেশ নয়। I-20 যদি start date-এর প্রায় ৩.৫ মাসের কম সময় আগে আসে, slot মিলবেই ধরে না নিয়ে start date নিয়ে আপনার বিকল্প সম্পর্কে সঙ্গে সঙ্গে university/DSO-র সঙ্গে যোগাযোগ করুন।',
      ),
      b(
        'Apply at the U.S. Embassy or Consulate in the country where you live — applying elsewhere may be more difficult. Interviews are generally required. Bring your passport (valid at least six months beyond your stay), the DS-160 confirmation, the fee receipt and your I-20; the officer may also ask for transcripts, test scores, proof of how you will pay all costs, and evidence that you intend to leave the United States after your studies.',
        'যে দেশে থাকেন, সেই দেশের U.S. Embassy বা Consulate-এ আবেদন করুন — অন্য দেশে আবেদন করা কঠিন হতে পারে। সাধারণত interview বাধ্যতামূলক। সঙ্গে নিন passport (থাকার সময়ের পরেও অন্তত ছয় মাস মেয়াদ), DS-160 confirmation, fee-র রসিদ আর I-20; officer transcript, test score, সব খরচ কীভাবে দেবেন তার প্রমাণ, আর পড়া শেষে United States ছেড়ে যাওয়ার ইচ্ছার প্রমাণও চাইতে পারেন।',
      ),
      b(
        'A new student\'s visa can be issued up to 365 days before the program start date, but you may enter the United States no more than 30 days before it. For Bangladeshi citizens the F-1 visa has no issuance fee and is multiple-entry, valid up to 60 months.',
        'নতুন student-এর visa program শুরুর ৩৬৫ দিন আগে পর্যন্ত দেওয়া যায়, কিন্তু United States-এ ঢোকা যায় শুরুর সর্বোচ্চ ৩০ দিন আগে। Bangladesh-এর নাগরিকদের F-1 visa-য় কোনো issuance fee নেই, আর এটা multiple-entry, সর্বোচ্চ ৬০ মাস মেয়াদি। মনে রাখুন: visa-র মেয়াদ আর United States-এ থাকার অনুমতি এক নয় — থাকার অনুমতি D/S নিয়মে status বজায় রাখার উপর নির্ভর করে।',
      ),
      b(
        'Interview waiver does not cover F-1: since 1 October 2025 almost all nonimmigrant applicants must attend an in-person interview; the waiver list covers only certain diplomatic/official categories and some B and H-2A renewals. At Dhaka, the State Department table last updated 24 November 2026 showed the next available F/M/J interview appointment at 3.5 months (months counted in 30-day steps; new slots are released regularly and this is not a guarantee). Also, F-1 and F-2 applicants are under online-presence (social media) vetting: set all social media profiles to "public" as instructed.',
        'Interview waiver F-1-এর জন্য নয়: ১ October ২০২৫ থেকে প্রায় সব nonimmigrant আবেদনকারীকে সশরীরে interview দিতে হয়; waiver-এর তালিকায় শুধু কিছু diplomatic/official শ্রেণি আর কিছু B ও H-2A renewal আছে। ঢাকায় State Department-এর ২৪ November ২০২৬-এ হালনাগাদ table-এ F/M/J interview-এর পরের খালি appointment ছিল ৩.৫ মাসে (মাস ৩০ দিন করে গণনা; নতুন slot নিয়মিত ছাড়া হয়, এটা নিশ্চয়তা নয়)। এছাড়া F-1 ও F-2 আবেদনকারীদের online presence (social media) যাচাই হয়: নির্দেশমতো সব social media profile "public" করে রাখুন।',
      ),
      b(
        'New fee warning (partly verified): the 2025 law (One Big Beautiful Bill) created a Visa Integrity Fee of at least $250, payable when a nonimmigrant visa is issued. But DHS said in July 2025 it needs cross-agency coordination and would be implemented in a future publication, and the State Department fee schedule read for this guide lists the $185 application fee with no integrity-fee line. So do not pay $250 to anyone yet; budget $185 + $350 SEVIS now, keep at least $250 aside in case collection starts, and check the official fee page before your interview. You now: as soon as you have the I-20, pay SEVIS, submit DS-160, book the Dhaka interview early because of the wait, and make your social profiles public.',
        'নতুন ফি-র সতর্কতা (আংশিক যাচাই): ২০২৫-এর আইনে (One Big Beautiful Bill) অন্তত $250 Visa Integrity Fee তৈরি হয়েছে, nonimmigrant visa দেওয়ার সময় দেওয়ার কথা। কিন্তু DHS July ২০২৫-এ বলেছে এতে একাধিক সংস্থার সমন্বয় লাগবে এবং ভবিষ্যতের প্রকাশনায় কার্যকর করা হবে; এই guide-এর জন্য পড়া State Department-এর fee schedule-এ $185 application fee আছে, integrity fee-র কোনো লাইন নেই। তাই এখন কাউকে $250 দেবেন না; আপাতত $185 + $350 SEVIS ধরুন, আদায় শুরু হলে লাগতে পারে বলে অন্তত $250 আলাদা রাখুন, আর interview-এর আগে official fee page দেখে নিন। আপনি এখন কী করবেন: I-20 পেলেই SEVIS fee দিন, DS-160 জমা দিন, অপেক্ষার কারণে ঢাকার interview আগেভাগে বুক করুন, আর social profile public করুন।',
      ),
    ],
    [US_VISA, US_SEVIS_FEE, US_FEES, US_RECIPROCITY_BD, US_INTERVIEW_WAIVER, US_WAIT_TIMES, US_SOCIAL_VETTING, US_INTEGRITY, US_SITS_I20, US_SITS_365, US_EMBASSY_EDUSA, US_EMBASSY_VISAS],
    { allDegrees: true },
  );

const stay = (id: string) =>
  qa(
    id,
    b('How long can you stay, and what changed in 2026?', 'কত দিন থাকা যায়, আর ২০২৬-এ কী বদলেছে?'),
    [
      NEW_RULE,
      b(
        'Brief history, so old news does not confuse you: on 17 July 2026 DHS published a final rule to replace D/S from 15 September 2026 with a fixed period (program length, up to four years, departure in 30 days, limits on changing major/level/school, USCIS extension of stay for more time). On 16 November 2026 a U.S. federal court vacated (cancelled) that rule, and USCIS is not accepting the 15 September 2026 editions of Forms I-539/I-765. So the 30-day departure and four-year cap are not in force.',
        'সংক্ষেপে ইতিহাস, যাতে পুরনো খবর বিভ্রান্ত না করে: DHS ১৭ July ২০২৬-এ final rule দিয়েছিল — ১৫ September ২০২৬ থেকে D/S-এর বদলে নির্দিষ্ট সময় (program-এর সময়কাল, সর্বোচ্চ চার বছর, ৩০ দিনে দেশ ছাড়া, major/level/school বদলে সীমা, বেশি সময়ে USCIS extension of stay)। ১৬ November ২০২৬-এ U.S.-এর federal court সেই নিয়ম vacate (বাতিল) করেছে, আর USCIS Form I-539/I-765-এর ১৫ September ২০২৬ সংস্করণ নিচ্ছে না। তাই ৩০ দিনে দেশ ছাড়া আর চার বছরের সীমা কার্যকর নয়।',
      ),
      b(
        'What if there is an appeal? Honest uncertainty: USCIS says only that DHS strongly disagrees and is contemplating next steps. The official pages checked on 14 December 2026 do not say whether an appeal has been filed, whether a stay is in place, or — if the fixed-period rule ever returned — from what date and how students already studying would be treated. Nobody can promise you that transition today; do not plan around the 30-day rule, and do not assume D/S can never change.',
        'Appeal হলে কী হবে? সৎ অনিশ্চয়তা: USCIS শুধু বলেছে DHS জোরালোভাবে একমত নয় এবং পরের পদক্ষেপ ভাবছে। ১৪ December ২০২৬-এ দেখা official page-গুলোতে appeal দায়ের হয়েছে কিনা, stay আছে কিনা, বা নির্দিষ্ট-সময়ের নিয়ম কখনো ফিরলে কোন তারিখ থেকে আর তখন যারা পড়ছেন তাঁদের ক্ষেত্রে কী হবে — তা বলা নেই। আজ কেউ সেই রূপান্তরের নিশ্চয়তা দিতে পারবে না; ৩০ দিনের নিয়ম ধরে পরিকল্পনা করবেন না, আবার D/S কখনো বদলাবে না তাও ধরে নেবেন না।',
      ),
      b(
        'You now: after entry check your I-94 record (it should show D/S), study full time and keep your passport and I-20 valid. Your DSO (your school\'s designated official) is the first person to contact: ask before changing major, transferring, dropping below full time or travelling, and if you need more time, request a program extension in SEVIS before the I-20 program end date — under D/S you do not file a USCIS extension of stay (Form I-539) just to finish your program or do OPT. If the rule changes, your DSO is who must tell you what it means for your record.',
        'আপনি এখন কী করবেন: প্রবেশের পরে I-94 record দেখুন (D/S লেখা থাকার কথা), full-time পড়ুন আর passport ও I-20 বৈধ রাখুন। DSO (আপনার school-এর designated official) হলেন প্রথম যোগাযোগের মানুষ: major বদল, transfer, full-time-এর কম course বা ভ্রমণের আগে তাঁকে জিজ্ঞেস করুন, আর বেশি সময় লাগলে I-20-এর program end date-এর আগেই SEVIS-এ program extension চান — D/S-এ শুধু program শেষ করা বা OPT-র জন্য USCIS-এ extension of stay (Form I-539) দিতে হয় না। নিয়ম বদলালে আপনার record-এর জন্য তার মানে কী, তা DSO-ই জানাবেন।',
      ),
    ],
    [US_I539, US_VISA, US_DS_FR, US_SITS_MAINTAIN],
    {
      allDegrees: true,
      discrepancy: b(
        'Some DHS Study in the States pages about the final rule still describe the fixed-period system as if it were coming into force; the USCIS alert of November 2026 says a court vacated the rule on 16 November 2026 and USCIS is not accepting the 15 September 2026 editions of Forms I-539/I-765. Follow the USCIS alert and your DSO, not the older rule pages.',
        'DHS-এর Study in the States-এর final rule নিয়ে কিছু page-এ এখনো নির্দিষ্ট-সময়ের ব্যবস্থা কার্যকর হচ্ছে এমনভাবে লেখা; অথচ USCIS-এর November ২০২৬-এর alert বলে ১৬ November ২০২৬-এ আদালত নিয়মটি বাতিল করেছে এবং USCIS Form I-539/I-765-এর ১৫ September ২০২৬ সংস্করণ নিচ্ছে না। পুরনো rule page নয়, USCIS alert আর আপনার DSO-র কথা মানুন।',
      ),
    },
  );

const family = (id: string) =>
  qa(
    id,
    b('Can your spouse and children come with you (F-2)?', 'স্বামী/স্ত্রী ও সন্তান সঙ্গে আসতে পারবেন কি (F-2)?'),
    [
      b(
        'Yes: your spouse and unmarried minor children may apply for F-2 visas. Each needs their own Form I-20 from your school and proof of relationship; they do not pay the SEVIS fee, but each visa applicant pays the $185 application fee and generally attends an interview, with social media profiles public. You must show extra money for their living costs on the I-20.',
        'হ্যাঁ: আপনার স্বামী/স্ত্রী ও অবিবাহিত নাবালক সন্তান F-2 visa-র আবেদন করতে পারবেন। প্রত্যেকের জন্য আপনার school থেকে আলাদা Form I-20 আর সম্পর্কের প্রমাণ লাগবে; তাঁদের SEVIS fee লাগে না, কিন্তু প্রত্যেক visa আবেদনকারীর $185 application fee লাগে এবং সাধারণত interview দিতে হয়, social media profile public রেখে। I-20-তে তাঁদের থাকার খরচের বাড়তি টাকাও দেখাতে হবে।',
      ),
      b(
        'F-2 limits are strict: they may not work at all and are not eligible for a Social Security number. An adult F-2 may study only part time (less than a full course) at an SEVP-certified school; full-time study needs a change of status to F-1 first. Minor children may attend school full time. Their status lasts only while you maintain F-1 status, including authorised OPT. You now: tell your DSO early if family will come, so their I-20s and the extra funds are ready before the interview.',
        'F-2-এর সীমা কঠিন: তাঁরা একদমই কাজ করতে পারবেন না, Social Security number-ও পাবেন না। প্রাপ্তবয়স্ক F-2 SEVP-স্বীকৃত school-এ শুধু part-time (full course-এর কম) পড়তে পারবেন; full-time পড়তে আগে F-1-এ status বদলাতে হবে। নাবালক সন্তান full-time school-এ পড়তে পারবে। আপনি F-1 status বজায় রাখলেই (অনুমোদিত OPT-সহ) তাঁদের status থাকবে। আপনি এখন কী করবেন: পরিবার এলে আগেভাগে DSO-কে জানান, যাতে interview-এর আগেই তাঁদের I-20 আর বাড়তি টাকার প্রমাণ তৈরি থাকে।',
      ),
    ],
    [US_VISA, US_DEPENDENTS, US_FEES, US_SOCIAL_VETTING],
    { allDegrees: true },
  );

const funds = (id: string) =>
  qa(
    id,
    b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'),
    [
      b(
        'There is no single national amount. You must show that you or a sponsor can cover tuition and living expenses for the period of study, and the school collects this evidence before issuing your I-20 — the amount is written on the I-20. Accepted evidence includes family bank statements, sponsor documents, financial aid or scholarship letters, and an employer letter showing annual salary.',
        'একক জাতীয় কোনো অঙ্ক নেই। দেখাতে হবে যে আপনি বা আপনার sponsor পড়াশোনার সময়ের tuition আর থাকার খরচ দিতে পারবেন; I-20 দেওয়ার আগে school এই প্রমাণ নেয় — অঙ্কটা I-20-তে লেখা থাকে। গ্রহণযোগ্য প্রমাণ: পরিবারের bank statement, sponsor-এর document, financial aid বা scholarship-এর চিঠি, আর বার্ষিক বেতনসহ নিয়োগকর্তার চিঠি।',
      ),
      b(
        'The U.S. Embassy in Dhaka advises that your sponsor should have enough funds for tuition and expenses for the first year, and a plan for the following years.',
        'ঢাকার U.S. Embassy পরামর্শ দেয়: প্রথম বছরের tuition আর খরচের জন্য sponsor-এর যথেষ্ট টাকা থাকা উচিত, আর পরের বছরগুলোর পরিকল্পনাও থাকা উচিত।',
      ),
      b(
        'Calculation structure: (tuition + fees + living expenses + books/travel + extra for any F-2 family) minus (scholarship, assistantship or other aid) = the amount your university puts on the I-20 and you must document, normally for the first year, with a credible plan for later years. Example structure only: if the I-20 total is $40,000 and aid is $10,000, you document $30,000 — your real figures come from your university, never from an agent. You now: ask the university for its I-20 cost breakdown and exactly which financial documents it accepts, before you arrange bank statements.',
        'হিসাবের কাঠামো: (tuition + fee + থাকার খরচ + বই/যাতায়াত + F-2 পরিবারের বাড়তি খরচ) বিয়োগ (scholarship, assistantship বা অন্য aid) = যে অঙ্ক university I-20-তে লেখে এবং আপনাকে প্রমাণ করতে হয়, সাধারণত প্রথম বছরের জন্য, পরের বছরগুলোর বিশ্বাসযোগ্য পরিকল্পনাসহ। শুধু কাঠামোর উদাহরণ: I-20-এর মোট $40,000 আর aid $10,000 হলে প্রমাণ করতে হবে $30,000 — আপনার আসল অঙ্ক university দেবে, agent নয়। আপনি এখন কী করবেন: bank statement সাজানোর আগে university-র কাছে I-20-এর খরচের ভাগ আর ঠিক কোন আর্থিক document গ্রহণ করে, তা জেনে নিন।',
      ),
    ],
    [US_FUNDS, US_EMBASSY_EDUSA],
    { allDegrees: true },
  );

const english = (id: string) =>
  qa(
    id,
    b('How much IELTS do you need for the United States?', 'United States-এ IELTS কত লাগে?'),
    [
      b(
        'The visa rules do not set a score: each university and program does. The U.S. Embassy in Dhaka says students from Bangladesh are usually required to take an English test — almost all universities ask for TOEFL, IELTS or PTE — and, depending on the program, an aptitude test such as the SAT, ACT, GRE or GMAT.',
        'Visa-র নিয়মে কোনো score ঠিক করা নেই: প্রতিটি university আর program ঠিক করে। ঢাকার U.S. Embassy বলে, Bangladesh-এর student-দের সাধারণত English test দিতে হয় — প্রায় সব university TOEFL, IELTS বা PTE চায় — আর program অনুযায়ী SAT, ACT, GRE বা GMAT-এর মতো aptitude test।',
      ),
      b(
        'Is there a realistic general target? No official general range was found: the U.S. Embassy in Dhaka says required scores for admission or scholarships depend entirely on the institution and the program, and EducationUSA says there is no single national entrance examination — each college or university sets its own admission requirements. So this guide will not invent a range. Your real target is the highest score among your shortlisted programs (and any scholarship, which can ask for more than admission: for example Fulbright Bangladesh asked for IELTS 7 in its 2027-2028 round, now closed — that is one scholarship\'s bar, not a national minimum). Texas State University likewise says Bangladeshi applicants are not exempt from proving English.',
        'বাস্তব সাধারণ লক্ষ্য আছে কি? Official কোনো সাধারণ range পাওয়া যায়নি: ঢাকার U.S. Embassy বলে ভর্তি বা scholarship-এর দরকারি score পুরোপুরি প্রতিষ্ঠান আর program-এর উপর নির্ভর করে, আর EducationUSA বলে কোনো একক জাতীয় ভর্তি পরীক্ষা নেই — প্রতিটি college/university নিজের শর্ত ঠিক করে। তাই এই guide কোনো range বানাবে না। আপনার আসল লক্ষ্য হলো আপনার বাছাই করা program-গুলোর মধ্যে সবচেয়ে বেশি score-টি (আর scholarship থাকলে সেটাও, যা ভর্তির চেয়ে বেশি চাইতে পারে: যেমন Fulbright Bangladesh ২০২৭-২০২৮ round-এ IELTS 7 চেয়েছিল, এখন বন্ধ — সেটি একটি scholarship-এর শর্ত, জাতীয় minimum নয়)। Texas State University-ও বলে Bangladesh-এর আবেদনকারীরা ইংরেজির প্রমাণ দেওয়া থেকে ছাড় পান না।',
      ),
      b(
        'Where to look, exactly: each program\'s official admissions/international page under English proficiency (which tests are accepted, the minimum score, and any section minimum), and the scholarship page separately. If a page does not state a score, ask the university and EducationUSA in Dhaka (free advising at the American Center) — do not rely on an agent\'s number.',
        'ঠিক কোথায় দেখবেন: প্রতিটি program-এর official admissions/international page-এ English proficiency অংশে (কোন test চলবে, minimum score কত, section অনুযায়ী minimum আছে কিনা), আর scholarship-এর page আলাদা করে। Page-এ score লেখা না থাকলে university-কে আর ঢাকায় EducationUSA-কে জিজ্ঞেস করুন (American Center-এ বিনামূল্যে পরামর্শ) — agent-এর দেওয়া সংখ্যার উপর নির্ভর করবেন না।',
      ),
      b(
        'If your score is short, is there a route without it? Sometimes, officially: EducationUSA says some institutions offer conditional admission when academic qualifications are strong but English needs improvement — that does not automatically mean acceptance into the degree program, and you may have to complete additional English training (an Intensive English Program), submit scores later, or take a placement test on arrival. Community colleges often use their own assessment and Intensive English Programs, so an English test score is not always required there. DHS also recognises F-1 English language training and pathway programs for students who do not yet meet a degree program\'s English requirement. Before accepting any such offer, ask in writing: which program will the I-20 name (English training or the degree), what exactly must you complete to progress, and how much extra time and money it adds.',
        'Score কম হলে score ছাড়া পথ আছে কি? কখনো কখনো আছে, officialভাবেই: EducationUSA বলে, শিক্ষাগত যোগ্যতা ভালো কিন্তু ইংরেজি উন্নত করা দরকার হলে কিছু প্রতিষ্ঠান conditional admission দেয় — এর মানে degree program-এ ভর্তি নিশ্চিত নয়, আর বাড়তি English training (Intensive English Program) শেষ করতে, পরে score জমা দিতে, বা পৌঁছে placement test দিতে হতে পারে। Community college-গুলো প্রায়ই নিজেদের assessment আর Intensive English Program ব্যবহার করে, তাই সেখানে English test score সবসময় লাগে না। DHS-ও F-1 English language training আর pathway program স্বীকার করে, যারা এখনো degree program-এর ইংরেজির শর্ত পূরণ করেননি তাঁদের জন্য। এমন offer গ্রহণের আগে লিখিতভাবে জেনে নিন: I-20-তে কোন program-এর নাম থাকবে (English training নাকি degree), এগোতে ঠিক কী শেষ করতে হবে, আর এতে কত বাড়তি সময় ও টাকা লাগবে।',
      ),
      CHECK_UNI,
      b('You now: list each target program\'s required score and test type, then book one test that satisfies all of them; do not assume a score that worked for another country or university will work here.', 'আপনি এখন কী করবেন: প্রতিটি লক্ষ্যের program-এর দরকারি score আর test-এর ধরন লিখুন, তারপর এমন একটি test বুক করুন যা সবগুলো পূরণ করে; অন্য দেশ বা university-তে চলেছে বলে এখানেও চলবে ধরে নেবেন না।'),
    ],
    [US_EMBASSY_EDUSA, US_TXST_BD, US_EDUSA_UG_TESTS, US_EDUSA_IEP, US_EDUSA_CC_TESTS, US_SITS_ELT, US_FULBRIGHT_BD],
    { allDegrees: true },
  );

const work = (id: string) =>
  qa(
    id,
    b('Can you work while studying in the United States?', 'United States-এ পড়ার পাশাপাশি কাজ করা যায়?'),
    [
      b(
        'Only in limited ways. On-campus work is allowed up to 20 hours a week while school is in session (full time may be possible in school vacations). Off-campus work is possible only after one full academic year, and only through authorised routes: Curricular Practical Training (CPT) that is an integral part of your curriculum and authorised by your DSO (graduate programs that require immediate CPT are an exception to the one-year wait), Optional Practical Training (OPT) approved by USCIS, or USCIS-approved work for severe economic hardship.',
        'শুধু সীমিতভাবে। Class চলাকালীন campus-এর ভেতরে সপ্তাহে ২০ ঘণ্টা পর্যন্ত কাজ করা যায় (ছুটিতে full-time হতে পারে)। Campus-এর বাইরে কাজ করা যায় শুধু এক পূর্ণ শিক্ষাবর্ষ পরে, আর শুধু অনুমোদিত পথে: আপনার পাঠক্রমের অবিচ্ছেদ্য অংশ হিসেবে DSO-অনুমোদিত Curricular Practical Training (CPT) (যে graduate program-এ সঙ্গে সঙ্গে CPT বাধ্যতামূলক, সেখানে এক বছরের অপেক্ষার ব্যতিক্রম আছে), USCIS-অনুমোদিত Optional Practical Training (OPT), অথবা গুরুতর আর্থিক কষ্টের জন্য USCIS-অনুমোদিত কাজ।',
      ),
      b(
        'Working without permission is taken very seriously: your SEVIS record is terminated, you must leave the United States immediately and may not be allowed to return. You cannot start working while an OPT application (Form I-765) is pending. The U.S. Embassy in Dhaka warns that on-campus jobs are hard to get and do not cover tuition or living costs.',
        'অনুমতি ছাড়া কাজ করাকে খুব গুরুতরভাবে দেখা হয়: আপনার SEVIS record বাতিল হয়, সঙ্গে সঙ্গে United States ছাড়তে হয়, আর ফিরে আসার অনুমতি নাও পেতে পারেন। OPT-র আবেদন (Form I-765) অপেক্ষমাণ থাকা অবস্থায় কাজ শুরু করা যায় না। ঢাকার U.S. Embassy সতর্ক করে যে campus-এর চাকরি পাওয়া কঠিন, আর তাতে tuition বা থাকার খরচ ওঠে না।',
      ),
    ],
    [US_WORK, US_TRAINING, US_OPT, US_EMBASSY_EDUSA],
    { allDegrees: true },
  );

const after = (id: string) =>
  qa(
    id,
    b('What are the options to work in the United States after your studies?', 'পড়া শেষে United States-এ কাজের সুযোগ কী?'),
    [
      b(
        'Optional Practical Training (OPT): up to 12 months of work directly related to your major, before and/or after completing your studies (pre-completion OPT is deducted from post-completion OPT). With an eligible STEM degree you can apply for a 24-month STEM OPT extension, with an employer enrolled in E-Verify. Post-completion OPT is applied for with Form I-765 after your DSO recommends it; one year of full-time CPT removes OPT eligibility.',
        'Optional Practical Training (OPT): major-এর সঙ্গে সরাসরি সম্পর্কিত কাজে সর্বোচ্চ ১২ মাস, পড়া শেষের আগে আর/অথবা পরে (আগে নেওয়া OPT পরের OPT থেকে বাদ যায়)। যোগ্য STEM degree থাকলে E-Verify-তে নিবন্ধিত নিয়োগকর্তার কাছে ২৪ মাসের STEM OPT extension-এর আবেদন করা যায়। DSO সুপারিশ করার পরে Form I-765 দিয়ে post-completion OPT-র আবেদন; এক বছর full-time CPT করলে OPT-র যোগ্যতা থাকে না।',
      ),
      b(
        'OPT is temporary student work permission, not a residence route. Other work visas after OPT are separate applications with their own rules and are not covered here — nothing in this guide promises that you can stay.',
        'OPT হলো student-দের অস্থায়ী কাজের অনুমতি, স্থায়ী বসবাসের পথ নয়। OPT-র পরে অন্য work visa আলাদা আবেদন, নিজস্ব নিয়মসহ, এখানে আলোচনা করা হয়নি — এই guide-এর কোথাও থেকে যাওয়ার নিশ্চয়তা দেওয়া হয়নি।',
      ),
      b(
        'Fees and timing: Form I-765 for OPT/STEM OPT costs $470 online or $520 on paper (USCIS fee schedule). Post-completion OPT: apply within 30 days of the DSO recommendation, up to 90 days before and no later than 60 days after completing your degree; you cannot work until the EAD arrives. STEM OPT: apply up to 90 days before OPT expires and within 60 days of the DSO recommendation. Unemployment limits: 90 days in initial OPT, 150 days total with STEM OPT. You now: in your final term, meet your DSO to set the OPT dates before you accept any job.',
        'Fee আর সময়: OPT/STEM OPT-র Form I-765 online-এ $470, কাগজে $520 (USCIS fee schedule)। Post-completion OPT: DSO-র সুপারিশের ৩০ দিনের মধ্যে, degree শেষের সর্বোচ্চ ৯০ দিন আগে থেকে শেষের ৬০ দিনের মধ্যে আবেদন; EAD না আসা পর্যন্ত কাজ করা যায় না। STEM OPT: OPT শেষের সর্বোচ্চ ৯০ দিন আগে এবং DSO-র সুপারিশের ৬০ দিনের মধ্যে আবেদন। বেকার থাকার সীমা: প্রথম OPT-তে ৯০ দিন, STEM OPT-সহ মোট ১৫০ দিন। আপনি এখন কী করবেন: শেষ term-এ কোনো চাকরি নেওয়ার আগে DSO-র সঙ্গে OPT-র তারিখ ঠিক করুন।',
      ),
    ],
    [US_OPT, US_STEM_OPT, US_I765_FEE, US_TRAINING],
    { allDegrees: true },
  );

const tuition = (id: string) =>
  qa(
    id,
    b('How much is tuition in the United States?', 'United States-এ tuition কত?'),
    [
      b(
        'It depends entirely on the university. The U.S. Embassy in Dhaka says yearly tuition can vary from about $15,000 to over $60,000. EducationUSA advises budgeting for tuition, fees and living costs, expecting tuition to rise about 6–10% a year, and checking each institution\'s own figures.',
        'পুরোটাই university-র উপর নির্ভর করে। ঢাকার U.S. Embassy বলে বছরে tuition প্রায় $15,000 থেকে $60,000-এর বেশি পর্যন্ত হতে পারে। EducationUSA-র পরামর্শ: tuition, fee আর থাকার খরচ ধরে বাজেট করুন, tuition বছরে প্রায় ৬–১০% বাড়তে পারে ধরে নিন, আর প্রতিটি প্রতিষ্ঠানের নিজের অঙ্ক দেখে নিন।',
      ),
    ],
    [US_EMBASSY_EDUSA, US_EDUSA_GRAD_FUNDS],
    { kind: 'estimate', status: 'partly-verified' },
  );

const living = (id: string) =>
  qa(
    id,
    b('How much are living costs?', 'থাকা-খাওয়ার খরচ কত?'),
    [
      b(
        'Not verified yet as a national figure: living costs differ widely by city and university. Your university\'s estimate of living expenses appears on your I-20, and that is the amount you must be able to show. EducationUSA notes that areas with a lower cost of living — such as the South, the Midwest or rural areas — can reduce costs.',
        'এখনো জাতীয় অঙ্ক হিসেবে যাচাই হয়নি: শহর আর university অনুযায়ী থাকার খরচ অনেক আলাদা। আপনার university-র থাকার খরচের হিসাব I-20-তে থাকে, আর সেই অঙ্কই দেখাতে পারতে হবে। EducationUSA বলে কম খরচের এলাকা — যেমন দক্ষিণ, মধ্য-পশ্চিম বা গ্রামীণ এলাকা — খরচ কমাতে পারে।',
      ),
    ],
    [US_FUNDS, US_EDUSA_GRAD_FUNDS],
    { status: 'not-verified', kind: 'estimate', allDegrees: true },
  );

const insurance = (id: string) =>
  qa(
    id,
    b('Do you need health insurance?', 'Health insurance লাগে কি?'),
    [b('Not verified yet as a national visa rule: the official visa pages read for this guide do not set a health-insurance requirement for F-1 students. Many universities require their own student health plan — check your university\'s international student page.', 'এখনো জাতীয় visa নিয়ম হিসেবে যাচাই হয়নি: এই guide-এর জন্য পড়া official visa page-গুলোতে F-1 student-দের health insurance-এর শর্ত নেই। অনেক university নিজের student health plan বাধ্যতামূলক করে — আপনার university-র international student page দেখুন।')],
    [US_VISA],
    { status: 'not-verified', allDegrees: true },
  );

// ------------------------------------------------------------------ documents

const DOS = b('U.S. Department of State (the U.S. Embassy in Dhaka).', 'U.S. Department of State (ঢাকার U.S. Embassy)।');

export const US_DOCUMENTS: GuideDocument[] = [
  {
    id: 'passport',
    name: b('Passport', 'Passport (পাসপোর্ট)'),
    why: b('Needed for the application and the visa; it must be valid at least six months beyond your stay.', 'আবেদন আর visa-র জন্য লাগে; থাকার সময়ের পরেও অন্তত ছয় মাস মেয়াদ থাকতে হবে।'),
    who: DOS,
    when: b('From the university application to arrival.', 'University-র আবেদন থেকে পৌঁছানো পর্যন্ত।'),
    where: b('University application, DS-160 and the visa interview.', 'University-র আবেদন, DS-160 আর visa interview।'),
    prepare: b('Check the expiry date early.', 'মেয়াদ শেষের তারিখ আগেই দেখে নিন।'),
    groups: ['general', 'visa'],
    sources: [US_VISA],
  },
  {
    id: 'academic',
    name: b('Certificates, transcripts and translations', 'সনদ, transcript আর অনুবাদ'),
    why: b('University documents: your academic record for admission (before admission).', 'University-র document: ভর্তির জন্য আপনার শিক্ষাগত রেকর্ড (ভর্তির আগে)।'),
    who: b('The university.', 'যে university-তে আবেদন করছেন।'),
    when: b('With the application; official copies are often requested after admission.', 'আবেদনের সময়; official কপি প্রায়ই ভর্তির পরে চাওয়া হয়।'),
    where: b('The university\'s application system.', 'University-র application system-এ।'),
    prepare: b('Example (Penn State): first-year applicants self-report grades; after accepting the offer they send official transcripts for the last three years plus official SSC and HSC certificates with a separate line-by-line English translation.', 'উদাহরণ (Penn State): প্রথম বর্ষের আবেদনকারীরা নিজেরা grade লিখে জমা দেন; offer গ্রহণের পরে শেষ তিন বছরের official transcript আর SSC ও HSC-এর official কপি, আলাদা লাইন-বাই-লাইন ইংরেজি অনুবাদসহ পাঠান।'),
    groups: ['general', 'program', 'bangladesh'],
    sources: [US_PSU_BD, US_EDUSA_UG_APPLY],
  },
  {
    id: 'english',
    name: b('English test and admission test scores', 'English test আর ভর্তি পরীক্ষার score'),
    why: b('University document: TOEFL, IELTS or PTE, and SAT/ACT/GRE/GMAT where the program asks.', 'University-র document: TOEFL, IELTS বা PTE, আর program চাইলে SAT/ACT/GRE/GMAT।'),
    who: b('The university; the visa officer may also ask to see them.', 'University; visa officer-ও দেখতে চাইতে পারেন।'),
    when: b('Before the application deadline.', 'আবেদনের শেষ তারিখের আগে।'),
    where: b('Sent from the test provider to the university.', 'Test provider থেকে university-তে পাঠানো হয়।'),
    prepare: b('Book tests early — the required score is on each program page.', 'আগেভাগে test-এর তারিখ নিন — কত score লাগবে, তা প্রতিটি program page-এ থাকে।'),
    groups: ['program', 'visa'],
    sources: [US_EMBASSY_EDUSA, US_VISA],
  },
  {
    id: 'essays',
    name: b('Essay or personal statement and recommendation letters', 'Essay বা personal statement আর সুপারিশপত্র'),
    why: b('University documents: your goals and strengths, and what teachers or supervisors say about you.', 'University-র document: আপনার লক্ষ্য আর শক্তি, আর শিক্ষক বা supervisor আপনার সম্পর্কে কী বলেন।'),
    who: b('The university.', 'যে university-তে আবেদন করছেন।'),
    when: b('With the application.', 'আবেদনের সময়।'),
    where: b('The university\'s application system.', 'University-র application system-এ।'),
    prepare: b('Written in your own words; ask referees early.', 'নিজের ভাষায় লিখুন; referee-দের আগেভাগে অনুরোধ করুন।'),
    groups: ['program'],
    sources: [US_EDUSA_UG_APPLY],
  },
  {
    id: 'cv-research',
    name: b('CV and research interests (graduate programs)', 'CV আর গবেষণার আগ্রহ (graduate program)'),
    why: b('University documents for many master\'s and PhD programs; for funding, professors play an important role in choosing recipients.', 'অনেক master\'s আর PhD program-এর university document; funding-এর ক্ষেত্রে professor-রা প্রাপক বাছাইয়ে গুরুত্বপূর্ণ ভূমিকা রাখেন।'),
    who: b('The university department.', 'University-র department।'),
    when: b('With the application; contact professors early.', 'আবেদনের সময়; professor-দের সঙ্গে আগেভাগে যোগাযোগ করুন।'),
    where: b('The graduate application portal.', 'Graduate application portal-এ।'),
    prepare: b('Not verified as a general list: each program states exactly what it needs.', 'সাধারণ তালিকা হিসেবে যাচাই হয়নি: প্রতিটি program ঠিক কী চায়, তা জানায়।'),
    groups: ['program'],
    degrees: ['masters', 'phd'],
    status: 'partly-verified',
    sources: [US_EDUSA_GRAD_FUNDS],
  },
  {
    id: 'scholarship-docs',
    name: b('Scholarship documents (for example Fulbright)', 'Scholarship-এর document (যেমন Fulbright)'),
    why: b('Scholarship documents — separate from the university and visa documents.', 'Scholarship-এর document — university আর visa-র document থেকে আলাদা।'),
    who: b('The scholarship body (Fulbright: U.S. Department of State, through the Embassy and IIE).', 'Scholarship প্রতিষ্ঠান (Fulbright: U.S. Department of State, Embassy আর IIE-এর মাধ্যমে)।'),
    when: b('By the scholarship deadline (Fulbright 2027-2028: 11 July 2026).', 'Scholarship-এর শেষ তারিখের মধ্যে (Fulbright ২০২৭-২০২৮: ১১ July ২০২৬)।'),
    where: b('The scholarship\'s online application.', 'Scholarship-এর online আবেদনে।'),
    prepare: b('Fulbright Bangladesh: transcripts and certificates from each post-secondary institution, three recommendation letters, the academic records form, TOEFL or IELTS, and GRE or GMAT if available.', 'Fulbright Bangladesh: প্রতিটি উচ্চশিক্ষা প্রতিষ্ঠানের transcript আর সনদ, তিনটি সুপারিশপত্র, academic records form, TOEFL বা IELTS, আর থাকলে GRE বা GMAT।'),
    groups: ['program', 'bangladesh'],
    degrees: ['masters'],
    sources: [US_FULBRIGHT_BD],
  },
  {
    id: 'finance',
    name: b('Financial evidence', 'আর্থিক প্রমাণ'),
    why: b('For the I-20 and the visa: shows tuition and living expenses for your period of study can be paid.', 'I-20 আর visa-র জন্য: পড়ার সময়ের tuition আর থাকার খরচ দেওয়া যাবে, তা দেখায়।'),
    who: b('The university (before issuing the I-20) and the visa officer.', 'University (I-20 দেওয়ার আগে) আর visa officer।'),
    when: b('Before the I-20 is issued, and at the interview.', 'I-20 দেওয়ার আগে, আর interview-তে।'),
    where: b('Sent to the university; brought to the interview.', 'University-তে পাঠাতে হয়; interview-তে সঙ্গে নিতে হয়।'),
    prepare: b('Family bank statements, sponsor documents, financial aid or scholarship letters, or an employer letter showing annual salary.', 'পরিবারের bank statement, sponsor-এর document, financial aid বা scholarship-এর চিঠি, বা বার্ষিক বেতনসহ নিয়োগকর্তার চিঠি।'),
    groups: ['program', 'visa'],
    sources: [US_FUNDS, US_VISA],
  },
  {
    id: 'i20',
    name: b('Form I-20', 'Form I-20 (ভর্তির যোগ্যতার সনদ)'),
    why: b('Visa document: the school\'s certificate of eligibility for F-1 status; you cannot apply for the visa without it (after admission).', 'Visa-র document: F-1 status-এর জন্য school-এর যোগ্যতার সনদ; এটা ছাড়া visa-র আবেদন করা যায় না (ভর্তির পরে)।'),
    who: b('Issued by the school\'s Designated School Official (DSO).', 'School-এর Designated School Official (DSO) দেন।'),
    when: b('After admission and financial evidence.', 'ভর্তি আর আর্থিক প্রমাণের পরে।'),
    where: b('Sent by the school; bring it to the interview and when you enter.', 'School পাঠায়; interview-তে আর প্রবেশের সময় সঙ্গে রাখুন।'),
    prepare: b('Check the program dates and the cost figures on it.', 'এতে লেখা program-এর তারিখ আর খরচের অঙ্ক দেখে নিন।'),
    groups: ['visa'],
    sources: [US_VISA, US_FUNDS],
  },
  {
    id: 'sevis-fee',
    name: b('I-901 SEVIS fee receipt ($350)', 'I-901 SEVIS fee-র রসিদ ($350)'),
    why: b('Visa requirement: paid before the visa interview.', 'Visa-র শর্ত: visa interview-এর আগে দিতে হয়।'),
    who: b('U.S. Immigration and Customs Enforcement (SEVP).', 'U.S.-এর অভিবাসন সংস্থা Immigration and Customs Enforcement (SEVP)।'),
    when: b('After you receive the I-20, before the interview.', 'I-20 পাওয়ার পরে, interview-এর আগে।'),
    where: b('Online at fmjfee.com.', 'Online-এ fmjfee.com-এ।'),
    prepare: b('Use the SEVIS ID from your I-20; keep the receipt.', 'I-20-এর SEVIS ID ব্যবহার করুন; রসিদ রেখে দিন।'),
    groups: ['visa'],
    sources: [US_SEVIS_FEE],
  },
  {
    id: 'ds160',
    name: b('DS-160 confirmation, photo and visa fee receipt ($185)', 'DS-160 confirmation, ছবি আর visa fee-র রসিদ ($185)'),
    why: b('Visa documents: the online application and proof of the application fee.', 'Visa-র document: online আবেদন আর application fee-র প্রমাণ।'),
    who: DOS,
    when: b('Before booking the interview.', 'Interview-এর তারিখ নেওয়ার আগে।'),
    where: b('Online DS-160; bring the confirmation page to the interview.', 'Online DS-160; confirmation page interview-তে নিয়ে যান।'),
    prepare: b('The photo must meet the State Department photo requirements.', 'ছবি State Department-এর ছবির শর্ত মেনে হতে হবে।'),
    groups: ['visa'],
    sources: [US_VISA, US_FEES],
  },
  {
    id: 'interview',
    name: b('Visa interview at the U.S. Embassy in Dhaka', 'ঢাকার U.S. Embassy-তে visa interview'),
    why: b('Interviews are generally required; applicants in Bangladesh appear in person at the Embassy.', 'সাধারণত interview বাধ্যতামূলক; Bangladesh-এর আবেদনকারীরা Embassy-তে সশরীরে উপস্থিত হন।'),
    who: DOS,
    when: b('After the I-20, SEVIS fee, DS-160 and fee payment; book only after the I-20 and aim to hold the I-20 well over 3.5 months before the start date (Dhaka wait, 24 November 2026 table). A visa can be issued up to 365 days before the program starts; entry no more than 30 days before.', 'I-20, SEVIS fee, DS-160 আর fee দেওয়ার পরে; I-20-এর পরেই বুক করুন আর start date-এর ৩.৫ মাসের বেশ আগে I-20 হাতে পাওয়ার লক্ষ্য রাখুন (ঢাকার অপেক্ষা, ২৪ November ২০২৬-এর table)। Program শুরুর ৩৬৫ দিন আগে পর্যন্ত visa দেওয়া যায়; প্রবেশ শুরুর সর্বোচ্চ ৩০ দিন আগে।'),
    where: b('U.S. Embassy, Dhaka.', 'U.S. Embassy, ঢাকা।'),
    prepare: b('Bring the I-20, financial evidence, academic records and test scores, set social media profiles to public, and be ready to explain your study plan and your plans after graduation. Book early: Dhaka F/M/J next available appointment was 3.5 months in the 24 November 2026 table.', 'I-20, আর্থিক প্রমাণ, শিক্ষাগত রেকর্ড আর test score নিয়ে যান, social media profile public রাখুন, আর পড়াশোনার পরিকল্পনা আর পড়া শেষের পরিকল্পনা ব্যাখ্যা করতে প্রস্তুত থাকুন। আগেভাগে বুক করুন: ২৪ November ২০২৬-এর table-এ ঢাকায় F/M/J পরের appointment ছিল ৩.৫ মাসে।'),
    groups: ['visa', 'bangladesh'],
    sources: [US_VISA, US_EMBASSY_EDUSA, US_INTERVIEW_WAIVER, US_WAIT_TIMES, US_SOCIAL_VETTING],
  },
  {
    id: 'arrival',
    name: b('Entry: no earlier than 30 days before your program', 'প্রবেশ: program শুরুর ৩০ দিনের বেশি আগে নয়'),
    why: b('You are admitted for duration of status (D/S) while you maintain F-1 status; the fixed-period rule was vacated on 16 November 2026.', 'F-1 status বজায় রাখলে duration of status (D/S) অনুযায়ী থাকার অনুমতি পান; নির্দিষ্ট-সময়ের নিয়ম ১৬ November ২০২৬-এ বাতিল হয়েছে।'),
    who: b('U.S. Customs and Border Protection.', 'U.S.-এর সীমান্ত সংস্থা Customs and Border Protection।'),
    when: b('Up to 30 days before the program start date.', 'Program শুরুর সর্বোচ্চ ৩০ দিন আগে।'),
    where: b('The U.S. port of entry.', 'U.S.-এর প্রবেশ বন্দরে।'),
    prepare: b('Carry your passport, visa and I-20; after entry check your I-94 record shows D/S and report to your DSO as instructed.', 'Passport, visa আর I-20 সঙ্গে রাখুন; প্রবেশের পরে I-94 record-এ D/S আছে কিনা দেখুন আর নির্দেশমতো DSO-কে জানান।'),
    groups: ['arrival'],
    sources: [US_VISA, US_I539],
  },
];

// ------------------------------------------------------------------ costs (USD, never converted)

const VISA_FEE: GuideCost = { id: 'visa-fee', label: b('F-1 visa application fee', 'F-1 visa application fee'), value: b('$185', '$185'), amount: { value: 185, currency: 'USD', period: 'one-time' }, note: b('No visa issuance fee for Bangladeshi citizens.', 'Bangladesh-এর নাগরিকদের কোনো visa issuance fee নেই।'), source: US_FEES };
const SEVIS: GuideCost = { id: 'sevis-fee', label: b('I-901 SEVIS fee', 'I-901 SEVIS fee'), value: b('$350', '$350'), amount: { value: 350, currency: 'USD', period: 'one-time' }, source: US_SEVIS_FEE };
const INTEGRITY: GuideCost = { id: 'visa-integrity-fee', label: b('Visa Integrity Fee (2025 law, at least $250 at issuance)', 'Visa Integrity Fee (২০২৫-এর আইন, visa দেওয়ার সময় অন্তত $250)'), value: b('Partly verified — not on the State Department fee schedule read 14 December 2026; do not pay yet, keep $250 aside', 'আংশিক যাচাই — ১৪ December ২০২৬-এ পড়া State Department fee schedule-এ নেই; এখন দেবেন না, $250 আলাদা রাখুন'), status: 'partly-verified', amount: { value: 250, currency: 'USD', period: 'one-time' }, source: US_INTEGRITY };
const I765: GuideCost = { id: 'i765-opt', label: b('Form I-765 for OPT / STEM OPT (later, in the United States)', 'OPT / STEM OPT-র Form I-765 (পরে, United States-এ)'), value: b('$470 online / $520 paper', '$470 online / $520 কাগজে'), amount: { value: 470, max: 520, currency: 'USD', period: 'one-time' }, source: US_I765_FEE };
const TUITION_RANGE: GuideCost = { id: 'tuition', label: b('Tuition (range given by the U.S. Embassy in Dhaka)', 'Tuition (ঢাকার U.S. Embassy-র দেওয়া সীমা)'), value: b('About $15,000 to over $60,000 a year — set by each university', 'বছরে প্রায় $15,000 থেকে $60,000-এর বেশি — প্রতিটি university ঠিক করে'), status: 'partly-verified', amount: { value: 15000, max: 60000, currency: 'USD', period: 'year' }, source: US_EMBASSY_EDUSA };
const UNVERIFIED: GuideCost[] = [
  { id: 'application-fee', label: b('University application fees', 'University-র আবেদন fee'), value: b('Not verified — set by each university', 'যাচাই হয়নি — প্রতিটি university ঠিক করে'), status: 'not-verified', source: US_EDUSA_UG_APPLY },
  { id: 'living', label: b('Living costs (on your I-20)', 'থাকার খরচ (I-20-তে লেখা)'), value: b('Not verified — differs by city and university', 'যাচাই হয়নি — শহর আর university অনুযায়ী আলাদা'), status: 'not-verified', source: US_FUNDS },
  { id: 'rent', label: b('Accommodation', 'বাসাভাড়া'), value: b('Not verified — on-campus or off-campus, by city', 'যাচাই হয়নি — campus-এর ভেতরে বা বাইরে, শহর অনুযায়ী'), status: 'not-verified', source: US_FUNDS },
  { id: 'insurance', label: b('Health insurance', 'Health insurance'), value: b('Not verified — many universities require their own plan', 'যাচাই হয়নি — অনেক university নিজের plan বাধ্যতামূলক করে'), status: 'not-verified', source: US_VISA },
  { id: 'travel-other', label: b('Travel, tests and other costs', 'যাতায়াত, test আর অন্যান্য খরচ'), value: b('Not verified', 'যাচাই হয়নি'), status: 'not-verified', source: US_VISA },
];

// ------------------------------------------------------------------ common sections

const commonTail = (level: 'bachelors' | 'masters' | 'phd') => [
  {
    id: 'costs',
    title: b('Costs', 'খরচ'),
    items: [...(level === 'phd' ? [] : [tuition('tuition')]), living('living'), { embed: 'costs' as const }, funds('funds'), insurance('insurance')],
  },
  { id: 'documents', title: b('Documents', 'Documents'), items: [{ embed: 'documents' as const }] },
  {
    id: 'universities',
    title: b('Universities', 'University'),
    items: [
      qa('types', b('Which universities are there?', 'কোন কোন university আছে?'), [b('There are over 4,000 accredited colleges and universities, varying in quality, competitiveness, size and cost; check that a university is accredited and SEVP-certified before you apply. The examples below are universities whose Bangladesh or international admission pages were read for this guide, listed alphabetically, not ordered by quality.', '৪,০০০-এর বেশি স্বীকৃত (accredited) college আর university আছে, মান, প্রতিযোগিতা, আকার আর খরচে আলাদা; আবেদনের আগে university accredited আর SEVP-স্বীকৃত কিনা দেখে নিন। নিচের উদাহরণগুলো সেই university, যাদের Bangladesh বা international ভর্তির page এই guide-এর জন্য পড়া হয়েছে, বর্ণানুক্রমে, মান অনুযায়ী নয়।')], [US_EMBASSY_EDUSA, US_VISA]),
      { embed: 'universities' as const },
    ],
  },
  { id: 'work', title: b('Working while studying', 'পড়ার সময় কাজ'), items: [work('work')] },
  { id: 'visa', title: b('F-1 student visa', 'F-1 student visa'), items: [visa('visa'), stay('stay'), family('family')] },
  { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [after('after')] },
];

// ------------------------------------------------------------------ Bachelor's

const BACHELORS: DegreeGuide = {
  level: 'bachelors',
  card: b('About four years · after HSC', 'প্রায় চার বছর · HSC-র পরে'),
  intro: b(
    "A U.S. bachelor's degree takes about four years of full-time study. Many universities accept the Bangladesh HSC for first-year admission, but each sets its own grades, tests and deadlines — applications are commonly due between November and January for a September start. After admission you get an I-20 and apply for the F-1 visa.",
    "U.S.-এর bachelor's degree-তে প্রায় চার বছর full-time পড়তে হয়। অনেক university প্রথম বর্ষে ভর্তির জন্য Bangladesh-এর HSC গ্রহণ করে, তবে প্রতিটি নিজের grade, test আর শেষ তারিখ ঠিক করে — September-এ শুরুর জন্য সাধারণত November থেকে January-র মধ্যে আবেদন করতে হয়। ভর্তির পরে I-20 নিয়ে F-1 visa-র আবেদন।",
  ),
  costs: { official: [VISA_FEE, SEVIS], estimates: [TUITION_RANGE, INTEGRITY, I765, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Most asked: requirements and HSC', 'সবচেয়ে বেশি জিজ্ঞাসা: শর্ত আর HSC'),
      items: [
        qa(
          'requirements',
          b("What do you need to study a Bachelor's in the United States from Bangladesh?", "Bangladesh থেকে United States-এ Bachelor's পড়তে কী কী লাগে?"),
          [
            b(
              'Your SSC and HSC results and school transcripts, English test scores (and SAT or ACT where the university asks), an essay, recommendation letters and the application fee. Then, after admission, financial evidence for the I-20, the SEVIS fee and the F-1 visa.',
              'আপনার SSC আর HSC-র ফল আর school-এর transcript, English test score (আর university চাইলে SAT বা ACT), essay, সুপারিশপত্র আর application fee। তারপর ভর্তির পরে I-20-এর জন্য আর্থিক প্রমাণ, SEVIS fee আর F-1 visa।',
            ),
            CHECK_UNI,
          ],
          [US_EMBASSY_EDUSA, US_EDUSA_UG_APPLY, US_VISA],
        ),
        qa(
          'hsc',
          b("Can you go straight into a Bachelor's after HSC?", "HSC শেষ করে কি সরাসরি Bachelor's-এ যাওয়া যায়?"),
          [
            b(
              "Yes, at many universities — U.S. bachelor's programs follow twelve years of school. UC San Diego lists the Higher Secondary Certificate for Bangladesh. Penn State asks for SSC and HSC results. Texas State University lists SSC and HSC and expects an average of B or better, at least a recalculated GPA of 2.74 on a 4-point scale over the last three years — this does not guarantee admission.",
              "হ্যাঁ, অনেক university-তে — U.S.-এর bachelor's program বারো বছরের স্কুলের পরে শুরু হয়। UC San Diego Bangladesh-এর জন্য Higher Secondary Certificate তালিকায় রেখেছে। Penn State SSC আর HSC-র ফল চায়। Texas State University SSC আর HSC চায়, আর গড়ে B বা তার বেশি আশা করে — শেষ তিন বছরে ৪-এর মধ্যে পুনর্গণিত GPA অন্তত 2.74 — এতে ভর্তির নিশ্চয়তা নেই।",
            ),
            CHECK_UNI,
          ],
          [US_UCSD_INTL, US_PSU_BD, US_TXST_BD],
        ),
      ],
    },
    {
      id: 'apply',
      title: b('Applying and deadlines', 'আবেদন আর শেষ তারিখ'),
      items: [
        qa(
          'deadlines',
          b('When do you apply, and when do courses start?', 'কখন আবেদন করবেন, আর course কখন শুরু হয়?'),
          [b('The academic year usually runs from September to May. EducationUSA says U.S. undergraduate applications are typically due between November and January for students starting the following September — but every university sets its own dates, so make a calendar of each deadline.', 'শিক্ষাবর্ষ সাধারণত September থেকে May পর্যন্ত। EducationUSA বলে, পরের September-এ শুরু করতে চাইলে U.S.-এর undergraduate আবেদন সাধারণত November থেকে January-র মধ্যে জমা দিতে হয় — তবে প্রতিটি university নিজের তারিখ ঠিক করে, তাই প্রতিটি শেষ তারিখের একটা calendar বানান।')],
          [US_EDUSA_UG_APPLY],
        ),
        qa(
          'process',
          b('What is the full process, step by step?', 'পুরো প্রক্রিয়া ধাপে ধাপে কেমন?'),
          [b('1) Shortlist accredited, SEVP-certified universities and check each one\'s Bangladesh requirements and English score. 2) Take the English test (and SAT/ACT if required). 3) Apply with transcripts, essay and recommendations before each deadline. 4) After admission, send financial evidence and receive your I-20 — aim to hold it well over 3.5 months before the start date (Dhaka interview wait). 5) With the I-20, pay the SEVIS fee, complete the DS-160, pay the visa fee and book the appointment. 6) Attend the interview at the U.S. Embassy in Dhaka. 7) Enter the United States no earlier than 30 days before your program starts.', '১) Accredited আর SEVP-স্বীকৃত university বাছাই করে প্রতিটির Bangladesh-এর শর্ত ও English score দেখুন। ২) English test দিন (আর লাগলে SAT/ACT)। ৩) প্রতিটি শেষ তারিখের আগে transcript, essay আর সুপারিশপত্রসহ আবেদন করুন। ৪) ভর্তির পরে আর্থিক প্রমাণ পাঠিয়ে I-20 নিন — start date-এর ৩.৫ মাসের বেশ আগে হাতে পাওয়ার লক্ষ্য রাখুন (ঢাকায় interview-এর অপেক্ষা)। ৫) I-20 পেয়ে SEVIS fee দিন, DS-160 পূরণ করুন, visa fee দিয়ে appointment বুক করুন। ৬) ঢাকার U.S. Embassy-তে interview দিন। ৭) Program শুরুর ৩০ দিনের বেশি আগে United States-এ ঢুকবেন না।')],
          [US_EMBASSY_EDUSA, US_EDUSA_UG_APPLY, US_VISA, US_SEVIS_FEE],
          { kind: 'guidance' },
        ),
      ],
    },
    { id: 'language', title: b('English and tests', 'ইংরেজি আর test'), items: [english('english')] },
    {
      id: 'scholarships',
      title: b('Scholarships and financial aid', 'Scholarship আর financial aid'),
      items: [
        qa(
          'scholarships',
          b("Are there scholarships for a Bachelor's?", "Bachelor's-এর জন্য scholarship আছে কি?"),
          [b('Some universities give aid to international undergraduates, but the U.S. Embassy in Dhaka says it is competitive — you need strong grades, test scores, essays, recommendations and activities — and aid seldom covers more than tuition, so living costs, books and fees must still be paid. Specific undergraduate scholarships are university-specific and not verified here.', 'কিছু university international undergraduate-দের aid দেয়, তবে ঢাকার U.S. Embassy বলে এটা প্রতিযোগিতামূলক — ভালো grade, test score, essay, সুপারিশপত্র আর extracurricular কাজ লাগে — আর aid খুব কমই tuition-এর বেশি দেয়, তাই থাকার খরচ, বই আর fee নিজেকেই দিতে হয়। নির্দিষ্ট undergraduate scholarship প্রতিটি university-র নিজস্ব, এখানে যাচাই হয়নি।')],
          [US_EMBASSY_EDUSA],
          { status: 'partly-verified' },
        ),
      ],
    },
    ...commonTail('bachelors'),
  ],
};

// ------------------------------------------------------------------ Master's

const MASTERS: DegreeGuide = {
  level: 'masters',
  card: b("Usually after a four-year bachelor's", "সাধারণত চার বছরের bachelor's-এর পরে"),
  intro: b(
    "U.S. master's programs are applied for directly to each university's graduate school. Many accept a four-year Bangladeshi bachelor's; three-year degrees are handled differently by each university. Graduate students have more funding options than undergraduates, often as assistantships, and Fulbright funds master's study for Bangladeshi professionals.",
    "U.S.-এর master's-এ প্রতিটি university-র graduate school-এ সরাসরি আবেদন করতে হয়। অনেক university Bangladesh-এর চার বছরের bachelor's গ্রহণ করে; তিন বছরের degree প্রতিটি university আলাদাভাবে বিবেচনা করে। Undergraduate-দের চেয়ে graduate student-দের funding-এর সুযোগ বেশি, প্রায়ই assistantship হিসেবে, আর Fulbright Bangladesh-এর পেশাজীবীদের master's-এর খরচ দেয়।",
  ),
  costs: { official: [VISA_FEE, SEVIS], estimates: [TUITION_RANGE, INTEGRITY, I765, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'bachelor',
          b("What do you need for a Master's in the United States?", "United States-এ Master's-এ কী লাগে?"),
          [
            b(
              "A bachelor's degree the university recognises as equivalent to a U.S. bachelor's, English test scores, and the program's documents (usually transcripts, a statement of purpose, recommendations, and GRE or GMAT where required).",
              "এমন bachelor's degree, যা university U.S.-এর bachelor's-এর সমমান মনে করে, English test score, আর program-এর document (সাধারণত transcript, statement of purpose, সুপারিশপত্র, আর লাগলে GRE বা GMAT)।",
            ),
            b(
              "Examples: Georgia Tech lists a Bangladeshi bachelor's of at least four years; Syracuse University recognises a four-year bachelor's from Bangladesh. The University of Nevada, Reno also accepts a two-year bachelor's plus two years of a master's, or a three-year bachelor's plus one year of a master's.",
              "উদাহরণ: Georgia Tech Bangladesh-এর অন্তত চার বছরের bachelor's চায়; Syracuse University Bangladesh-এর চার বছরের bachelor's স্বীকার করে। University of Nevada, Reno দুই বছরের bachelor's-এর সঙ্গে দুই বছরের master's, বা তিন বছরের bachelor's-এর সঙ্গে এক বছরের master's-ও গ্রহণ করে।",
            ),
            CHECK_UNI,
          ],
          [US_GATECH_GRAD, US_SYRACUSE_GRAD, US_UNR_GRAD],
          {
            discrepancy: b(
              'Universities differ on three-year and two-year Bangladeshi degrees: Georgia Tech and Syracuse describe a four-year bachelor\'s, while the University of Nevada, Reno also lists 2+2 and 3+1 combinations with a master\'s. Check your target university.',
              'Bangladesh-এর তিন আর দুই বছরের degree নিয়ে university-গুলোর মধ্যে পার্থক্য আছে: Georgia Tech আর Syracuse চার বছরের bachelor\'s-এর কথা বলে, আর University of Nevada, Reno master\'s-সহ ২+২ আর ৩+১-ও গ্রহণ করে। আপনার লক্ষ্যের university দেখে নিন।',
            ),
          },
        ),
        qa(
          'cgpa',
          b('What CGPA is needed?', 'কত CGPA লাগে?'),
          [b('Not verified yet: there is no national minimum; each graduate school and program sets its own. Check the program page.', 'এখনো যাচাই হয়নি: কোনো জাতীয় minimum নেই; প্রতিটি graduate school আর program নিজে ঠিক করে। Program page দেখুন।')],
          [US_GATECH_GRAD],
          { status: 'not-verified' },
        ),
      ],
    },
    { id: 'language', title: b('English and tests', 'ইংরেজি আর test'), items: [english('english')] },
    {
      id: 'funding',
      title: b('Funding and scholarships', 'Funding আর scholarship'),
      items: [
        qa(
          'assistantships',
          b("Can you get funding for a Master's?", "Master's-এর জন্য funding পাওয়া যায়?"),
          [b('Graduate students have more financial aid opportunities, often as research or teaching assistantships that may cover tuition and pay a monthly stipend (U.S. Embassy Dhaka). EducationUSA notes most awards cover only part of costs and may not be available to first-year international students; scholarship and grant deadlines can be as early as 18 months before your start date.', 'Graduate student-দের financial aid-এর সুযোগ বেশি, প্রায়ই research বা teaching assistantship হিসেবে, যা tuition দিতে আর মাসিক stipend দিতে পারে (U.S. Embassy ঢাকা)। EducationUSA বলে বেশিরভাগ award খরচের একাংশ দেয়, আর প্রথম বর্ষের international student-রা নাও পেতে পারেন; scholarship আর grant-এর শেষ তারিখ শুরুর ১৮ মাস আগেও হতে পারে।')],
          [US_EMBASSY_EDUSA, US_EDUSA_GRAD_FUNDS],
        ),
        qa(
          'fulbright',
          b('What is the Fulbright scholarship for Bangladesh?', 'Bangladesh-এর জন্য Fulbright scholarship কী?'),
          [
            b(
              "A U.S. government program for a master's degree in the United States. For the 2027-2028 round, Bangladeshi citizens living in Bangladesh needed a four-year bachelor's with an outstanding record, at least two years of relevant full-time work experience, and TOEFL 90 or IELTS 7; applications closed on 11 July 2026.",
              "United States-এ master's-এর জন্য U.S. সরকারের একটি program। ২০২৭-২০২৮ round-এ Bangladesh-এ বসবাসকারী Bangladesh-এর নাগরিকদের লাগত চমৎকার ফলসহ চার বছরের bachelor's, অন্তত দুই বছরের প্রাসঙ্গিক full-time কাজের অভিজ্ঞতা, আর TOEFL 90 বা IELTS 7; আবেদন ১১ July ২০২৬-এ বন্ধ হয়েছে।",
            ),
            b('Exactly what the grant pays is not stated in the announcement read for this guide — not verified here.', 'Grant ঠিক কী কী খরচ দেয়, তা এই guide-এর জন্য পড়া announcement-এ লেখা নেই — এখানে যাচাই হয়নি।'),
          ],
          [US_FULBRIGHT_BD],
          { status: 'partly-verified' },
        ),
        { embed: 'scholarships' },
      ],
    },
    {
      id: 'apply',
      title: b('Applying', 'আবেদন'),
      items: [
        qa(
          'process',
          b("How do you apply for a Master's?", "Master's-এ কীভাবে আবেদন করবেন?"),
          [b("Apply to each university's graduate school by its deadline, and contact professors in your department early — they play an important role in choosing funding recipients. After admission, in order: financial evidence → I-20 (aim to hold it well over 3.5 months before the start date, because of the Dhaka interview wait) → SEVIS fee → DS-160 and visa fee → book the appointment → visa interview → enter within 30 days before the start.", 'প্রতিটি university-র graduate school-এ তার শেষ তারিখের মধ্যে আবেদন করুন, আর আপনার department-এর professor-দের সঙ্গে আগেভাগে যোগাযোগ করুন — funding-প্রাপক বাছাইয়ে তাঁদের গুরুত্বপূর্ণ ভূমিকা থাকে। ভর্তির পরে এই ক্রমে: আর্থিক প্রমাণ → I-20 (start date-এর ৩.৫ মাসের বেশ আগে হাতে পাওয়ার লক্ষ্য, ঢাকার interview অপেক্ষার কারণে) → SEVIS fee → DS-160 ও visa fee → appointment বুক → visa interview → শুরুর ৩০ দিনের মধ্যে প্রবেশ।')],
          [US_EDUSA_GRAD_FUNDS, US_VISA],
          { kind: 'guidance' },
        ),
      ],
    },
    ...commonTail('masters'),
  ],
};

// ------------------------------------------------------------------ PhD

const PHD: DegreeGuide = {
  level: 'phd',
  card: b("Research doctorate · after a bachelor's or master's", "গবেষণা doctorate · bachelor's বা master's-এর পরে"),
  intro: b(
    "A U.S. PhD is the highest academic degree, earned through graduate coursework, usually a qualifying examination, and a dissertation. Funding through teaching or research assistantships, with a tuition waiver and/or stipend, is very common at PhD level. F-1 admission is for duration of status (the fixed-period rule was vacated in November 2026), so a longer PhD is handled through your DSO and I-20, not a USCIS extension of stay.",
    "U.S.-এর PhD সর্বোচ্চ academic degree — graduate coursework, সাধারণত একটি qualifying examination, আর dissertation-এর মাধ্যমে অর্জিত হয়। PhD level-এ teaching বা research assistantship-এর মাধ্যমে tuition waiver আর/অথবা stipend খুবই প্রচলিত। F-1-এ প্রবেশ duration of status অনুযায়ী (নির্দিষ্ট-সময়ের নিয়ম November ২০২৬-এ বাতিল), তাই লম্বা PhD DSO আর I-20 দিয়েই সামলানো হয়, USCIS extension of stay দিয়ে নয়।",
  ),
  costs: { official: [VISA_FEE, SEVIS], estimates: [INTEGRITY, I765, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'master',
          b('What do you need for a PhD in the United States?', 'United States-এ PhD-তে কী লাগে?'),
          [
            b(
              "A PhD follows graduate study beyond the bachelor's and/or master's degree, so a recognised bachelor's (and at some universities a master's) is the starting point. Admission, research fit and funding are decided by each department; professors play an important role in choosing funding recipients, so contact them early.",
              "PhD bachelor's আর/অথবা master's-এর পরের graduate পড়াশোনা, তাই স্বীকৃত bachelor's (কিছু university-তে master's) থেকে শুরু। ভর্তি, গবেষণার মিল আর funding প্রতিটি department ঠিক করে; funding-প্রাপক বাছাইয়ে professor-দের গুরুত্বপূর্ণ ভূমিকা থাকে, তাই আগেভাগে যোগাযোগ করুন।",
            ),
            b('Research proposal, interview and minimum GPA: not verified yet as general rules — each program states its own.', 'Research proposal, interview আর minimum GPA: সাধারণ নিয়ম হিসেবে এখনো যাচাই হয়নি — প্রতিটি program নিজের শর্ত জানায়।'),
            CHECK_UNI,
          ],
          [US_EDUSA_GRAD_FUNDS, US_GATECH_GRAD],
          { status: 'partly-verified' },
        ),
      ],
    },
    { id: 'language', title: b('English and tests', 'ইংরেজি আর test'), items: [english('english')] },
    {
      id: 'funding',
      title: b('Funded or self-funded', 'Funded নাকি নিজের খরচে'),
      items: [
        qa(
          'funded',
          b('How are PhDs funded?', 'PhD-র খরচ কীভাবে চলে?'),
          [
            b(
              'The main types of university support are fellowships, teaching assistantships, research assistantships and administrative assistantships — working as a teaching or research assistant in exchange for a tuition waiver and/or a stipend is very common at PhD level. Understand the duties and the level of funding before accepting.',
              'University-র সহায়তার প্রধান ধরন: fellowship, teaching assistantship, research assistantship আর administrative assistantship — tuition waiver আর/অথবা stipend-এর বিনিময়ে teaching বা research assistant হিসেবে কাজ PhD level-এ খুবই প্রচলিত। গ্রহণের আগে দায়িত্ব আর funding-এর পরিমাণ বুঝে নিন।',
            ),
            b(
              'Self-funded: you must show funds for tuition and living expenses for your I-20. Stipend and tuition amounts are set by each university and are not verified here.',
              'নিজের খরচে: I-20-এর জন্য tuition আর থাকার খরচের টাকা দেখাতে হবে। Stipend আর tuition-এর অঙ্ক প্রতিটি university ঠিক করে, এখানে যাচাই হয়নি।',
            ),
          ],
          [US_EDUSA_GRAD_FUNDS, US_FUNDS],
          { status: 'partly-verified' },
        ),
        qa(
          'length',
          b('What if your PhD takes longer than the I-20 end date?', 'PhD I-20-এর শেষ তারিখের বেশি লাগলে কী হবে?'),
          [b('Talk to your DSO well before the I-20 program end date about a program extension in SEVIS, with updated financial evidence. Because admission is for duration of status (the November 2026 court decision vacated the fixed-period rule), you do not file a USCIS extension of stay just to finish the PhD. An appeal could change this, so check with your DSO each year.', 'I-20-এর program end date-এর অনেক আগেই হালনাগাদ আর্থিক প্রমাণসহ SEVIS-এ program extension নিয়ে DSO-র সঙ্গে কথা বলুন। প্রবেশ duration of status অনুযায়ী বলে (November ২০২৬-এ আদালত নির্দিষ্ট-সময়ের নিয়ম বাতিল করেছে) শুধু PhD শেষ করতে USCIS extension of stay দিতে হয় না। Appeal-এ বদলাতে পারে, তাই প্রতি বছর DSO-র কাছে জেনে নিন।')],
          [US_I539, US_VISA],
        ),
      ],
    },
    {
      id: 'apply',
      title: b('Applying', 'আবেদন'),
      items: [
        qa(
          'process',
          b('How do you apply for a PhD?', 'PhD-তে কীভাবে আবেদন করবেন?'),
          [b("Find programs and professors whose research fits yours, contact them early, and apply to each graduate school by its deadline — funding deadlines can be as early as 18 months before you start. After admission and a funding offer, in order: I-20 (aim to hold it well over 3.5 months before the start date) → SEVIS fee → DS-160 and visa fee → book the appointment → visa interview → enter within 30 days before the start.", 'যে program আর professor-দের গবেষণা আপনার সঙ্গে মেলে, তাঁদের খুঁজে আগেভাগে যোগাযোগ করুন, আর প্রতিটি graduate school-এ তার শেষ তারিখের মধ্যে আবেদন করুন — funding-এর শেষ তারিখ শুরুর ১৮ মাস আগেও হতে পারে। ভর্তি আর funding-এর offer-এর পরে এই ক্রমে: I-20 (start date-এর ৩.৫ মাসের বেশ আগে হাতে পাওয়ার লক্ষ্য) → SEVIS fee → DS-160 ও visa fee → appointment বুক → visa interview → শুরুর ৩০ দিনের মধ্যে প্রবেশ।')],
          [US_EDUSA_GRAD_FUNDS, US_VISA],
          { kind: 'guidance' },
        ),
      ],
    },
    ...commonTail('phd'),
  ],
};

// ------------------------------------------------------------------ the country

export const US_GUIDE: CountryGuide = {
  code: 'US',
  checkedAt: US_READ,
  sourcesPerSection: true,
  intro: b(
    "The United States has over 4,000 accredited colleges and universities offering bachelor's, master's and PhD degrees in English. Each university runs its own admission; after admission you receive a Form I-20 and apply for the F-1 student visa at the U.S. Embassy in Dhaka. F-1 students are admitted for duration of status; a fixed-period rule was vacated by a court on 16 November 2026 (an appeal is possible). Dhaka F/M/J interview wait was 3.5 months in the 24 November 2026 table, so apply early. This guide is built from the State Department, the U.S. Embassy in Dhaka, DHS, USCIS and university pages.",
    "United States-এ ৪,০০০-এর বেশি স্বীকৃত college আর university ইংরেজিতে bachelor's, master's আর PhD পড়ায়। প্রতিটি university নিজের ভর্তি চালায়; ভর্তির পরে Form I-20 পেয়ে ঢাকার U.S. Embassy-তে F-1 student visa-র আবেদন। F-1 student-রা duration of status অনুযায়ী থাকার অনুমতি পান; নির্দিষ্ট-সময়ের নিয়ম ১৬ November ২০২৬-এ আদালত বাতিল করেছে (appeal হতে পারে)। ২৪ November ২০২৬-এর table-এ ঢাকায় F/M/J interview-এর অপেক্ষা ছিল ৩.৫ মাস, তাই আগেভাগে আবেদন করুন। এই guide State Department, ঢাকার U.S. Embassy, DHS, USCIS আর university-র page থেকে তৈরি।",
  ),
  overview: [
    qa(
      'system',
      b('How does U.S. higher education work for international students?', 'International student-দের জন্য U.S.-এর উচ্চশিক্ষা কেমন?'),
      [
        b(
          "A bachelor's degree takes about four years; graduate programs (master's and doctoral) follow it. The academic year usually runs from September to May. There is no national application system: you apply to each university, which must be accredited and certified by SEVP to issue the I-20 you need for an F-1 visa.",
          "Bachelor's degree-তে প্রায় চার বছর লাগে; তারপর graduate program (master's আর doctoral)। শিক্ষাবর্ষ সাধারণত September থেকে May। কোনো জাতীয় আবেদন ব্যবস্থা নেই: প্রতিটি university-তে আবেদন করতে হয়, আর F-1 visa-র জন্য দরকারি I-20 দিতে university-কে accredited আর SEVP-স্বীকৃত হতে হয়।",
        ),
      ],
      [US_EDUSA_UG_APPLY, US_EMBASSY_EDUSA, US_VISA],
    ),
    qa(
      'mistakes',
      b('Which mistakes should you avoid?', 'কোন ভুলগুলো এড়াবেন?'),
      [b('Points from the official sources:', 'Official source থেকে:')],
      [US_WORK, US_VISA, US_I539, US_EMBASSY_EDUSA, US_TRAINING, US_SOCIAL_VETTING, US_WAIT_TIMES],
      {
        kind: 'guidance',
        list: [
          b('Applying to an institution that is not accredited or not SEVP-certified.', 'Accredited নয় বা SEVP-স্বীকৃত নয় এমন প্রতিষ্ঠানে আবেদন।'),
          b('Working off campus without authorisation — your SEVIS record is terminated.', 'অনুমোদন ছাড়া campus-এর বাইরে কাজ — আপনার SEVIS record বাতিল হয়।'),
          b('Counting on on-campus jobs or aid to pay living costs.', 'থাকার খরচ চালাতে campus-এর চাকরি বা aid-এর উপর নির্ভর করা।'),
          b('Changing major, transferring or dropping below full time without asking your DSO first.', 'DSO-কে আগে না জিজ্ঞেস করে major বদল, transfer বা full-time-এর কম course নেওয়া।'),
          b('Taking 12 months of full-time CPT, which removes OPT eligibility.', '১২ মাস full-time CPT নেওয়া, যাতে OPT-র যোগ্যতা থাকে না।'),
          b('Arriving more than 30 days before your program, keeping social media private for the visa vetting, booking the Dhaka interview late, or paying the $250 Visa Integrity Fee to anyone before it appears on the official fee schedule.', 'Program শুরুর ৩০ দিনের বেশি আগে পৌঁছানো, visa যাচাইয়ের জন্য social media private রাখা, ঢাকার interview দেরিতে বুক করা, বা official fee schedule-এ আসার আগে কাউকে $250 Visa Integrity Fee দেওয়া।'),
        ],
      },
    ),
  ],
  faqs: [
    qa('requirements', b("What do you need to study a Bachelor's in the United States from Bangladesh?", "Bangladesh থেকে United States-এ Bachelor's পড়তে কী কী লাগে?"), [b('SSC/HSC results and transcripts, English test scores (and SAT/ACT where required), essays and recommendations; then financial evidence, the I-20, the SEVIS fee and an F-1 visa. Each university sets its own requirements.', 'SSC/HSC-র ফল আর transcript, English test score (আর লাগলে SAT/ACT), essay আর সুপারিশপত্র; তারপর আর্থিক প্রমাণ, I-20, SEVIS fee আর F-1 visa। প্রতিটি university নিজের শর্ত ঠিক করে।')], [US_EMBASSY_EDUSA, US_EDUSA_UG_APPLY, US_VISA]),
    qa('hsc', b("Can you go straight into a Bachelor's after HSC?", "HSC শেষ করে কি সরাসরি Bachelor's-এ যাওয়া যায়?"), [b('Yes, at many universities: for example UC San Diego lists the HSC for Bangladesh, Penn State asks for SSC and HSC results, and Texas State expects a B average (recalculated GPA of at least 2.74/4). Grades and tests are set by each university.', 'হ্যাঁ, অনেক university-তে: যেমন UC San Diego Bangladesh-এর জন্য HSC তালিকায় রেখেছে, Penn State SSC আর HSC-র ফল চায়, আর Texas State গড়ে B আশা করে (পুনর্গণিত GPA অন্তত 2.74/4)। Grade আর test প্রতিটি university ঠিক করে।')], [US_UCSD_INTL, US_PSU_BD, US_TXST_BD]),
    qa('cost', b('How much does it cost to study in the United States?', 'United States-এ পড়াশোনার খরচ কত?'), [b('There is no single figure. The U.S. Embassy in Dhaka gives yearly tuition of about $15,000 to over $60,000; living costs depend on the city and appear on your I-20. Official fees now: F-1 visa application $185 and SEVIS fee $350 (no visa issuance fee for Bangladeshi citizens). A Visa Integrity Fee of at least $250 exists in the 2025 law but was not on the State Department fee schedule read 14 December 2026 — do not pay it yet, keep $250 aside. Later OPT Form I-765 is $470 online / $520 paper.', 'একক কোনো অঙ্ক নেই। ঢাকার U.S. Embassy-র হিসাবে বছরে tuition প্রায় $15,000 থেকে $60,000-এর বেশি; থাকার খরচ শহরের উপর নির্ভর করে আর I-20-তে লেখা থাকে। এখনকার official fee: F-1 visa application $185 আর SEVIS fee $350 (Bangladesh-এর নাগরিকদের visa issuance fee নেই)। ২০২৫-এর আইনে অন্তত $250 Visa Integrity Fee আছে, কিন্তু ১৪ December ২০২৬-এ পড়া State Department fee schedule-এ তা নেই — এখন দেবেন না, $250 আলাদা রাখুন। পরে OPT-র Form I-765 online $470 / কাগজে $520।')], [US_EMBASSY_EDUSA, US_FEES, US_SEVIS_FEE, US_RECIPROCITY_BD, US_INTEGRITY, US_I765_FEE], { status: 'partly-verified' }),
    qa('ielts', b('How much IELTS do you need for the United States?', 'United States-এ IELTS কত লাগে?'), [b('The visa sets no score and there is no official general range: each university and program sets its own (check its admissions page, English proficiency section; scholarships can ask for more, e.g. Fulbright Bangladesh IELTS 7 in 2027-2028). Almost all universities ask Bangladeshi students for TOEFL, IELTS or PTE. If your score is short, some institutions offer conditional admission with Intensive English training, and community colleges may use their own assessment — ask which program the I-20 will name before accepting.', 'Visa-য় কোনো score ঠিক করা নেই, official কোনো সাধারণ range-ও নেই: প্রতিটি university আর program নিজে ঠিক করে (তার admissions page-এর English proficiency অংশ দেখুন; scholarship বেশি চাইতে পারে, যেমন Fulbright Bangladesh ২০২৭-২০২৮-এ IELTS 7)। প্রায় সব university Bangladesh-এর student-দের কাছে TOEFL, IELTS বা PTE চায়। Score কম হলে কিছু প্রতিষ্ঠান Intensive English training-সহ conditional admission দেয়, আর community college নিজের assessment ব্যবহার করতে পারে — গ্রহণের আগে I-20-তে কোন program-এর নাম থাকবে জেনে নিন।')], [US_EMBASSY_EDUSA, US_EDUSA_UG_TESTS, US_EDUSA_IEP, US_EDUSA_CC_TESTS, US_FULBRIGHT_BD]),
    qa('visa', b('What do you need for the F-1 student visa?', 'F-1 student visa-র জন্য কী কী লাগে?'), [b('In order: admission to an SEVP-certified school → Form I-20 → SEVIS fee ($350, needs the I-20) → DS-160 → $185 fee → book the appointment (plan on booking only after the I-20; social media profiles public) → in-person interview at the U.S. Embassy in Dhaka (no interview waiver for F-1) → enter no more than 30 days before your program (visa can be issued up to 365 days before). Dhaka next F/M/J appointment was 3.5 months away in the 24 November 2026 table, so aim to hold the I-20 well over 3.5 months before the start date. The visa for Bangladeshi citizens is multiple-entry, valid up to 60 months, with no issuance fee.', 'এই ক্রমে: SEVP-স্বীকৃত school-এ ভর্তি → Form I-20 → SEVIS fee ($350, I-20 লাগবে) → DS-160 → $185 fee → appointment বুক (I-20-এর পরেই বুক করার পরিকল্পনা করুন; social media profile public) → ঢাকার U.S. Embassy-তে সশরীরে interview (F-1-এর interview waiver নেই) → program শুরুর ৩০ দিনের বেশি আগে নয় এমন সময়ে প্রবেশ (visa দেওয়া যায় শুরুর ৩৬৫ দিন আগে পর্যন্ত)। ২৪ November ২০২৬-এর table-এ ঢাকায় F/M/J পরের appointment ছিল ৩.৫ মাসে, তাই start date-এর ৩.৫ মাসের বেশ আগে I-20 হাতে পাওয়ার লক্ষ্য রাখুন। Bangladesh-এর নাগরিকদের visa multiple-entry, সর্বোচ্চ ৬০ মাস মেয়াদি, issuance fee নেই।')], [US_VISA, US_SEVIS_FEE, US_FEES, US_RECIPROCITY_BD, US_INTERVIEW_WAIVER, US_WAIT_TIMES, US_SOCIAL_VETTING, US_SITS_I20, US_EMBASSY_EDUSA]),
    qa('work', b('Can you work while studying in the United States?', 'United States-এ পড়ার পাশাপাশি কাজ করা যায়?'), [b('On campus up to 20 hours a week while school is in session. Off-campus work only after one full academic year and only with authorisation (CPT, OPT or economic hardship). Unauthorised work ends your status.', 'Class চলাকালীন campus-এর ভেতরে সপ্তাহে ২০ ঘণ্টা পর্যন্ত। Campus-এর বাইরে কাজ শুধু এক পূর্ণ শিক্ষাবর্ষ পরে আর শুধু অনুমোদন নিয়ে (CPT, OPT বা আর্থিক কষ্ট)। অননুমোদিত কাজে আপনার status শেষ হয়ে যায়।')], [US_WORK, US_CPT, US_OPT]),
    qa('scholarships', b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'), [b("Yes, mostly at graduate level: assistantships (tuition waiver and/or stipend) are very common for PhDs, and Fulbright funds master's study for Bangladeshi professionals. Undergraduate aid is competitive and seldom covers more than tuition.", "হ্যাঁ, মূলত graduate level-এ: PhD-তে assistantship (tuition waiver আর/অথবা stipend) খুবই প্রচলিত, আর Fulbright Bangladesh-এর পেশাজীবীদের master's-এর খরচ দেয়। Undergraduate aid প্রতিযোগিতামূলক, আর খুব কমই tuition-এর বেশি দেয়।")], [US_EDUSA_GRAD_FUNDS, US_FULBRIGHT_BD, US_EMBASSY_EDUSA]),
    qa('after', b('What are the options to work in the United States after your studies?', 'পড়া শেষে United States-এ কাজের সুযোগ কী?'), [b('OPT: up to 12 months of work related to your major, plus a 24-month STEM OPT extension for eligible STEM degrees with an E-Verify employer. Form I-765 costs $470 online / $520 paper. OPT is temporary; it does not promise permanent residence.', 'OPT: major-এর সঙ্গে সম্পর্কিত কাজে সর্বোচ্চ ১২ মাস, আর যোগ্য STEM degree-তে E-Verify নিয়োগকর্তার কাছে ২৪ মাসের STEM OPT extension। Form I-765 online $470 / কাগজে $520। OPT অস্থায়ী; স্থায়ী বসবাসের নিশ্চয়তা দেয় না।')],[US_OPT, US_STEM_OPT, US_I765_FEE]),
    qa('stay', b('What changed for F-1 students in 2026?', '২০২৬-এ F-1 student-দের জন্য কী বদলেছে?'), [b('Now: duration of status (D/S) — stay while you maintain F-1 status and study full time, extend your program through your DSO before the I-20 end date, and depart within 60 days after your program/OPT. History: a DHS fixed-period rule (up to four years, 30-day departure) was vacated by a federal court on 16 November 2026. USCIS says DHS disagrees and is contemplating next steps; whether an appeal follows, and how current students would be treated if the rule returned, is not stated on the official pages checked — ask your DSO first if anything changes.', 'এখন: duration of status (D/S) — F-1 status বজায় রেখে full-time পড়লে থাকা যায়, I-20-এর end date-এর আগে DSO দিয়ে program বাড়ানো যায়, আর program/OPT শেষে ৬০ দিনের মধ্যে দেশ ছাড়তে হয়। ইতিহাস: DHS-এর নির্দিষ্ট-সময়ের নিয়ম (সর্বোচ্চ চার বছর, ৩০ দিনে দেশ ছাড়া) ১৬ November ২০২৬-এ federal court বাতিল করেছে। USCIS বলে DHS একমত নয়, পরের পদক্ষেপ ভাবছে; appeal হবে কিনা, আর নিয়ম ফিরলে তখনকার student-দের ক্ষেত্রে কী হবে, দেখা official page-এ বলা নেই — কিছু বদলালে আগে DSO-কে জিজ্ঞেস করুন।')], [US_I539, US_VISA, US_SITS_MAINTAIN]),
    qa('funds', b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'), [b('No national amount: enough for tuition and living expenses for your period of study, as calculated by your university — the amount is on your I-20. Bank statements, sponsor documents, aid or scholarship letters and employer salary letters are accepted.', 'জাতীয় কোনো অঙ্ক নেই: university-র হিসাব অনুযায়ী পড়ার সময়ের tuition আর থাকার খরচের মতো টাকা — অঙ্কটা I-20-তে লেখা থাকে। Bank statement, sponsor-এর document, aid বা scholarship-এর চিঠি আর নিয়োগকর্তার বেতনের চিঠি গ্রহণযোগ্য।')], [US_FUNDS]),
    qa('documents', b('Which documents are needed?', 'কী কী documents লাগে?'), [b('Before admission (university): passport, SSC/HSC or degree transcripts with translations, test scores, essays or statement of purpose, recommendations, and for graduate programs a CV. After admission (visa): financial evidence, I-20, SEVIS fee receipt, DS-160 confirmation, visa fee receipt and the interview. Scholarship documents are separate.', 'ভর্তির আগে (university): passport, SSC/HSC বা degree-র transcript অনুবাদসহ, test score, essay বা statement of purpose, সুপারিশপত্র, আর graduate program-এ CV। ভর্তির পরে (visa): আর্থিক প্রমাণ, I-20, SEVIS fee-র রসিদ, DS-160 confirmation, visa fee-র রসিদ আর interview। Scholarship-এর document আলাদা।')], [US_PSU_BD, US_VISA, US_FUNDS, US_FULBRIGHT_BD]),
    qa('masters', b("What do you need for a Master's?", "Master's-এ কী লাগে?"), [b("A bachelor's the university recognises (many describe a four-year Bangladeshi degree), English scores and the program's documents; funding is often through assistantships.", "University যে bachelor's স্বীকার করে (অনেকে Bangladesh-এর চার বছরের degree-র কথা বলে), English score আর program-এর document; funding প্রায়ই assistantship-এর মাধ্যমে।")], [US_GATECH_GRAD, US_SYRACUSE_GRAD, US_UNR_GRAD]),
    qa('phd', b('What do you need for a PhD?', 'PhD-তে কী লাগে?'), [b('A recognised degree, a research fit with a department, and usually funding through a fellowship or assistantship. A longer PhD is extended through your DSO/I-20 under duration of status.', 'স্বীকৃত degree, department-এর সঙ্গে গবেষণার মিল, আর সাধারণত fellowship বা assistantship-এর funding। লম্বা PhD duration of status অনুযায়ী DSO/I-20 দিয়ে বাড়ানো হয়।')],[US_EDUSA_GRAD_FUNDS, US_I539]),
    qa('universities', b('Which universities are there?', 'কোন কোন university আছে?'), [b('Over 4,000 accredited institutions. Examples on each degree page — Georgia Institute of Technology, Pennsylvania State University, Syracuse University, Texas State University, University of California San Diego and University of Nevada, Reno — are listed alphabetically, not ordered by quality.', '৪,০০০-এর বেশি স্বীকৃত প্রতিষ্ঠান। প্রতিটি degree page-এ উদাহরণ — Georgia Institute of Technology, Pennsylvania State University, Syracuse University, Texas State University, University of California San Diego আর University of Nevada, Reno — বর্ণানুক্রমে, মান অনুযায়ী সাজানো নয়।')], [US_EMBASSY_EDUSA]),
    qa('bangladesh', b('What should a Bangladeshi student know?', 'Bangladesh-এর student-দের কী জানা দরকার?'), [
      b('Verified for Bangladesh: visa applicants appear in person for an interview at the U.S. Embassy in Dhaka; the F-1 visa for Bangladeshi citizens has no issuance fee and is multiple-entry for up to 60 months; free advising is available from EducationUSA at the American Center in Dhaka; Fulbright funds master\'s study for Bangladeshi citizens; universities such as Penn State ask for SSC and HSC with a line-by-line English translation. Dhaka F/M/J next interview appointment was 3.5 months in the 24 November 2026 table; F-1/F-2 social media profiles must be public; spouse/minor children may come on F-2 but may not work. Other Bangladesh-specific requirements: not verified yet.', 'Bangladesh-এর জন্য যাচাই করা: visa-র আবেদনকারীরা ঢাকার U.S. Embassy-তে সশরীরে interview দেন; Bangladesh-এর নাগরিকদের F-1 visa-য় issuance fee নেই, আর এটা সর্বোচ্চ ৬০ মাসের multiple-entry; ঢাকার American Center-এ EducationUSA বিনামূল্যে পরামর্শ দেয়; Fulbright Bangladesh-এর নাগরিকদের master\'s-এর খরচ দেয়; Penn State-এর মতো university লাইন-বাই-লাইন ইংরেজি অনুবাদসহ SSC আর HSC চায়। ২৪ November ২০২৬-এর table-এ ঢাকায় F/M/J পরের interview appointment ছিল ৩.৫ মাসে; F-1/F-2-এর social media profile public রাখতে হয়; স্বামী/স্ত্রী ও নাবালক সন্তান F-2-তে আসতে পারবেন কিন্তু কাজ করতে পারবেন না। অন্যান্য Bangladesh-নির্দিষ্ট শর্ত: এখনো যাচাই হয়নি।'),
    ], [US_EMBASSY_EDUSA, US_RECIPROCITY_BD, US_FULBRIGHT_BD, US_PSU_BD, US_VISA, US_WAIT_TIMES, US_SOCIAL_VETTING, US_DEPENDENTS]),
  ],
  life: [
    qa('arrival', b('When can you arrive, and what happens then?', 'কখন পৌঁছাতে পারবেন, তারপর কী?'), [b('No more than 30 days before your program start date. You are admitted for duration of status (D/S); check your I-94, keep your I-20 and passport valid, stay enrolled full time, and depart within 60 days after your program/OPT unless you transfer, start a new program or change status.', 'Program শুরুর ৩০ দিনের বেশি আগে নয়। Duration of status (D/S) অনুযায়ী থাকার অনুমতি পাবেন; I-94 দেখুন, I-20 আর passport বৈধ রাখুন, full-time ভর্তি থাকুন, আর transfer, নতুন program বা status বদল না করলে program/OPT শেষে ৬০ দিনের মধ্যে দেশ ছাড়ুন।')],[US_VISA, US_I539]),
    qa('health', b('How does healthcare work?', 'চিকিৎসা ব্যবস্থা কেমন?'), [b('Not verified yet as a national rule for students: many universities require a student health plan. Check your university.', 'Student-দের জন্য জাতীয় নিয়ম হিসেবে এখনো যাচাই হয়নি: অনেক university student health plan বাধ্যতামূলক করে। আপনার university দেখুন।')], [US_VISA], { status: 'not-verified' }),
  ],
  documents: US_DOCUMENTS,
  degrees: { bachelors: BACHELORS, masters: MASTERS, phd: PHD },
  factors: [
    { id: 'public-tuition', kind: 'estimate', status: 'partly-verified', value: { min: 15000, max: 60000, unit: 'USD/year', text: b('About $15,000 to over $60,000 a year depending on the university (U.S. Embassy Dhaka); not split by public/private.', 'University অনুযায়ী বছরে প্রায় $15,000 থেকে $60,000-এর বেশি (U.S. Embassy ঢাকা); সরকারি/বেসরকারি আলাদা করা নয়।') }, source: US_EMBASSY_EDUSA },
    { id: 'funds-to-show', kind: 'fact', status: 'not-verified' },
    { id: 'living-cost', kind: 'estimate', status: 'not-verified' },
    { id: 'work-during-study', kind: 'fact', status: 'verified', value: { max: 20, unit: 'hours/week', text: b('On campus up to 20 hours a week while school is in session; off campus only with authorisation after one academic year.', 'Class চলাকালীন campus-এ সপ্তাহে ২০ ঘণ্টা পর্যন্ত; campus-এর বাইরে শুধু এক শিক্ষাবর্ষ পরে অনুমোদন নিয়ে।') }, source: US_WORK },
    { id: 'post-study-stay', kind: 'fact', status: 'verified', value: { min: 12, max: 36, unit: 'months', text: b('OPT up to 12 months; plus a 24-month STEM OPT extension for eligible STEM degrees. I-765 $470 online / $520 paper.', 'OPT সর্বোচ্চ ১২ মাস; যোগ্য STEM degree-তে আরও ২৪ মাসের STEM OPT extension। I-765 online $470 / কাগজে $520।') }, source: US_OPT },
    { id: 'english-programs', kind: 'fact', status: 'verified', value: { unit: 'programs', text: b('Programs are taught in English; no national IELTS minimum or official general range — each university/program sets the TOEFL/IELTS/PTE score.', 'Program ইংরেজিতে পড়ানো হয়; জাতীয় IELTS minimum বা official সাধারণ range নেই — প্রতিটি university/program TOEFL/IELTS/PTE score ঠিক করে।') }, source: US_EMBASSY_EDUSA },
    { id: 'visa-fee', kind: 'fact', status: 'verified', value: { min: 185, unit: 'USD', text: b('$185 visa application fee plus the $350 SEVIS fee; no issuance fee for Bangladeshi citizens. $250 Visa Integrity Fee in law but not yet on the fee schedule (partly verified).', '$185 visa application fee, সঙ্গে $350 SEVIS fee; Bangladesh-এর নাগরিকদের issuance fee নেই। $250 Visa Integrity Fee আইনে আছে কিন্তু এখনো fee schedule-এ নেই (আংশিক যাচাই)।') }, source: US_FEES },
  ],
};
