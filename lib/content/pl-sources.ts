import type { SourceRef } from '@/lib/models';

/**
 * Official sources for the Poland guide, built the same way as
 * my-sources.ts / es-sources.ts: every fact traces back to one of these.
 * Confidence (internal): high = the Office for Foreigners (Urząd do Spraw
 * Cudzoziemców / UDSC, gov.pl/web/udsc-en) — Poland's national authority for
 * residence permits — and the Moduł Obsługi Spraw (MOS, the UDSC/Ministry of
 * Interior and Administration's own casework portal, mos.cudzoziemcy.gov.pl),
 * which between them set and explain the rules a consulate or Voivodeship
 * Office applies; Poland's own diplomatic-mission pages (gov.pl/web/india,
 * gov.pl/web/armenia-en, gov.pl/web/usa-en — the Ministry of Foreign Affairs'
 * own country-mission sites, used here because Bangladesh has no Polish
 * embassy handling visas and the Embassy of the Republic of Poland in New
 * Delhi is the mission of record); and NAWA, the Polish National Agency for
 * Academic Exchange (nawa.gov.pl), a state agency under the Ministry of
 * Science and Higher Education that administers Poland's own government
 * scholarships for international students. medium = study.gov.pl ("Study in
 * Poland", a .gov.pl portal run with NAWA and Polish higher-education
 * institutions) and university admissions/fee pages. Poland is an EU/
 * Schengen member, and its visa, work-rights and post-study rules are read
 * fresh from Poland's own official pages — nothing is carried over from the
 * other EU guides built earlier this session (Spain's, Denmark's, Austria's,
 * Hungary's, Switzerland's, the Netherlands', Ireland's, France's,
 * Slovenia's, the Czech Republic's or Lithuania's) or from Malaysia's.
 */
const gov = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-government' });
const sch = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-scholarship' });
const uni = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-university' });

/** Read on this date; re-check within six months. */
export const PL_READ = '2026-12-14';

// Office for Foreigners (Urząd do Spraw Cudzoziemców / UDSC) — gov.pl/web/udsc-en
export const PL_UDSC_WORK_STUDENT = gov('Office for Foreigners (UDSC) – Work Student', 'https://www.gov.pl/web/udsc-en/work-student');
export const PL_UDSC_GRADUATE_PERMIT = gov('Office for Foreigners (UDSC) – Permit for temporary residence – graduate', 'https://www.gov.pl/web/udsc-en/permit-for-temporary-residence--graduate');

// Moduł Obsługi Spraw (MOS) — the UDSC/Ministry of Interior and Administration's own casework portal, mos.cudzoziemcy.gov.pl
export const PL_MOS_WORK_WITHOUT_PERMIT = gov('Moduł Obsługi Spraw (MOS) – Performing work without a work permit', 'https://www.mos.cudzoziemcy.gov.pl/en/categories-information/doing-the-job/performing-work-without-a-work-permit/');
export const PL_MOS_STUDY_PERMIT = gov('Moduł Obsługi Spraw (MOS) – Permit – Studies', 'https://mos.cudzoziemcy.gov.pl/en/categories-information/possibilities-legalization/non-eu-continued-stay/permit-temporary/study/permit-studies/');

// Poland's own diplomatic-mission pages (Ministry of Foreign Affairs, gov.pl)
export const PL_MFA_INDIA_D_VISA = gov('Embassy of the Republic of Poland in New Delhi – D-Type national visa (covers Bangladesh)', 'https://www.gov.pl/web/india/d-type-national-visa');
export const PL_MFA_ARMENIA_FUNDS = gov('Poland in Armenia – Financial resources required from the foreigner to enter Poland (D-type visa, nationwide regulation)', 'https://www.gov.pl/web/armenia-en/financial-resources-required-from-the-foreigner-to-enter-poland-on-the-basis-of-d-type-national-visa');
export const PL_MFA_USA_D_VISA = gov('Poland in US – D-Type national visa (document checklist)', 'https://www.gov.pl/web/usa-en/d-type-national-visa');

