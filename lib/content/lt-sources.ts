import type { SourceRef } from '@/lib/models';

/**
 * Official sources for the Lithuania guide, each read on LT_READ.
 * Confidence (internal): high = the Migration Department under the Ministry
 * of the Interior (migracija.lrv.lt / Migris), the European Commission's EU
 * Immigration Portal page for Lithuania (built from the same Lithuanian
 * rules), and Study in Lithuania (the national study-promotion body under
 * the Ministry of Education, Science and Sport); medium = the universities'
 * own pages for their admission, tuition and migration guidance.
 */
const gov = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-government' });
const uni = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-university' });

/** Read on this date; re-check within six months. */
export const LT_READ = '2026-12-14';

// Migration Department under the Ministry of the Interior (migracija.lrv.lt / Migris)
export const LT_MIGRIS_FEES = gov('Migration Department under the Ministry of the Interior – State fees for residence permits', 'https://migracija.lrv.lt/en/services/state-fees-for-services/residence-permits/');
export const LT_MIGRIS_SINCE2020 = gov('Migration Department under the Ministry of the Interior – Residence permits since 2020', 'https://migracija.lrv.lt/en/activities/identity-documents/residence-permits-documents/residence-permits-since-2020/');

// EU Immigration Portal, Lithuania page (European Commission, built from Lithuania's own rules)
export const LT_EU_PORTAL = gov('EU Immigration Portal – Student in Lithuania', 'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/student-lithuania_en');

// Study in Lithuania (national study-promotion body, Ministry of Education, Science and Sport)
export const LT_STUDYIN_VISAS = gov('Study in Lithuania – Visas and Permits', 'https://studyin.lt/how-to-apply/visas-and-permits/');
export const LT_STUDYIN_FEES = gov('Study in Lithuania – Tuition Fees', 'https://studyin.lt/how-to-apply/tuition-fees/');
export const LT_STUDYIN_SCHOLARSHIPS = gov('Study in Lithuania – Scholarships', 'https://studyin.lt/scholarships/');

// Universities (their own pages)
export const LT_VU = uni('Vilnius University', 'https://www.vu.lt/en');
export const LT_VU_BACHELORS = uni("Vilnius University – Apply to Bachelor's Studies", 'https://www.vu.lt/en/admissions/admissions-to-bachelor-studies');
export const LT_VU_TUITION = uni('Vilnius University – Tuition Fees', 'https://www.vu.lt/en/students/services-for-students/finance/tuition-fees');
export const LT_KTU = uni('Kaunas University of Technology (KTU)', 'https://en.ktu.edu/');
export const LT_KTU_BACHELORS = uni("Kaunas University of Technology – Bachelor's and Integrated studies (Admissions)", 'https://admissions.ktu.edu/bachelor/');
export const LT_VMU = uni('Vytautas Magnus University (VMU)', 'https://www.vdu.lt/en/');
export const LT_VMU_DEGREE = uni('Vytautas Magnus University – Admission to Degree Studies', 'https://www.vdu.lt/en/studies/degree-studies/');
export const LT_VMU_TUITION = uni('Vytautas Magnus University – Tuition fees', 'https://www.vdu.lt/en/studies/degree-studies/tuition-fees/');
export const LT_ISM = uni('ISM University of Management and Economics', 'https://www.ism.lt/en');
export const LT_ISM_MIGRATION = uni('ISM University of Management and Economics – Migration (Temporary Residence Permit guide)', 'https://www.ism.lt/en/migration/');

export const LT_MIGRA_WORK = gov('Migration Department – Student work hours from 22 May 2026 (9 Sep 2026)', 'https://migracija.lrv.lt/lt/naujienos/migracijos-departamentas-primena-bakalauro-studiju-1-ir-2-kurso-uzsienieciai-studentai-dirbti-gali-20-valandu-per-savaite-J3b/');
export const LT_STUDYIN_WORK = gov('Study in Lithuania – Work in Lithuania', 'https://studyin.lt/about-lithuania/work-in-lithuania/');
export const LT_STUDYIN_FAQ = gov('Study in Lithuania – FAQ', 'https://studyin.lt/faq/');
export const LT_EMBASSY_DELHI = gov('Embassy of Lithuania in New Delhi – About us (accredited to Bangladesh)', 'https://in.mfa.lt/en/about-us/184');
export const LT_VU_PROGRAMME = uni('Vilnius University – Global Marketing (apply.vu.lt, Bangladesh OMPT requirement)', 'https://apply.vu.lt/courses/course/156-global-marketing');

export const LT_EMBASSY_TRP = gov('Embassy of Lithuania in New Delhi – Residence permits and national D visa (updated 2026-06-16)', 'https://in.mfa.lt/en/travel-and-residence/coming-to-lithuania/residence-permits-and-national-d-visa/124');
export const LT_HCCH_BD = gov('HCCH – Lithuania objection to Bangladesh Apostille accession (27 Jan 2025)', 'https://www.hcch.net/en/instruments/conventions/status-table/notifications/?csid=1533&disp=type');
export const LT_SKVC_BD = gov('SKVC (Centre for Quality Assessment in Higher Education) – Country Specific Requirements, Bangladesh', 'https://www.skvc.lt/default/en/60/apply/country_specific');
export const LT_EU_FAMILY = gov('EU Immigration Portal – Family member in Lithuania', 'https://home-affairs.ec.europa.eu/policies/migration-and-asylum/eu-immigration-portal/family-member-lithuania_en');
export const LT_VMU_SCHOLARSHIPS = uni('Vytautas Magnus University – Scholarships for International Students', 'https://www.vdu.lt/en/studies/scholarships/');
export const LT_KTU_MASTER = uni("Kaunas University of Technology – Master's studies (Admissions)", 'https://admissions.ktu.edu/master/');
export const LT_KTU_2027 = uni('Kaunas University of Technology – Admissions for International Students 2027', 'https://admissions.ktu.edu/news/ktu-opens-admissions-for-international-students-2027/');
export const LT_ISM_ADMISSION = uni('ISM University of Management and Economics – Admission', 'https://www.ism.lt/en/admission/');
export const LT_VU_DORM = uni('Vilnius University Dormitories – Accommodation and prices', 'https://www.bustas.vu.lt/en/accommodation/');
export const LT_VU_MASTER_EXAMPLE = uni('Vilnius University – Eastern European and Russian Studies (master example: deadline, IELTS, waiver)', 'https://www.tspmi.vu.lt/en/master-studies/eastern-european-and-russian-studies/');
