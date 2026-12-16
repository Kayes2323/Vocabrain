import type { Bilingual, SourceRef } from '@/lib/models';
import type { CountryGuide, DegreeGuide, GuideAnswer, GuideCost, GuideDocument, GuideKind, GuideStatus } from '@/lib/abroad/guides';
import {
  IE_DFA_EMBASSIES,
  IE_DFA_NEWDELHI_VISAS,
  IE_DFA_PROCESSING,
  IE_DFA_VISAS,
  IE_EDU_INSURANCE,
  IE_GALWAY_ENTRY,
  IE_GALWAY_PG_FEES,
  IE_HEA_GOIIES,
  IE_HEA_GOIIES_2026,
  IE_ISD_ENGLISH_VISA,
  IE_ISD_FAQ,
  IE_ISD_FINANCE_REMINDER,
  IE_ISD_INSURANCE,
  IE_ISD_RENEW,
  IE_ISD_STAMPS,
  IE_ISD_STUDENT_PERMISSION,
  IE_ISD_VISA_FEES,
  IE_ISD_FINANCE,
  IE_ISD_GRAD,
  IE_ISD_REGISTER,
  IE_ISD_STUDY,
  IE_ISD_VISA_HOWTO,
  IE_ISD_VISA_LIST,
  IE_READ,
  IE_TCD_BANGLADESH,
  IE_TCD_ENGLISH,
  IE_TCD_ENTRY,
  IE_TCD_UG_FEES,
  IE_UCC_ENGLISH,
  IE_UCC_UG_FEES,
  IE_UCD_BANGLADESH,
  IE_UCD_ENGLISH,
  IE_UCD_FEES,
  IE_UCD_HOWTOAPPLY,
} from './ie-sources';

