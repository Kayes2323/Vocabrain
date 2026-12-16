import type { Scholarship, SourceRef, SourcedValue, University } from '@/lib/models';
import {
  MY_CPA_ASIA,
  MY_EMGS_FAQ,
  MY_UKM_HOME,
  MY_UTM_HOME,
  MY_MOHE_MIS_GUIDELINES,
  MY_MONASH_ENTRY,
  MY_READ,
  MY_UKM_QS,
  MY_UM_HOW_TO_APPLY,
  MY_UPM_INTL_ADMISSION,
  MY_UTM_QS,
} from './my-sources';

/**
 * Malaysia: university examples, built the same way as es-registry.ts /
 * dk-registry.ts. Universities are examples (alphabetical, never ordered by
 * quality). The Ministry of Higher Education's own Malaysia International
 * Scholarship (MIS) exists and is open to postgraduate applicants from a
 * long, explicitly named list of "recipient countries" (ASEAN, Commonwealth
 * members named by name, and dozens of other named countries) — and CPA's Asia Region is Bangladesh/Pakistan/Sri Lanka/Maldives,
 * so Bangladesh is inside the written group (not named separately); written
 * MOHE confirmation for the next cycle is still required.
 */
const META = { createdAt: MY_READ, updatedAt: MY_READ };
const fact = (value: string, source: SourceRef, opts: { status?: SourcedValue<string>['status']; notes?: string } = {}): SourcedValue<string> => ({
  value,
  source,
  lastVerified: MY_READ,
  reviewedAt: MY_READ,
  reviewAt: '2027-06-14',
  status: opts.status ?? 'verified',
  confidence: source.sourceType === 'official-government' || source.sourceType === 'official-scholarship' ? 'high' : 'medium',
  ...(opts.notes ? { notes: opts.notes } : {}),
});

const mkUni = (id: string, name: string, city: string, source: SourceRef): University => ({
  id,
  name,
  countryCode: 'MY',
  city,
  officialUrl: source.url!,
  officialSource: source,
  ...META,
});

export const MY_UNIVERSITIES: University[] = [
  mkUni('my-monash', 'Monash University Malaysia', 'Bandar Sunway, Selangor', MY_MONASH_ENTRY),
  mkUni('my-ukm', 'Universiti Kebangsaan Malaysia (UKM)', 'Bangi, Selangor', MY_UKM_HOME),
  mkUni('my-um', 'Universiti Malaya (UM)', 'Kuala Lumpur', MY_UM_HOW_TO_APPLY),
  mkUni('my-upm', 'Universiti Putra Malaysia (UPM)', 'Serdang, Selangor', MY_UPM_INTL_ADMISSION),
  mkUni('my-utm', 'Universiti Teknologi Malaysia (UTM)', 'Skudai, Johor / Kuala Lumpur', MY_UTM_HOME),
];

export const MY_SCHOLARSHIPS: Scholarship[] = [
  {
    id: 'my-mis',
    name: 'Malaysia International Scholarship (MIS)',
    provider: 'government',
    countryCode: 'MY',
    degreeLevels: ['masters', 'phd'],
    coverage: fact(
      'MOHE’s own 2026 guidelines document states MIS pays tuition fees for the entire sponsorship period directly to the university, plus a monthly living allowance of RM 1,500, paid every four months on submission of a progress report.',
      MY_MOHE_MIS_GUIDELINES,
    ),
    eligibility: fact(
      'MOHE MIS 2026 guidelines invite ASEAN graduates, Commonwealth graduates in listed CPA regions (Africa, Asia, Australia, British Islands & Mediterranean, Canada, Caribbean/Americas/Atlantic, India, Pacific) and named other countries. CPA states its Asia Region is Bangladesh, Pakistan, Sri Lanka and Maldives, so Bangladesh is inside the written eligible group although not spelled out by name. Age ≤40 Master’s / ≤45 PhD, CGPA 3.00+, IELTS 6.0+/TOEFL PBT 550+/English-medium letter; listed universities only (UM, UPM, UKM, UTM listed; Monash Malaysia not). Written MOHE confirmation for the next cycle is still required before relying on this (international@mohe.gov.my).',
      MY_MOHE_MIS_GUIDELINES,
      { status: 'partly-verified', notes: 'CPA Asia Region membership: cpahq.org/where-we-work. Bangladesh included by region text, not by name.' },
    ),
    applicationMethod: fact('Online, through MOHE’s own MIS application system (biasiswa.mohe.gov.my), with a certified passport copy, academic transcripts, an English-proficiency result, two reference letters, and (for Master’s by research/PhD) a research proposal.', MY_MOHE_MIS_GUIDELINES),
    deadline: fact('2026/2027 MIS cycle closed; checking period 8 October–31 December 2026 (MOHE portal, re-read 2026-12-14). Next cycle dates not published — email international@mohe.gov.my and watch biasiswa.mohe.gov.my/INTER.', MY_MOHE_MIS_GUIDELINES, { status: 'partly-verified' }),
    officialUrl: MY_MOHE_MIS_GUIDELINES.url!,
    ...META,
  },
];
