import { UNIVERSITIES } from '@/lib/content/universities';
import { adaptRegistryPrograms, adaptResearch, adaptUniversityLayers, institutionFromRegistry } from './adapters';
import { programmeFacts, usableValue } from './fact';
import type { FactStatus } from '@/lib/models';
import type { Catalog, CatalogInstitution, CatalogProgramme } from './types';

let cached: Catalog | undefined;

/** The whole canonical catalog, read through adapters from the existing data. Old files are not modified. */
export function buildCatalog(): Catalog {
  if (cached) return cached;
  const registry = UNIVERSITIES.map(institutionFromRegistry);
  const layer = adaptUniversityLayers(undefined, registry);
  const research = adaptResearch();

  const institutions = new Map<string, CatalogInstitution>();
  for (const r of registry) institutions.set(r.id, r);
  for (const l of layer.institutions) institutions.set(l.id, l);

  cached = {
    institutions: [...institutions.values()],
    programmes: [...adaptRegistryPrograms(), ...layer.programmes, ...research.programmes],
    scholarshipRoutes: research.scholarshipRoutes,
  };
  return cached;
}

export const programmesIn = (code: string, catalog = buildCatalog()): CatalogProgramme[] => catalog.programmes.filter((p) => p.countryCode === code.toUpperCase());

export interface CountryCoverage {
  countryCode: string;
  institutions: number;
  programmes: number;
  byOrigin: { registry: number; 'university-layer': number; 'research-draft': number };
  byStatus: Record<FactStatus, number>;
  /** Programmes where this value is present, not conflicted, and verified or partly verified. */
  withUsableTuition: number;
  withUsableLanguage: number;
  withUsableDeadline: number;
  withUsableRequirement: number;
  withConflict: number;
  staleCount: number;
}

const DAY = 86_400_000;

/** Coverage per country, computed from the live catalog. Nothing here is hard-coded. */
export function coverageByCountry(catalog = buildCatalog(), now = new Date(), staleAfterDays = 180): CountryCoverage[] {
  const codes = new Set<string>([...catalog.institutions.map((i) => i.countryCode), ...catalog.programmes.map((p) => p.countryCode)]);
  return [...codes].sort().map((countryCode) => {
    const progs = catalog.programmes.filter((p) => p.countryCode === countryCode);
    const count = (fn: (p: CatalogProgramme) => boolean) => progs.filter(fn).length;
    const byStatus: Record<FactStatus, number> = { verified: 0, 'partly-verified': 0, 'needs-review': 0, 'not-verified': 0 };
    for (const p of progs) byStatus[p.status]++;
    return {
      countryCode,
      institutions: catalog.institutions.filter((i) => i.countryCode === countryCode).length,
      programmes: progs.length,
      byOrigin: {
        registry: count((p) => p.provenance.origin === 'registry'),
        'university-layer': count((p) => p.provenance.origin === 'university-layer'),
        'research-draft': count((p) => p.provenance.origin === 'research-draft'),
      },
      byStatus,
      withUsableTuition: count((p) => usableValue(p.tuition) !== undefined),
      withUsableLanguage: count((p) => usableValue(p.languages) !== undefined),
      withUsableDeadline: count((p) => p.intakes.some((i) => usableValue(i.applicationDeadline) !== undefined)),
      withUsableRequirement: count((p) => p.requirements.some((r) => usableValue(r.fact) !== undefined)),
      withConflict: count((p) => programmeFacts(p).some((f) => f.fact.conflict)),
      staleCount: count((p) => !p.checkedAt || (now.getTime() - new Date(p.checkedAt).getTime()) / DAY > staleAfterDays),
    };
  });
}
