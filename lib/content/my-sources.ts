import type { SourceRef } from '@/lib/models';

/**
 * Official sources for the Malaysia guide, built the same way as
 * es-sources.ts / dk-sources.ts: every fact traces back to one of these.
 * Confidence (internal): high = the Immigration Department of Malaysia's own
 * imi.gov.my (the authority that actually issues the Student Pass and the
 * eVAL/SEV) and Education Malaysia Global Services' own
 * educationmalaysia.gov.my / visa.educationmalaysia.gov.my (EMGS — a company
 * limited by guarantee under the Ministry of Higher Education and the
 * MANDATORY, centralised gateway through which every international
 * student's visa/pass application to a Malaysian institution is processed;
 * EMGS screens the application and forwards it to the Immigration
 * Department, which alone issues the electronic Visa Approval Letter (eVAL)
 * and later endorses the Student Pass in the passport after arrival — this
 * two-body EMGS→Immigration structure is Malaysia's own system and is NOT
 * modelled on the single-national-immigration-office pattern used in the
 * Europe-focused guides built earlier this session); medium = the Ministry
 * of Higher Education's own MOHE scholarship portal (biasiswa.mohe.gov.my)
 * and university admissions/fee pages. The High Commission of Malaysia in
 * Dhaka (kln.gov.my) is also official-government. Malaysia is NOT an
 * EU/Schengen country and its visa, work-rights and post-study rules are
 * read fresh from Malaysia's own official pages — nothing is carried over
 * from the European guides (Spain's, Denmark's, Austria's, Hungary's,
 * Switzerland's, the Netherlands', Ireland's, France's, Slovenia's, the
 * Czech Republic's or Lithuania's) or from the South Korea university layer.
 */
const gov = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-government' });
const sch = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-scholarship' });
const uni = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-university' });

/** Read on this date; re-check within six months. */
export const MY_READ = '2026-12-14';

// Immigration Department of Malaysia (imi.gov.my) — Ministry of Home Affairs
export const MY_IMI_STUDENT_PASS = gov('Immigration Department of Malaysia – Student Pass', 'https://www.imi.gov.my/index.php/en/main-services/pass/student-pass/');
export const MY_IMI_SEV_LIST = sch('EMGS – SEV Required Countries', 'https://visa.educationmalaysia.gov.my/guidelines/sev-required-countries');

// Education Malaysia Global Services (EMGS) — educationmalaysia.gov.my / visa.educationmalaysia.gov.my
export const MY_EMGS_FAQ = sch('EMGS – Application Guide FAQ (How to Study in Malaysia)', 'https://educationmalaysia.gov.my/get-in-touch/faq');
export const MY_EMGS_REQUIRED_DOCS = sch('EMGS – Required Documents for a Student Visa Application', 'https://visa.educationmalaysia.gov.my/guidelines/required-documents');
export const MY_EMGS_INSURANCE = sch('EMGS – Insurance (medical insurance scheme for international students)', 'https://visa.educationmalaysia.gov.my/guidelines/insurance-new-2026');
export const MY_EMGS_GRADUATE_PASS = sch('EMGS – Graduate Pass', 'https://visa.educationmalaysia.gov.my/graduate-pass');
export const MY_EMGS_COST_OF_LIVING = sch('EMGS – Cost of Living for International Students in Malaysia', 'https://educationmalaysia.gov.my/plan-your-studies/plan-your-budget/cost-of-living');
export const MY_EMGS_PART_TIME_WORK = sch('EMGS Hub – Part-time job while studying?', 'https://hub.emgs.com.my/part-time-job-while-studying/');

// High Commission of Malaysia, Dhaka (kln.gov.my) — Ministry of Foreign Affairs Malaysia
export const MY_KLN_DHAKA = gov('High Commission of Malaysia, Dhaka', 'https://www.kln.gov.my/web/bgd_dhaka/home');

