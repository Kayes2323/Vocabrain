import type { SourceRef } from '@/lib/models';

/**
 * Official sources for the New Zealand guide, each read on NZ_READ.
 * Confidence (internal): high = Immigration New Zealand, Education New
 * Zealand (Study with New Zealand, Manaaki scholarships) and the universities
 * themselves.
 */
const gov = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-government' });
const uni = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-university' });
const sch = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-scholarship' });

/** Read on this date; re-check within six months. */
export const NZ_READ = '2026-12-14';

// Immigration New Zealand
export const NZ_VISA = gov('Immigration New Zealand – Fee Paying Student Visa', 'https://www.immigration.govt.nz/visas/fee-paying-student-visa/');
export const NZ_PSW = gov('Immigration New Zealand – Post-Study Work Visa', 'https://www.immigration.govt.nz/visas/post-study-work-visa/');
export const NZ_TB = gov('Immigration New Zealand – Countries with a low incidence of tuberculosis', 'https://www.immigration.govt.nz/process-to-apply/applying-for-a-visa/providing-evidence-and-documents-to-support-your-visa-application/health-requirements/countries-with-a-low-incidence-of-tuberculosis/');
export const NZ_WORK = gov('Immigration New Zealand – Working on a student visa', 'https://www.immigration.govt.nz/study/once-you-have-a-student-visa/working-on-a-student-visa/');
export const NZ_CONDITIONS = gov('Immigration New Zealand – Check or change your student visa conditions', 'https://www.immigration.govt.nz/study/once-you-have-a-student-visa/check-or-change-your-student-visa-conditions/');
export const NZ_WAIT = gov('Immigration New Zealand – Student visa wait times', 'https://www.immigration.govt.nz/study/for-education-providers/data-and-processing-times-for-international-student-visas/student-visa-wait-times/');
export const NZ_IVL = gov('Immigration New Zealand – Paying the International Visitor Levy', 'https://www.immigration.govt.nz/process-to-apply/applying-for-a-visa/fees-processing-times-and-refunds/paying-the-international-visitor-levy/');
export const NZ_FAMILY = gov('Immigration New Zealand – Bringing family if you have a student visa', 'https://www.immigration.govt.nz/process-to-apply/once-you-have-a-visa/bringing-family-to-new-zealand/bringing-family-on-a-student-visa/');
export const NZ_PANEL = gov('Immigration New Zealand – Doctors who can do X-rays and medical examinations', 'https://www.immigration.govt.nz/process-to-apply/applying-for-a-visa/providing-evidence-and-documents-to-support-your-visa-application/health-requirements/doctors-who-can-do-x-rays-and-medical-examinations/');
export const NZ_PARTNER_GUIDE = gov('Immigration New Zealand – Partnership-Based Temporary Visa Guide (INZ 1199, November 2026)', 'https://www.immigration.govt.nz/assets/inz/documents/forms-and-guides/Partnership-Based-Temporary-Visa-Guide-INZ-1199PDF-453KB.pdf');
export const NZ_PARTNER_VISITOR = gov('Immigration New Zealand – Partner of a Student Visitor Visa', 'https://www.immigration.govt.nz/visas/partner-of-a-student-visitor-visa/');
export const NZ_CHILD_VISITOR = gov('Immigration New Zealand – Child of a Student Visitor Visa', 'https://www.immigration.govt.nz/visas/child-of-a-student-visitor-visa/');
export const NZ_CHILD_STUDENT = gov('Immigration New Zealand – Dependent Child Student Visa', 'https://www.immigration.govt.nz/visas/dependent-child-student-visa/');
export const NZ_EVISA = gov('Immigration New Zealand – Manage your visa and passport (eVisa)', 'https://www.immigration.govt.nz/process-to-apply/once-you-have-a-visa/manage-your-visa-and-passport/');
export const NZ_BIOMETRICS = gov('Immigration New Zealand – Collecting and using biometric information', 'https://www.immigration.govt.nz/process-to-apply/applying-for-a-visa/providing-evidence-and-documents-to-support-your-visa-application/identity-information/collecting-and-using-biometric-information/');
export const NZ_NZQF = gov('New Zealand Qualifications Authority – Bachelor of Arts (Level 7)', 'https://www.nzqa.govt.nz/nzqf/search/viewQualification.do?selectedItemKey=VI0002');
export const NZ_ONLINE = gov('Immigration New Zealand – New student visa application form and system', 'https://www.immigration.govt.nz/about-us/news-centre/new-student-visa-application-form-and-system/');

