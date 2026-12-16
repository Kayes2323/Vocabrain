import type { Bilingual, SourceRef } from '@/lib/models';
import type { CountryUniversityLayer, DataStatus, IntakeInfo, ProgramProfile, SourcedText, UniversityProfile } from '@/lib/abroad/university-layer';
import {
  ES_EMBAJADA_DHAKA,
  ES_GENCAT_PREUS,
  ES_IEU_ADMISSION_PROCESS,
  ES_IEU_BIR_FEES,
  ES_IEU_ENTRY_REQUIREMENTS,
  ES_IEU_MIR_FEES,
  ES_IEU_QS,
  ES_READ,
  ES_UAB_ADMISSION,
  ES_UAB_PRICES,
  ES_UAB_QS,
  ES_UAM_PRECIOS,
  ES_UAM_QS,
  ES_UAM_STUDY_ABROAD,
  ES_UB_INTERNATIONAL,
  ES_UB_ENROLMENT,
  ES_UB_PREUS,
  ES_UB_QS,
  ES_UCM_APPLICATION,
  ES_UCM_FEES,
  ES_UCM_PRECIOS_GRADO,
  ES_UCM_PRECIOS_MASTER,
  ES_UCM_QS,
} from './es-sources';

/**
 * Spain: university → program layer, built the same way as Denmark's,
 * Austria's, Hungary's, Switzerland's, the Netherlands', Ireland's,
 * France's, Slovenia's, the Czech Republic's and Lithuania's
 * (lib/content/dk-unis.ts, at-unis.ts, hu-unis.ts, ch-unis.ts, nl-unis.ts,
 * ie-unis.ts, fr-unis.ts, si-unis.ts, cz-unis.ts, lt-unis.ts) and the
 * de-unis.ts/kr-unis.ts pattern. Rankings are QS World University
 * Rankings 2027 as printed on each institution's topuniversities.com
 * profile. Unlike a country with one national tuition figure, Spain's
 * public universities' fees are set per autonomous region (Madrid,
 * Catalonia) and charged per ECTS credit, so the exact current
 * euro-per-credit figures were re-verified 2026-12-14 (UCM grado/master,
 * UB/UAB master non-EU); UB/UAB non-EU grado price and UAM's own PDF
 * remain unverified. IE University, a private institution, publishes
 * its own figures directly and those are shown as verified. Anything that could
 * not be verified on an official page is left marked unverified — never
 * guessed.
 */

const READ = ES_READ;
const b = (en: string, bn: string): Bilingual => ({ en, bn });
const txt = (en: string, bn: string, status: DataStatus, sources: SourceRef[], extra: Partial<SourcedText> = {}): SourcedText => ({ text: b(en, bn), status, sources, lastVerified: READ, ...extra });
const intake = (status: IntakeInfo['status'], sources: SourceRef[], value?: Bilingual): IntakeInfo => ({ status, sources, lastVerified: READ, ...(value ? { value } : {}) });

const NOT_VERIFIED_FEE = (sources: SourceRef[]) => txt('Not verified — check the institution’s official admissions page.', 'যাচাই হয়নি — institution-এর official admissions page দেখুন।', 'not-verified', sources);
const VISA_STEP = {
  title: b('Apply for Spain’s long-stay study authorisation', 'Spain-র long-stay study authorisation-এর আবেদন করুন'),
  body: b('Once admitted, apply at least two months before studies begin. Confirm the desk in writing first: the Embassy page (23 Nov 2026) says national visas are handed in at BLS Banani by phone appointment, BLS still says students apply directly at the Embassy; fee on the BLS page is BDT 12,587 + BDT 2,402 service. Decision within one month (silence is refusal); collect an approved visa within two months.', 'ভর্তি হলে পড়াশোনা শুরুর অন্তত দুই মাস আগে আবেদন করুন। আগে desk লিখিতভাবে নিশ্চিত করুন: Embassy page (23 Nov 2026) বলে national visa ফোনে appointment নিয়ে BLS Banani-তে জমা, BLS এখনো বলে student সরাসরি Embassy-তে; BLS page-এ fee BDT 12,587 + service BDT 2,402। সিদ্ধান্ত এক মাসে (নীরবতা প্রত্যাখ্যান); অনুমোদিত visa দুই মাসের মধ্যে তুলুন।'),
};

// ------------------------------------------------------------------ universities

