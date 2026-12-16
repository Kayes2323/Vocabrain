import type { SourceRef } from '@/lib/models';

/**
 * Official sources for the Latvia guide, built the same way as
 * mt-sources.ts / pl-sources.ts: every fact traces back to one of these.
 * Confidence (internal): high = PMLP (Pilsonības un migrācijas lietu
 * pārvalde / Office of Citizenship and Migration Affairs — OCMA), Latvia's
 * own residence-permit authority, and the Ministry of Foreign Affairs
 * (mfa.gov.lv / mfa.gov.lv's New Delhi mission, which has consular
 * territorial competence for Bangladesh); medium = each university's own
 * official pages (lu.lv, rtu.lv, apply.rtu.lv, rsu.lv) and the "Study in
 * Latvia" national portal (studyinlatvia.eu / studyinlatvia.lv), which is
 * run for the Latvian higher-education sector but is a promotional/
 * informational portal, not the legal authority itself — so its figures are
 * cross-checked against PMLP's and each university's own pages wherever
 * possible. Latvia is an EU/Schengen member state, and its visa, residence,
 * work-rights and post-study rules are read fresh from Latvia's own
 * official pages — nothing is carried over from the EU guides built earlier
 * this session (Poland's, Malta's, Lithuania's, the Czech Republic's,
 * Slovenia's, Hungary's, Austria's, Switzerland's, the Netherlands',
 * Ireland's, France's, Denmark's or Spain's) or from Malaysia's.
 */
const gov = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-government' });
const uni = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-university' });
const rank = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'ranking-publisher' });

/** Read on this date; re-check within six months. */
export const LV_READ = '2026-12-14';

// PMLP (Pilsonības un migrācijas lietu pārvalde) — Latvia's own residence-permit authority, pmlp.gov.lv
export const LV_PMLP_RESIDENCE_HOWTO = gov('PMLP – Are you planning to obtain a residence permit to study? Find out how to do it!', 'https://www.pmlp.gov.lv/en/article/are-you-planning-obtain-residence-permit-study-find-out-how-do-it');
export const LV_PMLP_GENERAL_EDU_DOCS = gov('PMLP – Documents required: studying in an accredited general education institution', 'https://www.pmlp.gov.lv/en/studying-accredited-general-education-institution');

// Ministry of Foreign Affairs (mfa.gov.lv) — Latvia's own MFA, territorial competence for Bangladesh via the Embassy of Latvia in India
// NOTE 2026-12-14: this embassy page was temporarily offline (mission websites moving to a new platform); the Delhi in-person route below was read earlier and could not be re-read that day — see lv-verification log.
export const LV_MFA_BANGLADESH = gov('Embassy of Latvia in India – Bangladeshi nationals (students)', 'https://www2.mfa.gov.lv/en/newdelhi/consular-section/applying-for-a-long-stay-visa/students/bangladeshi-nationals');

// University of Latvia (Latvijas Universitāte, UL) — lu.lv
export const LV_UL_VISAS = uni('University of Latvia – Visas and Residence Permits (international students)', 'https://www.lu.lv/gribustudet/arzemju-studentiem-eng/degree/visas/');
export const LV_UL_DEGREE_STUDIES = uni('University of Latvia – Degree studies: admission steps, deadlines and fees', 'https://www.lu.lv/en/admissions/degree-studies/');
export const LV_UL_LANGUAGE = uni('University of Latvia – Language proficiency requirements', 'https://www.lu.lv/en/admission/for-international-students/degree/language-proficiency/');
export const LV_UL_LAW_PROGRAMME = uni('University of Latvia – Bachelor’s programme "Law": fees and places 2026/2027', 'https://www.lu.lv/en/studies/study-programmes-1/bachelors-study-programmes/law-1/');

// Riga Technical University (RTU) — rtu.lv / apply.rtu.lv (RTU's own application portal)
export const LV_RTU_SCHOLARSHIPS = uni('Riga Technical University – Scholarships (Latvian government scholarship)', 'https://www.rtu.lv/en/iad/Studies-3/scholarships');
export const LV_RTU_APPLY_PROGRAMMES = uni('RTU apply portal – English-taught programmes and tuition fees (apply.rtu.lv)', 'https://apply.rtu.lv/courses/search/id/876117-37mqd8');

// Rīga Stradiņš University (RSU) — rsu.lv
export const LV_RSU_TUITION = uni('Rīga Stradiņš University – Tuition Fees for Studies in English 2026/2027', 'https://www.rsu.lv/en/study-here/admissions/tuition-fees-studies-english');

// Study in Latvia — the national higher-education promotion portal (studyinlatvia.eu / studyinlatvia.lv)
export const LV_STUDYINLATVIA_FEES = gov('Study in Latvia – FAQ: Fees and costs', 'https://studyinlatvia.eu/faq/fees-and-costs');
export const LV_STUDYINLATVIA_WORK = gov('Study in Latvia – FAQ: Working in Latvia', 'https://studyinlatvia.eu/faq/working-in-latvia');
export const LV_STUDYINLATVIA_VISA = gov('Study in Latvia – FAQ: Visa and residence permit', 'https://studyinlatvia.eu/faq/visa-and-residence-permit');
export const LV_STUDYINLATVIA_SCHOLARSHIPS = gov('Study in Latvia – Scholarships (Latvian state scholarship)', 'https://studyinlatvia.lv/scholarships');
export const LV_STUDYINLATVIA_ELIGIBLE_COUNTRIES = gov('Study in Latvia – The list of eligible countries for the Latvian state scholarship (PDF)', 'https://cms.studyinlatvia.lv/storage/app/media/The%20list%20of%20eligible%20countries.pdf');