// NAWA – Polish National Agency for Academic Exchange (nawa.gov.pl)
export const PL_NAWA_BANACH = sch('NAWA – The Banach NAWA Scholarship Programme', 'https://nawa.gov.pl/en/students/foreign-students/the-banach-scholarship-programme');

// study.gov.pl – "Study in Poland" (gov.pl portal, run with NAWA and Polish higher-education institutions)
export const PL_STUDY_GOV_VISA = gov('Study in Poland (study.gov.pl) – Visa & Application', 'https://study.gov.pl/visa-application');
export const PL_STUDY_GOV_BANACH = sch('Study in Poland (study.gov.pl) – Banach NAWA Programme (full eligible-country list)', 'https://study.gov.pl/stefan-banach-nawa-programme');

// University of Warsaw (UW) — rekrutacja.uw.edu.pl
export const PL_UW_FEES = uni('University of Warsaw – Application and tuition fees', 'https://rekrutacja.uw.edu.pl/en/application-and-tuition-fees/');
export const PL_UW_FEES_2026 = uni('University of Warsaw – Tuition fees in the academic year 2026/2027 (PDF)', 'https://rekrutacja.uw.edu.pl/files/pdf/tuition_fees_2026-2027_05.10.2026.pdf');

// Jagiellonian University (UJ), Kraków — welcome.uj.edu.pl
export const PL_UJ_FEES = uni('Jagiellonian University – Fees', 'https://welcome.uj.edu.pl/en_GB/admission/fees');
export const PL_UJ_ISAD_FEES = uni('Jagiellonian University – International Studies in Architecture and Design (ISAD) – Fees and Financial Aid', 'https://isad.uj.edu.pl/prospective-students/fees');

// Warsaw University of Technology (WUT/PW) — students.pw.edu.pl
export const PL_WUT_BSC_OFFER = uni('Warsaw University of Technology – B.Sc. offer (international tuition fees)', 'https://www.students.pw.edu.pl/Studies-Offer/B.Sc.-offer');
export const PL_WUT_MSC_OFFER = uni('Warsaw University of Technology – M.Sc. offer (international tuition fees)', 'https://www.students.pw.edu.pl/Studies-Offer/M.Sc.-offer');
export const PL_WUT_HOW_TO_APPLY = uni('Warsaw University of Technology – How to Apply', 'https://www.students.pw.edu.pl/How-to-Apply');
export const PL_WUT_ADMISSION_BSC = uni('Warsaw University of Technology – Admission to B.Sc.', 'https://www.students.pw.edu.pl/How-to-Apply/Admission-to-B.Sc');
export const PL_WUT_ENGLISH = uni('Warsaw University of Technology – English Proficiency (application glossary)', 'https://www.students.pw.edu.pl/Resources/Application-Glossary/English-Proficiency');

// AGH University of Krakow — international.agh.edu.pl
export const PL_AGH_FEES = uni('AGH University of Krakow – Fees', 'https://www.international.agh.edu.pl/en/studies/fees');
export const PL_AGH_DOCS_BACHELOR = uni('AGH University of Krakow – Required documents (Bachelor)', 'https://www.international.agh.edu.pl/en/studies/recruitment/required-documents-bachelor');
export const PL_AGH_DOCS_MASTER = uni('AGH University of Krakow – Required documents (Master)', 'https://www.international.agh.edu.pl/en/studies/recruitment/required-documents-master');

// Adam Mickiewicz University (AMU), Poznań — amu.edu.pl
export const PL_AMU_TUITION = uni('Adam Mickiewicz University, Poznań – Tuition Fees', 'https://amu.edu.pl/en/admissions/tuition-fees');
export const PL_AMU_QA = uni('Adam Mickiewicz University, Poznań – Recruitment Q&A', 'https://amu.edu.pl/en/admissions/recruitment-q-and-a');

