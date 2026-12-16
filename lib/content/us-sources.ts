import type { SourceRef } from '@/lib/models';

/**
 * Official sources for the United States guide, each read on US_READ.
 * Confidence (internal): high = U.S. Department of State (travel.state.gov,
 * EducationUSA, U.S. Embassy Dhaka), Department of Homeland Security
 * (Study in the States / SEVP, ICE), USCIS, the Federal Register and the
 * universities themselves.
 */
const gov = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-government' });
const uni = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-university' });
const sch = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-scholarship' });

/** Read on this date; re-check within six months (D/S rule vacated Nov 2026, appeal possible; Dhaka wait times update monthly). */
export const US_READ = '2026-12-14';

// U.S. Department of State
export const US_VISA = gov('U.S. Department of State – Student visa (F-1): how to apply', 'https://travel.state.gov/content/travel/en/us-visas/study/student-visa.html');
export const US_FEES = gov('U.S. Department of State – Fees for visa services', 'https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/fees/fees-visa-services.html');
export const US_RECIPROCITY_BD = gov('U.S. Department of State – Visa reciprocity: Bangladesh', 'https://travel.state.gov/content/travel/en/us-visas/Visa-Reciprocity-and-Civil-Documents-by-Country/Bangladesh.html');
export const US_EMBASSY_EDUSA = gov('U.S. Embassy in Bangladesh – EducationUSA frequently asked questions', 'https://bd.usembassy.gov/educationusa-frequently-asked-questions/');
export const US_EDUSA_GRAD_FUNDS = gov('EducationUSA (U.S. Department of State) – Finance your studies: graduate', 'https://educationusa.state.gov/your-5-steps-us-study/finance-your-studies/graduate');
export const US_EDUSA_UG_APPLY = gov('EducationUSA (U.S. Department of State) – Complete your application: undergraduate', 'https://educationusa.state.gov/your-5-steps-us-study/complete-your-application/undergraduate');

// U.S. Department of Homeland Security / USCIS / Federal Register
export const US_SEVIS_FEE = gov('U.S. Immigration and Customs Enforcement – I-901 SEVIS fee', 'https://www.ice.gov/sevis/i901');
export const US_FUNDS = gov('Study in the States (DHS) – Financial ability', 'https://studyinthestates.dhs.gov/students/prepare/financial-ability');
export const US_WORK = gov('Study in the States (DHS) – Working in the United States', 'https://studyinthestates.dhs.gov/students/work/working-in-the-united-states');
export const US_CPT = gov('Study in the States (DHS) – F-1 Curricular Practical Training (CPT)', 'https://studyinthestates.dhs.gov/sevis-help-hub/student-records/fm-student-employment/f-1-curricular-practical-training-cpt');
export const US_OPT = gov('USCIS – Optional Practical Training (OPT) for F-1 students', 'https://www.uscis.gov/working-in-the-united-states/students-and-exchange-visitors/optional-practical-training-opt-for-f-1-students');
export const US_DS_RULE = gov('Study in the States (DHS) – Final rule: fixed time period of admission (quick facts; rule vacated 16 Nov 2026)', 'https://studyinthestates.dhs.gov/final-rule-establishing-a-fixed-time-period-of-admission-and-an-extension-of-stay-procedure-quick');
export const US_DS_FR = gov('Federal Register – Establishing a Fixed Time Period of Admission … (final rule, 17 July 2026)', 'https://www.federalregister.gov/documents/2026/07/17/2026-14439/establishing-a-fixed-time-period-of-admission-and-an-extension-of-stay-procedure-for-nonimmigrant');

// Scholarships
export const US_FULBRIGHT_BD = sch('U.S. Embassy in Bangladesh – Fulbright Foreign Student Program announcement (2027-2028)', 'https://bd.usembassy.gov/fulbright-foreign-student-program-announcement/');