const UCM: UniversityProfile = {
  id: 'es-ucm',
  countryCode: 'ES',
  name: 'Universidad Complutense de Madrid (UCM)',
  city: 'Madrid',
  ownership: 'public',
  officialUrl: 'https://www.ucm.es/english/the-application',
  admissionsUrl: ES_UCM_APPLICATION.url,
  ranking: { provider: 'QS World University Rankings', year: 2027, rank: '199', sourceUrl: ES_UCM_QS.url!, lastVerified: READ, status: 'verified' },
  overview: b(
    'One of Spain’s largest and oldest universities, based in Madrid, with a broad range of Bachelor’s (Grado), Master’s and Doctorado programmes.',
    'Spain-র সবচেয়ে বড় আর পুরনো university-গুলোর একটা, Madrid-এ, বিস্তৃত Bachelor\'s (Grado), Master\'s, আর Doctorado programme সহ।',
  ),
  tuition: {
    ...txt(
      '2026/27: Madrid charges non-resident grado students the fourth-registration rate, EUR 113.71–136.44 per ECTS by experimental level = EUR 6,823–8,186 for 60 ECTS (EU/resident first registration EUR 16.92–20.68/credit is not your price). General master non-resident third-registration EUR 84.07/credit = EUR 5,044 for 60 ECTS. Plus small secretariat fees.',
      '2026/27: Madrid non-resident grado student-দের fourth-registration rate নেয়, experimental level অনুযায়ী প্রতি ECTS EUR 113.71–136.44 = 60 ECTS-এ EUR 6,823–8,186 (EU/resident first registration প্রতি credit EUR 16.92–20.68 আপনার দাম নয়)। সাধারণ master-এ non-resident third-registration প্রতি credit EUR 84.07 = 60 ECTS-এ EUR 5,044। সঙ্গে ছোট secretariat fee।',
      'verified',
      [ES_UCM_PRECIOS_GRADO, ES_UCM_PRECIOS_MASTER],
    ),
    money: { amount: 6823, currency: 'EUR', period: 'year' },
  },
  deadlines: NOT_VERIFIED_FEE([ES_UCM_APPLICATION]),
  nextIntake: intake('not-published', [ES_UCM_APPLICATION]),
  admission: txt('UCM’s own "The Application" page for international students sets out its own admission route; exact programme-by-programme deadlines and entrance procedures were not itemized in full detail on the pages read for this guide.', 'International student-দের জন্য UCM-এর নিজের "The Application" page তার নিজস্ব admission route বর্ণনা করে; প্রতিটি programme-এর সঠিক deadline আর entrance procedure এই guide-এর জন্য পড়া page-এ সম্পূর্ণ বিস্তারিতভাবে তালিকাভুক্ত হয়নি।', 'partly-verified', [ES_UCM_APPLICATION]),
  english: NOT_VERIFIED_FEE([ES_UCM_APPLICATION]),
  documents: { required: [], mayBeRequired: [], status: 'not-verified', sources: [ES_UCM_APPLICATION] },
  applicationFee: NOT_VERIFIED_FEE([ES_UCM_FEES]),
  scholarships: txt('No UCM-specific, full-degree scholarship for Bangladeshi applicants was found on the pages read for this guide.', 'এই guide-এর জন্য পড়া page-এ Bangladeshi আবেদনকারীদের জন্য UCM-specific একটি full-degree scholarship পাওয়া যায়নি।', 'not-verified', [ES_UCM_APPLICATION]),
  applicationRoute: txt('Online application via UCM’s own international-admissions process, described on its own page.', 'UCM-এর নিজের page-এ বর্ণিত নিজস্ব international-admissions process-এর মাধ্যমে online application।', 'partly-verified', [ES_UCM_APPLICATION]),
  steps: {
    items: [
      { title: b('Check the admission route and fee tier for your profile', 'আপনার profile-এর জন্য admission route আর fee tier দেখুন'), body: b('International students without permanent residence or an exchange agreement pay a higher per-credit tier from the first year, per UCM’s own page.', 'UCM-এর নিজের page অনুযায়ী, permanent residence বা exchange agreement না থাকা international student-রা প্রথম বছর থেকে একটি উচ্চতর per-credit tier দেন।') },
      { title: b('Apply via UCM’s own international-admissions process', 'UCM-এর নিজস্ব international-admissions process-এর মাধ্যমে আবেদন করুন'), body: b('Submit all required documents in full.', 'সব প্রয়োজনীয় document সম্পূর্ণভাবে জমা দিন।') },
      VISA_STEP,
    ],
    status: 'partly-verified',
    sources: [ES_UCM_APPLICATION],
  },
  programs: [],
  lastVerified: READ,
};

