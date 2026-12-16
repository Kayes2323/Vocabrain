import type { SourceRef } from '@/lib/models';

/**
 * Official sources for the Austria guide, built the same way as
 * hu-sources.ts / ch-sources.ts: every fact traces back to one of these.
 * Confidence (internal): high = the Migration Platform of the Austrian
 * Federal Government (migration.gv.at, run jointly by the Federal Ministry
 * of the Interior/BMI, the Federal Ministry for European and International
 * Affairs/BMEIA and the Federal Ministry of Labour and Social Affairs,
 * Health, Care and Consumer Protection/BMASGPK — the authorities behind
 * residence permits, visas and the Red-White-Red Card) and the Federal
 * Ministry of Women, Science and Research's own tuition-fee page
 * (bmfwf.gv.at); medium = OeAD-GmbH (oead.at, Austria's Agency for
 * Education and Internationalisation, financed by and acting on behalf of
 * the Federal Ministry of Women, Science and Research — the body that
 * explains the in-country residence-permit process and runs Austria's
 * scholarship/grant programmes, but is not itself the deciding residence
 * authority) and university admissions pages. Austria is an EU/EEA and
 * Schengen member, so this guide is built from Austria's own national
 * rules (which still apply fully to Bangladeshi, non-EU/EEA applicants) —
 * nothing is borrowed from another EU country's guide (e.g. Hungary's,
 * Switzerland's, the Netherlands', Ireland's or France's).
 */
const gov = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-government' });
const sch = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-scholarship' });
const uni = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-university' });

/** Read on this date; re-check within six months. */
export const AT_READ = '2026-12-14';

// Migration Platform of the Austrian Federal Government (migration.gv.at) — BMI/BMEIA/BMASGPK
export const AT_MIGRATION_PERMANENT = gov('Migration.gv.at – Permanent immigration (general requirements for residence permits)', 'https://www.migration.gv.at/en/types-of-immigration/permanent-immigration/');
export const AT_MIGRATION_GRADUATES = gov('Migration.gv.at – Graduates of Austrian universities and universities of applied sciences', 'https://www.migration.gv.at/en/types-of-immigration/permanent-immigration/graduates/');
export const AT_MIGRATION_STUDENT_GUIDE = gov('Migration.gv.at – Guide to entry and residence requirements for foreign students (PDF)', 'https://www.migration.gv.at/fileadmin/downloads/infoblaetter/Leitfaden-Studi-engl.pdf');
export const AT_MIGRATION_RWR_PLUS = gov('Migration.gv.at – Red-White-Red Card plus', 'https://www.migration.gv.at/en/types-of-immigration/permanent-immigration/redwhiteredcardplus/');

// Federal Ministry of Women, Science and Research (bmfwf.gv.at)
export const AT_BMFWF_TUITION = gov('Federal Ministry of Women, Science and Research (BMFWF) – Tuition and course fees', 'https://www.bmfwf.gv.at/en/science/studying/tuition-fees.html');

// OeAD-GmbH (oead.at) — Austria's Agency for Education and Internationalisation
export const AT_OEAD_RESIDENCE_STUDENT = uni('OeAD – Residence permit – student (no mobility programme)', 'https://oead.at/en/to-austria/entry-and-residence/residence-permit-student-no-mobility-programme');
export const AT_OEAD_GRANTS_OVERVIEW = sch('OeAD – Overview: grants and scholarships', 'https://oead.at/en/study-research-teaching/overview-grants-and-scholarships');
export const AT_OEAD_PROGRAMMES_A_TO_Z = sch('OeAD – Our scholarships and funding programmes from A to Z', 'https://oead.at/en/the-oead/our-programmes-from-a-to-z');
export const AT_OEAD_ERNST_MACH = sch('OeAD – Ernst Mach Grant (worldwide / Fachhochschule / Follow-Up / ASEA-UNINET)', 'https://oead.at/en/to-austria/grants-and-scholarships/ernst-mach-grant/');

