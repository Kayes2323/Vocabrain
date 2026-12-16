import type { Bilingual, SourceRef } from '@/lib/models';
import type { CountryGuide, DegreeGuide, GuideAnswer, GuideCost, GuideDocument, GuideKind, GuideStatus } from '@/lib/abroad/guides';
import {
  NO_AFTER,
  NO_COSTS,
  NO_ENTRY,
  NO_GOV_ADOPTED,
  NO_NHH_BD,
  NO_SCHOLARSHIPS,
  NO_TUITION,
  NO_UDI_FAMILY,
  NO_UDI_FEES,
  NO_UDI_JOBSEEKER,
  NO_UDI_PERMIT,
  NO_UDI_WAIT,
  NO_UIB_HOUSING,
  NO_UIO_FINANCE,
  NO_UIO_HEALTH,
  NO_UIO_HOUSING,
  NO_EMB_RP,
  NO_GOV_FEES,
  NO_GSU,
  NO_GSU_LANG,
  NO_NTNU_APPLY,
  NO_NTNU_ENGLISH,
  NO_NTNU_FEES,
  NO_READ,
  NO_STORTING_FEES,
  NO_UIO_FEE_TABLE,
  NO_UIO_FEES,
  NO_UIO_MASTER,
  NO_BI_BACHELOR,
  NO_BI_PRES,
  NO_DK_VFS,
  NO_DK_VFS_MOVE,
  NO_EMB_BD,
  NO_ERASMUS_AMOUNT,
  NO_ERASMUS_EU,
  NO_LANEKASSEN,
  NO_UIS_FEES,
  NO_UIS_SCHOL,
  NO_WAGE,
} from './no-sources';

