import type { SourceRef } from '@/lib/models';

/**
 * Official sources for the Norway guide, each read on NO_READ
 * (2026-12-14; a few pages were read as official search-result text when
 * direct opening hit a rate limit — those claims stay partly-verified).
 * Confidence (internal): high = UDI, Study in Norway (run by HK-dir),
 * HK-dir, the Government (regjeringen.no) and Parliament (stortinget.no),
 * Norway in Bangladesh (norway.no) and the universities themselves.
 */
const gov = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-government' });
const uni = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-university' });

/** Read on this date; re-check within six months. */
export const NO_READ = '2026-12-14';

// UDI (read directly 2026-12-14 unless noted)
export const NO_UDI_PERMIT = gov('UDI – Study permit: university college or university', 'https://www.udi.no/en/want-to-apply/studies/studietillatelse/university-college-or-university');
export const NO_UDI_FEES = gov('UDI – Fees', 'https://www.udi.no/en/word-definitions/fees/');
export const NO_UDI_JOBSEEKER = gov('UDI – Job seeker who has recently graduated in Norway', 'https://www.udi.no/en/want-to-apply/work-immigration/job-seekers/a-job-seeker-who-has-recently-graduated-or-is-a-researcher/');
export const NO_UDI_FAMILY = gov('UDI – Family immigration with a citizen of a country outside the EU/EEA (student sponsor; read as official search text 2026-12-14)', 'https://www.udi.no/en/want-to-apply/family-immigration/family-immigration-with-a-citizen-of-a-country-outside-the-eueea/');
export const NO_UDI_WAIT = gov('UDI – Guide to waiting time for study permits (updated 26 Nov 2026; read as official search text)', 'https://www.udi.no/en/word-definitions/guide-to-case-processing-times-for-study-permits/');

// HK-dir / Study in Norway
export const NO_COSTS = gov('Study in Norway (HK-dir) – Cost and requirements', 'https://studyinnorway.no/cost-and-requirements');
export const NO_AFTER = gov('Study in Norway (HK-dir) – Working in Norway after completing a degree', 'https://studyinnorway.no/working-norway-after-completing-degree');
export const NO_GSU = gov('HK-dir – Higher Education Entrance Qualification (GSU list)', 'https://hkdir.no/en/foreign-education/lists-and-databases/higher-education-entrance-qualification-gsu');
export const NO_TUITION = gov('Study in Norway (HK-dir) – Tuition fees for students', 'https://studyinnorway.no/tuition-fees-students');
export const NO_ENTRY = gov('Study in Norway (HK-dir) – Entry requirements for bachelor and master programmes (read as official search text 2026-12-14)', 'https://studyinnorway.no/entry-requirements-bachelor-and-master-programmes');
export const NO_SCHOLARSHIPS = gov('Study in Norway (HK-dir) – Scholarships for degree students (read as official search text 2026-12-14)', 'https://studyinnorway.no/scholarships-degree-students');
export const NO_GSU_LANG = gov('HK-dir – Language requirements for Higher Education Entrance Qualification', 'https://hkdir.no/en/foreign-education/lists-and-databases/higher-education-entrance-qualification-gsu/language-requirements-Higher-Education-Entrance-Qualification');

// Government and Parliament (tuition law)
export const NO_GOV_FEES = gov('Regjeringen.no – Åpner for lavere studieavgift (press release, 21 October 2025)', 'https://www.regjeringen.no/no/aktuelt/regjeringen-vil-endre-universitets-og-hoyskoleloven-apner-for-lavere-studieavgift-og-avvikler-blind-klagesensur/id3125570/');
export const NO_GOV_ADOPTED = gov('Regjeringen.no – Stortinget har vedteke regjeringa sitt forslag: Opnar for lågare studieavgift (press release, 7 July 2026; in force 1 Aug 2026)', 'https://www.regjeringen.no/no/aktuelt/regjeringa-opnar-for-lagare-studieavgift-og-behaldar-blind-klagesensur/id3155032/');
export const NO_STORTING_FEES = gov('Stortinget – Innst. 312 L (2025–2026), committee recommendation on tuition fees (19 May 2026)', 'https://www.stortinget.no/no/Saker-og-publikasjoner/Publikasjoner/Innstillinger/Stortinget/2025-2026/inns-202526-312l/?all=true');

// Norway in Bangladesh (Danish Embassy represents Norway for residence permits)
export const NO_EMB_RP = gov('Norway in Bangladesh (Norwegian Embassy) – Residence permit', 'https://www.norway.no/en/bangladesh/services-info/visitors-visa-res-permit/res-permit/');
export const NO_EMB_BD = gov('Norway in Bangladesh – Visitor’s visa and residence permit (Danish Embassy represents Norway; appointment at VFS Centre for the Danish Embassy in Dhaka)', 'https://www.norway.no/en/bangladesh/services-info/visitors-visa-res-permit/');
export const NO_DK_VFS = gov('Embassy of Denmark in Bangladesh (um.dk) – Where to apply (VFS Global Denmark Visa Application Centre, Borak Mehnur, Banani, Dhaka; service fee charged, amount not stated)', 'https://um.dk/bangladesh/en/travel-and-residence/practical-information/visa/where-to-apply/');
export const NO_DK_VFS_MOVE = gov('Embassy of Denmark in Bangladesh – Denmark Visa Application Centre relocating 26 May 2024 (old Delta Life Tower centre ceased)', 'https://bangladesh.um.dk/en/news/denmark-visa-application-centre-in-dhaka-is-relocating');

