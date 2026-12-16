import type { SourceRef } from '@/lib/models';

/**
 * Official sources for the Sweden guide, each read on SE_READ.
 * Confidence (internal): high = the Swedish Migration Agency
 * (Migrationsverket), University Admissions in Sweden, Study in Sweden and the
 * Swedish Institute, and the universities themselves.
 */
const gov = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-government' });
const uni = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-university' });
const sch = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-scholarship' });

/** Read on this date; re-check within six months. */
export const SE_READ = '2026-12-14';

// Swedish Migration Agency
export const SE_PERMIT = gov('Swedish Migration Agency – Residence permit for studies at higher education', 'https://www.migrationsverket.se/en/you-want-to-apply/study/higher-education.html');
export const SE_NEW_RULES = gov('Swedish Migration Agency – New rules for residence permits for studies in higher education (25 May 2026)', 'https://www.migrationsverket.se/nyheter/news-archive/2026-05-25-new-rules-for-residence-permits-for-studies-in-higher-education.html');
export const SE_AFTER = gov('Swedish Migration Agency – Look for work after completing your studies in Sweden', 'https://www.migrationsverket.se/en/you-want-to-extend/study/look-for-work-after-completing-your-studies-in-sweden.html');
export const SE_DOCTORAL = gov('Swedish Migration Agency – Residence permit for doctoral studies; new rules for researchers and doctoral students (11 June 2026)', 'https://www.migrationsverket.se/en/you-want-to-apply/study/doctoral-studies.html');
export const SE_MAINT_RULE = gov('Swedish Migration Agency – Maintenance requirement regulations MIGRFS 2026:14 (18% of the price base amount per month)', 'https://www.migrationsverket.se/download/18.58abfa671a11163de737ef/1792410229158/MIGRFS_2026-10.pdf');
export const SE_PRISBASBELOPP = gov('Government of Sweden – Price base amount for 2027 set at SEK 59,600 (24 September 2026)', 'https://www.regeringen.se/artiklar/2026/09/prisbasbelopp-for-2027-faststallt/');
export const SE_DHAKA_EMBASSY = gov('Embassy of Sweden in Dhaka – Applying for residence permit (Migration Agency decides; card collection at the Embassy)', 'https://www.swedenabroad.se/en/about-sweden-non-swedish-citizens/bangladesh/going-to-sweden/moving-to-someone-in-sweden/');
export const SE_DHAKA_FAQ = gov('Embassy of Sweden in Dhaka – Frequently asked questions (VFS for Schengen visas; updated 3 December 2026)', 'https://www.swedenabroad.se/en/about-sweden-non-swedish-citizens/bangladesh/going-to-sweden/frequently-asked-questions/');

// University Admissions in Sweden (Swedish Council for Higher Education)
export const SE_UA_FEES = gov('Universityadmissions.se – Fees and scholarships', 'https://www.universityadmissions.se/en/support-centre/fees-and-scholarships/');
export const SE_UA_APPLY = gov('Universityadmissions.se – Admissions application (rounds and rules)', 'https://www.universityadmissions.se/en/support-centre/admissions-application/');
export const SE_UA_ENGLISH = gov('Universityadmissions.se – English language requirements', 'https://www.universityadmissions.se/en/entry-requirements/english-language-requirements/');
export const SE_UA_BD_BA = gov("Universityadmissions.se – Bangladesh: documents for bachelor's", 'https://www.universityadmissions.se/en/apply-to-bachelors/provide-application-documents-bachelors/country-instructions/bangladesh/');
export const SE_UA_BD_MA = gov("Universityadmissions.se – Bangladesh: documents for master's", 'https://www.universityadmissions.se/en/apply-to-masters/provide-application-documents-masters/country-instructions/bangladesh/');
export const SE_UA_DATES = gov('Universityadmissions.se – Key dates: autumn semester (first round 16 Oct 2026–15 Jan 2027; fee/documents 1 Feb 2027)', 'https://www.universityadmissions.se/en/key-dates-and-deadlines/autumn-semester-dates');
export const SE_UA_TUITION = gov('Universityadmissions.se – Paying your tuition fees (exact fee in search results and on the university website; invoice from the university)', 'https://www.universityadmissions.se/en/fees-scholarships-residence-permit/paying-your-tuition-fees');

// Study in Sweden (Swedish Institute)
export const SE_COSTS = gov('Study in Sweden (Swedish Institute) – Fees & costs', 'https://studyinsweden.se/plan-your-studies/fees-costs/');
export const SE_SISGP = sch('Swedish Institute – SI Scholarship for Global Professionals (2027/2028 call)', 'https://si.se/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals/');
export const SE_SI_WOMEN = sch('Swedish Institute – Pioneering Women in STEM (2027/2028 call)', 'https://si.se/en/apply/scholarships/pioneeringwomeninstem/');

// Universities (their own pages)
export const SE_UU_FEES = uni("Uppsala University – Tuition fees for master's students", 'https://www.uu.se/en/study/masters-studies/fees');
export const SE_UU_FINANCING = uni('Uppsala University – Financing', 'https://www.uu.se/en/study/masters-studies/living-in-sweden/financing');
export const SE_CHALMERS = uni('Chalmers University of Technology', 'https://www.chalmers.se/en/');
export const SE_KTH = uni('KTH Royal Institute of Technology', 'https://www.kth.se/en');
export const SE_LUND = uni('Lund University', 'https://www.lunduniversity.lu.se/');
export const SE_SU = uni('Stockholm University', 'https://www.su.se/english/');
export const SE_UU = uni('Uppsala University', 'https://www.uu.se/en');