const UB: UniversityProfile = {
  id: 'es-ub',
  countryCode: 'ES',
  name: 'Universitat de Barcelona (UB)',
  city: 'Barcelona',
  ownership: 'public',
  officialUrl: 'https://web.ub.edu/en/web/estudiants/international-students',
  admissionsUrl: ES_UB_INTERNATIONAL.url,
  ranking: { provider: 'QS World University Rankings', year: 2027, rank: '165', sourceUrl: ES_UB_QS.url!, lastVerified: READ, status: 'verified' },
  overview: b(
    'Spain’s highest-ranked university in the QS World University Rankings 2027, based in Barcelona, with Bachelor’s (Grau), Master’s and Doctorat programmes across sciences, humanities and social sciences.',
    'QS World University Rankings 2027-এ Spain-র সর্বোচ্চ rank পাওয়া university, Barcelona-তে, sciences, humanities, আর social sciences জুড়ে Bachelor\'s (Grau), Master\'s, আর Doctorat programme সহ।',
  ),
  tuition: {
    ...txt(
      'Master 2026/27 (Decret 96/2026): non-EU non-resident EUR 82/credit = EUR 4,920 for 60 ECTS (EU/resident EUR 19.37/credit), plus enrolment charges. Grado general Catalan price is EUR 17.69/credit = EUR 1,061/60 ECTS, but UB’s non-EU non-resident grado price was not confirmed on an official page read 2026-12-14 — get it in writing before budgeting.',
      'Master 2026/27 (Decret 96/2026): non-EU non-resident প্রতি credit EUR 82 = 60 ECTS-এ EUR 4,920 (EU/resident প্রতি credit EUR 19.37), সঙ্গে enrolment charge। Grado-র সাধারণ Catalan দাম প্রতি credit EUR 17.69 = 60 ECTS-এ EUR 1,061, কিন্তু UB-র non-EU non-resident grado দাম 2026-12-14-এ পড়া official page-এ নিশ্চিত হয়নি — বাজেটের আগে লিখিতভাবে নিন।',
      'partly-verified',
      [ES_UB_ENROLMENT, ES_GENCAT_PREUS],
    ),
    money: { amount: 4920, currency: 'EUR', period: 'year' },
  },
  deadlines: NOT_VERIFIED_FEE([ES_UB_INTERNATIONAL]),
  nextIntake: intake('not-published', [ES_UB_INTERNATIONAL]),
  admission: txt('UB’s own international-students page is the entry point for its admission process; exact programme-by-programme deadlines and entrance procedures were not itemized in full detail on the pages read for this guide.', 'UB-এর নিজের international-students page তার admission process-এর entry point; প্রতিটি programme-এর সঠিক deadline আর entrance procedure এই guide-এর জন্য পড়া page-এ সম্পূর্ণ বিস্তারিতভাবে তালিকাভুক্ত হয়নি।', 'not-verified', [ES_UB_INTERNATIONAL]),
  english: NOT_VERIFIED_FEE([ES_UB_INTERNATIONAL]),
  documents: { required: [], mayBeRequired: [], status: 'not-verified', sources: [ES_UB_INTERNATIONAL] },
  applicationFee: NOT_VERIFIED_FEE([ES_UB_PREUS]),
  scholarships: txt('No UB-specific, full-degree scholarship for Bangladeshi applicants was found on the pages read for this guide.', 'এই guide-এর জন্য পড়া page-এ Bangladeshi আবেদনকারীদের জন্য UB-specific একটি full-degree scholarship পাওয়া যায়নি।', 'not-verified', [ES_UB_INTERNATIONAL]),
  applicationRoute: txt('Via UB’s own international-students admission process.', 'UB-এর নিজস্ব international-students admission process-এর মাধ্যমে।', 'not-verified', [ES_UB_INTERNATIONAL]),
  steps: {
    items: [
      { title: b('Start from UB’s own international-students page', 'UB-এর নিজের international-students page থেকে শুরু করুন'), body: b('It is the entry point to UB’s own admission process and fee information.', 'এটা UB-এর নিজের admission process আর fee তথ্যের entry point।') },
      VISA_STEP,
    ],
    status: 'not-verified',
    sources: [ES_UB_INTERNATIONAL],
  },
  programs: [],
  lastVerified: READ,
};

