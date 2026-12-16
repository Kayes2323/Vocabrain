import type { Scholarship, SourceRef, SourcedValue, University } from '@/lib/models';
import { PL_AGH_FEES, PL_AMU_TUITION, PL_NAWA_BANACH, PL_NAWA_BANACH_2026, PL_READ, PL_UJ_FEES, PL_UW_FEES, PL_WUT_HOW_TO_APPLY } from './pl-sources';

/**
 * Poland: university examples, built the same way as my-registry.ts /
 * es-registry.ts. Universities are examples (alphabetical, never ordered by
 * quality). NAWA's own Banach Scholarship Programme exists and is open to
 * citizens of 36 countries covered by Polish Aid — but study.gov.pl's own
 * reproduction of the official eligible-country list (Albania, Angola,
 * Argentina, Armenia, Azerbaijan, Belarus, Bosnia and Herzegovina, Brazil,
 * Montenegro, Philippines, Georgia, India, Indonesia, Iraq, Iran, Jordan,
 * Kazakhstan, Kenya, Kosovo, Lebanon, North Macedonia, Mexico, Moldova,
 * Mongolia, Nigeria, Palestine, Papua New Guinea, Peru, Rwanda, Senegal,
 * Serbia, Tanzania, Tunisia, Ukraine, Uzbekistan, Vietnam) does not name
 * Bangladesh, so Bangladeshi eligibility is recorded honestly as not
 * confirmed, not guessed.
 */
const META = { createdAt: PL_READ, updatedAt: PL_READ };
const fact = (value: string, source: SourceRef, opts: { status?: SourcedValue<string>['status']; notes?: string } = {}): SourcedValue<string> => ({
  value,
  source,
  lastVerified: PL_READ,
  reviewedAt: PL_READ,
  reviewAt: '2027-06-14',
  status: opts.status ?? 'verified',
  confidence: source.sourceType === 'official-government' || source.sourceType === 'official-scholarship' ? 'high' : 'medium',
  ...(opts.notes ? { notes: opts.notes } : {}),
});

const mkUni = (id: string, name: string, city: string, source: SourceRef): University => ({
  id,
  name,
  countryCode: 'PL',
  city,
  officialUrl: source.url!,
  officialSource: source,
  ...META,
});

export const PL_UNIVERSITIES: University[] = [
  mkUni('pl-agh', 'AGH University of Krakow', 'Kraków', PL_AGH_FEES),
  mkUni('pl-amu', 'Adam Mickiewicz University, Poznań', 'Poznań', PL_AMU_TUITION),
  mkUni('pl-uj', 'Jagiellonian University', 'Kraków', PL_UJ_FEES),
  mkUni('pl-uw', 'University of Warsaw', 'Warsaw', PL_UW_FEES),
  mkUni('pl-wut', 'Warsaw University of Technology', 'Warsaw', PL_WUT_HOW_TO_APPLY),
];

export const PL_SCHOLARSHIPS: Scholarship[] = [
  {
    id: 'pl-banach',
    name: 'Banach NAWA Programme',
    provider: 'government',
    countryCode: 'PL',
    degreeLevels: ['masters'],
    coverage: fact(
      'Banach NAWA call No. 16/2026: full-time second-cycle studies in Polish or English, monthly scholarship PLN 2,500 (max 12 months/year), tuition exemption at public universities/preparatory course, one-off travel lump sum PLN 2,500.',
      PL_NAWA_BANACH_2026,
    ),
    eligibility: fact(
      'Call No. 16/2026 named 36 eligible countries (Albania, Angola, Argentina, Armenia, Azerbaijan, Belarus, Bosnia and Herzegovina, Brazil, Montenegro, Philippines, Georgia, India, Indonesia, Iraq, Iran, Jordan, Kazakhstan, Kenya, Kosovo, Lebanon, North Macedonia, Mexico, Moldova, Mongolia, Nigeria, Palestine, Papua New Guinea, Peru, Rwanda, Senegal, Serbia, Tanzania, Tunisia, Ukraine, Uzbekistan, Vietnam). Bangladesh was not listed, so Bangladeshi citizens could not apply in the 2026 call; check the next call announcement, as lists change.',
      PL_NAWA_BANACH_2026,
    ),
    applicationMethod: fact('Through the NAWA ICT system under the official call; 2026 call was for studies/preparatory course from winter semester 2026/27. No 2027 call found on 14 December 2026.', PL_NAWA_BANACH_2026),
    deadline: fact('2026 call closed 8 May 2026, 15:00 Warsaw time (or earlier at group caps); results by 31 July 2026. Next call not announced as of 14 December 2026.', PL_NAWA_BANACH_2026),
    officialUrl: PL_NAWA_BANACH.url!,
    ...META,
  },
];
