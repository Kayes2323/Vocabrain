import type { Bilingual, SourceRef } from '@/lib/models';
import type { CountryGuide, DegreeGuide, GuideAnswer, GuideCost, GuideDocument, GuideKind, GuideStatus } from '@/lib/abroad/guides';
import {
  FR_APS_BILATERAL,
  FR_CF_BD_PROCEDURE,
  FR_CF_BD_VISA_DOCS,
  FR_CF_COST,
  FR_CF_EEF_COUNTRIES,
  FR_CF_VLSTS,
  FR_IPPARIS_QS,
  FR_POLYTECHNIQUE_BSC,
  FR_READ,
  FR_RECE_GENERAL,
  FR_SACLAY_FEES,
  FR_SACLAY_MASTERS,
  FR_SCIENCESPO_FEES,
  FR_SCIENCESPO_GRAD,
  FR_SCIENCESPO_UG,
  FR_SORBONNE_EXEMPTION,
  FR_SORBONNE_FEES,
  FR_SP_VISA,
  FR_SP_WORK,
  FR_VALIDATE_VLS,
  FR_VISAS_PORTAL,
  FR_CF_EEF_PROCEDURE,
  FR_CF_BD_OFFICE,
  FR_VISAS_STUDENT,
  FR_VISAS_BD,
  FR_MESR_DIFFERENTIATED,
  FR_CVEC,
  FR_EIFFEL,
  FR_EIFFEL_RULES,
  FR_SP_RECE,
  FR_SP_FAMILY,
  FR_AMELI,
  FR_CF_VISALE,
  FR_CF_LANGUAGE,
  FR_CF_EQUIVALENCE,
  FR_CF_LIVING,
  FR_SORBONNE_INTL,
  FR_AMU_EEF,
} from './fr-sources';