const UAB: UniversityProfile = {
  id: 'es-uab',
  countryCode: 'ES',
  name: 'Universitat Autònoma de Barcelona (UAB)',
  city: 'Barcelona',
  ownership: 'public',
  officialUrl: 'https://www.uab.cat/sites/ContentServer/studies/graduate/master-s-degrees-and-graduate-diplomas-continuing-education-/admission-process-1345674013054.html',
  admissionsUrl: ES_UAB_ADMISSION.url,
  ranking: { provider: 'QS World University Rankings', year: 2027, rank: '211', sourceUrl: ES_UAB_QS.url!, lastVerified: READ, status: 'verified' },
  overview: b(
    'A public university on a single campus near Barcelona, offering Bachelor’s (Grau), Master’s and Doctorat programmes, with a dedicated admission process for applicants holding a degree from outside the European Union.',
    'Barcelona-র কাছে একটি একক campus-এ একটি public university, Bachelor\'s (Grau), Master\'s, আর Doctorat programme দেয়, European Union-এর বাইরে থেকে degree থাকা আবেদনকারীদের জন্য একটি নিবেদিত admission process সহ।',
  ),
  tuition: {
    ...txt(
      'Official master 2026/27: professional-qualifying masters non-UE EUR 66/credit = EUR 3,960 for 60 ECTS (UE EUR 17.69); other masters UE EUR 19.37/credit with the non-UE price in UAB’s fees calculator — check your programme. Equivalence study for a non-EU degree EUR 218.15; record/services about EUR 139.80. Grado general Catalan price EUR 17.69/credit; UAB non-EU grado price not confirmed officially today.',
      'Official master 2026/27: professional-qualifying master-এ non-UE প্রতি credit EUR 66 = 60 ECTS-এ EUR 3,960 (UE EUR 17.69); অন্য master-এ UE প্রতি credit EUR 19.37, non-UE দাম UAB fees calculator-এ — নিজের programme দেখুন। Non-EU degree-র equivalence study EUR 218.15; record/services প্রায় EUR 139.80। Grado সাধারণ Catalan দাম প্রতি credit EUR 17.69; UAB non-EU grado দাম আজ officially নিশ্চিত হয়নি।',
      'partly-verified',
      [ES_UAB_PRICES, ES_GENCAT_PREUS],
    ),
    money: { amount: 3960, currency: 'EUR', period: 'year' },
  },
  deadlines: NOT_VERIFIED_FEE([ES_UAB_ADMISSION]),
  nextIntake: intake('not-published', [ES_UAB_ADMISSION]),
  admission: txt('UAB’s own admission-process page for master’s degrees and graduate diplomas states an application fee of EUR 30.21, non-refundable regardless of the outcome, and a separate equivalence-study step for applicants with a degree from outside the EU.', 'Master\'s degree আর graduate diploma-র জন্য UAB-এর নিজের admission-process page একটি EUR 30.21 application fee বলে, outcome যা-ই হোক non-refundable, আর EU-র বাইরের degree থাকা আবেদনকারীদের জন্য একটি আলাদা equivalence-study পদক্ষেপ।', 'verified', [ES_UAB_ADMISSION]),
  english: NOT_VERIFIED_FEE([ES_UAB_ADMISSION]),
  documents: { required: [], mayBeRequired: [], status: 'not-verified', sources: [ES_UAB_ADMISSION] },
  applicationFee: txt('EUR 30.21, covering administrative processing, non-refundable regardless of the outcome of the admission process, per UAB’s own page.', 'UAB-এর নিজের page অনুযায়ী, administrative processing কভার করে, EUR 30.21, outcome যা-ই হোক non-refundable।', 'verified', [ES_UAB_ADMISSION]),
  scholarships: txt('No UAB-specific, full-degree scholarship for Bangladeshi applicants was found on the pages read for this guide.', 'এই guide-এর জন্য পড়া page-এ Bangladeshi আবেদনকারীদের জন্য UAB-specific একটি full-degree scholarship পাওয়া যায়নি।', 'not-verified', [ES_UAB_ADMISSION]),
  applicationRoute: txt('Online application via UAB’s own admission process, with a separate equivalence-study step for degrees earned outside the EU.', 'EU-র বাইরে পাওয়া degree-র জন্য একটি আলাদা equivalence-study পদক্ষেপ সহ, UAB-এর নিজস্ব admission process-এর মাধ্যমে online application।', 'verified', [ES_UAB_ADMISSION]),
  steps: {
    items: [
      { title: b('Check whether your degree needs the equivalence study', 'আপনার degree-র equivalence study লাগে কিনা দেখুন'), body: b('Required specifically for degrees earned outside the European Union, per UAB’s own page.', 'UAB-এর নিজের page অনুযায়ী, European Union-এর বাইরে পাওয়া degree-র জন্য বিশেষভাবে প্রয়োজন।') },
      { title: b('Apply online and pay the EUR 30.21 application fee', 'অনলাইনে আবেদন করুন আর EUR 30.21 application fee পরিশোধ করুন'), body: b('Non-refundable regardless of the outcome.', 'Outcome যা-ই হোক non-refundable।') },
      VISA_STEP,
    ],
    status: 'verified',
    sources: [ES_UAB_ADMISSION, ES_UAB_PRICES],
  },
  programs: [],
  lastVerified: READ,
};

