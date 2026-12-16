import type { Scholarship, SourceRef, SourcedValue, University } from '@/lib/models';
import { CN_EMB_CSC_2027, CN_HAINNU_CSC_A, CN_FUDAN, CN_PKU, CN_READ, CN_SJTU, CN_TSINGHUA, CN_ZJU, CN_ZJU_CSC_B } from './cn-sources';

/**
 * China: university examples and scholarships. Universities are examples
 * (alphabetical, never ordered by quality); only what the source states is stored.
 */
const META = { createdAt: CN_READ, updatedAt: CN_READ };
const fact = (value: string, source: SourceRef, opts: { status?: SourcedValue<string>['status']; notes?: string } = {}): SourcedValue<string> => ({
  value,
  source,
  lastVerified: CN_READ,
  reviewedAt: CN_READ,
  reviewAt: '2027-06-14',
  status: opts.status ?? 'verified',
  confidence: 'high',
  ...(opts.notes ? { notes: opts.notes } : {}),
});

const uni = (id: string, name: string, city: string, source: SourceRef): University => ({
  id,
  name,
  countryCode: 'CN',
  city,
  officialUrl: source.url!,
  officialSource: source,
  ...META,
});

export const CN_UNIVERSITIES: University[] = [
  uni('cn-fudan', 'Fudan University', 'Shanghai', CN_FUDAN),
  uni('cn-pku', 'Peking University', 'Beijing', CN_PKU),
  uni('cn-sjtu', 'Shanghai Jiao Tong University', 'Shanghai', CN_SJTU),
  uni('cn-tsinghua', 'Tsinghua University', 'Beijing', CN_TSINGHUA),
  uni('cn-zju', 'Zhejiang University', 'Hangzhou', CN_ZJU),
];

export const CN_SCHOLARSHIPS: Scholarship[] = [
  {
    id: 'cn-csc-type-a',
    name: 'Chinese Government Scholarship (CSC Type A) — Bangladesh',
    provider: 'government',
    countryCode: 'CN',
    degreeLevels: ['bachelors', 'masters', 'phd'],
    coverage: fact('Tuition, accommodation, medical insurance etc. (2027/2028 Embassy notice). 2027 university Type A guides list a stipend of CNY 2,500/month undergraduate, CNY 3,000 master/general scholar, CNY 3,500 doctoral/senior scholar, free dormitory and CNY 800/year insurance. Airfare disputed: previous Embassy round listed round-trip airfare, 2027 coverage lists omit international travel — budget flight as own cost unless award states otherwise.', CN_HAINNU_CSC_A, { status: 'partly-verified', notes: 'No Bangladesh quota or Type A agency number on official pages; obtain agency number in writing from Embassy Cultural Section.' }),
    eligibility: fact("Bangladeshi applicants for bachelor's, master's, doctoral, General Scholar and Senior Scholar programs in China, administered by the China Scholarship Council. No Bangladesh quota or Type A agency number is printed in the 2027/2028 Embassy notice.", CN_EMB_CSC_2027),
    applicationMethod: fact('Online at www.campuschina.org on or before 10 January 2027 (announced 16 November 2026). Confirm the Type A agency number with the Embassy before submitting.', CN_EMB_CSC_2027),
    officialUrl: CN_EMB_CSC_2027.url!,
    ...META,
  },
  {
    id: 'cn-csc-type-b-zju',
    name: 'Chinese Government Scholarship (CSC Type B) — Zhejiang University example',
    provider: 'government',
    countryCode: 'CN',
    degreeLevels: ['masters', 'phd'],
    coverage: fact('Tuition waiver, free on-campus accommodation or accommodation allowance, stipend in accordance with the relevant standard (2027 university guides: CNY 2,500/3,000/3,500 by level), comprehensive medical insurance.', CN_ZJU_CSC_B, { status: 'partly-verified' }),
    eligibility: fact('International students applying to Zhejiang University under the Chinese University Program; each university recruits directly with its own deadline and agency number.', CN_ZJU_CSC_B),
    applicationMethod: fact('CSC system Type B, Zhejiang University agency number 10335; application deadline 31 December 2026 (Beijing time) for 2027 entry.', CN_ZJU_CSC_B),
    officialUrl: CN_ZJU_CSC_B.url!,
    ...META,
  },
];