// Ministry of Higher Education (MOHE) — biasiswa.mohe.gov.my
export const MY_MOHE_MIS_PORTAL = sch('MOHE – Malaysia International Scholarship (MIS) portal', 'https://biasiswa.mohe.gov.my/INTER/');
export const MY_MOHE_MIS_GUIDELINES = sch('MOHE – Guidelines for the Application of the Malaysia International Scholarship (MIS) 2026', 'https://biasiswa.mohe.gov.my/INTER/doc/MIS/Guidelines%20MIS%202026.pdf');

// Universiti Malaya (UM) — study.um.edu.my
export const MY_UM_FAQ = uni('Universiti Malaya – FAQs & Info (Study@UM)', 'https://study.um.edu.my/faqs-amp-info');
export const MY_UM_INTERNATIONAL = uni('Universiti Malaya – International Student (arrival guide)', 'https://study.um.edu.my/international-student');
export const MY_UM_HOW_TO_APPLY = uni('Universiti Malaya – How To Apply', 'https://study.um.edu.my/how-to-apply');

// Universiti Putra Malaysia (UPM) — akademik.upm.edu.my
export const MY_UPM_INTL_ADMISSION = uni('UPM – International Student Admission', 'https://akademik.upm.edu.my/international_student_admission-3955');
export const MY_UPM_FEES = uni('UPM – International Undergraduate Studies Fees (First Semester 2016/2017 document — NOT current fees)', 'https://eng.upm.edu.my/upload/dokumen/FKJUR1_FEES_FOR_INTER_STD.pdf');

// Universiti Kebangsaan Malaysia (UKM)
export const MY_UKM_QS = uni('QS World University Rankings 2027 – Universiti Kebangsaan Malaysia (topuniversities.com)', 'https://www.topuniversities.com/universities/universiti-kebangsaan-malaysia-ukm');

// Universiti Teknologi Malaysia (UTM)
export const MY_UTM_QS = uni('QS World University Rankings 2027 – Universiti Teknologi Malaysia (topuniversities.com)', 'https://www.topuniversities.com/universities/universiti-teknologi-malaysia-utm');

// Monash University Malaysia — monash.edu.my
export const MY_MONASH_FEES = uni('Monash University Malaysia – Fees (Undergraduate Courses)', 'https://www.monash.edu.my/study/undergraduate/fees');
export const MY_MONASH_ENTRY = uni('Monash University Malaysia – Entry Requirements', 'https://www.monash.edu.my/study/entry-requirements');
export const MY_MONASH_ENGLISH = uni('Monash University Malaysia – English language requirements', 'https://www.monash.edu.my/study/entry-requirements/english');

// QS World University Rankings 2027 (topuniversities.com)
export const MY_UM_QS = uni('QS World University Rankings 2027 – Universiti Malaya (topuniversities.com)', 'https://www.topuniversities.com/universities/universiti-malaya-um');
export const MY_UPM_QS = uni('QS World University Rankings 2027 – Universiti Putra Malaysia (topuniversities.com)', 'https://www.topuniversities.com/universities/universiti-putra-malaysia-upm');
export const MY_MONASH_QS = uni('QS World University Rankings 2027 – Monash University (parent institution; Malaysia campus not ranked separately) (topuniversities.com)', 'https://www.topuniversities.com/universities/monash-university');

