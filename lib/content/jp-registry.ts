import type { Scholarship, SourceRef, SourcedValue, University } from '@/lib/models';
import { JP_EMBASSY_IE_MEXT, JP_EMBASSY_MEXT_2027, JP_EMBASSY_NEWS_2026, JP_JASSO_HONORS, JP_KYOTO, JP_OSAKA, JP_READ, JP_SCIENCE_TOKYO, JP_TOHOKU, JP_UTOKYO } from './jp-sources';

/**
 * Japan: university examples and scholarships. Universities are examples
 * (alphabetical, never ranked); only what the source states is stored.
 */
const META = { createdAt: JP_READ, updatedAt: JP_READ };
const fact = (value: string, source: SourceRef, opts: { status?: SourcedValue<string>['status']; notes?: string } = {}): SourcedValue<string> => ({
  value,
  source,
  lastVerified: JP_READ,
  reviewedAt: JP_READ,
  reviewAt: '2027-06-14',
  status: opts.status ?? 'verified',
  confidence: source.url?.includes('emb-japan') ? 'high' : 'medium',
  ...(opts.notes ? { notes: opts.notes } : {}),
});

const uni = (id: string, name: string, city: string, source: SourceRef, description?: University['description']): University => ({
  id,
  name,
  countryCode: 'JP',
  city,
  officialUrl: source.url!,
  officialSource: source,
  ...(description ? { description } : {}),
  ...META,
});

export const JP_UNIVERSITIES: University[] = [
  uni('jp-science-tokyo', 'Institute of Science Tokyo', 'Tokyo', JP_SCIENCE_TOKYO, {
    en: 'Established on October 1, 2024 by the merger of Tokyo Institute of Technology and Tokyo Medical and Dental University (two national university corporations).',
    bn: '১ October ২০২৪-এ Tokyo Institute of Technology আর Tokyo Medical and Dental University (দুটি national university corporation) মিলে গঠিত।',
  }),
  uni('jp-kyoto', 'Kyoto University', 'Kyoto', JP_KYOTO),
  uni('jp-osaka', 'Osaka University', 'Osaka', JP_OSAKA),
  uni('jp-tohoku', 'Tohoku University', 'Sendai', JP_TOHOKU),
  uni('jp-utokyo', 'The University of Tokyo', 'Tokyo', JP_UTOKYO),
];

const MEXT_COVERS = 'Entrance examination, matriculation and university tuition fees, and flights to and from Japan.';
export const JP_SCHOLARSHIPS: Scholarship[] = [
  {
    id: 'jp-mext-undergraduate',
    name: 'Japanese Government (MEXT) Scholarship — Undergraduate Students',
    provider: 'government',
    countryCode: 'JP',
    degreeLevels: ['bachelors'],
    coverage: fact(`${MEXT_COVERS} A monthly allowance of JPY 117,000 (subject to change).`, JP_EMBASSY_IE_MEXT, { notes: 'Stipend confirmed by JASSO Study in Japan support programs, read 2026-12-14 (undergraduate / college of technology / specialized training JPY 117,000; extra for designated areas; may change each fiscal year). Confirm the amount in the Bangladesh application guideline.' }),
    eligibility: fact(
      'Bangladeshi nationals applying through Embassy recommendation. The 2027 round opened on 29 April 2026 and is closed (closed notice 14 May 2026); the 2028 round had not been announced as of 14 December 2026. Written exams: Japanese, English and Mathematics (plus Science for natural-science applicants). Age and GPA requirements are set in each round’s guideline.',
      JP_EMBASSY_MEXT_2027,
      { status: 'partly-verified', notes: 'Age/GPA figures on the Embassy page posted 2020-10-05 were not re-verified on 2026-12-14 and are not stated here; check the current round’s guideline.' },
    ),
    applicationMethod: fact(
      'Embassy recommendation: apply to the Ministry of Education, Bangladesh (not directly to MEXT in Tokyo). The 2027 round opened on 29 April 2026 and is now closed; the 2028 round had not been announced as of 14 December 2026 — based only on the 2027 pattern, watch the Embassy/Ministry pages from around April 2027 (an expectation, not an announced date). Then document review, written exams and screening.',
      JP_EMBASSY_NEWS_2026,
    ),
    officialUrl: JP_EMBASSY_MEXT_2027.url!,
    ...META,
  },
  {
    id: 'jp-mext-research',
    name: "Japanese Government (MEXT) Scholarship — Research Students (Master's / PhD)",
    provider: 'government',
    countryCode: 'JP',
    degreeLevels: ['masters', 'phd'],
    coverage: fact(`${MEXT_COVERS} A monthly allowance of JPY 143,000–145,000 (subject to change).`, JP_EMBASSY_IE_MEXT, { notes: 'Stipend confirmed by JASSO Study in Japan support programs, read 2026-12-14 (non-degree JPY 143,000; master’s/professional JPY 144,000; doctoral JPY 145,000; extra for designated areas; may change each fiscal year). Confirm the amount in the Bangladesh application guideline.' }),
    eligibility: fact(
      'Bangladeshi nationals applying through Embassy recommendation (Research Students). The 2027 round opened on 29 April 2026 and is closed; the 2028 round had not been announced as of 14 December 2026. Written exams: Japanese and English. Age, degree and grade requirements are set in each round’s guideline.',
      JP_EMBASSY_MEXT_2027,
      { status: 'partly-verified', notes: 'Age/degree/grade figures on the Embassy page posted 2020-10-05 were not re-verified on 2026-12-14 and are not stated here; check the current round’s guideline.' },
    ),
    applicationMethod: fact(
      'Two routes: Embassy recommendation — apply to the Ministry of Education, Bangladesh (the 2027 round opened on 29 April 2026 and is now closed; the 2028 round had not been announced as of 14 December 2026 — based only on the 2027 pattern, watch the Embassy/Ministry pages from around April 2027); or University recommendation — a separate route through a Japanese university.',
      JP_EMBASSY_NEWS_2026,
    ),
    officialUrl: JP_EMBASSY_MEXT_2027.url!,
    ...META,
  },
  {
    id: 'jp-jasso-honors',
    name: 'Monbukagakusho Honors Scholarship for Privately-Financed International Students (JASSO)',
    provider: 'government',
    countryCode: 'JP',
    degreeLevels: ['bachelors', 'masters', 'phd'],
    coverage: fact('JPY 48,000 a month at graduate/undergraduate level and JPY 30,000 a month at Japanese language institutes, for 12 months (April–March) or 6 months (October–March).', JP_JASSO_HONORS),
    eligibility: fact('Privately financed international students; you apply through your school, not directly. Excellent EJU scores can reserve it before arrival.', JP_JASSO_HONORS),
    officialUrl: JP_JASSO_HONORS.url!,
    ...META,
  },
];
