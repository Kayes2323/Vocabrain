import type { SourceRef } from '@/lib/models';

/**
 * Official Japan sources for the Japan guide, each read on JP_READ.
 * Confidence (internal): high = the Embassy of Japan in Bangladesh / MOFA /
 * the university itself; medium = JASSO "Study in Japan" summaries.
 */
const gov = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-government' });
const uni = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-university' });

/** Read on this date; re-check within six months. */
export const JP_READ = '2026-12-14';

// Embassy of Japan in Bangladesh / Ministry of Foreign Affairs
export const JP_EMBASSY_DOCS = gov('Embassy of Japan in Bangladesh – Visa: documents required (Study, College/University and Japanese Language School)', 'https://www.bd.emb-japan.go.jp/en/visa/visaadditional.html');
export const JP_EMBASSY_VISA = gov('Embassy of Japan in Bangladesh – Visa via VFS Global: processing time and fees (page dated 2024-10-24, read 2026-12-14)', 'https://www.bd.emb-japan.go.jp/itpr_en/visa.html');
export const JP_EMBASSY_MEXT = gov('Embassy of Japan in Bangladesh – MEXT Scholarship details for Bangladeshi students (posted 2020-10-05)', 'https://www.bd.emb-japan.go.jp/itpr_en/scholarshipnotice.html');
export const JP_EMBASSY_MEXT_2027 = gov('Embassy of Japan in Bangladesh – MEXT Scholarship Application, Embassy recommendation (2027 round closed; read 2026-12-14)', 'https://www.bd.emb-japan.go.jp/itpr_ja/00_000706.html');
export const JP_EMBASSY_NEWS_2026 = gov('Embassy of Japan in Bangladesh – News Archive 2026 (MEXT 2027 open 2026-04-29, closed notice 2026-05-14)', 'https://www.bd.emb-japan.go.jp/itpr_en/11_000001_01410.html');
export const JP_EMBASSY_LANG = gov('Embassy of Japan in Bangladesh – For Bangladeshis considering a Japanese-language institution (August 2026): JLPT N5 / JFT-Basic A1', 'https://www.bd.emb-japan.go.jp/itpr_en/ISA.pdf');
export const JP_MOFA_STUDENT = gov('Ministry of Foreign Affairs of Japan – General visa: Student', 'https://www.mofa.go.jp/j_info/visit/visa/long/visa6.html');
export const JP_MOFA_FEE = gov('Ministry of Foreign Affairs of Japan – Visa Fees from 1 July 2026 (single-entry about JPY 15,000; nationality exceptions possible)', 'https://www.mofa.go.jp/j_info/visit/visa/procedure/pagewe_000001_00391.html');
export const JP_VFS_BD = gov('Japan Visa Application Centre, Bangladesh (VFS Global, entrusted by the Embassy of Japan) – Study category: no visa fee for Bangladeshi nationals, service charge BDT 1,900 cash incl. taxes, non-refundable (undated page, read 2026-12-14)', 'https://www.vfsglobal.com/one-pager/japan/bangladesh/english/index.html');
export const JP_EMBASSY_IE_MEXT = gov('Embassy of Japan in Ireland – MEXT Japanese Government Scholarship 2027 (allowances)', 'https://www.ie.emb-japan.go.jp/itpr_en/00_000055.html');

// Immigration Services Agency (Ministry of Justice)
export const JP_ISA_JOB = gov('Immigration Services Agency of Japan – Designated Activities: continuing job hunting after graduation (eligibility and documents)', 'https://www.moj.go.jp/isa/applications/status/designatedactivities14.html');
export const JP_ISA_COE = gov('Immigration Services Agency of Japan – Handling of foreign nationals planning to enter Japan (updated 2022-10-07): a COE is normally valid for 3 months', 'https://www.moj.go.jp/isa/content/930005851.pdf');

