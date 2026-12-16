import type { SourceRef } from '@/lib/models';

/**
 * Official sources for the Australia guide, each read on AU_READ.
 * Confidence (internal): high = Department of Home Affairs, Department of
 * Education / Study Australia, DFAT (Australia Awards), the Australian High
 * Commission in Dhaka and the universities themselves.
 */
const gov = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-government' });
const uni = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-university' });
const sch = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-scholarship' });

/** Read on this date; re-check within six months. */
export const AU_READ = '2026-12-14';

// Department of Home Affairs
export const AU_VISA = gov('Department of Home Affairs – Student visa (subclass 500)', 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500');
export const AU_485 = gov('Department of Home Affairs – Temporary Graduate visa (subclass 485)', 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/temporary-graduate-485');
export const AU_485_PHE = gov('Department of Home Affairs – Temporary Graduate visa: Post-Higher Education Work stream', 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/temporary-graduate-485/post-higher-education-work');
export const AU_HEALTH = gov('Department of Home Affairs – Health requirement', 'https://immi.homeaffairs.gov.au/help-support/meeting-our-requirements/health');
export const AU_HC_DHAKA = gov('Australian High Commission, Bangladesh – Visas and migration (biometrics, AVAC Dhaka)', 'https://bangladesh.embassy.gov.au/daca/05.html');
export const AU_VFS_BD = gov('Australian Visa Application Centre, Bangladesh (VFS Global, for the Department of Home Affairs)', 'https://visa.vfsglobal.com/bgd/en/aus');

export const AU_500_CHANGES = gov('Department of Home Affairs – Changes to Student visa application rules (subclasses 500 & 590), from 2 October 2026', 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/changes-to-student-visa-application-rules-500-590');
export const AU_500_APPLYING_IN = gov('Department of Home Affairs – Applying for a Student visa or Student Guardian visa while in Australia (exemptions)', 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/changes-to-student-visa-application-rules-500-590/applying-in-australia');
export const AU_500_FAMILY = gov('Department of Home Affairs – Including or adding family members (Student visa)', 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/changes-to-student-visa-application-rules-500-590/family-members');
export const AU_485_FAMILY = gov('Department of Home Affairs – Changes to Temporary Graduate visa (subclass 485) family member rules, from 13 November 2026', 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/changes-to-temporary-graduate-visa-subclass-485-family-member-rules');
export const AU_GS = gov('Department of Home Affairs – Genuine Student requirement', 'https://immi.homeaffairs.gov.au/supporting/Pages/Student/genuine-temporary-entrant.aspx');
export const AU_DOC_TOOL = gov('Department of Home Affairs – Document Checklist Tool (Student visa)', 'https://immi.homeaffairs.gov.au/visas/web-evidentiary-tool');
export const AU_ENGLISH_INST = gov('Federal Register of Legislation – Migration (English Language Tests and Evidence Exemptions for Subclass 500 (Student) Visas) Instrument 2025', 'https://www.legislation.gov.au/F2025L00906/asmade/2025-08-06/text/original/epub/OEBPS/document_1/document_1.html');
export const AU_FINANCE_INST = gov('Federal Register of Legislation – Migration (LIN 19/198: Evidence of financial capacity – Subclass 500 and 590) Instrument 2019, compilation 10 May 2024', 'https://www.legislation.gov.au/F2019L01366/2024-05-10/2024-05-10/text/original/pdf');
export const AU_FEES_2026 = gov('Federal Register of Legislation – Home Affairs Legislation Amendment (2026 Measures No. 1) Regulations 2026 (visa charges from 1 July 2026)', 'https://www.legislation.gov.au/F2026L00874/asmade/2026-06-30/es/original/pdf');
export const AU_ONSHORE_CHARGE = gov('Federal Register of Legislation – Migration Amendment (Onshore Application Charge and Other Measures) Regulations 2026 (AUD 1,500 from 28 November 2026)', 'https://www.legislation.gov.au/F2026L01607/asmade/2026-11-27/es/original/pdf');
export const AU_STUDY_500 = gov('Study Australia (Australian Government) – Student visa (subclass 500)', 'https://www.studyaustralia.gov.au/en/plan-your-move/your-guide-to-visas/student-visa-subclass-500');
export const AU_HEALTH_INSURANCE = gov('Department of Home Affairs – Adequate health insurance for visa holders', 'https://immi.homeaffairs.gov.au/help-support/meeting-our-requirements/health/adequate-health-insurance');

// Department of Education / Study Australia
export const AU_COSTS = gov('Study Australia (Australian Government) – Living and education costs', 'https://www.studyaustralia.gov.au/en/life-in-australia/living-and-education-costs');
export const AU_ACCOM = gov('Study Australia (Australian Government) – Accommodation', 'https://www.studyaustralia.gov.au/en/life-in-australia/accommodation');
export const AU_LOCATIONS = gov('Study Australia (Australian Government) – Locations in Australia', 'https://www.studyaustralia.gov.au/en/life-in-australia/locations-in-australia');
export const AU_RTP = gov('Department of Education – Research Training Program (RTP)', 'https://www.education.gov.au/research-block-grants/research-training-program');
export const AU_RTP_FAQ = gov('Department of Education – RTP: Frequently Asked Questions for students', 'https://www.education.gov.au/research-block-grants/research-training-program/research-training-program-frequently-asked-questions-students');

// Australia Awards (DFAT)
export const AU_AWARDS_BD = sch('DFAT – Australia Awards Bangladesh: information for the 2027 intake', 'https://www.dfat.gov.au/sites/default/files/australia-awards-bangladesh-information-for-intake.pdf');
export const AU_AWARDS_HANDBOOK = sch('DFAT – Australia Awards Scholarships Policy Handbook', 'https://www.dfat.gov.au/sites/default/files/aus-awards-scholarships-policy-handbook.pdf');
export const AU_AWARDS_SITE = sch('Australia Awards Bangladesh', 'https://australiaawardsbangladesh.org/');

// Universities (their own websites)
export const AU_UNSW_TABLE = uni('UNSW Sydney – 2027 international undergraduate entry requirements table', 'https://www.unsw.edu.au/content/dam/pdfs/future-students/2027-int-ug-entry-table.pdf');
export const AU_MONASH_MIN = uni('Monash University – Minimum entry requirements', 'https://www.monash.edu/admissions/entry-requirements/minimum');
export const AU_MELB_UG = uni('University of Melbourne – International undergraduate entry requirements', 'https://study.unimelb.edu.au/how-to-apply/undergraduate-study/international-applications/entry-requirements');
export const AU_UQ_UG = uni('The University of Queensland – Review undergraduate entry requirements', 'https://study.uq.edu.au/admissions/undergraduate/review-entry-requirements');
export const AU_ADELAIDE = uni('Adelaide University', 'https://adelaide.edu.au/');
export const AU_ANU = uni('Australian National University', 'https://www.anu.edu.au/');
export const AU_MELBOURNE = uni('University of Melbourne', 'https://www.unimelb.edu.au/');
export const AU_MONASH = uni('Monash University', 'https://www.monash.edu/');
export const AU_SYDNEY = uni('University of Sydney', 'https://www.sydney.edu.au/');
export const AU_UNSW = uni('UNSW Sydney', 'https://www.unsw.edu.au/');
export const AU_UQ = uni('The University of Queensland', 'https://www.uq.edu.au/');
export const AU_UWA = uni('University of Western Australia', 'https://www.uwa.edu.au/');
