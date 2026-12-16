import type { SourceRef } from '@/lib/models';

/**
 * Official sources for the Malta guide, built the same way as
 * pl-sources.ts / my-sources.ts: every fact traces back to one of these.
 * Confidence (internal): high = Identità (identita.gov.mt / expatriates FAQ),
 * the Maltese government's own residence-permit agency (renamed from
 * "Identity Malta Agency"), whose Expatriates Unit issues the study
 * residence permit, and the ELT Council / Jobsplus pages on third-country
 * students working while studying; medium = the University of Malta's (UM)
 * own official pages (um.edu.mt), MCAST's own official pages (mcast.edu.mt),
 * and myscholarship.gov.mt (the Maltese government's own scholarships
 * portal). Malta is an EU/Schengen member state, and its visa, residence,
 * work-rights and post-study rules are read fresh from Malta's own official
 * pages — nothing is carried over from the EU guides built earlier this
 * session (Poland's, Lithuania's, the Czech Republic's, Slovenia's,
 * Hungary's, Austria's, Switzerland's, the Netherlands', Ireland's,
 * France's, Denmark's or Spain's) or from Malaysia's.
 */
const gov = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-government' });
const uni = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-university' });
const rank = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'ranking-publisher' });

/** Read on this date; re-check within six months. */
export const MT_READ = '2026-12-14';

// Identità (Identity Malta Agency) — identita.gov.mt, Malta's own residence-permit authority
export const MT_IDENTITA_STUDY_FAQ = gov('Identità – Frequently Asked Questions: Expatriates / Non-EU Non-Employment / Study', 'https://identita.gov.mt/frequently-asked-questions/expatriates/non-eu-non-employment/study/');
export const MT_IDENTITA_STUDY_PERMIT = gov('Identità – Expatriates Unit: Study, Research, Trainees, Volunteers & Interns (study fee EUR 50)', 'https://identita.gov.mt/expatriates-unit-main-page/noneu-nationals/non-employment-permits/study-research-trainees-volunteers-interns/');
export const MT_IDENTITA_CVU_STUDENT = gov('Identità Central Visa Unit – Student Visa: Courses Exceeding 90 Days (National D visa)', 'https://identita.gov.mt/central-visa-unit-student-visa-courses-exceeding-90-days/');
export const MT_IDENTITA_CVU_EMPLOYMENT = gov('Identità Central Visa Unit – Student Visa: Employment (20 hours/week; degree students from first year)', 'https://identita.gov.mt/central-visa-unit-student-visa-employment/');
export const MT_IDENTITA_BRANCHES = gov('Identità Central Visa Unit – Visa Extended Service Branches (Dhaka: Borak Mehnur 51/B, Banani)', 'https://identita.gov.mt/central-visa-unit-visa-extended-service-branches/');
export const MT_IDENTITA_WORKING_RESIDING = gov('Identità – Working & Residing in Malta (National D visa via VFS, about eight weeks)', 'https://identita.gov.mt/working-residing-in-malta/');
export const MT_IDENTITA_FAMILY_POLICY = gov('Identità – Family Members Policy (median wage EUR 18,940 + 20% per family member; after one year)', 'https://identita.gov.mt/expatriates-unit-main-page/noneu-nationals/non-employment-permits/family-members-policy/');
export const MT_IDENTITA_FORM_N03 = gov('Identità – Form N.03: Stay for Job-Searching or Entrepreneurship (9 months; 60% equivalised threshold)', 'https://identita.gov.mt/wp-content/uploads/2025/09/FORM-N.03.pdf');
export const MT_IDENTITA_EXTENSION_REQ = gov('Identità Central Visa Unit – Extension of Stay Requirements (funds 75% of minimum wage/month; insurance EUR 30,000)', 'https://identita.gov.mt/central-visa-unit-extension-of-stay-in-malta-requirements/');
export const MT_VFS_BD = gov('VFS Global – Malta Extended Services, Bangladesh (service charge BDT 13,935 standard / BDT 20,900 extended)', 'https://www.vfsglobal.com/one-pager/malta-extended-services/bangladesh/english/index.html');
export const MT_DIER_MIN_WAGE = gov('DIER (Malta) – National Minimum Wage 2026 (EUR 229.44/week, age 18+)', 'https://dier.gov.mt/en/services/employment-conditions/wages/national-minimum-wage/');
export const MT_JOBSPLUS_TCN = gov('Jobsplus – Employing Non-EU Nationals / Third Country National Students (Employment Licence)', 'https://jobsplus.gov.mt/find-candidates/non-eu-nationals-tcns');