/**
 * France reading guide, researched on its own from French official sources
 * (service-public.fr / the Ministry of the Interior for residence permits and
 * work rights, France's online immigration-procedure portals, France-Visas,
 * Campus France — the national agency for studying in France under the
 * Ministries for Europe and Foreign Affairs and for Higher Education — and
 * university pages). Nothing is taken from another country's guide. Amounts
 * stay in euros exactly as each source states them and are never converted.
 * It covers English-taught programmes for non-EU/EEA (Bangladeshi) students;
 * France is an EU/Schengen member, so EU/EEA/Switzerland citizens follow a
 * separate, much lighter route noted where relevant.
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
  "French universities, grandes écoles and Sciences Po are not identical: each one sets its own English-taught programmes, tuition fee, deadline, entrance requirements and — since 2026 — its own exemption policy for the non-EU \"droits différenciés\" tuition. Always check the exact programme on the institution's own admissions page.",
  'ফরাসি university, grande école আর Sciences Po একরকম না: প্রতিটি নিজের ইংরেজি-মাধ্যম programme, tuition fee, deadline, ভর্তির শর্ত, আর — 2026 থেকে — non-EU "droits différenciés" tuition-এর জন্য নিজের exemption policy ঠিক করে। প্রতিটি programme-এর জন্য প্রতিষ্ঠানের নিজের admissions page অবশ্যই দেখে নিন।',
);

// ------------------------------------------------------------------ shared answers

const eef = (id: string) =>
  qa(
    id,
    b('Do you need the "Études en France" procedure before applying for a visa?', '"Études en France" procedure visa-র আগে লাগে কি?'),
    [
      b(
        'Yes. Bangladesh is on both official lists: Campus France names Bangladesh among 75 countries/territories in the "Études en France" procedure, and France-Visas lists Bangladesh in Asia among EEF countries. You create one online file on the Études en France platform, apply to institutions through it (first-year licence uses the DAP form inside it), talk to the Campus France office and the institution there, and the file continues to the visa request. A fee is charged for this assistance, but the official Bangladesh pages read on 14 December 2026 do not publish the amount — do not pay any agent-quoted figure; ask Campus France Bangladesh in writing first (bangladesh@campusfrance.org). Doctoral applicants are the exception: Campus France says doctorate enrolment is not under Études en France; you contact doctoral schools directly.',
        'হ্যাঁ। Bangladesh দুটি অফিসিয়াল তালিকাতেই আছে: Campus France 75টি দেশ/অঞ্চলের মধ্যে Bangladesh-এর নাম দেয়, আর France-Visas-ও Asia-র EEF দেশের মধ্যে Bangladesh রাখে। আপনি Études en France platform-এ একটি অনলাইন file খুলবেন, সেখান দিয়েই institution-এ আবেদন করবেন (প্রথম বর্ষের licence-এ এর ভেতরেই DAP form), Campus France অফিস ও institution-এর সঙ্গে সেখানেই যোগাযোগ হবে, আর file-টি visa আবেদন পর্যন্ত যাবে। এই সেবার জন্য fee নেওয়া হয়, কিন্তু 14 December 2026-এ পড়া অফিসিয়াল Bangladesh page-গুলোতে অঙ্কটা প্রকাশিত নেই — agent-এর বলা অঙ্ক দেবেন না; আগে Campus France Bangladesh-কে লিখে জিজ্ঞাসা করুন (bangladesh@campusfrance.org)। Doctoral আবেদনকারী ব্যতিক্রম: Campus France বলে doctorate ভর্তি Études en France-এর আওতায় নয়; সরাসরি doctoral school-এ যোগাযোগ করতে হয়।',
      ),
      b(
        'In Dhaka, Campus France Bangladesh sits inside Alliance Française de Dhaka, 26 Mirpur Road, Corner of Road 3, Dhanmondi, Dhaka 1205; appointments are arranged by email. For 2027/28 entry, DAP registration opened 1 October 2026 and closes 15 December 2026 — that is tomorrow from this guide\'s check date, so a first-year licence applicant must act today. Universities reply before 30 April 2027 and you answer before 31 May 2027. No official master\'s EEF deadline for Bangladesh was found on the pages read, so ask Campus France Bangladesh in writing for your level\'s last date before paying anything. You now: (1) email Campus France Bangladesh for the fee and your deadline in writing, (2) open the Études en France file today if you want licence year 1, (3) keep every payment receipt.',
        'ঢাকায় Campus France Bangladesh আছে Alliance Française de Dhaka-র ভেতরে, 26 Mirpur Road, Corner of Road 3, Dhanmondi, Dhaka 1205; email-এ appointment নিতে হয়। 2027/28 ভর্তির জন্য DAP registration খুলেছে 1 October 2026-এ, বন্ধ হবে 15 December 2026-এ — এই guide যাচাইয়ের দিন থেকে সেটা আগামীকাল, তাই প্রথম বর্ষের licence আবেদনকারীকে আজই কাজ করতে হবে। University উত্তর দেবে 30 April 2027-এর আগে, আপনি উত্তর দেবেন 31 May 2027-এর আগে। Bangladesh-এর জন্য master\'s-এর অফিসিয়াল EEF শেষ তারিখ পড়া page-গুলোতে পাওয়া যায়নি, তাই কিছু দেওয়ার আগে আপনার level-এর শেষ তারিখ Campus France Bangladesh-কে লিখে জিজ্ঞাসা করুন। আপনি এখন কী করবেন: (১) fee আর আপনার শেষ তারিখ লিখিতভাবে চেয়ে Campus France Bangladesh-কে email করুন, (২) licence প্রথম বর্ষ চাইলে আজই Études en France file খুলুন, (৩) প্রতিটি payment-এর receipt রাখুন।',
      ),
      b(
        'Unpublished fee and master deadline — exact decision path (rechecked 14 December 2026): the Campus France Bangladesh procedure and documents pages, France-Visas Bangladesh, and the French Embassy Dhaka student-visa link (which opened the embassy home page, not a fee table) still publish no Études en France amount, no VFS service charge and no Bangladesh master (hors-DAP) last date; Aix-Marseille Université states that for non-DAP programmes the deadline is determined by the embassy, so only Dhaka can fix it. Email bangladesh@campusfrance.org today asking in one message: (1) the exact EEF fee, currency, payee, payment method, payment deadline and whether it is refundable; (2) the 2027/28 hors-DAP/master submission deadline and interview deadline; (3) whether HSC alone is accepted for licence year 1. Ask the consular section (visas.dacca-amba@diplomatie.gouv.fr) and VFS, in the booking email, for the exact VFS service charge, its currency, when and how it is paid, and whether optional services are separate. Safe planning assumption (not an official deadline): a master applicant should complete the EEF file and documents during December 2026 and submit as soon as Campus France confirms the date — do not plan around an agent-quoted January date; if you want Eiffel, your institution internal deadline is before 6 January 2027.',
        'অপ্রকাশিত fee ও master শেষ তারিখ — নির্দিষ্ট সিদ্ধান্ত-পথ (14 December 2026-এ আবার যাচাই): Campus France Bangladesh-এর procedure ও documents page, France-Visas Bangladesh, আর French Embassy Dhaka-র student-visa link (যা fee table নয়, দূতাবাসের home page খুলেছে) — কোথাও এখনো Études en France-এর অঙ্ক, VFS service charge বা Bangladesh master (hors-DAP) শেষ তারিখ প্রকাশিত নেই; Aix-Marseille Université বলে DAP-বহির্ভূত programme-এর শেষ তারিখ দূতাবাস ঠিক করে, তাই শুধু ঢাকাই তা ঠিক করতে পারে। আজই bangladesh@campusfrance.org-এ এক email-এ জিজ্ঞাসা করুন: (১) EEF fee-র সঠিক অঙ্ক, মুদ্রা, কাকে দিতে হবে, payment পদ্ধতি, payment-এর শেষ তারিখ ও refundable কি না; (২) 2027/28 hors-DAP/master জমার শেষ তারিখ ও interview-এর শেষ তারিখ; (৩) শুধু HSC দিয়ে licence প্রথম বর্ষে ঢোকা যায় কি না। Consular section (visas.dacca-amba@diplomatie.gouv.fr) ও booking email-এ VFS-কে জিজ্ঞাসা করুন VFS service charge-এর সঠিক অঙ্ক, মুদ্রা, কখন ও কীভাবে দিতে হয়, আর optional service আলাদা কি না। নিরাপদ পরিকল্পনার ধারণা (অফিসিয়াল শেষ তারিখ নয়): master আবেদনকারী December 2026-এর মধ্যেই EEF file ও documents সম্পূর্ণ করে Campus France তারিখ নিশ্চিত করলেই জমা দেবেন — agent-এর বলা January তারিখ ধরে পরিকল্পনা করবেন না; Eiffel চাইলে institution-এর ভেতরের শেষ তারিখ 6 January 2027-এর আগেই।',
      ),
    ],
    [FR_CF_EEF_COUNTRIES, FR_CF_EEF_PROCEDURE, FR_VISAS_STUDENT, FR_CF_BD_OFFICE, FR_AMU_EEF, FR_CF_BD_VISA_DOCS],
    { allDegrees: true },
  );

const visa = (id: string) =>
  qa(
    id,
    b('What is the VLS-TS student visa, and how do you validate it?', 'VLS-TS student visa কী, আর কীভাবে validate করবেন?'),
    [
      b(
        'A non-EU/EEA/Switzerland national coming to France for higher education studies applies for the long-stay visa valid as a residence permit, student type (VLS-TS "étudiant"), issued for 4 months to 1 year. Within 3 months of arriving in France, you must validate it online — entirely digitally, from home — at administration-etrangers-en-france.interieur.gouv.fr, paying a 100-euro tax at that point. Holding a valid VLS-TS lets you work up to 964 hours a year, use VISALE (France’s free student rental-deposit guarantee) and extend your stay beyond the permit’s own validity to continue your studies.',
        'উচ্চশিক্ষার জন্য France-এ আসা একজন non-EU/EEA/Switzerland নাগরিক long-stay visa valid as a residence permit, student type (VLS-TS "étudiant") আবেদন করেন, যা 4 মাস থেকে 1 বছরের জন্য ইস্যু হয়। France-এ পৌঁছানোর 3 মাসের মধ্যে, এটা অনলাইনে validate করতে হয় — সম্পূর্ণ digitally, বাসা থেকে — administration-etrangers-en-france.interieur.gouv.fr-এ, সেই সময় 100 euro tax দিতে হয়। Valid VLS-TS থাকলে বছরে 964 ঘণ্টা পর্যন্ত কাজ করা যায়, VISALE (France-এর free student rental-deposit guarantee) ব্যবহার করা যায়, আর পড়া চালিয়ে যাওয়ার জন্য permit-এর নিজস্ব validity-র বাইরেও থাকার সময় বাড়ানো যায়।',
      ),
      b(
        'To qualify at all, you must be enrolled or pre-enrolled in a public or private higher-education institution (or a higher-level vocational training body), and you must be able to show resources of at least 891.80 euros a month — the figure on service-public.fr verified 1 December 2026: the old EUR 615/month rose to EUR 891.80/month in 2026 (EUR 877.50 applied August–November 2026), and it moves with the SMIC minimum wage, so recheck it on the day you apply; over 12 months that is EUR 10,701.60 to show. Acceptable proof includes a French-government or EU-programme scholarship certificate, a home-country scholarship certificate, your last 3 payslips if you work, a sponsor’s bank statements showing regular transfers (or a sworn statement), or your own bank statement showing a sufficient balance.',
        'ভর্তির শর্ত পূরণ করতে, একটি public বা private higher-education institution-এ (বা উচ্চ-স্তরের vocational training body-তে) ভর্তি বা pre-enrolled থাকতে হয়, আর অন্তত মাসে 891.80 euro টাকা দেখাতে পারতে হয় — service-public.fr-এ 1 December 2026-এ যাচাই করা এই সংখ্যা: পুরনো মাসে EUR 615 2026-এ বেড়ে মাসে EUR 891.80 হয়েছে (August–November 2026-এ ছিল EUR 877.50), আর এটা SMIC ন্যূনতম মজুরির সঙ্গে বদলায়, তাই আবেদনের দিন আবার মিলিয়ে নিন; 12 মাসে দেখাতে হয় EUR 10,701.60। গ্রহণযোগ্য প্রমাণের মধ্যে আছে ফরাসি সরকার বা EU-programme scholarship-এর সনদ, নিজ দেশের scholarship-এর সনদ, কাজ করলে শেষ 3টি payslip, একজন sponsor-এর নিয়মিত transfer দেখানো bank statement (বা একটি sworn statement), বা নিজের পর্যাপ্ত balance দেখানো bank statement।',
      ),
      b(
        'Visa fee: France-Visas prices the long-stay student visa at EUR 50 for EEF-procedure countries like Bangladesh (EUR 99 elsewhere), paid in taka; the VFS Global service charge in Dhaka is not published on the official pages read, so confirm it in writing when you book — appointment requests on the VFS Bangladesh site are confirmed by email with payment instructions. France-Visas Bangladesh also says the long-stay student procedure has two interviews (cultural attaché checking your academic background, then the visa section), starting by contacting the Campus France desk; they email you the appointments. No separate language test for the visa itself was found on the official student pages — language proof belongs to your programme admission (see the language answers).',
        'Visa fee: France-Visas EEF-procedure দেশের (Bangladesh-সহ) জন্য long-stay student visa-র দাম দেয় EUR 50 (অন্য দেশে EUR 99), টাকায় দিতে হয়; ঢাকায় VFS Global-এর service charge পড়া অফিসিয়াল page-গুলোতে প্রকাশিত নেই, তাই booking-এর সময় লিখিতভাবে নিশ্চিত করুন — VFS Bangladesh site-এ appointment চাইলে email-এ payment-এর নির্দেশসহ নিশ্চিত করা হয়। France-Visas Bangladesh আরও বলে long-stay student procedure-এ দুটি interview হয় (প্রথমে cultural attaché আপনার academic background দেখেন, তারপর visa section), শুরু Campus France desk-এ যোগাযোগ করে; appointment email-এ জানানো হয়। Visa-র নিজের জন্য আলাদা কোনো ভাষা পরীক্ষা অফিসিয়াল student page-গুলোতে পাওয়া যায়নি — ভাষার প্রমাণ আপনার programme ভর্তির বিষয় (ভাষার উত্তরগুলো দেখুন)।',
      ),
      b(
        'What you actually hand in at VFS Dhaka (France-Visas Bangladesh): go in person with (1) the printed appointment confirmation letter, with the same passport number; (2) a valid passport with at least two blank pages, expiring at least three months after the requested visa expires; (3) the printed, dated and signed France-Visas application form and two recent ISO/IEC passport photographs; (4) the supporting-documents list (checklist) France-Visas gives you; (5) every document on that personal checklist — prepare your acceptance/EEF completion proof and proof of EUR 891.80/month resources for it — as one set of originals and one set of clear photocopies, in checklist order and ticked off the list; and (6) the visa fee in taka. Your photograph and fingerprints are taken there. If documents are missing, France-Visas says you may leave and rebook without paying processing fees, or sign an acknowledgement that the file is incomplete — do not sign that if you can complete the file instead. Payment wording conflicts on the same official page: the VFS section says that after scheduling you are emailed to pay within a couple of days, and that this is the only way to confirm the appointment, while the embassy section says the visa fee is paid in cash or by bank card at the VFS centre (from 17 September 2025). Follow the written instruction in your own appointment email, get the unpublished VFS service charge stated in writing before paying, and keep every receipt.',
        'VFS Dhaka-তে আসলে যা জমা দিতে হয় (France-Visas Bangladesh): নিজে যান সঙ্গে নিয়ে (১) ছাপানো appointment confirmation letter, একই passport নম্বরসহ; (২) অন্তত দুটি ফাঁকা পৃষ্ঠাসহ valid passport, যার মেয়াদ চাওয়া visa-র মেয়াদ শেষের অন্তত তিন মাস পর পর্যন্ত; (৩) ছাপানো, তারিখ দেওয়া ও স্বাক্ষর করা France-Visas application form আর সাম্প্রতিক দুটি ISO/IEC passport ছবি; (৪) France-Visas-এর দেওয়া supporting-documents list (checklist); (৫) সেই ব্যক্তিগত checklist-এর প্রতিটি document — এর জন্য acceptance/EEF সম্পূর্ণ হওয়ার প্রমাণ ও মাসে EUR 891.80 টাকার প্রমাণ তৈরি রাখুন — মূল কাগজের এক সেট ও স্পষ্ট photocopy-র এক সেট, checklist-এর ক্রমে সাজানো ও তালিকায় tick দেওয়া; আর (৬) টাকায় visa fee। সেখানে আপনার ছবি ও fingerprint নেওয়া হয়। Document বাকি থাকলে France-Visas বলে processing fee না দিয়ে ফিরে গিয়ে আবার appointment নেওয়া যায়, অথবা file অসম্পূর্ণ বলে স্বীকারপত্রে স্বাক্ষর করতে হয় — file সম্পূর্ণ করা গেলে সেই স্বাক্ষর করবেন না। একই অফিসিয়াল page-এ payment-এর ভাষায় দ্বিমত আছে: VFS অংশ বলে scheduling-এর পর email-এ কয়েক দিনের মধ্যে payment করতে বলা হয় এবং এটাই appointment নিশ্চিত করার একমাত্র উপায়, আবার দূতাবাস অংশ বলে visa fee VFS centre-এ cash বা bank card-এ দিতে হয় (17 September 2025 থেকে)। আপনার নিজের appointment email-এর লিখিত নির্দেশ অনুসরণ করুন, দেওয়ার আগে অপ্রকাশিত VFS service charge লিখিতভাবে নিন, আর প্রতিটি receipt রাখুন।',
      ),
    ],
    [FR_CF_VLSTS, FR_SP_VISA, FR_VALIDATE_VLS, FR_VISAS_STUDENT, FR_VISAS_BD, FR_CF_BD_VISA_DOCS],
    { allDegrees: true },
  );

const extension = (id: string) =>
  qa(
    id,
    b('What happens after your first year — the multi-annual residence permit?', 'প্রথম বছরের পরে কী হয় — multi-annual residence permit?'),
    [
      b(
        'After 1 year in France on a VLS-TS or a 1-year temporary student residence card, you can be issued a multi-annual student residence card (carte de séjour pluriannuelle "étudiant"), valid for the number of years remaining in the study programme you are enrolled in. For example, finishing your first licence (bachelor’s) year gets you a 2-year card; at a grande école, the renewed card covers you until your diploma. You must apply online only, 4 months to 2 months before your current document expires, show the same 891.80-euro/month resources, and show that your studies are "real and serious" (attendance, exam results, degrees obtained, and any explanation for a change of programme — repeating one year of a cycle does not, by itself, count against you). The multi-annual card costs EUR 150 (EUR 100 tax + EUR 50 stamp duty); a 1-year temporary student card costs EUR 100 in total. Applying late adds a EUR 180 regularisation visa fee unless force majeure.',
        'VLS-TS বা 1-বছরের temporary student residence card-এ France-এ 1 বছর থাকার পর, আপনি যে study programme-এ ভর্তি আছেন তার বাকি বছরের জন্য একটি multi-annual student residence card (carte de séjour pluriannuelle "étudiant") পাওয়া যায়। যেমন, licence (bachelor\'s)-এর প্রথম বছর শেষ করলে 2-বছরের card পাওয়া যায়; একটি grande école-তে, renewed card diploma পাওয়া পর্যন্ত কভার করে। আবেদন শুধু অনলাইনে করতে হয়, বর্তমান document শেষ হওয়ার 4 মাস থেকে 2 মাস আগে, একই মাসে 891.80-euro টাকা দেখাতে হয়, আর পড়া "real and serious" তা দেখাতে হয় (attendance, পরীক্ষার result, পাওয়া degree, আর programme পরিবর্তনের কোনো ব্যাখ্যা — একটি cycle-এ এক বছর আবার করা একাই এর বিরুদ্ধে যায় না)। Multi-annual card-এর খরচ EUR 150 (EUR 100 tax + EUR 50 stamp duty); 1-বছরের temporary student card-এর মোট খরচ EUR 100। দেরিতে আবেদন করলে force majeure ছাড়া বাড়তি EUR 180 regularisation visa fee লাগে।',
      ),
    ],
    [FR_SP_VISA],
    { allDegrees: true },
  );

const work = (id: string) =>
  qa(
    id,
    b('Can you work while studying in France, and how many hours?', 'France-তে পড়ার পাশাপাশি কাজ করা যায় কি, আর কত ঘণ্টা?'),
    [
      b(
        'Yes: holding a VLS-TS or a student residence card, you may work up to 964 hours a year (60% of the annual legal working time), per service-public.fr. That period is counted from the date your card was issued or your VLS-TS was validated — for example, a permit issued 20 September 2026 lets you work up to 964 hours until 19 September 2027. Within this cap, you need no separate work authorisation and your employer does not have to apply for one, but the employer must register with the prefecture of its registered office at least 2 working days before your hiring takes effect. Going over 964 hours risks the withdrawal or non-renewal of your residence permit, and for hours beyond the cap the employer must obtain a work permit first.',
        'হ্যাঁ: VLS-TS বা student residence card থাকলে, service-public.fr অনুযায়ী বছরে 964 ঘণ্টা (বার্ষিক legal working time-এর 60%) পর্যন্ত কাজ করা যায়। এই সময় আপনার card ইস্যু হওয়ার বা VLS-TS validate হওয়ার তারিখ থেকে গোনা হয় — যেমন, 20 September 2026-এ ইস্যু হওয়া permit-এ 19 September 2027 পর্যন্ত 964 ঘণ্টা কাজ করা যায়। এই সীমার মধ্যে আলাদা কোনো work authorisation লাগে না আর employer-কেও একটা চাইতে হয় না, কিন্তু employer-কে চাকরি শুরুর অন্তত 2 working day আগে তার নিবন্ধিত অফিসের prefecture-এ রেজিস্টার করতে হয়। 964 ঘণ্টার বেশি কাজ করলে residence permit withdraw বা non-renew হওয়ার ঝুঁকি আছে, আর সীমার বাইরের ঘণ্টার জন্য employer-কে আগে একটি work permit পেতে হয়।',
      ),
      b(
        'Internships required by your degree programme do not count toward the 964-hour cap, per Campus France. The student card does not allow self-employment. France-Visas warns part-time work will not cover all your expenses — do not budget it as your main funding. A different regime applies to Algerian nationals (not Bangladesh): up to 50% of the annual working time, always with a work permit the employer must obtain first.',
        'Degree programme-এর প্রয়োজনীয় internship 964-ঘণ্টার সীমার মধ্যে গোনা হয় না, Campus France অনুযায়ী। Student card-এ self-employment করা যায় না। France-Visas সতর্ক করে part-time কাজে সব খরচ উঠবে না — এটাকে মূল funding ধরে বাজেট করবেন না। Algerian নাগরিকদের (Bangladesh না) জন্য আলাদা নিয়ম প্রযোজ্য: বার্ষিক working time-এর 50% পর্যন্ত, সবসময় employer-এর আগে পাওয়া একটি work permit সহ।',
      ),
      b(
        'Weekly figure: the official rule found is annual only — 964 hours in your 12-month permit period. 964 divided by 52 is about 18.5 hours a week, but that is only an arithmetic average for planning (an estimate), not a weekly legal limit and not a weekly entitlement stated on the official pages read. Track your cumulative hours against the 964 cap; if an employer wants much heavier weeks, for example in holidays, get the schedule checked against your permit period before accepting, because exceeding the annual cap is what risks withdrawal or non-renewal of the permit.',
        'সাপ্তাহিক হিসাব: পাওয়া অফিসিয়াল নিয়ম শুধু বার্ষিক — আপনার 12-মাসের permit সময়ে 964 ঘণ্টা। 964-কে 52 দিয়ে ভাগ করলে সপ্তাহে প্রায় 18.5 ঘণ্টা হয়, কিন্তু এটা শুধু পরিকল্পনার জন্য গাণিতিক গড় (estimate), পড়া অফিসিয়াল page-গুলোতে বলা কোনো সাপ্তাহিক আইনি সীমা বা সাপ্তাহিক অধিকার নয়। 964 সীমার বিপরীতে আপনার মোট জমা ঘণ্টা হিসাব রাখুন; employer অনেক ভারী সপ্তাহ চাইলে, যেমন ছুটিতে, গ্রহণের আগে permit সময়ের সঙ্গে schedule মিলিয়ে নিন, কারণ বার্ষিক সীমা ছাড়ানোই permit withdraw বা non-renew-এর ঝুঁকি আনে।',
      ),
    ],
    [FR_SP_WORK],
    { allDegrees: true },
  );

const after = (id: string) =>
  qa(
    id,
    b('Can you stay in France to work after graduating?', 'পড়া শেষে France-তে কাজের জন্য থাকা যায়?'),
    [
      b(
        'Bangladesh is not on the bilateral-agreement APS list. That free end-of-studies permit (work up to 964 hours/year) is only for nationals of Benin, Bosnia and Herzegovina, Burkina Faso, Cape Verde, Republic of the Congo, Gabon, Georgia, India, North Macedonia, Mauritius, Montenegro, Serbia and Tunisia, per the official online procedure page. A Bangladeshi graduate instead uses the general RECE card (recherche d\'emploi ou création d\'entreprise).',
        'Bangladesh bilateral-agreement APS তালিকায় নেই। সেই বিনামূল্যের পড়া-শেষের permit (বছরে 964 ঘণ্টা পর্যন্ত কাজ) শুধু Benin, Bosnia and Herzegovina, Burkina Faso, Cape Verde, Republic of the Congo, Gabon, Georgia, India, North Macedonia, Mauritius, Montenegro, Serbia আর Tunisia-র নাগরিকদের জন্য, অফিসিয়াল অনলাইন procedure page অনুযায়ী। বাংলাদেশি graduate এর বদলে সাধারণ RECE card (recherche d\'emploi ou création d\'entreprise) ব্যবহার করেন।',
      ),
      b(
        'RECE conditions (service-public.fr, checked December 2026): a licence professionnelle, Mastère Spécialisé, labelled Master of Science, or another diploma at least equivalent to a master\'s, obtained in France — an ordinary licence alone does not qualify. In France you apply at the prefecture in the 2 months before your student card expires, with a diploma obtained within the last 12 months; if you have already left France, you can apply within 4 years of the diploma. It lasts 12 months, cannot be renewed, and costs EUR 150 (EUR 100 if you already hold a valid residence title). The 964-hour cap does not apply, but a job taken without a separate work authorisation must be linked to your studies and pay more than EUR 2,846.02 gross a month — so it is not unlimited work in any job at any wage. You now: plan the RECE application before your student card expires, and check the salary figure again then, because it moves.',
        'RECE-র শর্ত (service-public.fr, December 2026-এ যাচাই): France-এ পাওয়া licence professionnelle, Mastère Spécialisé, labelled Master of Science, বা অন্তত master\'s-সমতুল্য অন্য diploma — শুধু সাধারণ licence যোগ্য করে না। France-এ থাকলে student card শেষ হওয়ার আগের 2 মাসে prefecture-এ আবেদন করতে হয়, শেষ 12 মাসে পাওয়া diploma দিয়ে; France ছেড়ে গেলে diploma-র 4 বছরের মধ্যে আবেদন করা যায়। মেয়াদ 12 মাস, renew হয় না, খরচ EUR 150 (আগে থেকে valid residence title থাকলে EUR 100)। 964-ঘণ্টার সীমা প্রযোজ্য নয়, কিন্তু আলাদা work authorisation ছাড়া নেওয়া চাকরি আপনার পড়ার সঙ্গে সম্পর্কিত হতে হবে এবং মাসে EUR 2,846.02-এর বেশি gross বেতন হতে হবে — তাই যেকোনো চাকরিতে যেকোনো বেতনে সীমাহীন কাজ নয়। আপনি এখন কী করবেন: student card শেষ হওয়ার আগেই RECE আবেদনের পরিকল্পনা করুন, আর তখন বেতনের অঙ্কটা আবার মিলিয়ে নিন, কারণ এটা বদলায়।',
      ),
    ],
    [FR_APS_BILATERAL, FR_SP_RECE],
  );

const scholarships = (id: string) =>
  qa(
    id,
    b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'),
    [
      b(
        'The main French government scholarship is France Excellence Eiffel, for master\'s and doctoral study in 7 fields (biology/health, ecological transition, mathematics/digital, engineering, French history/language/civilisation, law/political science, economics/management). The 2027 rules pay EUR 1,200/month at master\'s level (12, 24 or 36 months) and EUR 2,000/month at doctoral level (12, 18 or 36 months), plus travel, insurance and housing-search help — but tuition fees are NOT paid by Eiffel. Age limits on the official programme page: up to 29 for master\'s, up to 35 for PhD. No nationality exclusion naming Bangladesh was found in the 2027 rules read.',
        'ফরাসি সরকারের মূল scholarship হলো France Excellence Eiffel, master\'s আর doctoral পড়ার জন্য 7টি ক্ষেত্রে (biology/health, ecological transition, mathematics/digital, engineering, French history/language/civilisation, law/political science, economics/management)। 2027-এর নিয়মে master\'s level-এ মাসে EUR 1,200 (12, 24 বা 36 মাস) আর doctoral level-এ মাসে EUR 2,000 (12, 18 বা 36 মাস), সঙ্গে travel, insurance আর বাসা খোঁজার সাহায্য — কিন্তু tuition fee Eiffel দেয় না। অফিসিয়াল programme page-এ বয়সের সীমা: master\'s-এ সর্বোচ্চ 29, PhD-তে সর্বোচ্চ 35। পড়া 2027 নিয়মে Bangladesh-কে বাদ দেওয়ার মতো জাতীয়তার শর্ত পাওয়া যায়নি।',
      ),
      b(
        'You cannot apply yourself: only a French institution that has selected you submits the file. For the 2027 campaign the call opened in October 2026, Campus France must receive institution files by 6 January 2027, and results come from 12 April 2027 — so each institution\'s own internal deadline is earlier and was not published centrally. You now: ask your target institution\'s international office in writing, today, whether it will nominate you and by what date it needs your file; do not wait for January. Budget as if you will not get Eiffel: it is competitive and tuition still has to be paid from somewhere.',
        'আপনি নিজে আবেদন করতে পারবেন না: শুধু আপনাকে select করা ফরাসি institution file জমা দেয়। 2027 campaign-এর call খুলেছে October 2026-এ, Campus France-এর কাছে institution-এর file পৌঁছাতে হবে 6 January 2027-এর মধ্যে, ফল আসবে 12 April 2027 থেকে — তাই প্রতিটি institution-এর নিজের ভেতরের শেষ তারিখ আরও আগে, আর সেটা কেন্দ্রীয়ভাবে প্রকাশিত নয়। আপনি এখন কী করবেন: আজই আপনার লক্ষ্য institution-এর international office-কে লিখে জিজ্ঞাসা করুন তারা আপনাকে nominate করবে কি না এবং কত তারিখের মধ্যে আপনার file লাগবে; January পর্যন্ত অপেক্ষা করবেন না। বাজেট এমনভাবে করুন যেন Eiffel পাবেন না: এটা প্রতিযোগিতামূলক, আর tuition কোথাও থেকে দিতেই হবে।',
      ),
    ],
    [FR_EIFFEL, FR_EIFFEL_RULES],
    { kind: 'guidance' },
  );

const apply = (id: string) =>
  qa(
    id,
    b('When and how do you apply?', 'কখন আর কীভাবে আবেদন করবেন?'),
    [
      b(
        'Step by step for Bangladesh: (1) Licence year 1 with a Bangladeshi secondary diploma: DAP inside Études en France, 1 October–15 December 2026 for 2027/28 entry, up to 3 universities; replies before 30 April 2027, your answer before 31 May 2027. (2) Licence years 2–3 and master\'s: Études en France file until the student visa; some institutions also use their own portal (for example Paris-Saclay master\'s on INCEPTION, Sciences Po on its own admissions site) — follow both, and if they conflict, ask the institution in writing which one decides. (3) Doctorate: no Études en France; contact doctoral schools directly. (4) After admission, complete the visa file, do the Campus France/embassy interviews, then submit in person at VFS Global in Dhaka with an appointment.',
        'Bangladesh থেকে ধাপে ধাপে: (১) বাংলাদেশি secondary diploma দিয়ে licence প্রথম বর্ষ: Études en France-এর ভেতরে DAP, 2027/28 ভর্তির জন্য 1 October–15 December 2026, সর্বোচ্চ 3টি university; উত্তর 30 April 2027-এর আগে, আপনার উত্তর 31 May 2027-এর আগে। (২) Licence ২য়–৩য় বর্ষ আর master\'s: student visa পর্যন্ত Études en France file; কিছু institution নিজের portal-ও ব্যবহার করে (যেমন Paris-Saclay master\'s INCEPTION-এ, Sciences Po নিজের admissions site-এ) — দুটোই অনুসরণ করুন, আর বিরোধ হলে কোনটা সিদ্ধান্ত নেবে institution-কে লিখে জিজ্ঞাসা করুন। (৩) Doctorate: Études en France নয়; সরাসরি doctoral school-এ যোগাযোগ করুন। (৪) ভর্তির পর visa file শেষ করুন, Campus France/দূতাবাসের interview দিন, তারপর appointment নিয়ে ঢাকায় VFS Global-এ নিজে জমা দিন।',
      ),
      b(
        'Honest limits: the Études en France fee amount, the VFS Dhaka service charge and a Bangladesh master\'s EEF deadline were not on the official pages read on 14 December 2026. You now: email bangladesh@campusfrance.org asking those three things in writing before paying anyone, and keep the reply. If you want licence year 1 for 2027/28, the DAP closes 15 December 2026 — start today, not after the reply.',
        'সৎ সীমা: Études en France fee-র অঙ্ক, VFS Dhaka service charge আর Bangladesh master\'s EEF শেষ তারিখ 14 December 2026-এ পড়া অফিসিয়াল page-গুলোতে ছিল না। আপনি এখন কী করবেন: কাউকে কিছু দেওয়ার আগে bangladesh@campusfrance.org-এ এই তিনটি বিষয় লিখে জিজ্ঞাসা করুন, আর উত্তরটা রেখে দিন। 2027/28-এ licence প্রথম বর্ষ চাইলে DAP বন্ধ হবে 15 December 2026-এ — উত্তরের অপেক্ষা না করে আজই শুরু করুন।',
      ),
      b(
        'Who answers what, in writing: Campus France Bangladesh (bangladesh@campusfrance.org) — EEF fee amount, payee and refund, hors-DAP/master deadline, HSC entry level, interview timing. The consular section (visas.dacca-amba@diplomatie.gouv.fr) and the VFS booking email — the VFS service charge and how and when it is paid, and appointment confirmation. Your institution — programme deadline, whether your HSC or bachelor degree is accepted, tuition-exemption criteria and deadline, and the Eiffel internal nomination deadline. Nobody else can fix these for you; an agent figure is not confirmation. Planning assumption for master applicants (not a published deadline): finish your documents in December 2026, email today, and submit immediately once Dhaka confirms — waiting for a rumoured January date risks missing an earlier embassy-set or institution-set close.',
        'কার কাছে কোন প্রশ্ন, লিখিতভাবে: Campus France Bangladesh (bangladesh@campusfrance.org) — EEF fee-র অঙ্ক, কাকে দিতে হবে ও refund, hors-DAP/master শেষ তারিখ, HSC দিয়ে কোন level-এ ঢোকা যায়, interview-এর সময়। Consular section (visas.dacca-amba@diplomatie.gouv.fr) ও VFS booking email — VFS service charge ও তা কীভাবে ও কখন দিতে হয়, আর appointment নিশ্চিতকরণ। আপনার institution — programme-এর শেষ তারিখ, HSC বা bachelor degree গ্রহণযোগ্য কি না, tuition exemption-এর criteria ও শেষ তারিখ, আর Eiffel nomination-এর ভেতরের শেষ তারিখ। অন্য কেউ এগুলো আপনার জন্য ঠিক করে দিতে পারে না; agent-এর অঙ্ক নিশ্চিতকরণ নয়। Master আবেদনকারীর পরিকল্পনার ধারণা (প্রকাশিত শেষ তারিখ নয়): December 2026-এর মধ্যেই documents শেষ করুন, আজই email করুন, আর ঢাকা নিশ্চিত করলেই সঙ্গে সঙ্গে জমা দিন — গুজবের January তারিখের অপেক্ষা করলে দূতাবাস বা institution-এর আগের বন্ধের তারিখ মিস হতে পারে।',
      ),
    ],
    [FR_CF_EEF_PROCEDURE, FR_CF_BD_OFFICE, FR_VISAS_BD, FR_SACLAY_MASTERS, FR_AMU_EEF, FR_CF_BD_VISA_DOCS],
    { kind: 'guidance', status: 'partly-verified' },
  );

// ------------------------------------------------------------------ documents

const PREF = b('A préfecture, or France’s online immigration-procedure portals (interieur.gouv.fr).', 'একটি préfecture, বা France-এর online immigration-procedure portal (interieur.gouv.fr)।');

export const FR_DOCUMENTS: GuideDocument[] = [
  {
    id: 'passport',
    name: b('Passport', 'Passport (পাসপোর্ট)'),
    why: b('Needed for the Études en France / visa application and as your identity document throughout.', 'Études en France / visa আবেদনে আর পুরো সময় পরিচয়ের document হিসেবে লাগে।'),
    who: PREF,
    when: b('From the Études en France application through visa validation and every renewal.', 'Études en France আবেদন থেকে visa validation আর প্রতি renewal পর্যন্ত।'),
    where: b('Submitted on the Études en France portal, at the visa stage, and uploaded for every online residence-permit step.', 'Études en France portal-এ, visa পর্যায়ে, আর প্রতিটি online residence-permit পদক্ষেপে upload করতে হয়।'),
    prepare: b('Keep it valid well beyond your intended stay.', 'প্রত্যাশিত থাকার সময়ের চেয়ে বেশ বেশি valid রাখুন।'),
    groups: ['general', 'visa'],
    sources: [FR_SP_VISA],
  },
  {
    id: 'acceptance',
    name: b('Admission / acceptance letter', 'ভর্তি / acceptance letter'),
    why: b('Proves your purpose of stay; needed to complete the "I am accepted" step on Études en France and for the visa application.', 'থাকার উদ্দেশ্য প্রমাণ করে; Études en France-এ "I am accepted" পদক্ষেপ আর visa আবেদনের জন্য লাগে।'),
    who: b('The French institution you applied to.', 'যে ফরাসি institution-এ আবেদন করছেন।'),
    when: b('After admission, before the Études en France "I am accepted" step and the visa application.', 'ভর্তির পর, Études en France-এর "I am accepted" পদক্ষেপ আর visa আবেদনের আগে।'),
    where: b('Uploaded on the Études en France portal.', 'Études en France portal-এ upload করতে হয়।'),
    prepare: b('An original PDF from the institution is usually expected; keep a copy.', 'সাধারণত institution-এর একটি original PDF দরকার; একটি copy রাখুন।'),
    groups: ['general', 'visa'],
    sources: [FR_CF_BD_PROCEDURE],
  },
  {
    id: 'academic',
    name: b('Secondary-school or prior-degree certificates', 'Secondary-school বা আগের degree-র সনদ'),
    why: b('University document (before admission): shows your previous education; each institution sets its own foreign-qualification assessment.', 'University-র document (ভর্তির আগে): আগের পড়া দেখায়; প্রতিটি institution নিজস্ব বিদেশি-যোগ্যতা মূল্যায়নের নিয়ম ঠিক করে।'),
    who: b('The institution/programme you apply to.', 'যে institution/programme-এ আবেদন করছেন।'),
    when: b('With your application, by the institution’s own deadline.', 'Institution-এর নিজস্ব শেষ তারিখের মধ্যে আবেদনের সঙ্গে।'),
    where: b('Uploaded to the institution’s own admissions platform (or INCEPTION / Mon Master for a public-university master’s).', 'Institution-এর নিজস্ব admissions platform-এ (বা public-university master\'s-এর জন্য INCEPTION / Mon Master) upload করতে হয়।'),
    prepare: b('Exact legalisation/translation requirements for Bangladeshi certificates were not itemized on an official page read for this guide — ask your chosen institution directly.', 'Bangladeshi সনদের সঠিক legalisation/translation শর্ত এই guide-এর জন্য পড়া কোনো official page-এ তালিকাভুক্ত ছিল না — সরাসরি আপনার বাছা institution-কে জিজ্ঞাসা করুন।'),
    groups: ['general', 'program', 'bangladesh'],
    status: 'not-verified',
    sources: [FR_SACLAY_MASTERS],
  },
  {
    id: 'english',
    name: b('English proficiency proof', 'ইংরেজি দক্ষতার প্রমাণ'),
    why: b('University document for English-taught programmes; accepted tests and minimum scores are set by each institution/programme (for example, École Polytechnique’s Bachelor of Science lists IELTS 6.5+ / TOEFL 90+ on its own admissions data).', 'ইংরেজি-মাধ্যম programme-এর university document; গ্রহণযোগ্য test আর ন্যূনতম score প্রতিটি institution/programme ঠিক করে (যেমন, École Polytechnique-এর Bachelor of Science নিজস্ব admissions data-এ IELTS 6.5+ / TOEFL 90+ তালিকাভুক্ত করে)।'),
    who: b('The institution/programme you apply to.', 'যে institution/programme-এ আবেদন করছেন।'),
    when: b('By the programme’s deadline.', 'Programme-এর শেষ তারিখের মধ্যে।'),
    where: b('As instructed by the institution’s own admissions page.', 'Institution-এর নিজস্ব admissions page-এর নির্দেশ অনুযায়ী।'),
    prepare: b('No single national minimum: French-taught B2 (DELF/DALF/TCF), English-taught set by programme (e.g. Polytechnique Bachelor IELTS 6.5). Check your own programme.', 'একক জাতীয় ন্যূনতম নেই: ফরাসি-মাধ্যমে B2 (DELF/DALF/TCF), ইংরেজি-মাধ্যমে programme ঠিক করে (যেমন Polytechnique Bachelor IELTS 6.5)। আপনার নিজের programme দেখুন।'),
    groups: ['program'],
    status: 'not-verified',
    sources: [FR_POLYTECHNIQUE_BSC],
  },
  {
    id: 'funds',
    name: b('Proof of sufficient resources', 'পর্যাপ্ত টাকার প্রমাণ'),
    why: b('Residence-permit requirement: a bank statement, a sponsor’s bank statements, payslips, or a scholarship certificate showing at least 891.80 euros a month, the current official figure (EUR 615 until July 2026, EUR 877.50 August–November 2026, EUR 891.80 from 1 December 2026 on service-public.fr; it moves with the SMIC).', 'Residence-permit-এর শর্ত: bank statement, একজন sponsor-এর bank statement, payslip, বা অন্তত মাসে 891.80 euro দেখানো scholarship-এর সনদ, বর্তমান official figure (July 2026 পর্যন্ত EUR 615, August–November 2026-এ EUR 877.50, 1 December 2026 থেকে service-public.fr-এ EUR 891.80; এটা SMIC-এর সঙ্গে বদলায়)।'),
    who: PREF,
    when: b('With the visa application, and again at every residence-permit renewal.', 'Visa আবেদনের সাথে, আর প্রতি residence-permit renewal-এ আবার।'),
    where: b('Submitted with the online visa and residence-permit applications.', 'Online visa আর residence-permit আবেদনের সাথে জমা দিতে হয়।'),
    prepare: b('If you hold multiple kinds of resources, attach proof of each one; they are assessed together according to your particular situation.', 'একাধিক ধরনের টাকার উৎস থাকলে, প্রতিটির প্রমাণ যুক্ত করুন; আপনার নির্দিষ্ট পরিস্থিতি অনুযায়ী একসাথে মূল্যায়ন করা হয়।'),
    groups: ['visa', 'bangladesh'],
    sources: [FR_SP_VISA],
  },
  {
    id: 'insurance',
    name: b('Health-insurance registration', 'Health-insurance registration-এ নিবন্ধন'),
    why: b('France abolished its separate student social-security scheme under the 2018 "loi ORE"; international students enrolled at a French institution instead register, free of charge, for the general health-insurance scheme online, once enrolled.', 'France 2018-এর "loi ORE"-এর অধীনে এর আলাদা student social-security scheme বাতিল করেছে; ফরাসি institution-এ ভর্তি হওয়া international student-রা এর বদলে, ভর্তির পর, বিনামূল্যে অনলাইনে general health-insurance scheme-এ register করেন।'),
    who: b('France’s national health-insurance body (Assurance Maladie), via its dedicated international-student portal.', 'France-এর জাতীয় health-insurance body (Assurance Maladie), এর dedicated international-student portal-এর মাধ্যমে।'),
    when: b('After you are enrolled at your French institution.', 'আপনার ফরাসি institution-এ ভর্তি হওয়ার পর।'),
    where: b('Registered online; most supporting documents (visa, identity, civil status) can be prepared digitally before arrival, while the enrolment certificate and residence permit are added after arrival.', 'Online register করতে হয়; অধিকাংশ সহায়ক document (visa, পরিচয়, civil status) পৌঁছানোর আগে digitally তৈরি করা যায়, যদিও enrolment certificate আর residence permit পৌঁছানোর পরে যুক্ত করতে হয়।'),
    prepare: b('Confirmed on ameli.fr (Assurance Maladie) in December 2026: registration is free and compulsory for international students, online at etudiant-etranger.ameli.fr once enrolled; then create an ameli account and request the carte Vitale. A complementary mutuelle is optional and paid.', 'December 2026-এ ameli.fr (Assurance Maladie)-তে নিশ্চিত: international student-দের জন্য registration বিনামূল্যে ও বাধ্যতামূলক, ভর্তির পর etudiant-etranger.ameli.fr-এ অনলাইনে; তারপর ameli account খুলে carte Vitale চাইতে হয়। Complementary mutuelle ঐচ্ছিক ও টাকা দিয়ে।'),
    groups: ['visa', 'arrival'],
    sources: [FR_AMELI],
  },
  {
    id: 'cvec',
    name: b('CVEC (Student and Campus Life Contribution) receipt', 'CVEC (Student and Campus Life Contribution)-এর receipt'),
    why: b('A compulsory annual contribution, paid to CROUS, that every student enrolling in an initial higher-education programme must pay before university enrolment.', 'একটি বাধ্যতামূলক বার্ষিক contribution, CROUS-কে দিতে হয়, যা initial higher-education programme-এ ভর্তি হওয়া প্রতিটি student-কে university enrolment-এর আগে দিতে হয়।'),
    who: b('CROUS (Centre régional des œuvres universitaires et scolaires).', 'CROUS (Centre régional des œuvres universitaires et scolaires) নামের সংস্থা।'),
    when: b('Before you enrol at your institution each academic year.', 'প্রতি শিক্ষাবর্ষে institution-এ ভর্তির আগে।'),
    where: b('Paid online via cvec.etudiant.gouv.fr; the receipt is uploaded at enrolment.', 'cvec.etudiant.gouv.fr-এ online দিতে হয়; receipt ভর্তির সময় upload করতে হয়।'),
    prepare: b('EUR 105 for 2025/26 and EUR 105 for 2026/27 (etudiant.gouv.fr); some scholarship holders are exempt but still need the attestation.', '2025/26-এ EUR 105 আর 2026/27-এও EUR 105 (etudiant.gouv.fr); কিছু scholarship-ধারী ছাড় পান, তবু attestation লাগে।'),
    groups: ['general', 'arrival'],
    sources: [FR_CVEC],
  },
  {
    id: 'vfs-submission',
    name: b('VFS Dhaka hand-in file (appointment day)', 'VFS Dhaka-তে জমার file (appointment-এর দিন)'),
    why: b('France-Visas Bangladesh lists what to bring in person: printed appointment confirmation (same passport number), passport with at least two blank pages expiring at least three months after the requested visa, printed dated signed application form, two recent ISO/IEC photographs, the France-Visas supporting-documents checklist, every document on that checklist as originals plus clear photocopies in checklist order ticked off, and the visa fee in taka. Photo and fingerprints are taken at the centre.', 'France-Visas Bangladesh নিজে যা নিয়ে যেতে হয় তার তালিকা দেয়: ছাপানো appointment confirmation (একই passport নম্বর), অন্তত দুটি ফাঁকা পৃষ্ঠাসহ passport যার মেয়াদ চাওয়া visa-র অন্তত তিন মাস পর পর্যন্ত, ছাপানো তারিখ-স্বাক্ষরসহ application form, সাম্প্রতিক দুটি ISO/IEC ছবি, France-Visas supporting-documents checklist, সেই checklist-এর প্রতিটি document মূল ও স্পষ্ট photocopyসহ checklist-এর ক্রমে tick দিয়ে, আর টাকায় visa fee। Centre-এ ছবি ও fingerprint নেওয়া হয়।'),
    who: b('VFS Global Dhaka (appointment first; student appointments follow the Campus France / embassy interviews).', 'VFS Global Dhaka (আগে appointment; student appointment Campus France / দূতাবাসের interview-এর পরে)।'),
    when: b('After admission, the EEF visa file and the two interviews, on your appointment day.', 'ভর্তি, EEF visa file ও দুটি interview-এর পর, appointment-এর দিন।'),
    where: b('In person at the VFS centre in Dhaka.', 'ঢাকায় VFS centre-এ নিজে গিয়ে।'),
    prepare: b('The VFS service charge is not published on the official pages read, and payment wording conflicts (pay by email within a couple of days to confirm, versus cash/card at the centre): get the charge and payment instruction in writing in your appointment email before paying, and keep receipts. Incomplete files may be withdrawn and rebooked, or submitted only with a signed acknowledgement of missing documents.', 'পড়া অফিসিয়াল page-গুলোতে VFS service charge প্রকাশিত নেই, আর payment-এর ভাষায় দ্বিমত আছে (নিশ্চিত করতে কয়েক দিনের মধ্যে email-এ payment, বনাম centre-এ cash/card): দেওয়ার আগে appointment email-এ charge ও payment নির্দেশ লিখিতভাবে নিন, receipt রাখুন। অসম্পূর্ণ file ফিরিয়ে নিয়ে আবার appointment নেওয়া যায়, অথবা বাকি document-এর স্বীকারপত্রে স্বাক্ষর করেই জমা দেওয়া যায়।'),
    groups: ['visa', 'bangladesh'],
    status: 'partly-verified',
    sources: [FR_VISAS_BD, FR_CF_BD_VISA_DOCS],
  },
];

// ------------------------------------------------------------------ costs (EUR, never converted)

const VISA_VALIDATION_FEE: GuideCost = { id: 'visa-validation', label: b('VLS-TS online validation tax (first year)', 'VLS-TS অনলাইন validation tax (প্রথম বছর)'), value: b('EUR 100, paid online when you validate your VLS-TS within 3 months of arrival', 'EUR 100, France-তে পৌঁছানোর 3 মাসের মধ্যে VLS-TS online validate করার সময় দিতে হয়'), amount: { value: 100, currency: 'EUR', period: 'one-time' }, source: FR_SP_VISA };
const RENEWAL_FEE: GuideCost = { id: 'renewal-fee', label: b('Residence-permit renewal (tax + stamp duty)', 'Residence-permit renewal (tax + stamp duty)'), value: b('EUR 100 total for a 1-year temporary student card; EUR 150 (EUR 100 tax + EUR 50 stamp duty) for the multi-annual card; late renewal adds EUR 180', '1-বছরের temporary student card-এ মোট EUR 100; multi-annual card-এ EUR 150 (EUR 100 tax + EUR 50 stamp duty); দেরিতে renewal-এ বাড়তি EUR 180'), amount: { value: 100, max: 150, currency: 'EUR', period: 'one-time' }, source: FR_SP_VISA };
const VISA_FEE: GuideCost = { id: 'visa-fee', label: b('Long-stay student visa fee (EEF country)', 'Long-stay student visa fee (EEF দেশ)'), value: b('EUR 50 for EEF-procedure countries including Bangladesh (France-Visas), paid in taka in Dhaka; VFS service charge not published on official pages read — confirm in writing when booking', 'Bangladesh-সহ EEF-procedure দেশের জন্য EUR 50 (France-Visas), ঢাকায় টাকায় দিতে হয়; VFS service charge পড়া অফিসিয়াল page-এ প্রকাশিত নেই — booking-এর সময় লিখিতভাবে নিশ্চিত করুন'), status: 'partly-verified', amount: { value: 50, currency: 'EUR', period: 'one-time' }, source: FR_VISAS_STUDENT };
const CVEC_FEE: GuideCost = { id: 'cvec', label: b('CVEC (Student and Campus Life Contribution)', 'CVEC (Student and Campus Life Contribution)'), value: b('EUR 105 a year in 2025/26 and 2026/27, paid online before enrolment (some scholarship holders exempt)', '2025/26 আর 2026/27-এ বছরে EUR 105, ভর্তির আগে অনলাইনে দিতে হয় (কিছু scholarship-ধারী ছাড় পান)'), amount: { value: 105, currency: 'EUR', period: 'year' }, source: FR_CVEC };
const FUNDS: GuideCost = { id: 'funds-living', label: b('Funds to show (official figure, per month)', 'দেখানোর টাকা (official figure, প্রতি মাস)'), value: b('At least EUR 891.80 a month, the official figure on service-public.fr verified 1 December 2026 (EUR 615 until July 2026; EUR 877.50 August–November 2026; moves with the SMIC)', 'service-public.fr-এ 1 December 2026-এ যাচাই করা official figure অনুযায়ী অন্তত মাসে EUR 891.80 (July 2026 পর্যন্ত EUR 615; August–November 2026-এ EUR 877.50; SMIC-এর সঙ্গে বদলায়)'), amount: { value: 891.8, currency: 'EUR', period: 'month' }, source: FR_SP_VISA };
const NATIONAL_FEE_BACHELORS: GuideCost = { id: 'national-fee', label: b('National registration fee — Bachelor’s (everyone, 2026/27)', 'জাতীয় registration fee — Bachelor\'s (সবার জন্য, 2026/27)'), value: b('EUR 178 a year (Sorbonne Université’s published 2026/2027 national rate)', 'বছরে EUR 178 (Sorbonne Université-র প্রকাশিত 2026/2027 জাতীয় rate)'), amount: { value: 178, currency: 'EUR', period: 'year' }, source: FR_SORBONNE_FEES };
const NATIONAL_FEE_MASTERS: GuideCost = { id: 'national-fee', label: b('National registration fee — Master’s (everyone, 2026/27)', 'জাতীয় registration fee — Master\'s (সবার জন্য, 2026/27)'), value: b('EUR 255 a year (Sorbonne Université’s published 2026/2027 national rate)', 'বছরে EUR 255 (Sorbonne Université-র প্রকাশিত 2026/2027 জাতীয় rate)'), amount: { value: 255, currency: 'EUR', period: 'year' }, source: FR_SORBONNE_FEES };
const NATIONAL_FEE_PHD: GuideCost = { id: 'national-fee', label: b('National registration fee — Doctorate (everyone, 2026/27)', 'জাতীয় registration fee — Doctorate (সবার জন্য, 2026/27)'), value: b('EUR 398 a year (Sorbonne Université’s published 2026/2027 national rate; doctoral students are not subject to non-EU "droits différenciés" fees)', 'বছরে EUR 398 (Sorbonne Université-র প্রকাশিত 2026/2027 জাতীয় rate; doctoral student-রা non-EU "droits différenciés" fee-র অধীন নন)'), amount: { value: 398, currency: 'EUR', period: 'year' }, source: FR_SORBONNE_FEES };
const DIFFERENTIATED_BACHELORS: GuideCost = { id: 'tuition', label: b('"Droits différenciés" total tuition — Bachelor\'s (public universities, most non-EU students, 2026/27)', '"Droits différenciés" মোট tuition — Bachelor\'s (public university, অধিকাংশ non-EU student, 2026/27)'), value: b('EUR 2,902 a year in total for 2026/27 (EUR 2,895 in 2025/26) — this replaces the EUR 178 national fee, it is not added in addition to it. 2027/28 amounts were not yet published on the official pages read', '2026/27-এ বছরে মোট EUR 2,902 (2025/26-এ EUR 2,895) — এটা EUR 178 জাতীয় fee-র বদলে, তার ওপরে যোগ হয় না। 2027/28-এর অঙ্ক পড়া অফিসিয়াল page-গুলোতে তখনো প্রকাশিত হয়নি'), amount: { value: 2902, currency: 'EUR', period: 'year' }, source: FR_MESR_DIFFERENTIATED };
const DIFFERENTIATED_MASTERS: GuideCost = { id: 'tuition', label: b('"Droits différenciés" total tuition — Master\'s (public universities, most non-EU students, 2026/27)', '"Droits différenciés" মোট tuition — Master\'s (public university, অধিকাংশ non-EU student, 2026/27)'), value: b('EUR 3,950 a year in total for 2026/27 (EUR 3,941 in 2025/26) — this replaces the EUR 255 national fee, it is not added in addition to it. 2027/28 amounts were not yet published on the official pages read', '2026/27-এ বছরে মোট EUR 3,950 (2025/26-এ EUR 3,941) — এটা EUR 255 জাতীয় fee-র বদলে, তার ওপরে যোগ হয় না। 2027/28-এর অঙ্ক পড়া অফিসিয়াল page-গুলোতে তখনো প্রকাশিত হয়নি'), amount: { value: 3950, currency: 'EUR', period: 'year' }, source: FR_MESR_DIFFERENTIATED };
const EXEMPTION_NOTE: GuideCost = { id: 'exemption', label: b('University exemption from "droits différenciés"', '"droits différenciés" থেকে university exemption'), value: b('Since decree 2026-385 (19 May 2026), institution exemptions are capped and based on your personal situation: up to 30% of non-EU students in 2026/27, 25% in 2027/28, then 20%. Sorbonne could exempt all its applicants in 2026/27 because they were under its 30% cap, but for 2027/28 it grants exemptions only up to 25% and admission alone is not an exemption; Paris-Saclay\'s partial exemption brings fees to the domestic rate under its board conditions. Never budget the exempt rate until your university confirms it in writing', 'Decree 2026-385 (19 May 2026) থেকে institution-এর exemption সীমাবদ্ধ এবং আপনার ব্যক্তিগত পরিস্থিতির ভিত্তিতে: 2026/27-এ non-EU student-দের সর্বোচ্চ 30%, 2027/28-এ 25%, তারপর 20%। Sorbonne 2026/27-এ সব আবেদনকারীকে ছাড় দিতে পেরেছিল কারণ তারা 30% সীমার নিচে ছিল, কিন্তু 2027/28-এ সর্বোচ্চ 25% পর্যন্ত ছাড় দেয় এবং শুধু ভর্তি মানেই ছাড় নয়; Paris-Saclay-র partial exemption তার board-এর শর্তে fee দেশীয় হারে নামায়। University লিখিতভাবে নিশ্চিত না করা পর্যন্ত ছাড়ের হার ধরে বাজেট করবেন না'), status: 'verified', source: FR_MESR_DIFFERENTIATED };
const UNVERIFIED: GuideCost[] = [
  { id: 'living', label: b('Living costs (estimate)', 'থাকা-খাওয়ার খরচ (estimate)'), value: b('Campus France (September 2026) budgets about EUR 800/month outside Paris and up to EUR 1,200/month in Paris — an estimate, not a bill; CROUS rooms are limited', 'Campus France (September 2026) Paris-এর বাইরে মাসে প্রায় EUR 800 আর Paris-এ মাসে EUR 1,200 পর্যন্ত বাজেট ধরে — এটা estimate, bill নয়; CROUS room সীমিত'), status: 'partly-verified', amount: { value: 800, max: 1200, currency: 'EUR', period: 'month' }, source: FR_CF_LIVING },
  { id: 'first-year-total', label: b('First-year total (estimate, public university)', 'প্রথম বছর মোট (estimate, public university)'), value: b('Known 2026/27 items: tuition EUR 2,902 (licence) or EUR 3,950 (master) + CVEC EUR 105 + visa EUR 50 + VLS-TS validation EUR 100 = EUR 3,157 / EUR 4,205. Add living estimate EUR 800x12 = EUR 9,600 outside Paris: about EUR 12,757 (licence) / EUR 13,805 (master); in Paris at EUR 1,200x12: about EUR 17,557 / EUR 18,605. With a written exemption tuition falls to EUR 178/255, giving about EUR 10,033 / EUR 10,110 outside Paris. Unknown and not included: Études en France fee, VFS charge, airfare, rental deposit, mutuelle. The EUR 891.80x12 = EUR 10,701.60 you must show is proof of funds, not an extra cost added to it', 'জানা 2026/27 খাত: tuition EUR 2,902 (licence) বা EUR 3,950 (master) + CVEC EUR 105 + visa EUR 50 + VLS-TS validation EUR 100 = EUR 3,157 / EUR 4,205। Paris-এর বাইরে থাকা-খাওয়ার estimate EUR 800x12 = EUR 9,600 যোগ করলে: প্রায় EUR 12,757 (licence) / EUR 13,805 (master); Paris-এ EUR 1,200x12 ধরলে: প্রায় EUR 17,557 / EUR 18,605। লিখিত exemption পেলে tuition EUR 178/255-এ নামে, তখন Paris-এর বাইরে প্রায় EUR 10,033 / EUR 10,110। অজানা ও হিসাবের বাইরে: Études en France fee, VFS charge, বিমানভাড়া, বাসার deposit, mutuelle। দেখাতে হয় EUR 891.80x12 = EUR 10,701.60 — এটা টাকার প্রমাণ, ওপরে বাড়তি খরচ নয়'), status: 'partly-verified', source: FR_CF_LIVING },
];

// ------------------------------------------------------------------ common sections

const commonTail = () => [
  { id: 'costs', title: b('Costs', 'খরচ'), items: [{ embed: 'costs' as const }, FUNDS ? qa('funds-note', b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'), [b('At least EUR 891.80 a month from 1 December 2026 (EUR 877.50 applied August–November 2026; EUR 615 before that), so EUR 10,701.60 over 12 months. It moves with the SMIC — recheck on service-public.fr the week you apply. This is money you must show, not a fee you pay.', '1 December 2026 থেকে অন্তত মাসে EUR 891.80 (August–November 2026-এ ছিল EUR 877.50; তার আগে EUR 615), অর্থাৎ 12 মাসে EUR 10,701.60। এটা SMIC-এর সঙ্গে বদলায় — আবেদনের সপ্তাহে service-public.fr-এ আবার মিলিয়ে নিন। এটা দেখানোর টাকা, দেওয়ার fee নয়।')], [FR_SP_VISA]) : undefined].filter(Boolean) as GuideAnswer[] },
  { id: 'documents', title: b('Documents', 'Documents'), items: [{ embed: 'documents' as const }] },
  {
    id: 'universities',
    title: b('Universities', 'University'),
    items: [
      qa('types', b('Which universities and grandes écoles are there?', 'কোন কোন university আর grande école আছে?'), [b('The examples below — École Polytechnique, Sciences Po, Sorbonne Université and Université Paris-Saclay — are listed alphabetically, not ordered by quality. Tuition, exemption policies, entry requirements and scholarships differ at each one, so check the official page.', 'নিচের উদাহরণ — École Polytechnique, Sciences Po, Sorbonne Université আর Université Paris-Saclay — বর্ণানুক্রমে, মান অনুযায়ী নয়। Tuition, exemption policy, ভর্তির শর্ত আর scholarship প্রতিটিতে আলাদা, তাই official page দেখুন।')], [FR_SORBONNE_FEES]),
      { embed: 'universities' as const },
    ],
  },
  { id: 'work', title: b('Working while studying', 'পড়ার সময় কাজ'), items: [work('work')] },
  { id: 'visa', title: b('Student visa and residence permit', 'Student visa আর residence permit'), items: [eef('eef'), visa('visa'), extension('extension')] },
  { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [after('after')] },
];

// ------------------------------------------------------------------ Bachelor's

const BACHELORS: DegreeGuide = {
  level: 'bachelors',
  card: b('Apply via Études en France + your institution’s own platform · "droits différenciés" total tuition EUR 2,902/year (2026/27) for most non-EU students; exemption capped, ask in writing', 'Études en France + institution-এর নিজস্ব platform-এর মাধ্যমে আবেদন · অধিকাংশ non-EU student-দের "droits différenciés" মোট tuition বছরে EUR 2,902 (2026/27); exemption সীমাবদ্ধ, লিখে জিজ্ঞাসা করুন'),
  intro: b(
    "For an English-taught bachelor's (licence) in France, you need a secondary-school certificate recognised as equivalent to the French Baccalaureate, plus the institution's own entrance requirements (an English proof for English-taught programmes; some grandes écoles, such as École Polytechnique, also set strong maths/science prerequisites and their own selection process). Because Bangladesh is one of the 75 countries under the \"Études en France\" procedure (per Campus France's own list), you apply through that platform alongside your institution's own admissions route, then move to the VLS-TS visa once admitted.",
    "France-তে ইংরেজি-মাধ্যম bachelor's (licence)-এর জন্য লাগে French Baccalaureate-এর সমতুল্য বলে স্বীকৃত একটি secondary-school সনদ, সঙ্গে institution-এর নিজস্ব ভর্তির শর্ত (ইংরেজি-মাধ্যম programme-এর জন্য English প্রমাণ; École Polytechnique-এর মতো কিছু grande école নিজস্ব strong maths/science prerequisite আর নিজস্ব selection process-ও ঠিক করে)। Bangladesh \"Études en France\" procedure-এর আওতায় থাকা 75টি দেশের একটি (Campus France-র নিজের তালিকা অনুযায়ী) হওয়ায়, institution-এর নিজস্ব admissions route-এর সাথে সেই platform দিয়ে আবেদন করতে হয়, তারপর ভর্তি হলে VLS-TS visa-র দিকে এগোতে হয়।",
  ),
  costs: { official: [VISA_FEE, VISA_VALIDATION_FEE, CVEC_FEE, FUNDS, NATIONAL_FEE_BACHELORS], estimates: [DIFFERENTIATED_BACHELORS, EXEMPTION_NOTE, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Most asked: requirements and HSC', 'সবচেয়ে বেশি জিজ্ঞাসা: শর্ত আর HSC'),
      items: [
        qa(
          'requirements',
          b("What do you need to study a Bachelor's in France from Bangladesh?", "Bangladesh থেকে France-তে Bachelor's পড়তে কী কী লাগে?"),
          [b('A secondary-school certificate the institution recognises as equivalent to the Baccalaureate, the institution’s own entrance requirements (English proof for English-taught programmes, and for some grandes écoles a competitive written/oral selection), registration through the Études en France platform (since Bangladesh is on its country list), proof of resources of at least EUR 891.80/month, and a VLS-TS student visa.', 'Institution-এর কাছে Baccalaureate-এর সমতুল্য বলে স্বীকৃত একটি secondary-school সনদ, institution-এর নিজস্ব ভর্তির শর্ত (ইংরেজি-মাধ্যম programme-এর জন্য English প্রমাণ, আর কিছু grande école-র জন্য একটি প্রতিযোগিতামূলক written/oral selection), Études en France platform-এর মাধ্যমে registration (Bangladesh এর country list-এ থাকায়), অন্তত মাসে EUR 891.80 টাকার প্রমাণ, আর একটি VLS-TS student visa।'), CHECK_UNI],
          [FR_CF_EEF_COUNTRIES, FR_SP_VISA],
          { status: 'partly-verified' },
        ),
        qa(
          'hsc',
          b("Can you go straight into a Bachelor's after HSC?", "HSC শেষ করে কি সরাসরি Bachelor's-এ যাওয়া যায়?"),
          [b('Not verified yet: no official page read names the Bangladeshi HSC. Campus France says there is no official equivalence for foreign degrees — each institution sets its own admission criteria, and you must certify a level high enough to enter higher education in your home country. So HSC alone is neither guaranteed enough nor ruled out nationally. You now: before paying any fee, email your target universities and Campus France Bangladesh (bangladesh@campusfrance.org) asking in writing: "Is Bangladeshi HSC accepted for licence year 1 in my programme, and do I need extra years of study?" Keep the written reply; do not rely on an agent\'s word.', 'এখনো যাচাই হয়নি: পড়া কোনো অফিসিয়াল page বাংলাদেশি HSC-র নাম দেয় না। Campus France বলে বিদেশি degree-র কোনো অফিসিয়াল equivalence নেই — প্রতিটি institution নিজের ভর্তির criteria ঠিক করে, আর আপনাকে নিজ দেশে higher education-এ ঢোকার মতো level প্রমাণ করতে হয়। তাই শুধু HSC যথেষ্ট হওয়ার নিশ্চয়তাও নেই, জাতীয়ভাবে বাতিলও নয়। আপনি এখন কী করবেন: কোনো fee দেওয়ার আগে লক্ষ্য university ও Campus France Bangladesh-কে (bangladesh@campusfrance.org) লিখে জিজ্ঞাসা করুন: "আমার programme-এ licence প্রথম বর্ষে বাংলাদেশি HSC গ্রহণযোগ্য কি, আর বাড়তি পড়ার বছর লাগবে কি?" লিখিত উত্তর রেখে দিন; agent-এর কথায় ভরসা করবেন না।'),
          b('Urgent decision path, because DAP closes tomorrow, 15 December 2026: do not wait for a reply before protecting the option, and do not pay blindly either. Today: (1) if your documents and language proof (B2 for French-taught DAP) are ready, open and submit the DAP file before the close, choosing up to 3 universities, while emailing Campus France Bangladesh and those universities the HSC question above plus the EEF fee and refund question; (2) pay only the amount, payee and method confirmed in writing — if payment is demanded before any written HSC or fee answer, you are choosing between risking that fee and losing the 2027/28 DAP round, so ask explicitly whether the fee is refundable if HSC alone is not accepted; (3) if your documents or language proof are not ready, or HSC alone is refused in writing, ask which entry level is open to you (licence year 2 or 3 after further study, or a selective institution with its own route) and prepare for that instead of forcing a DAP file. Submitting does not guarantee admission.', 'জরুরি সিদ্ধান্ত-পথ, কারণ DAP বন্ধ হবে আগামীকাল, 15 December 2026-এ: সুযোগ রক্ষা করতে উত্তরের অপেক্ষা করবেন না, আবার অন্ধভাবে payment-ও করবেন না। আজই: (১) documents ও ভাষার প্রমাণ (ফরাসি-মাধ্যম DAP-তে B2) তৈরি থাকলে বন্ধের আগেই DAP file খুলে জমা দিন, সর্বোচ্চ 3টি university বেছে, পাশাপাশি Campus France Bangladesh ও সেই university-গুলোকে ওপরের HSC প্রশ্নের সঙ্গে EEF fee ও refund-এর প্রশ্ন email করুন; (২) শুধু লিখিতভাবে নিশ্চিত অঙ্ক, প্রাপক ও পদ্ধতিতেই payment করুন — কোনো লিখিত HSC বা fee উত্তর ছাড়াই payment চাইলে আপনি সেই fee ঝুঁকিতে ফেলা আর 2027/28 DAP round হারানোর মধ্যে বেছে নিচ্ছেন, তাই স্পষ্ট করে জিজ্ঞাসা করুন শুধু HSC গ্রহণযোগ্য না হলে fee refundable কি না; (৩) documents বা ভাষার প্রমাণ তৈরি না থাকলে, বা শুধু HSC লিখিতভাবে প্রত্যাখ্যাত হলে, জিজ্ঞাসা করুন কোন entry level আপনার জন্য খোলা (আরও পড়ার পর licence ২য় বা ৩য় বর্ষ, বা নিজস্ব route-সহ selective institution) এবং জোর করে DAP file না করে সেটার জন্য প্রস্তুতি নিন। জমা দিলেই ভর্তি নিশ্চিত নয়।'),
        ],
          [FR_CF_EQUIVALENCE, FR_CF_BD_OFFICE, FR_CF_EEF_PROCEDURE],
          { status: 'not-verified' },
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
          b("How much IELTS do you need for a Bachelor's in France?", "France-তে Bachelor's-এ IELTS কত লাগে?"),
          [b('There is no single national IELTS minimum. French-taught study: Campus France gives B2 as the minimum French level for bachelor/master, B2 is required for DAP first-year entry, and some programmes (especially humanities/social sciences) ask C1 — proof is DELF/DALF or TCF. English-taught study: French is not required for admission, but the institution sets its English proof; École Polytechnique Bachelor of Science asks IELTS 6.5 (at least 6 in each skill) or TOEFL iBT 90. No separate visa language test was found on official student pages. You now: check your exact programme page and book only the test it names.', 'একক জাতীয় IELTS ন্যূনতম নেই। ফরাসি-মাধ্যম পড়া: Campus France bachelor/master-এর জন্য ন্যূনতম ফরাসি level দেয় B2, DAP প্রথম বর্ষে B2 বাধ্যতামূলক, আর কিছু programme (বিশেষ করে humanities/social sciences) C1 চায় — প্রমাণ DELF/DALF বা TCF। ইংরেজি-মাধ্যম পড়া: ভর্তির জন্য ফরাসি লাগে না, কিন্তু institution নিজের English প্রমাণ ঠিক করে; École Polytechnique Bachelor of Science চায় IELTS 6.5 (প্রতিটি skill-এ অন্তত 6) বা TOEFL iBT 90। Visa-র জন্য আলাদা ভাষা পরীক্ষা অফিসিয়াল student page-এ পাওয়া যায়নি। আপনি এখন কী করবেন: আপনার নির্দিষ্ট programme page দেখুন এবং শুধু সেখানে নাম দেওয়া test-ই বুক করুন।'), CHECK_UNI],
          [FR_POLYTECHNIQUE_BSC],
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
          b("How much is a Bachelor's in France?", "France-তে Bachelor's-এ খরচ কত?"),
          [b('At a public university in 2026/27 a non-EU licence student pays EUR 2,902 for the year in total ("droits différenciés"; EUR 2,895 in 2025/26). That total replaces the EUR 178 national fee — do not add them together. If your university grants you an exemption in writing, you pay EUR 178 instead. Since decree 2026-385 exemptions are capped (30% of non-EU students in 2026/27, 25% in 2027/28, then 20%) and judged on personal situation, so Sorbonne\'s 2026/27 all-applicant exemption does not guarantee 2027/28. Add CVEC EUR 105, visa EUR 50 and VLS-TS validation EUR 100: known items EUR 3,157, plus living estimate about EUR 9,600 outside Paris gives a first-year estimate near EUR 12,757 (see Costs). Grandes écoles and Sciences Po charge their own fees (Sciences Po undergraduate EUR 14,900/year for non-EEA fiscal residence in 2026/27). You now: ask your university in writing for its 2027/28 exemption criteria and deadline before you accept.', '2026/27-এ public university-তে non-EU licence student বছরে মোট EUR 2,902 দেন ("droits différenciés"; 2025/26-এ EUR 2,895)। এই মোট EUR 178 জাতীয় fee-র বদলে — দুটো যোগ করবেন না। University লিখিতভাবে exemption দিলে এর বদলে EUR 178 দেবেন। Decree 2026-385 থেকে exemption সীমাবদ্ধ (2026/27-এ non-EU student-দের 30%, 2027/28-এ 25%, তারপর 20%) এবং ব্যক্তিগত পরিস্থিতি দেখে দেওয়া হয়, তাই Sorbonne-এর 2026/27-এর সব-আবেদনকারী ছাড় 2027/28-এর নিশ্চয়তা নয়। CVEC EUR 105, visa EUR 50 আর VLS-TS validation EUR 100 যোগ করুন: জানা খাত EUR 3,157, Paris-এর বাইরে থাকা-খাওয়ার estimate প্রায় EUR 9,600 মিলিয়ে প্রথম বছরের estimate প্রায় EUR 12,757 (খরচ অংশ দেখুন)। Grande école আর Sciences Po নিজের fee নেয় (Sciences Po undergraduate 2026/27-এ non-EEA fiscal residence-এ বছরে EUR 14,900)। আপনি এখন কী করবেন: accept করার আগে আপনার university-কে 2027/28 exemption-এর criteria আর শেষ তারিখ লিখে জিজ্ঞাসা করুন।')],
          [FR_SORBONNE_FEES, FR_SORBONNE_EXEMPTION],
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
  card: b("Bachelor's needed · the post-study job-search card needs this level or above", "Bachelor's লাগে · পড়া-পরের চাকরি-খোঁজার card-এ এই level বা তার বেশি লাগে"),
  intro: b(
    "A French master's needs a recognised bachelor's degree plus the institution's own requirements. Depending on your prior education, you apply through INCEPTION/Mon Master (public-university masters), a grande école's own portal, or Sciences Po's international graduate-admissions procedure, alongside the mandatory Études en France platform. Tuition at public universities follows the same two-part system as bachelor's level (national fee + \"droits différenciés\" unless exempt); Sciences Po and the grandes écoles set their own separate fees.",
    "একটি ফরাসি master's-এ লাগে স্বীকৃত bachelor's degree সঙ্গে institution-এর নিজস্ব শর্ত। আগের পড়া অনুযায়ী, public-university master's-এর জন্য INCEPTION/Mon Master, একটি grande école-র নিজস্ব portal, বা Sciences Po-র international graduate-admissions procedure দিয়ে আবেদন করতে হয়, সাথে বাধ্যতামূলক Études en France platform। Public university-তে tuition bachelor's level-এর একই দুই-অংশের system অনুসরণ করে (জাতীয় fee + exempt না হলে \"droits différenciés\"); Sciences Po আর grande école নিজস্ব আলাদা fee ঠিক করে।",
  ),
  costs: { official: [VISA_FEE, VISA_VALIDATION_FEE, CVEC_FEE, FUNDS, NATIONAL_FEE_MASTERS], estimates: [DIFFERENTIATED_MASTERS, EXEMPTION_NOTE, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'bachelor',
          b("What do you need for a Master's in France?", "France-তে Master's-এ কী লাগে?"),
          [b("A bachelor's degree (or equivalent) the institution recognises as giving access to the programme, plus the institution's own requirements (English proof, sometimes an interview or a written test). Sciences Po, for example, routes applicants with a non-French undergraduate degree through its own \"international graduate admissions procedure,\" separate from its domestic one. Not verified yet for Bangladesh specifically: how institutions assess a Bangladeshi bachelor's degree was not read on an official page.", "Programme-এর যোগ্যতা দেয় বলে institution-এর কাছে স্বীকৃত bachelor's degree (বা সমমান), সঙ্গে institution-এর নিজস্ব শর্ত (English প্রমাণ, কখনো interview বা একটি written test)। যেমন, Sciences Po non-French undergraduate degree থাকা আবেদনকারীদের এর নিজস্ব \"international graduate admissions procedure\"-এর মধ্য দিয়ে নিয়ে যায়, যা এর দেশীয় procedure থেকে আলাদা। Bangladesh-এর জন্য নির্দিষ্টভাবে এখনো যাচাই হয়নি: institution-গুলো Bangladesh-এর bachelor's degree ঠিক কীভাবে মূল্যায়ন করে, কোনো official page-এ পড়া হয়নি।")],
          [FR_SCIENCESPO_GRAD],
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
          [b('No single national minimum. French-taught master\'s: B2 minimum in French (DELF/DALF/TCF), C1 for some programmes. English-taught master\'s: French not required for admission; the institution sets English proof — for example École Polytechnique MSc&T asks IELTS 7.0 overall. You now: use the score on your programme page as your target, not a general figure.', 'একক জাতীয় ন্যূনতম নেই। ফরাসি-মাধ্যম master\'s: ফরাসিতে ন্যূনতম B2 (DELF/DALF/TCF), কিছু programme-এ C1। ইংরেজি-মাধ্যম master\'s: ভর্তির জন্য ফরাসি লাগে না; institution English প্রমাণ ঠিক করে — যেমন École Polytechnique MSc&T চায় IELTS 7.0 overall। আপনি এখন কী করবেন: সাধারণ সংখ্যা নয়, আপনার programme page-এর score-কেই লক্ষ্য ধরুন।'), CHECK_UNI],
          [FR_CF_LANGUAGE, FR_POLYTECHNIQUE_BSC],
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
          b("How much is a Master's in France?", "France-তে Master's-এ খরচ কত?"),
          [b('At a public university in 2026/27 a non-EU master\'s student pays EUR 3,950 for the year in total ("droits différenciés"; EUR 3,941 in 2025/26), replacing the EUR 255 national fee — do not add them. With a written exemption you pay EUR 255. Exemptions are capped since decree 2026-385 (30% in 2026/27, 25% in 2027/28, then 20%) and based on personal situation; Paris-Saclay\'s partial exemption brings fees to the domestic rate under board conditions, but its 2026/27 procedure page was still to be published when checked. Known first-year items: EUR 3,950 + CVEC EUR 105 + visa EUR 50 + validation EUR 100 = EUR 4,205, plus living estimate EUR 9,600 outside Paris gives about EUR 13,805. Sciences Po instead charges EUR 20,640/year at graduate level for non-EEA fiscal residence (2026/27), with no income-based reduction. You now: get the exemption decision in writing before budgeting EUR 255.', '2026/27-এ public university-তে non-EU master\'s student বছরে মোট EUR 3,950 দেন ("droits différenciés"; 2025/26-এ EUR 3,941), যা EUR 255 জাতীয় fee-র বদলে — দুটো যোগ করবেন না। লিখিত exemption পেলে EUR 255 দেবেন। Decree 2026-385 থেকে exemption সীমাবদ্ধ (2026/27-এ 30%, 2027/28-এ 25%, তারপর 20%) এবং ব্যক্তিগত পরিস্থিতির ভিত্তিতে; Paris-Saclay-র partial exemption board-এর শর্তে fee দেশীয় হারে নামায়, কিন্তু যাচাইয়ের সময় তার 2026/27 procedure page তখনো প্রকাশিত হয়নি। প্রথম বছরের জানা খাত: EUR 3,950 + CVEC EUR 105 + visa EUR 50 + validation EUR 100 = EUR 4,205, Paris-এর বাইরে থাকা-খাওয়ার estimate EUR 9,600 মিলিয়ে প্রায় EUR 13,805। Sciences Po এর বদলে graduate level-এ non-EEA fiscal residence-এ বছরে EUR 20,640 নেয় (2026/27), আয়ভিত্তিক ছাড় নেই। আপনি এখন কী করবেন: EUR 255 ধরে বাজেট করার আগে exemption-এর সিদ্ধান্ত লিখিতভাবে নিন।')],
          [FR_SORBONNE_EXEMPTION, FR_SCIENCESPO_FEES],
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
  card: b('A recognised master’s needed · doctoral students pay only EUR 398/year (2026/27), no "droits différenciés"', 'স্বীকৃত master\'s লাগে · doctoral student-রা শুধু বছরে EUR 398 দেন (2026/27), "droits différenciés" নেই'),
  intro: b(
    "A French PhD needs a recognised master's degree and, usually, a supervisor and a doctoral school willing to take you on. Doctoral students pay only the national registration fee (EUR 398/year at Sorbonne Université for 2026/27) — Sorbonne's own page explicitly says doctoral students, like EU students, are not subject to the non-EU \"droits différenciés\" fees. Admission, supervision and funding (a contrat doctoral, a co-supervised thesis, or your own funding) are arranged with each institution's own doctoral school.",
    "একটি ফরাসি PhD-তে লাগে স্বীকৃত master's degree আর, সাধারণত, একজন supervisor আর নিতে ইচ্ছুক একটি doctoral school। Doctoral student-রা শুধু জাতীয় registration fee দেন (Sorbonne Université-তে 2026/27-এর জন্য বছরে EUR 398) — Sorbonne-এর নিজের page স্পষ্টভাবে বলে doctoral student-রা, EU student-দের মতো, non-EU \"droits différenciés\" fees-এর অধীন নন। ভর্তি, supervision আর funding (একটি contrat doctoral, একটি co-supervised thesis, বা নিজের funding) প্রতিটি institution-এর নিজস্ব doctoral school-এর সঙ্গে ঠিক হয়।",
  ),
  costs: { official: [VISA_FEE, VISA_VALIDATION_FEE, CVEC_FEE, FUNDS, NATIONAL_FEE_PHD], estimates: [...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'position',
          b('How do you get a PhD in France?', 'France-তে কীভাবে PhD পাওয়া যায়?'),
          [
            b('You need a recognised master’s degree and, in most fields, a supervisor and a doctoral school willing to accept you (often tied to a funded position such as a contrat doctoral). Doctoral enrolment is not under Études en France — contact doctoral schools directly; exact entry requirements, funding routes and application rounds beyond this general shape are set by each institution’s own doctoral school and were not verified here as general national rules.', 'লাগে স্বীকৃত master\'s degree আর, অধিকাংশ ক্ষেত্রে, একজন supervisor আর গ্রহণ করতে ইচ্ছুক একটি doctoral school (প্রায়ই একটি funded position, যেমন contrat doctoral-এর সাথে যুক্ত)। Doctoral ভর্তি Études en France-এর আওতায় নয় — সরাসরি doctoral school-এ যোগাযোগ করুন; এই সাধারণ ধারার বাইরে সঠিক ভর্তির শর্ত, funding route আর আবেদনের সময় প্রতিটি institution-এর নিজস্ব doctoral school ঠিক করে, সাধারণ জাতীয় নিয়ম হিসেবে এখানে যাচাই হয়নি।'),
            CHECK_UNI,
          ],
          [FR_SORBONNE_FEES, FR_CF_EEF_COUNTRIES],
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
          [b('Not verified yet as a general rule: each institution’s doctoral school and supervisor state their own English/French requirement.', 'সাধারণ নিয়ম হিসেবে এখনো যাচাই হয়নি: প্রতিটি institution-এর doctoral school আর supervisor নিজের English/French শর্ত দেয়।')],
          [FR_SORBONNE_FEES],
          { status: 'not-verified' },
        ),
      ],
    },
    ...commonTail(),
  ],
};

// ------------------------------------------------------------------ the country

export const FR_GUIDE: CountryGuide = {
  code: 'FR',
  checkedAt: FR_READ,
  sourcesPerSection: true,
  intro: b(
    'Bangladesh is an Études en France country (Campus France and France-Visas both list it), so licence/master applicants apply through that platform — DAP for licence year 1 closes 15 December 2026 for 2027/28 — then take the VLS-TS student visa (EUR 50 visa fee for EEF countries, EUR 100 online validation within 3 months of arrival). Doctoral applicants contact doctoral schools directly, outside Études en France. Funds to show are EUR 891.80/month from 1 December 2026 (EUR 615 until July 2026, EUR 877.50 August–November 2026; moves with the SMIC), EUR 10,701.60 over 12 months. Work is capped at 964 hours/year. Public-university tuition in 2026/27 is a total, not a surcharge: EUR 2,902/year licence and EUR 3,950/year master for most non-EU students (EUR 178/255 only with a written exemption; exemptions capped at 30% in 2026/27, 25% in 2027/28), EUR 398/year for doctorate, plus CVEC EUR 105. First-year estimate outside Paris is about EUR 12,757 (licence) / EUR 13,805 (master) including living costs; Études en France fee and VFS charge are not published officially, so confirm them in writing. Eiffel pays EUR 1,200/month (master) / EUR 2,000/month (PhD) but not tuition, and only an institution can nominate you (2027 files due 6 January 2027). After a master\'s-level diploma, RECE gives 12 non-renewable months; Bangladesh is not on the bilateral APS list. Health registration with Assurance Maladie is free and compulsory once enrolled. Start with the first-steps answer below: it puts the first 3 steps in order, by level, including the DAP close tomorrow, 15 December 2026.',
    'Bangladesh Études en France দেশ (Campus France ও France-Visas দুটোই তালিকায় রাখে), তাই licence/master আবেদনকারী সেই platform দিয়ে আবেদন করেন — licence প্রথম বর্ষের DAP 2027/28-এর জন্য বন্ধ হবে 15 December 2026-এ — তারপর VLS-TS student visa (EEF দেশের visa fee EUR 50, পৌঁছানোর 3 মাসের মধ্যে অনলাইন validation EUR 100)। Doctoral আবেদনকারী Études en France-এর বাইরে সরাসরি doctoral school-এ যোগাযোগ করেন। দেখানোর টাকা 1 December 2026 থেকে মাসে EUR 891.80 (July 2026 পর্যন্ত EUR 615, August–November 2026-এ EUR 877.50; SMIC-এর সঙ্গে বদলায়), 12 মাসে EUR 10,701.60। কাজের সীমা বছরে 964 ঘণ্টা। 2026/27-এ public university tuition মোট অঙ্ক, surcharge নয়: অধিকাংশ non-EU student-এর licence বছরে EUR 2,902 আর master বছরে EUR 3,950 (লিখিত exemption থাকলেই EUR 178/255; exemption সীমা 2026/27-এ 30%, 2027/28-এ 25%), doctorate বছরে EUR 398, সঙ্গে CVEC EUR 105। Paris-এর বাইরে প্রথম বছরের estimate থাকা-খাওয়াসহ প্রায় EUR 12,757 (licence) / EUR 13,805 (master); Études en France fee আর VFS charge অফিসিয়ালভাবে প্রকাশিত নয়, তাই লিখিতভাবে নিশ্চিত করুন। Eiffel মাসে EUR 1,200 (master) / EUR 2,000 (PhD) দেয় কিন্তু tuition দেয় না, আর শুধু institution-ই nominate করতে পারে (2027 file-এর শেষ তারিখ 6 January 2027)। Master\'s-level diploma-র পর RECE দেয় renew-অযোগ্য 12 মাস; Bangladesh bilateral APS তালিকায় নেই। ভর্তির পর Assurance Maladie-তে health registration বিনামূল্যে ও বাধ্যতামূলক। নিচের প্রথম-পদক্ষেপ উত্তরে শুরু করুন: level অনুযায়ী প্রথম ৩ পদক্ষেপ ক্রমসহ সাজানো আছে, আগামীকাল 15 December 2026-এ DAP বন্ধসহ।',
  ),
  overview: [
    qa(
      'mistakes',
      b('Which mistakes should you avoid?', 'কোন ভুলগুলো এড়াবেন?'),
      [b('Points from the official sources:', 'Official source থেকে:')],
      [FR_CF_EEF_COUNTRIES, FR_SP_WORK, FR_SP_VISA, FR_RECE_GENERAL],
      {
        kind: 'guidance',
        list: [
          b('Skipping the "Études en France" platform because you plan to apply on an institution’s own site too — Bangladesh is on Campus France’s list of 75 countries where it is required alongside, not instead of, the institution’s own admissions route.', '"Études en France" platform skip করা কারণ আপনি institution-এর নিজের site-এও আবেদন করার পরিকল্পনা করছেন — Bangladesh Campus France-র তালিকার 75টি দেশের একটি যেখানে এটা institution-এর নিজস্ব admissions route-এর বদলে না, সাথে লাগে।'),
          b('Assuming RECE means any job at any wage — the 964-hour cap drops, but a job without separate work authorisation must be linked to your studies and pay over EUR 2,846.02 gross/month (December 2026 figure).', 'ধরে নেওয়া যে RECE মানেই যেকোনো চাকরি যেকোনো বেতনে — 964-ঘণ্টার সীমা উঠে যায়, কিন্তু আলাদা work authorisation ছাড়া চাকরি পড়ার সঙ্গে সম্পর্কিত হতে হবে এবং মাসে EUR 2,846.02-এর বেশি gross বেতন হতে হবে (December 2026-এর অঙ্ক)।'),
          b('Assuming you automatically qualify for the easier, bilateral-agreement end-of-studies permit — that one is limited to a specific, named list of nationalities (including India but not Bangladesh).', 'ধরে নেওয়া যে আপনি স্বয়ংক্রিয়ভাবে সহজ, bilateral-agreement পড়া-শেষের permit-এর জন্য যোগ্য — এটা একটি নির্দিষ্ট, নামযুক্ত জাতীয়তার তালিকার জন্য সীমিত (যার মধ্যে India আছে, Bangladesh নেই)।'),
          b('Assuming a bachelor’s degree alone qualifies you for the post-study job-search card — it generally requires a licence professionnelle or at least a master’s-equivalent diploma.', 'ধরে নেওয়া যে একা একটা bachelor\'s degree পড়া-পরের চাকরি-খোঁজার card-এর জন্য যোগ্য করে — সাধারণত একটি licence professionnelle বা অন্তত master\'s-সমতুল্য diploma লাগে।'),
          b('Using the 615-euro figure for proof of resources — service-public.fr now lists EUR 891.80/month from 1 December 2026 (EUR 877.50 applied August–November 2026), and the figure moves with the SMIC.', 'টাকার প্রমাণে 615-euro সংখ্যা ব্যবহার করা — service-public.fr এখন 1 December 2026 থেকে মাসে EUR 891.80 দেয় (August–November 2026-এ ছিল EUR 877.50), আর সংখ্যাটা SMIC-এর সঙ্গে বদলায়।'),
          b('Adding EUR 178/255 to EUR 2,902/3,950 — the droits différenciés amount is the total tuition, replacing the national fee.', 'EUR 2,902/3,950-এর ওপরে EUR 178/255 যোগ করা — droits différenciés অঙ্কটাই মোট tuition, জাতীয় fee-র বদলে।'),
          b('Budgeting the exempt rate (EUR 178/255) before your university confirms exemption in writing — exemptions are capped at 25% of non-EU students in 2027/28.', 'University লিখিতভাবে exemption নিশ্চিত করার আগেই ছাড়ের হার (EUR 178/255) ধরে বাজেট করা — 2027/28-এ exemption সীমা non-EU student-দের 25%।'),
          b('Paying an agent-quoted Études en France or VFS fee — neither amount is on the official pages read; get both in writing from Campus France Bangladesh / VFS first.', 'Agent-এর বলা Études en France বা VFS fee দেওয়া — কোনো অঙ্কই পড়া অফিসিয়াল page-এ নেই; আগে Campus France Bangladesh / VFS থেকে দুটোই লিখিতভাবে নিন।'),
        ],
      },
    ),
  ],
  faqs: [
    qa('first-steps', b('What are your first 3 steps, in order?', 'আপনার প্রথম ৩ পদক্ষেপ কী, কোন ক্রমে?'), [b('One ordered list, by level. Today is 14 December 2026 in this guide check; DAP closes tomorrow. Written confirmation is needed before paying anyone: EEF fee, VFS charge and master deadline from Dhaka, HSC/exemption/Eiffel answers from your institution.', 'একটি ক্রমসহ তালিকা, level অনুযায়ী। এই guide যাচাইয়ে আজ 14 December 2026; DAP বন্ধ হবে আগামীকাল। কাউকে কিছু দেওয়ার আগে লিখিত নিশ্চিতকরণ লাগবে: ঢাকা থেকে EEF fee, VFS charge ও master শেষ তারিখ, institution থেকে HSC/exemption/Eiffel উত্তর।')], [FR_CF_EEF_PROCEDURE, FR_CF_BD_OFFICE, FR_VISAS_BD, FR_AMU_EEF], { kind: 'guidance', status: 'partly-verified', list: [
      b('Step 1 — today, by level. Licence year 1: if documents and language proof (B2 for French-taught DAP) are ready, open and submit the DAP file before it closes on 15 December 2026 (up to 3 universities) and email Campus France Bangladesh (bangladesh@campusfrance.org) and those universities today asking whether HSC alone is accepted and the exact EEF fee, payee and refund rule — do not wait for the reply to submit, and do not pay an unconfirmed amount. Licence years 2-3 / master: email Campus France Bangladesh today for the hors-DAP deadline (set by the embassy, unpublished) and EEF fee, and your institution for its programme deadline, exemption criteria and Eiffel internal deadline; complete your file during December 2026 as a planning assumption and submit as soon as Dhaka confirms. Doctorate: no Études en France — contact doctoral schools directly.', 'পদক্ষেপ ১ — আজই, level অনুযায়ী। Licence প্রথম বর্ষ: documents ও ভাষার প্রমাণ (ফরাসি-মাধ্যম DAP-তে B2) তৈরি থাকলে 15 December 2026-এ বন্ধের আগেই DAP file খুলে জমা দিন (সর্বোচ্চ 3টি university) এবং আজই Campus France Bangladesh (bangladesh@campusfrance.org) ও সেই university-গুলোকে email করে জিজ্ঞাসা করুন শুধু HSC গ্রহণযোগ্য কি না আর EEF fee-র সঠিক অঙ্ক, প্রাপক ও refund নিয়ম — জমা দিতে উত্তরের অপেক্ষা করবেন না, অনিশ্চিত অঙ্ক দেবেনও না। Licence ২য়–৩য় বর্ষ / master: আজই Campus France Bangladesh-কে hors-DAP শেষ তারিখ (দূতাবাস ঠিক করে, অপ্রকাশিত) ও EEF fee জানতে email করুন, আর institution-কে তার programme শেষ তারিখ, exemption criteria ও Eiffel ভেতরের শেষ তারিখ জানতে; পরিকল্পনার ধারণা হিসেবে December 2026-এর মধ্যেই file সম্পূর্ণ করে ঢাকা নিশ্চিত করলেই জমা দিন। Doctorate: Études en France নয় — সরাসরি doctoral school-এ যোগাযোগ করুন।'),
      b('Step 2 — apply on both routes and pay only in writing. Follow the Études en France file and any institution portal (INCEPTION/Mon Master, Sciences Po site) together; if they conflict, ask the institution in writing which decides. Book only the language test your programme names. Pay the EEF fee only at the amount, to the payee and by the method confirmed in writing, and keep every receipt; budget full droits différenciés (EUR 2,902 licence / EUR 3,950 master, 2026/27) until exemption is confirmed in writing.', 'পদক্ষেপ ২ — দুই route-এই আবেদন করুন, payment শুধু লিখিতভাবে। Études en France file ও institution-এর portal (INCEPTION/Mon Master, Sciences Po site) একসঙ্গে অনুসরণ করুন; বিরোধ হলে কোনটা সিদ্ধান্ত নেবে institution-কে লিখে জিজ্ঞাসা করুন। শুধু programme-এ নাম দেওয়া ভাষা test-ই বুক করুন। EEF fee শুধু লিখিতভাবে নিশ্চিত অঙ্কে, প্রাপককে ও পদ্ধতিতে দিন, প্রতিটি receipt রাখুন; exemption লিখিতভাবে নিশ্চিত না হওয়া পর্যন্ত পুরো droits différenciés (2026/27-এ licence EUR 2,902 / master EUR 3,950) ধরে বাজেট করুন।'),
      b('Step 3 — after admission, finish the visa in order. Complete the EEF "I am accepted" / visa file, do the two interviews (cultural attaché, then visa section; appointments by email after contacting the Campus France desk), fill the France-Visas form, then submit in person at VFS Dhaka with the hand-in file listed in the visa answer (appointment printout, passport, signed form, two ISO/IEC photos, checklist, originals plus photocopies in order, EUR 50 visa fee in taka plus the VFS charge confirmed in writing). After arrival, validate the VLS-TS online within 3 months, paying EUR 100.', 'পদক্ষেপ ৩ — ভর্তির পর ক্রমে visa শেষ করুন। EEF "I am accepted" / visa file সম্পূর্ণ করুন, দুটি interview দিন (cultural attaché, তারপর visa section; Campus France desk-এ যোগাযোগের পর appointment email-এ), France-Visas form পূরণ করুন, তারপর visa উত্তরে দেওয়া জমার file নিয়ে VFS Dhaka-তে নিজে জমা দিন (appointment printout, passport, স্বাক্ষর করা form, দুটি ISO/IEC ছবি, checklist, ক্রমে মূল ও photocopy, টাকায় EUR 50 visa fee সঙ্গে লিখিতভাবে নিশ্চিত VFS charge)। পৌঁছানোর পর 3 মাসের মধ্যে EUR 100 দিয়ে VLS-TS অনলাইনে validate করুন।'),
    ] }),
    qa('requirements', b("What do you need to study a Bachelor's in France from Bangladesh?", "Bangladesh থেকে France-তে Bachelor's পড়তে কী কী লাগে?"), [b('A secondary-school certificate recognised as equivalent to the Baccalaureate, the institution’s own entrance requirements, registration via the mandatory Études en France platform, proof of resources (EUR 891.80/month), and a VLS-TS student visa.', 'Baccalaureate-এর সমতুল্য বলে স্বীকৃত একটি secondary-school সনদ, institution-এর নিজস্ব ভর্তির শর্ত, বাধ্যতামূলক Études en France platform-এর মাধ্যমে registration, টাকার প্রমাণ (মাসে EUR 891.80), আর একটি VLS-TS student visa।')], [FR_CF_EEF_COUNTRIES, FR_SP_VISA], { status: 'partly-verified' }),
    qa('hsc', b("Can you go straight into a Bachelor's after HSC?", "HSC শেষ করে কি সরাসরি Bachelor's-এ যাওয়া যায়?"), [b('Not verified yet: no official page names Bangladeshi HSC; there is no official equivalence, each institution decides. You now: ask your universities and Campus France Bangladesh in writing whether HSC alone enters licence year 1 before paying any fee. Urgent: DAP closes 15 December 2026, tomorrow from this check — if documents and B2 (French-taught) are ready, submit the DAP file before the close while emailing the HSC and fee/refund questions today; pay only a written-confirmed amount, because submitting does not guarantee HSC acceptance.', 'এখনো যাচাই হয়নি: কোনো অফিসিয়াল page বাংলাদেশি HSC-র নাম দেয় না, অফিসিয়াল equivalence নেই, প্রতিটি institution সিদ্ধান্ত নেয়। আপনি এখন কী করবেন: কোনো fee দেওয়ার আগে আপনার university ও Campus France Bangladesh-কে লিখে জিজ্ঞাসা করুন শুধু HSC দিয়ে licence প্রথম বর্ষে ঢোকা যায় কি না। জরুরি: DAP বন্ধ হবে 15 December 2026-এ, এই যাচাই থেকে আগামীকাল — documents ও B2 (ফরাসি-মাধ্যমে) তৈরি থাকলে আজই HSC ও fee/refund প্রশ্ন email করে বন্ধের আগেই DAP file জমা দিন; শুধু লিখিতভাবে নিশ্চিত অঙ্কই দিন, কারণ জমা দিলেই HSC গ্রহণের নিশ্চয়তা নেই।')], [FR_CF_EQUIVALENCE, FR_CF_BD_OFFICE], { status: 'not-verified' }),
    qa('cost', b('How much does it cost to study in France?', 'France-তে পড়াশোনার খরচ কত?'), [b('Public university 2026/27 total tuition: EUR 2,902/year licence, EUR 3,950/year master for most non-EU students (EUR 178/255 only with written exemption; caps 30% in 2026/27, 25% in 2027/28), EUR 398 doctorate, plus CVEC EUR 105, visa EUR 50, validation EUR 100. First-year estimate including living (EUR 800/month outside Paris): about EUR 12,757 licence / EUR 13,805 master; Paris about EUR 17,557 / EUR 18,605. Unknown: Études en France fee, VFS charge, airfare, deposit. Sciences Po: EUR 14,900 undergraduate / EUR 20,640 graduate (non-EEA, 2026/27); École Polytechnique Bachelor of Science EUR 19,600/year non-EU on its current page. You now: budget the full droits différenciés rate until exemption is confirmed in writing.', 'Public university 2026/27 মোট tuition: অধিকাংশ non-EU student-এর licence বছরে EUR 2,902, master বছরে EUR 3,950 (লিখিত exemption থাকলেই EUR 178/255; সীমা 2026/27-এ 30%, 2027/28-এ 25%), doctorate EUR 398, সঙ্গে CVEC EUR 105, visa EUR 50, validation EUR 100। থাকা-খাওয়াসহ (Paris-এর বাইরে মাসে EUR 800) প্রথম বছরের estimate: licence প্রায় EUR 12,757 / master প্রায় EUR 13,805; Paris-এ প্রায় EUR 17,557 / EUR 18,605। অজানা: Études en France fee, VFS charge, বিমানভাড়া, deposit। Sciences Po: undergraduate EUR 14,900 / graduate EUR 20,640 (non-EEA, 2026/27); École Polytechnique Bachelor of Science বর্তমান page-এ non-EU বছরে EUR 19,600। আপনি এখন কী করবেন: exemption লিখিতভাবে নিশ্চিত না হওয়া পর্যন্ত পুরো droits différenciés হার ধরে বাজেট করুন।')], [FR_MESR_DIFFERENTIATED, FR_CF_LIVING, FR_SCIENCESPO_FEES], { status: 'partly-verified', kind: 'estimate' }),
    qa('ielts', b('How much IELTS do you need for France?', 'France-তে IELTS কত লাগে?'), [b('No single national minimum. French-taught: B2 French minimum (DELF/DALF/TCF), C1 for some programmes. English-taught: French not required for admission; institution sets English proof (examples: Polytechnique Bachelor IELTS 6.5, MSc&T IELTS 7.0). No separate visa language test found officially.', 'একক জাতীয় ন্যূনতম নেই। ফরাসি-মাধ্যম: ন্যূনতম B2 ফরাসি (DELF/DALF/TCF), কিছু programme-এ C1। ইংরেজি-মাধ্যম: ভর্তির জন্য ফরাসি লাগে না; institution English প্রমাণ ঠিক করে (উদাহরণ: Polytechnique Bachelor IELTS 6.5, MSc&T IELTS 7.0)। Visa-র আলাদা ভাষা পরীক্ষা অফিসিয়ালভাবে পাওয়া যায়নি।')], [FR_CF_LANGUAGE, FR_POLYTECHNIQUE_BSC], { status: 'partly-verified' }),
    qa('visa', b('What do you need for the VLS-TS visa?', 'VLS-TS visa-র জন্য কী কী লাগে?'), [b('Études en France file (Bangladesh is an EEF country), acceptance letter, proof of resources EUR 891.80/month (EUR 10,701.60 over 12 months), EUR 50 visa fee in taka plus the unpublished VFS charge (confirm in writing), two interviews (cultural attaché, then visa section), in-person VFS submission in Dhaka, then EUR 100 online VLS-TS validation within 3 months of arrival on ANEF. Hand in at VFS: appointment printout (same passport number), passport (two blank pages, expiry three months beyond the visa), printed dated signed form, two recent ISO/IEC photos, the France-Visas checklist, and every checklist document as originals plus clear photocopies in checklist order ticked off, with the fee in taka; photo and fingerprints are taken there.', 'Études en France file (Bangladesh EEF দেশ), acceptance letter, মাসে EUR 891.80 টাকার প্রমাণ (12 মাসে EUR 10,701.60), টাকায় EUR 50 visa fee সঙ্গে অপ্রকাশিত VFS charge (লিখিতভাবে নিশ্চিত করুন), দুটি interview (cultural attaché, তারপর visa section), ঢাকায় VFS-এ নিজে জমা, তারপর পৌঁছানোর 3 মাসের মধ্যে ANEF-এ EUR 100 অনলাইন VLS-TS validation। VFS-এ জমা দিন: appointment printout (একই passport নম্বর), passport (দুটি ফাঁকা পৃষ্ঠা, মেয়াদ visa-র তিন মাস পর পর্যন্ত), ছাপানো তারিখ-স্বাক্ষরসহ form, সাম্প্রতিক দুটি ISO/IEC ছবি, France-Visas checklist, আর checklist-এর প্রতিটি document মূল ও স্পষ্ট photocopyসহ ক্রমে tick দিয়ে, টাকায় feeসহ; সেখানে ছবি ও fingerprint নেওয়া হয়।')], [FR_CF_EEF_COUNTRIES, FR_SP_VISA]),
    qa('work', b('Can you work while studying in France?', 'France-তে পড়ার পাশাপাশি কাজ করা যায়?'), [b('Yes: up to 964 hours a year (60% of the annual legal working time) without a separate work permit, counted from when your VLS-TS was validated or your card issued; your employer must register with the prefecture at least 2 working days before hiring you. That is an annual cap: 964 divided by 52 is about 18.5 hours a week as a planning average only (estimate), not a weekly legal limit stated officially.', 'হ্যাঁ: আলাদা কোনো work permit ছাড়া বছরে 964 ঘণ্টা (বার্ষিক legal working time-এর 60%) পর্যন্ত, আপনার VLS-TS validate হওয়ার বা card ইস্যু হওয়ার সময় থেকে গোনা; কাজে নেওয়ার অন্তত 2 working day আগে আপনার employer-কে prefecture-এ register করতে হয়। এটা বার্ষিক সীমা: 964-কে 52 দিয়ে ভাগ করলে সপ্তাহে প্রায় 18.5 ঘণ্টা শুধু পরিকল্পনার গড় হিসেবে (estimate), অফিসিয়ালভাবে বলা সাপ্তাহিক আইনি সীমা নয়।')], [FR_SP_WORK]),
    qa('scholarships', b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'), [b('France Excellence Eiffel: EUR 1,200/month master\'s, EUR 2,000/month PhD (2027 rules), tuition not covered, age up to 29/35, only an institution can nominate you; 2027 institution files due 6 January 2027, results from 12 April 2027. You now: ask your institution today for its internal nomination deadline in writing.', 'France Excellence Eiffel: master\'s-এ মাসে EUR 1,200, PhD-তে মাসে EUR 2,000 (2027 নিয়ম), tuition দেওয়া হয় না, বয়স সর্বোচ্চ 29/35, শুধু institution-ই nominate করতে পারে; 2027-এ institution file-এর শেষ তারিখ 6 January 2027, ফল 12 April 2027 থেকে। আপনি এখন কী করবেন: আজই আপনার institution-কে তার ভেতরের nomination শেষ তারিখ লিখে জিজ্ঞাসা করুন।')], [FR_EIFFEL, FR_EIFFEL_RULES]),
    qa('after', b('Can you stay in France after graduating?', 'পড়া শেষে France-তে থাকা যায়?'), [b('With a licence professionnelle or master\'s-equivalent diploma: RECE, 12 months, non-renewable, EUR 150. The 964-hour cap drops, but work without separate authorisation must be study-linked and pay over EUR 2,846.02 gross/month. Bangladesh is not on the bilateral APS list; an ordinary licence alone does not qualify.', 'Licence professionnelle বা master\'s-সমতুল্য diploma থাকলে: RECE, 12 মাস, renew হয় না, EUR 150। 964-ঘণ্টার সীমা উঠে যায়, কিন্তু আলাদা authorisation ছাড়া কাজ পড়ার সঙ্গে সম্পর্কিত হতে হবে এবং মাসে EUR 2,846.02-এর বেশি gross বেতন হতে হবে। Bangladesh bilateral APS তালিকায় নেই; শুধু সাধারণ licence যোগ্য করে না।')], [FR_APS_BILATERAL, FR_SP_RECE]),
    qa('funds', b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'), [b('At least EUR 891.80 a month, the current figure on service-public.fr (EUR 615 until July 2026, then EUR 877.50, and EUR 891.80 from 1 December 2026), shown by bank funds, a sponsor’s statements, payslips, or a scholarship certificate.', 'service-public.fr-এর বর্তমান figure অনুযায়ী অন্তত মাসে EUR 891.80 (July 2026 পর্যন্ত EUR 615, তারপর EUR 877.50, আর 1 December 2026 থেকে EUR 891.80), bank-এর টাকা, একজন sponsor-এর statement, payslip, বা scholarship-এর সনদ দিয়ে দেখানো যায়।')], [FR_SP_VISA]),
    qa('documents', b('Which documents are needed?', 'কী কী documents লাগে?'), [b('Before admission: passport, secondary-school/prior-degree certificates, an English proof. On the Études en France / visa stage: an acceptance letter, proof of resources, and the visa-validation tax. After arrival: health-insurance registration, the CVEC receipt, and your residence-permit paperwork for any later renewal. At VFS Dhaka hand in: appointment printout, passport, signed form, two ISO/IEC photos, the France-Visas checklist and its documents as originals plus photocopies in order, and the fee in taka.', 'ভর্তির আগে: passport, secondary-school/আগের degree-র সনদ, English প্রমাণ। Études en France / visa পর্যায়ে: একটি acceptance letter, টাকার প্রমাণ, আর visa-validation tax। পৌঁছানোর পরে: health-insurance registration, CVEC receipt, আর পরের যেকোনো renewal-এর জন্য residence-permit কাগজপত্র। VFS Dhaka-তে জমা দিন: appointment printout, passport, স্বাক্ষর করা form, দুটি ISO/IEC ছবি, France-Visas checklist ও তার document মূল ও photocopyসহ ক্রমে, আর টাকায় fee।')], [FR_SP_VISA, FR_CF_BD_VISA_DOCS]),
    qa('masters', b("What do you need for a Master's?", "Master's-এ কী লাগে?"), [b("A recognised bachelor's degree and the institution's own requirements; at a public university you pay the national fee plus, unless exempted, the \"droits différenciés\" fees, while Sciences Po charges a flat EUR 20,640/year for non-European graduate students.", "স্বীকৃত bachelor's degree আর institution-এর নিজস্ব শর্ত; একটি public university-তে জাতীয় fee দিতে হয়, সাথে, exempt না হলে, \"droits différenciés\" fees, যদিও Sciences Po non-European graduate student-দের জন্য একটি flat বছরে EUR 20,640 নেয়।")], [FR_SORBONNE_EXEMPTION, FR_SCIENCESPO_FEES]),
    qa('phd', b('What do you need for a PhD?', 'PhD-তে কী লাগে?'), [b('A recognised master’s degree and, usually, a supervisor and funded position arranged with an institution’s own doctoral school. Doctoral students are not charged non-EU "droits différenciés" fees; entry rules beyond this are set per institution (not verified here as general national rules).', 'স্বীকৃত master\'s degree আর, সাধারণত, একটি institution-এর নিজস্ব doctoral school-এর সাথে ঠিক করা একজন supervisor আর funded position। Doctoral student-দের non-EU "droits différenciés" fee দিতে হয় না; এর বাইরে ভর্তির নিয়ম প্রতিটি institution ঠিক করে (সাধারণ জাতীয় নিয়ম হিসেবে এখানে যাচাই হয়নি)।')], [FR_SORBONNE_FEES], { status: 'partly-verified' }),
    qa('universities', b('Which universities and grandes écoles are there?', 'কোন কোন university আর grande école আছে?'), [b('Examples on each degree page — École Polytechnique, Sciences Po, Sorbonne Université and Université Paris-Saclay — are listed alphabetically, not ordered by quality.', 'প্রতিটি degree page-এ উদাহরণ — École Polytechnique, Sciences Po, Sorbonne Université আর Université Paris-Saclay — বর্ণানুক্রমে, মান অনুযায়ী সাজানো নয়।')], [FR_SORBONNE_FEES]),
    qa('family', b('Can your spouse or children come with you?', 'স্বামী/স্ত্রী বা সন্তান সঙ্গে আসতে পারবে কি?'), [b('There is no automatic accompanying visa for a student\'s family. The main route is family reunification (regroupement familial): you must have lived regularly in France for at least 18 months with a residence title of at least 1 year (student title counts), have stable sufficient resources (about EUR 1,867.02/month average over 12 months for 2–3 people on the June 2026 page — recheck, it moves with the SMIC) and suitable housing; spouse must be 18+, children under 18, family normally abroad. A spouse may instead seek their own visitor/student/work visa on its own conditions. You now: do not plan family arrival in your first 18 months; budget and house for yourself first.', 'Student-এর পরিবারের জন্য স্বয়ংক্রিয় accompanying visa নেই। মূল পথ family reunification (regroupement familial): অন্তত 1 বছরের residence title (student title-ও চলে) নিয়ে France-এ নিয়মিতভাবে অন্তত 18 মাস থাকতে হবে, স্থিতিশীল যথেষ্ট টাকা (June 2026 page-এ 2–3 জনের জন্য 12 মাসে গড়ে মাসে প্রায় EUR 1,867.02 — আবার মিলিয়ে নিন, SMIC-এর সঙ্গে বদলায়) আর উপযুক্ত বাসা থাকতে হবে; স্বামী/স্ত্রীর বয়স অন্তত 18, সন্তান 18-এর কম, পরিবার সাধারণত বিদেশে থাকে। স্বামী/স্ত্রী এর বদলে নিজের শর্তে visitor/student/work visa চাইতে পারেন। আপনি এখন কী করবেন: প্রথম 18 মাসে পরিবার আসার পরিকল্পনা করবেন না; আগে নিজের বাজেট আর বাসা ঠিক করুন।')], [FR_SP_FAMILY], { status: 'partly-verified' }),
    qa('housing', b('How do you find housing and a guarantor?', 'বাসা আর guarantor কীভাবে পাবেন?'), [b('CROUS university residences are cheap but very limited for international students; ask your institution\'s international office first whether it has a CROUS agreement, and also search private rentals. Most landlords ask for a French guarantor (garant); VISALE is the free state guarantee for students aged 18–30, usable for private rentals and CROUS rooms, but a landlord may refuse it. Start VISALE as soon as you have your VLS-TS. For the visa you need a temporary address for the first 3 months or your permanent address if found.', 'CROUS university residence সস্তা কিন্তু international student-দের জন্য খুব সীমিত; আগে আপনার institution-এর international office-কে জিজ্ঞাসা করুন CROUS agreement আছে কি না, পাশাপাশি private ভাড়াও খুঁজুন। অধিকাংশ বাড়িওয়ালা ফরাসি guarantor (garant) চান; VISALE হলো 18–30 বছর বয়সী student-দের জন্য বিনামূল্যের রাষ্ট্রীয় guarantee, private ভাড়া আর CROUS room-এ ব্যবহার করা যায়, কিন্তু বাড়িওয়ালা তা প্রত্যাখ্যান করতে পারেন। VLS-TS পেলেই VISALE শুরু করুন। Visa-র জন্য প্রথম 3 মাসের অস্থায়ী ঠিকানা বা পাওয়া থাকলে স্থায়ী ঠিকানা লাগে।')], [FR_CF_VISALE, FR_VISAS_STUDENT]),
    qa('bangladesh', b('What should a Bangladeshi student know?', 'Bangladesh-এর student-দের কী জানা দরকার?'), [
      b('Verified for Bangladesh: EEF procedure applies (Campus France 75-country list and France-Visas Asia list both name Bangladesh); Campus France Bangladesh is at Alliance Française de Dhaka, Dhanmondi (bangladesh@campusfrance.org); DAP for licence year 1 closes 15 December 2026 for 2027/28; student visa fee EUR 50 (EEF rate) plus an unpublished VFS charge; two interviews (cultural attaché, then visa section); funds EUR 891.80/month from 1 December 2026. Bangladesh is not on the bilateral APS list, so use RECE after a master\'s-level diploma. Not verified: Études en France fee amount, VFS service charge, Bangladesh master\'s EEF deadline, and whether HSC alone enters licence year 1 — get all four in writing from Campus France Bangladesh / your university before paying anyone.', 'Bangladesh-এর জন্য যাচাই করা: EEF procedure প্রযোজ্য (Campus France-এর 75-দেশের তালিকা ও France-Visas-এর Asia তালিকা দুটোতেই Bangladesh আছে); Campus France Bangladesh ধানমন্ডির Alliance Française de Dhaka-তে (bangladesh@campusfrance.org); licence প্রথম বর্ষের DAP 2027/28-এর জন্য বন্ধ হবে 15 December 2026-এ; student visa fee EUR 50 (EEF হার) সঙ্গে অপ্রকাশিত VFS charge; দুটি interview (cultural attaché, তারপর visa section); 1 December 2026 থেকে টাকা মাসে EUR 891.80। Bangladesh bilateral APS তালিকায় নেই, তাই master\'s-level diploma-র পর RECE ব্যবহার করুন। যাচাই হয়নি: Études en France fee-র অঙ্ক, VFS service charge, Bangladesh master\'s EEF শেষ তারিখ, আর শুধু HSC দিয়ে licence প্রথম বর্ষে ঢোকা যায় কি না — কাউকে কিছু দেওয়ার আগে এই চারটি Campus France Bangladesh / আপনার university থেকে লিখিতভাবে নিন।'),
    ], [FR_CF_EEF_COUNTRIES, FR_VISAS_STUDENT, FR_CF_BD_OFFICE, FR_APS_BILATERAL, FR_SP_RECE], { status: 'partly-verified' }),
  ],
  life: [
    qa('health-care', b('How does healthcare work?', 'চিকিৎসা ব্যবস্থা কেমন?'), [b('Once enrolled, register free of charge with Assurance Maladie at etudiant-etranger.ameli.fr — it is compulsory for international students — then open an ameli account and request your carte Vitale. The general scheme reimburses part of costs (France-Visas says on average 60%); a paid complementary mutuelle can cover more, and its price was not verified here. You now: register in your first weeks, do not wait until you are ill.', 'ভর্তির পর etudiant-etranger.ameli.fr-এ Assurance Maladie-তে বিনামূল্যে register করুন — international student-দের জন্য এটা বাধ্যতামূলক — তারপর ameli account খুলে carte Vitale চান। General scheme খরচের অংশ ফেরত দেয় (France-Visas বলে গড়ে 60%); টাকা দিয়ে complementary mutuelle নিলে আরও কভার পাওয়া যায়, তার দাম এখানে যাচাই হয়নি। আপনি এখন কী করবেন: প্রথম সপ্তাহগুলোতেই register করুন, অসুস্থ হওয়া পর্যন্ত অপেক্ষা করবেন না।')], [FR_AMELI, FR_VISAS_STUDENT]),
    qa('housing-life', b('Where will you live?', 'কোথায় থাকবেন?'), [b('CROUS rooms are limited; private rent needs a guarantor or VISALE (free, age 18–30, landlord may refuse). Budget about EUR 800/month total living outside Paris and up to EUR 1,200 in Paris (Campus France estimate, September 2026), plus a rental deposit whose amount depends on the lease — not included in the first-year estimate.', 'CROUS room সীমিত; private ভাড়ায় guarantor বা VISALE লাগে (বিনামূল্যে, বয়স 18–30, বাড়িওয়ালা প্রত্যাখ্যান করতে পারেন)। Paris-এর বাইরে মোট থাকা-খাওয়া মাসে প্রায় EUR 800 আর Paris-এ EUR 1,200 পর্যন্ত বাজেট ধরুন (Campus France estimate, September 2026), সঙ্গে lease অনুযায়ী বাসার deposit — প্রথম বছরের estimate-এ ধরা নেই।')], [FR_CF_VISALE, FR_CF_LIVING], { status: 'partly-verified', kind: 'estimate' }),
  ],
  documents: FR_DOCUMENTS,
  degrees: { bachelors: BACHELORS, masters: MASTERS, phd: PHD },
  factors: [
    { id: 'public-tuition', kind: 'fact', status: 'verified', value: { min: 2902, max: 3950, unit: 'EUR/year', text: b('Total droits différenciés tuition 2026/27: EUR 2,902 licence / EUR 3,950 master for most non-EU students at public universities (replaces EUR 178/255; exempt rate only with written exemption, capped 25% in 2027/28).', '2026/27 মোট droits différenciés tuition: public university-তে অধিকাংশ non-EU student-এর licence EUR 2,902 / master EUR 3,950 (EUR 178/255-এর বদলে; ছাড়ের হার শুধু লিখিত exemption থাকলে, 2027/28-এ সীমা 25%)।') }, source: FR_MESR_DIFFERENTIATED },
    { id: 'funds-to-show', kind: 'fact', status: 'verified', value: { min: 891.8, unit: 'EUR/month', text: b('At least EUR 891.80 a month, per the official figure on service-public.fr verified 1 December 2026 (EUR 615 until July 2026; EUR 877.50 August–November 2026; moves with the SMIC).', 'service-public.fr-এ 1 December 2026-এ যাচাই করা official figure অনুযায়ী অন্তত মাসে EUR 891.80 (July 2026 পর্যন্ত EUR 615; August–November 2026-এ EUR 877.50; SMIC-এর সঙ্গে বদলায়)।') }, source: FR_SP_VISA },
    { id: 'work-during-study', kind: 'fact', status: 'verified', value: { max: 964, unit: 'hours/year', text: b('Up to 964 hours a year (60% of the annual legal working time), no separate work permit needed within the cap.', 'বছরে 964 ঘণ্টা পর্যন্ত (বার্ষিক legal working time-এর 60%), সীমার মধ্যে আলাদা কোনো work permit লাগে না।') }, source: FR_SP_WORK },
    { id: 'post-study-stay', kind: 'fact', status: 'verified', value: { max: 12, unit: 'months', text: b('RECE: 12 months, non-renewable, for licence professionnelle or master\'s-equivalent graduates; work without separate authorisation must be study-linked and pay over EUR 2,846.02 gross/month.', 'RECE: 12 মাস, renew হয় না, licence professionnelle বা master\'s-সমতুল্য graduate-দের জন্য; আলাদা authorisation ছাড়া কাজ পড়ার সঙ্গে সম্পর্কিত হতে হবে এবং মাসে EUR 2,846.02-এর বেশি gross বেতন হতে হবে।') }, source: FR_SP_RECE },
    { id: 'visa-fee', kind: 'fact', status: 'partly-verified', value: { min: 50, unit: 'EUR', text: b('EUR 50 student visa fee for EEF countries including Bangladesh, plus EUR 100 VLS-TS validation; VFS Dhaka charge unpublished — confirm in writing.', 'Bangladesh-সহ EEF দেশের student visa fee EUR 50, সঙ্গে EUR 100 VLS-TS validation; VFS Dhaka charge অপ্রকাশিত — লিখিতভাবে নিশ্চিত করুন।') }, source: FR_VISAS_STUDENT },
  ],
};