const UAM: UniversityProfile = {
  id: 'es-uam',
  countryCode: 'ES',
  name: 'Universidad Autónoma de Madrid (UAM)',
  city: 'Madrid',
  ownership: 'public',
  officialUrl: 'https://www.uam.es/uam/en/studyabroad',
  admissionsUrl: ES_UAM_STUDY_ABROAD.url,
  ranking: { provider: 'QS World University Rankings', year: 2027, rank: '226', sourceUrl: ES_UAM_QS.url!, lastVerified: READ, status: 'verified' },
  overview: b(
    'A public university on a single campus in Cantoblanco, Madrid, with Bachelor’s (Grado), Master’s and Doctorado programmes and its own "Precios públicos" page that lists a separate price document for foreign students.',
    'Madrid-র Cantoblanco-তে একটি একক campus-এ একটি public university, Bachelor\'s (Grado), Master\'s, আর Doctorado programme সহ, আর বিদেশি student-দের জন্য একটি আলাদা price document তালিকাভুক্ত করা নিজের "Precios públicos" page।',
  ),
  tuition: {
    ...txt(
      'UAM is under the same Comunidad de Madrid price decree as UCM, where non-resident grado students pay the fourth-registration rate (UCM 2026/27: EUR 113.71–136.44/credit = EUR 6,823–8,186 for 60 ECTS). UAM’s own foreign-student price PDF was not independently read today, so confirm your exact UAM price in writing rather than assuming the UCM table.',
      'UAM UCM-এর মতোই Comunidad de Madrid price decree-র অধীনে, যেখানে non-resident grado student fourth-registration rate দেন (UCM 2026/27: প্রতি credit EUR 113.71–136.44 = 60 ECTS-এ EUR 6,823–8,186)। UAM-এর নিজের foreign-student price PDF আজ স্বাধীনভাবে পড়া হয়নি, তাই UCM table ধরে না নিয়ে নিজের সঠিক UAM দাম লিখিতভাবে নিশ্চিত করুন।',
      'partly-verified',
      [ES_UAM_PRECIOS],
    ),
  },
  deadlines: NOT_VERIFIED_FEE([ES_UAM_STUDY_ABROAD]),
  nextIntake: intake('not-published', [ES_UAM_STUDY_ABROAD]),
  admission: txt('UAM’s own "Study abroad at UAM" page is the entry point for international applicants; exact programme-by-programme deadlines and entrance procedures were not itemized in full detail on the pages read for this guide.', 'International আবেদনকারীদের জন্য UAM-এর নিজের "Study abroad at UAM" page entry point; প্রতিটি programme-এর সঠিক deadline আর entrance procedure এই guide-এর জন্য পড়া page-এ সম্পূর্ণ বিস্তারিতভাবে তালিকাভুক্ত হয়নি।', 'not-verified', [ES_UAM_STUDY_ABROAD]),
  english: NOT_VERIFIED_FEE([ES_UAM_STUDY_ABROAD]),
  documents: { required: [], mayBeRequired: [], status: 'not-verified', sources: [ES_UAM_STUDY_ABROAD] },
  applicationFee: NOT_VERIFIED_FEE([ES_UAM_PRECIOS]),
  scholarships: txt('No UAM-specific, full-degree scholarship for Bangladeshi applicants was found on the pages read for this guide.', 'এই guide-এর জন্য পড়া page-এ Bangladeshi আবেদনকারীদের জন্য UAM-specific একটি full-degree scholarship পাওয়া যায়নি।', 'not-verified', [ES_UAM_STUDY_ABROAD]),
  applicationRoute: txt('Via UAM’s own international-admissions page.', 'UAM-এর নিজের international-admissions page-এর মাধ্যমে।', 'not-verified', [ES_UAM_STUDY_ABROAD]),
  steps: {
    items: [
      { title: b('Check UAM’s own foreign-student price document', 'UAM-এর নিজের foreign-student price document দেখুন'), body: b('A separate PDF, distinct from the EU-student price table, per UAM’s own page.', 'UAM-এর নিজের page অনুযায়ী, EU-student price table থেকে আলাদা একটি PDF।') },
      VISA_STEP,
    ],
    status: 'not-verified',
    sources: [ES_UAM_STUDY_ABROAD, ES_UAM_PRECIOS],
  },
  programs: [],
  lastVerified: READ,
};