// ELT Council — eltcouncil.gov.mt (English Language Teaching Council, a Maltese government body)
export const MT_ELTCOUNCIL_TCN_WORK = gov('ELT Council – Procedure for third-country students seeking employment in Malta (PDF)', 'https://eltcouncil.gov.mt/wp-content/uploads/2019/08/Procedure-for-TCN-Students-seeking-employment-in-Malta.pdf');

// MFHEA — Malta Further & Higher Education Authority, mfhea.mt
export const MT_MFHEA_OVERVIEW = gov('Malta Further & Higher Education Authority (MFHEA) – Overview', 'https://mfhea.mt/overview/');
export const MT_MFHEA_INSTITUTIONS = gov('MFHEA – Qualifications Recognition: list of licensed institutions', 'https://qualifications.mfhea.gov.mt/#/institutions');
export const MT_MFHEA_VERIFY = gov('MFHEA – Enrolment Guidelines: How to verify your school in Malta (licence + programme accreditation)', 'https://mfhea.mt/enrolment-guidelines-how-to-verify-your-school-in-malta/');
export const MT_MFHEA_LICENSED_LIST = gov('MFHEA – List of Licensed Providers and Accredited Programmes', 'https://mfhea.mt/list-of-licensed-providers-and-accredited-programmes/');

// myscholarship.gov.mt — the Maltese government's own scholarships portal
export const MT_MYSCHOLARSHIP_HOME = gov('myscholarship.gov.mt – Welcome (Malta government scholarship schemes)', 'https://myscholarship.gov.mt/en/');
export const MT_ENDEAVOUR_II = gov('myscholarship.gov.mt – Endeavour II Scholarships Scheme (5th Call 2026; permanent residence permit mandatory for foreign nationals)', 'https://myscholarship.gov.mt/en/services/endeavour-ii/');
export const MT_CSC_SHARED = gov('Commonwealth Scholarship Commission (UK) – Commonwealth Shared Scholarships (for study in the UK; Bangladesh eligible)', 'https://cscuk.fcdo.gov.uk/scholarships/commonwealth-shared-scholarships-applications/');

// University of Malta (UM) — um.edu.mt
export const MT_UM_FEES_NON_EU = uni('University of Malta – Tuition Fees payable by Non-EU & Non-EEA students (PDF)', 'https://www.um.edu.mt/__data/assets/pdf_file/0009/363186/FeesNonEUStudents.pdf');
export const MT_UM_TUITION_FEES = uni('University of Malta – Tuition Fees (International Office)', 'https://www.um.edu.mt/international/students/tuitionfees/');
export const MT_UM_ENGLISH = uni('University of Malta – English language requirements', 'https://www.um.edu.mt/international/students/englishlanguagerequirements/');
export const MT_UM_DATES_DEADLINES = uni('University of Malta – Dates and deadlines', 'https://www.um.edu.mt/study/datesanddeadlines/');
export const MT_UM_SCHOLARSHIPS = uni('University of Malta – Scholarships (International Office)', 'https://www.um.edu.mt/study/feesfunding/scholarships/');
export const MT_UM_DOCTORAL_SCHOLARSHIPS = uni('University of Malta – Doctoral School: Scholarships and Grants', 'https://www.um.edu.mt/doctoralschool/feesfunding/');
export const MT_UM_BANGLADESH = uni('University of Malta – Country-specific qualifications: Bangladesh', 'https://www.um.edu.mt/study/admissionsadvice/international/country-specificqualifications/bangladesh');

// MCAST — Malta College of Arts, Science and Technology, mcast.edu.mt
export const MT_MCAST_FEES_NON_EU = uni('MCAST – Fee & Payments for non-EU Candidates', 'https://mcast.edu.mt/fee-payments-for-non-eu-candidates/');
export const MT_MCAST_PAYMENT_SCHEDULE = uni('MCAST – International Students Course Fee Payment Schedule 2026/2027 (PDF)', 'https://mcast.edu.mt/wp-content/uploads/Payment-Schedule-2026-2027-DatesAmended.pdf');
export const MT_UM_LIVING_COSTS = uni('University of Malta – Living costs for international students (shared room EUR 550–700/month; food EUR 450/month)', 'https://www.um.edu.mt/international/international/livingcosts');

// QS World University Rankings 2027 (topuniversities.com)
export const MT_UM_QS = rank('QS World University Rankings 2027 – University of Malta (topuniversities.com)', 'https://www.topuniversities.com/universities/university-malta');
// MCAST was not found listed in the QS World University Rankings 2027 search — checked against the ranking's own university search.
export const MT_QS_SEARCH = rank('QS World University Rankings – university search (topuniversities.com)', 'https://www.topuniversities.com/university-rankings/world-university-rankings/2027');