// Education New Zealand
export const NZ_COSTS = gov('Study with New Zealand (Education New Zealand) – Tuition fees and cost of living', 'https://www.studywithnewzealand.govt.nz/en/plan-your-studies/cost-of-living');
export const NZ_PHD = gov('Study with New Zealand (Education New Zealand) – PhD study', 'https://www.studywithnewzealand.govt.nz/en/study-options/higher-education/phd');
export const NZ_MANAAKI = sch('Manaaki New Zealand Scholarships (Education New Zealand) – Check eligible countries', 'https://www.nzscholarships.govt.nz/check-eligible-countries');

// Universities (their own pages)
export const NZ_WAIKATO_ENTRY = uni('University of Waikato – Entry requirements for international students', 'https://www.waikato.ac.nz/study/apply/international/entry-requirements-for-international-students/');
export const NZ_MASSEY_ENTRY = uni('Massey University – Entry requirements for international students', 'https://www.massey.ac.nz/study/entry-requirements-to-study-at-massey/entry-requirements-for-international-students/');
export const NZ_AUT_ENTRY = uni('AUT – International student entry requirements', 'https://www.aut.ac.nz/study/entry-requirements/international-student-entry-requirements');
export const NZ_LINCOLN_ENTRY = uni('Lincoln University – Overseas undergraduate entry criteria', 'https://www.lincoln.ac.nz/study/apply-and-enrol/apply/international-undergraduate-entry-criteria/');
export const NZ_VUW_ENTRY = uni('Te Herenga Waka—Victoria University of Wellington – Entry requirements (international)', 'https://www.wgtn.ac.nz/international/applying/entry-requirements');
export const NZ_AUT = uni('Auckland University of Technology', 'https://www.aut.ac.nz/');
export const NZ_LINCOLN = uni('Lincoln University', 'https://www.lincoln.ac.nz/');
export const NZ_MASSEY = uni('Massey University', 'https://www.massey.ac.nz/');
export const NZ_VUW = uni('Te Herenga Waka—Victoria University of Wellington', 'https://www.wgtn.ac.nz/');
export const NZ_AUCKLAND = uni('University of Auckland', 'https://www.auckland.ac.nz/');
export const NZ_OTAGO = uni('University of Otago', 'https://www.otago.ac.nz/');
export const NZ_WAIKATO = uni('University of Waikato', 'https://www.waikato.ac.nz/');
export const NZ_AUT_MANAAKI = uni('AUT – Manaaki New Zealand Scholarships FAQs', 'https://www.aut.ac.nz/study/fees-and-scholarships/scholarships-and-awards-at-aut/manaaki-new-zealand-government-scholarships/manaaki-new-zealand-scholarships-faqs');
export const NZ_MASSEY_FEES = uni('Massey University – Tuition fees for international students', 'https://www.massey.ac.nz/study/fees-and-funding/tuition-fees-for-international-students/');
export const NZ_AUCKLAND_FEES = uni('University of Auckland – Undergraduate fees for international students', 'https://www.auckland.ac.nz/en/study/fees-and-money-matters/tuition-fees/international-student-fees/undergraduate-international-fees.html');
export const NZ_MASSEY_GRANT_UG = uni('Massey University – Undergraduate International Study Grants (2027)', 'https://www.massey.ac.nz/study/scholarships-and-awards/undergraduate-international-study-grants/');
export const NZ_MASSEY_GRANT_PG = uni('Massey University – Postgraduate International Study Grants (2027)', 'https://www.massey.ac.nz/study/scholarships-and-awards/postgraduate-international-study-grants/');
export const NZ_MASSEY_INSURANCE = uni('Massey University – Insurance for international students', 'https://www.massey.ac.nz/study/international-students/insurance-for-international-students/');
export const NZ_MASSEY_NONTUITION = uni('Massey University – Non-tuition fees', 'https://www.massey.ac.nz/study/fees-and-funding/non-tuition-fees/');
export const NZ_WAIKATO_FEES = uni('University of Waikato – International Tuition Fees and Costs', 'https://www.waikato.ac.nz/study/fees-costs/international-tuition-costs/');