// Added / re-verified 2026-12-14 (Batch 7)
export const MY_EMGS_FEES = sch('EMGS – Schedule of Fees for Student, Dependant and Graduate Pass Application (v1.8, Peninsular Malaysia)', 'https://visa.educationmalaysia.gov.my/media/cms_upload/Schedule_fees_-_v1.8_2_.pdf');
export const MY_EMGS_PERSONAL_BOND = sch('EMGS – Personal Bond Requirements (Bangladesh RM 750)', 'https://visa.educationmalaysia.gov.my/media/docs/Personal-Bond-Requirementsv1.2.pdf');
export const MY_KLN_DHAKA_VISA = gov('High Commission of Malaysia, Dhaka – Visa Requirement / eVISA fees', 'https://www.kln.gov.my/web/bgd_dhaka/requirement_foreigner');
export const MY_KLN_DHAKA_FAQ = gov('High Commission of Malaysia, Dhaka – Visa FAQs', 'https://www.kln.gov.my/web/bgd_dhaka/faqs');
export const MY_CUSTOMS_SST = gov('Royal Malaysian Customs (MySST) – FAQ Expansion of Service Tax Scope 2025 (education services 6%)', 'https://mysst.customs.gov.my/faq-expansion-of-service-tax-scope-2025/');
export const MY_CPA_ASIA = sch('Commonwealth Parliamentary Association – Where We Work (CPA Asia Region: Bangladesh, Pakistan, Sri Lanka, Maldives)', 'https://www.cpahq.org/where-we-work');
export const MY_UM_BIOCHEM = uni('Universiti Malaya – BSc Biochemistry (international tuition, entry, IELTS)', 'https://study.um.edu.my/bachelor-of-science-in-biochemistry');
export const MY_MONASH_CS = uni('Monash University Malaysia – Bachelor of Computer Science (2027 fees)', 'https://www.monash.edu.my/study/undergraduate/information-technology/bachelor-computer-science');
export const MY_MONASH_ENGLISH_TESTS = uni('Monash University Malaysia – English Proficiency Tests', 'https://www.monash.edu.my/study/entry-requirements/english/tests');
export const MY_MONASH_ADMISSION_BRIEFING = uni('Monash University Malaysia – Admission Briefing (Bangladesh HSC not acceptable for undergraduate entry)', 'https://www.monash.edu.my/__data/assets/pdf_file/0005/3739316/Admission-Briefing_Agent-Familiarisation.pdf');
export const MY_UKM_HOME = uni('Universiti Kebangsaan Malaysia (UKM) – official site', 'https://www.ukm.my/');
export const MY_UTM_HOME = uni('Universiti Teknologi Malaysia (UTM) – official site', 'https://www.utm.my/');

// Added 2026-12-14 reader-test Round 1 fixes
export const MY_EMGS_MYCAS_LIVING = sch('EMGS MyCAS – Why Study in Malaysia? (living about RM 1,100/month, undated page)', 'https://mycas.educationmalaysia.gov.my/why-malaysia.html');
export const MY_MONASH_LIVING = uni('Monash University Malaysia – Tuition fees & scholarships (living budget RM 2,000–3,800/month)', 'https://www.monash.edu.my/news-and-events/trending/best-university-in-malaysia-tuition-fees-scholarships');
export const MY_UM_MASTER_AI = uni('Universiti Malaya – Master of Artificial Intelligence (international tuition RM 48,100, excl. 6% SST)', 'https://study.um.edu.my/master-of-artificial-intelligence-coursework');
export const MY_UM_MA_ENGLISH_LIT = uni('Universiti Malaya – MA English Literature (international tuition RM 28,000, excl. 6% SST)', 'https://study.um.edu.my/master-of-arts-english-literature-mixed-mode');
export const MY_MONASH_FEB_INTAKE = uni('Monash University Malaysia – February intake deadlines', 'https://www.monash.edu.my/study/apply/intake-periods/february-intake');
export const MY_MONASH_JULY_INTAKE = uni('Monash University Malaysia – July intake deadlines', 'https://www.monash.edu.my/study/apply/intake-periods/july-intake');
export const MY_UTM_APPLY = uni('Universiti Teknologi Malaysia – Apply Now / February 2027 intake dates', 'https://admission.utm.my/apply-now/');
export const MY_UKM_HOW_TO_APPLY = uni('Universiti Kebangsaan Malaysia – How To Apply (international undergraduate online application opens in January)', 'https://www.ukm.my/akademik/how-to-apply/');
export const MY_UPM_PG_HANDBOOK = uni('UPM School of Graduate Studies – Postgraduate Student Handbook 2024 (intake deadline pattern; confirm current cycle)', 'https://sgs.upm.edu.my/upload/dokumen/20240327154248Postgraduate_Student_Handbook_2024.pdf');