// University of Vienna (univie.ac.at)
export const AT_UNIVIE = uni('University of Vienna – Application and admission', 'https://studieren.univie.ac.at/en/admission-procedure/');
export const AT_UNIVIE_COUNTRY_SPECIFIC = uni('University of Vienna – Country-specific requirements for admission', 'https://studieren.univie.ac.at/en/admission/info-third-country-students/');

// TU Wien (tuwien.at)
export const AT_TUWIEN = uni('TU Wien – Admission', 'https://www.tuwien.at/en/studies/admission');
export const AT_TUWIEN_MASTERS = uni('TU Wien – Admission to Master’s Programmes', 'https://www.tuwien.at/en/studies/admission/masters-programmes');
export const AT_TUWIEN_OTHER_BACHELOR = uni('TU Wien – Admission with a Bachelor’s degree of another national or international university', 'https://www.tuwien.at/en/studies/admission/masters-programmes/other-inter-national-bachelors-degree');

// University of Innsbruck (uibk.ac.at)
export const AT_UIBK = uni('University of Innsbruck – Admission to Study Programmes', 'https://www.uibk.ac.at/en/admission-department/admission/');
export const AT_UIBK_THIRD_COUNTRIES = uni('University of Innsbruck – Information on third countries', 'https://www.uibk.ac.at/en/admission-department/admission/information-on-third-countries/');
export const AT_UIBK_DEADLINES = uni('University of Innsbruck – Application and admission deadlines', 'https://www.uibk.ac.at/en/admission-department/application-and-admission-deadlines/');

// TU Graz (tugraz.at)
export const AT_TUGRAZ_ADMISSION_PERIODS = uni('TU Graz – Admission Periods', 'https://www.tugraz.at/en/studying-and-teaching/studying-at-tu-graz/prospective-students/admission/admission-periods');
export const AT_TUGRAZ_OVERVIEW = uni('TU Graz – Overview of admission to degree programmes at TU Graz', 'https://www.tugraz.at/en/studying-and-teaching/studying-at-tu-graz/prospective-students/admission/overview-of-admission-to-degree-programmes-at-tu-graz');

// Johannes Kepler University Linz (jku.at)
export const AT_JKU_DEADLINES = uni('JKU Linz – Dates & Deadlines', 'https://www.jku.at/en/degree-programs/students/dates-deadlines/');
export const AT_JKU_INTL = uni('JKU Linz – International Students', 'https://www.jku.at/en/degree-programs/international-students/international-students/');

// QS World University Rankings 2027 (topuniversities.com)
export const AT_UNIVIE_QS = uni('QS World University Rankings 2027 – University of Vienna (topuniversities.com)', 'https://www.topuniversities.com/universities/university-vienna');
export const AT_TUWIEN_QS = uni('QS World University Rankings 2027 – Technische Universität Wien (topuniversities.com)', 'https://www.topuniversities.com/universities/technische-universitat-wien');
export const AT_UIBK_QS = uni('QS World University Rankings 2027 – Universität Innsbruck (topuniversities.com)', 'https://www.topuniversities.com/universities/universitat-innsbruck');
export const AT_TUGRAZ_QS = uni('QS World University Rankings 2027 – Graz University of Technology (topuniversities.com)', 'https://www.topuniversities.com/universities/graz-university-technology');
export const AT_JKU_QS = uni('QS World University Rankings 2027 – Johannes Kepler University Linz (topuniversities.com)', 'https://www.topuniversities.com/universities/johannes-kepler-university-linz');