/**
 * Ireland reading guide, researched on its own from Irish official sources
 * (Immigration Service Delivery / irishimmigration.ie — the Department of
 * Justice, Home Affairs and Migration's immigration authority — the
 * Department of Foreign Affairs' ireland.ie, the Higher Education Authority
 * for the Government of Ireland scholarship, and university pages). Nothing
 * is taken from another country's guide. Amounts stay in euros exactly as
 * each source states them and are never converted. It covers English-taught
 * programmes for non-EU/EEA (Bangladeshi) students; Ireland is not in the
 * Schengen area and runs its own, separate visa and immigration system from
 * the rest of the EU.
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
  "Trinity College Dublin, University College Dublin, University College Cork and University of Galway are not identical: each sets its own English-taught programmes, tuition fee, deadline and entrance requirements. Always check the exact programme on the institution's own admissions page.",
  'Trinity College Dublin, University College Dublin, University College Cork, আর University of Galway একরকম না: প্রতিটি নিজের ইংরেজি-মাধ্যম programme, tuition fee, deadline, আর ভর্তির শর্ত ঠিক করে। প্রতিটি programme-এর জন্য প্রতিষ্ঠানের নিজের admissions page অবশ্যই দেখে নিন।',
);

// ------------------------------------------------------------------ shared answers

const visaRequired = (id: string) =>
  qa(
    id,
    b('Does a Bangladeshi student need a visa to study in Ireland?', 'Bangladesh-এর student-দের Ireland-এ পড়তে visa লাগে কি?'),
    [
      b(
        'Yes. Ireland keeps its own, separate visa system — it is not in the Schengen area, so a Schengen visa does not cover Ireland. Immigration Service Delivery’s own visa/non-visa-required nationalities list does not include Bangladesh, so Bangladeshi nationals are visa-required. For a course lasting more than 3 months you must apply for a long-stay "D" study visa before travelling.',
        'হ্যাঁ। Ireland এর নিজের আলাদা visa system রাখে — এটা Schengen area-র অংশ না, তাই একটা Schengen visa Ireland-কে কভার করে না। Immigration Service Delivery-র নিজের visa/non-visa-required জাতীয়তার তালিকায় Bangladesh নেই, তাই Bangladeshi নাগরিকদের visa লাগে। 3 মাসের বেশি সময়ের একটি course-এর জন্য যাত্রার আগে একটি long-stay "D" study visa-র আবেদন করতে হয়।',
      ),
      b(
        'Ireland has no Embassy or Consulate in Bangladesh (only an Honorary Consul in Dhaka for consular help, not visas). There is no VFS centre in Dhaka for Ireland: the Embassy of Ireland in New Delhi page for Bangladesh residents says post your documents and passport directly to the Embassy in New Delhi, or to a third-party agent in Kolkata who can lodge at VFS Kolkata. Biometrics are not captured for Bangladesh residents. After a decision you must arrange collection of your passport from VFS in Delhi or Kolkata. What you should do now: do not go to a Dhaka VFS office for Ireland and do not pay an agent who promises a Dhaka biometrics appointment — first confirm the current postal address and payment method in writing on the New Delhi Embassy page / Visa Office email before posting your passport.',
        'Ireland-এর Bangladesh-এ কোনো Embassy বা Consulate নেই (Dhaka-তে শুধু একজন Honorary Consul আছেন consular সাহায্যের জন্য, visa-র জন্য নয়)। Ireland-এর জন্য Dhaka-তে কোনো VFS centre নেই: Bangladesh-এ থাকা আবেদনকারীদের জন্য Embassy of Ireland, New Delhi-র পেজ বলে document ও passport সরাসরি New Delhi-র Embassy-তে পোস্ট করুন, অথবা Kolkata-র একজন third-party agent-এর কাছে পাঠান যিনি VFS Kolkata-তে জমা দিতে পারবেন। Bangladesh-এ থাকলে biometrics নেওয়া হয় না। সিদ্ধান্তের পর passport Delhi বা Kolkata-র VFS থেকে সংগ্রহের ব্যবস্থা আপনাকেই করতে হবে। আপনি এখন কী করবেন: Ireland-এর জন্য Dhaka-র কোনো VFS office-এ যাবেন না, আর Dhaka-তে biometrics appointment-এর প্রতিশ্রুতি দেওয়া agent-কে টাকা দেবেন না — passport পোস্ট করার আগে New Delhi Embassy-র পেজ / Visa Office-এর email-এ বর্তমান পোস্টের ঠিকানা ও payment পদ্ধতি লিখিতভাবে নিশ্চিত করুন।',
      ),
    ],
    [IE_ISD_VISA_LIST, IE_DFA_VISAS, IE_DFA_EMBASSIES, IE_DFA_NEWDELHI_VISAS],
    { allDegrees: true },
  );

const visaProcess = (id: string) =>
  qa(
    id,
    b('How do you apply for the D study visa, and what does it cost?', 'D study visa-র আবেদন কীভাবে করবেন, আর খরচ কত?'),
    [
      b(
        'Apply online through AVATS (the Automated Visa Application and Tracking System), up to 3 months before your travel date (the New Delhi Embassy checklist dated 26 March 2026 says study applications are accepted up to 4 months ahead — both official figures are shown here; safe path below), then print, sign and post the Summary Application Form with your supporting documents within 30 days — from Bangladesh, to the Embassy in New Delhi directly or via a Kolkata agent lodging at VFS Kolkata (no Dhaka VFS, no biometrics). Required documents include your passport, passport photographs, private medical insurance, an application letter, your letter of acceptance, evidence of academic ability, evidence of English (or Irish) language ability, proof of fee payment, and evidence of your finances. Applicants expect a decision within approximately 8 weeks of the application being received, though it can take longer if documents are missing or need verification.',
        'AVATS (Automated Visa Application and Tracking System)-এর মাধ্যমে অনলাইনে আবেদন করুন, যাত্রার তারিখের 3 মাস আগে পর্যন্ত (New Delhi Embassy-র 26 March 2026 তারিখের checklist বলে study application 4 মাস আগে পর্যন্ত নেওয়া হয় — দুটি অফিসিয়াল সংখ্যাই এখানে দেখানো হলো; নিরাপদ পথ নিচে), তারপর Summary Application Form প্রিন্ট করে, সাইন করে, 30 দিনের মধ্যে সহায়ক document-সহ পোস্ট করুন — Bangladesh থেকে সরাসরি New Delhi-র Embassy-তে অথবা VFS Kolkata-তে জমা দেওয়া Kolkata agent-এর মাধ্যমে (Dhaka VFS নেই, biometrics নেই)। প্রয়োজনীয় document-এর মধ্যে আছে passport, passport photograph, private medical insurance, একটি application letter, letter of acceptance, academic ability-র প্রমাণ, English (বা Irish) ভাষার দক্ষতার প্রমাণ, fee payment-এর প্রমাণ, আর টাকার প্রমাণ। আবেদনকারীরা application পাওয়ার প্রায় 8 সপ্তাহের মধ্যে সিদ্ধান্ত আশা করতে পারেন, যদিও document অনুপস্থিত থাকলে বা যাচাই লাগলে বেশি সময় লাগতে পারে।',
      ),
      b(
        'You must be enrolled full-time, daytime, in a programme on the Interim List of Eligible Programmes (ILEP) or an eligible TrustEd Ireland programme — part-time or distance-learning courses do not qualify. Visa fee (official, read 14 December 2026): EUR 60 single-entry / EUR 100 multi-entry; the New Delhi Embassy page states the same fee for Bangladesh residents as INR 5,300 single / INR 9,000 multiple, paid by INR demand draft to the Embassy of Ireland (available from Sonali Bank, BRAC Bank and Pubali Bank). Discrepancy to resolve before paying: the Embassy processing page says from 16 November 2026 applicants must pay during the AVATS online process, while its Bangladesh table still says demand draft — ask the Visa Office in writing which method applies to a Bangladesh postal application and keep the payment confirmation; do not pay both. Processing: ISD says expect a decision within approximately 8 weeks of receipt; New Delhi warns of very high volume and no status updates, and your passport is retained until decision, so apply as early as allowed and do not book non-refundable travel.',
        'আপনাকে Interim List of Eligible Programmes (ILEP) বা যোগ্য TrustEd Ireland programme-এ full-time, daytime ভর্তি থাকতে হয় — part-time বা distance-learning course যোগ্য নয়। Visa fee (অফিসিয়াল, পড়া 14 December 2026): single-entry EUR 60 / multi-entry EUR 100; New Delhi Embassy-র পেজ Bangladesh-এ থাকা আবেদনকারীর জন্য একই fee INR 5,300 single / INR 9,000 multiple বলে, Embassy of Ireland-এর নামে INR demand draft-এ দিতে হয় (Sonali Bank, BRAC Bank ও Pubali Bank থেকে পাওয়া যায়)। টাকা দেওয়ার আগে মেলাতে হবে এমন দ্বিমত: Embassy-র processing পেজ বলে 16 November 2026 থেকে AVATS online প্রক্রিয়ার সময়ই fee দিতে হবে, অথচ Bangladesh table-এ এখনো demand draft বলা আছে — Bangladesh থেকে পোস্টে আবেদনে কোন পদ্ধতি প্রযোজ্য Visa Office-কে লিখিতভাবে জিজ্ঞেস করুন ও payment confirmation রাখুন; দুটোই দেবেন না। Processing: ISD বলে আবেদন পাওয়ার প্রায় 8 সপ্তাহে সিদ্ধান্ত আশা করা যায়; New Delhi খুব বেশি আবেদনের চাপ ও status update না দেওয়ার কথা বলে, আর সিদ্ধান্ত পর্যন্ত passport তাদের কাছে থাকে — তাই যত আগে অনুমতি আছে আবেদন করুন ও ফেরত-অযোগ্য ticket কাটবেন না।',
      ),
      b(
        'Safe decision path for the two discrepancies (do this, in this order): (1) Timing — have every document ready by 4 months before travel, but unless the Visa Office confirms in writing that 4 months is accepted for a Bangladesh postal study application, submit AVATS at the 3-month mark: submitting earlier than the limit that actually applies risks the application being turned back, while the 3-month mark still leaves room for the approximately 8-week processing time. If written confirmation says 4 months, submit then instead. (2) Payment — pay neither way until you have that written answer: do not cut an INR demand draft in advance and do not pay in AVATS on an agent’s say-so, and never pay both. (3) Send one written message to the Visa Office / Embassy of Ireland in New Delhi (address on its visas page) asking exactly: "I live in Bangladesh and will post a long-stay D study visa application. (a) Must I pay the fee online during AVATS or by INR demand draft to the Embassy of Ireland, and what is the exact single-entry amount and currency? (b) What is the earliest date you will accept my study application — 3 or 4 months before travel? (c) What is the current postal address, and how do I collect my passport from VFS Delhi/Kolkata after the decision?" Keep the reply with your application and follow it over any agent advice.',
        'দুটি দ্বিমতের নিরাপদ সিদ্ধান্ত-পথ (এই ক্রমে করুন): (1) সময় — যাত্রার 4 মাস আগেই সব document তৈরি রাখুন, কিন্তু Bangladesh থেকে পোস্টে study application 4 মাস আগে নেওয়া হয় বলে Visa Office লিখিতভাবে নিশ্চিত না করলে AVATS জমা দিন 3 মাসের মাথায়: আসলে প্রযোজ্য সীমার আগে জমা দিলে আবেদন ফেরত আসার ঝুঁকি থাকে, অথচ 3 মাসের মাথায় জমা দিলেও প্রায় 8 সপ্তাহ processing-এর জায়গা থাকে। লিখিত নিশ্চিতকরণে 4 মাস বললে তখনই জমা দিন। (2) Payment — সেই লিখিত উত্তর না পাওয়া পর্যন্ত কোনো পদ্ধতিতেই টাকা দেবেন না: আগেই INR demand draft কাটবেন না, agent-এর কথায় AVATS-এও দেবেন না, আর কখনো দুটোই দেবেন না। (3) Visa Office / Embassy of Ireland, New Delhi-কে (ঠিকানা তাদের visas পেজে) একটি লিখিত বার্তায় ঠিক এই প্রশ্নগুলো পাঠান: "আমি Bangladesh-এ থাকি ও long-stay D study visa-র আবেদন পোস্টে পাঠাব। (a) Fee কি AVATS-এর সময় online-এ দিতে হবে, নাকি Embassy of Ireland-এর নামে INR demand draft-এ, আর single-entry-র সঠিক পরিমাণ ও মুদ্রা কী? (b) আমার study application সবচেয়ে আগে কবে নেবেন — যাত্রার 3 নাকি 4 মাস আগে? (c) বর্তমান পোস্টের ঠিকানা কী, আর সিদ্ধান্তের পর VFS Delhi/Kolkata থেকে passport কীভাবে সংগ্রহ করব?" উত্তরটি আবেদনের সঙ্গে রাখুন ও agent-এর পরামর্শের ওপরে সেটাই মানুন।',
      ),
    ],
    [IE_ISD_VISA_HOWTO, IE_ISD_FAQ, IE_ISD_VISA_FEES, IE_DFA_NEWDELHI_VISAS, IE_DFA_PROCESSING],
    { allDegrees: true, status: 'partly-verified', discrepancy: b('Two official New Delhi pages differ on payment (AVATS online from 16 November 2026 vs INR demand draft in the Bangladesh table) and on how early study applications are accepted (3 vs 4 months); confirm in writing before paying or posting your passport.', 'New Delhi-র দুটি অফিসিয়াল পেজে payment নিয়ে (16 November 2026 থেকে AVATS online বনাম Bangladesh table-এ INR demand draft) ও study application কত আগে নেওয়া হয় তা নিয়ে (3 বনাম 4 মাস) দ্বিমত আছে; টাকা দেওয়া বা passport পোস্টের আগে লিখিতভাবে নিশ্চিত করুন।') },
  );

const register = (id: string) =>
  qa(
    id,
    b('Do you need to register after you arrive?', 'পৌঁছানোর পর register করতে হয় কি?'),
    [
      b(
        'Yes. All non-EEA students, including visa-exempt ones, staying longer than 90 days must register with Immigration Service Delivery for the first time, by booking an appointment via the Customer Portal to attend the public Registration Office (Burgh Quay, Dublin, for most students). The registration fee is EUR 300. You will receive an Irish Residence Permit (IRP) card showing your "Stamp 2" student permission, which you must keep up to date for the whole time you study in Ireland. Renewal is online, also EUR 300 for most permissions, and you can apply up to 12 weeks before your IRP expires (Stamp 2 students must wait until their course has started to renew). What you should do now: diary the expiry date and start renewal well before it — ISD warns of very large renewal volumes processed in submission order.',
        'হ্যাঁ। সব non-EEA student, visa-exempt student-সহ, যারা 90 দিনের বেশি থাকেন, তাদের প্রথমবার Immigration Service Delivery-এ register করতে হয়, Customer Portal-এর মাধ্যমে একটি appointment বুক করে public Registration Office-এ (অধিকাংশ student-দের জন্য Burgh Quay, Dublin) যেতে হয়। Registration fee EUR 300। আপনার "Stamp 2" student permission দেখানো একটি Irish Residence Permit (IRP) card পাবেন, যা পড়ার পুরো সময় আপ-টু-ডেট রাখতে হবে। Renewal online-এ হয়, অধিকাংশ permission-এর জন্য তাও EUR 300, আর IRP শেষ হওয়ার 12 সপ্তাহ আগে থেকে আবেদন করা যায় (Stamp 2 student-দের renewal-এর জন্য course শুরু হওয়া পর্যন্ত অপেক্ষা করতে হয়)। আপনি এখন কী করবেন: শেষের তারিখ লিখে রাখুন ও অনেক আগে renewal শুরু করুন — ISD বলে renewal-এর চাপ খুব বেশি ও জমার ক্রমে process হয়।',
      ),
    ],
    [IE_ISD_FAQ, IE_ISD_REGISTER, IE_ISD_RENEW],
    { allDegrees: true },
  );

const stayLimit = (id: string) =>
  qa(
    id,
    b('How long can you stay in Ireland as a student?', 'একজন student হিসেবে Ireland-এ কতদিন থাকা যায়?'),
    [
      b(
        'Up to seven years in total as a student (time from any earlier study in Ireland counts towards this). A new student on full-time English language programmes can get permission for a maximum of two years (three programmes of 8 months each); to stay on as a student after that you must move to a higher education programme on the ILEP.',
        'মোট সাত বছর পর্যন্ত একজন student হিসেবে (Ireland-এ আগের কোনো পড়াও এর মধ্যে গোনা হয়)। Full-time English language programme-এ একজন নতুন student সর্বোচ্চ দুই বছরের permission পেতে পারেন (প্রতিটি 8 মাসের তিনটি programme); এরপর student থাকতে হলে ILEP-এর একটি higher education programme-এ যেতে হয়।',
      ),
    ],
    [IE_ISD_FAQ],
    { allDegrees: true },
  );

const funds = (id: string) =>
  qa(
    id,
    b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'),
    [
      b(
        'If you need a visa (as Bangladeshi applicants do), for a course starting after 1 July 2023 you must show immediate access to at least EUR 10,000 — the official estimated cost of living in Ireland for one academic year — plus at least EUR 10,000 ready access for each subsequent year of study, in addition to course fees for each of those years. For a course shorter than 8 months, the figure is EUR 833 a month or EUR 6,665 total, whichever is lower. Evidence must be an up-to-date, 6-month bank statement on headed paper (yours and/or a sponsor’s, with any large or irregular deposits explained); credit cards are not accepted. A sponsor (for example a parent) may show the money: you must list each sponsor, prove the relationship (for example birth/marriage certificates), show the sponsor’s own 6-month statement and that they can support you and still maintain themselves and other family members (employer letter plus 3 recent payslips are accepted evidence). Course fees are separate: where fees are over EUR 6,000 at least EUR 6,000 must be paid before the visa application; where fees are under EUR 6,000 they must be paid in full. First-year arithmetic example (estimate, not a bill): UCC tuition EUR 16,300 + capitation EUR 210 + funds EUR 10,000 + visa EUR 60 + IRP EUR 300 = about EUR 26,870 before insurance, flights and any rent above the official living figure; a EUR 27,000 science programme gives about EUR 37,570 on the same basis. Known and unknown must stay separate: tuition/funds/fees above are official examples, while your actual rent, insurance premium and flights are not in that total. What you should do now: keep 6 months of clean statements for you and your sponsor and explain every large deposit in writing.',
        'Visa লাগলে (Bangladeshi আবেদনকারীদের মতো), 1 July 2023-এর পরে শুরু হওয়া একটি course-এর জন্য অন্তত EUR 10,000 তাৎক্ষণিক পাওয়ার প্রমাণ দিতে হয় — Ireland-এ এক শিক্ষাবর্ষের থাকার official আনুমানিক খরচ — সঙ্গে পড়ার পরের প্রতি বছরের জন্য অন্তত EUR 10,000 প্রস্তুত থাকা, সেই বছরগুলোর course fee-র উপর। 8 মাসের কম সময়ের একটি course-এর জন্য, সংখ্যাটা মাসে EUR 833 বা মোট EUR 6,665, যেটা কম। প্রমাণ হতে হবে headed paper-এ একটি আপ-টু-ডেট, 6-মাসের bank statement (আপনার আর/বা একজন sponsor-এর, বড় বা অনিয়মিত জমা ব্যাখ্যা করা); credit card গ্রহণযোগ্য না। Sponsor (যেমন বাবা-মা) টাকা দেখাতে পারেন: প্রতিটি sponsor-এর নাম দিতে হবে, সম্পর্কের প্রমাণ দিতে হবে (যেমন জন্ম/বিবাহ সনদ), sponsor-এর নিজের 6 মাসের statement দেখাতে হবে এবং দেখাতে হবে তিনি আপনাকে সাহায্য করেও নিজে ও পরিবারের অন্য সদস্যদের চালাতে পারবেন (employer letter ও সাম্প্রতিক 3টি payslip গ্রহণযোগ্য প্রমাণ)। Course fee এর ওপরে: fee EUR 6,000-এর বেশি হলে visa আবেদনের আগে অন্তত EUR 6,000 দিতে হবে; fee EUR 6,000-এর কম হলে পুরোটা দিতে হবে। প্রথম বছরের হিসাবের উদাহরণ (আনুমানিক হিসাব, bill নয়): UCC tuition EUR 16,300 + capitation EUR 210 + দেখানোর টাকা EUR 10,000 + visa EUR 60 + IRP EUR 300 = প্রায় EUR 26,870, insurance, বিমানভাড়া ও অফিসিয়াল থাকার অঙ্কের ওপরে বাড়তি ভাড়া বাদে; EUR 27,000-এর science programme-এ একই হিসাবে প্রায় EUR 37,570। জানা ও অজানা খাত আলাদা রাখুন: উপরের tuition/funds/fee অফিসিয়াল উদাহরণ, কিন্তু আপনার আসল ভাড়া, insurance premium ও বিমানভাড়া এই মোটে নেই। আপনি এখন কী করবেন: আপনার ও sponsor-এর 6 মাসের পরিষ্কার statement রাখুন ও প্রতিটি বড় জমা লিখিতভাবে ব্যাখ্যা করুন।',
      ),
    ],
    [IE_ISD_FINANCE, IE_ISD_FINANCE_REMINDER],
    { allDegrees: true },
  );

const insurance = (id: string) =>
  qa(
    id,
    b('Is health insurance compulsory?', 'Health insurance কি বাধ্যতামূলক?'),
    [
      b(
        'Yes. All non-EEA students must have private medical insurance covering accident and/or disease and any period of hospitalisation; proof is required at the visa stage and again at registration/renewal. For a newly arrived first-year student, travel insurance may suffice only if it covers the full year (or whole stay if shorter), at least EUR 25,000 for accident and EUR 25,000 for disease, and any hospitalisation. Education in Ireland gives a typical premium range of EUR 300–1,500 a year depending on cover/provider — that is an estimate range, not a quote. What you should do now: ask your university in writing which policy it accepts for registration before buying.',
        'হ্যাঁ। সব non-EEA student-এর private medical insurance থাকতে হয় যা দুর্ঘটনা ও/বা রোগ ও হাসপাতালে থাকার যেকোনো সময় কভার করে; প্রমাণ visa পর্যায়ে ও registration/renewal-এ আবার লাগে। নতুন আসা প্রথম বর্ষের student-এর জন্য travel insurance তখনই যথেষ্ট হতে পারে যদি তা পুরো বছর (বা কম থাকলে পুরো সময়) কভার করে, দুর্ঘটনার জন্য অন্তত EUR 25,000 ও রোগের জন্য EUR 25,000 থাকে, ও হাসপাতালে থাকা কভার করে। Education in Ireland সাধারণ premium বছরে EUR 300–1,500 বলে cover/provider অনুযায়ী — এটি আনুমানিক range, quote নয়। আপনি এখন কী করবেন: কেনার আগে university-কে লিখিতভাবে জিজ্ঞেস করুন registration-এর জন্য কোন policy তারা গ্রহণ করে।',
      ),
    ],
    [IE_ISD_FAQ, IE_ISD_INSURANCE, IE_EDU_INSURANCE],
    { allDegrees: true },
  );

const work = (id: string) =>
  qa(
    id,
    b('Can you work while studying in Ireland, and how many hours?', 'Ireland-এ পড়ার পাশাপাশি কাজ করা যায় কি, আর কত ঘণ্টা?'),
    [
      b(
        'Yes: up to 20 hours a week in term time, and up to 40 hours a week during June, July, August and September and between 15 December and 15 January. Stamp 2 is casual employment only — no other business or trade — and Stamp 2 time is not reckonable residence for citizenship by naturalisation. Family: students are typically not permitted to bring family members; ISD says in general family members are not permitted to join a student on Stamp 2/2A/1A/1G and must apply for a visa in their own right, and a Stamp 2 holder cannot sponsor others. Very exceptional circumstances may be permitted, and Stamp 2A may in limited circumstances be granted to spouses of certain financially independent students — do not plan a spouse/child move on Stamp 2 without written ISD confirmation first.',
        'হ্যাঁ: term time-এ সপ্তাহে 20 ঘণ্টা পর্যন্ত, আর June, July, August ও September-এ এবং 15 December থেকে 15 January-র মধ্যে সপ্তাহে 40 ঘণ্টা পর্যন্ত। Stamp 2 শুধু casual employment — অন্য ব্যবসা বা trade নয় — আর Stamp 2-এর সময় naturalisation-এ নাগরিকত্বের residence হিসাবে ধরা হয় না। পরিবার: student-রা সাধারণত পরিবারের সদস্যদের আনতে পারেন না; ISD বলে সাধারণভাবে Stamp 2/2A/1A/1G-তে থাকা student-এর সঙ্গে পরিবার যোগ দিতে পারে না, তাদের নিজের অধিকারে visa-র আবেদন করতে হয়, আর Stamp 2 ধারী অন্যকে sponsor করতে পারেন না। খুব ব্যতিক্রমী ক্ষেত্রে অনুমতি হতে পারে, আর সীমিত ক্ষেত্রে নির্দিষ্ট আর্থিকভাবে স্বাধীন student-এর spouse-কে Stamp 2A দেওয়া যেতে পারে — আগে ISD-র লিখিত নিশ্চিতকরণ ছাড়া Stamp 2-তে spouse/সন্তান আনার পরিকল্পনা করবেন না।',
      ),
    ],
    [IE_ISD_FAQ, IE_ISD_STAMPS, IE_ISD_STUDENT_PERMISSION],
    { allDegrees: true },
  );

const after = (id: string, level: 'bachelors' | 'masters' | 'phd') =>
  qa(
    id,
    b('Can you stay in Ireland to work after graduating?', 'পড়া শেষে Ireland-এ কাজের জন্য থাকা যায়?'),
    [
      b(
        level === 'bachelors'
          ? 'Yes, through the Third Level Graduate Programme (immigration Stamp 1G). Graduates of a recognised Irish awarding body (including Trinity College Dublin, UCD, UCC and University of Galway) with an NFQ Level 8 honours bachelor’s award get up to twelve months’ permission to seek graduate-level employment and apply for an employment permit. You must apply within 6 months of being notified of your award, while holding a current Stamp 2 and an up-to-date registration card, and pay a EUR 300 registration fee.'
          : 'Yes, through the Third Level Graduate Programme (immigration Stamp 1G). Graduates of a recognised Irish awarding body (including Trinity College Dublin, UCD, UCC and University of Galway) with an NFQ Level 9 or above award (master’s/PhD) get an initial twelve months’ permission, renewable for a further twelve months (up to 24 months total) if you show you are taking active steps to find graduate-level employment, such as job interviews or registering with graduate employment agencies. You must apply within 6 months of being notified of your award, while holding a current Stamp 2 and an up-to-date registration card, and pay a EUR 300 registration fee.',
        level === 'bachelors'
          ? 'হ্যাঁ, Third Level Graduate Programme-এর (immigration Stamp 1G) মাধ্যমে। একটি স্বীকৃত Irish awarding body-র (Trinity College Dublin, UCD, UCC আর University of Galway-সহ) NFQ Level 8 honours bachelor\'s award থাকা graduate-রা graduate-level চাকরি খোঁজা আর একটি employment permit-এর আবেদনের জন্য বারো মাস পর্যন্ত permission পান। Award পাওয়ার কথা জানানোর 6 মাসের মধ্যে আবেদন করতে হয়, একটি বর্তমান Stamp 2 আর আপ-টু-ডেট registration card থাকা অবস্থায়, আর EUR 300 registration fee দিতে হয়।'
          : 'হ্যাঁ, Third Level Graduate Programme-এর (immigration Stamp 1G) মাধ্যমে। একটি স্বীকৃত Irish awarding body-র (Trinity College Dublin, UCD, UCC আর University of Galway-সহ) NFQ Level 9 বা তার বেশি award (master\'s/PhD) থাকা graduate-রা শুরুতে বারো মাসের permission পান, যা আরও বারো মাসের জন্য renew করা যায় (মোট 24 মাস পর্যন্ত) যদি graduate-level চাকরি খোঁজার জন্য সক্রিয় পদক্ষেপ (interview, graduate employment agency-তে নিবন্ধন) দেখাতে পারেন। Award পাওয়ার কথা জানানোর 6 মাসের মধ্যে আবেদন করতে হয়, একটি বর্তমান Stamp 2 আর আপ-টু-ডেট registration card থাকা অবস্থায়, আর EUR 300 registration fee দিতে হয়।',
      ),
      b(
        'On Stamp 1G you may work full-time (up to 40 hours a week) while seeking graduate employment; if you do not obtain an employment permit or another permission before Stamp 1G expires, you are expected to leave Ireland. Time spent on Stamp 2 (as a student) and Stamp 1G together cannot exceed an aggregate of seven years for a Level 8 graduate, or eight years overall where a Level 9+ re-entry applies; a graduate may access the Programme on no more than two separate occasions.',
        'Stamp 1G-তে graduate চাকরি খোঁজার সময় full-time (সপ্তাহে 40 ঘণ্টা পর্যন্ত) কাজ করা যায়; Stamp 1G শেষ হওয়ার আগে employment permit বা অন্য permission না পেলে Ireland ছাড়তে হবে বলে আশা করা হয়। একজন Level 8 graduate-এর জন্য Stamp 2 (student) আর Stamp 1G-এর সময় মোট সাত বছরের বেশি হতে পারে না, আর Level 9+ re-entry প্রযোজ্য হলে মোট আট বছর; একজন graduate দুইয়ের বেশি বার এই Programme-এ ঢুকতে পারেন না।',
      ),
    ],
    [IE_ISD_GRAD],
  );

const scholarships = (id: string) =>
  qa(
    id,
    b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'),
    [
      b(
        'The Government of Ireland International Education Scholarship (GOI-IES), run by the Higher Education Authority, is genuinely open to Bangladeshi applicants: eligibility is based on having a "domiciliary of origin outside the EU/EEA, Switzerland and the United Kingdom" (only Russian and Belarusian nationals are excluded by nationality), and you apply for it directly online, not through an institution’s nomination as with some other countries’ scholarships. It covers master’s, postgraduate diploma or PhD study (NFQ level 9 or 10) only, giving a EUR 10,000 stipend for one year plus a full fee waiver from the host institution; 60 are awarded each year. You must already hold a conditional or final offer from an eligible Irish institution before applying. The 2026 call (for September/October 2026 starts, 2026/27 year, 60 scholarships expected) closed at 5pm Irish time on 12 March 2026. As read on 14 December 2026, HEA says information on the 2027 call will be published on its GOI-IES page in due course and it cannot yet answer queries about it — so there is no verified 2027/28 deadline yet; do not rely on an agent date. Domiciliary of origin means your country of legal and permanent residence before the call deadline, not simply nationality. What you should do now: first secure an eligible master’s/PhD offer, then check hea.ie regularly and apply directly online when the 2027 call opens.',
        'Higher Education Authority-র চালানো Government of Ireland International Education Scholarship (GOI-IES) Bangladeshi আবেদনকারীদের জন্য আসলেই খোলা: যোগ্যতা "EU/EEA, Switzerland আর United Kingdom-এর বাইরে domiciliary of origin" (জাতীয়তা দিয়ে শুধু Russian আর Belarusian নাগরিক বাদ)-এর উপর ভিত্তি করে, আর এতে অন্য দেশের কিছু scholarship-এর মতো institution-এর nomination দিয়ে না, সরাসরি অনলাইনে আবেদন করা যায়। এটা শুধু master\'s, postgraduate diploma বা PhD পড়া (NFQ level 9 বা 10) কভার করে, এক বছরের জন্য EUR 10,000 stipend সঙ্গে host institution-এর একটি full fee waiver দিয়ে; প্রতি বছর 60টি দেওয়া হয়। আবেদনের আগে একটি যোগ্য Irish institution-এর conditional বা final offer থাকতে হয়। 2026 call (September/October 2026 শুরু, 2026/27 বছর, 60টি scholarship প্রত্যাশিত) 12 March 2026 Irish time বিকেল 5টায় বন্ধ হয়েছে। 14 December 2026-এ পড়া অনুযায়ী HEA বলে 2027 call-এর তথ্য যথাসময়ে তাদের GOI-IES পেজে প্রকাশ হবে ও এ নিয়ে এখনো প্রশ্নের উত্তর দেওয়া যাচ্ছে না — তাই 2027/28-এর যাচাই করা শেষ তারিখ এখনো নেই; agent-এর তারিখে ভরসা করবেন না। Domiciliary of origin মানে call-এর শেষ তারিখের আগে আপনার আইনি ও স্থায়ী বসবাসের দেশ, শুধু জাতীয়তা নয়। আপনি এখন কী করবেন: আগে যোগ্য master’s/PhD offer নিশ্চিত করুন, তারপর নিয়মিত hea.ie দেখুন ও 2027 call খুললে সরাসরি online-এ আবেদন করুন।',
      ),
    ],
    [IE_HEA_GOIIES, IE_HEA_GOIIES_2026],
    { status: 'partly-verified', kind: 'guidance' },
  );

// ------------------------------------------------------------------ documents

const ISD = b('Immigration Service Delivery, or your visa office/embassy/consulate.', 'Immigration Service Delivery, বা আপনার visa office/embassy/consulate।');

export const IE_DOCUMENTS: GuideDocument[] = [
  {
    id: 'passport',
    name: b('Passport', 'Passport (পাসপোর্ট)'),
    why: b('Needed for the D study visa application and as your identity document throughout your stay.', 'D study visa আবেদনে আর থাকার পুরো সময় পরিচয়ের document হিসেবে লাগে।'),
    who: ISD,
    when: b('From the visa application through registration and every renewal.', 'Visa আবেদন থেকে registration আর প্রতি renewal পর্যন্ত।'),
    where: b('Submitted with the AVATS Summary Application Form and at the IRP registration appointment.', 'AVATS Summary Application Form-এর সাথে আর IRP registration appointment-এ জমা দিতে হয়।'),
    prepare: b('Keep it valid well beyond your intended stay.', 'প্রত্যাশিত থাকার সময়ের চেয়ে বেশ বেশি valid রাখুন।'),
    groups: ['general', 'visa'],
    sources: [IE_ISD_VISA_HOWTO],
  },
  {
    id: 'acceptance',
    name: b('Letter of acceptance', 'ভর্তির acceptance letter'),
    why: b('Proves your purpose of stay and that your learner-protection arrangements are in place; required for the visa application.', 'থাকার উদ্দেশ্য আর learner-protection arrangement ঠিক আছে প্রমাণ করে; visa আবেদনের জন্য লাগে।'),
    who: b('The Irish institution you applied to.', 'যে Irish institution-এ আবেদন করছেন।'),
    when: b('After admission, before the visa application.', 'ভর্তির পর, visa আবেদনের আগে।'),
    where: b('Submitted with the AVATS Summary Application Form.', 'AVATS Summary Application Form-এর সাথে জমা দিতে হয়।'),
    prepare: b('Must clearly state your learner-protection arrangements, per Immigration Service Delivery’s own requirements for providers.', 'Immigration Service Delivery-র provider-দের জন্য নিজের শর্ত অনুযায়ী এতে learner-protection arrangement স্পষ্টভাবে বলা থাকতে হয়।'),
    groups: ['general', 'visa'],
    sources: [IE_ISD_FAQ],
  },
  {
    id: 'academic',
    name: b('Secondary-school or prior-degree certificates', 'Secondary-school বা আগের degree-র সনদ'),
    why: b('University document (before admission): shows your previous education and academic ability; each institution sets its own foreign-qualification assessment.', 'University-র document (ভর্তির আগে): আগের পড়া আর academic ability দেখায়; প্রতিটি institution নিজস্ব বিদেশি-যোগ্যতা মূল্যায়নের নিয়ম ঠিক করে।'),
    who: b('The institution/programme you apply to.', 'যে institution/programme-এ আবেদন করছেন।'),
    when: b('With your application, by the institution’s own deadline.', 'Institution-এর নিজস্ব শেষ তারিখের মধ্যে আবেদনের সঙ্গে।'),
    where: b('Uploaded to the institution’s own online application system.', 'Institution-এর নিজস্ব online application system-এ upload করতে হয়।'),
    prepare: b('Bangladeshi HSC (official Bangladesh pages, read 14 December 2026): Trinity — HSC 70%+ (50%+ in relevant Maths/Sciences) for its International Foundation Programme, direct entry only via A Levels/IB/US High School Diploma with SAT/ACT; UCD — HSC/Intermediate/Alim plus 2 years of a recognised bachelor’s, or its International Foundation Year. Other institutions’ HSC recognition/translation requirements were not verified here — ask yours in writing whether HSC alone gives direct Year 1 entry.', 'Bangladeshi HSC (অফিসিয়াল Bangladesh পেজ, পড়া 14 December 2026): Trinity — HSC 70%+ (প্রাসঙ্গিক Maths/Sciences-এ 50%+) তার International Foundation Programme-এর জন্য, direct entry শুধু A Levels/IB/SAT/ACT-সহ US High School Diploma দিয়ে; UCD — HSC/Intermediate/Alim-এর সঙ্গে স্বীকৃত bachelor’s-এর 2 বছর, অথবা তার International Foundation Year। অন্য institution-এর HSC recognition/translation শর্ত এখানে যাচাই হয়নি — আপনারটিকে লিখিতভাবে জিজ্ঞেস করুন HSC একা সরাসরি Year 1 entry দেয় কিনা।'),
    groups: ['general', 'program', 'bangladesh'],
    status: 'partly-verified',
    sources: [IE_TCD_BANGLADESH, IE_UCD_BANGLADESH],
  },
  {
    id: 'english',
    name: b('English proficiency proof', 'ইংরেজি দক্ষতার প্রমাণ'),
    why: b('University document for English-taught programmes; accepted tests and minimum scores are set by each institution (TCD’s standard "Band B" is IELTS 6.5 overall/6.0 each component; UCD and University of Galway both state IELTS 6.5 overall/6.0 each band; UCC’s standard undergraduate requirement is IELTS 6.5 overall/6.0 each band, except Medicine & Health programmes at 6.5/6.5).', 'ইংরেজি-মাধ্যম programme-এর university document; গ্রহণযোগ্য test আর ন্যূনতম score প্রতিটি institution ঠিক করে (TCD-র standard "Band B" হলো IELTS 6.5 overall/6.0 প্রতি component; UCD আর University of Galway দুটোই IELTS 6.5 overall/6.0 প্রতি band বলে; UCC-র standard undergraduate শর্ত IELTS 6.5 overall/6.0 প্রতি band, Medicine & Health programme ছাড়া যেখানে 6.5/6.5)।'),
    who: b('The institution/programme you apply to.', 'যে institution/programme-এ আবেদন করছেন।'),
    when: b('By the programme’s deadline; test results must usually be issued within 2 years of your course start.', 'Programme-এর শেষ তারিখের মধ্যে; test result সাধারণত course শুরুর 2 বছরের মধ্যে ইস্যু করা থাকতে হয়।'),
    where: b('As instructed by the institution’s own admissions page.', 'Institution-এর নিজস্ব admissions page-এর নির্দেশ অনুযায়ী।'),
    prepare: b('Scores differ by programme (e.g. TCD’s "Band C" higher requirement is IELTS 7.0/6.5); always check your own programme.', 'Score programme অনুযায়ী আলাদা (যেমন, TCD-র "Band C" উচ্চতর শর্ত IELTS 7.0/6.5); সবসময় আপনার নিজের programme দেখুন।'),
    groups: ['program'],
    sources: [IE_TCD_ENGLISH, IE_UCD_ENGLISH, IE_UCC_ENGLISH, IE_GALWAY_ENTRY],
  },
  {
    id: 'funds',
    name: b('Proof of sufficient resources', 'পর্যাপ্ত টাকার প্রমাণ'),
    why: b('Visa requirement: a bank statement (yours and/or a sponsor’s) showing at least EUR 10,000 immediately accessible for the first year, plus EUR 10,000 for each later year in addition to course fees.', 'Visa-র শর্ত: একটি bank statement (আপনার আর/বা sponsor-এর) যা প্রথম বছরের জন্য অন্তত EUR 10,000 তাৎক্ষণিক পাওয়ার মতো দেখায়, সঙ্গে course fee-র উপর প্রতি পরের বছরের জন্য EUR 10,000।'),
    who: ISD,
    when: b('With the visa application.', 'Visa আবেদনের সাথে।'),
    where: b('Submitted with the AVATS Summary Application Form.', 'AVATS Summary Application Form-এর সাথে জমা দিতে হয়।'),
    prepare: b('Bank statements must be on headed paper, cover the last 6 months, and show your name, address, account number and type; credit cards are not accepted; large or irregular deposits must be explained. If a sponsor shows the money: list each sponsor, prove the relationship (birth/marriage certificates), the sponsor’s own 6-month statement, and evidence they can support you and still maintain themselves and other family (employer letter plus 3 recent payslips). Tuition paid in advance: at least EUR 6,000 before the visa application if fees are over EUR 6,000, in full if under — keep the fee-payment proof with the application.', 'Bank statement headed paper-এ হতে হবে, শেষ 6 মাস কভার করবে, আর আপনার নাম, ঠিকানা, account number আর type দেখাবে; credit card গ্রহণযোগ্য না; বড় বা অনিয়মিত জমা ব্যাখ্যা করতে হবে। Sponsor টাকা দেখালে: প্রতিটি sponsor-এর নাম, সম্পর্কের প্রমাণ (জন্ম/বিবাহ সনদ), sponsor-এর নিজের 6 মাসের statement, আর তিনি আপনাকে সাহায্য করেও নিজে ও পরিবারের অন্যরা চালাতে পারবেন তার প্রমাণ (employer letter ও সাম্প্রতিক 3টি payslip)। Tuition অগ্রিম: fee EUR 6,000-এর বেশি হলে visa আবেদনের আগে অন্তত EUR 6,000, কম হলে পুরোটা — fee payment-এর প্রমাণ আবেদনের সঙ্গে রাখুন।'),
    groups: ['visa', 'bangladesh'],
    sources: [IE_ISD_FINANCE],
  },
  {
    id: 'insurance',
    name: b('Private medical insurance', 'Private medical insurance (ব্যক্তিগত চিকিৎসা insurance)'),
    why: b('Compulsory for all non-EEA students coming to Ireland; proof is checked at both the visa stage and registration.', 'Ireland-এ আসা সব non-EEA student-এর জন্য বাধ্যতামূলক; এর প্রমাণ visa পর্যায়ে আর registration-এ দুই জায়গায় checked হয়।'),
    who: b('A private insurer; the policy or acceptance letter must show you are covered.', 'একটি private insurer; policy বা acceptance letter দেখাতে হবে আপনি covered।'),
    when: b('Before applying for the visa, and shown again when you register.', 'Visa আবেদনের আগে, আর register করার সময় আবার দেখাতে হয়।'),
    where: b('Submitted with the AVATS Summary Application Form and at the IRP registration appointment.', 'AVATS Summary Application Form-এর সাথে আর IRP registration appointment-এ জমা দিতে হয়।'),
    prepare: b('Your acceptance letter should also confirm your provider’s learner-protection arrangements, a separate but related requirement.', 'আপনার acceptance letter-এ provider-এর learner-protection arrangement-ও নিশ্চিত থাকা উচিত, একটি আলাদা কিন্তু সম্পর্কিত শর্ত।'),
    groups: ['visa', 'arrival'],
    sources: [IE_ISD_FAQ, IE_ISD_VISA_HOWTO],
  },
  {
    id: 'irp-registration',
    name: b('IRP registration (first-time)', 'IRP registration (প্রথমবার)'),
    why: b('All non-EEA students staying more than 90 days must register with Immigration Service Delivery to get an Irish Residence Permit (IRP) card showing their Stamp 2 permission.', '90 দিনের বেশি থাকা সব non-EEA student-কে Immigration Service Delivery-এ register করতে হয় যাতে তাদের Stamp 2 permission দেখানো একটি Irish Residence Permit (IRP) card পান।'),
    who: b('Immigration Service Delivery’s public Registration Office (Burgh Quay, Dublin, for most students).', 'Immigration Service Delivery-র public Registration Office (অধিকাংশ student-দের জন্য Burgh Quay, Dublin)।'),
    when: b('Within 90 days of arrival, by appointment booked via the Customer Portal.', 'পৌঁছানোর 90 দিনের মধ্যে, Customer Portal-এর মাধ্যমে বুক করা appointment-এ।'),
    where: b('The public Registration Office; a fee of EUR 300 is paid at registration.', 'Public Registration Office; registration-এ EUR 300 fee দিতে হয়।'),
    prepare: b('Bring your passport, visa, acceptance letter, medical insurance and proof of finances.', 'আপনার passport, visa, acceptance letter, medical insurance আর টাকার প্রমাণ সাথে নিয়ে যান।'),
    groups: ['arrival'],
    sources: [IE_ISD_FAQ, IE_ISD_REGISTER],
  },
];

// ------------------------------------------------------------------ costs (EUR, never converted)

const FUNDS_YEAR1: GuideCost = { id: 'funds-living', label: b('Funds to show (official figure, first year)', 'দেখানোর টাকা (official figure, প্রথম বছর)'), value: b('At least EUR 10,000 immediately accessible, the official estimated cost of living for one academic year', 'অন্তত EUR 10,000 তাৎক্ষণিক পাওয়ার মতো, এক শিক্ষাবর্ষের থাকার official আনুমানিক খরচ'), amount: { value: 10000, currency: 'EUR', period: 'year' }, source: IE_ISD_FINANCE };
const REGISTRATION_FEE: GuideCost = { id: 'registration-fee', label: b('IRP first-time registration fee', 'IRP প্রথমবারের registration fee'), value: b('EUR 300, paid at your first registration appointment', 'EUR 300, প্রথম registration appointment-এ দিতে হয়'), amount: { value: 300, currency: 'EUR', period: 'one-time' }, source: IE_ISD_FAQ };
const GRAD_SCHEME_FEE: GuideCost = { id: 'grad-scheme-fee', label: b('Third Level Graduate Programme (Stamp 1G) registration fee', 'Third Level Graduate Programme (Stamp 1G) registration fee'), value: b('EUR 300 per person, to register', 'জনপ্রতি EUR 300, register করার জন্য'), amount: { value: 300, currency: 'EUR', period: 'one-time' }, source: IE_ISD_GRAD };
const VISA_FEE: GuideCost = { id: 'visa-fee', label: b('D study visa application fee', 'D study visa application fee'), value: b('EUR 60 single-entry / EUR 100 multi-entry; New Delhi Embassy states INR 5,300 / INR 9,000 for Bangladesh residents — confirm AVATS-online vs demand-draft payment in writing (official pages differ)', 'Single-entry EUR 60 / multi-entry EUR 100; New Delhi Embassy Bangladesh-এ থাকা আবেদনকারীর জন্য INR 5,300 / INR 9,000 বলে — AVATS-online নাকি demand draft, লিখিতভাবে নিশ্চিত করুন (অফিসিয়াল পেজে দ্বিমত আছে)'), amount: { value: 60, currency: 'EUR', period: 'one-time' }, source: IE_ISD_VISA_FEES };
const UNVERIFIED: GuideCost[] = [
  { id: 'insurance-premium', label: b('Private medical insurance premium (estimate range)', 'Private medical insurance premium (আনুমানিক range)'), value: b('Education in Ireland: typically EUR 300–1,500 a year depending on cover/provider — estimate, not a quote; ask your university which policy it accepts', 'Education in Ireland: সাধারণত বছরে EUR 300–1,500 cover/provider অনুযায়ী — আনুমানিক হিসাব, quote নয়; university কোন policy গ্রহণ করে জিজ্ঞেস করুন'), status: 'partly-verified', source: IE_EDU_INSURANCE },
  { id: 'living', label: b('Living costs beyond the official EUR 10,000/year funds figure', 'Official EUR 10,000/বছর টাকার সংখ্যার বাইরে থাকা-খাওয়ার খরচ'), value: b('Immigration Service Delivery directs students to their college/university for cost-of-living advice beyond the EUR 10,000 official figure; no further official breakdown (rent, food, transport) was read for this guide', 'Immigration Service Delivery EUR 10,000 official figure-এর বাইরে থাকা-খাওয়ার খরচের পরামর্শের জন্য student-দের college/university-কে দেখতে বলে; এই guide-এর জন্য আর কোনো official ভাঙন (rent, food, transport) পড়া হয়নি'), status: 'not-verified', source: IE_ISD_FAQ },
];

// ------------------------------------------------------------------ common sections

const commonTail = () => [
  { id: 'costs', title: b('Costs', 'খরচ'), items: [{ embed: 'costs' as const }] },
  { id: 'documents', title: b('Documents', 'Documents'), items: [{ embed: 'documents' as const }] },
  {
    id: 'universities',
    title: b('Universities', 'University'),
    items: [
      qa('types', b('Which universities are there?', 'কোন কোন university আছে?'), [b('The examples below — Trinity College Dublin, University College Cork, University College Dublin and University of Galway — are listed alphabetically, not ordered by quality. Tuition, deadlines, entry requirements and scholarships differ at each one, so check the official page.', 'নিচের উদাহরণ — Trinity College Dublin, University College Cork, University College Dublin, আর University of Galway — বর্ণানুক্রমে, মান অনুযায়ী নয়। Tuition, deadline, ভর্তির শর্ত আর scholarship প্রতিটিতে আলাদা, তাই official page দেখুন।')], [IE_TCD_UG_FEES]),
      { embed: 'universities' as const },
    ],
  },
  { id: 'work', title: b('Working while studying', 'পড়ার সময় কাজ'), items: [work('work'), insurance('insurance')] },
  { id: 'funds', title: b('Money, sponsor and paying fees in advance', 'টাকা, sponsor ও fee অগ্রিম পরিশোধ'), items: [funds('funds')] },
  { id: 'visa', title: b('Student visa and registration', 'Student visa আর registration'), items: [visaRequired('visa-required'), visaProcess('visa-process'), register('register'), stayLimit('stay-limit')] },
];

// ------------------------------------------------------------------ Bachelor's

const BACHELORS: DegreeGuide = {
  level: 'bachelors',
  card: b('Apply directly to each university · D study visa + EUR 10,000 funds · Stamp 1G gives 12 months after graduating', 'প্রতিটি university-তে সরাসরি আবেদন · D study visa + EUR 10,000 টাকা · Stamp 1G গ্র্যাজুয়েশনের পর 12 মাস দেয়'),
  intro: b(
    "For an English-taught bachelor's in Ireland, you need a secondary-school certificate the institution recognises for direct entry (or its own Foundation Programme if you do not have one), the institution's own entrance requirements (an English proficiency score; Trinity College Dublin's own 'Band B' standard is IELTS 6.5 overall with 6.0 in each component, and Irish universities generally ask around that level), and your course must be listed on the Interim List of Eligible Programmes (ILEP). As a visa-required Bangladeshi applicant, you apply to the university first, then for a long-stay 'D' study visa once admitted.",
    "Ireland-এ ইংরেজি-মাধ্যম bachelor's-এর জন্য লাগে institution-এর direct entry-র জন্য স্বীকৃত একটি secondary-school সনদ (না থাকলে institution-এর নিজের Foundation Programme), institution-এর নিজস্ব ভর্তির শর্ত (একটি English দক্ষতার score; Trinity College Dublin-এর নিজের 'Band B' standard হলো IELTS 6.5 overall, প্রতি component-এ 6.0, আর Irish university-গুলো সাধারণত এর কাছাকাছি level চায়), আর আপনার course Interim List of Eligible Programmes (ILEP)-এ তালিকাভুক্ত থাকতে হবে। Visa-required Bangladeshi আবেদনকারী হিসেবে, প্রথমে university-তে আবেদন করুন, তারপর ভর্তি হলে একটি long-stay 'D' study visa-র জন্য।",
  ),
  costs: { official: [FUNDS_YEAR1, REGISTRATION_FEE, VISA_FEE], estimates: [...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Most asked: requirements and HSC', 'সবচেয়ে বেশি জিজ্ঞাসা: শর্ত আর HSC'),
      items: [
        qa(
          'requirements',
          b("What do you need to study a Bachelor's in Ireland from Bangladesh?", "Bangladesh থেকে Ireland-এ Bachelor's পড়তে কী কী লাগে?"),
          [b('A secondary-school certificate the institution accepts for direct entry (or its Foundation Programme if not), the institution’s own English-proficiency score, a place on a course listed on the ILEP, proof of resources of at least EUR 10,000 for the first year, and a D study visa.', 'Institution-এর direct entry-র জন্য স্বীকৃত একটি secondary-school সনদ (না থাকলে Foundation Programme), institution-এর নিজের English-দক্ষতার score, ILEP-এ তালিকাভুক্ত একটি course-এ জায়গা, প্রথম বছরের জন্য অন্তত EUR 10,000 টাকার প্রমাণ, আর একটি D study visa।'), CHECK_UNI],
          [IE_TCD_ENTRY, IE_ISD_FINANCE],
          { status: 'partly-verified' },
        ),
        qa(
          'hsc',
          b('Can you go straight into a Bachelor’s after HSC?', 'HSC শেষ করে কি সরাসরি Bachelor\'s-এ যাওয়া যায়?'),
          [
            b('At the two example universities with an official Bangladesh page, HSC alone is not direct entry — plan on a foundation year. Trinity College Dublin’s Bangladesh page (read 14 December 2026): HSC 70% and above including key subjects, with at least 50% in relevant subjects such as Maths and Sciences, qualifies for its one-year International Foundation Programme (IELTS 5.0 with 5.0 in writing and no element below 4.5; Law, Pharmacy and Psychology pathways IELTS 6.0 with no band below 5.5); its direct undergraduate qualifications from Bangladesh are GCE A Levels, International Baccalaureate, or US High School Diploma with SAT/ACT — HSC is not listed for direct entry. UCD’s Bangladesh page: HSC / Intermediate Certificate / Alim plus 2 years of a bachelor’s degree at a recognised university with acceptable grades, or the UCD International Foundation Year. There is no single national HSC rule: UCC and University of Galway Bangladesh-HSC entry was not verified on an official page for this guide, so do not assume they differ.', 'অফিসিয়াল Bangladesh পেজ থাকা দুটি উদাহরণ university-তে HSC একা direct entry নয় — foundation year ধরে পরিকল্পনা করুন। Trinity College Dublin-এর Bangladesh পেজ (পড়া 14 December 2026): মূল বিষয়সহ HSC 70% বা তার বেশি, Maths ও Sciences-এর মতো প্রাসঙ্গিক বিষয়ে অন্তত 50%, থাকলে এক বছরের International Foundation Programme-এর যোগ্যতা হয় (IELTS 5.0, writing-এ 5.0, কোনো element 4.5-এর নিচে নয়; Law, Pharmacy ও Psychology pathway-তে IELTS 6.0, কোনো band 5.5-এর নিচে নয়); Bangladesh থেকে এর direct undergraduate যোগ্যতা GCE A Levels, International Baccalaureate, অথবা SAT/ACT-সহ US High School Diploma — direct entry-র তালিকায় HSC নেই। UCD-র Bangladesh পেজ: HSC / Intermediate Certificate / Alim-এর সঙ্গে স্বীকৃত university-তে গ্রহণযোগ্য grade-সহ bachelor’s-এর 2 বছর, অথবা UCD International Foundation Year। HSC-র একক জাতীয় নিয়ম নেই: UCC ও University of Galway-র Bangladesh-HSC entry এই guide-এর জন্য অফিসিয়াল পেজে যাচাই হয়নি, তাই তারা আলাদা বলে ধরে নেবেন না।'),
            b('Decision path if you only have HSC: (1) budget and time-plan for foundation year + degree, not degree alone; (2) before paying any agent or application fee, write to your chosen institution’s admissions office asking exactly: "I have a Bangladeshi HSC [your result/subjects]. (a) Am I eligible for direct Year 1 entry to [programme], or must I complete a foundation programme first? (b) If foundation, what HSC grade and IELTS score do you require, and does completing it guarantee progression to [programme]? (c) If I have already completed part of a bachelor’s in Bangladesh, how much credit/entry year do you give?" Keep the written reply; an agent promise of direct HSC entry at Trinity/UCD contradicts their official Bangladesh pages above.', 'শুধু HSC থাকলে সিদ্ধান্ত-পথ: (1) শুধু degree নয়, foundation year + degree ধরে টাকা ও সময়ের পরিকল্পনা করুন; (2) কোনো agent বা application fee দেওয়ার আগে বাছা institution-এর admissions office-কে লিখিতভাবে ঠিক এই প্রশ্নগুলো করুন: "আমার Bangladeshi HSC আছে [আপনার result/বিষয়]। (a) আমি কি [programme]-এ সরাসরি Year 1 entry-র যোগ্য, নাকি আগে foundation programme শেষ করতে হবে? (b) Foundation লাগলে HSC grade ও IELTS কত চান, আর তা শেষ করলে [programme]-এ progression নিশ্চিত কি? (c) Bangladesh-এ bachelor’s-এর অংশ শেষ করে থাকলে কতটা credit/entry year দেবেন?" লিখিত উত্তরটি রাখুন; Trinity/UCD-তে HSC দিয়ে সরাসরি entry-র agent-প্রতিশ্রুতি উপরের অফিসিয়াল Bangladesh পেজের সঙ্গে মেলে না।'),
          ],
          [IE_TCD_BANGLADESH, IE_UCD_BANGLADESH],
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
          [b('As a non-EU applicant you apply directly to each university’s own online application system (not through the CAO, which is for the Irish Leaving Certificate route). Trinity College Dublin, for example, opens applications on 1 November for September admission the following year; UCD opens undergraduate applications on 1 October for the following September and recommends visa-required applicants apply before 1 July.', 'একজন non-EU আবেদনকারী হিসেবে প্রতিটি university-র নিজস্ব online application system-এ সরাসরি আবেদন করতে হয় (CAO দিয়ে না, যা Irish Leaving Certificate route-এর জন্য)। যেমন, Trinity College Dublin পরের বছরের September admission-এর জন্য 1 November-এ application খোলে; UCD পরের September-এর জন্য undergraduate application 1 October-এ খোলে আর visa-required আবেদনকারীদের 1 July-র আগে আবেদন করার পরামর্শ দেয়।')],
          [IE_TCD_ENTRY, IE_UCD_HOWTOAPPLY],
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
          b("How much IELTS do you need for a Bachelor's in Ireland?", "Ireland-এ Bachelor's-এ IELTS কত লাগে?"),
          [b('Two layers: for the visa itself ISD publishes minimum English standards (degree courses: IELTS Academic 5.0 in its table — the table is an image on the official page and was not text-extractable on 14 December 2026, so treat 5.0 as partly-verified and check the page before booking; certificate within 2 years of course start), but universities ask much more. Not a single national university minimum — set per institution. Trinity College Dublin’s standard "Band B" requirement is IELTS 6.5 overall with 6.0 in each component (its higher "Band C" requirement is 7.0/6.5); UCD asks an average of 6.5 overall with a minimum of 6.0 in each band; UCC’s standard undergraduate requirement is also 6.5 overall/6.0 each band (Medicine & Health programmes ask 6.5/6.5); University of Galway asks 6.5 overall with no section below 6.0.', 'দুটি স্তর: visa-র জন্য ISD ন্যূনতম English standard প্রকাশ করে (degree course-এ তার table-এ IELTS Academic 5.0 — table-টি অফিসিয়াল পেজে ছবি আকারে আছে ও 14 December 2026-এ text হিসাবে তোলা যায়নি, তাই 5.0-কে partly-verified ধরুন ও test বুকের আগে পেজটি দেখুন; certificate course শুরুর 2 বছরের মধ্যে ইস্যু করা থাকতে হবে), কিন্তু university অনেক বেশি চায়। University-র একক জাতীয় ন্যূনতম নেই — প্রতিটি institution ঠিক করে। Trinity College Dublin-এর standard "Band B" শর্ত IELTS 6.5 overall, প্রতি component-এ 6.0 (এর উচ্চতর "Band C" শর্ত 7.0/6.5); UCD গড়ে 6.5 overall আর প্রতি band-এ ন্যূনতম 6.0 চায়; UCC-র standard undergraduate শর্তও 6.5 overall/6.0 প্রতি band (Medicine & Health programme-এ 6.5/6.5 চায়); University of Galway 6.5 overall চায় কোনো section 6.0-এর নিচে না।'), b('Target-setting decision (so the partly-verified visa figure cannot mislead you): prepare for the university score — IELTS 6.5 overall with 6.0 in each band, or your programme’s higher figure — never for 5.0. ISD’s own page, re-read 14 December 2026, confirms its standards are "for visa purposes" only and the college’s standard may differ, and that your certificate must be issued within 2 years of the course start; the table itself is still an image whose numbers could not be text-extracted, which is why 5.0 stays partly-verified here. It does not change your plan: a score that only meets a visa floor still gets no university offer. Before booking, open the ISD English page and read the table image yourself, check your programme page for its exact score, and time the test so the certificate is still within 2 years at course start. HSC-only applicants heading for a foundation year are the exception to plan separately: Trinity’s foundation IELTS is 5.0 (see the HSC answer), but degree progression still needs the degree-level standard.', 'লক্ষ্য-নির্ধারণের সিদ্ধান্ত (যাতে partly-verified visa সংখ্যাটি বিভ্রান্ত না করে): university-র score ধরে প্রস্তুতি নিন — IELTS 6.5 overall, প্রতি band-এ 6.0, অথবা আপনার programme-এর বেশি সংখ্যাটি — কখনো 5.0 ধরে নয়। ISD-র নিজের পেজ, 14 December 2026-এ আবার পড়া, নিশ্চিত করে তাদের standard শুধু "for visa purposes" ও college-এর standard আলাদা হতে পারে, আর certificate course শুরুর 2 বছরের মধ্যে ইস্যু করা থাকতে হবে; table-টি এখনো ছবি, যার সংখ্যা text হিসাবে তোলা যায়নি, তাই এখানে 5.0 partly-verifiedই থাকল। এতে আপনার পরিকল্পনা বদলায় না: শুধু visa floor মেটানো score-এ university offer মিলবে না। বুকের আগে ISD English পেজ খুলে table-এর ছবিটি নিজে পড়ুন, programme পেজে সঠিক score দেখুন, আর test-এর সময় এমন রাখুন যাতে course শুরুর সময় certificate 2 বছরের মধ্যে থাকে। Foundation year-এর দিকে যাওয়া HSC-only আবেদনকারীরা আলাদা পরিকল্পনার ব্যতিক্রম: Trinity foundation-এর IELTS 5.0 (HSC উত্তর দেখুন), কিন্তু degree progression-এ degree-level standardই লাগবে।'), CHECK_UNI],
          [IE_ISD_ENGLISH_VISA, IE_TCD_ENGLISH, IE_UCD_ENGLISH, IE_UCC_ENGLISH, IE_GALWAY_ENTRY],
        ),
      ],
    },
    {
      id: 'tuition',
      title: b('Tuition and scholarships', 'Tuition আর scholarship'),
      items: [
        qa(
          'tuition',
          b("How much is a Bachelor's in Ireland?", "Ireland-এ Bachelor's-এ খরচ কত?"),
          [b('There is no single national non-EU undergraduate fee — each university and each programme sets its own. As one example, Trinity College Dublin’s fee table now shows 2027/28 non-EU Year 1 total fees of EUR 23,250 for several programmes including Classics, Ancient History and Archaeology (fees change each year and relate to Year 1 only); University College Cork’s 2026/27 non-EU undergraduate fees range from about EUR 16,300 (Business and Financial Economics) to EUR 27,000 (most Science, Engineering and Food Science programmes) and up to EUR 52,100 for Medicine/Dentistry, plus a EUR 210 capitation fee at UCC; University College Dublin and University of Galway publish their own fee schedules per programme, which were not itemized with a specific figure in this research. See each university’s profile and its own fees page before relying on any single figure.', 'একক জাতীয় non-EU undergraduate fee নেই — প্রতিটি university আর প্রতিটি programme নিজস্ব fee ঠিক করে। একটা উদাহরণ হিসেবে, Trinity College Dublin-এর fee table এখন 2027/28-এ Classics, Ancient History and Archaeology-সহ কয়েকটি programme-এ non-EU Year 1 মোট fee EUR 23,250 দেখায় (fee প্রতি বছর বদলায় ও শুধু Year 1-এর জন্য); University College Cork-এর 2026/27-এর non-EU undergraduate fee প্রায় EUR 16,300 (Business and Financial Economics) থেকে EUR 27,000 (অধিকাংশ Science, Engineering and Food Science programme) আর Medicine/Dentistry-এ EUR 52,100 পর্যন্ত, সঙ্গে UCC-তে EUR 210 capitation fee; University College Dublin আর University of Galway নিজস্ব fee schedule প্রতি programme প্রকাশ করে, যা এই গবেষণায় একটি নির্দিষ্ট সংখ্যা দিয়ে তালিকাভুক্ত হয়নি। কোনো একটি সংখ্যার উপর নির্ভর করার আগে প্রতিটি university-র profile আর তার নিজের fee page দেখুন।')],
          [IE_TCD_UG_FEES, IE_UCC_UG_FEES],
          { kind: 'estimate', status: 'partly-verified' },
        ),
        scholarships('scholarships'),
      ],
    },
    ...commonTail(),
    { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [after('after', 'bachelors')] },
  ],
};

// ------------------------------------------------------------------ Master's

const MASTERS: DegreeGuide = {
  level: 'masters',
  card: b('A recognised bachelor’s needed · Stamp 1G gives up to 24 months after graduating', 'স্বীকৃত bachelor\'s লাগে · Stamp 1G গ্র্যাজুয়েশনের পর 24 মাস পর্যন্ত দেয়'),
  intro: b(
    "An Irish master's needs a recognised bachelor's degree plus the institution's own requirements. Trinity College Dublin's own postgraduate page, for example, asks for at least a 2.1 honours degree (60%) or an equivalent result from a university in another country, plus English proficiency. You apply directly to each university's own online application system and, as a visa-required Bangladeshi applicant, for a D study visa once admitted; your course must be listed on the ILEP.",
    "একটি Irish master's-এ লাগে স্বীকৃত bachelor's degree সঙ্গে institution-এর নিজস্ব শর্ত। যেমন, Trinity College Dublin-এর নিজের postgraduate page অন্তত একটি 2.1 honours degree (60%) বা অন্য দেশের একটি university-র সমতুল্য result চায়, সঙ্গে English দক্ষতা। প্রতিটি university-র নিজস্ব online application system-এ সরাসরি আবেদন করতে হয় আর, visa-required Bangladeshi আবেদনকারী হিসেবে, ভর্তি হলে একটি D study visa-র জন্য; আপনার course ILEP-এ তালিকাভুক্ত থাকতে হবে।",
  ),
  costs: { official: [FUNDS_YEAR1, REGISTRATION_FEE, VISA_FEE], estimates: [...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'bachelor',
          b("What do you need for a Master's in Ireland?", "Ireland-এ Master's-এ কী লাগে?"),
          [b('A recognised bachelor’s degree — Trinity College Dublin’s own postgraduate page asks for at least a 2.1 honours degree (60%) or an equivalent result — plus the institution’s own English-proficiency score and two academic (or clinical, where relevant) references. Not verified yet for Bangladesh specifically: how institutions assess a Bangladeshi bachelor’s degree grade against this threshold was not read on an official page.', 'একটি স্বীকৃত bachelor\'s degree — Trinity College Dublin-এর নিজের postgraduate page অন্তত একটি 2.1 honours degree (60%) বা সমতুল্য result চায় — সঙ্গে institution-এর নিজের English-দক্ষতার score আর দুইজন academic (বা প্রয়োজনে clinical) referee। Bangladesh-এর জন্য নির্দিষ্টভাবে এখনো যাচাই হয়নি: institution-গুলো এই threshold-এর বিপরীতে Bangladesh-এর bachelor\'s degree-র grade ঠিক কীভাবে মূল্যায়ন করে, কোনো official page-এ পড়া হয়নি।')],
          [IE_TCD_ENTRY],
          { status: 'partly-verified' },
        ),
      ],
    },
    { id: 'apply', title: b('Applying', 'আবেদন'), items: [qa('process', b('How do you apply?', 'কীভাবে আবেদন করবেন?'), [b('Directly to each university’s own online application system; the exact portal and documents differ by institution and programme.', 'সরাসরি প্রতিটি university-র নিজস্ব online application system-এ; ঠিক portal আর document institution আর programme অনুযায়ী আলাদা।')], [IE_UCD_HOWTOAPPLY], { kind: 'guidance' })] },
    {
      id: 'language',
      title: b('English and IELTS', 'ইংরেজি আর IELTS'),
      items: [
        qa(
          'english',
          b("How much IELTS do you need for a Master's?", "Master's-এ IELTS কত লাগে?"),
          [b('Not a single national minimum — Trinity College Dublin’s standard "Band B" (6.5 overall/6.0 each component) applies to the majority of its undergraduate and postgraduate courses; UCD and University of Galway both state 6.5 overall/6.0 each band generally; always check your own programme.', 'একক জাতীয় ন্যূনতম না — Trinity College Dublin-এর standard "Band B" (6.5 overall/6.0 প্রতি component) এর অধিকাংশ undergraduate আর postgraduate course-এ প্রযোজ্য; UCD আর University of Galway দুটোই সাধারণভাবে 6.5 overall/6.0 প্রতি band বলে; সবসময় আপনার নিজের programme দেখুন।'), CHECK_UNI],
          [IE_TCD_ENGLISH, IE_UCD_ENGLISH, IE_GALWAY_ENTRY],
        ),
      ],
    },
    {
      id: 'tuition',
      title: b('Tuition and scholarships', 'Tuition আর scholarship'),
      items: [
        qa(
          'tuition',
          b("How much is a Master's in Ireland?", "Ireland-এ Master's-এ খরচ কত?"),
          [b('Set per programme, not nationally. University of Galway’s own 2026/27 postgraduate fee schedule lists non-EU master’s fees from about EUR 13,840 (MSc International Accounting and Analytics, pathway B) to roughly EUR 21,640 (several MSc programmes in its College of Business, Public Policy and Law). Trinity College Dublin and UCD publish their own postgraduate fee pages, which were not itemized with a specific figure in this research — check each programme directly.', 'প্রতি programme অনুযায়ী ঠিক হয়, জাতীয়ভাবে না। University of Galway-র নিজের 2026/27-এর postgraduate fee schedule non-EU master\'s fee প্রায় EUR 13,840 (MSc International Accounting and Analytics, pathway B) থেকে প্রায় EUR 21,640 (College of Business, Public Policy and Law-এর কয়েকটি MSc programme) পর্যন্ত তালিকাভুক্ত করে। Trinity College Dublin আর UCD নিজস্ব postgraduate fee page প্রকাশ করে, যা এই গবেষণায় একটি নির্দিষ্ট সংখ্যা দিয়ে তালিকাভুক্ত হয়নি — প্রতিটি programme সরাসরি দেখুন।')],
          [IE_GALWAY_PG_FEES],
          { kind: 'estimate', status: 'partly-verified' },
        ),
        scholarships('scholarships'),
      ],
    },
    ...commonTail(),
    { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [after('after', 'masters')] },
  ],
};

// ------------------------------------------------------------------ PhD

const PHD: DegreeGuide = {
  level: 'phd',
  card: b('A recognised master’s usually needed · Stamp 1G gives up to 24 months after graduating', 'সাধারণত স্বীকৃত master\'s লাগে · Stamp 1G গ্র্যাজুয়েশনের পর 24 মাস পর্যন্ত দেয়'),
  intro: b(
    "An Irish PhD (a 'structured PhD' at most universities) usually needs a recognised master's degree and a supervisor or doctoral programme willing to take you on; a few structured PhDs admit strong bachelor's graduates directly. Apply through the institution's own doctoral-admissions process alongside the D study visa route once admitted; exact entry requirements, funding and application rounds are set by each institution and were not verified here as general national rules.",
    "একটি Irish PhD (অধিকাংশ university-তে একটি 'structured PhD') সাধারণত লাগে স্বীকৃত master's degree আর নিতে ইচ্ছুক একজন supervisor বা doctoral programme; কিছু structured PhD সরাসরি ভালো bachelor's graduate ভর্তি করে। Institution-এর নিজস্ব doctoral-admissions process দিয়ে আবেদন করুন, ভর্তি হলে D study visa route-এর সাথে; সঠিক ভর্তির শর্ত, funding আর আবেদনের সময় প্রতিটি institution ঠিক করে, সাধারণ জাতীয় নিয়ম হিসেবে এখানে যাচাই হয়নি।",
  ),
  costs: { official: [FUNDS_YEAR1, REGISTRATION_FEE, VISA_FEE], estimates: [...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'position',
          b('How do you get a PhD in Ireland?', 'Ireland-এ কীভাবে PhD পাওয়া যায়?'),
          [
            b('You typically need a recognised master’s degree and a supervisor or structured-PhD programme willing to accept you, often tied to funding. University of Galway, for instance, lists many "Structured PhD" programmes with their own non-EU fee (around EUR 14,500–14,640/year in its 2026/27 schedule). Apply through the institution’s own doctoral-admissions process; exact entry requirements beyond this general shape were not verified here as national rules.', 'সাধারণত লাগে স্বীকৃত master\'s degree আর গ্রহণ করতে ইচ্ছুক একজন supervisor বা structured-PhD programme, প্রায়ই funding-এর সাথে যুক্ত। উদাহরণস্বরূপ, University of Galway তার 2026/27 schedule-এ নিজস্ব non-EU fee-সহ (প্রায় বছরে EUR 14,500–14,640) অনেক "Structured PhD" programme তালিকাভুক্ত করে। Institution-এর নিজস্ব doctoral-admissions process দিয়ে আবেদন করুন; এই সাধারণ ধারার বাইরে সঠিক ভর্তির শর্ত জাতীয় নিয়ম হিসেবে এখানে যাচাই হয়নি।'),
            CHECK_UNI,
          ],
          [IE_GALWAY_PG_FEES],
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
          [b('Not verified yet as a single general rule: each institution’s doctoral school/supervisor states its own English requirement, typically around the same IELTS 6.5/6.0 standard used for other postgraduate programmes.', 'সাধারণ নিয়ম হিসেবে এখনো যাচাই হয়নি: প্রতিটি institution-এর doctoral school/supervisor নিজের English শর্ত দেয়, সাধারণত অন্য postgraduate programme-এ ব্যবহৃত একই IELTS 6.5/6.0 standard-এর কাছাকাছি।')],
          [IE_GALWAY_ENTRY],
          { status: 'partly-verified' },
        ),
      ],
    },
    ...commonTail(),
    { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [after('after', 'phd')] },
  ],
};

// ------------------------------------------------------------------ the country

export const IE_GUIDE: CountryGuide = {
  code: 'IE',
  checkedAt: IE_READ,
  sourcesPerSection: true,
  intro: b(
    'Ireland is not in the Schengen area and keeps its own, separate visa system: Bangladesh is on Immigration Service Delivery’s visa-required list, so Bangladeshi applicants need a long-stay "D" study visa for any course lasting more than 3 months, applied for via AVATS (fee EUR 60 single / EUR 100 multi; INR 5,300/9,000 via New Delhi). Ireland has no Embassy in Bangladesh and no Dhaka VFS for Ireland: Bangladesh residents post documents/passport to the Embassy in New Delhi or via a Kolkata agent to VFS Kolkata, with no biometrics, and collect the passport from VFS Delhi/Kolkata. For a visa-required applicant starting a course after 1 July 2023, you must show immediate access to at least EUR 10,000 (the official estimated one-year cost of living) plus EUR 10,000 for each further year in addition to course fees. Private medical insurance is compulsory. After arriving, all non-EEA students staying over 90 days must register with Immigration Service Delivery (EUR 300 fee) for an Irish Residence Permit (IRP) card. During study you may work up to 20 hours a week in term time and up to 40 hours a week in June–September and 15 December–15 January. There is no single national non-EU tuition fee: each university and programme sets its own (examples read for this guide range from about EUR 16,300 to over EUR 50,000 a year depending on the institution and programme). After graduating, the Third Level Graduate Programme (Stamp 1G) lets graduates of a recognised Irish awarding body stay to seek work: 12 months for an NFQ Level 8 honours bachelor’s award, and up to 24 months (12 months initial, renewable once) for a Level 9-or-above (master’s/PhD) award. The Government of Ireland International Education Scholarship (GOI-IES), run by the Higher Education Authority, is genuinely open to Bangladeshi applicants for master’s/PhD study (EUR 10,000 stipend + fee waiver, applied for directly online) — unlike some other countries’ national scholarships, it is not institution-nomination-only, though its 2026 call closed on 12 March 2026 and the 2027 call dates were not yet published as read on 14 December 2026. Students typically cannot bring spouse/children on Stamp 2. This guide is built from Immigration Service Delivery (irishimmigration.ie), the Department of Foreign Affairs (ireland.ie), the Higher Education Authority (hea.ie) and university pages.',
    'Ireland Schengen area-র অংশ না আর এর নিজের আলাদা visa system রাখে: Bangladesh Immigration Service Delivery-র visa-required তালিকায় আছে, তাই Bangladeshi আবেদনকারীদের 3 মাসের বেশি সময়ের কোনো course-এর জন্য একটি long-stay "D" study visa লাগে, AVATS-এর মাধ্যমে আবেদন করতে হয় (fee single EUR 60 / multi EUR 100; New Delhi দিয়ে INR 5,300/9,000)। Ireland-এর Bangladesh-এ Embassy নেই ও Ireland-এর জন্য Dhaka VFS নেই: Bangladesh-এ থাকলে document/passport New Delhi-র Embassy-তে পোস্ট করুন অথবা Kolkata agent দিয়ে VFS Kolkata-তে পাঠান, biometrics নেই, আর passport VFS Delhi/Kolkata থেকে সংগ্রহ করুন। 1 July 2023-এর পরে course শুরু করা একজন visa-required আবেদনকারীকে অন্তত EUR 10,000 তাৎক্ষণিক পাওয়ার প্রমাণ দিতে হয় (এক বছরের থাকার official আনুমানিক খরচ), সঙ্গে course fee-র উপর প্রতি পরের বছরের জন্য EUR 10,000। Private medical insurance বাধ্যতামূলক। পৌঁছানোর পর, 90 দিনের বেশি থাকা সব non-EEA student-কে Immigration Service Delivery-এ register করতে হয় (EUR 300 fee) একটি Irish Residence Permit (IRP) card পাওয়ার জন্য। পড়ার সময় term time-এ সপ্তাহে 20 ঘণ্টা আর June–September আর 15 December–15 January-তে সপ্তাহে 40 ঘণ্টা পর্যন্ত কাজ করা যায়। একক কোনো জাতীয় non-EU tuition fee নেই: প্রতিটি university আর programme নিজস্ব fee ঠিক করে (এই guide-এর জন্য পড়া উদাহরণ institution আর programme অনুযায়ী বছরে প্রায় EUR 16,300 থেকে EUR 50,000-এর বেশি পর্যন্ত)। গ্র্যাজুয়েশনের পর, Third Level Graduate Programme (Stamp 1G) একটি স্বীকৃত Irish awarding body-র graduate-দের চাকরি খোঁজার জন্য থাকার অনুমতি দেয়: NFQ Level 8 honours bachelor\'s award-এর জন্য 12 মাস, আর Level 9-বা-তার-বেশি (master\'s/PhD) award-এর জন্য 24 মাস পর্যন্ত (শুরুতে 12 মাস, একবার renewable)। Higher Education Authority-র চালানো Government of Ireland International Education Scholarship (GOI-IES) master\'s/PhD পড়ার জন্য Bangladeshi আবেদনকারীদের জন্য আসলেই খোলা (EUR 10,000 stipend + fee waiver, সরাসরি অনলাইনে আবেদন করা যায়) — অন্য কিছু দেশের জাতীয় scholarship-এর মতো না, এটা institution-nomination-only না, যদিও এর 2026 call 12 March 2026-এ বন্ধ হয়েছে ও 14 December 2026-এ পড়া অনুযায়ী 2027 call-এর তারিখ এখনো প্রকাশ হয়নি। Stamp 2-তে student-রা সাধারণত spouse/সন্তান আনতে পারেন না। এই guide Immigration Service Delivery (irishimmigration.ie), Department of Foreign Affairs (ireland.ie), Higher Education Authority (hea.ie), আর university page থেকে তৈরি।',
  ),
  overview: [
    qa(
      'mistakes',
      b('Which mistakes should you avoid?', 'কোন ভুলগুলো এড়াবেন?'),
      [b('Points from the official sources:', 'Official source থেকে:')],
      [IE_ISD_VISA_LIST, IE_ISD_FINANCE, IE_ISD_GRAD],
      {
        kind: 'guidance',
        list: [
          b('Assuming a Schengen visa or an EU-citizen route applies — Ireland is not in the Schengen area and runs its own separate visa system, and Bangladesh is a visa-required nationality for Ireland.', 'ধরে নেওয়া যে একটি Schengen visa বা EU-citizen route প্রযোজ্য — Ireland Schengen area-র অংশ না আর এর নিজের আলাদা visa system চালায়, আর Ireland-এর জন্য Bangladesh একটি visa-required জাতীয়তা।'),
          b('Assuming the Third Level Graduate Programme (Stamp 1G) gives the same 24 months to everyone — it gives 12 months for a Level 8 honours bachelor’s award and up to 24 months (renewable) only for a Level 9-or-above award.', 'ধরে নেওয়া যে Third Level Graduate Programme (Stamp 1G) সবাইকে একই 24 মাস দেয় — এটা Level 8 honours bachelor\'s award-এর জন্য 12 মাস দেয় আর শুধু Level 9-বা-তার-বেশি award-এর জন্য 24 মাস (renewable) পর্যন্ত দেয়।'),
          b('Underestimating the proof-of-funds requirement — it is EUR 10,000 for the first year AND EUR 10,000 for each later year, in addition to course fees, not a one-time figure.', 'টাকার প্রমাণের শর্ত কম ধরা — এটা প্রথম বছরের জন্য EUR 10,000 আর প্রতি পরের বছরের জন্য EUR 10,000, course fee-র উপর, একবারের সংখ্যা না।'),
          b('Assuming a single national non-EU tuition figure exists — each university and programme sets its own, and figures vary widely.', 'ধরে নেওয়া যে একটি একক জাতীয় non-EU tuition সংখ্যা আছে — প্রতিটি university আর programme নিজস্ব fee ঠিক করে, আর সংখ্যা অনেক আলাদা।'),
          b('Forgetting the separate IRP registration step and its EUR 300 fee after arriving — the visa only gets you into Ireland; registration (within 90 days) is a further, compulsory step.', 'পৌঁছানোর পর আলাদা IRP registration পদক্ষেপ আর এর EUR 300 fee ভুলে যাওয়া — visa শুধু Ireland-এ ঢুকতে দেয়; registration (90 দিনের মধ্যে) একটি আলাদা, বাধ্যতামূলক পদক্ষেপ।'),
        ],
      },
    ),
  ],
  faqs: [
    qa('requirements', b("What do you need to study a Bachelor's in Ireland from Bangladesh?", "Bangladesh থেকে Ireland-এ Bachelor's পড়তে কী কী লাগে?"), [b('A secondary-school certificate the institution accepts, the institution’s own English-proficiency score, a place on an ILEP-listed course, proof of at least EUR 10,000 for the first year, and a D study visa.', 'Institution-এর স্বীকৃত একটি secondary-school সনদ, institution-এর নিজের English-দক্ষতার score, ILEP-তালিকাভুক্ত একটি course-এ জায়গা, প্রথম বছরের জন্য অন্তত EUR 10,000-এর প্রমাণ, আর একটি D study visa।')], [IE_TCD_ENTRY, IE_ISD_FINANCE], { status: 'partly-verified' }),
    qa('hsc', b('Can you go straight into a Bachelor’s after HSC?', 'HSC শেষ করে কি সরাসরি Bachelor\'s-এ যাওয়া যায়?'), [b('Not at Trinity or UCD on HSC alone (official Bangladesh pages, read 14 December 2026): Trinity takes HSC 70%+ (50%+ in relevant Maths/Sciences) into its one-year International Foundation Programme, with direct entry only via A Levels/IB/US High School Diploma with SAT/ACT; UCD asks HSC/Intermediate/Alim plus 2 years of a recognised bachelor’s, or its International Foundation Year. Plan foundation year + degree, and ask any other institution in writing whether HSC alone gives direct Year 1 entry before paying fees.', 'Trinity বা UCD-তে HSC একা নয় (অফিসিয়াল Bangladesh পেজ, পড়া 14 December 2026): Trinity HSC 70%+ (প্রাসঙ্গিক Maths/Sciences-এ 50%+) নেয় এক বছরের International Foundation Programme-এ, direct entry শুধু A Levels/IB/SAT/ACT-সহ US High School Diploma দিয়ে; UCD চায় HSC/Intermediate/Alim-এর সঙ্গে স্বীকৃত bachelor’s-এর 2 বছর, অথবা তার International Foundation Year। Foundation year + degree ধরে পরিকল্পনা করুন, আর fee দেওয়ার আগে অন্য যেকোনো institution-কে লিখিতভাবে জিজ্ঞেস করুন HSC একা সরাসরি Year 1 entry দেয় কিনা।')], [IE_TCD_BANGLADESH, IE_UCD_BANGLADESH], { status: 'partly-verified' }),
    qa('cost', b('How much does it cost to study in Ireland?', 'Ireland-এ পড়াশোনার খরচ কত?'), [b('There is no single national non-EU fee; examples read for this guide range from about EUR 16,300 (UCC, Business and Financial Economics) to EUR 27,000 (UCC, most Science/Engineering programmes) and over EUR 50,000 for Medicine/Dentistry, plus EUR 10,000/year funds, EUR 60 visa fee and EUR 300 IRP fee. Example first-year estimate: EUR 16,300 tuition + EUR 210 capitation + EUR 10,000 + EUR 60 + EUR 300 = about EUR 26,870 before insurance/flights/extra rent (estimate, not a bill).', 'একক জাতীয় non-EU fee নেই; এই guide-এর জন্য পড়া উদাহরণ প্রায় EUR 16,300 (UCC, Business and Financial Economics) থেকে EUR 27,000 (UCC, অধিকাংশ Science/Engineering programme) আর Medicine/Dentistry-এ EUR 50,000-এর বেশি পর্যন্ত, সঙ্গে বছরে EUR 10,000 টাকা, EUR 60 visa fee ও EUR 300 IRP fee। প্রথম বছরের উদাহরণ হিসাব: tuition EUR 16,300 + capitation EUR 210 + EUR 10,000 + EUR 60 + EUR 300 = প্রায় EUR 26,870, insurance/বিমানভাড়া/বাড়তি ভাড়া বাদে (আনুমানিক হিসাব, bill নয়)।')], [IE_UCC_UG_FEES, IE_ISD_FINANCE], { status: 'partly-verified' }),
    qa('ielts', b('How much IELTS do you need for Ireland?', 'Ireland-এ IELTS কত লাগে?'), [b('Visa minimum for degree courses is IELTS 5.0 in ISD’s table (partly-verified: table image not text-extractable 14 Dec 2026 — check before booking), but universities ask more. Not a single national university minimum; Irish universities generally ask around IELTS 6.5 overall with 6.0 in each band for standard undergraduate/postgraduate entry (TCD’s "Band B"), but set per institution and programme. Decision: prepare for 6.5/6.0 (or your programme’s higher figure), never for the 5.0 visa floor — ISD confirms its standards are for visa purposes only and the college standard may differ; a visa-floor score alone gets no offer.', 'Degree course-এ visa ন্যূনতম ISD table-এ IELTS 5.0 (partly-verified: 14 Dec 2026-এ table-এর ছবি text হিসাবে তোলা যায়নি — বুকের আগে দেখুন), কিন্তু university বেশি চায়। University-র একক জাতীয় ন্যূনতম নেই; Irish university-গুলো সাধারণত standard undergraduate/postgraduate ভর্তির জন্য IELTS 6.5 overall, প্রতি band-এ 6.0 চায় (TCD-র "Band B"), কিন্তু institution আর programme অনুযায়ী ঠিক হয়। সিদ্ধান্ত: 6.5/6.0 (বা programme-এর বেশি সংখ্যা) ধরে প্রস্তুতি নিন, 5.0 visa floor ধরে কখনো নয় — ISD নিশ্চিত করে তাদের standard শুধু visa-র জন্য ও college-এর standard আলাদা হতে পারে; শুধু visa-floor score-এ offer মিলবে না।')], [IE_ISD_ENGLISH_VISA, IE_TCD_ENGLISH], { status: 'partly-verified' }),
    qa('visa', b('What do you need for the D study visa?', 'D study visa-র জন্য কী কী লাগে?'), [b('A place on an ILEP-listed course, your letter of acceptance, private medical insurance, proof of English ability, proof of at least EUR 10,000 for the first year, and the completed AVATS application. Timing/payment discrepancies: ISD says apply up to 3 months before travel, the New Delhi checklist says study applications up to 4 months, and official pages differ on AVATS-online vs INR demand-draft fee payment — safe path: documents ready by 4 months, submit at 3 months unless the Visa Office confirms 4 months in writing, and pay neither way until it confirms the method in writing (exact questions in the visa section on each degree page).', 'ILEP-তালিকাভুক্ত একটি course-এ জায়গা, letter of acceptance, private medical insurance, English দক্ষতার প্রমাণ, প্রথম বছরের জন্য অন্তত EUR 10,000-এর প্রমাণ, আর সম্পূর্ণ করা AVATS application। সময়/payment দ্বিমত: ISD বলে যাত্রার 3 মাস আগে পর্যন্ত আবেদন, New Delhi checklist বলে study application 4 মাস আগে পর্যন্ত, আর fee AVATS-online নাকি INR demand draft তাতেও অফিসিয়াল পেজে দ্বিমত — নিরাপদ পথ: 4 মাস আগেই document তৈরি, Visa Office লিখিতভাবে 4 মাস নিশ্চিত না করলে 3 মাসের মাথায় জমা, আর পদ্ধতি লিখিতভাবে নিশ্চিত না করা পর্যন্ত কোনোটিতেই টাকা নয় (সঠিক প্রশ্নগুলো প্রতিটি degree পেজের visa section-এ)।')], [IE_ISD_VISA_HOWTO, IE_ISD_FINANCE, IE_DFA_NEWDELHI_VISAS, IE_DFA_PROCESSING], { status: 'partly-verified' }),
    qa('work', b('Can you work while studying in Ireland?', 'Ireland-এ পড়ার পাশাপাশি কাজ করা যায়?'), [b('Yes: up to 20 hours a week in term time, and up to 40 hours a week in June–September and 15 December–15 January.', 'হ্যাঁ: term time-এ সপ্তাহে 20 ঘণ্টা পর্যন্ত, আর June–September আর 15 December–15 January-তে সপ্তাহে 40 ঘণ্টা পর্যন্ত।')], [IE_ISD_FAQ]),
    qa('scholarships', b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'), [b('The Government of Ireland International Education Scholarship (GOI-IES, master’s/PhD, EUR 10,000 + fee waiver) is genuinely open to Bangladeshi applicants by nationality, applied for directly online, though its 2026 call closed 12 March 2026 and 2027 dates were unpublished as read 14 December 2026.', 'Government of Ireland International Education Scholarship (GOI-IES, master\'s/PhD, EUR 10,000 + fee waiver) জাতীয়তার দিক থেকে Bangladeshi আবেদনকারীদের জন্য আসলেই খোলা, সরাসরি অনলাইনে আবেদন করা যায়, যদিও এর 2026 call 12 March 2026-এ বন্ধ হয়েছে ও 14 December 2026-এ পড়া অনুযায়ী 2027-এর তারিখ প্রকাশ হয়নি।')], [IE_HEA_GOIIES], { status: 'partly-verified' }),
    qa('after', b('Can you stay in Ireland after graduating?', 'পড়া শেষে Ireland-এ থাকা যায়?'), [b('Yes, via the Third Level Graduate Programme (Stamp 1G): 12 months for a Level 8 honours bachelor’s award, up to 24 months for a Level 9-or-above (master’s/PhD) award, provided you apply within 6 months of your award notification.', 'হ্যাঁ, Third Level Graduate Programme-এর (Stamp 1G) মাধ্যমে: Level 8 honours bachelor\'s award-এর জন্য 12 মাস, Level 9-বা-তার-বেশি (master\'s/PhD) award-এর জন্য 24 মাস পর্যন্ত, যদি award notification-এর 6 মাসের মধ্যে আবেদন করেন।')], [IE_ISD_GRAD]),
    qa('funds', b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'), [b('At least EUR 10,000 immediately accessible for the first year, plus EUR 10,000 for each further year, in addition to course fees, shown through a 6-month bank statement (yours and/or a sponsor’s). Sponsor: list each sponsor (for example a parent), prove the relationship (birth/marriage certificates), show the sponsor’s own 6-month statement and that they can support you and still maintain themselves and other family (employer letter plus 3 recent payslips are accepted evidence). Tuition in advance: fees over EUR 6,000 — at least EUR 6,000 paid before the visa application; fees under EUR 6,000 — paid in full. See the "Money, sponsor and paying fees in advance" section on each degree page.', 'প্রথম বছরের জন্য অন্তত EUR 10,000 তাৎক্ষণিক পাওয়ার মতো, সঙ্গে প্রতি পরের বছরের জন্য EUR 10,000, course fee-র উপর, একটি 6-মাসের bank statement (আপনার আর/বা sponsor-এর) দিয়ে দেখাতে হয়। Sponsor: প্রতিটি sponsor-এর নাম দিন (যেমন বাবা-মা), সম্পর্কের প্রমাণ দিন (জন্ম/বিবাহ সনদ), sponsor-এর নিজের 6 মাসের statement দেখান এবং দেখান তিনি আপনাকে সাহায্য করেও নিজে ও পরিবারের অন্যরা চালাতে পারবেন (employer letter ও সাম্প্রতিক 3টি payslip গ্রহণযোগ্য প্রমাণ)। Tuition অগ্রিম: fee EUR 6,000-এর বেশি হলে visa আবেদনের আগে অন্তত EUR 6,000; fee EUR 6,000-এর কম হলে পুরোটা। প্রতিটি degree পেজে "টাকা, sponsor ও fee অগ্রিম পরিশোধ" section দেখুন।')], [IE_ISD_FINANCE]),
    qa('documents', b('Which documents are needed?', 'কী কী documents লাগে?'), [b('Before admission: secondary-school/prior-degree certificates and English proof. At the visa stage: letter of acceptance, proof of finances, private medical insurance. After arrival: IRP registration (EUR 300) within 90 days.', 'ভর্তির আগে: secondary-school/আগের degree-র সনদ আর English প্রমাণ। Visa পর্যায়ে: letter of acceptance, টাকার প্রমাণ, private medical insurance। পৌঁছানোর পরে: 90 দিনের মধ্যে IRP registration (EUR 300)।')], [IE_ISD_VISA_HOWTO, IE_ISD_FAQ]),
    qa('masters', b("What do you need for a Master's?", "Master's-এ কী লাগে?"), [b('A recognised bachelor’s degree (Trinity College Dublin asks for at least a 2.1 honours equivalent) plus the institution’s own English-proficiency score and references; apply directly to the university.', 'একটি স্বীকৃত bachelor\'s degree (Trinity College Dublin অন্তত একটি 2.1 honours সমতুল্য চায়) সঙ্গে institution-এর নিজের English-দক্ষতার score আর referee; সরাসরি university-তে আবেদন করুন।')], [IE_TCD_ENTRY]),
    qa('phd', b('What do you need for a PhD?', 'PhD-তে কী লাগে?'), [b('Usually a recognised master’s degree and a supervisor or structured-PhD place arranged with an institution’s own doctoral programme; entry rules beyond this are set per institution (not verified here as general national rules).', 'সাধারণত একটি স্বীকৃত master\'s degree আর একটি institution-এর নিজের doctoral programme-এর সাথে ঠিক করা একজন supervisor বা structured-PhD জায়গা; এর বাইরে ভর্তির নিয়ম প্রতিটি institution ঠিক করে (সাধারণ জাতীয় নিয়ম হিসেবে এখানে যাচাই হয়নি)।')], [IE_GALWAY_PG_FEES], { status: 'partly-verified' }),
    qa('universities', b('Which universities are there?', 'কোন কোন university আছে?'), [b('Examples on each degree page — Trinity College Dublin, University College Cork, University College Dublin and University of Galway — are listed alphabetically, not ordered by quality.', 'প্রতিটি degree page-এ উদাহরণ — Trinity College Dublin, University College Cork, University College Dublin, আর University of Galway — বর্ণানুক্রমে, মান অনুযায়ী সাজানো নয়।')], [IE_TCD_UG_FEES]),
    qa('family', b('Can you bring your spouse or children?', 'Spouse বা সন্তান আনা যায় কি?'), [b('Typically no on Stamp 2: family members generally cannot join a student on Stamp 2/2A/1A/1G, must apply in their own right, and a Stamp 2 holder cannot sponsor others. Very exceptional circumstances / limited Stamp 2A for spouses of certain financially independent students exist — get written ISD confirmation before planning.', 'Stamp 2-তে সাধারণত না: পরিবারের সদস্যরা সাধারণত Stamp 2/2A/1A/1G student-এর সঙ্গে যোগ দিতে পারেন না, নিজের অধিকারে আবেদন করতে হয়, আর Stamp 2 ধারী অন্যকে sponsor করতে পারেন না। খুব ব্যতিক্রমী ক্ষেত্র / নির্দিষ্ট আর্থিকভাবে স্বাধীন student-এর spouse-এর জন্য সীমিত Stamp 2A আছে — পরিকল্পনার আগে ISD-র লিখিত নিশ্চিতকরণ নিন।')], [IE_ISD_FAQ, IE_ISD_STUDENT_PERMISSION]),
    qa('bangladesh', b('What should a Bangladeshi student know?', 'Bangladesh-এর student-দের কী জানা দরকার?'), [
      b('Verified for Bangladesh: Immigration Service Delivery’s own visa/non-visa-required nationalities list confirms Bangladesh is visa-required for Ireland, and the Department of Foreign Affairs’ embassy list confirms Ireland has no Embassy in Bangladesh — there is no Dhaka VFS for Ireland — post to the Embassy in New Delhi or via a Kolkata agent to VFS Kolkata, no biometrics, collect passport from VFS Delhi/Kolkata, fee INR 5,300 single / INR 9,000 multiple (confirm AVATS-online vs demand draft in writing). The Government of Ireland International Education Scholarship does not name or exclude Bangladesh, so Bangladeshi master’s/PhD applicants are genuinely eligible by nationality. No official page read gives a Bangladesh-specific visa-document checklist (beyond the general one), a Bangladesh-specific HSC-equivalence rule, or a Bangladesh-specific visa approval-rate figure — these were not verified here.', 'Bangladesh-এর জন্য যাচাই করা: Immigration Service Delivery-র নিজের visa/non-visa-required জাতীয়তার তালিকা নিশ্চিত করে Bangladesh Ireland-এর জন্য visa-required, আর Department of Foreign Affairs-এর embassy তালিকা নিশ্চিত করে Ireland-এর Bangladesh-এ কোনো Embassy নেই — Ireland-এর জন্য Dhaka VFS নেই — New Delhi-র Embassy-তে পোস্ট করুন অথবা Kolkata agent দিয়ে VFS Kolkata-তে পাঠান, biometrics নেই, passport VFS Delhi/Kolkata থেকে সংগ্রহ করুন, fee single INR 5,300 / multiple INR 9,000 (AVATS-online নাকি demand draft লিখিতভাবে নিশ্চিত করুন)। Government of Ireland International Education Scholarship Bangladesh-কে নাম বা বাদ দেয় না, তাই Bangladeshi master\'s/PhD আবেদনকারীরা জাতীয়তার দিক থেকে আসলেই যোগ্য। পড়া কোনো official page একটি Bangladesh-specific visa-document checklist (সাধারণের বাইরে), একটি Bangladesh-specific HSC-সমতুল্যতার নিয়ম, বা একটি Bangladesh-specific visa approval-rate সংখ্যা দেয় না — এগুলো এখানে যাচাই হয়নি।'),
    ], [IE_ISD_VISA_LIST, IE_DFA_EMBASSIES, IE_HEA_GOIIES], { status: 'partly-verified' }),
  ],
  life: [
    qa('registration', b('What happens when you arrive?', 'পৌঁছানোর পর কী হয়?'), [b('Within 90 days you must register with Immigration Service Delivery (an appointment booked via the Customer Portal, mostly at the Burgh Quay office in Dublin) and pay a EUR 300 fee to get your Irish Residence Permit (IRP) card, which shows your Stamp 2 student permission. Keep it, and your private medical insurance, up to date for the whole time you study.', '90 দিনের মধ্যে Immigration Service Delivery-এ register করতে হয় (Customer Portal-এর মাধ্যমে বুক করা appointment, অধিকাংশ সময় Dublin-এর Burgh Quay office-এ) আর EUR 300 fee দিয়ে আপনার Irish Residence Permit (IRP) card পেতে হয়, যা আপনার Stamp 2 student permission দেখায়। পড়ার পুরো সময় এটা, আর আপনার private medical insurance, আপ-টু-ডেট রাখুন।')], [IE_ISD_FAQ, IE_ISD_REGISTER]),
  ],
  documents: IE_DOCUMENTS,
  degrees: { bachelors: BACHELORS, masters: MASTERS, phd: PHD },
  factors: [
    { id: 'public-tuition', kind: 'estimate', status: 'partly-verified', value: { min: 16300, max: 52100, unit: 'EUR/year', text: b('No single national non-EU fee; university/programme examples read range from about EUR 16,300 to over EUR 50,000 a year.', 'একক জাতীয় non-EU fee নেই; পড়া university/programme উদাহরণ বছরে প্রায় EUR 16,300 থেকে EUR 50,000-এর বেশি পর্যন্ত।') }, source: IE_UCC_UG_FEES },
    { id: 'funds-to-show', kind: 'fact', status: 'verified', value: { min: 10000, unit: 'EUR/year', text: b('At least EUR 10,000 immediately accessible for the first year, plus EUR 10,000 for each further year, per the official figure on irishimmigration.ie.', 'irishimmigration.ie-র official figure অনুযায়ী প্রথম বছরের জন্য অন্তত EUR 10,000 তাৎক্ষণিক পাওয়ার মতো, সঙ্গে প্রতি পরের বছরের জন্য EUR 10,000।') }, source: IE_ISD_FINANCE },
    { id: 'work-during-study', kind: 'fact', status: 'verified', value: { min: 20, max: 40, unit: 'hours/week', text: b('Up to 20 hours a week in term time, up to 40 hours a week in June–September and 15 December–15 January.', 'Term time-এ সপ্তাহে 20 ঘণ্টা পর্যন্ত, June–September আর 15 December–15 January-তে সপ্তাহে 40 ঘণ্টা পর্যন্ত।') }, source: IE_ISD_FAQ },
    { id: 'post-study-stay', kind: 'fact', status: 'verified', value: { min: 12, max: 24, unit: 'months', text: b('12 months for a Level 8 honours bachelor’s award; up to 24 months (12 initial + a 12-month renewal) for a Level 9-or-above (master’s/PhD) award, under the Third Level Graduate Programme (Stamp 1G).', 'Level 8 honours bachelor\'s award-এর জন্য 12 মাস; Level 9-বা-তার-বেশি (master\'s/PhD) award-এর জন্য 24 মাস পর্যন্ত (শুরুতে 12 + একটি 12-মাসের renewal), Third Level Graduate Programme (Stamp 1G)-এর অধীনে।') }, source: IE_ISD_GRAD },
    { id: 'visa-fee', kind: 'fact', status: 'verified', value: { min: 60, max: 300, unit: 'EUR', text: b('D study visa EUR 60 single / EUR 100 multi (INR 5,300/9,000 via New Delhi); EUR 300 first IRP registration and EUR 300 renewal/Stamp 1G registration.', 'D study visa single EUR 60 / multi EUR 100 (New Delhi দিয়ে INR 5,300/9,000); প্রথম IRP registration EUR 300 ও renewal/Stamp 1G registration EUR 300।') }, source: IE_ISD_VISA_FEES },
  ],
};
