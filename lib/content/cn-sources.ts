import type { SourceRef } from '@/lib/models';

/**
 * Official sources for the China guide, each read on CN_READ.
 * Confidence (internal): high = the Chinese Embassy in Bangladesh, Chinese
 * municipal government (Beijing) pages quoting national exit-entry law, and
 * the universities themselves.
 */
const gov = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-government' });
const uni = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-university' });
const sch = (name: string, url: string): SourceRef => ({ name, url, sourceType: 'official-scholarship' });

/** Read on this date; re-check within six months. */
export const CN_READ = '2026-12-14';

// Chinese Embassy in Bangladesh
export const CN_EMB_VISA = gov('Embassy of China in Bangladesh – Important notices for Chinese visa application (12 September 2025)', 'https://bd.china-embassy.gov.cn/eng/sghd/202509/t20250912_11707745.htm');
export const CN_EMB_CSC = sch('Embassy of China in Bangladesh – Announcement: Chinese Government Scholarship (CSC Type A), 19 December 2025', 'https://bd.china-embassy.gov.cn/eng/sghd/202512/t20251219_11776194.htm');
export const CN_EMB_CSC_2027 = sch('Embassy of China in Bangladesh – Notice on 2027-2028 Chinese Government Scholarship (Type A), 16 November 2026; apply by 10 January 2027', 'https://bd.china-embassy.gov.cn/eng/sgxx/202611/t20261116_12059839.htm');
export const CN_EMB_VISA_FEE = gov('Embassy of China in Bangladesh – Notice on Extension of Visa-Fee Reduction, 7 January 2026 (reduced fees until 31 December 2026)', 'https://bd.china-embassy.gov.cn/eng/lsyw/Chinese_Visa/202601/t20260107_11807957.htm');
export const CN_EMB_CSC_2023 = sch('Embassy of China in Bangladesh – 2023-2024 Chinese Government Scholarship results', 'https://bd.china-embassy.gov.cn/eng/zmjw/202306/t20230619_11099620.htm');

// Chinese government (Beijing municipal pages quoting national law)
export const CN_BJ_VISA = gov('Beijing Municipal Government – Guidelines for application for student visas to China (X1/X2)', 'https://english.beijing.gov.cn/studyinginbeijing/visaapplications/202306/t20230614_3134241.html');
export const CN_BJ_RP_WORK = gov('Beijing Municipal Government – Residence permits endorsed with internship or work-study (incl. national Exit-Entry regulations)', 'https://english.beijing.gov.cn/mostrequested/residencepermit/international/202405/t20240528_3695884.html');

export const CN_BJ_MEDICAL = gov('Beijing Municipal Government – Medical Examination (health entrance examination, Physical Examination Record for Foreigner)', 'https://english.beijing.gov.cn/studyinginbeijing/tips/202009/t20200901_1994712.html');
export const CN_BJ_RP_FEE = gov('Beijing Municipal Government – Residence Permit (charge standard CNY 400 / 800 / 1,000 by validity)', 'https://english.beijing.gov.cn/mostrequested/residencepermit/mobile/');
export const CN_XYPI_WORK = uni('Xianyang Polytechnic Institute – Measures for the Administration of Work-Study for International Students (2021 national measures, English text)', 'https://fa.xypi.edu.cn/info/1036/7696.htm');

// Scholarship portal
export const CN_CAMPUSCHINA = sch('China Scholarship Council – Study in China (CSC online application)', 'https://www.campuschina.org/');

// Universities (their own pages)
export const CN_ZJU_UG = uni('Zhejiang University – Application guide for undergraduate programs 2027 (deadline 28 February 2027, certain majors 31 May 2027)', 'https://iczu.zju.edu.cn/admissionsen/95466/list.htm');
export const CN_ZJU_MA = uni('Zhejiang University – Application guide for graduate programs 2027 (master’s: under 35, deadline 28 February 2027)', 'https://iczu.zju.edu.cn/admissionsen/95499/list.htm');
export const CN_ZJU_PHD = uni('Zhejiang University – Application guide for graduate programs 2027 (doctoral: under 40)', 'https://iczu.zju.edu.cn/admissionsen/95499/list.htm');
export const CN_ZJU_CSC_B = sch('Zhejiang University – Chinese Government Scholarship, Chinese University Program (Type B) 2027; agency number 10335, deadline 31 December 2026', 'https://iczu.zju.edu.cn/admissionsen/2026/1110/c95571a3225398/page.htm');
export const CN_ZJU_ZIBS = uni('Zhejiang University International Business School – Undergraduate application 2027 (English-taught BA, IELTS 6.5, CSCA, tuition CNY 65,000/year, insurance CNY 800/year)', 'https://zibs.zju.edu.cn/enzibs/83755/list.htm');
export const CN_TSINGHUA_ELIG = uni('Tsinghua University – Undergraduate admissions: eligibility', 'https://international.join-tsinghua.edu.cn/Admission1/Eligibility.htm');
export const CN_FUDAN = uni('Fudan University', 'https://www.fudan.edu.cn/en/');
export const CN_PKU = uni('Peking University', 'https://english.pku.edu.cn/');
export const CN_SJTU = uni('Shanghai Jiao Tong University', 'https://en.sjtu.edu.cn/');
export const CN_TSINGHUA = uni('Tsinghua University', 'https://www.tsinghua.edu.cn/en/');
export const CN_ZJU = uni('Zhejiang University', 'https://www.zju.edu.cn/english/');

// Added in the reader-test fix, 2026-12-14 (official pages read that day)
export const CN_HAINNU_CSC_A = sch('Hainan Normal University – 2027 Chinese Government Scholarship Bilateral Program (Type A) Admission Guide (stipend CNY 2,500 / 3,000 / 3,500 by level; agency number from the receiving agency)', 'https://gjwh.hainnu.edu.cn/2026/1101/c1344a171074/page.htm');
export const CN_HIT_UG = uni('Harbin Institute of Technology – Bachelor programs 2027 (Chinese-taught tuition CNY 20,000/year, accommodation CNY 800–1,000/month/bed, insurance CNY 1,000/year)', 'https://studyathit.hit.edu.cn/18338/list.htm');
export const CN_SH_CSCA = gov('Shanghai Municipal Education Commission – China Scholastic Competency Assessment (CSCA): subjects, sessions, 0–100 scoring, fees CNY 450 / 700', 'https://edu.sh.gov.cn/study_en_news/20251114/d4ca5e9d388546f4adc0f356d3354d59.html');
export const CN_SDU_JW = uni('Shandong University – Apply Now (Form JW201 for scholarship students, Form JW202 for self-paying students)', 'https://www.istudy.sdu.edu.cn/info/1185/2143.htm');
export const CN_BJ_NIA12 = gov('Beijing Municipal Government – National Immigration Administration Twelve Measures (2019): outstanding graduates of Chinese universities in innovation/entrepreneurship may apply for a 2–5 year residence permit', 'https://english.beijing.gov.cn/latest/lawsandpolicies/202008/t20200831_1994350.html');
export const CN_EMB_CONTACT = gov('Embassy of China in Bangladesh – Contact information (Cultural Section dhaka@chinaculture.org; Visa Center dhakacenter@visaforchina.org)', 'https://bd.china-embassy.gov.cn/eng/sgxx/sgbm/200610/t20061030_1781247.htm');
