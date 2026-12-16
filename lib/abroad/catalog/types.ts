import type { DegreeLevel } from '@/lib/constants';
import type { FactStatus, ISODate, SourceType } from '@/lib/models';

/**
 * Canonical Study Abroad catalog: one record graph for institutions,
 * programmes, intakes, requirements, costs, scholarship links and application
 * routes. Every volatile value is a `Fact`: the value is either present with
 * its source, or explicitly null with the reason. Null is never read as a
 * positive result.
 */

export interface CatalogSource {
  url: string | null;
  organization: string;
  sourceType: SourceType;
  checkedAt: ISODate;
  /** Academic year or intake the value applies to, as the source states it. */
  academicYearOrIntake: string | null;
  scope: { nationality?: string; degree?: string; campus?: string } | null;
  status: FactStatus;
  note?: string;
}

export interface Fact<T> {
  value: T | null;
  /** Required when value is null: why it is unknown. */
  reason?: string;
  status: FactStatus;
  source: CatalogSource | null;
  /** Researched evidence that disagrees; kept verbatim, never resolved by guessing. A conflicted fact is never usable. */
  conflict?: string;
  alternatives?: { value: T; source: CatalogSource | null; note?: string }[];
  note?: string;
}

export type CostPeriod = 'semester' | 'year' | 'programme' | 'one-time' | 'unclear';

export interface Cost {
  amount: number;
  /** Upper bound when the source states a range. */
  max?: number;
  currency: string;
  period: CostPeriod;
  academicYear: string | null;
  appliesTo: string | null;
}

export interface Duration {
  months: number;
  /** The duration exactly as the source states it. */
  as: string;
}

export interface DeadlineValue {
  /** As the source states it. */
  text: string;
  /** Only set when the source gives an exact date. */
  opens?: ISODate;
  closes?: ISODate;
}

export interface CatalogIntake {
  id: string;
  /** e.g. "Winter semester", "September 2027". */
  label: string | null;
  /** Start months (1-12) when the source states them. */
  months?: number[];
  /** Application, scholarship and document deadlines are always separate. */
  applicationDeadline: Fact<DeadlineValue>;
  scholarshipDeadline: Fact<DeadlineValue>;
  documentsDeadline: Fact<DeadlineValue>;
}

export type IntakeWindow = 'open' | 'closed' | 'upcoming' | 'not-published';

export interface Subscores {
  listening: number | null;
  reading: number | null;
  writing: number | null;
  speaking: number | null;
}

export type RequirementValue =
  | { kind: 'language-test'; test: string; overall: number | null; subscores: Subscores | null; text?: string }
  | { kind: 'academic'; text: string; /** Qualification ids (MINO's EducationLevel, e.g. "hsc") the programme explicitly accepts. Only set from a published rule; prose is never interpreted. */ acceptsQualifications?: string[] }
  | { kind: 'min-grade'; value: number; /** Same ids as GradeScale in the student profile ("cgpa-5", "cgpa-4", "percentage"). Never converted between scales. */ scale: string; text?: string }
  | { kind: 'nationality'; text: string; /** Nationality ids the programme explicitly accepts ("bangladesh"), or "all" when the published rule says it is open to every nationality. */ acceptsNationalities?: string[] | 'all' }
  | { kind: 'subject'; text: string }
  | { kind: 'other-test'; text: string }
  | { kind: 'other-language'; language: string; text: string };

export type RequirementKind = RequirementValue['kind'];

export interface Requirement {
  id: string;
  kind: RequirementKind;
  label: string;
  fact: Fact<RequirementValue>;
}

export type ApplicationRouteType = 'direct' | 'uni-assist' | 'vpd-then-university' | 'national-portal' | 'scholarship-nomination' | 'other';

export interface ApplicationRouteValue {
  type: ApplicationRouteType;
  /** As the source states it. */
  text: string;
}

export interface ScholarshipLink {
  /** Id in the scholarship registry, when the scholarship exists there. */
  scholarshipId: string | null;
  url: string | null;
  label: string;
  status: FactStatus;
  source: CatalogSource | null;
  note?: string;
}

export type ProgrammeOrigin = 'registry' | 'university-layer' | 'research-draft';

export interface CatalogProgramme {
  /** Same id as the record it was read from. */
  id: string;
  countryCode: string;
  /** Null when the institution is not in MINO's registry; the name is then kept in institutionName. */
  institutionId: string | null;
  institutionName: string;
  /** Exact programme title as the university publishes it. */
  title: string;
  level: DegreeLevel;
  /** The level as the record states it when it does not fit MINO's levels (e.g. a single-cycle "one-tier-master" is `other`). */
  levelAsStated: string | null;
  /** Reviewed taxonomy subject (draft); null when the title is not an exact reviewed match. */
  subjectId: string | null;
  subjectNote: string | null;
  /** Alternative spellings the source lists. They never imply equivalence to another subject. */
  statedAliases: string[];
  campus: Fact<string>;
  /** ISO 639-1 codes. */
  languages: Fact<string[]>;
  duration: Fact<Duration>;
  tuition: Fact<Cost>;
  applicationFee: Fact<Cost>;
  /** Semester contribution / other fees, as stated. */
  otherFees: Fact<string>;
  intakes: CatalogIntake[];
  requirements: Requirement[];
  applicationRoute: Fact<ApplicationRouteValue>;
  scholarships: ScholarshipLink[];
  officialUrl: string | null;
  officialSource: CatalogSource | null;
  sources: CatalogSource[];
  /** Record-level status exactly as the source record states it (legacy layer: weakest status of any fact that holds a value). Individual facts may be weaker. */
  status: FactStatus;
  checkedAt: ISODate;
  notes: string | null;
  provenance: { origin: ProgrammeOrigin; legacyId: string };
}

export interface CatalogInstitution {
  id: string;
  countryCode: string;
  name: string;
  city: string | null;
  officialUrl: string;
  applicationPortalUrl: string | null;
  ownership: Fact<'public' | 'private'>;
  applicationRoute: Fact<string>;
  inRegistry: boolean;
  inUniversityLayer: boolean;
  sources: CatalogSource[];
}

export interface CatalogScholarshipRoute {
  id: string;
  name: string;
  provider: string;
  registryId: string | null;
  countryCode: string;
  applicationDeadline: Fact<DeadlineValue>;
  sendingPartnerStep: Fact<string>;
  /** What the scholarship covers. Null until an official call document is read: never inferred. */
  coverage: Fact<string>;
  officialSource: CatalogSource | null;
  status: FactStatus;
  provenance: { origin: ProgrammeOrigin; legacyId: string };
}

export interface Catalog {
  institutions: CatalogInstitution[];
  programmes: CatalogProgramme[];
  scholarshipRoutes: CatalogScholarshipRoute[];
}