// Added 2026-12-14 re-verification (Batch 7)
export const AT_BMEIA_NEW_DELHI_APPLY = gov('Austrian Embassy New Delhi (BMEIA) – How to apply (residence permits in person; D visas via VFS; Schengen in Bangladesh via French Embassy Dhaka)', 'https://www.bmeia.gv.at/en/austrian-embassy-new-delhi/travels-to-austria/entry-and-residence/how-to-apply');
export const AT_BMEIA_REPRESENTATIONS = gov('BMEIA – Austrian representations worldwide (Bangladesh: embassy in India; Honorary Consulate Dhaka, private signatures only)', 'https://www.bmeia.gv.at/en/reports/austrian-representations');
export const AT_BMEIA_NEW_DELHI_CONTACT = gov('Austrian Embassy New Delhi (BMEIA) – Contact and business hours (consular section e-mail)', 'https://www.bmeia.gv.at/en/austrian-embassy-new-delhi/about-us/embassy-contact-and-business-hours');
export const AT_BMEIA_VISA_FEES = gov('BMEIA – Visa fees (Visa D EUR 195 from age 6; residence permit EUR 218)', 'https://www.bmeia.gv.at/en/oeb-accra/travel-to-austria/entry-and-residence/how-to-apply');
export const AT_MIGRATION_TEMPORARY = gov('Migration.gv.at – Temporary residence (2026 funds rates; student work 20 hours; 12-month job-search renewal)', 'https://www.migration.gv.at/en/types-of-immigration/temporary-residence/');
export const AT_OEAD_LIVING_COSTS = uni('Study in Austria (OeAD) – Living costs (approx. EUR 1,300/month guideline)', 'https://studyinaustria.at/en/live-and-work/living-costs');
export const AT_OEAD_ERNST_MACH_FAQ = sch('OeAD – FAQ Ernst Mach Grant worldwide (1 Dec 2026 deadline for 2027/28; not a full degree; own funds required)', 'https://oead.at/en/study-research-teaching/overview-grants-and-scholarships/ernst-mach-grant/faq-ernst-mach-grant-worldwide');
export const AT_OEAD_ERNST_MACH_FH_FAQ = sch('OeAD – FAQ Ernst Mach Grant Fachhochschule (1 Feb 2027 deadline; bachelor at least 4 semesters)', 'https://oead.at/en/study-research-teaching/overview-grants-and-scholarships/ernst-mach-grant/faq-ernst-mach-grant-fachhochschule');
export const AT_UNIVIE_COMPETENCE = uni('University of Vienna – Competence check at VFS Education Services (Bangladesh HSC not adequate; CGPA routes; fee approx. EUR 150)', 'https://studieren.univie.ac.at/en/applying-for-a-programme/international-students/country-specific-requirements-for-admission/competence-check-at-vfs-education-services');
export const AT_TUWIEN_TUITION = uni('TU Wien – Tuition fee (Bangladesh on exemption list; EUR 726.72 otherwise)', 'https://www.tuwien.at/en/studies/admission/students-union-fee-and-tuition-fee/tuition-fee');
export const AT_UIBK_TUITION = uni('University of Innsbruck – Tuition fee and financial support (ÖH EUR 26.20 in 2026/27; Bangladesh exempt)', 'https://www.uibk.ac.at/en/admission-department/admission/tuition-fee-and-financial-support/');
export const AT_TUGRAZ_INTL_BACHELOR = uni('TU Graz – Admission Bachelor with international entrance qualification (Bangladeshi HSC not sufficient; submission periods)', 'https://www.tugraz.at/en/studying-and-teaching/studying-at-tu-graz/prospective-students/admission/bachelors-programme-with-an-international-university-entrance-qualification');
export const AT_TUGRAZ_INTL_MASTER = uni('TU Graz – Admission Master without admission procedure, international (third-country submission periods; Bangladesh competence check)', 'https://www.tugraz.at/en/studying-and-teaching/studying-at-tu-graz/prospective-students/admission/masters-programme-without-admission-procedure-with-an-international-degree');
export const AT_JKU_BACHELOR_DEADLINES = uni('JKU Linz – Bachelor/Diploma admission deadlines (non-EU/EEA six months before start)', 'https://www.jku.at/en/degree-programs/prospective-students/register-to-enroll/bachelors-degree-diploma-degree/');
export const AT_UN_BD_LDC = gov('United Nations – Bangladesh graduation status (LDC graduation extended to 24 November 2029, 29 Oct 2026)', 'https://www.un.org/ldcportal/en/content/bangladesh-graduation-status');
export const AT_JKU_ENGLISH = uni('JKU Linz – Language proficiency in English (B2: IELTS Academic 6.5 in each skill; C1: 7.0 in each skill; certificate max 2 years old)', 'https://www.jku.at/en/degree-programs/students/start-your-studies/proof-of-language-proficiency/language-proficiency-in-english/');