// Re-verified 2026-12-14 (Batch 6): new Immigration Law, funds, fees, VIAA, family
export const LV_PMLP_NEW_LAW = gov('PMLP – New Immigration Law takes effect (15 September 2026): family, processing, document language', 'https://www.pmlp.gov.lv/en/article/new-immigration-law-takes-effect-key-changes-and-regulations');
export const LV_PMLP_HIGHER_EDU_DOCS = gov('PMLP – Studies at an accredited higher educational establishment (document list; older EUR 620 figure)', 'https://www.pmlp.gov.lv/en/studies-accredited-higher-educational-establishment');
export const LV_PMLP_AFTER_GRADUATION = gov('PMLP – Person after graduation (Master’s/doctoral post-study permit; older EUR 500 figure)', 'https://www.pmlp.gov.lv/en/person-after-graduation');
export const LV_PMLP_FINANCIAL_MEANS = gov('PMLP – Financial means (minimum monthly wage EUR 780)', 'https://www.pmlp.gov.lv/en/financial-means');
export const LV_MFA_APPLYING_VISA = gov('Ministry of Foreign Affairs – Applying for a visa (VFS Global; territorial competence; updated 17 June 2026)', 'https://www.mfa.gov.lv/en/applying-visa');
export const LV_MFA_VISA_DOCUMENTS = gov('Ministry of Foreign Affairs – Documents required to apply for a visa (EUR 780 over 30 days)', 'https://www.mfa.gov.lv/en/documents-required-apply-visa');
export const LV_MFA_CONSULAR_FEE = gov('Ministry of Foreign Affairs – Consular remuneration from 1 May 2026 (residence-permit documents EUR 180/252)', 'https://www.mfa.gov.lv/en/article/1-may-increased-remuneration-will-take-effect-latvias-diplomatic-missions-abroad');
export const LV_LM_MINIMUM_WAGE = gov('Ministry of Welfare – Minimum monthly wage EUR 780 from 1 January 2026', 'https://www.lm.gov.lv/en/minimum-monthly-wage');
export const LV_VIAA_STUDIES = gov('VIAA – Latvian state scholarships for studies (conditions)', 'https://www.viaa.gov.lv/en/studies');
export const LV_VIAA_PORTAL = gov('VIAA – Latvian State Scholarship portal (39 eligible countries; 1 February–1 April)', 'https://scholarships.viaa.gov.lv/');
export const LV_VIAA_FINANCIAL = gov('VIAA – Scholarship financial provisions (EUR 500/500/700 from 26 May 2026 amendment)', 'https://scholarships.viaa.gov.lv/news/new/4-financial-provisions');
export const LV_VIAA_RESULTS_2026 = gov('VIAA – Results 2026/2027; next call 1 February–1 April 2027', 'https://www.viaa.gov.lv/en/article/results-latvian-state-scholarships-studies-20262027');
export const LV_RTU_STATE_FEES = uni('RTU apply portal – Latvia visa and residence permit state duty fees (D visa EUR 90; permit EUR 160/280/560)', 'https://apply.rtu.lv/news/new/14-latvia-visa-and-residence-permit-state-duty-fees');
export const LV_RSU_ADDITIONAL = uni('Rīga Stradiņš University – Additional procedures (AIC recognition, legalisation, interview)', 'https://www.rsu.lv/en/study-here/admissions/additional-procedures');
export const LV_UL_BACHELOR_ADMISSION = uni('University of Latvia – Bachelor’s admission for foreign nationals (standardised-test rule)', 'https://www.lu.lv/en/studies/study-programmes-1/bachelors-study-programmes/business-administration-en/');
export const LV_STUDYINLATVIA_WORK_RULE = gov('Study in Latvia – Employment (20/40 hours; Master’s/doctoral no restriction)', 'https://www.studyinlatvia.lv/ua/employment');
export const LV_EC_LATVIA_PROFILE = gov('European Commission Study in Europe – Latvia profile (living costs EUR 450–700/month)', 'https://education.ec.europa.eu/study-in-europe/country-profiles/latvia');
// Reader-test fix 2026-12-14: deadlines + RTU/RSU English minimums from official pages opened that day
export const LV_RTU_ADMISSION = uni('Riga Technical University – Admission/How to Apply (Bangladesh deadlines; IELTS 5.5 general minimum)', 'https://www.rtu.lv/en/admission-1');
export const LV_RSU_WHEN_APPLY = uni('Rīga Stradiņš University – When to apply? (September 2027; Additional Assessment Countries to 1 April 2027)', 'https://www.rsu.lv/en/study-here/admissions/when-apply');
export const LV_RSU_ENGLISH = uni('Rīga Stradiņš University – Requirements for English Proficiency (IELTS 6.0, last 5 years)', 'https://www.rsu.lv/en/requirements-english-proficiency');

// QS World University Rankings 2027 (topuniversities.com)
export const LV_UL_QS = rank('QS World University Rankings 2027 – University of Latvia (topuniversities.com)', 'https://www.topuniversities.com/universities/university-latvia');
export const LV_RTU_QS = rank('QS World University Rankings 2027 – Riga Technical University (topuniversities.com)', 'https://www.topuniversities.com/universities/riga-technical-university');
// RSU was not found listed in the QS World University Rankings 2027 search — checked against the ranking's own university search.
export const LV_QS_SEARCH = rank('QS World University Rankings – university search (topuniversities.com)', 'https://www.topuniversities.com/university-rankings/world-university-rankings/2027');
