import type { Scholarship, SourceRef, SourcedValue, University } from '@/lib/models';
import { SE_CHALMERS, SE_KTH, SE_LUND, SE_READ, SE_SI_WOMEN, SE_SISGP, SE_SU, SE_UU } from './se-sources';

/**
 * Sweden: university examples and scholarships. Universities are examples
 * (alphabetical, never ordered by quality); only what the source states is
 * stored.
 */
const META = { createdAt: SE_READ, updatedAt: SE_READ };
const fact = (value: string, source: SourceRef): SourcedValue<string> => ({
  value,
  source,
  lastVerified: SE_READ,
  reviewedAt: SE_READ,
  reviewAt: '2027-06-14',
  status: 'verified',
  confidence: 'high',
});

const uni = (id: string, name: string, city: string, source: SourceRef): University => ({
  id,
  name,
  countryCode: 'SE',
  city,
  officialUrl: source.url!,
  officialSource: source,
  ...META,
});

export const SE_UNIVERSITIES: University[] = [
  uni('se-chalmers', 'Chalmers University of Technology', 'Gothenburg', SE_CHALMERS),
  uni('se-kth', 'KTH Royal Institute of Technology', 'Stockholm', SE_KTH),
  uni('se-lund', 'Lund University', 'Lund', SE_LUND),
  uni('se-su', 'Stockholm University', 'Stockholm', SE_SU),
  uni('se-uu', 'Uppsala University', 'Uppsala', SE_UU),
];

export const SE_SCHOLARSHIPS: Scholarship[] = [
  {
    id: 'se-si-sisgp',
    name: 'Swedish Institute Scholarship for Global Professionals (SISGP)',
    provider: 'government',
    countryCode: 'SE',
    degreeLevels: ['masters'],
    coverage: fact('Full tuition fee coverage, a living allowance of SEK 12,000 a month and a one-time travel grant of SEK 15,000 (insurance and the University Admissions application fee are not included; no extra grant for family members).', SE_SISGP),
    eligibility: fact("Citizens of the 34 eligible countries, which include Bangladesh, applying for an eligible full-time master's programme in Governance, Public Health, Entrepreneurship and Innovation or STEM, with at least 3,000 hours of work experience before February 2027 (Bangladesh; maximum three employers) and leadership experience.", SE_SISGP),
    applicationMethod: fact('First apply to master\'s programmes through University Admissions (16 October 2026–15 January 2027 for autumn 2027), then apply to the Swedish Institute in its portal 8–24 February 2027 (closes 14:59 CET); you must be admitted to an eligible programme on 1 April 2027, results 22 April 2027.', SE_SISGP),
    officialUrl: SE_SISGP.url!,
    ...META,
  },
  {
    id: 'se-si-women-stem',
    name: 'Swedish Institute Pioneering Women in STEM',
    provider: 'government',
    countryCode: 'SE',
    degreeLevels: ['masters'],
    coverage: fact('Full tuition fee coverage, a living allowance of SEK 12,000 a month and a one-time travel grant of SEK 15,000 (insurance and the University Admissions application fee are not included; no extra grant for family members).', SE_SI_WOMEN),
    eligibility: fact("Female citizens of the 10 eligible countries, which include Bangladesh, applying for an eligible full-time STEM master's programme in Sweden, with at least 3,000 hours of work experience before February 2027 (maximum three employers) and leadership experience.", SE_SI_WOMEN),
    applicationMethod: fact('First apply to master\'s programmes through University Admissions (16 October 2026–15 January 2027 for autumn 2027), then apply to the Swedish Institute in its portal 8–24 February 2027 (closes 14:59 CET); you must be admitted to an eligible programme on 1 April 2027, results 22 April 2027.', SE_SI_WOMEN),
    officialUrl: SE_SI_WOMEN.url!,
    ...META,
  },
];