// Erasmus Mundus (European Commission, official)
export const NO_ERASMUS_EU = gov('European Commission Erasmus+ – Erasmus Mundus Joint Masters (students: apply directly, mostly October–January)', 'https://erasmus-plus.ec.europa.eu/opportunities/individuals/students/erasmus-mundus-joint-masters');
export const NO_ERASMUS_AMOUNT = gov('European Commission Erasmus+ – Erasmus Mundus Joint Masters (EU scholarship €1,400 per month, max 24 months)', 'https://erasmus-plus.ec.europa.eu/opportunities/organisations/cooperation-among-organisations-and-institutions/erasmus-mundus-joint-masters');

// Lånekassen / wages (official)
export const NO_LANEKASSEN = gov('Lånekassen – Grants and loans 2026–2027 (basic support NOK 15,488 per month; no 2027–2028 rate published when read 14 Dec 2026)', 'https://lanekassen.no/en-US/help-and-contact/three-things-you-must-know-about-grants-and-loans/');
export const NO_WAGE = gov('Norwegian Labour Inspection Authority (Arbeidstilsynet) – Minimum wage (only ten sectors; no general minimum wage)', 'https://www.arbeidstilsynet.no/en/pay-and-engagement-of-employees/pay-and-minimum-rates-of-pay/minimum-wage');

// Universities (their own pages)
export const NO_UIO_FEES = uni('University of Oslo – Tuition fees', 'https://www.uio.no/english/studies/admission/tuition/');
export const NO_UIO_FEE_TABLE = uni('University of Oslo – How much is the tuition fee? (2026/2027 and 2027/2028)', 'https://www.uio.no/english/studies/admission/tuition/table-of-costs/');
export const NO_UIO_MASTER = uni("University of Oslo – Application and admission to master's degree programmes", 'https://www.uio.no/english/studies/admission/master/');
export const NO_NTNU_FEES = uni('NTNU – Tuition fees', 'https://www.ntnu.edu/studies/tuition-fee');
export const NO_NTNU_APPLY = uni("NTNU – Apply for an international master's degree", 'https://www.ntnu.edu/studies/imp/how_to_apply');
export const NO_NTNU_ENGLISH = uni('NTNU – English language requirements', 'https://www.ntnu.edu/studies/langcourses/languagerequirements');
export const NO_NHH_BD = uni('NHH – Admission requirements, Bangladesh (HSC + 1 year university; read as official search text 2026-12-14)', 'https://www.nhh.no/en/study-programmes/application-and-admission/admission-bsc-in-business-economics-and-data-science/admission-requirements-bsc/');
export const NO_UIO_FINANCE = uni('University of Oslo – Documenting your finances (read as official search text 2026-12-14)', 'https://www.uio.no/english/studies/international-students/before-arrival/residence-permit/non-eu-eea/documenting-finances.html');
export const NO_UIO_HOUSING = uni('University of Oslo – Housing for international students (read as official search text 2026-12-14)', 'https://www.uio.no/english/studies/international-students/before-arrival/housing/how-to-apply.html');
export const NO_UIB_HOUSING = uni('University of Bergen – Student housing for international students (read as official search text 2026-12-14)', 'https://www.uib.no/en/for-students/exchange-program/student-housing-for-international-students');
export const NO_UIO_HEALTH = uni('University of Oslo – Health insurance (read as official search text 2026-12-14)', 'https://www.uio.no/english/studies/international-students/on-arrival/health-insurance/index.html');
export const NO_UIS_FEES = uni('University of Stavanger – How much are the tuition fees? (from August 2027: NOK 62,000 or 88,000 per 60 ECTS; updated 3 Nov 2026)', 'https://www.uis.no/en/studies/how-much-are-the-tuition-fees');
export const NO_UIS_SCHOL = uni('University of Stavanger – Scholarships and Costs (no scholarships for incoming international students at the moment; read as official search text 2026-12-14)', 'https://www.uis.no/en/student/scholarships-and-costs');
export const NO_BI_PRES = uni('BI Norwegian Business School (private) – BI Presidential Scholarship (full tuition up to two years + NOK 50,000/semester living stipend for international applicants; updated 20 Oct 2026)', 'https://www.bi.no/en/programmes-and-individual-courses/scholarships/bi-presidential-scholarships');
export const NO_BI_BACHELOR = uni('BI Norwegian Business School (private) – Bachelor International Scholarship (50% of tuition up to three years; deadline 1 March; read as official search text 2026-12-14)', 'https://qa.bi.no/en/programmes-and-individual-courses/scholarships/bachelor-international-scholarship/');
export const NO_NMBU = uni('Norwegian University of Life Sciences (NMBU)', 'https://www.nmbu.no/en');
export const NO_NTNU = uni('Norwegian University of Science and Technology (NTNU)', 'https://www.ntnu.edu/');
export const NO_UIT = uni('UiT The Arctic University of Norway', 'https://en.uit.no/');
export const NO_UIB = uni('University of Bergen', 'https://www.uib.no/en');
export const NO_UIO = uni('University of Oslo', 'https://www.uio.no/english/');