/**
 * Norway reading guide, researched on its own from Norwegian official sources
 * (Study in Norway / HK-dir, regjeringen.no, stortinget.no, Norway in
 * Bangladesh and university pages). Nothing is taken from another country's
 * guide. Amounts stay in Norwegian kroner (NOK) and are never converted.
 * Norway is NOT tuition-free for students from outside the EU/EEA/Switzerland.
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
  'Requirements are not the same at every Norwegian university: each university and programme sets its own. Always check the official page of the university you apply to.',
  'Norway-র সব university-তে শর্ত এক নয়: প্রতিটি university আর programme নিজের শর্ত ঠিক করে। যে university-তে আবেদন করবেন, তার official page অবশ্যই দেখে নিন।',
);

const FEE_LAW = b(
  'Law change in force since 1 August 2026: the Storting adopted the Government proposal removing the rule that the fee must cover the full cost. Public institutions must still charge students from outside the EEA/Switzerland, but may now set a lower fee. That is why fees differ so much by university and year: for 2027/2028 the University of Oslo lists mostly NOK 186,000 or 218,000 a year for master\'s programmes (some rose from NOK 204,000 to 218,000), while NTNU lists NOK 182,500 or 212,850. Always use your own programme\'s current table, not last year\'s.',
  '১ August 2026 থেকে আইন বদল কার্যকর: fee-কে পুরো খরচের সমান হতে হবে — এই নিয়ম Storting সরকারের প্রস্তাব পাস করে তুলে দিয়েছে। সরকারি প্রতিষ্ঠানকে EEA/Switzerland-এর বাইরের student-দের কাছ থেকে fee এখনো নিতেই হবে, তবে এখন কম fee ঠিক করা যায়। তাই university আর বছর অনুযায়ী fee এত আলাদা: 2027/2028-এ University of Oslo master\'s-এ বেশিরভাগ programme-এ বছরে NOK 186,000 বা 218,000 (কিছু NOK 204,000 থেকে বেড়ে 218,000), আর NTNU-তে NOK 182,500 বা 212,850। গত বছরের নয়, নিজের programme-এর বর্তমান table ব্যবহার করুন।',
);

// ------------------------------------------------------------------ shared answers

const tuitionFree = (id: string) =>
  qa(
    id,
    b('Is studying in Norway free?', 'Norway-তে পড়াশোনা কি বিনা খরচে?'),
    [
      b(
        'Not for you: degree students from outside the EU/EEA/Switzerland must normally pay tuition at Norwegian public institutions (since autumn 2023; since 1 August 2026 institutions may charge less than full cost, but must still charge). Exemptions include doctoral candidates, exchange students and students in schemes such as NORPART, NORHED, NORSTIP, Students at Risk, Fulbright or Erasmus Mundus. Every student also pays a semester fee of about NOK 1,000 to the student welfare organisation. What you do now: open your programme page and note the fee for your start year — do not trust a "Norway is free" post.',
        'আপনার জন্য নয়: EU/EEA/Switzerland-এর বাইরের degree student-দের Norway-র সরকারি প্রতিষ্ঠানে সাধারণত tuition দিতে হয় (autumn 2023 থেকে; ১ August 2026 থেকে প্রতিষ্ঠান পুরো খরচের চেয়ে কম নিতে পারে, তবে fee নিতেই হবে)। ছাড় পান doctoral candidate, exchange student আর NORPART, NORHED, NORSTIP, Students at Risk, Fulbright বা Erasmus Mundus-এর মতো scheme-এর student। প্রত্যেক student student welfare organisation-কে প্রতি semester-এ প্রায় NOK 1,000 semester fee-ও দেন। আপনি এখন কী করবেন: নিজের programme page খুলে আপনার শুরুর বছরের fee লিখে রাখুন — "Norway ফ্রি" পোস্টে ভরসা করবেন না।',
      ),
    ],
    [NO_TUITION, NO_GOV_ADOPTED, NO_UIO_FEE_TABLE, NO_NTNU_FEES],
    { allDegrees: true, discrepancy: FEE_LAW },
  );

const permit = (id: string) =>
  qa(
    id,
    b('What do you need for a Norwegian study permit?', 'Norway-র study permit-এর জন্য কী কী লাগে?'),
    [
      b(
        'You need: admission to full-time study at an accredited (NOKUT-listed) institution, NOK 170,368 a year for living (2026–2027) plus tuition money or proof it is paid, somewhere to live, and circumstances showing you are likely to return home after your studies. From Bangladesh you register online in UDI\'s portal, pay the fee, then hand in your passport and documents at VFS Global with the signed cover letter. UDI decides.',
        'যা লাগবে: স্বীকৃত (NOKUT তালিকার) প্রতিষ্ঠানে full-time ভর্তি, থাকার জন্য বছরে NOK 170,368 (2026–2027) আর tuition-এর টাকা বা দেওয়ার প্রমাণ, থাকার জায়গা, আর পড়া শেষে দেশে ফেরার সম্ভাবনা দেখানো পরিস্থিতি। Bangladesh থেকে UDI-র portal-এ online রেজিস্টার করে fee দেন, তারপর স্বাক্ষর করা cover letter-সহ passport আর document VFS Global-এ জমা দেন। সিদ্ধান্ত নেয় UDI।',
      ),
      b(
        'Dhaka submission, step by step: the Danish Embassy in Dhaka represents Norway for residence permits (work, study etc.), so there is no Norway-branded centre — Norway in Bangladesh says to make an appointment with the VFS Centre for the Danish Embassy in Dhaka, which receives all residence permit applications for Norway. Address (Embassy of Denmark, um.dk): VFS Global, Denmark Visa Application Centre, Borak Mehnur, Level 7, 51/B Kemal Ataturk Avenue, Banani, Dhaka 1213; submission Sunday–Thursday 9 am–2 pm, passport collection 3–4 pm; helpline +88-09606 777 000 (landline/mobile) or +88-09666 911386 (mobile). Warning: the old Delta Life Tower, Gulshan address you may still see online ceased on 26 May 2024 when the centre moved to Banani — do not go there. Note the two official pages differ by case type: norway.no says book an appointment for a residence permit, while um.dk\'s no-appointment walk-in (Sun–Thu 9–2) is stated for short-term visas — as a study-permit applicant, follow the appointment route and confirm on the helpline before travelling.',
        'ঢাকায় জমা, ধাপে ধাপে: ঢাকার Danish Embassy residence permit-এর (কাজ, পড়া ইত্যাদি) ক্ষেত্রে Norway-র প্রতিনিধিত্ব করে, তাই Norway নামের আলাদা centre নেই — Norway in Bangladesh বলে ঢাকায় Danish Embassy-র VFS Centre-এ appointment নিতে, যারা Norway-র সব residence permit আবেদন গ্রহণ করে। ঠিকানা (Embassy of Denmark, um.dk): VFS Global, Denmark Visa Application Centre, Borak Mehnur, Level 7, 51/B Kemal Ataturk Avenue, Banani, Dhaka 1213; জমা রবি–বৃহস্পতিবার সকাল ৯টা–দুপুর ২টা, passport সংগ্রহ বিকেল ৩টা–৪টা; helpline +88-09606 777 000 (landline/mobile) বা +88-09666 911386 (mobile)। সতর্কতা: online-এ এখনো দেখা পুরনো Delta Life Tower, Gulshan ঠিকানা ২৬ May 2024-এ centre Banani-তে সরে যাওয়ার পর বন্ধ — ওখানে যাবেন না। খেয়াল করুন, দুই official page-এ case অনুযায়ী কথা আলাদা: norway.no residence permit-এর জন্য appointment নিতে বলে, আর um.dk-র appointment ছাড়া walk-in (রবি–বৃহস্পতি ৯টা–২টা) বলা হয়েছে short-term visa-র জন্য — study permit আবেদনকারী হিসেবে appointment-এর পথ ধরুন আর যাওয়ার আগে helpline-এ নিশ্চিত করুন।',
      ),
      b(
        'Fee (UDI, read 14 December 2026): NOK 5,400 if you are over 18, NOK 2,700 if under 18 — renewals cost the same. VFS also charges a service fee (um.dk confirms a fee is charged, and courier return costs extra), but neither norway.no nor um.dk states the amount, and the VFS website did not load its fee page on 14 December 2026 — so the amount is honestly not verified here; confirm it on the VFS helpline/website (vfsglobal.com/Denmark/Bangladesh) before you go, and do not pay any agent a quoted "VFS fee" without that check. Housing: UDI requires somewhere to live, but there is no national housing guarantee — the University of Oslo only prioritises some international students (apply by 1 June for autumn, 1 November for spring; rent roughly NOK 4,000–8,000 a month), while the University of Bergen guarantees housing to new international master\'s students who apply by 15 May / 1 November (rent NOK 3,800–8,800 in 2026). Processing time: UDI publishes no fixed number of months for first-time university study permits; its waiting-time guide (updated 26 November 2026, next update 22 December 2026) said applicants who applied before 1 December 2026 would get a decision before spring 2027 studies start, and UDI emails/texts monthly while you wait. Plan backwards from your start date, apply as early as your documents allow, and do not book a flight before the permit decision.',
        'Fee (UDI, পড়া ১৪ December 2026): বয়স ১৮-এর বেশি হলে NOK 5,400, কম হলে NOK 2,700 — renewal-এও একই। VFS-ও service fee নেয় (um.dk নিশ্চিত করে fee নেওয়া হয়, আর courier-এ ফেরত পাঠাতে বাড়তি লাগে), কিন্তু norway.no বা um.dk কেউই অঙ্কটা বলে না, আর ১৪ December 2026-এ VFS website-এর fee page খোলেনি — তাই অঙ্কটা এখানে সৎভাবে যাচাই হয়নি; যাওয়ার আগে VFS helpline/website-এ (vfsglobal.com/Denmark/Bangladesh) নিশ্চিত করুন, আর সেই যাচাই ছাড়া কোনো agent-কে বলা "VFS fee" দেবেন না। বাসা: UDI থাকার জায়গা চায়, তবে সারা দেশে housing guarantee নেই — University of Oslo কিছু আন্তর্জাতিক student-কে শুধু অগ্রাধিকার দেয় (autumn-এর জন্য ১ June, spring-এর জন্য ১ November-এর মধ্যে আবেদন; ভাড়া মাসে মোটামুটি NOK 4,000–8,000), আর University of Bergen নতুন আন্তর্জাতিক master\'s student-দের guarantee দেয় যদি ১৫ May / ১ November-এর মধ্যে আবেদন করেন (2026-এ ভাড়া NOK 3,800–8,800)। Processing সময়: প্রথমবারের university study permit-এর জন্য UDI নির্দিষ্ট মাসের হিসাব দেয় না; তাদের waiting-time guide (হালনাগাদ ২৬ November 2026, পরের হালনাগাদ ২২ December 2026) বলেছে ১ December 2026-এর আগে আবেদনকারীরা spring 2027-এর পড়া শুরুর আগে সিদ্ধান্ত পাবেন, আর অপেক্ষার সময় UDI প্রতি মাসে email/SMS পাঠায়। শুরুর তারিখ থেকে পিছিয়ে পরিকল্পনা করুন, document তৈরি হলেই যত আগে সম্ভব আবেদন করুন, আর permit-এর সিদ্ধান্তের আগে বিমানের ticket কাটবেন না।',
      ),
    ],
    [NO_UDI_PERMIT, NO_UDI_FEES, NO_UIO_HOUSING, NO_UIB_HOUSING, NO_UDI_WAIT, NO_EMB_RP, NO_EMB_BD, NO_DK_VFS, NO_DK_VFS_MOVE],
    { status: 'partly-verified', allDegrees: true },
  );

const funds = (id: string) =>
  qa(
    id,
    b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'),
    [
      b(
        'For 2026–2027: NOK 170,368 a year (NOK 15,488 a month for 11 months — the Lånekassen basic-support rate; in 2025–2026 it was NOK 166,859). One semester only: NOK 77,440 (autumn) or NOK 92,928 (spring). The 2027–2028 amount was not published in the sources read on 14 December 2026. The money can be student loans, grants, your own funds in a Norwegian bank account or the institution\'s deposit account, or income from a part-time job already offered in Norway. Tuition is extra: you must also have the tuition money or document that the year\'s tuition is paid (if one semester is paid, show the second semester\'s money in a Norwegian/deposit account). Year mismatch, stated plainly: the tuition examples are 2027/2028, but the living amount is 2026–2027, because no 2027–2028 funds amount was published in UDI or Lånekassen sources re-read on 14 December 2026 (Lånekassen still lists basic support NOK 15,488 a month for 2026–2027). The amount is adjusted yearly — it rose from NOK 166,859 (2025–2026) to NOK 170,368 (2026–2027) — so the 2027–2028 figure will probably differ, but by how much is unknown and must not be guessed; the University of Stavanger notes the rate as of March 2025, adjusted yearly, so re-check UDI/Lånekassen in spring 2027 before you transfer deposit money, and keep a buffer above NOK 170,368. Calculation examples (estimates mixing those two years, not bills): NTNU category 1 tuition 2027/2028 NOK 182,500 + living NOK 170,368 + permit fee NOK 5,400 + two semester fees about NOK 2,000 = about NOK 360,268 for the first year; at the University of Stavanger\'s lower August 2027 fees the same sum is about NOK 239,768 (tuition NOK 62,000) to NOK 265,768 (tuition NOK 88,000) — before flights and the VFS service fee in both cases. What you do now: ask your university in writing which deposit account to use and by what date (the University of Oslo gives 15 June for autumn).',
        '2026–2027-এর জন্য: বছরে NOK 170,368 (১১ মাসে মাসে NOK 15,488 — Lånekassen-এর basic-support হার; 2025–2026-এ ছিল NOK 166,859)। শুধু এক semester হলে: NOK 77,440 (autumn) বা NOK 92,928 (spring)। 2027–2028-এর অঙ্ক ১৪ December 2026-এ পড়া source-এ প্রকাশিত ছিল না। টাকা হতে পারে student loan, grant, Norway-র bank account বা প্রতিষ্ঠানের deposit account-এ নিজের টাকা, অথবা Norway-তে আগে থেকে পাওয়া part-time চাকরির আয়। Tuition এর বাইরে: tuition-এর টাকাও থাকতে হবে, অথবা বছরের tuition দেওয়ার প্রমাণ (এক semester দেওয়া থাকলে দ্বিতীয় semester-এর টাকা Norwegian/deposit account-এ দেখাতে হবে)। বছরের অমিল, স্পষ্ট করে: tuition-এর উদাহরণ 2027/2028-এর, কিন্তু থাকার অঙ্ক 2026–2027-এর, কারণ ১৪ December 2026-এ আবার পড়া UDI বা Lånekassen source-এ 2027–2028-এর funds অঙ্ক প্রকাশিত ছিল না (Lånekassen এখনো 2026–2027-এর basic support মাসে NOK 15,488 দেখায়)। অঙ্কটা প্রতি বছর বদলায় — NOK 166,859 (2025–2026) থেকে বেড়ে NOK 170,368 (2026–2027) হয়েছে — তাই 2027–2028-এর অঙ্ক সম্ভবত আলাদা হবে, কিন্তু কতটা তা জানা নেই, অনুমান করা যাবে না; University of Stavanger হারটা March 2025 অনুযায়ী, প্রতি বছর হালনাগাদ বলে উল্লেখ করে, তাই deposit-এর টাকা পাঠানোর আগে spring 2027-এ UDI/Lånekassen আবার দেখুন, আর NOK 170,368-এর ওপরে বাড়তি buffer রাখুন। হিসাবের উদাহরণ (দুই বছরের অঙ্ক মেশানো আনুমানিক হিসাব, bill নয়): NTNU category 1 tuition 2027/2028 NOK 182,500 + থাকা NOK 170,368 + permit fee NOK 5,400 + দুই semester fee প্রায় NOK 2,000 = প্রথম বছরে প্রায় NOK 360,268; University of Stavanger-এর August 2027-এর কম fee-তে একই হিসাব প্রায় NOK 239,768 (tuition NOK 62,000) থেকে NOK 265,768 (tuition NOK 88,000) — দুই ক্ষেত্রেই বিমানভাড়া আর VFS service fee বাদে। আপনি এখন কী করবেন: university-কে লিখিতভাবে জিজ্ঞেস করুন কোন deposit account-এ, কোন তারিখের মধ্যে টাকা পাঠাবেন (University of Oslo autumn-এর জন্য ১৫ June দেয়)।',
      ),
    ],
    [NO_UDI_PERMIT, NO_COSTS, NO_UIO_FINANCE, NO_LANEKASSEN, NO_UIS_FEES],
    { allDegrees: true },
  );

const work = (id: string) =>
  qa(
    id,
    b('Can you work while studying in Norway?', 'Norway-তে পড়ার পাশাপাশি কাজ করা যায়?'),
    [b('Yes: a study permit automatically allows part-time work up to 20 hours a week (including remote work) while studying, and full-time during holidays. You may not be self-employed or run your own business, and time on a study permit does not count towards permanent residence. Norway has no general minimum wage (legal minima in only ten sectors), so no official part-time income figure exists to budget with. What you do now: plan your budget without assuming a job — the 20 hours are a permission, not a promise of work or of a wage.', 'হ্যাঁ: study permit পেলেই পড়ার সময় সপ্তাহে সর্বোচ্চ ২০ ঘণ্টা part-time কাজের (remote কাজসহ) অনুমতি থাকে, আর ছুটিতে full-time। নিজের ব্যবসা বা self-employed কাজ করা যাবে না, আর study permit-এর সময় স্থায়ী বসবাসের হিসাবে ধরা হয় না। Norway-তে সাধারণ minimum wage নেই (আইনি ন্যূনতম মাত্র দশটি খাতে), তাই বাজেটে ধরার মতো official part-time আয়ের অঙ্ক নেই। আপনি এখন কী করবেন: চাকরি পাবেন ধরে বাজেট করবেন না — ২০ ঘণ্টা অনুমতি, চাকরি বা মজুরির নিশ্চয়তা নয়।')],
    [NO_UDI_PERMIT, NO_COSTS, NO_WAGE],
    { allDegrees: true },
  );

const after = (id: string) =>
  qa(
    id,
    b('Can you stay in Norway after graduating?', 'পড়া শেষে Norway-তে থাকা যায়?'),
    [
      b(
        'Job seeker permit (UDI): if you completed your degree in Norway on a study permit, you can apply for a permit of up to one year to look for skilled work — apply before your study permit expires (UDI says at least one month before). You must show at least NOK 28,448 a month, i.e. NOK 341,373 a year, of your own money, usually in a Norwegian bank account (income from a job offer while you search can count). You may work full-time or part-time while searching, but not be self-employed, and this year does not count towards permanent residence. Family members already living with you can apply to renew. What you do now: during your final semester, note your permit expiry date and start saving towards the NOK 341,373 — it is much higher than the student amount.',
        'Job seeker permit (UDI): study permit নিয়ে Norway-তে degree শেষ করলে দক্ষ চাকরি খোঁজার জন্য সর্বোচ্চ এক বছরের permit-এর আবেদন করা যায় — study permit শেষ হওয়ার আগে আবেদন করুন (UDI বলে অন্তত এক মাস আগে)। নিজের টাকা মাসে অন্তত NOK 28,448, অর্থাৎ বছরে NOK 341,373 দেখাতে হবে, সাধারণত Norway-র bank account-এ (খোঁজার সময় পাওয়া চাকরির আয় ধরা যেতে পারে)। খোঁজার সময় full-time বা part-time কাজ করা যায়, তবে নিজের ব্যবসা নয়, আর এই বছর স্থায়ী বসবাসের হিসাবে ধরা হয় না। সঙ্গে থাকা পরিবারের সদস্যরা renewal-এর আবেদন করতে পারেন। আপনি এখন কী করবেন: শেষ semester-এ permit শেষের তারিখ লিখে রাখুন আর NOK 341,373-এর জন্য সঞ্চয় শুরু করুন — এটা student অঙ্কের চেয়ে অনেক বেশি।',
      ),
    ],
    [NO_UDI_JOBSEEKER, NO_AFTER],
    { allDegrees: true },
  );

const scholarships = (id: string) =>
  qa(
    id,
    b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'),
    [
      b(
        'Honest picture first: Study in Norway says plainly that the Norwegian government offers no individual scholarships to degree students, and the big public universities do not waive tuition for ordinary applicants — NTNU states it offers no scholarships covering tuition fees, and the University of Stavanger says it currently offers no scholarships for incoming international students. Partnership schemes such as NORPART, NORHED and NORSTIP exempt their students from tuition, but you cannot apply for those yourself. So for a normal Bangladeshi bachelor\'s/master\'s student there is no general waiver to count on.',
        'আগে সৎ চিত্রটা: Study in Norway স্পষ্ট বলে Norway সরকার degree student-দের ব্যক্তিগত scholarship দেয় না, আর বড় সরকারি university-গুলো সাধারণ আবেদনকারীর tuition মওকুফ (waive) করে না — NTNU জানায় tuition ঢাকার মতো scholarship তারা দেয় না, আর University of Stavanger বলে আন্তর্জাতিক student-দের জন্য এই মুহূর্তে তাদের কোনো scholarship নেই। NORPART, NORHED, NORSTIP-এর মতো partnership scheme-এর student-রা tuition ছাড় পান, কিন্তু এগুলোতে নিজে আবেদন করা যায় না। তাই সাধারণ বাংলাদেশি bachelor\'s/master\'s student-এর জন্য ভরসা করার মতো সাধারণ waiver নেই।',
      ),
      b(
        'Real ways to pay less, in order: (1) Choose a lower-fee institution/programme. Since August 2026 each institution sets its own fee, so the gap is now large: from August 2027 the University of Stavanger charges NOK 62,000 or 88,000 a year (60 ECTS) depending on programme, against NOK 182,500–212,850 at NTNU and mostly NOK 186,000–218,000 for a University of Oslo master\'s in 2027/2028. Comparing official fee tables programme by programme is the biggest saving most students can actually get. (2) Erasmus Mundus Joint Masters (master\'s only): Norwegian institutions take part in 16 such programmes; students from all over the world, including Bangladesh, apply directly to each programme consortium through the Erasmus Mundus catalogue, mostly October–January for the following autumn. The EU scholarship covers participation costs and pays €1,400 a month (max 24 months) towards travel, visa and living — but it goes to the strongest applicants, so it is competitive, not a plan. (3) Private BI Norwegian Business School merit scholarships: the Presidential Scholarship covers full tuition for up to two years plus NOK 50,000 a semester living stipend for international master\'s applicants, and the Bachelor International Scholarship covers 50% of tuition for up to three years; both are for first degrees only, awarded on grades (not financial need), need academic progression to keep, and the international deadline is 1 March. (4) Part-time work helps with living costs after arrival (20 hours a week in term), but Norway has no general minimum wage — legal minima exist in only ten sectors — so no official hourly income can be promised, and future part-time income does not replace the first year\'s tuition + NOK 170,368 you must document before the permit unless you already hold a Norwegian job contract. What you do now: shortlist by official fee table first, apply for Erasmus Mundus/BI only if your grades are truly competitive, and budget the rest as self-funded unless you hold a written scholarship offer.',
        'খরচ কমানোর বাস্তব পথ, ক্রমানুসারে: (১) কম fee-র প্রতিষ্ঠান/programme বাছাই। August 2026 থেকে প্রতিটি প্রতিষ্ঠান নিজের fee ঠিক করে, তাই পার্থক্য এখন বড়: August 2027 থেকে University of Stavanger-এ programme অনুযায়ী বছরে (60 ECTS) NOK 62,000 বা 88,000, যেখানে NTNU-তে NOK 182,500–212,850 আর 2027/2028-এ University of Oslo master\'s-এ বেশিরভাগ NOK 186,000–218,000। Programme ধরে official fee table মেলানোই বেশিরভাগ student-এর পাওয়া সবচেয়ে বড় সাশ্রয়। (২) Erasmus Mundus Joint Masters (শুধু master\'s): Norway-র প্রতিষ্ঠান এমন ১৬টি programme-এ আছে; Bangladeshসহ সারা বিশ্বের student Erasmus Mundus catalogue দিয়ে সরাসরি প্রতিটি programme consortium-এ আবেদন করেন, সাধারণত পরের autumn-এর জন্য October–January-তে। EU scholarship participation খরচ ঢাকে আর ভ্রমণ, visa ও থাকার জন্য মাসে €1,400 দেয় (সর্বোচ্চ ২৪ মাস) — তবে এটা সেরা rank পাওয়া আবেদনকারীদের যায়, তাই প্রতিযোগিতামূলক, নিশ্চিত পরিকল্পনা নয়। (৩) বেসরকারি BI Norwegian Business School-এর merit scholarship: Presidential Scholarship আন্তর্জাতিক master\'s আবেদনকারীদের সর্বোচ্চ দুই বছর পুরো tuition আর semester-এ NOK 50,000 থাকার stipend দেয়, আর Bachelor International Scholarship সর্বোচ্চ তিন বছর tuition-এর 50% দেয়; দুটোই শুধু প্রথম degree-র জন্য, ফলাফলের (আর্থিক প্রয়োজনের নয়) ভিত্তিতে দেওয়া হয়, রাখতে academic progression লাগে, আর আন্তর্জাতিক শেষ তারিখ ১ March। (৪) Part-time কাজ পৌঁছানোর পর থাকার খরচে সাহায্য করে (পড়ার সময় সপ্তাহে ২০ ঘণ্টা), কিন্তু Norway-তে সাধারণ minimum wage নেই — আইনি ন্যূনতম মজুরি মাত্র দশটি খাতে আছে — তাই ঘণ্টায় কত আয় হবে তার official নিশ্চয়তা দেওয়া যায় না, আর Norway-তে আগে থেকে চাকরির contract না থাকলে ভবিষ্যতের part-time আয় permit-এর আগে দেখাতে হওয়া প্রথম বছরের tuition + NOK 170,368-এর বদলি হয় না। আপনি এখন কী করবেন: আগে official fee table দিয়ে shortlist করুন, ফলাফল সত্যিই প্রতিযোগিতামূলক হলেই Erasmus Mundus/BI-তে আবেদন করুন, আর লিখিত scholarship offer হাতে না থাকলে বাকিটা নিজের টাকায় পড়ার বাজেট করুন।',
      ),
    ],
    [NO_SCHOLARSHIPS, NO_TUITION, NO_NTNU_FEES, NO_UIS_FEES, NO_UIS_SCHOL, NO_ERASMUS_EU, NO_ERASMUS_AMOUNT, NO_BI_PRES, NO_BI_BACHELOR, NO_WAGE],
    { status: 'partly-verified' },
  );

const living = (id: string) =>
  qa(
    id,
    b('How much are living costs?', 'থাকা-খাওয়ার খরচ কত?'),
    [b('Official planning figure: at least NOK 15,488 a month (NOK 170,368 for 11 months, 2026–2027), plus a semester fee of about NOK 1,000. Student housing examples: Oslo roughly NOK 4,000–8,000 a month, Bergen NOK 3,800–8,800 (2026) — private rent can be higher and is not verified here. This is an estimate for planning, not a promise that NOK 15,488 covers your real spending in Oslo. What you do now: check your city\'s student welfare organisation rents before you accept an offer.', 'Official পরিকল্পনার অঙ্ক: মাসে অন্তত NOK 15,488 (১১ মাসে NOK 170,368, 2026–2027), সঙ্গে প্রায় NOK 1,000 semester fee। Student বাসার উদাহরণ: Oslo-তে মাসে মোটামুটি NOK 4,000–8,000, Bergen-এ NOK 3,800–8,800 (2026) — বাইরের বাসাভাড়া বেশি হতে পারে, এখানে যাচাই হয়নি। এটা পরিকল্পনার আনুমানিক অঙ্ক, Oslo-তে NOK 15,488-এ সত্যিই চলবে এমন নিশ্চয়তা নয়। আপনি এখন কী করবেন: offer গ্রহণের আগে নিজের শহরের student welfare organisation-এর ভাড়া দেখুন।')],
    [NO_COSTS, NO_UIO_HOUSING, NO_UIB_HOUSING],
    { kind: 'estimate', status: 'partly-verified', allDegrees: true },
  );

// ------------------------------------------------------------------ documents

const UDI = b('UDI (the Norwegian Directorate of Immigration).', 'Norway-র অভিবাসন দপ্তর UDI।');

export const NO_DOCUMENTS: GuideDocument[] = [
  {
    id: 'passport',
    name: b('Passport', 'Passport (পাসপোর্ট)'),
    why: b('Needed for the university application and handed in for the permit sticker.', 'University-র আবেদনে লাগে, আর permit-এর sticker-এর জন্য জমা দিতে হয়।'),
    who: UDI,
    when: b('From the application to the permit decision.', 'আবেদন থেকে permit-এর সিদ্ধান্ত পর্যন্ত।'),
    where: b('University application; handed in at VFS Global in Bangladesh.', 'University-র আবেদন; Bangladesh-এ VFS Global-এ জমা।'),
    prepare: b('Pages with photo, full name, date of birth and nationality.', 'ছবি, পুরো নাম, জন্মতারিখ আর জাতীয়তার page।'),
    groups: ['general', 'visa'],
    sources: [NO_EMB_RP, NO_NTNU_APPLY],
  },
  {
    id: 'academic',
    name: b('Certificates and transcripts', 'সনদ আর transcript'),
    why: b('University documents (before admission): show that you meet the academic requirement.', 'University-র document (ভর্তির আগে): দেখায় যে academic শর্ত পূরণ করছেন।'),
    who: b('The university.', 'যে university-তে আবেদন করছেন।'),
    when: b('With the application.', 'আবেদনের সময়।'),
    where: b('The university\'s application portal (for example Søknadsweb).', 'University-র আবেদন portal (যেমন Søknadsweb)।'),
    prepare: b('Upper secondary and all university diplomas and transcripts, with authorised English translations if needed.', 'উচ্চমাধ্যমিক আর সব university-র সনদ ও transcript, লাগলে অনুমোদিত ইংরেজি অনুবাদসহ।'),
    groups: ['general', 'program'],
    sources: [NO_NTNU_APPLY, NO_GSU],
  },
  {
    id: 'english',
    name: b('English test result', 'ইংরেজি test-এর ফল'),
    why: b('University document: each level and university sets its score.', 'University-র document: প্রতিটি স্তর আর university নিজের score ঠিক করে।'),
    who: b('The university.', 'যে university-তে আবেদন করছেন।'),
    when: b('Before or with the application.', 'আবেদনের আগে বা সঙ্গে।'),
    where: b('Uploaded with the application (some universities also need it sent directly by the test body).', 'আবেদনের সঙ্গে upload (কিছু university test প্রতিষ্ঠান থেকে সরাসরিও চায়)।'),
    prepare: b('Check the accepted tests on your university\'s page.', 'আপনার university-র page-এ কোন test গ্রহণযোগ্য দেখুন।'),
    groups: ['program'],
    sources: [NO_NTNU_ENGLISH, NO_GSU_LANG],
  },
  {
    id: 'research',
    name: b('Application for a PhD position', 'PhD position-এর আবেদন'),
    why: b('PhD candidates in Norway are normally employees: you apply for an advertised position, with the documents the job advert lists.', 'Norway-তে PhD candidate সাধারণত কর্মী: বিজ্ঞাপিত position-এ আবেদন করতে হয়, বিজ্ঞাপনে যে document চাওয়া হয় তা দিয়ে।'),
    who: b('The university or research institution.', 'University বা গবেষণা প্রতিষ্ঠান।'),
    when: b('By the deadline in the job advert.', 'চাকরির বিজ্ঞাপনের শেষ তারিখের মধ্যে।'),
    where: b('The institution\'s vacancy page.', 'প্রতিষ্ঠানের vacancy page।'),
    prepare: b('Documents per advert — not verified here as a general rule.', 'বিজ্ঞাপন অনুযায়ী document — সাধারণ নিয়ম হিসেবে এখানে যাচাই হয়নি।'),
    groups: ['program'],
    degrees: ['phd'],
    status: 'partly-verified',
    sources: [NO_AFTER],
  },
  {
    id: 'admission',
    name: b('Admission letter', 'ভর্তির চিঠি (admission letter)'),
    why: b('Study permit document (after admission): shows you are admitted to full-time study.', 'Study permit-এর document (ভর্তির পরে): দেখায় যে আপনি full-time পড়ায় ভর্তি।'),
    who: b('Your university.', 'আপনার university।'),
    when: b('Before the study permit application.', 'Study permit আবেদনের আগে।'),
    where: b('Uploaded in UDI\'s application portal.', 'UDI-র application portal-এ upload।'),
    prepare: b('Keep the original letter.', 'মূল চিঠি রেখে দিন।'),
    groups: ['visa'],
    sources: [NO_UDI_PERMIT, NO_COSTS],
  },
  {
    id: 'fees-paid',
    name: b('Tuition payment or exemption', 'Tuition দেওয়ার প্রমাণ বা ছাড়ের চিঠি'),
    why: b('Study permit document: universities such as the University of Oslo and NTNU issue a payment confirmation (or exemption decision) you use for the permit.', 'Study permit-এর document: University of Oslo আর NTNU-র মতো university payment confirmation (বা ছাড়ের সিদ্ধান্ত) দেয়, যা permit-এ ব্যবহার করা যায়।'),
    who: b('Your university.', 'আপনার university।'),
    when: b('By the deadline on your invoice, before the permit application.', 'Invoice-এর শেষ তারিখের মধ্যে, permit আবেদনের আগে।'),
    where: b('Paid to the university; uploaded with the permit application.', 'University-কে দিতে হয়; permit আবেদনের সঙ্গে upload।'),
    prepare: b('The University of Oslo: invoice by email, pay within two weeks, in full before each academic year (second year may pay per semester); no instalments. Payment can take up to three weeks to register.', 'University of Oslo: email-এ invoice, দুই সপ্তাহের মধ্যে payment, প্রতি শিক্ষাবর্ষের আগে পুরোটা (দ্বিতীয় বছরে semester অনুযায়ী দেওয়া যায়); কিস্তি নেই। Payment নথিভুক্ত হতে তিন সপ্তাহ পর্যন্ত লাগতে পারে।'),
    groups: ['visa'],
    sources: [NO_UIO_FEES, NO_NTNU_FEES],
  },
  {
    id: 'finance',
    name: b('Proof of living funds', 'থাকার খরচের টাকার প্রমাণ'),
    why: b('Study permit document: NOK 170,368 a year (2026–2027) for living costs.', 'Study permit-এর document: থাকার খরচের জন্য বছরে NOK 170,368 (2026–2027)।'),
    who: UDI,
    when: b('With the study permit application.', 'Study permit আবেদনের সঙ্গে।'),
    where: b('Uploaded in UDI\'s portal.', 'UDI-র portal-এ upload।'),
    prepare: b('Loans, grants, or your own funds in a Norwegian bank account or the institution deposit account; part-time job income already offered may count.', 'Loan, grant, অথবা Norway-র bank account বা প্রতিষ্ঠানের deposit account-এ নিজের টাকা; আগে থেকে পাওয়া part-time চাকরির আয় ধরা যেতে পারে।'),
    groups: ['visa', 'bangladesh'],
    sources: [NO_UDI_PERMIT, NO_COSTS],
  },
  {
    id: 'housing',
    name: b('Somewhere to live (housing)', 'থাকার জায়গা (বাসা)'),
    why: b('Study permit document: UDI requires somewhere to live. No national guarantee — Oslo prioritises some students, Bergen guarantees new international master\'s students who meet the deadline.', 'Study permit-এর document: UDI থাকার জায়গা চায়। সারা দেশে guarantee নেই — Oslo কিছু student-কে অগ্রাধিকার দেয়, Bergen সময়মতো আবেদন করা নতুন আন্তর্জাতিক master\'s student-দের guarantee দেয়।'),
    who: UDI,
    when: b('Apply by your university deadline (Oslo 1 June / 1 November; Bergen 15 May / 1 November).', 'University-র শেষ তারিখের মধ্যে আবেদন (Oslo ১ June / ১ November; Bergen ১৫ May / ১ November)।'),
    where: b('Your city student welfare organisation (SiO in Oslo, Sammen in Bergen).', 'নিজের শহরের student welfare organisation (Oslo-তে SiO, Bergen-এ Sammen)।'),
    prepare: b('Apply early; priority is not a guarantee in Oslo.', 'আগে আবেদন করুন; Oslo-তে অগ্রাধিকার মানেই guarantee নয়।'),
    groups: ['visa', 'arrival'],
    status: 'partly-verified',
    sources: [NO_UDI_PERMIT, NO_UIO_HOUSING, NO_UIB_HOUSING],
  },
  {
    id: 'vfs',
    name: b('Signed cover letter and VFS appointment', 'স্বাক্ষর করা cover letter আর VFS appointment'),
    why: b('After registering online and paying the fee, you print and sign the cover letter and hand it in with your passport and documents.', 'Online রেজিস্টার আর fee দেওয়ার পর cover letter প্রিন্ট ও স্বাক্ষর করে passport আর document-সহ জমা দিতে হয়।'),
    who: b('Norway in Bangladesh; the application is processed by UDI.', 'Bangladesh-এ Norway-র দূতাবাস; আবেদন process করে UDI।'),
    when: b('After the online application and payment.', 'Online আবেদন আর payment-এর পরে।'),
    where: b('VFS Global, Denmark Visa Application Centre, Borak Mehnur, Level 7, 51/B Kemal Ataturk Avenue, Banani, Dhaka 1213 (Danish Embassy represents Norway; appointment route for residence permits).', 'VFS Global, Denmark Visa Application Centre, Borak Mehnur, Level 7, 51/B Kemal Ataturk Avenue, Banani, Dhaka 1213 (Danish Embassy Norway-র প্রতিনিধি; residence permit-এ appointment-এর পথ)।'),
    prepare: b('Submission Sun–Thu 9 am–2 pm, collection 3–4 pm; helpline +88-09606 777 000. VFS service fee is charged but the amount is not stated on official pages — confirm before going. Old Delta Life Tower address ceased 26 May 2024.', 'জমা রবি–বৃহস্পতি সকাল ৯টা–দুপুর ২টা, সংগ্রহ বিকেল ৩টা–৪টা; helpline +88-09606 777 000। VFS service fee নেওয়া হয় কিন্তু official page-এ অঙ্ক নেই — যাওয়ার আগে নিশ্চিত করুন। পুরনো Delta Life Tower ঠিকানা ২৬ May 2024 থেকে বন্ধ।'),
    groups: ['visa', 'bangladesh'],
    sources: [NO_EMB_RP, NO_EMB_BD, NO_DK_VFS, NO_DK_VFS_MOVE],
  },
  {
    id: 'semester-fee',
    name: b('Semester fee to the student welfare organisation', 'Student welfare organisation-এর semester fee'),
    why: b('After arrival: every student pays about NOK 1,000 per semester.', 'পৌঁছানোর পরে: প্রত্যেক student প্রতি semester-এ প্রায় NOK 1,000 দেন।'),
    who: b('Your university\'s student welfare organisation (Samskipnad).', 'আপনার university-র student welfare organisation (Samskipnad)।'),
    when: b('Each semester.', 'প্রতি semester-এ।'),
    where: b('Through your university.', 'University-র মাধ্যমে।'),
    prepare: b('Pay it to be able to register for the semester.', 'Semester-এ নিবন্ধনের জন্য এটা দিন।'),
    groups: ['arrival'],
    status: 'partly-verified',
    sources: [NO_COSTS],
  },
];

// ------------------------------------------------------------------ costs (NOK, never converted)

const FUNDS: GuideCost = { id: 'funds-living', label: b('Living funds to document (2026–2027)', 'দেখাতে হবে থাকার খরচ (2026–2027)'), value: b('NOK 170,368 a year (NOK 15,488 a month)', 'বছরে NOK 170,368 (মাসে NOK 15,488)'), amount: { value: 170368, currency: 'NOK', period: 'year' }, source: NO_COSTS };
const SEMESTER: GuideCost = { id: 'semester-fee', label: b('Semester fee (student welfare organisation)', 'Semester fee (student welfare organisation)'), value: b('About NOK 1,000 a semester', 'প্রতি semester-এ প্রায় NOK 1,000'), amount: { value: 1000, currency: 'NOK', period: 'semester' }, source: NO_COSTS };
const TUITION_NTNU: GuideCost = { id: 'tuition', label: b('Tuition — example (NTNU, 2027/2028)', 'Tuition — উদাহরণ (NTNU, 2027/2028)'), value: b('NOK 182,500 or 212,850 a year by subject (medicine, dentistry, veterinary: NOK 547,850)', 'বিষয় অনুযায়ী বছরে NOK 182,500 বা 212,850 (medicine, dentistry, veterinary: NOK 547,850)'), status: 'partly-verified', amount: { value: 182500, max: 212850, currency: 'NOK', period: 'year' }, source: NO_NTNU_FEES };
const TUITION_UIO_MA: GuideCost = { id: 'tuition', label: b("Tuition — example (University of Oslo master's, 2027/2028)", "Tuition — উদাহরণ (University of Oslo master's, 2027/2028)"), value: b('Mostly NOK 186,000 or 218,000 a year by programme (2026/2027 was NOK 204,000 or 295,000)', 'Programme অনুযায়ী বেশিরভাগ বছরে NOK 186,000 বা 218,000 (2026/2027-এ ছিল NOK 204,000 বা 295,000)'), status: 'partly-verified', amount: { value: 186000, max: 218000, currency: 'NOK', period: 'year' }, source: NO_UIO_FEE_TABLE };
const TUITION_PHD: GuideCost = { id: 'tuition', label: b('Tuition — PhD', 'Tuition — PhD'), value: b('Doctoral candidates are normally exempt at public institutions', 'সরকারি প্রতিষ্ঠানে doctoral candidate-রা সাধারণত ছাড় পান'), status: 'partly-verified', source: NO_COSTS };
const PERMIT_FEE: GuideCost = { id: 'visa-fee', label: b('Study permit application fee (UDI)', 'Study permit আবেদন fee (UDI)'), value: b('NOK 5,400 over 18; NOK 2,700 under 18 (renewals same; VFS Banani service fee extra, amount not stated officially — confirm on helpline +88-09606 777 000)', '১৮-এর বেশি হলে NOK 5,400; কম হলে NOK 2,700 (renewal-এও একই; VFS Banani service fee বাড়তি, official অঙ্ক নেই — helpline +88-09606 777 000-এ নিশ্চিত করুন)'), status: 'partly-verified', amount: { value: 5400, currency: 'NOK', period: 'one-time' }, source: NO_UDI_FEES };
const UNVERIFIED: GuideCost[] = [
  { id: 'rent', label: b('Accommodation (student housing examples)', 'বাসাভাড়া (student বাসার উদাহরণ)'), value: b('Oslo about NOK 4,000–8,000/month; Bergen NOK 3,800–8,800 (2026); private rent not verified', 'Oslo মাসে প্রায় NOK 4,000–8,000; Bergen NOK 3,800–8,800 (2026); বাইরের ভাড়া যাচাই হয়নি'), status: 'partly-verified', source: NO_UIO_HOUSING },
  { id: 'insurance', label: b('Health insurance', 'Health insurance'), value: b('Over 12 months: automatic National Insurance membership; 3–12 months: voluntary membership or own cover (price not verified)', '১২ মাসের বেশি: নিজে থেকেই National Insurance সদস্য; ৩–১২ মাস: ইচ্ছামতো সদস্য বা নিজের cover (দাম যাচাই হয়নি)'), status: 'partly-verified', source: NO_UIO_HEALTH },
];

// ------------------------------------------------------------------ common sections

const commonTail = () => [
  { id: 'costs', title: b('Costs', 'খরচ'), items: [living('living'), { embed: 'costs' as const }, funds('funds')] },
  { id: 'documents', title: b('Documents', 'Documents'), items: [{ embed: 'documents' as const }] },
  {
    id: 'universities',
    title: b('Universities', 'University'),
    items: [
      qa('types', b('Which universities are there?', 'কোন কোন university আছে?'), [b('The examples below are Norwegian public universities, listed alphabetically, not ordered by quality. Fees, entry rules and languages of instruction differ at each, so check the official page.', 'নিচের উদাহরণগুলো Norway-র সরকারি university, বর্ণানুক্রমে, মান অনুযায়ী নয়। Fee, ভর্তির নিয়ম আর পড়ানোর ভাষা প্রতিটিতে আলাদা, তাই official page দেখুন।')], [NO_COSTS]),
      { embed: 'universities' as const },
    ],
  },
  { id: 'work', title: b('Working while studying', 'পড়ার সময় কাজ'), items: [work('work')] },
  { id: 'visa', title: b('Study permit', 'Study permit'), items: [permit('visa')] },
  { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [after('after')] },
];

// ------------------------------------------------------------------ Bachelor's

const BACHELORS: DegreeGuide = {
  level: 'bachelors',
  card: b('HSC alone may not be enough · English and Norwegian requirements', 'শুধু HSC যথেষ্ট নাও হতে পারে · ইংরেজি আর Norwegian-এর শর্ত'),
  intro: b(
    "For a bachelor's in Norway, applicants with foreign schooling must meet the Higher Education Entrance Qualification (GSU) set by HK-dir. From Bangladesh this means HSC plus at least one year of university study, plus English and, for Norwegian-taught programmes, Norwegian. Students from outside the EU/EEA/Switzerland pay tuition.",
    "Norway-তে bachelor's-এর জন্য বিদেশি শিক্ষার আবেদনকারীদের HK-dir-এর Higher Education Entrance Qualification (GSU) পূরণ করতে হয়। Bangladesh থেকে এর মানে HSC-র সঙ্গে অন্তত এক বছর university-তে পড়া, সঙ্গে ইংরেজি আর Norwegian-মাধ্যম programme-এ Norwegian। EU/EEA/Switzerland-এর বাইরের student-রা tuition দেন।",
  ),
  costs: { official: [FUNDS, SEMESTER, PERMIT_FEE], estimates: [TUITION_NTNU, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Most asked: requirements and HSC', 'সবচেয়ে বেশি জিজ্ঞাসা: শর্ত আর HSC'),
      items: [
        qa(
          'requirements',
          b("What do you need to study a Bachelor's in Norway from Bangladesh?", "Bangladesh থেকে Norway-তে Bachelor's পড়তে কী কী লাগে?"),
          [b('HSC plus at least one year of university education (see below), English, Norwegian if the programme is taught in Norwegian, admission, tuition, NOK 170,368 a year for living, housing, and a study permit. Route: Norwegian-taught bachelor\'s degrees are applied for through Samordna opptak (the national admission service); English-taught bachelor\'s degrees through each institution\'s own system. What you do now: first decide the language of instruction — it decides both the route and whether you need Norwegian.', 'HSC-র সঙ্গে অন্তত এক বছর university-তে পড়া (নিচে দেখুন), ইংরেজি, programme Norwegian-এ হলে Norwegian, ভর্তি, tuition, থাকার জন্য বছরে NOK 170,368, বাসা, আর study permit। পথ: Norwegian-মাধ্যম bachelor\'s-এ আবেদন Samordna opptak (জাতীয় ভর্তি সেবা) দিয়ে; ইংরেজি-মাধ্যম bachelor\'s-এ প্রতিটি প্রতিষ্ঠানের নিজের ব্যবস্থায়। আপনি এখন কী করবেন: আগে পড়ানোর ভাষা ঠিক করুন — এটাই পথ আর Norwegian লাগবে কিনা ঠিক করে।'), CHECK_UNI],
          [NO_GSU, NO_ENTRY, NO_NHH_BD, NO_COSTS],
        ),
        qa(
          'hsc',
          b("Can you go straight into a Bachelor's after HSC?", "HSC শেষ করে কি সরাসরি Bachelor's-এ যাওয়া যায়?"),
          [
            b(
              'No — not on HSC alone. Norwegian institutions list Bangladesh as: Higher Secondary Certificate + at least 1 year of university education at a state-recognised institution (NHH adds: at least 60 ECTS-equivalent, passed full-time courses; failed or incomplete courses do not count), plus English proficiency. The HK-dir GSU country selector itself could not be opened on 14 December 2026, so confirm on hkdir.no and with your university. Also note UDI warns it can be difficult for applicants from some countries to get a study permit below master\'s level — check the Bangladesh information on udi.no before paying anything. What you do now: if you only have HSC, plan one full passed year at a recognised university in Bangladesh first, and keep transcripts.',
              'না — শুধু HSC দিয়ে নয়। Norway-র প্রতিষ্ঠান Bangladesh-এর জন্য লেখে: Higher Secondary Certificate + রাষ্ট্র-স্বীকৃত প্রতিষ্ঠানে অন্তত ১ বছর university-তে পড়া (NHH যোগ করে: অন্তত 60 ECTS-এর সমান, পাস করা full-time course; ফেল বা অসম্পূর্ণ course ধরা হয় না), সঙ্গে ইংরেজির প্রমাণ। HK-dir-এর GSU দেশ-তালিকা ১৪ December 2026-এ খোলা যায়নি, তাই hkdir.no আর নিজের university-তে মিলিয়ে নিন। UDI আরও সতর্ক করে, কিছু দেশের আবেদনকারীদের master\'s-এর নিচের স্তরে study permit পাওয়া কঠিন হতে পারে — টাকা দেওয়ার আগে udi.no-তে Bangladesh-এর তথ্য দেখুন। আপনি এখন কী করবেন: শুধু HSC থাকলে আগে Bangladesh-এর স্বীকৃত university-তে পাস করা পূর্ণ এক বছর পরিকল্পনা করুন, আর transcript রাখুন।',
            ),
          ],
          [NO_NHH_BD, NO_GSU, NO_UDI_PERMIT],
          { status: 'partly-verified' },
        ),
      ],
    },
    {
      id: 'language',
      title: b('English, Norwegian and IELTS', 'ইংরেজি, Norwegian আর IELTS'),
      items: [
        qa(
          'english',
          b("How much IELTS do you need for a Bachelor's in Norway?", "Norway-তে Bachelor's-এ IELTS কত লাগে?"),
          [b('General entrance (GSU): IELTS Academic at least 5.0, TOEFL iBT 60, or PTE Academic 51. Norwegian: everyone educated outside the Nordic region must document Norwegian for Norwegian-taught study — for example Norskprøven B2 in all four parts, or Norwegian for International Students level 3. English-taught bachelor\'s programmes may exempt you from Norwegian (the University of Oslo has such a programme, tuition NOK 218,000 in 2027/2028), but each programme decides. What you do now: do not book IELTS aiming only at 5.0 until your programme page confirms its own score.', 'সাধারণ ভর্তিতে (GSU): IELTS Academic অন্তত 5.0, TOEFL iBT 60, বা PTE Academic 51। Norwegian: Nordic অঞ্চলের বাইরে পড়া সবাইকে Norwegian-মাধ্যম পড়ার জন্য Norwegian-এর প্রমাণ দিতে হয় — যেমন Norskprøven-এর চার অংশেই B2, অথবা Norwegian for International Students level 3। ইংরেজি-মাধ্যম bachelor\'s programme Norwegian থেকে ছাড় দিতে পারে (University of Oslo-র এমন programme আছে, 2027/2028-এ tuition NOK 218,000), তবে প্রতিটি programme নিজে ঠিক করে। আপনি এখন কী করবেন: programme page নিজের score নিশ্চিত না করা পর্যন্ত শুধু 5.0 লক্ষ্য করে IELTS বুক করবেন না।'), CHECK_UNI],
          [NO_GSU_LANG],
          { status: 'partly-verified' },
        ),
      ],
    },
    { id: 'tuition', title: b('Tuition', 'Tuition'), items: [tuitionFree('tuition-free'), scholarships('scholarships')] },
    ...commonTail(),
  ],
};

// ------------------------------------------------------------------ Master's

const MASTERS: DegreeGuide = {
  level: 'masters',
  card: b('English-taught options · apply Oct–1 Dec direct to university', 'ইংরেজি-মাধ্যম সুযোগ · Oct–১ Dec সরাসরি university-তে আবেদন'),
  intro: b(
    "Norwegian universities such as NTNU and the University of Oslo offer master's programmes in English. Applicants from outside the EU/EEA/Switzerland apply directly to each university between October/November and 1 December for the following autumn (the autumn 2027 window closed 1 December 2026), and pay tuition. After graduating you may get a job seeker permit for up to one year.",
    "NTNU আর University of Oslo-র মতো Norway-র university ইংরেজিতে master's programme দেয়। EU/EEA/Switzerland-এর বাইরের আবেদনকারীরা পরের autumn-এর জন্য October/November থেকে ১ December-এর মধ্যে সরাসরি প্রতিটি university-তে আবেদন করেন (autumn 2027-এর সময় ১ December 2026-এ বন্ধ হয়েছে), আর tuition দেন। Graduation-এর পর সর্বোচ্চ এক বছরের job seeker permit পেতে পারেন।",
  ),
  costs: { official: [FUNDS, SEMESTER, PERMIT_FEE], estimates: [TUITION_UIO_MA, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'bachelor',
          b("What do you need for a Master's in Norway?", "Norway-তে Master's-এ কী লাগে?"),
          [b("Example (NTNU, international master's): a relevant bachelor's degree with a grade average of at least C on the ECTS scale, English documentation, passport, documentation of funding, upper secondary and university diplomas and transcripts, and a CV. NTNU lists extra verification for some countries; Bangladesh is not among them.", "উদাহরণ (NTNU, international master's): ECTS scale-এ অন্তত C গড়সহ প্রাসঙ্গিক bachelor's degree, ইংরেজির প্রমাণ, passport, টাকার প্রমাণ, উচ্চমাধ্যমিক আর university-র সনদ ও transcript, আর CV। NTNU কিছু দেশের জন্য আলাদা যাচাই চায়; সেই তালিকায় Bangladesh নেই।"), CHECK_UNI],
          [NO_NTNU_APPLY],
        ),
        qa(
          'deadline',
          b("When do you apply for a Master's?", "Master's-এ কখন আবেদন করতে হয়?"),
          [b('Directly to each university (not Samordna opptak). For autumn 2027, applicants from outside the EU/EEA/Switzerland applied: University of Oslo portal 15 October–1 December, results by 5 April; NTNU 1 November–1 December 2026, results around end of February. That window is now closed (today is 14 December 2026). The next window is expected around October–December 2027 for autumn 2028 — an expectation from this cycle, not a published deadline. What you do now: prepare documents and IELTS during 2027 so you can apply in the first weeks the portal opens.', 'সরাসরি প্রতিটি university-তে (Samordna opptak দিয়ে নয়)। Autumn 2027-এর জন্য EU/EEA/Switzerland-এর বাইরের আবেদনকারীরা আবেদন করেছেন: University of Oslo portal ১৫ October–১ December, ফল ৫ April-এর মধ্যে; NTNU ১ November–১ December 2026, ফল February-র শেষের দিকে। সেই সময় এখন বন্ধ (আজ ১৪ December 2026)। পরের সময় autumn 2028-এর জন্য মোটামুটি October–December 2027-এ আশা করা যায় — এটা এই cycle থেকে প্রত্যাশা, প্রকাশিত শেষ তারিখ নয়। আপনি এখন কী করবেন: 2027 জুড়ে document আর IELTS তৈরি রাখুন, যাতে portal খোলার প্রথম সপ্তাহেই আবেদন করতে পারেন।')],
          [NO_UIO_MASTER, NO_NTNU_APPLY],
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
          [b("Example (NTNU, international master's): IELTS Academic with at least 6.5 on each part, TOEFL iBT 90, or PTE Academic 62.", "উদাহরণ (NTNU, international master's): IELTS Academic, প্রতিটি অংশে অন্তত 6.5; TOEFL iBT 90; বা PTE Academic 62।"), CHECK_UNI],
          [NO_NTNU_ENGLISH],
        ),
      ],
    },
    {
      id: 'tuition',
      title: b('Tuition', 'Tuition'),
      items: [
        tuitionFree('tuition-free'),
        qa(
          'tuition',
          b("How much is a Master's in Norway?", "Norway-তে Master's-এ খরচ কত?"),
          [b("Examples for 2027/2028: University of Oslo master\'s mostly NOK 186,000 or 218,000 a year (2026/2027: NOK 204,000 or 295,000); NTNU NOK 182,500 (humanities, social sciences, business) or NOK 212,850 (natural sciences, technology and others), medicine/dentistry/veterinary NOK 547,850. Calculation (estimate): UiO NOK 186,000 tuition + NOK 170,368 living + NOK 5,400 permit fee + about NOK 2,000 semester fees = about NOK 363,768 first year; at NOK 218,000 tuition about NOK 395,768. Flights, VFS fee and housing deposit are extra. UiO invoices by email, payable in two weeks, in full before each year. What you do now: compare the exact programme fee for your start year across universities — since August 2026 they may differ a lot.", "2027/2028-এর উদাহরণ: University of Oslo master\'s বেশিরভাগ বছরে NOK 186,000 বা 218,000 (2026/2027: NOK 204,000 বা 295,000); NTNU NOK 182,500 (humanities, social sciences, business) বা NOK 212,850 (natural sciences, technology ও অন্যান্য), medicine/dentistry/veterinary NOK 547,850। হিসাব (আনুমানিক): UiO tuition NOK 186,000 + থাকা NOK 170,368 + permit fee NOK 5,400 + semester fee প্রায় NOK 2,000 = প্রথম বছরে প্রায় NOK 363,768; tuition NOK 218,000 হলে প্রায় NOK 395,768। বিমানভাড়া, VFS fee আর বাসার deposit বাড়তি। UiO email-এ invoice দেয়, দুই সপ্তাহে payment, প্রতি বছরের আগে পুরোটা। আপনি এখন কী করবেন: শুরুর বছরের ঠিক programme fee university অনুযায়ী মিলিয়ে দেখুন — August 2026 থেকে এগুলো অনেক আলাদা হতে পারে।")],
          [NO_UIO_FEE_TABLE, NO_NTNU_FEES, NO_UIO_FEES],
          { kind: 'estimate', status: 'partly-verified', discrepancy: FEE_LAW },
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
  card: b('A paid job, not a student place · no tuition', 'বেতনের চাকরি, student-এর আসন নয় · tuition নেই'),
  intro: b(
    'In Norway, PhD candidates are normally employees rather than students: most positions are advertised as paid jobs, for example on Jobbnorge.no or Euraxess. Doctoral candidates are normally exempt from tuition fees at public institutions.',
    'Norway-তে PhD candidate সাধারণত student নন, কর্মী: বেশিরভাগ position বেতনের চাকরি হিসেবে বিজ্ঞাপিত হয়, যেমন Jobbnorge.no বা Euraxess-এ। সরকারি প্রতিষ্ঠানে doctoral candidate-রা সাধারণত tuition fee থেকে ছাড় পান।',
  ),
  costs: { official: [FUNDS, SEMESTER, PERMIT_FEE], estimates: [TUITION_PHD, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'position',
          b('How do you get a PhD in Norway?', 'Norway-তে কীভাবে PhD পাওয়া যায়?'),
          [
            b('By applying for an advertised PhD position. Study in Norway says PhD candidates are normally considered employees, and most universities advertise positions on Jobbnorge.no; research positions are also listed on Euraxess.', 'বিজ্ঞাপিত PhD position-এ আবেদন করে। Study in Norway বলে PhD candidate-দের সাধারণত কর্মী ধরা হয়, আর বেশিরভাগ university Jobbnorge.no-তে position দেয়; গবেষণার position Euraxess-এও থাকে।'),
            b('Entry requirements, salary and the permit type for employed PhD candidates are set per position and were not verified here.', 'ভর্তির শর্ত, বেতন আর চাকরিরত PhD candidate-দের permit-এর ধরন প্রতিটি position-এ আলাদা, এখানে যাচাই হয়নি।'),
          ],
          [NO_AFTER],
          { status: 'partly-verified' },
        ),
        qa(
          'fees',
          b('Do PhD candidates pay tuition?', 'PhD candidate-রা কি tuition দেন?'),
          [b('Normally no: Study in Norway says doctoral candidates are normally exempt from tuition at public institutions, and NTNU states that PhD students are exempted.', 'সাধারণত না: Study in Norway বলে সরকারি প্রতিষ্ঠানে doctoral candidate-রা সাধারণত tuition থেকে ছাড় পান, আর NTNU জানায় PhD student-রা ছাড়প্রাপ্ত।')],
          [NO_COSTS, NO_NTNU_FEES],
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
          [b('Not verified yet as a general rule: each position states its own English requirement in the job advert.', 'সাধারণ নিয়ম হিসেবে এখনো যাচাই হয়নি: প্রতিটি position-এর বিজ্ঞাপনে নিজের ইংরেজি শর্ত থাকে।')],
          [NO_AFTER],
          { status: 'not-verified' },
        ),
      ],
    },
    ...commonTail(),
  ],
};

// ------------------------------------------------------------------ the country

export const NO_GUIDE: CountryGuide = {
  code: 'NO',
  checkedAt: NO_READ,
  sourcesPerSection: true,
  intro: b(
    "Norway is not tuition-free for students from outside the EU/EEA/Switzerland: public institutions must charge them fees, though since 1 August 2026 they may charge less than full cost (PhD candidates are normally exempt and usually employed). NTNU and the University of Oslo offer master's programmes in English — apply directly to the university by 1 December; Norwegian-taught bachelor's degrees go through Samordna opptak and need Norwegian, and from Bangladesh HSC alone is not enough (HSC + 1 year of university). You document NOK 170,368 a year for living (2026–2027) plus tuition, pay a NOK 5,400 permit fee, may work 20 hours a week, and can get a job seeker permit for up to one year after graduating if you show NOK 341,373. Sources: UDI, Study in Norway (HK-dir), HK-dir, the Government and Parliament, Norway in Bangladesh and university pages, read 14 December 2026.",
    "EU/EEA/Switzerland-এর বাইরের student-দের জন্য Norway বিনা খরচের নয়: সরকারি প্রতিষ্ঠানকে fee নিতেই হবে, তবে ১ August 2026 থেকে পুরো খরচের চেয়ে কম নেওয়া যায় (PhD candidate-রা সাধারণত ছাড় পান আর চাকরিতে থাকেন)। NTNU আর University of Oslo ইংরেজিতে master's programme দেয় — ১ December-এর মধ্যে সরাসরি university-তে আবেদন; Norwegian-মাধ্যম bachelor's Samordna opptak দিয়ে আর Norwegian লাগে, আর Bangladesh থেকে শুধু HSC যথেষ্ট নয় (HSC + ১ বছর university)। থাকার জন্য বছরে NOK 170,368 (2026–2027) আর tuition দেখাতে হয়, permit fee NOK 5,400, সপ্তাহে ২০ ঘণ্টা কাজ করা যায়, আর graduation-এর পর NOK 341,373 দেখালে সর্বোচ্চ এক বছরের job seeker permit পাওয়া যায়। Source: UDI, Study in Norway (HK-dir), HK-dir, সরকার ও সংসদ, Bangladesh-এ Norway-র দূতাবাস আর university-র page, পড়া ১৪ December 2026।",
  ),
  overview: [
    qa(
      'mistakes',
      b('Which mistakes should you avoid?', 'কোন ভুলগুলো এড়াবেন?'),
      [b('Points from the official sources:', 'Official source থেকে:')],
      [NO_TUITION, NO_NHH_BD, NO_UIO_MASTER, NO_GOV_ADOPTED, NO_UDI_PERMIT, NO_UDI_JOBSEEKER],
      {
        kind: 'guidance',
        list: [
          b('Believing Norway is tuition-free for Bangladeshi students — it is not (except normally for PhD candidates).', 'Norway Bangladesh-এর student-দের জন্য বিনা খরচের — এটা বিশ্বাস করা; আসলে নয় (PhD candidate ছাড়া)।'),
          b("Assuming the HSC alone gives entry to a bachelor's — check the GSU list first.", "ধরে নেওয়া যে শুধু HSC দিয়েই bachelor's-এ ঢোকা যায় — আগে GSU তালিকা দেখুন।"),
          b("Missing the 1 December master's deadline for applicants from outside the EU/EEA.", "EU/EEA-র বাইরের আবেদনকারীদের master's-এর ১ December-এর শেষ তারিখ মিস করা।"),
          b('Working more than 20 hours a week during studies.', 'পড়ার সময় সপ্তাহে ২০ ঘণ্টার বেশি কাজ করা।'),
          b('Using last year\'s fee table — since 1 August 2026 each institution sets its own lower-or-higher fee, and fees are adjusted every year.', 'গত বছরের fee table ব্যবহার করা — ১ August 2026 থেকে প্রতিটি প্রতিষ্ঠান নিজের কম-বেশি fee ঠিক করে, আর fee প্রতি বছর বদলায়।'),
          b('Assuming housing is guaranteed — UDI requires somewhere to live, but only some universities guarantee it, and only by their deadline.', 'বাসা guarantee ধরে নেওয়া — UDI থাকার জায়গা চায়, তবে শুধু কিছু university guarantee দেয়, তাও তাদের শেষ তারিখের মধ্যে আবেদন করলে।'),
          b('Forgetting the job seeker year needs NOK 341,373 of your own money — far more than the student amount.', 'ভুলে যাওয়া যে job seeker বছরে নিজের NOK 341,373 লাগে — student অঙ্কের চেয়ে অনেক বেশি।'),
        ],
      },
    ),
  ],
  faqs: [
    qa('requirements', b("What do you need to study a Bachelor's in Norway from Bangladesh?", "Bangladesh থেকে Norway-তে Bachelor's পড়তে কী কী লাগে?"), [b('HSC + at least 1 year of passed university study, English (GSU: IELTS 5.0 / TOEFL iBT 60), Norwegian B2 if taught in Norwegian, admission, tuition, NOK 170,368 a year for living, housing and a study permit. Norwegian-taught: apply through Samordna opptak; English-taught: directly to the institution. What you do now: check the language of instruction first.', 'HSC + অন্তত ১ বছর পাস করা university পড়া, ইংরেজি (GSU: IELTS 5.0 / TOEFL iBT 60), Norwegian-মাধ্যম হলে Norwegian B2, ভর্তি, tuition, থাকার জন্য বছরে NOK 170,368, বাসা আর study permit। Norwegian-মাধ্যম: Samordna opptak দিয়ে আবেদন; ইংরেজি-মাধ্যম: সরাসরি প্রতিষ্ঠানে। আপনি এখন কী করবেন: আগে পড়ানোর ভাষা দেখুন।')], [NO_NHH_BD, NO_GSU_LANG, NO_ENTRY, NO_COSTS], { status: 'partly-verified' }),
    qa('hsc', b("Can you go straight into a Bachelor's after HSC?", "HSC শেষ করে কি সরাসরি Bachelor's-এ যাওয়া যায়?"), [b('No. Institutions list Bangladesh as HSC + at least 1 year of university education at a state-recognised institution (passed, full-time, about 60 ECTS) + English. Confirm on hkdir.no — its country selector could not be opened on 14 December 2026.', 'না। প্রতিষ্ঠানগুলো Bangladesh-এর জন্য লেখে HSC + রাষ্ট্র-স্বীকৃত প্রতিষ্ঠানে অন্তত ১ বছর university পড়া (পাস করা, full-time, প্রায় 60 ECTS) + ইংরেজি। hkdir.no-তে মিলিয়ে নিন — ১৪ December 2026-এ তাদের দেশ-তালিকা খোলা যায়নি।')], [NO_NHH_BD, NO_GSU], { status: 'partly-verified' }),
    qa('cost', b('How much does it cost to study in Norway?', 'Norway-তে পড়াশোনার খরচ কত?'), [b("Tuition examples for 2027/2028: NTNU NOK 182,500 or 212,850 a year; University of Oslo master's mostly NOK 186,000 or 218,000. Living to document: NOK 170,368 a year (2026–2027), permit fee NOK 5,400, semester fee about NOK 1,000. First-year estimate mixing 2027/2028 tuition with 2026–2027 living (2027–2028 living not yet published): about NOK 239,768–265,768 at Stavanger\'s lower fees and NOK 360,268–395,768 in the NTNU/Oslo examples, before flights and VFS fee. PhD candidates are normally exempt from tuition.", "2027/2028-এর tuition উদাহরণ: NTNU বছরে NOK 182,500 বা 212,850; University of Oslo master's বেশিরভাগ NOK 186,000 বা 218,000। থাকার দেখাতে হবে: বছরে NOK 170,368 (2026–2027), permit fee NOK 5,400, semester fee প্রায় NOK 1,000। প্রথম বছরের আনুমানিক (2027/2028 tuition-এর সঙ্গে 2026–2027 থাকার অঙ্ক মেশানো; 2027–2028 থাকার অঙ্ক এখনো প্রকাশিত নয়): Stavanger-এর কম fee-তে প্রায় NOK 239,768–265,768 আর NTNU/Oslo উদাহরণে NOK 360,268–395,768, বিমানভাড়া আর VFS fee বাদে। PhD candidate-রা সাধারণত tuition ছাড় পান।")], [NO_NTNU_FEES, NO_UIO_FEE_TABLE, NO_UDI_PERMIT, NO_UDI_FEES], { status: 'partly-verified', discrepancy: FEE_LAW }),
    qa('ielts', b('How much IELTS do you need for Norway?', 'Norway-তে IELTS কত লাগে?'), [b("For general entrance (GSU): IELTS Academic 5.0 or TOEFL iBT 60. For NTNU's international master's: IELTS 6.5 on each part. Each university sets its own.", "সাধারণ ভর্তিতে (GSU): IELTS Academic 5.0 বা TOEFL iBT 60। NTNU-র international master's-এ: প্রতিটি অংশে IELTS 6.5। প্রতিটি university নিজের শর্ত ঠিক করে।")], [NO_GSU_LANG, NO_NTNU_ENGLISH]),
    qa('visa', b('What do you need for the study permit?', 'Study permit-এর জন্য কী কী লাগে?'), [b('Full-time admission, NOK 170,368 a year for living plus tuition money/paid proof, somewhere to live, and likely return home after studies. Apply online in UDI\'s portal, pay NOK 5,400 (over 18), then hand in passport, signed cover letter and documents by appointment at the VFS Denmark Visa Application Centre, Borak Mehnur, Level 7, 51/B Kemal Ataturk Avenue, Banani, Dhaka 1213 (Danish Embassy represents Norway; VFS service fee charged, amount not stated on official pages — confirm on helpline +88-09606 777 000). UDI gives no fixed processing months; its guide (26 Nov 2026) promised pre-1-December applicants a decision before spring 2027 studies. What you do now: secure housing by your university deadline.', 'Full-time ভর্তি, থাকার জন্য বছরে NOK 170,368 আর tuition-এর টাকা/দেওয়ার প্রমাণ, থাকার জায়গা, আর পড়া শেষে দেশে ফেরার সম্ভাবনা। UDI-র portal-এ online আবেদন, NOK 5,400 fee (১৮-এর বেশি হলে), তারপর passport, স্বাক্ষর করা cover letter আর document appointment নিয়ে VFS Denmark Visa Application Centre, Borak Mehnur, Level 7, 51/B Kemal Ataturk Avenue, Banani, Dhaka 1213-তে জমা (Danish Embassy Norway-র প্রতিনিধি; VFS service fee নেওয়া হয়, official page-এ অঙ্ক নেই — helpline +88-09606 777 000-এ নিশ্চিত করুন)। UDI নির্দিষ্ট processing মাস দেয় না; তাদের guide (২৬ Nov 2026) ১ December-এর আগের আবেদনকারীদের spring 2027-এর পড়া শুরুর আগে সিদ্ধান্তের কথা বলেছে। আপনি এখন কী করবেন: university-র শেষ তারিখের মধ্যে বাসা নিশ্চিত করুন।')], [NO_UDI_PERMIT, NO_UDI_FEES, NO_EMB_RP], { status: 'partly-verified' }),
    qa('work', b('Can you work while studying in Norway?', 'Norway-তে পড়ার পাশাপাশি কাজ করা যায়?'), [b('Up to 20 hours a week while studying (remote work included), full-time during holidays; no self-employment. Study-permit time does not count for permanent residence.', 'পড়ার সময় সপ্তাহে ২০ ঘণ্টা পর্যন্ত (remote কাজসহ), ছুটিতে full-time; নিজের ব্যবসা নয়। Study permit-এর সময় স্থায়ী বসবাসে ধরা হয় না।')], [NO_UDI_PERMIT]),
    qa('scholarships', b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'), [b('The Norwegian government offers no individual scholarships to degree students (Study in Norway), and NTNU/University of Stavanger offer no tuition-covering scholarships — no general waiver for ordinary bachelor\'s/master\'s applicants. Real savings: choose a lower-fee institution (Stavanger NOK 62,000/88,000 from Aug 2027 vs NTNU NOK 182,500–212,850); Erasmus Mundus Joint Masters (master\'s, worldwide, €1,400/month, competitive, apply Oct–Jan via catalogue); private BI merit scholarships (Presidential: full tuition + NOK 50,000/semester; Bachelor International: 50% tuition; deadline 1 March). Part-time work (20 h/week, no general minimum wage) cannot replace first-year funds. PhD positions are paid jobs, normally tuition-exempt.', 'Norway সরকার degree student-দের ব্যক্তিগত scholarship দেয় না (Study in Norway), আর NTNU/University of Stavanger tuition ঢাকার scholarship দেয় না — সাধারণ bachelor\'s/master\'s আবেদনকারীর জন্য সাধারণ waiver নেই। বাস্তব সাশ্রয়: কম fee-র প্রতিষ্ঠান বাছাই (Stavanger Aug 2027 থেকে NOK 62,000/88,000 বনাম NTNU NOK 182,500–212,850); Erasmus Mundus Joint Masters (master\'s, সারা বিশ্বের জন্য, মাসে €1,400, প্রতিযোগিতামূলক, catalogue দিয়ে Oct–Jan আবেদন); বেসরকারি BI merit scholarship (Presidential: পুরো tuition + semester-এ NOK 50,000; Bachelor International: tuition-এর 50%; শেষ তারিখ ১ March)। Part-time কাজ (সপ্তাহে ২০ ঘণ্টা, সাধারণ minimum wage নেই) প্রথম বছরের funds-এর বদলি নয়। PhD position বেতনের চাকরি, সাধারণত tuition ছাড়।')], [NO_SCHOLARSHIPS, NO_TUITION, NO_AFTER, NO_UIS_FEES, NO_UIS_SCHOL, NO_ERASMUS_EU, NO_ERASMUS_AMOUNT, NO_BI_PRES, NO_BI_BACHELOR], { status: 'partly-verified' }),
    qa('after', b('Can you stay in Norway after graduating?', 'পড়া শেষে Norway-তে থাকা যায়?'), [b('Job seeker permit up to one year after completing your degree in Norway: apply before your study permit expires and show NOK 341,373 a year of your own money. You may work while searching. It does not count towards permanent residence.', 'Norway-তে degree শেষে সর্বোচ্চ এক বছরের job seeker permit: study permit শেষের আগে আবেদন আর নিজের বছরে NOK 341,373 দেখাতে হবে। খোঁজার সময় কাজ করা যায়। এটা স্থায়ী বসবাসে ধরা হয় না।')], [NO_UDI_JOBSEEKER, NO_AFTER]),
    qa('tuition-free', b('Is studying in Norway free?', 'Norway-তে পড়াশোনা কি বিনা খরচে?'), [b('No. Since autumn 2023 students from outside the EU/EEA/Switzerland normally pay; since 1 August 2026 institutions may charge less than full cost but must still charge. Exemptions: doctoral candidates, exchange and scheme students.', 'না। Autumn 2023 থেকে EU/EEA/Switzerland-এর বাইরের student-রা সাধারণত fee দেন; ১ August 2026 থেকে প্রতিষ্ঠান পুরো খরচের চেয়ে কম নিতে পারে, তবে নিতেই হবে। ছাড়: doctoral candidate, exchange আর scheme student।')], [NO_TUITION, NO_GOV_ADOPTED], { discrepancy: FEE_LAW }),
    qa('funds', b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'), [b('NOK 170,368 a year (NOK 15,488 x 11 months, 2026–2027) for living, in a Norwegian bank or institution deposit account (or loans/grants) — tuition is extra, and the 2027–2028 amount was not yet published when UDI/Lånekassen were re-read on 14 December 2026 — it is adjusted yearly (166,859 → 170,368), so keep a buffer and re-check in spring 2027 before transferring.', 'থাকার জন্য বছরে NOK 170,368 (NOK 15,488 x ১১ মাস, 2026–2027), Norway-র bank বা প্রতিষ্ঠানের deposit account-এ (অথবা loan/grant) — tuition বাড়তি, আর ১৪ December 2026-এ UDI/Lånekassen আবার পড়ার সময় 2027–2028-এর অঙ্ক প্রকাশিত ছিল না — প্রতি বছর বদলায় (166,859 → 170,368), তাই buffer রাখুন আর টাকা পাঠানোর আগে spring 2027-এ আবার দেখুন।')], [NO_UDI_PERMIT, NO_COSTS]),
    qa('documents', b('Which documents are needed?', 'কী কী documents লাগে?'), [b('Before admission (university): passport, diplomas and transcripts, English test, CV; for a PhD, the documents in the job advert. After admission (permit): admission letter, tuition payment or exemption, proof of NOK 170,368 a year, and the signed cover letter handed in at VFS Global.', 'ভর্তির আগে (university): passport, সনদ আর transcript, English test, CV; PhD-তে চাকরির বিজ্ঞাপনের document। ভর্তির পরে (permit): ভর্তির চিঠি, tuition দেওয়া বা ছাড়ের চিঠি, বছরে NOK 170,368-এর প্রমাণ, আর VFS Global-এ জমা দেওয়া স্বাক্ষর করা cover letter।')], [NO_NTNU_APPLY, NO_EMB_RP, NO_COSTS]),
    qa('masters', b("What do you need for a Master's?", "Master's-এ কী লাগে?"), [b("A relevant bachelor's (NTNU: at least a C average; Study in Norway: 180 ECTS with 1.5 years in a relevant subject), IELTS 6.5 on each part at NTNU, and a direct application to the university by 1 December (autumn 2027 window closed 1 December 2026).", "প্রাসঙ্গিক bachelor's (NTNU: অন্তত C গড়; Study in Norway: 180 ECTS, প্রাসঙ্গিক বিষয়ে ১.৫ বছর), NTNU-তে প্রতিটি অংশে IELTS 6.5, আর ১ December-এর মধ্যে সরাসরি university-তে আবেদন (autumn 2027-এর সময় ১ December 2026-এ বন্ধ)।")], [NO_NTNU_APPLY, NO_NTNU_ENGLISH, NO_UIO_MASTER, NO_ENTRY]),
    qa('phd', b('What do you need for a PhD?', 'PhD-তে কী লাগে?'), [b('Apply for an advertised PhD position (usually a paid job, e.g. on Jobbnorge.no). Doctoral candidates are normally exempt from tuition. Requirements are set per position.', 'বিজ্ঞাপিত PhD position-এ আবেদন (সাধারণত বেতনের চাকরি, যেমন Jobbnorge.no-তে)। Doctoral candidate-রা সাধারণত tuition ছাড় পান। শর্ত প্রতিটি position-এ আলাদা।')], [NO_AFTER, NO_COSTS], { status: 'partly-verified' }),
    qa('universities', b('Which universities are there?', 'কোন কোন university আছে?'), [b('Examples on each degree page — the Norwegian University of Life Sciences, the Norwegian University of Science and Technology (NTNU), UiT The Arctic University of Norway and the universities of Bergen and Oslo — are listed alphabetically, not ordered by quality.', 'প্রতিটি degree page-এ উদাহরণ — Norwegian University of Life Sciences, Norwegian University of Science and Technology (NTNU), UiT The Arctic University of Norway, আর Bergen ও Oslo-র university — বর্ণানুক্রমে, মান অনুযায়ী সাজানো নয়।')], [NO_COSTS]),
    qa('bangladesh', b('What should a Bangladeshi student know?', 'Bangladesh-এর student-দের কী জানা দরকার?'), [
      b('From Bangladesh: apply online with UDI, pay NOK 5,400, hand in passport and documents at the Danish Embassy\'s VFS centre in Banani, Dhaka (Danish Embassy represents Norway); UDI decides. NTNU asks no extra degree verification for Bangladesh. HSC alone is not enough for a bachelor\'s (HSC + 1 year university). Dhaka centre: VFS Denmark Visa Application Centre, Borak Mehnur, Level 7, 51/B Kemal Ataturk Avenue, Banani, Dhaka 1213 (old Delta Life Tower address ceased 26 May 2024); appointment for residence permits, helpline +88-09606 777 000. The VFS service fee amount is not stated on norway.no/um.dk and the VFS fee page did not load on 14 December 2026 — confirm it on the helpline/website before paying anyone. What you do now: book the appointment route, not walk-in, and re-check the fee and UDI waiting guide (next update 22 December 2026).', 'Bangladesh থেকে: UDI-তে online আবেদন, NOK 5,400 fee, passport আর document ঢাকার Banani-তে Danish Embassy-র VFS centre-এ জমা (Danish Embassy Norway-র প্রতিনিধি); সিদ্ধান্ত নেয় UDI। NTNU Bangladesh-এর degree-র জন্য আলাদা যাচাই চায় না। শুধু HSC bachelor\'s-এর জন্য যথেষ্ট নয় (HSC + ১ বছর university)। ঢাকার centre: VFS Denmark Visa Application Centre, Borak Mehnur, Level 7, 51/B Kemal Ataturk Avenue, Banani, Dhaka 1213 (পুরনো Delta Life Tower ঠিকানা ২৬ May 2024 থেকে বন্ধ); residence permit-এ appointment, helpline +88-09606 777 000। VFS service fee-র অঙ্ক norway.no/um.dk-তে নেই আর ১৪ December 2026-এ VFS fee page খোলেনি — কাউকে টাকা দেওয়ার আগে helpline/website-এ নিশ্চিত করুন। আপনি এখন কী করবেন: walk-in নয়, appointment-এর পথ ধরুন, আর fee ও UDI waiting guide (পরের হালনাগাদ ২২ December 2026) আবার দেখুন।'),
    ], [NO_EMB_RP, NO_NTNU_APPLY, NO_NHH_BD, NO_UDI_FEES], { status: 'partly-verified' }),
    qa('family', b('Can your spouse and children come with you?', 'স্বামী/স্ত্রী আর সন্তান কি সঙ্গে আসতে পারে?'), [b('Usually yes for university students: your spouse/cohabitant and children can apply for family immigration, but UDI says it cannot process their application at the same time as yours, so plan for them to come later. As a student sponsor you must have at least one year of studies left and income of at least NOK 368,683 a year before tax (employment, study loans/grants, or money in an account can count). Family immigration fee: NOK 11,900 for an adult, NOK 5,950 under 18 (UDI). What you do now: do not promise your family a date until UDI decides.', 'University student-দের জন্য সাধারণত হ্যাঁ: স্বামী/স্ত্রী/সহবাসী আর সন্তান family immigration-এর আবেদন করতে পারে, তবে UDI বলে আপনার আবেদনের সঙ্গে একই সময়ে তাদেরটা process করার ক্ষমতা তাদের নেই, তাই পরে আসার পরিকল্পনা করুন। Student sponsor হিসেবে অন্তত এক বছর পড়া বাকি থাকতে হবে আর করের আগে বছরে অন্তত NOK 368,683 আয় থাকতে হবে (চাকরি, study loan/grant, বা account-এর টাকা ধরা যেতে পারে)। Family immigration fee: প্রাপ্তবয়স্ক NOK 11,900, ১৮-এর কম NOK 5,950 (UDI)। আপনি এখন কী করবেন: UDI সিদ্ধান্ত না দেওয়া পর্যন্ত পরিবারকে তারিখের প্রতিশ্রুতি দেবেন না।')], [NO_UDI_PERMIT, NO_UDI_FAMILY, NO_UDI_FEES], { status: 'partly-verified' }),
  ],
  life: [
    qa('health-care', b('How does healthcare work?', 'চিকিৎসা ব্যবস্থা কেমন?'), [b('Staying more than 12 months with a residence permit: you automatically become a member of the National Insurance Scheme when you register as a resident, with healthcare on the same basis as residents (small user fees apply; dental care is generally not included). Staying 3–12 months: you may apply for voluntary membership, and until you are a member you need your own private/public cover. The scheme does not cover you abroad or before arrival. What you do now: arrange travel/arrival insurance for the gap, and register with the police/National Registry promptly after arrival.', 'Residence permit নিয়ে ১২ মাসের বেশি থাকলে: বাসিন্দা হিসেবে নিবন্ধন করলেই নিজে থেকে National Insurance Scheme-এর সদস্য হবেন, বাসিন্দাদের মতোই চিকিৎসা পাবেন (ছোট user fee লাগে; দাঁতের চিকিৎসা সাধারণত এর মধ্যে নয়)। ৩–১২ মাস থাকলে: ইচ্ছামতো সদস্য হওয়ার আবেদন করা যায়, আর সদস্য না হওয়া পর্যন্ত নিজের private/public cover লাগবে। এই scheme বিদেশে বা পৌঁছানোর আগে কাজ করে না। আপনি এখন কী করবেন: ফাঁকের সময়ের জন্য travel/arrival insurance করুন, আর পৌঁছেই police/National Registry-তে নিবন্ধন করুন।')], [NO_UIO_HEALTH], { status: 'partly-verified' }),
  ],
  documents: NO_DOCUMENTS,
  degrees: { bachelors: BACHELORS, masters: MASTERS, phd: PHD },
  factors: [
    { id: 'public-tuition', kind: 'estimate', status: 'partly-verified', value: { min: 62000, max: 218000, unit: 'NOK/year', text: b('Examples 2027/2028: University of Stavanger NOK 62,000–88,000; NTNU NOK 182,500–212,850; University of Oslo master\'s mostly NOK 186,000–218,000 a year. PhD normally exempt.', '2027/2028-এর উদাহরণ: University of Stavanger NOK 62,000–88,000; NTNU NOK 182,500–212,850; University of Oslo master\'s বেশিরভাগ বছরে NOK 186,000–218,000। PhD সাধারণত ছাড়।') }, source: NO_UIS_FEES },
    { id: 'funds-to-show', kind: 'fact', status: 'verified', value: { min: 170368, unit: 'NOK/year', text: b('NOK 170,368 a year (NOK 15,488 a month), 2026–2027.', 'বছরে NOK 170,368 (মাসে NOK 15,488), 2026–2027।') }, source: NO_COSTS },
    { id: 'living-cost', kind: 'estimate', status: 'partly-verified', value: { min: 15488, unit: 'NOK/month', text: b('At least NOK 15,488 a month (Study in Norway estimate).', 'মাসে অন্তত NOK 15,488 (Study in Norway-র হিসাব)।') }, source: NO_COSTS },
    { id: 'work-during-study', kind: 'fact', status: 'verified', value: { max: 20, unit: 'hours/week', text: b('Up to 20 hours a week while studying; full-time in holidays.', 'পড়ার সময় সপ্তাহে ২০ ঘণ্টা পর্যন্ত; ছুটিতে full-time।') }, source: NO_COSTS },
    { id: 'post-study-stay', kind: 'fact', status: 'verified', value: { max: 12, unit: 'months', text: b('Job seeker permit up to one year after graduating in Norway; show NOK 341,373 a year of your own money.', 'Norway-তে graduation-এর পর সর্বোচ্চ এক বছরের job seeker permit; নিজের বছরে NOK 341,373 দেখাতে হবে।') }, source: NO_UDI_JOBSEEKER },
    { id: 'english-programs', kind: 'fact', status: 'verified', value: { unit: 'programs', text: b("Master's programmes in English at universities such as NTNU; general entry also has a Norwegian language requirement.", "NTNU-র মতো university-তে ইংরেজিতে master's programme; সাধারণ ভর্তিতে Norwegian ভাষার শর্তও আছে।") }, source: NO_NTNU_APPLY },
    { id: 'visa-fee', kind: 'fact', status: 'partly-verified', value: { min: 5400, unit: 'NOK', text: b('Study permit fee NOK 5,400 over 18 (NOK 2,700 under 18); VFS Dhaka (Banani) service fee extra, amount not stated on official pages — confirm on helpline.', 'Study permit fee ১৮-এর বেশি হলে NOK 5,400 (কম হলে NOK 2,700); VFS Dhaka (Banani) service fee বাড়তি, official page-এ অঙ্ক নেই — helpline-এ নিশ্চিত করুন।') }, source: NO_UDI_FEES },
  ],
};
