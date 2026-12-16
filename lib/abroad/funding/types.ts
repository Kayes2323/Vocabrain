import type { DegreeLevel } from '@/lib/constants';
import type { FactStatus, Scholarship } from '@/lib/models';

/**
 * Funding intelligence. A scholarship record from the reviewed registry is
 * read through three lenses that never blur into one "fully funded" label:
 *   coverage    - which cost components the source text confirms (or not),
 *   nationality - whether the source includes / excludes Bangladeshi citizens,
 *   timing      - an exact date only when the source gives one.
 * Anything the source does not say is "not-stated", never "covered" or "no".
 */

/** What the official text says about one cost component. */
export type ComponentState =
  | 'covered' // the source names it as covered
  | 'fixed-amount' // a set sum towards it (not the full cost)
  | 'varies' // may be included, set per university / call
  | 'not-covered' // the source says it is not covered
  | 'disputed' // official sources disagree
  | 'not-stated'; // nothing said: never read as covered or as not covered

export const COVERAGE_COMPONENTS = ['tuition', 'stipend', 'accommodation', 'travel', 'insurance'] as const;
export type CoverageComponent = (typeof COVERAGE_COMPONENTS)[number];

export interface MoneyPer {
  amount: number;
  currency: string;
  period: 'month' | 'year' | 'once';
}

export interface CoverageRecord {
  components: Record<CoverageComponent, ComponentState>;
  /** A stipend amount as the source states it, when it states exactly one figure. */
  stipend?: MoneyPer;
  /** How many years tuition and stipend are covered when the source limits it (e.g. one year). Absent = the whole stay. */
  coveredYears?: number;
  /** A lump sum / fixed award (not a stipend), as stated. */
  award?: MoneyPer;
  /** Other items the source names (visa fee, arrival allowance...). */
  extras?: string[];
  /** A caveat the source itself states, kept as short plain text. */
  caveat?: string;
}

/**
 * The cost-coverage class. "tuition-free" is not here on purpose: no tuition
 * charged by a public university is a property of the country/university, not
 * of a scholarship (see the cost planner's tuition model).
 */
export type CoverageClass =
  | 'fully-funded-confirmed' // all five components named as covered by the source
  | 'tuition-stipend-plus' // tuition + stipend + at least one of accommodation / travel / insurance
  | 'tuition-and-stipend'
  | 'tuition-only'
  | 'stipend-or-award-only'
  | 'varies-by-university'
  | 'not-stated';

export type NationalityBasis =
  | 'named' // the source names Bangladesh
  | 'region-group' // Bangladesh is inside a named group (e.g. an Asia region list)
  | 'open-wording' // "all countries" / "international students" / "non-EU": Bangladesh not named
  | 'list-not-checked' // eligibility depends on a country list we have not read
  | 'not-stated' // the source says nothing about nationality
  | 'excluded'; // the source's list excludes Bangladesh

export type BangladeshVerdict = 'verified-eligible' | 'verified-not-eligible' | 'not-verified';

export interface NationalityRecord {
  basis: NationalityBasis;
  verdict: BangladeshVerdict;
  /** Plain words shown to the student. */
  note: string;
}

export type DeadlineKind = 'exact' | 'text' | 'none';

export interface DeadlineInfo {
  kind: DeadlineKind;
  /** ISO date, only when the source gives an exact date. */
  iso?: string;
  /** The source's own words when it gives a period or a condition instead of one date. */
  text?: string;
  /** ISO opening date, only when the source gives an exact one. */
  opensIso?: string;
}

export type FundingTiming = 'open' | 'opening-soon' | 'closed' | 'deadline-passed' | 'unknown';

export interface FundingRecord {
  id: string;
  name: string;
  provider: Scholarship['provider'];
  countryCode: string | null;
  degreeLevels: DegreeLevel[];
  subjects: string[] | null;
  coverage: CoverageRecord;
  coverageClass: CoverageClass;
  coverageText: string | null;
  coverageStatus: FactStatus;
  nationality: NationalityRecord;
  /** The status the registry gives the eligibility text. */
  eligibilityStatus: FactStatus;
  eligibilityText: string;
  applicationText: string | null;
  deadline: DeadlineInfo;
  officialUrl: string;
  applyUrl: string | null;
  lastVerified: string | null;
}

export type FitStatus = 'meets' | 'does-not-meet' | 'needs-verification' | 'information-missing';

export interface FitRow {
  id: 'nationality' | 'level' | 'subject' | 'timing' | 'other';
  status: FitStatus;
  /** What the record says. */
  published: string;
  /** What the student told us, or null. */
  student: string | null;
  reason: string;
}

/** Never "eligible": the free-text rules (grades, experience, age) are not machine-checked. */
export type FundingOutcome = 'not-eligible' | 'basics-met-check-details' | 'check-needed';

export interface FundingAssessment {
  id: string;
  outcome: FundingOutcome;
  rows: FitRow[];
}

export interface FundingFilters {
  countryCode?: string | 'all';
  level?: DegreeLevel | 'any';
  subject?: string;
  coverage?: CoverageClass | 'any';
  /** Only records that name / include Bangladesh with verified evidence. */
  bangladeshVerified?: boolean;
  timing?: 'any' | 'open' | 'opening-soon' | 'closed';
  /** Only records with these components confirmed as covered. */
  mustCover?: CoverageComponent[];
}