const IEU_BIR: ProgramProfile = {
  id: 'es-ieu-bachelor-international-relations',
  title: 'Bachelor in International Relations',
  level: 'bachelors' as const,
  faculty: 'School of Politics, Economics and Global Affairs',
  languages: b('English', 'ইংরেজি'),
  englishOnly: true,
  duration: b('4 years', '4 বছর'),
  tuition: {
    ...txt('EUR 27,300 for the first year of the programme (tuition is reviewed and adjusted annually for the full duration of the degree), per IE University’s own page — well above public-university levels.', 'Programme-এর প্রথম বছরের জন্য EUR 27,300 (tuition প্রতি বছর পুনর্বিবেচিত আর পুরো degree-র জন্য সমন্বিত হয়), IE University-র নিজের page অনুযায়ী — public-university level-এর থেকে অনেক বেশি।', 'verified', [ES_IEU_BIR_FEES]),
    money: { amount: 27300, currency: 'EUR', period: 'year' },
  },
  deadline: txt('2027/28 rounds: Round 2 by 15 January 2027 (decision by 19 February), Round 3 by 5 March 2027 (decision by 23 April); Early Round and Round 1 closed.', '2027/28 round: Round 2 15 January 2027-এর মধ্যে (সিদ্ধান্ত 19 February-এর মধ্যে), Round 3 5 March 2027-এর মধ্যে (সিদ্ধান্ত 23 April-এর মধ্যে); Early Round ও Round 1 বন্ধ।', 'verified', [ES_IEU_ADMISSION_PROCESS]),
  nextIntake: intake('confirmed', [ES_IEU_ADMISSION_PROCESS], b('September 2027 entry; Round 2 closes 15 January 2027', 'September 2027 entry; Round 2 বন্ধ 15 January 2027')),
  requirements: txt('A secondary-school qualification recognised as giving access to Spanish university study, assessed per the applicant’s own education system (IE University’s own entry-requirements page details specific rules for IB, A-Levels and other systems); an IEU admissions test measuring verbal, logical and numerical skills; and, for non-EU applicants, timely attention to the visa process once admitted.', 'আবেদনকারীর নিজের education system অনুযায়ী মূল্যায়ন করা, Spanish university study-এর access দেওয়ার মতো স্বীকৃত একটি secondary-school যোগ্যতা (IE University-র নিজের entry-requirements page IB, A-Levels, আর অন্য system-এর জন্য নির্দিষ্ট নিয়ম বর্ণনা করে); verbal, logical, আর numerical দক্ষতা মাপা একটি IEU admissions test; আর, non-EU আবেদনকারীদের জন্য, ভর্তি হলে visa process-এর প্রতি সময়মতো মনোযোগ।', 'verified', [ES_IEU_ENTRY_REQUIREMENTS, ES_IEU_ADMISSION_PROCESS]),
  english: txt('Minimum TOEFL 100 (105 recommended), minimum IELTS 7 (7.5 recommended), or minimum Duolingo English Test score of 130, per IE University’s own admission-process page.', 'IE University-র নিজের admission-process page অনুযায়ী, ন্যূনতম TOEFL 100 (105 সুপারিশ করা), ন্যূনতম IELTS 7 (7.5 সুপারিশ করা), বা ন্যূনতম Duolingo English Test স্কোর 130।', 'verified', [ES_IEU_ADMISSION_PROCESS]),
  applyVia: b('IE University’s own online application system', 'IE University-র নিজস্ব online application system'),
  url: 'https://www.ie.edu/university/studies/academic-programs/bachelor-international-relations/admissions-fees/',
  sources: [ES_IEU_BIR_FEES, ES_IEU_ADMISSION_PROCESS],
  lastVerified: READ,
};

