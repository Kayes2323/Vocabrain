import type { Bilingual, SourceRef } from '@/lib/models';
import type { CountryGuide, DegreeGuide, GuideAnswer, GuideCost, GuideDocument, GuideKind, GuideStatus } from '@/lib/abroad/guides';
import {
  PL_AGH_FEES,
  PL_AMU_TUITION,
  PL_MFA_INDIA_D_VISA,
  PL_MOS_STUDY_PERMIT,
  PL_MOS_WORK_WITHOUT_PERMIT,
  PL_NAWA_BANACH,
  PL_READ,
  PL_STUDY_GOV_VISA,
  PL_UDSC_GRADUATE_PERMIT,
  PL_UDSC_WORK_STUDENT,
  PL_UJ_FEES,
  PL_UW_FEES_2026,
  PL_WUT_BSC_OFFER,
  PL_WUT_ENGLISH,
  PL_HCCH_APOSTILLE_BD,
  PL_MFA_INDIA_FEES,
  PL_MFA_INDIA_SCHENGEN_BD,
  PL_MFA_QATAR_FUNDS,
  PL_MFA_YOUR_EUROPE_FUNDS,
  PL_MOS_BLUE_CARD,
  PL_MOS_FAMILY,
  PL_NAWA_BANACH_2026,
  PL_NAWA_PMFC_2026,
  PL_NAWA_RECOGNITION,
  PL_STUDY_GOV_TUITION,
  PL_US_CHANGES_2025,
  PL_MFA_INDIA_STUDY_CHECKLIST,
  PL_VFS_POLAND_INDIA_FEE,
  PL_HCI_DHAKA_X3,
  PL_WUT_ADMISSION_BSC_2027,
  PL_WUT_ADMISSION_MSC_2027,
  PL_AGH_PAYMENT_DATES,
  PL_UW_LIVING_COSTS,
  PL_UW_DORM_2026,
  PL_UW_QUALIFICATION,
  PL_STUDY_GOV_WORK,
} from './pl-sources';