// JASSO – Study in Japan (government-approved)
export const JP_SIJ_UNIVERSITIES = gov('Study in Japan (JASSO) – Universities (undergraduate): admission, JLPT N1/N2 + EJU 250 guideline, English guideline, first-year cost', 'https://www.studyinjapan.go.jp/en/planning/learn-about-schools/universities/');
export const JP_SIJ_GRADUATE = gov('Study in Japan (JASSO) – Graduate schools: requirements, research proposal, advisor, documents', 'https://www.studyinjapan.go.jp/en/planning/learn-about-schools/graduate-schools/');
export const JP_SIJ_FEES = gov('Study in Japan (JASSO) – Academic fees (incl. Japanese language institutions JPY 610,000–1,900,000)', 'https://www.studyinjapan.go.jp/en/planning/academic-fees/');
export const JP_SIJ_LIVING = gov('Study in Japan (JASSO) – Living costs and expenses (2023 lifestyle survey)', 'https://www.studyinjapan.go.jp/en/life/cost-of-living/');
export const JP_SIJ_WORK = gov('Study in Japan (JASSO) – Part-time work', 'https://www.studyinjapan.go.jp/en/work-in-japan/part-time-jobs/');
export const JP_SIJ_INSURANCE = gov('Study in Japan (JASSO) – Insurance: National Health Insurance', 'https://www.studyinjapan.go.jp/en/life/insurance/');
export const JP_SIJ_ENGLISH = gov('Study in Japan (JASSO) – Degree programs in English', 'https://www.studyinjapan.go.jp/en/planning/learn-about-schools/english-programs/');
export const JP_SIJ_GUIDE_2026 = gov('Study in Japan (JASSO) – Basic Guide 2026–2027 (PDF): EJU, tuition by university type, scholarships', 'https://www.studyinjapan.go.jp/en/assets/pdf/basic_guide_2026_english.pdf');
export const JP_SIJ_IMMIGRATION = gov('Study in Japan (JASSO) – Immigration and Student Visas: COE, Student status, proof of ability to pay', 'https://www.studyinjapan.go.jp/en/planning/immigration-procedures/');
export const JP_SIJ_FLOW = gov('Study in Japan (JASSO) – Flowchart: choose a school about 12 months before, apply 6–9 months before studying in Japan', 'https://www.studyinjapan.go.jp/en/planning/flow-chart/');
export const JP_SIJ_LANG_SCHOOLS = gov('Study in Japan (JASSO) – Japanese Language Institutes: designated schools, Student status, JLPT N1/N2 for university classes', 'https://www.studyinjapan.go.jp/en/planning/learn-about-schools/japanese-language-schools/');
export const JP_SIJ_EXAM = gov('Study in Japan (JASSO) – Examinations: EJU (479 universities, venues, 2-year validity) and JLPT', 'https://www.studyinjapan.go.jp/en/planning/examination/');
export const JP_SIJ_SUPPORT = gov('Study in Japan (JASSO) – Support Programs: MEXT stipends and Honors Scholarship amounts', 'https://www.studyinjapan.go.jp/en/about/support-program.html');
export const JP_JASSO_HONORS = gov('JASSO – Monbukagakusho Honors Scholarship for Privately-Financed International Students (JPY 48,000 / 30,000)', 'https://www.jasso.go.jp/en/ryugaku/scholarship_j/shoreihi/about.html');

// Universities (their own websites)
export const JP_UTOKYO = uni('The University of Tokyo', 'https://www.u-tokyo.ac.jp/en/');
export const JP_KYOTO = uni('Kyoto University', 'https://www.kyoto-u.ac.jp/en');
export const JP_OSAKA = uni('Osaka University', 'https://www.osaka-u.ac.jp/en');
export const JP_TOHOKU = uni('Tohoku University', 'https://www.tohoku.ac.jp/en/');
export const JP_SCIENCE_TOKYO = uni('Institute of Science Tokyo – Established on October 1, 2024', 'https://www.isct.ac.jp/en/news/fqsr7lxwvnbe');
export const JP_KANAZAWA_JOB = uni('Kanazawa University – Continuing job hunting after graduation: Designated Activities 6 months + one 6-month extension', 'https://en.intl-support.adm.kanazawa-u.ac.jp/campuslife/graduation/seek-jobs.php');