const IEU: UniversityProfile = {
  id: 'es-ie-university',
  countryCode: 'ES',
  name: 'IE University',
  city: 'Madrid/Segovia',
  ownership: 'private',
  officialUrl: 'https://www.ie.edu/university/admission/admission-process/',
  admissionsUrl: ES_IEU_ADMISSION_PROCESS.url,
  ranking: { provider: 'QS World University Rankings', year: 2027, rank: '446', sourceUrl: ES_IEU_QS.url!, lastVerified: READ, status: 'verified' },
  overview: b(
    'A private university founded in 1973 with campuses in Madrid and Segovia, teaching most programmes in English to a highly international student body (over 130 nationalities), grouped into five schools including IE Business School.',
    '1973 সালে প্রতিষ্ঠিত একটি private university, Madrid আর Segovia-তে campus সহ, একটি উচ্চ international student body-কে (130-র বেশি nationality) বেশিরভাগ programme English-এ পড়ায়, IE Business School সহ পাঁচটা school-এ বিভক্ত।',
  ),
  tuition: {
    ...txt(
      'Set entirely by IE University itself, far above public-university levels, and published directly on its own programme pages — e.g. EUR 27,300 for the first year of the Bachelor in International Relations and EUR 36,000 for the Master in International Relations (both reviewed annually), plus a one-time EUR 1,200 IE Foundation contribution and a EUR 150 admission fee.',
      'সম্পূর্ণভাবে IE University নিজেই ঠিক করে, public-university level-এর থেকে অনেক বেশি, আর সরাসরি নিজের programme page-এ প্রকাশ করে — যেমন Bachelor in International Relations-এর প্রথম বছরের জন্য EUR 27,300 আর Master in International Relations-এর জন্য EUR 36,000 (দুটোই প্রতি বছর পুনর্বিবেচিত), সঙ্গে একবারের EUR 1,200 IE Foundation contribution আর একটি EUR 150 admission fee।',
      'verified',
      [ES_IEU_BIR_FEES, ES_IEU_MIR_FEES],
    ),
    money: { amount: 27300, currency: 'EUR', period: 'year' },
  },
  deadlines: txt('2027/28 undergraduate rounds: Round 2 by 15 January 2027 (decision by 19 February), Round 3 by 5 March 2027 (decision by 23 April); Early Round (18 Sep 2026) and Round 1 (6 Nov 2026) closed.', '2027/28 undergraduate round: Round 2 15 January 2027-এর মধ্যে (সিদ্ধান্ত 19 February-এর মধ্যে), Round 3 5 March 2027-এর মধ্যে (সিদ্ধান্ত 23 April-এর মধ্যে); Early Round (18 Sep 2026) ও Round 1 (6 Nov 2026) বন্ধ।', 'verified', [ES_IEU_ADMISSION_PROCESS]),
  nextIntake: intake('confirmed', [ES_IEU_ADMISSION_PROCESS], b('September 2027 entry; Round 2 closes 15 January 2027', 'September 2027 entry; Round 2 বন্ধ 15 January 2027')),
  admission: txt('IE University’s own entry-requirements page states that, as a general rule, applicants must meet the university-entry requirements of their own country of residence to be officially enrolled in Spain, and that all students must also sit the IEU Admissions Test (verbal, logical and numerical reasoning).', 'IE University-র নিজের entry-requirements page বলে, একটি সাধারণ নিয়ম হিসেবে, Spain-এ officially enrolled হওয়ার জন্য আবেদনকারীদের নিজের বসবাসের দেশের university-entry শর্ত পূরণ করতে হয়, আর সব student-কে IEU Admissions Test (verbal, logical, আর numerical reasoning)-এও বসতে হয়।', 'verified', [ES_IEU_ENTRY_REQUIREMENTS]),
  english: txt('Minimum TOEFL 100 (105 recommended), minimum IELTS 7 (7.5 recommended), or minimum Duolingo English Test score of 130, per IE University’s own admission-process page.', 'IE University-র নিজের admission-process page অনুযায়ী, ন্যূনতম TOEFL 100 (105 সুপারিশ করা), ন্যূনতম IELTS 7 (7.5 সুপারিশ করা), বা ন্যূনতম Duolingo English Test স্কোর 130।', 'verified', [ES_IEU_ADMISSION_PROCESS]),
  documents: {
    required: [b('High-school academic transcripts (last two years, plus current grades)', 'High-school academic transcript (গত দুই বছর, সঙ্গে চলতি grade)'), b('Copy of passport, ID or residence permit', 'Passport, ID, বা residence permit-এর কপি'), b('A letter of recommendation', 'একটি letter of recommendation'), b('An English-proficiency score (TOEFL/IELTS/Duolingo) meeting IE’s own minimum', 'IE-র নিজের ন্যূনতম পূরণ করা একটি English-proficiency স্কোর (TOEFL/IELTS/Duolingo)')],
    mayBeRequired: [b('A portfolio of work or additional supporting documents', 'কাজের একটি portfolio বা অতিরিক্ত supporting documents')],
    status: 'verified',
    sources: [ES_IEU_ADMISSION_PROCESS],
  },
  applicationFee: txt('EUR 150 admission fee, plus a one-time EUR 1,200 IE Foundation contribution made during first-year enrolment, per IE University’s own fees page.', 'IE University-র নিজের fees page অনুযায়ী, EUR 150 admission fee, সঙ্গে প্রথম বছরের enrolment-এ একবারের EUR 1,200 IE Foundation contribution।', 'verified', [ES_IEU_BIR_FEES]),
  scholarships: txt('No IE-University-specific, full-degree scholarship for Bangladeshi applicants was found on the pages read for this guide; IE’s own pages describe merit- and need-based aid in general terms without a Bangladesh-specific route.', 'এই guide-এর জন্য পড়া page-এ Bangladeshi আবেদনকারীদের জন্য IE-University-specific একটি full-degree scholarship পাওয়া যায়নি; IE-র নিজের page merit- আর need-based aid সাধারণভাবে বর্ণনা করে, কোনো Bangladesh-specific route ছাড়া।', 'not-verified', [ES_IEU_ADMISSION_PROCESS]),
  applicationRoute: txt('Online application via IE University’s own application system (my.ie.edu), with the IEU Admissions Test as part of the process.', 'IE University-র নিজস্ব application system (my.ie.edu)-এর মাধ্যমে online application, process-এর অংশ হিসেবে IEU Admissions Test সহ।', 'verified', [ES_IEU_ADMISSION_PROCESS]),
  steps: {
    items: [
      { title: b('Confirm your country’s legal entry requirements and IE’s own academic requirements', 'আপনার দেশের legal entry শর্ত আর IE-র নিজের academic শর্ত নিশ্চিত করুন'), body: b('IE’s own page details specific rules per education system (IB, A-Levels, etc.).', 'IE-র নিজের page প্রতি education system (IB, A-Levels, ইত্যাদি) অনুযায়ী নির্দিষ্ট নিয়ম বর্ণনা করে।') },
      { title: b('Apply online and sit the IEU Admissions Test', 'অনলাইনে আবেদন করুন আর IEU Admissions Test দিন'), body: b('Applying in an earlier round gives a sooner decision and more capacity.', 'আগের round-এ আবেদন করলে আগে সিদ্ধান্ত পাওয়া যায় আর বেশি capacity থাকে।') },
      VISA_STEP,
    ],
    status: 'verified',
    sources: [ES_IEU_ADMISSION_PROCESS, ES_IEU_ENTRY_REQUIREMENTS],
  },
  programs: [IEU_BIR],
  lastVerified: READ,
};

