import type { Scholarship, SourceRef, SourcedValue, University } from '@/lib/models';
import {
  ES_AECID_BECAS_LATAM_AFRICA_ASIA,
  ES_IEU_ADMISSION_PROCESS,
  ES_READ,
  ES_UAB_ADMISSION,
  ES_UAM_STUDY_ABROAD,
  ES_UB_INTERNATIONAL,
  ES_UCM_APPLICATION,
} from './es-sources';

/**
 * Spain: university examples (alphabetical, never ordered by quality).
 * Re-verified 2026-12-14: AECID's 2026/2027 MAEC-AECID country lists
 * (Escuela Diplomática FAQ and África-Med Máster call) do not include
 * Bangladesh — in Asia only the Philippines is named — so eligibility is
 * recorded as verified-no for those calls, not merely unconfirmed.
 */
const META = { createdAt: ES_READ, updatedAt: ES_READ };
const fact = (value: string, source: SourceRef, opts: { status?: SourcedValue<string>['status']; notes?: string } = {}): SourcedValue<string> => ({
  value,
  source,
  lastVerified: ES_READ,
  reviewedAt: ES_READ,
  reviewAt: '2027-06-14',
  status: opts.status ?? 'verified',
  confidence: source.sourceType === 'official-government' || source.sourceType === 'official-scholarship' ? 'high' : 'medium',
  ...(opts.notes ? { notes: opts.notes } : {}),
});

const mkUni = (id: string, name: string, city: string, source: SourceRef): University => ({
  id,
  name,
  countryCode: 'ES',
  city,
  officialUrl: source.url!,
  officialSource: source,
  ...META,
});

export const ES_UNIVERSITIES: University[] = [
  mkUni('es-ie-university', 'IE University', 'Madrid/Segovia', ES_IEU_ADMISSION_PROCESS),
  mkUni('es-uab', 'Universitat Autònoma de Barcelona (UAB)', 'Barcelona', ES_UAB_ADMISSION),
  mkUni('es-uam', 'Universidad Autónoma de Madrid (UAM)', 'Madrid', ES_UAM_STUDY_ABROAD),
  mkUni('es-ub', 'Universitat de Barcelona (UB)', 'Barcelona', ES_UB_INTERNATIONAL),
  mkUni('es-ucm', 'Universidad Complutense de Madrid (UCM)', 'Madrid', ES_UCM_APPLICATION),
];

export const ES_SCHOLARSHIPS: Scholarship[] = [
  {
    id: 'es-aecid-latam-africa-asia',
    name: 'AECID – Becas para ciudadanos de países de América Latina, África y Asia',
    provider: 'government',
    countryCode: 'ES',
    degreeLevels: ['masters', 'phd'],
    coverage: fact(
      '2026/2027 examples: Escuela Diplomática master EUR 1,500/month plus health insurance (up to 11 grants); África-Med Máster EUR 2,000/month (up to 30 grants, 1 Sep 2026–31 Jul 2027). Both target public officials or fixed public-sector staff of the listed countries.',
      ES_AECID_BECAS_LATAM_AFRICA_ASIA,
    ),
    eligibility: fact(
      'Bangladesh is NOT eligible in the 2026/2027 calls read 2026-12-14: the Escuela Diplomática FAQ lists Latin America, Africa/Middle East, the Philippines and Ukraine (in Asia only the Philippines), and África-Med lists African/Middle-Eastern countries only. Check the next call’s country list before assuming any change.',
      ES_AECID_BECAS_LATAM_AFRICA_ASIA,
    ),
    applicationMethod: fact(
      'Online, through AECID’s own electronic registry (sede electrónica AECID), within the dates each programme’s own call states (these vary by programme within the same convocatoria).',
      ES_AECID_BECAS_LATAM_AFRICA_ASIA,
    ),
    deadline: fact('2026/2027 windows are closed: Escuela Diplomática applications to 3 June 2026, África-Med 2–15 July 2026. Next call dates not published when read 2026-12-14.', ES_AECID_BECAS_LATAM_AFRICA_ASIA),
    officialUrl: ES_AECID_BECAS_LATAM_AFRICA_ASIA.url!,
    ...META,
  },
];