// QS World University Rankings 2027 (topuniversities.com)
export const PL_UW_QS = uni('QS World University Rankings 2027 – University of Warsaw (topuniversities.com)', 'https://www.topuniversities.com/universities/university-warsaw');
export const PL_UJ_QS = uni('QS World University Rankings 2027 – Jagiellonian University (topuniversities.com)', 'https://www.topuniversities.com/universities/jagiellonian-university');
export const PL_WUT_QS = uni('QS World University Rankings 2027 – Warsaw University of Technology (topuniversities.com)', 'https://www.topuniversities.com/universities/warsaw-university-technology');
export const PL_AGH_QS = uni('QS World University Rankings 2027 – AGH University of Krakow (topuniversities.com)', 'https://www.topuniversities.com/universities/agh-university-krakow');
export const PL_AMU_QS = uni('QS World University Rankings 2027 – Adam Mickiewicz University, Poznań (topuniversities.com)', 'https://www.topuniversities.com/universities/adam-mickiewicz-university-poznan');

// Re-verified 2026-12-14 (Batch 6)
export const PL_MFA_INDIA_FEES = gov('Embassy of the Republic of Poland in New Delhi – Consular fees table (effective 01.01.2026)', 'https://www.gov.pl/web/india/consular-fees');
export const PL_MFA_INDIA_SCHENGEN_BD = gov('Embassy of the Republic of Poland in New Delhi – Schengen visa for citizens of Bangladesh (01.05.2026, Netherlands Embassy Dhaka)', 'https://www.gov.pl/web/india/schengen-visa-for-citizens-of-bangladesh2');
export const PL_MFA_QATAR_FUNDS = gov('Poland in Qatar – Financial means (Regulation of 23 February 2015: PLN 1,270 for first 2 months of studies)', 'https://www.gov.pl/web/qatar/financial-means');
export const PL_MFA_YOUR_EUROPE_FUNDS = gov('Your Europe in Poland (gov.pl) – Residence conditions for foreign nationals (PLN 1,270; return PLN 2,500 from non-EU)', 'https://www.gov.pl/web/your-europe/residence-conditions-for-foreign-nationals-in-poland');
export const PL_NAWA_BANACH_2026 = sch('NAWA – Banach NAWA Programme call No. 16/2026 (13 April 2026, closed 8 May 2026; 36 countries, Bangladesh not listed; PLN 2,500/month)', 'https://nawa.gov.pl/images/Banach/2026/Banach-2026---Call-for-applications-EN.pdf');
export const PL_NAWA_PMFC_2026 = sch('NAWA – Poland My First Choice NAWA call 2026 (44 developed countries/territories, Bangladesh not listed; closed 29 May 2026)', 'https://nawa.gov.pl/en/nawa/news/poland-my-first-choice-nawa-2026');
export const PL_NAWA_RECOGNITION = gov('NAWA – Secondary school certificate: individual recognition statement via SYRENA (required outside EU/OECD/EFTA)', 'https://nawa.gov.pl/en/recognition/how-to-obtain-a-recognition-statement/secondary-school-certificate');
export const PL_US_CHANGES_2025 = uni('University of Silesia – Foreigners: important changes 2025/2026 (Act of 4 April 2025; B2 list incl. IELTS 5.5, TOEFL iBT 72; entrance exam; NAWA statement)', 'https://us.edu.pl/kandydat/en/cudzoziemcy/wazne-zmiany-dla-kandydatow-zagranicznych-2025-2026/');
export const PL_STUDY_GOV_TUITION = gov('Study in Poland (study.gov.pl) – Tuition fees (no single national fee; doctoral schools tuition-free)', 'https://study.gov.pl/tuition-fees');
export const PL_MOS_FAMILY = gov('Moduł Obsługi Spraw (MOS) – Family reunification (Art. 159; student permit alone does not qualify immediately)', 'https://www.mos.cudzoziemcy.gov.pl/en/categories-information/possibilities-legalization/non-eu-continued-stay/permit-temporary/staying-with-family/non-eu-spouse/introduction/');
export const PL_MOS_BLUE_CARD = gov('Moduł Obsługi Spraw (MOS) – EU Blue Card (2026: gross at least PLN 13,355.34/month, 150% of average)', 'https://mos.cudzoziemcy.gov.pl/en/question-and-answer-database/permits-residence-and-work/eu-blue-card/');
export const PL_HCCH_APOSTILLE_BD = gov('HCCH – 1961 Apostille Convention entered into force for Bangladesh on 30 March 2025', 'https://www.hcch.net/en/news-archive/details/?varevent=1060');