export const ES_UNI_LAYER: CountryUniversityLayer = {
  code: 'ES',
  universities: [IEU, UAB, UAM, UB, UCM],
  visaStats: [],
  unverified: [
    {
      id: 'es-bd-visa-approval-rate',
      label: b('Bangladesh-specific long-stay study authorisation approval or refusal rate', 'বাংলাদেশ-নির্দিষ্ট long-stay study authorisation অনুমোদন বা প্রত্যাখ্যানের হার'),
      status: 'not-verified',
      note: 'No official, Bangladesh-specific approval-rate figure, or a verified country-wide international-student headcount broken down by nationality from an official Spanish source, was found on the pages read, so none is shown as a visa statistic.',
    },
    {
      id: 'es-public-tuition-figures',
      label: b('Exact current per-credit public-university tuition figures for non-EU students', 'Non-EU student-দের জন্য public-university-র সঠিক চলতি per-credit tuition সংখ্যা'),
      status: 'not-verified',
      note: 'Verified 2026-12-14: UCM grado non-resident EUR 113.71–136.44/credit and master EUR 84.07/credit (2026/27); UB master non-EU EUR 82/credit; UAB qualifying master non-UE EUR 66/credit, other masters via fees calculator. Still unverified: UB/UAB non-EU non-resident grado price (general Catalan price EUR 17.69/credit) and UAM’s own foreign-student PDF figures.',
    },
    {
      id: 'es-aecid-bangladesh-eligibility',
      label: b('Bangladesh’s eligibility for any AECID "Latin America, Africa and Asia" scholarship programme', 'AECID-র কোনো "Latin America, Africa and Asia" scholarship programme-এর জন্য Bangladesh-এর যোগ্যতা'),
      status: 'not-verified',
      note: 'Resolved 2026-12-14 for the 2026/2027 calls: AECID FAQ country list (Escuela Diplomática) names the Philippines in Asia, not Bangladesh; África-Med lists Africa/Middle East only. Kept here so the next call is re-checked rather than assumed.',
    },
  ],
  lastVerified: READ,
};