// Universities (their own pages)
export const US_PSU_BD = uni('Penn State – International credentials: Bangladesh', 'https://www.psu.edu/resources/international-students/credentials/bangladesh');
export const US_UCSD_INTL = uni('UC San Diego – International student admissions', 'https://admissions.ucsd.edu/international/');
export const US_TXST_BD = uni('Texas State University – Secondary credentials: Bangladesh', 'https://www.admissions.txst.edu/future-students/international/secondary-credentials/list-by-country/bangladesh.html');
export const US_GATECH_GRAD = uni('Georgia Tech – Graduate admission: country-specific requirements', 'https://grad.gatech.edu/admissions/international/country-specific-requirements');
export const US_UNR_GRAD = uni('University of Nevada, Reno – International and three-year degree equivalency (graduate)', 'https://www.unr.edu/grad/admissions/requirements/international/equivalent-degrees');
export const US_SYRACUSE_GRAD = uni('Syracuse University – Equivalence of a U.S. bachelor’s degree', 'https://www.syracuse.edu/admissions-aid/application-process/international/graduate/equivalence-us-bachelors/');
export const US_GATECH = uni('Georgia Institute of Technology', 'https://www.gatech.edu/');
export const US_PSU = uni('Pennsylvania State University', 'https://www.psu.edu/');
export const US_SYRACUSE = uni('Syracuse University', 'https://www.syracuse.edu/');
export const US_TXST = uni('Texas State University', 'https://www.txst.edu/');
export const US_UCSD = uni('University of California San Diego', 'https://ucsd.edu/');
export const US_UNR = uni('University of Nevada, Reno', 'https://www.unr.edu/');

// Added 2026-12-14 re-verification
export const US_INTERVIEW_WAIVER = gov('U.S. Department of State – Interview waiver update (18 September 2025, effective 1 October 2025)', 'https://travel.state.gov/en/newsroom/visas/2025/interview-waiver-update-sept-18-2025.html');
export const US_WAIT_TIMES = gov('U.S. Department of State – Global visa wait times (Dhaka F/M/J; table updated monthly)', 'https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/global-visa-wait-times.html');
export const US_SOCIAL_VETTING = gov('U.S. Department of State – Expanded screening and vetting / online presence review (F-1, F-2 included)', 'https://travel.state.gov/en/newsroom/visas/2026/announcement-of-expanded-screening-and-vetting-for-visa-applicants.html');
export const US_DEPENDENTS = gov('Study in the States (DHS) – Bringing dependents (F-2: no work, part-time study)', 'https://studyinthestates.dhs.gov/dependents');
export const US_TRAINING = gov('Study in the States (DHS) – Training opportunities (CPT and OPT)', 'https://studyinthestates.dhs.gov/students/training-opportunities-in-the-united-states');
export const US_STEM_OPT = gov('USCIS – Optional Practical Training Extension for STEM Students (STEM OPT)', 'https://www.uscis.gov/working-in-the-united-states/students-and-exchange-visitors/optional-practical-training-extension-for-stem-students-stem-opt');
export const US_I765_FEE = gov('USCIS – Fee schedule: Form I-765 ($470 online / $520 paper)', 'https://www.uscis.gov/g-1055?form=i-765');
export const US_I539 = gov('USCIS – Form I-539 (alert: fixed-period final rule vacated 16 November 2026)', 'https://www.uscis.gov/i-539');
export const US_INTEGRITY = gov('Federal Register – USCIS Immigration Fees Required by HR-1 (Visa Integrity Fee: future publication)', 'https://www.govinfo.gov/content/pkg/FR-2025-07-22/html/2025-13738.htm');

// Added 2026-12-14 reader-test fixes (IELTS target, D/S, timeline)
export const US_EDUSA_UG_TESTS = gov('EducationUSA (U.S. Department of State) – Prepare for standardized tests: undergraduate (no national entrance exam)', 'https://educationusa.state.gov/node/2741');
export const US_EDUSA_CC_TESTS = gov('EducationUSA (U.S. Department of State) – Prepare for standardized tests: community college (own assessment / Intensive English Programs)', 'https://educationusa.state.gov/node/2737');
export const US_EDUSA_IEP = gov('EducationUSA (U.S. Department of State) – Intensive English Programs and conditional admission', 'https://educationusa.state.gov/educationusa.state.gov/node/764.html');
export const US_SITS_ELT = gov('Study in the States (DHS) – English language training and pathway programs', 'https://studyinthestates.dhs.gov/english-language-training');
export const US_SITS_I20 = gov('Study in the States (DHS) – Students and the Form I-20 (SEVIS fee needs the I-20; visa 365 days, entry 30 days)', 'https://studyinthestates.dhs.gov/help/form-i-20');
export const US_SITS_MAINTAIN = gov('Study in the States (DHS) – Maintaining status (DSO first, program extension before end date, 60 days after completion)', 'https://studyinthestates.dhs.gov/maintaining-status');
export const US_SITS_365 = gov('Study in the States (DHS) – Student visa guidance: issued up to 365 days before start (was 120 days), entry 30 days', 'https://studyinthestates.dhs.gov/2023/05/what-to-know-about-new-student-visa-guidance');
export const US_EMBASSY_VISAS = gov('U.S. Embassy in Bangladesh – Visas (schedule in country of residence; social media public for F applicants)', 'https://bd.usembassy.gov/visas/');