/**
 * Poland reading guide, researched on its own from Poland's own official
 * sources (the Office for Foreigners / Urząd do Spraw Cudzoziemców (UDSC),
 * gov.pl/web/udsc-en, Poland's national residence-permit authority; the
 * Moduł Obsługi Spraw (MOS, mos.cudzoziemcy.gov.pl), the UDSC/Ministry of
 * Interior and Administration's own casework portal; the Embassy of the
 * Republic of Poland in New Delhi, gov.pl/web/india, Poland's own mission of
 * record for Bangladeshi visa applicants, since Bangladesh has no Polish
 * embassy; NAWA, the Polish National Agency for Academic Exchange,
 * nawa.gov.pl; the official study.gov.pl "Study in Poland" portal; and
 * university pages). Nothing is taken from another country's guide. Poland
 * IS an EU/Schengen country (unlike Malaysia, built earlier this session),
 * so Bangladeshi applicants need a Schengen "D"-type national visa, not a
 * Schengen-wide "C"-type one, and the post-arrival Voivodeship-Office
 * temporary-residence-permit step is read fresh from Poland's own UDSC
 * pages, structurally different from the EMGS→Immigration two-body system
 * built for Malaysia or the single-office systems built for the other
 * EU guides earlier this session. Amounts stay in Polish złoty (PLN) or
 * euro (EUR), the source's own currency, and are never converted. It
 * covers Bachelor's, Master's and PhD study for Bangladeshi students, who
 * need a national ("D"-type) visa.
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
  'AGH University of Krakow, Adam Mickiewicz University (Poznań), Jagiellonian University, the University of Warsaw and Warsaw University of Technology are not identical: each sets its own tuition fee per programme (in the Rector’s own ordinance), its own admission requirements, application windows and English-score rules. Always check the exact programme on the institution’s own admissions page.',
  'AGH University of Krakow, Adam Mickiewicz University (Poznań), Jagiellonian University, University of Warsaw, আর Warsaw University of Technology একরকম না: প্রতিটি নিজস্ব Rector-এর ordinance-এ প্রতি programme-এর tuition fee, নিজস্ব ভর্তির শর্ত, application window, আর English-score নিয়ম ঠিক করে। সবসময় প্রতিষ্ঠানের নিজের admissions page-এ সঠিক programme দেখে নিন।',
);

const EU_NOTE = b(
  'Poland is an EU/Schengen member and has no embassy in Dhaka. For study you need the long-term national ("D"-type) visa from the Embassy of the Republic of Poland in New Delhi, whose jurisdiction expressly includes Bangladesh. Do not confuse this with short-stay Schengen ("C"-type) visas: since 1 May 2026 Bangladeshi citizens apply for those in Dhaka at the Embassy of the Netherlands, which represents Poland — that Dhaka route is not a student route. After arriving in Poland, apply electronically via the MOS portal for a temporary residence permit before your legal stay ends.',
  'Poland EU/Schengen সদস্য, আর Dhaka-তে Poland-এর কোনো embassy নেই। পড়ার জন্য আপনার দীর্ঘমেয়াদী national ("D"-type) visa লাগবে Embassy of the Republic of Poland in New Delhi থেকে, যার jurisdiction-এ Bangladesh স্পষ্টভাবে আছে। এটাকে short-stay Schengen ("C"-type) visa-র সঙ্গে গুলিয়ে ফেলবেন না: 1 May 2026 থেকে Bangladeshi নাগরিকরা সেগুলোর জন্য Dhaka-তে Embassy of the Netherlands-এ আবেদন করেন, যারা Poland-এর প্রতিনিধিত্ব করে — ওই Dhaka পথ student পথ নয়। Poland-এ পৌঁছানোর পর, legal stay শেষ হওয়ার আগে MOS portal-এ অনলাইনে temporary residence permit-এর আবেদন করুন।',
);

// ------------------------------------------------------------------ shared answers

const visaRequired = (id: string) =>
  qa(
    id,
    b('Does a Bangladeshi student need a visa to study in Poland?', 'Bangladesh-এর student-দের Poland-এ পড়তে visa লাগে কি?'),
    [
      b(
        'Yes. You need a long-term national ("D"-type) visa, valid for up to one year, which also allows short visits to other Schengen countries totalling up to 90 days in any 180-day period. The Embassy of the Republic of Poland in New Delhi accepts applications from citizens or residents of Bangladesh; study applications are registered in e-Konsulat, need an additional mandatory VFS Global eform, and are submitted in person at a Visa Application Centre under that Embassy. Since 1 January 2026 the consular fee for a national visa there is INR 21,120 (the EUR 200 tariff), non-refundable whatever the decision; the VFS service charge is separate: VFS Global\'s own Poland-in-India centre page (Mumbai) lists service fees of INR 1,026, so budget INR 21,120 + INR 1,026 = INR 22,146 and confirm in writing that your own centre (e.g. New Delhi/Kolkata) charges the same before paying. Short-stay Schengen ("C") visas are different: since 1 May 2026 Bangladeshis apply for those in Dhaka at the Embassy of the Netherlands. That is not a study route.',
        'হ্যাঁ। আপনার দীর্ঘমেয়াদী national ("D"-type) visa লাগবে, মেয়াদ সর্বোচ্চ এক বছর, যা অন্য Schengen দেশে যেকোনো 180 দিনে মোট 90 দিন পর্যন্ত ছোট সফরেরও অনুমতি দেয়। Embassy of the Republic of Poland in New Delhi Bangladesh-এর নাগরিক বা বাসিন্দাদের আবেদন নেয়; study আবেদন e-Konsulat-এ register করতে হয়, সঙ্গে বাধ্যতামূলক আলাদা VFS Global eform, আর ওই দূতাবাসের অধীনে Visa Application Centre-এ সশরীরে জমা দিতে হয়। 1 January 2026 থেকে সেখানে national visa-র consular fee INR 21,120 (EUR 200 tariff), সিদ্ধান্ত যাই হোক ফেরতযোগ্য নয়; VFS service charge আলাদা: VFS Global-এর নিজের Poland-in-India centre page-এ (Mumbai) service fee INR 1,026, তাই বাজেট ধরুন INR 21,120 + INR 1,026 = INR 22,146 এবং দেওয়ার আগে লিখিতভাবে নিশ্চিত করুন আপনার centre-এও (যেমন New Delhi/Kolkata) একই charge। Short-stay Schengen ("C") visa আলাদা: 1 May 2026 থেকে Bangladeshi-রা সেগুলোর জন্য Dhaka-তে Embassy of the Netherlands-এ আবেদন করেন। ওটা পড়ার পথ নয়।',
      ),
      b(
        'How a Bangladeshi applicant travels to India: the High Commission of India in Dhaka publishes a Miscellaneous X-3 double-entry visa for people going to India to apply for a visa at a foreign mission accredited to both India and Bangladesh. Its document list includes a copy of the appointment confirmation from the foreign Embassy/High Commission in India and, for study in another country, admission confirmation from the university, plus passport valid at least 6 months with 2 blank pages and financial soundness (6-month bank statement, or foreign-currency endorsement of US$200, or international card/travel card with deposit statement). Safe order: (1) admission + NAWA + B2 ready; (2) e-Konsulat registration and VFS eform to obtain the Polish appointment confirmation; (3) apply for the Indian X-3 with that confirmation and your admission letter; (4) only then buy travel. Before paying for tickets, get in writing from the High Commission of India/IVAC: X-3 validity, permitted stay on each entry, whether the second entry covers passport collection after the Polish decision (your passport stays with the Polish mission during processing and is collected at the VFS centre), and the fee. Do not use an Indian transit visa for this: that category requires a valid third-country visa already. Exact X-3 fee and stay length were not in the document list read.',
        'Bangladeshi আবেদনকারী India যাবেন কীভাবে: High Commission of India, Dhaka Miscellaneous X-3 double-entry visa প্রকাশ করে তাদের জন্য যারা India ও Bangladesh দুই দেশেই accredited বিদেশি mission-এ visa-র আবেদন করতে India যান। Document তালিকায় আছে India-তে বিদেশি Embassy/High Commission-এর appointment confirmation-এর copy এবং অন্য দেশে পড়ার ক্ষেত্রে university-র admission confirmation, সঙ্গে অন্তত 6 মাস valid ও 2টি ফাঁকা page-সহ passport এবং আর্থিক সক্ষমতা (6 মাসের bank statement, বা US$200 foreign-currency endorsement, বা deposit statement-সহ international card/travel card)। নিরাপদ ক্রম: (১) ভর্তি + NAWA + B2 তৈরি; (২) e-Konsulat registration ও VFS eform করে Polish appointment confirmation নেওয়া; (৩) সেই confirmation ও admission letter দিয়ে Indian X-3-এর আবেদন; (৪) তারপরই যাত্রার ticket। Ticket-এর টাকা দেওয়ার আগে High Commission of India/IVAC-এর কাছে লিখিতভাবে নিন: X-3-এর মেয়াদ, প্রতি entry-তে থাকার অনুমতি, Polish সিদ্ধান্তের পর passport সংগ্রহ দ্বিতীয় entry-তে হবে কিনা (প্রক্রিয়ার সময় passport Polish mission-এ থাকে, সংগ্রহ VFS centre থেকে), আর fee। এ কাজে Indian transit visa নয়: ওই category-তে আগে থেকেই valid third-country visa লাগে। পড়া document তালিকায় X-3-এর সঠিক fee ও থাকার মেয়াদ ছিল না।',
      ),
      EU_NOTE,
    ],
    [PL_MFA_INDIA_D_VISA, PL_MFA_INDIA_FEES, PL_MFA_INDIA_SCHENGEN_BD, PL_STUDY_GOV_VISA, PL_VFS_POLAND_INDIA_FEE, PL_HCI_DHAKA_X3],
    { allDegrees: true },
  );

const visaProcess = (id: string) =>
  qa(
    id,
    b('How does the visa application work, and how long does it take?', 'Visa application কীভাবে কাজ করে, আর কত সময় লাগে?'),
    [
      b(
        'Study-visa appointment slots at New Delhi are allocated in order of registration, three times a week (Monday, Tuesday, Wednesday at 10:00) — not by the electronic draw used for work visas. Apply no earlier than 6 months and, as a rule, no later than 15 calendar days before the intended visit, but in practice start much earlier: admission, NAWA statement and apostille take time. A national visa is issued or refused within 15 days of submission, extendable to 30 days in justified cases, and if the Head of the Office for Foreigners must be consulted, within 5 days of receiving that information. Appeal (reconsideration) is within 14 days of collecting the passport and costs the same INR 21,120. Discrepancy to plan around: the Embassy page says 15 days, extendable to 30, while the official study checklist says the decision will be taken within 30 calendar days and an application lodged less than 30 days before travel is at your own risk — plan on 30 days, not 15. The checklist also requires a one-way flight reservation only (not a paid ticket), original accommodation proof showing monthly fees, and proof of tuition payment issued by the institution; formal deficiencies can be supplemented within 7 days of lodging.',
        'New Delhi-তে study-visa appointment registration-এর ক্রম অনুযায়ী দেওয়া হয়, সপ্তাহে তিনবার (Monday, Tuesday, Wednesday সকাল 10:00) — work visa-র electronic draw দিয়ে নয়। আবেদন পরিকল্পিত সফরের 6 মাসের আগে নয়, আর নিয়মত 15 calendar day-এর পরে নয়, কিন্তু বাস্তবে অনেক আগে শুরু করুন: ভর্তি, NAWA statement আর apostille-এ সময় লাগে। National visa জমার 15 দিনের মধ্যে ইস্যু বা প্রত্যাখ্যান হয়, যুক্তিসঙ্গত ক্ষেত্রে 30 দিন পর্যন্ত বাড়তে পারে, আর Head of the Office for Foreigners-এর মতামত লাগলে সেই তথ্য পাওয়ার 5 দিনের মধ্যে সিদ্ধান্ত হয়। Appeal (reconsideration) passport সংগ্রহের 14 দিনের মধ্যে, খরচ একই INR 21,120। দ্বিমত ধরে পরিকল্পনা করুন: দূতাবাসের page বলে 15 দিন, 30 পর্যন্ত বাড়তে পারে, অথচ অফিসিয়াল study checklist বলে সিদ্ধান্ত 30 calendar day-এর মধ্যে এবং যাত্রার 30 দিনের কম আগে জমা নিজের ঝুঁকিতে — 15 নয়, 30 দিন ধরুন। Checklist-এ আরও লাগে শুধু one-way flight reservation (paid ticket নয়), মাসিক fee-সহ মূল accommodation proof, আর প্রতিষ্ঠানের দেওয়া tuition payment-এর প্রমাণ; formal ঘাটতি জমার 7 দিনের মধ্যে পূরণ করা যায়।',
      ),
      b(
        'After arrival: since 27 April 2026 temporary residence permits for studies are applied for electronically through the MOS portal (new account, login.gov.pl, your university completes and e-signs its annex first, you sign with a trusted/qualified/personal signature, then the Voivodeship Office summons you for fingerprints, signature specimen and your original passport). Apply while legally staying, no later than the last day of legal stay. A first permit for a first-year student is normally 15 months; later permits cover the remaining study period plus 3 months, up to 3 years. Fees: stamp duty PLN 340 plus residence card PLN 100 (PLN 50 reduced for eligible students) — PLN 440 in total, or PLN 390 if the reduction applies to you.',
        'পৌঁছানোর পর: 27 April 2026 থেকে পড়ার temporary residence permit MOS portal-এ অনলাইনে আবেদন করতে হয় (নতুন account, login.gov.pl, আগে আপনার university তার annex পূরণ ও e-sign করে, আপনি trusted/qualified/personal signature দিয়ে সাইন করেন, তারপর Voivodeship Office fingerprint, স্বাক্ষরের নমুনা আর মূল passport-এর জন্য ডাকে)। Legal stay থাকতেই আবেদন করুন, শেষ দিনের পরে নয়। প্রথম বর্ষের student-এর প্রথম permit সাধারণত 15 মাস; পরের permit বাকি পড়ার সময় + 3 মাস, সর্বোচ্চ 3 বছর। খরচ: stamp duty PLN 340 + residence card PLN 100 (যোগ্য student-দের PLN 50 ছাড়) — মোট PLN 440, ছাড় প্রযোজ্য হলে PLN 390।',
      ),
    ],
    [PL_MFA_INDIA_D_VISA, PL_MFA_INDIA_FEES, PL_STUDY_GOV_VISA, PL_MFA_INDIA_STUDY_CHECKLIST],
    { allDegrees: true },
  );

const funds = (id: string) =>
  qa(
    id,
    b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'),
    [
      b(
        'Plan on the visa checklist figure, not the smaller entry floor. (1) D-visa file in India (official study checklist): documents confirming sufficient means of you or your sponsor to cover living costs of PLN 1,010 for every month of the intended stay + your accommodation cost (monthly fee in the lease/dormitory decision) + PLN 2,500 return travel. Arithmetic example for 12 months with a UW dormitory at PLN 520–1,100/month: PLN 12,120 + PLN 6,240–13,200 + PLN 2,500 = PLN 20,860–27,820 to document, tuition proof separate. (2) Entry regulation floor is lower — PLN 1,270 for the first 2 months + PLN 2,500 return (one old mission page still prints PLN 1,086; plan on 1,270) — but a file built only on PLN 3,770 does not meet the checklist formula above, so the checklist is the safe path. (3) Residence permit in Poland: monthly funds after housing must exceed PLN 1,010 (no dependants) or PLN 823 per person, plus PLN 2,500 return. Tuition is separate at every stage.',
        'ছোট entry floor নয়, visa checklist-এর অঙ্ক ধরুন। (১) India-তে D-visa file (অফিসিয়াল study checklist): আপনার বা sponsor-এর পর্যাপ্ত টাকার document — পরিকল্পিত থাকার প্রতি মাসে living cost PLN 1,010 + accommodation খরচ (lease/dormitory decision-এ মাসিক fee) + ফেরার PLN 2,500। হিসাবের উদাহরণ, 12 মাস ও UW dormitory মাসে PLN 520–1,100 হলে: PLN 12,120 + PLN 6,240–13,200 + PLN 2,500 = PLN 20,860–27,820 document করতে হবে, tuition-এর প্রমাণ আলাদা। (২) Entry regulation-এর floor ছোট — প্রথম 2 মাসে PLN 1,270 + ফেরার PLN 2,500 (একটি পুরনো mission page-এ এখনো PLN 1,086; 1,270 ধরুন) — কিন্তু শুধু PLN 3,770-এর file উপরের checklist formula পূরণ করে না, তাই checklist-ই নিরাপদ পথ। (৩) Poland-এ residence permit: বাসা বাদে মাসিক টাকা PLN 1,010-এর বেশি (নির্ভরশীল না থাকলে) বা জনপ্রতি PLN 823, সঙ্গে ফেরার PLN 2,500। প্রতিটি ধাপে tuition আলাদা।',
      ),
      b(
        'Accepted proof is a closed list — the checklist says no other documents will be accepted: traveller\'s cheque(s); credit-card-limit certificate from a bank in any country (India, Poland or another country); certificate of money available in a bank/cooperative savings-and-loan association located in Poland, another EU state, an EFTA/EEA state or Switzerland (the bank MUST be located there — so a Bangladeshi bank balance certificate does not satisfy this clause); scholarship document; or, if sponsored, a notarised sponsorship letter covering all travel, living and accommodation costs plus an employment certificate with monthly salary statement or one of the documents above. Before moving money, ask the New Delhi Embassy/VFS in writing, in this order: (a) for a Bangladeshi sponsor, where must the notarised letter be notarised/apostilled and what sponsor ID/relationship proof is needed; (b) how recent must each certificate be; (c) does my credit-card limit need to cover the full PLN 1,010 x months + rent + PLN 2,500 total. Get the reply in writing before paying tuition or buying insurance.',
        'গৃহীত প্রমাণের তালিকা বন্ধ — checklist বলে অন্য document নেওয়া হবে না: traveller\'s cheque; যেকোনো দেশের (India, Poland বা অন্য) bank-এর credit-card-limit certificate; Poland, অন্য EU দেশ, EFTA/EEA দেশ বা Switzerland-এ অবস্থিত bank/cooperative savings-and-loan association-এ টাকা থাকার certificate (bank-কে সেখানেই থাকতে হবে — তাই Bangladeshi bank-এর balance certificate এই শর্ত পূরণ করে না); scholarship document; অথবা sponsor থাকলে সব travel, living ও accommodation খরচ বহনের notarised sponsorship letter সঙ্গে মাসিক বেতনসহ employment certificate বা উপরের যেকোনো document। টাকা সরানোর আগে New Delhi দূতাবাস/VFS-কে এই ক্রমে লিখে জিজ্ঞাসা করুন: (ক) Bangladeshi sponsor-এর letter কোথায় notarised/apostilled হতে হবে ও sponsor-এর ID/সম্পর্কের কী প্রমাণ লাগবে; (খ) প্রতিটি certificate কত recent হতে হবে; (গ) credit-card limit-এ পুরো PLN 1,010 x মাস + ভাড়া + PLN 2,500 মোট থাকতে হবে কিনা। Tuition বা insurance-এর টাকা দেওয়ার আগে লিখিত উত্তর নিন।',
      ),
    ],
    [PL_MFA_INDIA_STUDY_CHECKLIST, PL_MFA_QATAR_FUNDS, PL_MFA_YOUR_EUROPE_FUNDS, PL_MOS_STUDY_PERMIT, PL_UW_LIVING_COSTS],
    { allDegrees: true, status: 'partly-verified' },
  );

const insurance = (id: string) =>
  qa(
    id,
    b('Is health/travel insurance compulsory?', 'Health/travel insurance কি বাধ্যতামূলক?'),
    [
      b(
        'Yes, for the visa application itself. The Embassy of the Republic of Poland in New Delhi’s own page states a national-visa applicant must personally submit a document confirming Travel Medical Insurance (per Art. 25(1)(2)(a) of the Act on Foreigners) — or a document confirming Polish public-health insurance — with an insured sum of no less than EUR 30,000, valid for the whole intended stay and covering return travel for medical reasons, urgent medical assistance, emergency hospital treatment or death.',
        'হ্যাঁ, visa application-এর জন্য নিজেই। Embassy of the Republic of Poland in New Delhi-এর নিজের page বলে একজন national-visa আবেদনকারীকে ব্যক্তিগতভাবে Travel Medical Insurance নিশ্চিত করা একটি document জমা দিতে হয় (Act on Foreigners-এর Art. 25(1)(2)(a) অনুযায়ী) — বা Polish public-health insurance নিশ্চিত করা একটি document — যার insured পরিমাণ EUR 30,000-এর কম না, পুরো পরিকল্পিত থাকার জন্য valid, আর medical কারণে ফিরতি ভ্রমণ, জরুরি medical সহায়তা, জরুরি hospital treatment, বা death কভার করে।',
      ),
    ],
    [PL_MFA_INDIA_D_VISA],
    { allDegrees: true },
  );

const work = (id: string) =>
  qa(
    id,
    b('Can you work while studying in Poland, and how many hours?', 'Poland-এ পড়ার পাশাপাশি কাজ করা যায় কি, আর কত ঘণ্টা?'),
    [
      b(
        'Yes, without a separate work permit, if you are a full-time student at a university approved by the minister competent for internal affairs for admitting foreigners — or, like the public universities in this guide, a university not subject to that approval obligation and not banned from admitting foreigners (Regulation of 20 November 2025, under the Act of 20 March 2025). This covers study-visa and study-residence-permit holders. The official MOS/UDSC exemption text and study.gov.pl state no weekly-hours cap for this exemption (re-checked 14 December 2026) — unlike countries with a 20-hour student cap, none is stated here. That does not mean unlimited work is safe: study.gov.pl warns studies must remain your main priority, and losing full-time student status ends the basis for both stay and work; university attendance/progress, tax and insurance rules still apply. Doctoral students and graduates of Polish full-time studies are also work-permit exempt. If in doubt about a specific job, MOS itself tells you to ask the nearest Poviat Labour Office before starting.',
        'হ্যাঁ, আলাদা work permit ছাড়াই, যদি আপনি এমন university-তে full-time student হন যেটি বিদেশি ভর্তির জন্য internal affairs মন্ত্রীর approved — অথবা এই guide-এর public university-গুলোর মতো যেটির ওই approval বাধ্যবাধকতাই নেই এবং বিদেশি ভর্তিতে নিষেধাজ্ঞাও নেই (20 November 2025 regulation, 20 March 2025 Act-এর অধীনে)। এটা study visa ও study residence permit ধারীদের ক্ষেত্রে প্রযোজ্য। অফিসিয়াল MOS/UDSC exemption text ও study.gov.pl এই exemption-এ সাপ্তাহিক ঘণ্টার কোনো cap বলে না (14 December 2026-এ পুনঃযাচাই) — 20 ঘণ্টার student cap থাকা দেশগুলোর মতো এখানে কোনো cap বলা নেই। তার মানে সীমাহীন কাজ নিরাপদ নয়: study.gov.pl সতর্ক করে পড়াশোনাই প্রধান থাকতে হবে, আর full-time student status হারালে থাকা ও কাজ দুটোরই ভিত্তি শেষ; university attendance/progress, tax ও insurance নিয়ম তবু প্রযোজ্য। Doctoral student আর Polish full-time পড়ার graduate-রাও work-permit exempt। নির্দিষ্ট চাকরি নিয়ে সন্দেহ থাকলে MOS নিজেই বলে শুরুর আগে কাছের Poviat Labour Office-কে জিজ্ঞাসা করুন।',
      ),
      b(
        'Decision path before you sign any job contract: (1) ask your university dean\'s office in writing whether your programme is full-time and the university is approved/not banned, and what attendance/progress rules could end your student status; (2) ask the nearest Poviat Labour Office in writing: "As a Bangladeshi full-time student on a study visa/residence permit at [university], is there any weekly-hours limit for my work-permit exemption, and must my employer file anything?"; (3) confirm tax/insurance treatment of the exact contract type with the employer in writing. Keep all three replies; do not budget first-year costs on assumed job income. Safe planning estimate (not a legal limit): timetable and exams, not a statutory cap, are the practical limit.',
        'চাকরির contract সইয়ের আগে সিদ্ধান্ত-পথ: (১) university-র dean\'s office-কে লিখে জিজ্ঞাসা করুন আপনার programme full-time কিনা, university approved/নিষেধাজ্ঞাহীন কিনা, আর কোন attendance/progress নিয়মে student status শেষ হতে পারে; (২) কাছের Poviat Labour Office-কে লিখে জিজ্ঞাসা করুন: "Bangladeshi full-time student হিসেবে study visa/residence permit-এ [university]-তে আমার work-permit exemption-এ সাপ্তাহিক ঘণ্টার সীমা আছে কি, আর employer-কে কিছু file করতে হবে কি?"; (৩) নির্দিষ্ট contract type-এর tax/insurance employer-এর কাছে লিখিতভাবে নিশ্চিত করুন। তিনটি উত্তরই রেখে দিন; ধরে নেওয়া চাকরির আয়ে প্রথম বছরের খরচের বাজেট করবেন না। নিরাপদ পরিকল্পনার estimate (আইনি সীমা নয়): আইনি cap নয়, timetable ও exam-ই বাস্তব সীমা।',
      ),
    ],
    [PL_UDSC_WORK_STUDENT, PL_MOS_WORK_WITHOUT_PERMIT, PL_STUDY_GOV_WORK],
    { allDegrees: true, status: 'partly-verified' },
  );

const after = (id: string) =>
  qa(
    id,
    b('Can you stay in Poland to work after graduating?', 'পড়া শেষে Poland-এ কাজের জন্য থাকা যায়?'),
    [
      b(
        'Yes, with limits. Graduates of full-time Polish university studies are exempt from the work-permit requirement, but still need a residence permit. To look for work or prepare a business you may apply once, immediately after obtaining your diploma and while still legally resident for studies, for a 9-month temporary residence permit (Art. 186(1)(6)); fee PLN 340, with health insurance, a Polish address and funds above PLN 1,010/month (PLN 823 per person with dependants) plus return funds. MOS warns: if you have already started work or found an employer ready to hire you, the voivode will not grant this job-seeking permit — apply for the work-based permit instead. For highly qualified work, the EU Blue Card in 2026 requires gross pay of at least PLN 13,355.34/month (150% of the previous year\'s average; PLN 160,264.08/year), a contract of at least 6 months, and is granted for the work period plus 3 months, up to 3 years.',
        'হ্যাঁ, সীমাসহ। Polish full-time পড়ার graduate-রা work-permit শর্ত থেকে exempt, কিন্তু residence permit তবু লাগে। কাজ খোঁজা বা ব্যবসার প্রস্তুতির জন্য diploma পাওয়ার পরপরই, পড়ার জন্য legal resident থাকতেই, একবার 9 মাসের temporary residence permit-এর আবেদন করা যায় (Art. 186(1)(6)); fee PLN 340, সঙ্গে health insurance, Polish ঠিকানা আর মাসে PLN 1,010-এর বেশি টাকা (নির্ভরশীল থাকলে জনপ্রতি PLN 823) ও ফেরার টাকা। MOS সতর্ক করে: ইতিমধ্যে কাজ শুরু করে থাকলে বা নিয়োগে রাজি employer পেয়ে থাকলে voivode এই job-seeking permit দেবে না — তখন work-based permit-এর আবেদন করুন। Highly qualified কাজের EU Blue Card-এ 2026-এ gross বেতন অন্তত মাসে PLN 13,355.34 (আগের বছরের গড়ের 150%; বছরে PLN 160,264.08), অন্তত 6 মাসের contract, আর permit কাজের মেয়াদ + 3 মাস, সর্বোচ্চ 3 বছর।',
      ),
    ],
    [PL_UDSC_GRADUATE_PERMIT, PL_MOS_BLUE_CARD],
    { status: 'verified' },
  );

const scholarships = (id: string) =>
  qa(
    id,
    b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'),
    [
      b(
        'Not through NAWA\'s two big Master\'s programmes as a Bangladeshi citizen, on the latest official calls. Banach NAWA (call No. 16/2026, 13 April 2026, closed 8 May 2026 at 15:00 Warsaw time) named 36 eligible countries; Bangladesh was not among them. It pays PLN 2,500/month, a PLN 2,500 travel lump sum and tuition exemption at public universities — but only to citizens of the listed countries. Poland My First Choice NAWA (2026 call closed 29 May 2026) is for citizens of 44 developed countries/territories; Bangladesh is not listed either. No 2027 call for either programme was found on NAWA pages read on 14 December 2026, and country lists can change between calls — check the new announcement itself, not an agent\'s poster, before planning around either scholarship. University-level discounts exist at some institutions but none was verified here as a full-degree scholarship for Bangladeshis. Decision path: before paying any deposit, ask your exact university in writing: (a) any tuition discount/waiver for a Bangladeshi self-funded student on my programme, how much and for how many semesters; (b) conditions to keep it (grades/attendance); (c) application deadline separate from admission. Only a written award letter counts in your budget or visa file. For NAWA, re-check the official call announcement itself when the next call appears (2026 Banach ran April–May, so checking from March is a planning estimate, not an announced date).',
        'Bangladeshi নাগরিক হিসেবে NAWA-র দুটি বড় Master\'s programme দিয়ে নয়, সর্বশেষ অফিসিয়াল call অনুযায়ী। Banach NAWA (call No. 16/2026, 13 April 2026, বন্ধ 8 May 2026 15:00 Warsaw time) 36টি যোগ্য দেশের নাম দিয়েছিল; Bangladesh তাতে ছিল না। এটা মাসে PLN 2,500, এককালীন travel PLN 2,500 আর public university-তে tuition exemption দেয় — কিন্তু শুধু তালিকাভুক্ত দেশের নাগরিকদের। Poland My First Choice NAWA (2026 call বন্ধ 29 May 2026) 44টি developed দেশ/অঞ্চলের নাগরিকদের জন্য; Bangladesh সেখানেও নেই। 14 December 2026-এ পড়া NAWA page-এ কোনোটিরই 2027 call পাওয়া যায়নি, আর call ভেদে দেশের তালিকা বদলাতে পারে — কোনো scholarship ধরে পরিকল্পনার আগে agent-এর poster নয়, নতুন announcement নিজে দেখুন। কিছু institution-এ university-level ছাড় থাকে, কিন্তু Bangladeshi-দের full-degree scholarship হিসেবে এখানে কোনোটা যাচাই হয়নি। সিদ্ধান্ত-পথ: কোনো deposit দেওয়ার আগে নির্দিষ্ট university-কে লিখে জিজ্ঞাসা করুন: (ক) আমার programme-এ Bangladeshi self-funded student-এর tuition discount/waiver আছে কি, কত ও কয় সেমিস্টার; (খ) রাখার শর্ত (grade/attendance); (গ) ভর্তির বাইরে আলাদা আবেদনের deadline। শুধু লিখিত award letter-ই বাজেট বা visa file-এ ধরবেন। NAWA-র ক্ষেত্রে পরের call এলে অফিসিয়াল announcement নিজে দেখুন (2026 Banach April–May-তে চলেছিল, তাই March থেকে দেখা পরিকল্পনার estimate, ঘোষিত তারিখ নয়)।',
      ),
    ],
    [PL_NAWA_BANACH_2026, PL_NAWA_PMFC_2026],
    { status: 'verified', kind: 'guidance' },
  );

// ------------------------------------------------------------------ documents

const AUTHORITY = b('The Embassy of the Republic of Poland in New Delhi, via e-Konsulat and VFS Global.', 'Embassy of the Republic of Poland in New Delhi, e-Konsulat আর VFS Global-এর মাধ্যমে।');

export const PL_DOCUMENTS: GuideDocument[] = [
  {
    id: 'passport',
    name: b('Valid passport (travel document)', 'বৈধ passport (travel document)'),
    why: b('The Embassy of the Republic of Poland in New Delhi’s own checklist requires a valid travel document as the basic identity document for a national-visa application.', 'Embassy of the Republic of Poland in New Delhi-এর নিজের checklist একটি national-visa application-এর মূল identity document হিসেবে একটি valid travel document চায়।'),
    who: AUTHORITY,
    when: b('With the visa application, before travel.', 'Visa application-এর সঙ্গে, যাওয়ার আগে।'),
    where: b('Submitted in person at the Visa Application Centre (VAC).', 'সশরীরে Visa Application Centre (VAC)-এ জমা দিতে হয়।'),
    prepare: b('Make sure the passport has enough validity and blank pages, per the VAC’s own checklist for your category (study).', 'আপনার category (study)-র জন্য VAC-এর নিজের checklist অনুযায়ী passport-এর যথেষ্ট validity আর ফাঁকা page আছে তা নিশ্চিত করুন।'),
    groups: ['general', 'visa'],
    sources: [PL_MFA_INDIA_D_VISA],
  },
  {
    id: 'national-visa-application',
    name: b('National Visa Application Form (via e-Konsulat) + VFS eform', 'National Visa Application Form (e-Konsulat-এর মাধ্যমে) + VFS eform'),
    why: b('The Embassy of the Republic of Poland in New Delhi’s own page requires study-category applicants to register through e-Konsulat and to additionally fill out a separate, mandatory visa application form through VFS Global’s own eforms system before visiting the VAC.', 'Embassy of the Republic of Poland in New Delhi-এর নিজের page study-category আবেদনকারীদের e-Konsulat-এর মাধ্যমে register করতে আর VAC-তে যাওয়ার আগে VFS Global-এর নিজের eforms system-এর মাধ্যমে একটি আলাদা, বাধ্যতামূলক visa application form পূরণ করতে বলে।'),
    who: AUTHORITY,
    when: b('Before booking your VAC appointment.', 'আপনার VAC appointment বুক করার আগে।'),
    where: b('secure2.e-konsulat.gov.pl and eforms.vfsglobal.com.', 'secure2.e-konsulat.gov.pl আর eforms.vfsglobal.com।'),
    prepare: b('Complete both the e-Konsulat registration and the separate VFS eform — missing either can delay your appointment.', 'e-Konsulat registration আর আলাদা VFS eform দুটোই সম্পূর্ণ করুন — কোনো একটা মিস হলে আপনার appointment দেরি হতে পারে।'),
    groups: ['general', 'visa'],
    sources: [PL_MFA_INDIA_D_VISA],
  },
  {
    id: 'admission-certificate',
    name: b('Certificate of admission to studies', 'ভর্তির certificate'),
    why: b('Study.gov.pl’s own page lists a certificate from your school confirming the purpose of your stay as part of both the visa and, later, the temporary residence permit application.', 'Study.gov.pl-এর নিজের page visa আর পরে temporary residence permit application দুটোর জন্য আপনার school থেকে থাকার উদ্দেশ্য নিশ্চিত করা একটি certificate তালিকাভুক্ত করে।'),
    who: b('The Polish institution you were admitted to.', 'যে Polish institution-এ ভর্তি হয়েছেন।'),
    when: b('Issued after admission, needed for both the visa and residence-permit applications.', 'ভর্তির পর ইস্যু হয়, visa আর residence-permit application দুটোর জন্য লাগে।'),
    where: b('Submitted with the visa application, then again at the Voivodeship Office.', 'Visa application-এর সঙ্গে জমা দিতে হয়, তারপর আবার Voivodeship Office-এ।'),
    prepare: b('The visa checklist also requires proof of payment for studies issued by the institution (or confirmation studies are free), original accommodation proof with monthly fees, and a one-way flight reservation only. Keep extra certified copies.', 'Visa checklist-এ আরও লাগে প্রতিষ্ঠানের দেওয়া tuition payment-এর প্রমাণ (বা পড়া free-র confirmation), মাসিক fee-সহ মূল accommodation proof, আর শুধু one-way flight reservation। অতিরিক্ত certified copy রাখুন।'),
    groups: ['general', 'program', 'visa'],
    sources: [PL_STUDY_GOV_VISA],
  },
  {
    id: 'travel-medical-insurance',
    name: b('Travel medical insurance (minimum EUR 30,000)', 'Travel medical insurance (ন্যূনতম EUR 30,000)'),
    why: b('The Embassy of the Republic of Poland in New Delhi’s own page requires a document confirming Travel Medical Insurance (or Polish public-health insurance) with an insured sum of at least EUR 30,000, valid for the whole intended stay and covering emergency medical treatment, hospitalisation or death.', 'Embassy of the Republic of Poland in New Delhi-এর নিজের page Travel Medical Insurance (বা Polish public-health insurance) নিশ্চিত করা একটি document চায়, যার insured পরিমাণ অন্তত EUR 30,000, পুরো পরিকল্পিত থাকার জন্য valid, আর জরুরি medical treatment, hospitalisation, বা death কভার করে।'),
    who: b('An insurer that meets the Ministry of Foreign Affairs’ own listed conditions.', 'Ministry of Foreign Affairs-এর নিজের তালিকাভুক্ত শর্ত পূরণ করা একটি insurer।'),
    when: b('With the visa application; renew to cover your whole stay.', 'Visa application-এর সঙ্গে; পুরো থাকার সময় কভার করতে renew করুন।'),
    where: b('Submitted at the VAC with your application.', 'আপনার application-এর সঙ্গে VAC-তে জমা দিতে হয়।'),
    prepare: b('Confirm your insurer is on the Ministry of Foreign Affairs’ own accepted list before buying a policy.', 'Policy কেনার আগে আপনার insurer Ministry of Foreign Affairs-এর নিজের গৃহীত তালিকায় আছে তা নিশ্চিত করুন।'),
    groups: ['general', 'visa', 'arrival'],
    sources: [PL_MFA_INDIA_D_VISA],
  },
  {
    id: 'proof-of-funds',
    name: b('Proof of sufficient funds', 'পর্যাপ্ত funds-এর proof'),
    why: b('The official D-study checklist requires means covering PLN 1,010 per month of intended stay + accommodation cost + PLN 2,500 return travel, proven only by its closed list (traveller\'s cheque, any-country credit-card-limit certificate, money certificate from a bank in Poland/EU/EFTA-EEA/Switzerland, scholarship document, or notarised sponsor letter with employment/salary certificate). A Bangladeshi bank certificate alone does not meet the bank-location clause.', 'অফিসিয়াল D-study checklist চায় পরিকল্পিত থাকার প্রতি মাসে PLN 1,010 + accommodation খরচ + ফেরার PLN 2,500, প্রমাণ শুধু বন্ধ তালিকায় (traveller\'s cheque, যেকোনো দেশের credit-card-limit certificate, Poland/EU/EFTA-EEA/Switzerland-এর bank-এর money certificate, scholarship document, বা employment/salary certificate-সহ notarised sponsor letter)। শুধু Bangladeshi bank certificate bank-location শর্ত পূরণ করে না।'),
    who: AUTHORITY,
    when: b('With the visa application.', 'Visa application-এর সঙ্গে।'),
    where: b('Submitted at the VAC.', 'VAC-তে জমা দিতে হয়।'),
    prepare: b('Ask the Embassy/VFS in writing how recent certificates must be and where a Bangladeshi sponsor letter must be notarised/apostilled, before moving money.', 'টাকা সরানোর আগে দূতাবাস/VFS-কে লিখে জিজ্ঞাসা করুন certificate কত recent হতে হবে আর Bangladeshi sponsor letter কোথায় notarised/apostilled হতে হবে।'),
    groups: ['general', 'visa', 'bangladesh'],
    sources: [PL_MFA_INDIA_STUDY_CHECKLIST, PL_MFA_QATAR_FUNDS],
  },
  {
    id: 'temporary-residence-permit',
    name: b('Temporary residence permit application (after arrival)', 'Temporary residence permit application (পৌঁছানোর পর)'),
    why: b('Study.gov.pl’s own page states since 27 April 2026 this permit is applied for electronically via the MOS portal while legally staying in Poland; stamp duty PLN 340 plus residence card PLN 100 (PLN 50 reduced for eligible students).', 'Study.gov.pl-এর নিজের page বলে 27 April 2026 থেকে এই permit Poland-এ legal stay থাকতে MOS portal-এ অনলাইনে আবেদন করতে হয়; stamp duty PLN 340 + residence card PLN 100 (যোগ্য student-দের PLN 50)।'),
    who: b('The local Voivodeship (Provincial) Office.', 'স্থানীয় Voivodeship (Provincial) Office।'),
    when: b('After arrival in Poland, while your visa is still valid.', 'Poland-এ পৌঁছানোর পর, আপনার visa এখনও valid থাকতে থাকতে।'),
    where: b('Online via MOS, then in person at the Voivodeship Office for fingerprints and your original passport.', 'MOS-এ অনলাইনে, তারপর fingerprint ও মূল passport-এর জন্য Voivodeship Office-এ সশরীরে।'),
    prepare: b('Apply as early as possible after arrival — you must apply while your visa is still legally valid.', 'পৌঁছানোর পর যত দ্রুত সম্ভব আবেদন করুন — আপনার visa এখনও আইনগতভাবে valid থাকতে থাকতে আবেদন করতে হবে।'),
    groups: ['visa', 'arrival'],
    sources: [PL_STUDY_GOV_VISA, PL_MOS_STUDY_PERMIT],
  },
  {
    id: 'nawa-recognition',
    name: b('NAWA individual recognition statement (SYRENA)', 'NAWA individual recognition statement (SYRENA-তে আবেদন)'),
    why: b('Bangladesh is outside the EU/OECD/EFTA automatic-recognition group, so for first-cycle (Bachelor) admission your HSC needs a NAWA Director individual recognition statement confirming the right to apply; Master applicants likewise need one for a Bangladeshi diploma. It is free and applied for online in SYRENA; NAWA warns processing may exceed 60 days.', 'Bangladesh EU/OECD/EFTA automatic-recognition দলের বাইরে, তাই first-cycle (Bachelor) ভর্তিতে আপনার HSC-র জন্য আবেদনের অধিকার নিশ্চিত করা NAWA Director-এর individual recognition statement লাগে; Master আবেদনকারীর Bangladeshi diploma-র জন্যও লাগে। এটা বিনামূল্যে, SYRENA-তে অনলাইনে আবেদন; NAWA সতর্ক করে প্রক্রিয়ায় 60 দিনের বেশি লাগতে পারে।'),
    who: b('NAWA (Polish National Agency for Academic Exchange), via SYRENA.', 'NAWA (Polish National Agency for Academic Exchange), SYRENA-র মাধ্যমে।'),
    when: b('Before admission is finalised and before the visa application — start months early.', 'ভর্তি চূড়ান্ত ও visa আবেদনের আগে — মাসখানেক আগে শুরু করুন।'),
    where: b('Online in the SYRENA system.', 'SYRENA system-এ অনলাইনে।'),
    prepare: b('Upload complete, legible scans (PDF/JPG, max 3 MB each) exactly as the SYRENA manual lists; incomplete files are the main delay NAWA reports.', 'SYRENA manual অনুযায়ী সম্পূর্ণ, পড়া যায় এমন scan (PDF/JPG, প্রতিটি সর্বোচ্চ 3 MB) upload করুন; অসম্পূর্ণ file-ই NAWA-র বলা প্রধান দেরির কারণ।'),
    groups: ['general', 'program', 'visa', 'bangladesh'],
    sources: [PL_NAWA_RECOGNITION, PL_US_CHANGES_2025],
  },
  {
    id: 'apostilled-certificate',
    name: b('Apostilled HSC / diploma', 'Apostille করা HSC / diploma'),
    why: b('Polish study-visa checklists require the legalised/apostilled secondary certificate (first cycle) or graduation diploma (second/third cycle). The Hague Apostille Convention entered into force for Bangladesh on 30 March 2025, so an apostille — not the old embassy legalisation chain — is the route to confirm for Polish use.', 'Polish study-visa checklist legalised/apostilled secondary certificate (first cycle) বা graduation diploma (second/third cycle) চায়। Hague Apostille Convention Bangladesh-এর জন্য 30 March 2025 থেকে কার্যকর, তাই Polish ব্যবহারের জন্য পুরনো embassy legalisation chain নয়, apostille-ই নিশ্চিত করার পথ।'),
    who: b('Bangladesh Ministry of Foreign Affairs e-Apostille via myGov (Bangladeshi missions link applicants there; apostilled documents need no extra MoFA manual attestation). Confirm fee and processing time in the myGov service itself before paying anyone.', 'myGov-এর মাধ্যমে Bangladesh Ministry of Foreign Affairs e-Apostille (Bangladeshi mission-গুলো আবেদনকারীকে সেখানে পাঠায়; apostille করা document-এ আলাদা MoFA manual attestation লাগে না)। কাউকে টাকা দেওয়ার আগে myGov service-এই fee ও processing time নিশ্চিত করুন।'),
    when: b('Before the visa application; ask early whether the university also wants it at admission.', 'Visa আবেদনের আগে; ভর্তিতেও লাগবে কিনা আগেই জিজ্ঞাসা করুন।'),
    where: b('In Bangladesh, before travelling to submit the visa file.', 'Bangladesh-এ, visa file জমা দিতে যাওয়ার আগে।'),
    prepare: b('Do not pay an agent for \'legalisation\' without a written answer naming apostille, the issuing authority and the fee.', 'Apostille, issuing authority আর fee নামসহ লিখিত উত্তর ছাড়া agent-কে \'legalisation\'-এর টাকা দেবেন না।'),
    groups: ['general', 'program', 'visa', 'bangladesh'],
    sources: [PL_HCCH_APOSTILLE_BD],
  },
  {
    id: 'b2-language-certificate',
    name: b('B2 language-of-instruction certificate', 'B2 ভাষার certificate (পড়ার ভাষায়)'),
    why: b('Since the Act of 4 April 2025, non-EU applicants must prove the language of instruction at B2 or above with a document on the official list (30 July 2025 regulation): for English, e.g. IELTS at least 5.5 or TOEFL iBT at least 72; for Polish-taught study, Polish B2. Universities may require more.', '4 April 2025 Act থেকে non-EU আবেদনকারীকে অফিসিয়াল তালিকার (30 July 2025 regulation) document দিয়ে পড়ার ভাষা B2 বা বেশি প্রমাণ করতে হয়: English-এ যেমন IELTS অন্তত 5.5 বা TOEFL iBT অন্তত 72; Polish-মাধ্যমে Polish B2। University বেশি চাইতে পারে।'),
    who: b('An approved test/certificate provider named in the regulation.', 'Regulation-এ নাম থাকা approved test/certificate provider।'),
    when: b('During admission, and shown again for the visa.', 'ভর্তির সময়, আর visa-তে আবার দেখাতে হয়।'),
    where: b('Test centre / certificate issuer.', 'Test centre / certificate issuer-এর কাছে।'),
    prepare: b('Book only a test on the official list; a college medium-of-instruction letter alone is not on it.', 'শুধু অফিসিয়াল তালিকার test বুক করুন; college-এর medium-of-instruction letter একা তালিকায় নেই।'),
    groups: ['general', 'program', 'visa'],
    sources: [PL_US_CHANGES_2025],
  },
];


// ------------------------------------------------------------------ costs (source's own currency, never converted)

const UW_TUITION_EXAMPLE: GuideCost = {
  id: 'uw-tuition-example',
  label: b('Tuition example: University of Warsaw, English-taught programmes (2026/2027)', 'Tuition উদাহরণ: University of Warsaw, English-taught programme (2026/2027)'),
  value: b('Per programme, not one national figure: e.g. International Relations EUR 4,300/year, Finance, International Investment and Accounting EUR 4,200/year, Global Management EUR 2,500 per semester. Check whether your programme is priced per year or per semester before comparing.', 'Programme অনুযায়ী, একক জাতীয় অঙ্ক নয়: যেমন International Relations বছরে EUR 4,300, Finance, International Investment and Accounting বছরে EUR 4,200, Global Management সেমিস্টারে EUR 2,500। তুলনার আগে দেখুন আপনার programme বছরে না সেমিস্টারে priced।'),
  status: 'verified',
  amount: { value: 4200, max: 5000, currency: 'EUR', period: 'year' },
  source: PL_UW_FEES_2026,
};
const WUT_TUITION_EXAMPLE: GuideCost = {
  id: 'wut-tuition-example',
  label: b('Tuition example: Warsaw University of Technology, non-EU (2026/2027, per semester)', 'Tuition উদাহরণ: Warsaw University of Technology, non-EU (2026/2027, প্রতি সেমিস্টার)'),
  value: b('WUT prices non-EU tuition per semester, not per year: B.Sc. Power Engineering EUR 2,340/semester, Environmental Engineering EUR 3,000/semester, Computer Science EUR 5,520/semester, Architecture EUR 6,830/semester; M.Sc. Computer Science EUR 6,450/semester, Architecture EUR 7,090/semester. Two semesters double these figures.', 'WUT non-EU tuition সেমিস্টার অনুযায়ী নেয়, বছরে নয়: B.Sc. Power Engineering সেমিস্টারে EUR 2,340, Environmental Engineering সেমিস্টারে EUR 3,000, Computer Science সেমিস্টারে EUR 5,520, Architecture সেমিস্টারে EUR 6,830; M.Sc. Computer Science সেমিস্টারে EUR 6,450, Architecture সেমিস্টারে EUR 7,090। দুই সেমিস্টারে এগুলো দ্বিগুণ।'),
  status: 'verified',
  amount: { value: 2340, max: 7090, currency: 'EUR', period: 'semester' },
  source: PL_WUT_BSC_OFFER,
};
const VISA_FEE_COST: GuideCost = {
  id: 'national-visa-fee',
  label: b('National (D) visa fee, New Delhi (from 1 January 2026)', 'National (D) visa fee, New Delhi (1 January 2026 থেকে)'),
  value: b('INR 21,120 (EUR 200 tariff), non-refundable; reconsideration the same. VFS service fee listed by VFS Poland-in-India (Mumbai centre) is INR 1,026 — budget INR 22,146 total and confirm your own centre charges the same in writing.', 'INR 21,120 (EUR 200 tariff), ফেরতযোগ্য নয়; reconsideration-ও একই। VFS Poland-in-India-র (Mumbai centre) তালিকায় service fee INR 1,026 — মোট INR 22,146 ধরুন এবং নিজের centre-এ একই charge লিখিতভাবে নিশ্চিত করুন।'),
  status: 'verified',
  amount: { value: 21120, currency: 'INR', period: 'one-time' },
  source: PL_MFA_INDIA_FEES,
};
const PERMIT_COST: GuideCost = {
  id: 'residence-permit-fee',
  label: b('Temporary residence permit for studies (MOS)', 'পড়ার temporary residence permit (MOS)'),
  value: b('Stamp duty PLN 340 + residence card PLN 100 (PLN 50 reduced for eligible students) = PLN 440, or PLN 390 with the reduction.', 'Stamp duty PLN 340 + residence card PLN 100 (যোগ্য student-দের PLN 50) = PLN 440, ছাড়ে PLN 390।'),
  status: 'verified',
  amount: { value: 390, max: 440, currency: 'PLN', period: 'one-time' },
  source: PL_STUDY_GOV_VISA,
};
const FIRST_YEAR: GuideCost = {
  id: 'first-year-estimate',
  label: b('First year in Poland — known vs unknown (estimate)', 'Poland-এ প্রথম বছর — জানা বনাম অজানা (estimate)'),
  value: b('First-year planning example, currencies kept separate (no conversion): UW International Relations tuition EUR 4,300/year, or WUT Computer Science B.Sc. EUR 11,040 for two semesters; Warsaw living (UW Welcome Point: shared flat/dormitory average PLN 1,600–2,500/month, food from PLN 700/month, dormitory PLN 480–1,100/month; UW Hall No. 6 in 2026/2027: double PLN 598/month, single PLN 655/month, reservation fee PLN 600) = PLN 19,200–30,000 for 12 months; visa INR 21,120 + VFS INR 1,026; residence permit PLN 440. Funds to document for the visa are different from spending: PLN 1,010 x months + rent + PLN 2,500 (12 months at dorm PLN 520–1,100 = PLN 20,860–27,820). Still unknown: insurance premium, apostille/translation fee, Indian X-3 fee, travel to India, flights, deposits — get each quoted in writing before paying; do not treat the PLN 1,010 floor as a living budget.', 'প্রথম বছরের পরিকল্পনার উদাহরণ, currency আলাদা (conversion নয়): UW International Relations tuition বছরে EUR 4,300, অথবা WUT Computer Science B.Sc. দুই সেমিস্টারে EUR 11,040; Warsaw-তে থাকা (UW Welcome Point: shared flat/dormitory গড়ে মাসে PLN 1,600–2,500, খাবার মাসে PLN 700 থেকে, dormitory মাসে PLN 480–1,100; 2026/2027-এ UW Hall No. 6: double মাসে PLN 598, single মাসে PLN 655, reservation fee PLN 600) = 12 মাসে PLN 19,200–30,000; visa INR 21,120 + VFS INR 1,026; residence permit PLN 440। Visa-তে document করার funds খরচের থেকে আলাদা: PLN 1,010 x মাস + ভাড়া + PLN 2,500 (dorm মাসে PLN 520–1,100 হলে 12 মাসে PLN 20,860–27,820)। এখনো অজানা: insurance premium, apostille/translation fee, Indian X-3 fee, India যাওয়া, বিমান, deposit — দেওয়ার আগে প্রতিটির লিখিত quote নিন; PLN 1,010 floor-কে থাকার বাজেট ভাববেন না।'),
  status: 'partly-verified',
  source: PL_UW_LIVING_COSTS,
};
const UNVERIFIED: GuideCost[] = [
  {
    id: 'agh-amu-tuition-not-itemized',
    label: b('AGH and Adam Mickiewicz University fees', 'AGH আর Adam Mickiewicz University-র fee'),
    value: b('AMU lists foreign-language full-time semester fees from PLN 1,900 to 4,000 by major (2026/2027). AGH publishes payment dates (first semester by 15 October for October start or 15 March for February/March start; later semesters 30 September / 15 March) but a complete English-taught non-EU fee for every AGH programme was not itemised on pages read. Before deposit ask AGH in writing: exact semester fee for my programme, and will you issue tuition-payment proof before the visa if your payment date is after arrival.', 'AMU foreign-language full-time সেমিস্টার fee major অনুযায়ী PLN 1,900 থেকে 4,000 তালিকাভুক্ত করে (2026/2027)। AGH payment-এর তারিখ প্রকাশ করে (প্রথম সেমিস্টার October শুরুতে 15 October বা February/March শুরুতে 15 March; পরের সেমিস্টার 30 September / 15 March) কিন্তু প্রতিটি AGH programme-এর সম্পূর্ণ English-taught non-EU fee পড়া page-এ ছিল না। Deposit-এর আগে AGH-কে লিখে জিজ্ঞাসা করুন: আমার programme-এর সঠিক সেমিস্টার fee কত, আর payment-এর তারিখ পৌঁছানোর পরে হলে visa-র আগে tuition-payment proof দেবেন কিনা।'),
    status: 'partly-verified',
    amount: { value: 1900, max: 4000, currency: 'PLN', period: 'semester' },
    source: PL_AMU_TUITION,
  },
];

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
            'The examples below — AGH University of Krakow, Adam Mickiewicz University (Poznań), Jagiellonian University, the University of Warsaw and Warsaw University of Technology — are listed alphabetically, not ordered by quality. All five are public universities, but tuition for foreign-language (mostly English-taught) programmes is still charged per programme, set in each institution’s own Rector’s ordinance — there is no single nationwide fee. Always check the exact programme on the institution’s own admissions page.',
            'নিচের উদাহরণ — AGH University of Krakow, Adam Mickiewicz University (Poznań), Jagiellonian University, University of Warsaw, আর Warsaw University of Technology — বর্ণানুক্রমে, মান অনুযায়ী নয়। পাঁচটিই public university, কিন্তু foreign-language (অধিকাংশ English-taught) programme-এর tuition এখনও প্রতি programme অনুযায়ী নেওয়া হয়, প্রতিটি institution-এর নিজের Rector-এর ordinance-এ ঠিক হয় — কোনো একক জাতীয় fee নেই। সবসময় প্রতিষ্ঠানের নিজের admissions page-এ সঠিক programme দেখুন।',
          ),
        ],
        [PL_AMU_TUITION],
      ),
      { embed: 'universities' as const },
    ],
  },
  { id: 'work', title: b('Working while studying', 'পড়ার সময় কাজ'), items: [work('work'), insurance('insurance')] },
  { id: 'visa', title: b('Visa and residence permit', 'Visa আর residence permit'), items: [visaRequired('visa-required'), visaProcess('visa-process'), funds('funds')] },
];

// ------------------------------------------------------------------ Bachelor's

const BACHELORS: DegreeGuide = {
  level: 'bachelors',
  card: b('HSC + NAWA recognition statement + entrance exam + B2 (IELTS 5.5 floor) · D visa in New Delhi, INR 21,120 · work without permit for full-time students at approved/not-banned universities', 'HSC + NAWA recognition statement + entrance exam + B2 (IELTS 5.5 floor) · New Delhi-তে D visa, INR 21,120 · approved/নিষেধাজ্ঞাহীন university-তে full-time student-দের permit ছাড়া কাজ'),
  intro: b(
    'Poland Bachelor route for a Bangladeshi student, in order: HSC + free NAWA recognition statement in SYRENA (start months early, it may take over 60 days) + university entrance exam for your field + B2 language proof (IELTS 5.5 is the legal floor, your university may ask more) + admission. Then the D-type student visa at the Embassy of Poland in New Delhi (e-Konsulat + VFS eform, in person, fee INR 21,120), with apostilled HSC, EUR 30,000 travel medical insurance and visa-checklist funds of PLN 1,010/month + rent + PLN 2,500 return. Tuition is per programme and watch the unit: University of Warsaw examples are per year (International Relations EUR 4,300/year), Warsaw University of Technology prices per semester (Computer Science EUR 5,520/semester). After arrival, apply via MOS for the residence permit (PLN 340 + PLN 100 card). Full-time students at approved or not-banned universities may work without a work permit; no weekly-hours cap is stated in the official exemption. Start with the first-steps FAQ below.',
    'Bangladeshi student-এর Poland Bachelor পথ, ক্রমে: HSC + SYRENA-তে বিনামূল্যে NAWA recognition statement (মাসখানেক আগে শুরু করুন, 60 দিনের বেশি লাগতে পারে) + field-এর university entrance exam + B2 ভাষার প্রমাণ (IELTS 5.5 আইনি floor, university বেশি চাইতে পারে) + ভর্তি। তারপর Embassy of Poland in New Delhi-তে D-type student visa (e-Konsulat + VFS eform, সশরীরে, fee INR 21,120), সঙ্গে apostille করা HSC, EUR 30,000 travel medical insurance আর visa-checklist funds মাসে PLN 1,010 + ভাড়া + ফেরার PLN 2,500। Tuition programme অনুযায়ী, unit খেয়াল করুন: University of Warsaw-র উদাহরণ বছরে (International Relations বছরে EUR 4,300), Warsaw University of Technology সেমিস্টারে নেয় (Computer Science সেমিস্টারে EUR 5,520)। পৌঁছানোর পর MOS-এ residence permit-এর আবেদন (PLN 340 + card PLN 100)। Approved বা নিষেধাজ্ঞাহীন university-তে full-time student permit ছাড়া কাজ করতে পারেন; অফিসিয়াল exemption-এ সাপ্তাহিক ঘণ্টার cap বলা নেই। নিচের first-steps FAQ দিয়ে শুরু করুন।',
  ),
  costs: { official: [UW_TUITION_EXAMPLE, WUT_TUITION_EXAMPLE, VISA_FEE_COST, PERMIT_COST], estimates: [FIRST_YEAR, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Most asked: requirements and HSC', 'সবচেয়ে বেশি জিজ্ঞাসা: শর্ত আর HSC'),
      items: [
        qa(
          'requirements',
          b('What do you need to study a Bachelor’s in Poland from Bangladesh?', 'Bangladesh থেকে Poland-এ Bachelor\'s পড়তে কী কী লাগে?'),
          [
            b(
              'Since 1 July 2025 (Act of 4 April 2025) a Bangladeshi Bachelor applicant needs four things together: (1) HSC with a NAWA individual recognition statement (SYRENA, free, may take over 60 days) because Bangladesh is outside EU/OECD/EFTA automatic recognition; (2) an entrance exam for the chosen field at the university; (3) B2 in the language of instruction from the official list — IELTS at least 5.5 or TOEFL iBT at least 72 for English, Polish B2 for Polish-taught study, and your university may ask more; (4) admission, then the D visa in New Delhi with apostilled HSC, insurance of at least EUR 30,000 and visa-checklist funds PLN 1,010/month + rent + PLN 2,500 return.',
              '1 July 2025 থেকে (4 April 2025 Act) Bangladeshi Bachelor আবেদনকারীর একসঙ্গে চারটি জিনিস লাগে: (১) HSC-র সঙ্গে NAWA individual recognition statement (SYRENA, বিনামূল্যে, 60 দিনের বেশি লাগতে পারে), কারণ Bangladesh EU/OECD/EFTA automatic recognition-এর বাইরে; (২) university-তে বাছা field-এর entrance exam; (৩) অফিসিয়াল তালিকা থেকে পড়ার ভাষায় B2 — English-এ IELTS অন্তত 5.5 বা TOEFL iBT অন্তত 72, Polish-মাধ্যমে Polish B2, আর university বেশি চাইতে পারে; (৪) ভর্তি, তারপর New Delhi-তে D visa, সঙ্গে apostille করা HSC, অন্তত EUR 30,000 insurance আর মাসে PLN 1,010 + ভাড়া + ফেরার PLN 2,500 (visa checklist)।',
            ),
            CHECK_UNI,
          ],
          [PL_US_CHANGES_2025, PL_NAWA_RECOGNITION],
          { status: 'verified' },
        ),
        qa(
          'hsc',
          b('Can you go straight into a Bachelor’s after HSC?', 'HSC শেষ করে কি সরাসরি Bachelor\'s-এ যাওয়া যায়?'),
          [
            b(
              'Yes, HSC is the right level to apply — but not by HSC alone and not automatically. You also need the NAWA recognition statement for your HSC, the university entrance exam for your field, and B2 language proof (IELTS 5.5 floor). No official HSC GPA-to-Polish-grade conversion table was found. University of Warsaw example for foreign-document holders: stage 1 converts matriculation results to points (threshold at least 50/100 to reach stage 2), stage 2 is the field entrance exam (100 points, threshold at least 50), final result is the average of both stages, at least 50 depending on field; application fee 100 PLN. So GPA alone promises nothing. What you do now: apply in SYRENA early, then ask your chosen university in writing: "For my programme, what entrance exam will I sit, what B2 score do you require, and by what date must my NAWA statement and apostilled HSC reach you?" Keep the written reply.',
              'হ্যাঁ, HSC-ই আবেদনের সঠিক level — কিন্তু শুধু HSC দিয়ে নয়, automatic-ও নয়। সঙ্গে লাগবে HSC-র NAWA recognition statement, field-এর university entrance exam, আর B2 ভাষার প্রমাণ (IELTS 5.5 floor)। অফিসিয়াল HSC GPA থেকে Polish grade conversion table পাওয়া যায়নি। University of Warsaw-র উদাহরণ, foreign-document ধারীদের জন্য: stage 1-এ matriculation ফল points-এ রূপান্তর (stage 2-তে যেতে অন্তত 50/100 threshold), stage 2 field-এর entrance exam (100 points, threshold অন্তত 50), চূড়ান্ত ফল দুই stage-এর গড়, field অনুযায়ী অন্তত 50; application fee 100 PLN। তাই শুধু GPA দিয়ে কিছুই নিশ্চিত নয়। আপনি এখন কী করবেন: আগেভাগে SYRENA-তে আবেদন করুন, তারপর বাছা university-কে লিখে জিজ্ঞাসা করুন: "আমার programme-এ কোন entrance exam দিতে হবে, B2 কত লাগবে, আর NAWA statement ও apostille করা HSC কত তারিখের মধ্যে পৌঁছাতে হবে?" লিখিত উত্তর রেখে দিন।',
            ),
          ],
          [PL_US_CHANGES_2025, PL_NAWA_RECOGNITION, PL_HCCH_APOSTILLE_BD, PL_UW_QUALIFICATION],
          { status: 'verified' },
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
          [
            b(
              'No national deadline — but dated examples exist. Warsaw University of Technology B.Sc. for classes starting 1 October 2027: IRK registration beginning of May 2027, deadline to create an application middle of July 2027, admission documents for qualified candidates middle of August 2027 (exact dates to be updated on its page — re-check from April 2027, planning estimate). University of Warsaw English-taught admission for 2026/2027 has closed; deadlines are per field inside its IRK system, application fee 85 PLN (100 PLN with entrance exam/interview). AGH Master application fee is 100 PLN per declared field. Safe timeline working backwards from an October start (estimate): NAWA SYRENA at least 3 months before the university document deadline (it may exceed 60 days), B2 test before application, tuition-payment proof + accommodation + funds before the visa, visa file at least 30 days before travel. Ask your university in writing for its exact registration, exam, document and tuition-proof dates for your intake before paying the application fee.',
              'জাতীয় deadline নেই — কিন্তু তারিখসহ উদাহরণ আছে। Warsaw University of Technology B.Sc., class শুরু 1 October 2027: IRK registration May 2027-এর শুরুতে, application তৈরির শেষ সময় July 2027-এর মাঝামাঝি, যোগ্য candidate-দের admission document August 2027-এর মাঝামাঝি (সঠিক তারিখ page-এ update হবে — April 2027 থেকে আবার দেখুন, পরিকল্পনার estimate)। University of Warsaw-র 2026/2027 English-taught ভর্তি বন্ধ; deadline IRK system-এ field অনুযায়ী, application fee 85 PLN (entrance exam/interview থাকলে 100 PLN)। AGH Master application fee প্রতি declared field 100 PLN। October শুরু ধরে পেছন থেকে নিরাপদ timeline (estimate): university document deadline-এর অন্তত 3 মাস আগে NAWA SYRENA (60 দিনের বেশি লাগতে পারে), আবেদনের আগে B2 test, visa-র আগে tuition-payment proof + accommodation + funds, যাত্রার অন্তত 30 দিন আগে visa file। Application fee দেওয়ার আগে university-কে লিখে আপনার intake-এর সঠিক registration, exam, document ও tuition-proof তারিখ জিজ্ঞাসা করুন।',
            ),
          ],
          [PL_WUT_ADMISSION_BSC_2027, PL_UW_FEES_2026, PL_AGH_FEES],
          { status: 'partly-verified' },
        ),
      ],
    },
    {
      id: 'language',
      title: b('Language requirements', 'ভাষার শর্ত'),
      items: [
        qa(
          'english',
          b('How much English do you need for an English-taught Bachelor’s?', 'English-taught Bachelor\'s-এ কত English লাগে?'),
          [
            b(
              'There is now a legal floor: B2 in the language of instruction, proven with a document on the 30 July 2025 official list — IELTS at least 5.5, TOEFL iBT at least 72, PTE Academic at least 59 for English; Polish B2 for Polish-taught study. Your university may require more: Warsaw University of Technology asks IELTS 6.0. Book only a listed test and confirm your programme figure in writing.',
              'এখন আইনি floor আছে: পড়ার ভাষায় B2, 30 July 2025 অফিসিয়াল তালিকার document দিয়ে — English-এ IELTS অন্তত 5.5, TOEFL iBT অন্তত 72, PTE Academic অন্তত 59; Polish-মাধ্যমে Polish B2। University বেশি চাইতে পারে: Warsaw University of Technology IELTS 6.0 চায়। শুধু তালিকার test বুক করুন আর programme-এর অঙ্ক লিখিতভাবে নিশ্চিত করুন।',
            ),
          ],
          [PL_WUT_ENGLISH, PL_AGH_FEES],
          { status: 'verified' },
        ),
      ],
    },
    {
      id: 'tuition',
      title: b('Tuition and scholarships', 'Tuition আর scholarship'),
      items: [
        qa(
          'tuition',
          b('How much is a Bachelor’s in Poland?', 'Poland-এ Bachelor\'s-এ খরচ কত?'),
          [
            b(
              'Set per institution and per programme; there is no single national fee. Watch the unit: Warsaw University of Technology prices per semester (2026/2027 non-EU B.Sc.: Power Engineering EUR 2,340/semester, Computer Science EUR 5,520/semester, Architecture EUR 6,830/semester), while University of Warsaw examples are per year (International Relations EUR 4,300/year). Advance payment: WUT requires proof of 1st-semester tuition payment, and you may also pay the 2nd semester (full year) in advance for visa purposes; the Polish checklist requires institution-issued proof of payment. AGH payment dates fall after the semester starts (15 October/15 March), so ask AGH/UW in writing before deposit whether they will issue visa tuition proof in advance and for one semester or a full year.',
              'Institution আর programme অনুযায়ী ঠিক হয়; একক জাতীয় fee নেই। Unit খেয়াল করুন: Warsaw University of Technology সেমিস্টারে নেয় (2026/2027 non-EU B.Sc.: Power Engineering সেমিস্টারে EUR 2,340, Computer Science সেমিস্টারে EUR 5,520, Architecture সেমিস্টারে EUR 6,830), University of Warsaw-র উদাহরণ বছরে (International Relations বছরে EUR 4,300)। আগাম payment: WUT 1st-semester tuition payment-এর প্রমাণ চায়, visa-র জন্য 2nd semester-ও (পুরো বছর) আগাম দেওয়া যায়; Polish checklist প্রতিষ্ঠানের দেওয়া payment proof চায়। AGH-র payment তারিখ সেমিস্টার শুরুর পরে (15 October/15 March), তাই deposit-এর আগে AGH/UW-কে লিখে জিজ্ঞাসা করুন visa-র tuition proof আগাম দেবে কিনা এবং এক সেমিস্টার না পুরো বছরের।',
            ),
            CHECK_UNI,
          ],
          [PL_WUT_BSC_OFFER, PL_UW_FEES_2026, PL_WUT_ADMISSION_BSC_2027, PL_AGH_PAYMENT_DATES],
          { status: 'verified' },
        ),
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
  card: b('A relevant Bachelor’s needed · Banach/Poland My First Choice 2026 both excluded Bangladesh · same D-type visa + residence permit process', 'সম্পর্কিত Bachelor\'s লাগে · Banach/Poland My First Choice 2026 দুটোতেই Bangladesh বাদ · একই D-type visa + residence permit process'),
  intro: b(
    'Poland Master route: a relevant Bachelor degree + NAWA recognition statement for your Bangladeshi diploma (SYRENA, free) + B2 language proof (IELTS 5.5 legal floor; Warsaw University of Technology asks IELTS 6.0) + admission, then the same D visa in New Delhi (INR 21,120) with apostilled diploma, EUR 30,000 insurance and visa-checklist funds PLN 1,010/month + rent + PLN 2,500. Do not budget on NAWA scholarships: Banach NAWA 2026 (36 countries, closed 8 May 2026) and Poland My First Choice 2026 (44 developed countries/territories, closed 29 May 2026) both excluded Bangladesh, and no 2027 call was found on 14 December 2026. Tuition examples: UW International Relations EUR 4,300/year; WUT M.Sc. Computer Science EUR 6,450/semester, Architecture EUR 7,090/semester. After graduating, a one-off 9-month job-seeking permit and work-permit exemption apply; the 2026 EU Blue Card salary floor is PLN 13,355.34/month gross.',
    'Poland Master পথ: সম্পর্কিত Bachelor degree + Bangladeshi diploma-র NAWA recognition statement (SYRENA, বিনামূল্যে) + B2 ভাষার প্রমাণ (IELTS 5.5 আইনি floor; Warsaw University of Technology IELTS 6.0 চায়) + ভর্তি, তারপর একই D visa New Delhi-তে (INR 21,120), সঙ্গে apostille করা diploma, EUR 30,000 insurance আর visa-checklist funds PLN 1,010/month + rent + PLN 2,500। NAWA scholarship ধরে বাজেট করবেন না: Banach NAWA 2026 (36 দেশ, বন্ধ 8 May 2026) আর Poland My First Choice 2026 (44 developed দেশ/অঞ্চল, বন্ধ 29 May 2026) দুটোতেই Bangladesh বাদ, আর 14 December 2026-এ 2027 call পাওয়া যায়নি। Tuition উদাহরণ: UW International Relations বছরে EUR 4,300; WUT M.Sc. Computer Science সেমিস্টারে EUR 6,450, Architecture সেমিস্টারে EUR 7,090। পড়া শেষে একবারের 9 মাসের job-seeking permit আর work-permit exemption; 2026 EU Blue Card বেতনের floor মাসে gross PLN 13,355.34।',
  ),
  costs: { official: [UW_TUITION_EXAMPLE, WUT_TUITION_EXAMPLE, VISA_FEE_COST, PERMIT_COST], estimates: [FIRST_YEAR, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'bachelor',
          b('What do you need for a Master’s in Poland?', 'Poland-এ Master\'s-এ কী লাগে?'),
          [
            b(
              'A relevant Bachelor’s degree (or equivalent) recognised by the institution, per each institution’s own admission process — Jagiellonian University’s own fees page states foreigners undertaking first-cycle, second-cycle, and long-cycle Master’s studies are required to pay tuition fees unless they qualify for a listed exemption (e.g. EU/EEA/Swiss citizenship, a Pole’s Card, certain residence-permit categories, or being a NAWA scholarship holder).',
              'Institution-এর স্বীকৃত একটি সম্পর্কিত Bachelor\'s degree (বা সমতুল্য), প্রতিটি institution-এর নিজের admission process অনুযায়ী — Jagiellonian University-র নিজের fees page বলে first-cycle, second-cycle, আর long-cycle Master\'s studies করা বিদেশিদের tuition fee দিতে হয়, যদি না তারা একটি তালিকাভুক্ত exemption-এর যোগ্য হন (যেমন EU/EEA/Swiss নাগরিকত্ব, একটি Pole\'s Card, নির্দিষ্ট residence-permit category, বা NAWA scholarship holder হওয়া)।',
            ),
          ],
          [PL_UJ_FEES],
          { status: 'verified' },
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
          [
            b(
              'Dated example: Warsaw University of Technology M.Sc. February intake — IRK registration opened 2 November 2026, deadline to create an application was 7 December 2026 (already passed on 14 December 2026), admission documents for qualified candidates by 20 January 2027, classes from 22 February 2027; application fee PLN 85 per programme. WUT requires proof of 1st-semester tuition, or the full year if needed for visa purposes. Jagiellonian application fee is 100 PLN per application; UW 85–100 PLN, deadlines per field in IRK. If you missed the WUT February deadline, ask WUT/your university in writing for the next intake dates (registration, document, tuition-proof) and whether late applications are accepted — do not pay an agent for a closed intake. Safe timeline (estimate): NAWA statement at least 3 months before the document deadline, visa file at least 30 days before travel.',
              'তারিখসহ উদাহরণ: Warsaw University of Technology M.Sc. February intake — IRK registration খুলেছিল 2 November 2026, application তৈরির শেষ তারিখ ছিল 7 December 2026 (14 December 2026-এ ইতিমধ্যে পেরিয়ে গেছে), যোগ্য candidate-দের admission document 20 January 2027-এর মধ্যে, class 22 February 2027 থেকে; application fee প্রতি programme PLN 85। WUT 1st-semester tuition-এর প্রমাণ চায়, visa-র জন্য লাগলে পুরো বছরের। Jagiellonian application fee প্রতি application 100 PLN; UW 85–100 PLN, deadline IRK-তে field অনুযায়ী। WUT February deadline মিস হলে WUT/university-কে লিখে পরের intake-এর তারিখ (registration, document, tuition-proof) ও late application নেবে কিনা জিজ্ঞাসা করুন — বন্ধ intake-এর জন্য agent-কে টাকা দেবেন না। নিরাপদ timeline (estimate): document deadline-এর অন্তত 3 মাস আগে NAWA statement, যাত্রার অন্তত 30 দিন আগে visa file।',
            ),
          ],
          [PL_WUT_ADMISSION_MSC_2027, PL_UJ_FEES, PL_UW_FEES_2026],
          { status: 'verified' },
        ),
      ],
    },
    {
      id: 'language',
      title: b('Language requirements', 'ভাষার শর্ত'),
      items: [
        qa(
          'english',
          b('How much IELTS do you need for a Master’s?', 'Master\'s-এ IELTS কত লাগে?'),
          [
            b(
              'Legal floor B2 (IELTS 5.5 / TOEFL iBT 72 on the official list); universities may set more — WUT asks IELTS 6.0. Confirm your programme in writing.',
              'আইনি floor B2 (অফিসিয়াল তালিকায় IELTS 5.5 / TOEFL iBT 72); university বেশি ঠিক করতে পারে — WUT IELTS 6.0 চায়। Programme লিখিতভাবে নিশ্চিত করুন।',
            ),
          ],
          [PL_WUT_ENGLISH],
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
          b('How much is a Master’s in Poland?', 'Poland-এ Master\'s-এ খরচ কত?'),
          [
            b(
              'Set per institution and per programme, and check the unit: WUT M.Sc. Computer Science EUR 6,450/semester and Architecture EUR 7,090/semester (2026/2027), while UW International Relations is EUR 4,300/year. Banach NAWA would cover tuition plus PLN 2,500/month, but its 2026 call excluded Bangladesh.',
              'Institution আর programme অনুযায়ী ঠিক হয়, unit দেখুন: WUT M.Sc. Computer Science সেমিস্টারে EUR 6,450 আর Architecture সেমিস্টারে EUR 7,090 (2026/2027), UW International Relations বছরে EUR 4,300। Banach NAWA tuition + মাসে PLN 2,500 দিত, কিন্তু 2026 call-এ Bangladesh বাদ ছিল।',
            ),
            CHECK_UNI,
          ],
          [PL_UW_FEES_2026, PL_NAWA_BANACH],
          { status: 'verified' },
        ),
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
  card: b('A relevant Master’s needed, admission to a doctoral school · same D-type visa + residence permit process as other degrees · doctoral students exempt from work permit', 'সম্পর্কিত Master\'s লাগে, একটি doctoral school-এ ভর্তি · অন্য degree-র মতোই একই D-type visa + residence permit process · doctoral student-রা work permit থেকে exempt'),
  intro: b(
    'A PhD in Poland means admission to a doctoral school, usually with a relevant Master degree; exact selection (interview, supervisor, grades) is set by each doctoral school, not nationally. Doctoral schools charge no tuition, including for international candidates, and doctoral candidates without a doctorate generally receive a doctoral scholarship under Polish law — confirm the amount and conditions with your doctoral school in writing, as no single current amount was verified here. Doctoral students are work-permit exempt. The visa route is the same D visa in New Delhi (INR 21,120), then a MOS residence permit after arrival.',
    'Poland-এ PhD মানে doctoral school-এ ভর্তি, সাধারণত সম্পর্কিত Master degree সহ; সঠিক selection (interview, supervisor, grade) প্রতিটি doctoral school ঠিক করে, জাতীয়ভাবে নয়। Doctoral school-এ tuition নেই, international candidate-দের জন্যও, আর doctorate না থাকা doctoral candidate-রা সাধারণত Polish আইনে doctoral scholarship পান — অঙ্ক ও শর্ত doctoral school-এর কাছে লিখিতভাবে নিশ্চিত করুন, এখানে একক বর্তমান অঙ্ক যাচাই হয়নি। Doctoral student-রা work-permit exempt। Visa পথ একই: New Delhi-তে D visa (INR 21,120), তারপর পৌঁছে MOS residence permit।',
  ),
  costs: { official: [VISA_FEE_COST, PERMIT_COST], estimates: [FIRST_YEAR, ...UNVERIFIED] },
  sections: [
    {
      id: 'eligibility',
      title: b('Who can apply', 'কারা আবেদন করতে পারেন'),
      items: [
        qa(
          'position',
          b('How do you get a PhD in Poland?', 'Poland-এ কীভাবে PhD পাওয়া যায়?'),
          [
            b(
              'Not verified yet as general nationwide rules: apply directly to a doctoral school at your chosen Polish university, with a relevant Master’s degree. Exact requirements (interview, minimum grades, supervisor acceptance) are set at university or doctoral-school level, not nationally, and were not itemized in detail on the official pages read for this guide. The visa and residence-permit process (national visa, then Voivodeship-Office temporary residence permit) and the work-permit exemption for doctoral students apply the same way regardless of subject.',
              'সাধারণ জাতীয় নিয়ম হিসেবে এখনো যাচাই হয়নি: আপনার বাছা Polish university-র একটি doctoral school-এ সরাসরি আবেদন করুন, একটি সম্পর্কিত Master\'s degree সহ। সঠিক শর্ত (interview, ন্যূনতম grade, supervisor-এর গ্রহণ) জাতীয়ভাবে না, university বা doctoral-school level-এ ঠিক হয়, আর এই guide-এর জন্য পড়া official page-এ বিস্তারিতভাবে তালিকাভুক্ত হয়নি। Visa আর residence-permit process (national visa, তারপর Voivodeship-Office temporary residence permit) আর doctoral student-দের জন্য work-permit exemption subject নির্বিশেষে একইভাবে প্রযোজ্য।',
            ),
            CHECK_UNI,
          ],
          [PL_UDSC_WORK_STUDENT],
          { status: 'not-verified' },
        ),
      ],
    },
    {
      id: 'language',
      title: b('Language requirements', 'ভাষার শর্ত'),
      items: [
        qa(
          'english',
          b('How much IELTS do you need for a PhD?', 'PhD-তে IELTS কত লাগে?'),
          [
            b(
              'Not verified yet as a single general rule: each doctoral school or supervisor sets its own language expectations, which were not itemized nationally on the pages read for this guide.',
              'সাধারণ নিয়ম হিসেবে এখনো যাচাই হয়নি: প্রতিটি doctoral school বা supervisor নিজের ভাষার প্রত্যাশা দেয়, যা এই guide-এর জন্য পড়া page-এ জাতীয়ভাবে তালিকাভুক্ত হয়নি।',
            ),
          ],
          [PL_WUT_ENGLISH],
          { status: 'not-verified' },
        ),
      ],
    },
    ...commonTail(),
    { id: 'after', title: b('After your studies', 'পড়া শেষে'), items: [after('after')] },
  ],
};

// ------------------------------------------------------------------ the country

export const PL_GUIDE: CountryGuide = {
  code: 'PL',
  checkedAt: PL_READ,
  sourcesPerSection: true,
  intro: b(
    'Poland has no embassy in Dhaka: Bangladeshi students apply for the D-type student visa at the Embassy of Poland in New Delhi (e-Konsulat + VFS eform, in person, fee INR 21,120 + VFS INR 1,026, plan 30 days for the decision). Short-stay Schengen visas moved to the Netherlands Embassy in Dhaka on 1 May 2026 — that is not a study route. Since 1 July 2025 admission needs, together: NAWA recognition statement for your HSC/diploma (SYRENA, free, may exceed 60 days), a university entrance exam for Bachelor entry, and B2 language proof (IELTS 5.5 legal floor; WUT asks 6.0), plus apostilled certificates (Bangladesh Hague Apostille in force since 30 March 2025). Visa funds to document: PLN 1,010/month + rent + PLN 2,500 return (checklist formula); insurance at least EUR 30,000. Tuition is per programme — mind the unit: UW International Relations EUR 4,300/year, WUT Computer Science EUR 5,520/semester. Banach NAWA and Poland My First Choice 2026 both excluded Bangladesh. After arrival, MOS residence permit (PLN 340 + PLN 100); full-time students at approved/not-banned universities work without a permit; graduates get a one-off 9-month job-seeking permit. Start with the first-steps FAQ.',
    'Dhaka-তে Poland-এর embassy নেই: Bangladeshi student-রা D-type student visa-র আবেদন করেন Embassy of Poland in New Delhi-তে (e-Konsulat + VFS eform, সশরীরে, fee INR 21,120 + VFS INR 1,026, সিদ্ধান্তে 30 দিন ধরুন)। Short-stay Schengen visa 1 May 2026 থেকে Dhaka-তে Netherlands Embassy-তে গেছে — ওটা পড়ার পথ নয়। 1 July 2025 থেকে ভর্তিতে একসঙ্গে লাগে: HSC/diploma-র NAWA recognition statement (SYRENA, বিনামূল্যে, 60 দিনের বেশি লাগতে পারে), Bachelor প্রবেশে university entrance exam, আর B2 ভাষার প্রমাণ (IELTS 5.5 আইনি floor; WUT 6.0 চায়), সঙ্গে apostille করা certificate (Bangladesh Hague Apostille 30 March 2025 থেকে কার্যকর)। Visa funds: মাসে PLN 1,010 + ভাড়া + ফেরার PLN 2,500 (checklist); insurance অন্তত EUR 30,000। Tuition programme অনুযায়ী — unit খেয়াল করুন: UW International Relations বছরে EUR 4,300, WUT Computer Science সেমিস্টারে EUR 5,520। Banach NAWA আর Poland My First Choice 2026 দুটোতেই Bangladesh বাদ। পৌঁছানোর পর MOS residence permit (PLN 340 + PLN 100); approved/নিষেধাজ্ঞাহীন university-তে full-time student permit ছাড়া কাজ; graduate-দের একবারের 9 মাসের job-seeking permit। First-steps FAQ দিয়ে শুরু করুন।',
  ),
  overview: [
    qa(
      'mistakes',
      b('Which mistakes should you avoid?', 'কোন ভুলগুলো এড়াবেন?'),
      [b('Points from the official sources:', 'Official source থেকে:')],
      [PL_UDSC_WORK_STUDENT, PL_MOS_WORK_WITHOUT_PERMIT, PL_NAWA_BANACH],
      {
        kind: 'guidance',
        list: [
          b('Assuming a short-stay Schengen "C"-type visa lets you study in Poland — you need the long-term national "D"-type visa instead.', 'ধরে নেওয়া যে একটি short-stay Schengen "C"-type visa Poland-এ পড়ার অনুমতি দেয় — এর বদলে আপনার দীর্ঘমেয়াদী national "D"-type visa লাগে।'),
          b('Assuming any full-time student can work without a work permit, with no conditions — current rules (from 2025–2026) condition this on your university being approved by, or not prohibited by, the Ministry of Interior for admitting foreigners.', 'ধরে নেওয়া যে কোনো শর্ত ছাড়া কোনো full-time student work permit ছাড়াই কাজ করতে পারে — বর্তমান নিয়ম (2025–2026 থেকে) এটা শর্ত করে যে আপনার university Ministry of Interior-এর approved, বা নিষিদ্ধ না হওয়া, হতে হবে।'),
          b('Assuming NAWA’s Banach NAWA Programme covers Bangladesh because it funds many developing countries broadly — the Programme names its 36 eligible countries exhaustively, and Bangladesh was not found among them.', 'ধরে নেওয়া যে NAWA-র Banach NAWA Programme Bangladesh কভার করে কারণ এটা বিস্তৃতভাবে অনেক developing country-র fund দেয় — Programme তার 36টি যোগ্য দেশ সম্পূর্ণভাবে নাম দেয়, আর তাদের মধ্যে Bangladesh পাওয়া যায়নি।'),
          b('Forgetting to apply for the temporary residence permit before your visa expires — it must be filed while you are still legally resident under the visa.', 'Visa-র মেয়াদ শেষ হওয়ার আগে temporary residence permit-এর আবেদন করতে ভুলে যাওয়া — visa-র অধীনে আইনগতভাবে থাকতে থাকতেই এটা জমা দিতে হবে।'),
          b('Assuming all Polish public universities charge the same tuition — each institution sets its own fee per programme in its own Rector’s ordinance.', 'ধরে নেওয়া যে সব Polish public university একই tuition নেয় — প্রতিটি institution নিজের Rector-এর ordinance-এ প্রতি programme অনুযায়ী নিজস্ব fee ঠিক করে।'),
          b('Reading a per-semester fee as per year — WUT Computer Science EUR 5,520 is per semester, so EUR 11,040 for two semesters.', 'সেমিস্টারের fee-কে বছরের ভাবা — WUT Computer Science EUR 5,520 সেমিস্টারে, তাই দুই সেমিস্টারে EUR 11,040।'),
          b('Applying for a Schengen (C) visa in Dhaka to study — since 1 May 2026 that Dhaka/Netherlands route is short-stay only; study needs the D visa in New Delhi.', 'পড়তে Dhaka-তে Schengen (C) visa-র আবেদন — 1 May 2026 থেকে ওই Dhaka/Netherlands পথ শুধু short-stay; পড়তে New Delhi-তে D visa লাগে।'),
          b('Showing only a Bangladeshi bank balance certificate for the visa — the checklist bank clause requires a bank in Poland/EU/EFTA-EEA/Switzerland; use the closed proof list (any-country credit-card limit, traveller\'s cheque, scholarship, or notarised sponsor + salary certificate).', 'Visa-তে শুধু Bangladeshi bank balance certificate দেখানো — checklist-এর bank শর্তে Poland/EU/EFTA-EEA/Switzerland-এর bank লাগে; বন্ধ proof তালিকা ব্যবহার করুন (যেকোনো দেশের credit-card limit, traveller\'s cheque, scholarship, বা notarised sponsor + salary certificate)।'),
          b('Buying India tickets before the Indian X-3 double-entry visa and Polish appointment confirmation are in hand, or using a transit visa which needs a third-country visa already.', 'Indian X-3 double-entry visa ও Polish appointment confirmation হাতে পাওয়ার আগে India-র ticket কেনা, বা transit visa ব্যবহার যাতে আগে থেকেই third-country visa লাগে।'),
          b('Starting NAWA recognition late — it is free in SYRENA but may take over 60 days, and admission/visa wait for it.', 'NAWA recognition দেরিতে শুরু — SYRENA-তে বিনামূল্যে কিন্তু 60 দিনের বেশি লাগতে পারে, আর ভর্তি/visa এর জন্য অপেক্ষা করে।'),
        ],
      },
    ),
  ],
  faqs: [
    qa('first-steps', b('What are your first 3 steps?', 'আপনার প্রথম ৩ পদক্ষেপ কী?'), [
      b('Step 1 (months early): apply in SYRENA for the NAWA recognition statement for your HSC (Bachelor) or diploma (Master) — free, may exceed 60 days — and book a listed B2 test (IELTS 5.5 floor; check if your university wants 6.0). Step 2: apply to the university, sit its entrance exam (Bachelor), get apostille on your certificate, and confirm in writing tuition unit (semester/year), advance payment, dormitory price and deadlines. Step 3: e-Konsulat + VFS eform for the D visa in New Delhi (INR 21,120 + VFS INR 1,026), with EUR 30,000 insurance, accommodation proof with monthly fee, tuition-payment proof and funds PLN 1,010/month + rent + PLN 2,500; then Indian X-3 double-entry visa with the Polish appointment confirmation + admission letter, and only then buy tickets. Plan 30 days for the Polish decision.', 'ধাপ ১ (মাসখানেক আগে): HSC (Bachelor) বা diploma-র (Master) NAWA recognition statement-এর জন্য SYRENA-তে আবেদন করুন — বিনামূল্যে, 60 দিনের বেশি লাগতে পারে — আর তালিকার B2 test বুক করুন (IELTS 5.5 floor; university 6.0 চায় কিনা দেখুন)। ধাপ ২: university-তে আবেদন, entrance exam (Bachelor), certificate-এ apostille, আর লিখিতভাবে নিশ্চিত করুন tuition-এর unit (semester/year), আগাম payment, dormitory-র দাম ও deadline। ধাপ ৩: New Delhi-তে D visa-র জন্য e-Konsulat + VFS eform (INR 21,120 + VFS INR 1,026), সঙ্গে EUR 30,000 insurance, মাসিক fee-সহ accommodation proof, tuition-payment proof আর funds মাসে PLN 1,010 + ভাড়া + ফেরার PLN 2,500; তারপর Polish appointment confirmation + admission letter দিয়ে Indian X-3 double-entry visa, তারপরই ticket। Polish সিদ্ধান্তে 30 দিন ধরুন।'),
    ], [PL_NAWA_RECOGNITION, PL_US_CHANGES_2025, PL_MFA_INDIA_D_VISA, PL_MFA_INDIA_STUDY_CHECKLIST, PL_HCI_DHAKA_X3], { kind: 'guidance' }),
    qa('family', b('Can you bring your spouse or children?', 'স্বামী/স্ত্রী বা সন্তান আনা যায় কি?'), [
      b('Not automatically on a student permit. Family reunification (Art. 159) needs the sponsor in Poland on a qualifying basis — for example at least 2 years on consecutive temporary residence permits including a permit of at least 1 year immediately before, or an EU Blue Card/researcher permit — plus stable income (PLN 823/month per person), health insurance and assured housing, and a marriage recognised under Polish law. A first-year student should not plan on family joining immediately; ask the Voivodeship Office in writing which basis would apply to your case and when.', 'Student permit-এ automatic নয়। Family reunification-এ (Art. 159) Poland-এ থাকা sponsor-এর qualifying basis লাগে — যেমন অন্তত 2 বছর পরপর temporary residence permit, যার মধ্যে ঠিক আগেরটি অন্তত 1 বছরের, অথবা EU Blue Card/researcher permit — সঙ্গে স্থিতিশীল আয় (জনপ্রতি মাসে PLN 823), health insurance, নিশ্চিত বাসা, আর Polish আইনে স্বীকৃত বিয়ে। প্রথম বর্ষের student-এর পরিবার সঙ্গে সঙ্গে আসার পরিকল্পনা করা উচিত নয়; Voivodeship Office-কে লিখে জিজ্ঞাসা করুন আপনার ক্ষেত্রে কোন basis কবে প্রযোজ্য হবে।'),
    ], [PL_MOS_FAMILY], { status: 'partly-verified' }),
    qa('requirements', b('What do you need to study a Bachelor’s in Poland from Bangladesh?', 'Bangladesh থেকে Poland-এ Bachelor\'s পড়তে কী কী লাগে?'), [b('HSC + NAWA recognition statement (SYRENA, free) + university entrance exam + B2 language proof (IELTS 5.5 floor) + admission, then D visa in New Delhi with apostilled HSC, EUR 30,000 insurance and visa-checklist funds PLN 1,010/month + rent + PLN 2,500.', 'HSC + NAWA recognition statement (SYRENA, বিনামূল্যে) + university entrance exam + B2 ভাষার প্রমাণ (IELTS 5.5 floor) + ভর্তি, তারপর New Delhi-তে D visa, সঙ্গে apostille করা HSC, EUR 30,000 insurance আর visa-checklist funds PLN 1,010/month + rent + PLN 2,500।')], [PL_US_CHANGES_2025, PL_NAWA_RECOGNITION], { status: 'verified' }),
    qa('hsc', b('Can you go straight into a Bachelor’s after HSC?', 'HSC শেষ করে কি সরাসরি Bachelor\'s-এ যাওয়া যায়?'), [b('Yes, HSC is the entry level — with NAWA statement, entrance exam and B2 proof together. No official GPA conversion table was found; ask your university in writing what exam, B2 score and NAWA/apostille deadline apply to your programme.', 'হ্যাঁ, HSC-ই প্রবেশের level — সঙ্গে NAWA statement, entrance exam আর B2 প্রমাণ একসঙ্গে। অফিসিয়াল GPA conversion table পাওয়া যায়নি; university-কে লিখে জিজ্ঞাসা করুন আপনার programme-এ কোন exam, B2 কত, আর NAWA/apostille-এর শেষ তারিখ কবে।')], [PL_US_CHANGES_2025, PL_NAWA_RECOGNITION], { status: 'verified' }),
    qa('cost', b('How much does it cost to study in Poland?', 'Poland-এ পড়াশোনার খরচ কত?'), [b('Per programme, and check the unit: UW International Relations EUR 4,300/year; WUT Computer Science EUR 5,520/semester (EUR 11,040 for two semesters); visa INR 21,120; residence permit PLN 440. Warsaw living example (UW): PLN 1,600–2,500/month shared/dormitory, i.e. PLN 19,200–30,000/year; visa INR 21,120 + VFS INR 1,026; permit PLN 440. See the first-year cost entry for what is still unknown.', 'Programme অনুযায়ী, unit দেখুন: UW International Relations বছরে EUR 4,300; WUT Computer Science সেমিস্টারে EUR 5,520 (দুই সেমিস্টারে EUR 11,040); visa INR 21,120; residence permit PLN 440। Warsaw-তে থাকার উদাহরণ (UW): shared/dormitory মাসে PLN 1,600–2,500, অর্থাৎ বছরে PLN 19,200–30,000; visa INR 21,120 + VFS INR 1,026; permit PLN 440। এখনো অজানা কী, প্রথম বছরের খরচের entry দেখুন।')], [PL_WUT_BSC_OFFER, PL_UW_FEES_2026, PL_MFA_INDIA_FEES, PL_UW_LIVING_COSTS], { status: 'partly-verified' }),
    qa('ielts', b('How much IELTS do you need for Poland?', 'Poland-এ IELTS কত লাগে?'), [b('Legal floor IELTS 5.5 (B2, official list; TOEFL iBT 72, PTE Academic 59 also listed). Universities may ask more — WUT asks IELTS 6.0. Polish-taught study needs Polish B2.', 'আইনি floor IELTS 5.5 (B2, অফিসিয়াল তালিকা; TOEFL iBT 72, PTE Academic 59-ও তালিকায়)। University বেশি চাইতে পারে — WUT IELTS 6.0 চায়। Polish-মাধ্যমে Polish B2 লাগে।')], [PL_US_CHANGES_2025, PL_WUT_ENGLISH], { status: 'verified' }),
    qa('visa', b('What do you need for the visa and residence permit?', 'Visa আর residence permit-এর জন্য কী কী লাগে?'), [b('D visa in New Delhi (INR 21,120 + VFS INR 1,026): admission certificate, tuition-payment proof, accommodation proof with monthly fee, apostilled HSC/diploma, NAWA statement, B2 certificate, EUR 30,000 insurance, funds PLN 1,010/month + rent + PLN 2,500 by the closed proof list, one-way flight reservation only. Travel to India on an Indian X-3 double-entry visa (Polish appointment confirmation + admission letter). Plan 30 days for the decision. After arrival, MOS residence permit online (PLN 340 + PLN 100 card), fingerprints in person.', 'New Delhi-তে D visa (INR 21,120 + VFS INR 1,026): admission certificate, tuition-payment proof, মাসিক fee-সহ accommodation proof, apostille করা HSC/diploma, NAWA statement, B2 certificate, EUR 30,000 insurance, বন্ধ proof তালিকায় funds মাসে PLN 1,010 + ভাড়া + ফেরার PLN 2,500, শুধু one-way flight reservation। India যাওয়া Indian X-3 double-entry visa-তে (Polish appointment confirmation + admission letter)। সিদ্ধান্তে 30 দিন ধরুন। পৌঁছানোর পর MOS-এ অনলাইনে residence permit (PLN 340 + card PLN 100), fingerprint সশরীরে।')], [PL_MFA_INDIA_D_VISA, PL_MFA_INDIA_FEES, PL_STUDY_GOV_VISA, PL_MFA_INDIA_STUDY_CHECKLIST, PL_HCI_DHAKA_X3]),
    qa('work', b('Can you work while studying in Poland?', 'Poland-এ পড়ার পাশাপাশি কাজ করা যায়?'), [b('You may work without a separate work permit while on a study visa or residence permit for studies, but current rules condition this on being a full-time student at a university approved by, or not prohibited by, the Ministry of Interior for admitting foreigners — public universities are not subject to that approval requirement. No weekly-hours cap is stated in the official exemption; studies must remain your main priority and losing student status ends stay and work.', 'আপনি একটি study visa বা পড়াশোনার জন্য residence permit-এ থাকলে আলাদা work permit ছাড়াই কাজ করতে পারেন, কিন্তু বর্তমান নিয়ম এটা শর্ত করে যে আপনাকে Ministry of Interior-এর approved, বা নিষিদ্ধ না হওয়া, একটি university-তে full-time student হতে হবে — public university সেই approval শর্তের অধীনে পড়ে না। অফিসিয়াল exemption-এ সাপ্তাহিক ঘণ্টার cap বলা নেই; পড়াশোনাই প্রধান থাকতে হবে, student status হারালে থাকা ও কাজ শেষ।')], [PL_UDSC_WORK_STUDENT, PL_MOS_WORK_WITHOUT_PERMIT], { status: 'partly-verified' }),
    qa('scholarships', b('Can you get a scholarship?', 'Scholarship পাওয়া যায় কি?'), [b('Banach NAWA 2026 (36 countries, closed 8 May 2026) and Poland My First Choice 2026 (44 developed countries/territories, closed 29 May 2026) both excluded Bangladesh; no 2027 call was found on 14 December 2026. Check the next official announcement itself.', 'Banach NAWA 2026 (36 দেশ, বন্ধ 8 May 2026) আর Poland My First Choice 2026 (44 developed দেশ/অঞ্চল, বন্ধ 29 May 2026) দুটোতেই Bangladesh বাদ; 14 December 2026-এ 2027 call পাওয়া যায়নি। পরের অফিসিয়াল announcement নিজে দেখুন।')], [PL_NAWA_BANACH_2026, PL_NAWA_PMFC_2026], { status: 'verified' }),
    qa('after', b('Can you stay in Poland after graduating?', 'পড়া শেষে Poland-এ থাকা যায়?'), [b('Yes: graduates of full-time Polish university studies are exempt from the work-permit requirement, and may apply once, for 9 months, for a temporary residence permit to seek employment or start a business — but a residence permit is still required, applied for directly after graduation with the Voivodeship Governor.', 'হ্যাঁ: Polish full-time university studies-এর গ্র্যাজুয়েটরা work-permit শর্ত থেকে exempt, আর একবার, 9 মাসের জন্য, কাজ খোঁজা বা ব্যবসা শুরু করার জন্য একটি temporary residence permit-এর আবেদন করতে পারেন — কিন্তু একটি residence permit এখনও লাগে, গ্র্যাজুয়েশনের পরপরই Voivodeship Governor-এর কাছে আবেদন করতে হয়।')], [PL_UDSC_GRADUATE_PERMIT]),
    qa('funds', b('How much money do you need to show?', 'কত টাকা দেখাতে হয়?'), [b('Visa file: PLN 1,010 x months of intended stay + accommodation cost + PLN 2,500 return (12 months at dorm PLN 520–1,100 = PLN 20,860–27,820), by the closed proof list — a Bangladeshi bank certificate alone fails the bank-location clause; credit-card-limit certificate from any country, traveller\'s cheque, PL/EU/EFTA/Swiss bank certificate, scholarship, or notarised sponsor letter + salary certificate. The smaller entry floor (PLN 1,270 + PLN 2,500) is not enough for the checklist. Residence permit: over PLN 1,010/month after housing, or PLN 823 per person. Tuition separate.', 'Visa file: PLN 1,010 x পরিকল্পিত থাকার মাস + accommodation খরচ + ফেরার PLN 2,500 (dorm মাসে PLN 520–1,100 হলে 12 মাসে PLN 20,860–27,820), বন্ধ proof তালিকায় — শুধু Bangladeshi bank certificate bank-location শর্তে ব্যর্থ; যেকোনো দেশের credit-card-limit certificate, traveller\'s cheque, PL/EU/EFTA/Swiss bank certificate, scholarship, বা notarised sponsor letter + salary certificate। ছোট entry floor (PLN 1,270 + PLN 2,500) checklist-এর জন্য যথেষ্ট নয়। Residence permit: বাসা বাদে মাসে PLN 1,010-এর বেশি, বা জনপ্রতি PLN 823। Tuition আলাদা।')], [PL_MFA_INDIA_STUDY_CHECKLIST, PL_MFA_QATAR_FUNDS], { status: 'partly-verified' }),
    qa('documents', b('Which documents are needed?', 'কী কী documents লাগে?'), [b('Passport, e-Konsulat + VFS forms, admission certificate, NAWA recognition statement, apostilled HSC/diploma, B2 certificate, EUR 30,000 insurance, funds proof; after arrival the MOS residence-permit application.', 'Passport, e-Konsulat + VFS form, admission certificate, NAWA recognition statement, apostille করা HSC/diploma, B2 certificate, EUR 30,000 insurance, funds-এর প্রমাণ; পৌঁছানোর পর MOS residence-permit আবেদন।')], [PL_MFA_INDIA_D_VISA, PL_NAWA_RECOGNITION, PL_HCCH_APOSTILLE_BD]),
    qa('masters', b('What do you need for a Master’s?', 'Master\'s-এ কী লাগে?'), [b('Relevant Bachelor degree + NAWA statement for the diploma + B2 proof (IELTS 5.5 floor, WUT 6.0) + admission, then D visa in New Delhi. Banach/Poland My First Choice 2026 excluded Bangladesh.', 'সম্পর্কিত Bachelor degree + diploma-র NAWA statement + B2 প্রমাণ (IELTS 5.5 floor, WUT 6.0) + ভর্তি, তারপর New Delhi-তে D visa। Banach/Poland My First Choice 2026-এ Bangladesh বাদ ছিল।')], [PL_NAWA_BANACH_2026, PL_US_CHANGES_2025]),
    qa('phd', b('What do you need for a PhD?', 'PhD-তে কী লাগে?'), [b('Admission to a doctoral school, usually with a relevant Master degree; selection rules are per doctoral school. Doctoral schools are tuition-free including for internationals, with a doctoral scholarship generally payable — confirm amount/conditions in writing.', 'Doctoral school-এ ভর্তি, সাধারণত সম্পর্কিত Master degree সহ; selection নিয়ম প্রতি doctoral school অনুযায়ী। Doctoral school-এ tuition নেই, international-দের জন্যও, সাধারণত doctoral scholarship মেলে — অঙ্ক/শর্ত লিখিতভাবে নিশ্চিত করুন।')], [PL_STUDY_GOV_TUITION], { status: 'partly-verified' }),
    qa('universities', b('Which universities are there?', 'কোন কোন university আছে?'), [b('Examples on each degree page — AGH University of Krakow, Adam Mickiewicz University (Poznań), Jagiellonian University, the University of Warsaw and Warsaw University of Technology — are listed alphabetically, not ordered by quality.', 'প্রতিটি degree page-এ উদাহরণ — AGH University of Krakow, Adam Mickiewicz University (Poznań), Jagiellonian University, University of Warsaw, আর Warsaw University of Technology — বর্ণানুক্রমে, মান অনুযায়ী সাজানো নয়।')], [PL_AMU_TUITION]),
    qa('bangladesh', b('What should a Bangladeshi student know?', 'Bangladesh-এর student-দের কী জানা দরকার?'), [b('Verified for Bangladesh: no Polish embassy in Dhaka; D study visa in New Delhi (INR 21,120), Schengen C in Dhaka via Netherlands Embassy since 1 May 2026; NAWA statement + entrance exam + B2 needed; apostille in force since 30 March 2025; Banach/Poland My First Choice 2026 excluded Bangladesh. Also verified: VFS service fee INR 1,026 (Mumbai centre page; confirm your centre), Indian X-3 double-entry route to submit in India, visa funds PLN 1,010/month + rent + PLN 2,500 by closed proof list, UW Warsaw living PLN 1,600–2,500/month example. Still get in writing before paying: X-3 fee/stay, insurance premium, apostille fee, your university discount and exact intake dates.', 'Bangladesh-এর জন্য যাচাই করা: Dhaka-তে Polish embassy নেই; D study visa New Delhi-তে (INR 21,120), Schengen C 1 May 2026 থেকে Dhaka-তে Netherlands Embassy দিয়ে; NAWA statement + entrance exam + B2 লাগে; apostille 30 March 2025 থেকে কার্যকর; Banach/Poland My First Choice 2026-এ Bangladesh বাদ। আরও যাচাই: VFS service fee INR 1,026 (Mumbai centre page; নিজের centre নিশ্চিত করুন), India-তে জমা দিতে Indian X-3 double-entry পথ, visa funds মাসে PLN 1,010 + ভাড়া + ফেরার PLN 2,500 বন্ধ proof তালিকায়, UW Warsaw-তে থাকা মাসে PLN 1,600–2,500 উদাহরণ। দেওয়ার আগে তবু লিখিতভাবে নিন: X-3 fee/থাকার মেয়াদ, insurance premium, apostille fee, university discount ও সঠিক intake তারিখ।')], [PL_MFA_INDIA_D_VISA, PL_MFA_INDIA_SCHENGEN_BD, PL_NAWA_BANACH_2026, PL_HCI_DHAKA_X3, PL_MFA_INDIA_STUDY_CHECKLIST], { status: 'partly-verified' }),
  ],
  life: [
    qa('arrival', b('What happens when you arrive?', 'পৌঁছানোর পর কী হয়?'), [b('Apply via MOS online for the temporary residence permit while legally staying (university annex e-signed first, your trusted signature, then fingerprints/original passport in person at the Voivodeship Office). First permit normally 15 months; fees PLN 340 + PLN 100 card (PLN 50 reduced if eligible). Keep health insurance and funds above PLN 1,010/month after housing.', 'Legal stay থাকতে MOS-এ অনলাইনে temporary residence permit-এর আবেদন করুন (আগে university annex e-sign, আপনার trusted signature, তারপর Voivodeship Office-এ সশরীরে fingerprint/মূল passport)। প্রথম permit সাধারণত 15 মাস; খরচ PLN 340 + card PLN 100 (যোগ্য হলে PLN 50)। Health insurance আর বাসা বাদে মাসে PLN 1,010-এর বেশি টাকা রাখুন।')], [PL_STUDY_GOV_VISA, PL_MOS_STUDY_PERMIT]),
  ],
  documents: PL_DOCUMENTS,
  degrees: { bachelors: BACHELORS, masters: MASTERS, phd: PHD },
  factors: [
    { id: 'funds-to-show', kind: 'fact', status: 'partly-verified', value: { min: 1010, max: 1010, unit: 'PLN/month of intended stay + accommodation cost + PLN 2,500 return (D-study visa checklist)', text: b('Visa file: PLN 1,010 per month + rent + PLN 2,500 return, by the closed proof list.', 'Visa file: মাসে PLN 1,010 + ভাড়া + ফেরার PLN 2,500, বন্ধ proof তালিকায়।') }, source: PL_MFA_INDIA_STUDY_CHECKLIST },
    { id: 'work-during-study', kind: 'fact', status: 'partly-verified', value: { min: 0, max: 0, unit: 'no weekly-hours cap stated in official exemption; conditioned on university approval status and keeping student status', text: b('Work without a separate work permit on a study visa/residence permit if full-time at an approved/not-banned university; no weekly-hours cap is stated in the official exemption.', 'Approved/নিষেধাজ্ঞাহীন university-তে full-time হলে study visa/residence permit-এ আলাদা work permit ছাড়া কাজ; অফিসিয়াল exemption-এ সাপ্তাহিক ঘণ্টার cap বলা নেই।') }, source: PL_MOS_WORK_WITHOUT_PERMIT },
    { id: 'post-study-stay', kind: 'fact', status: 'verified', value: { min: 9, max: 9, unit: 'months (temporary residence permit to seek employment/start a business, granted once)', text: b('A one-off, 9-month temporary residence permit to seek employment or start a business, open to graduates of full-time Polish university studies of any nationality.', 'একবারের, 9-মাসের temporary residence permit কাজ খোঁজা বা ব্যবসা শুরু করার জন্য, যেকোনো nationality-র Polish full-time university studies-এর গ্র্যাজুয়েটদের জন্য খোলা।') }, source: PL_UDSC_GRADUATE_PERMIT },
    { id: 'public-tuition', kind: 'estimate', status: 'verified', value: { min: 2340, max: 7090, unit: 'EUR/semester (Warsaw University of Technology non-EU examples 2026/2027; other universities set their own)', text: b('EUR 2,340–7,090 per semester at WUT depending on programme — an example, not a nationwide figure.', 'WUT-তে programme অনুযায়ী সেমিস্টারে EUR 2,340–7,090 — উদাহরণ, জাতীয় সংখ্যা নয়।') }, source: PL_WUT_BSC_OFFER },
  ],
};