// Reader-test re-verification 2026-12-14 (official pages only)
export const PL_MFA_INDIA_STUDY_CHECKLIST = gov('Embassy/Consulate General of Poland in India – Checklist for Polish national visa – Study (living PLN 1,010/month + accommodation + return PLN 2,500; accepted proof list; tuition-payment proof)', 'https://www.gov.pl/attachment/4566b561-bf4a-4a8a-8e64-b2ae4d8a9b83');
export const PL_VFS_POLAND_INDIA_FEE = gov('VFS Global Poland in India – Mumbai Visa Application Centre (service fees INR 1,026; confirm your own centre before paying)', 'https://visa.vfsglobal.com/ind/en/pol/attend-centre/mumbai');
export const PL_HCI_DHAKA_X3 = gov('High Commission of India, Dhaka – Visa documents category-wise (Miscellaneous X-3 double-entry visa to apply at a foreign mission in India; appointment + admission confirmation)', 'https://hcidhaka.gov.in/pdf/Visa_Category_Wise_Documents_Required_13082026.pdf');
export const PL_WUT_ADMISSION_BSC_2027 = uni('Warsaw University of Technology – Admission to B.Sc. (2027: registration beginning May, application mid-July, documents mid-August, classes 1 October; proof of 1st-semester tuition, 2nd semester optional in advance)', 'https://www.students.pw.edu.pl/index.php/layout/set/print/How-to-Apply/Admission-to-B.Sc');
export const PL_WUT_ADMISSION_MSC_2027 = uni('Warsaw University of Technology – Admission to M.Sc. February intake (registration 2 Nov 2026, application deadline 7 Dec 2026, documents 20 Jan 2027, classes 22 Feb 2027; 1st-semester or full-year tuition proof if needed for visa)', 'https://www.students.pw.edu.pl/layout/set/print/How-to-Apply/Admission-to-M.Sc');
export const PL_AGH_PAYMENT_DATES = uni('AGH University of Krakow – Registration FAQ (first-semester tuition by 15 October / 15 March; later semesters 30 September / 15 March)', 'https://www.international.agh.edu.pl/en/studies/recruitment/frequently-asked-questions-registration');
export const PL_UW_LIVING_COSTS = uni('University of Warsaw Welcome Point – Living costs in Warsaw (shared/dorm average PLN 1,600–2,500/month; food from PLN 700; dorm PLN 480–1,100)', 'https://welcome.uw.edu.pl/before-you-arrive/living-costs/');
export const PL_UW_DORM_2026 = uni('University of Warsaw – Student Hall of Residence No. 6, 2026/2027 (double PLN 598/month, single PLN 655/month, reservation fee PLN 600)', 'https://bssoc.uw.edu.pl/en/student-hall-of-residence-no-6/');
export const PL_UW_QUALIFICATION = uni('University of Warsaw – First-cycle qualification for foreign-document holders (stage 1 threshold 50/100, stage 2 entrance exam 100 points, final average at least 50)', 'https://rekrutacja.uw.edu.pl/files/pdf/Qualification_I%20st_IRK_EN.pdf');
export const PL_STUDY_GOV_WORK = gov('Study in Poland (study.gov.pl) – Work and Internships (full-time non-EU students on study visa/permit may work without separate permit; studies remain main priority)', 'https://study.gov.pl/work-and-internships');
