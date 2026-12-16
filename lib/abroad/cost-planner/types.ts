import type { Bilingual, CostCategory, FactStatus, SourceRef } from '@/lib/models';

/**
 * Three kinds of money that never mix:
 *  A  proof-of-funds    what the visa rules say you must be able to show (not spent),
 *  B  mandatory         fees you must pay (tuition, deposit, visa, application, insurance),
 *  C  living estimate   planning ranges (low / typical / high) with their basis.
 * The student's own budget is a fourth, separate thing: it is compared against, never added to.
 */
export type MoneyKind = 'proof-of-funds' | 'mandatory' | 'living';
export type Scenario = 'low' | 'typical' | 'high';
export const SCENARIOS: readonly Scenario[] = ['low', 'typical', 'high'];

/** Periods a figure can have; "unspecified" is shown but never added up. */
export type Period = 'once' | 'month' | 'semester' | 'year' | 'unspecified';

export interface FigureSource {
  name: string;
  url?: string;
  /** Date the figure was last read from the source. */
  lastVerified: string;
  status: FactStatus;
}

/** A fixed amount (kinds A and B). */
export interface Figure {
  id: string;
  kind: 'proof-of-funds' | 'mandatory';
  category: CostCategory;
  label: Bilingual;
  amount: number;
  /** Upper end when the source gives a range. */
  max?: number;
  currency: string;
  period: Period;
  source: FigureSource;
  origin: 'country-guide' | 'programme';
  notes?: string;
}

/** A planning range (kind C, or a tuition range). */
export interface Estimate {
  id: string;
  category: CostCategory;
  low: number;
  typical: number;
  high: number;
  currency: string;
  period: Exclude<Period, 'unspecified'>;
  basis: Bilingual;
  sources: SourceRef[];
}

/** An exchange rate the student typed or took from a dated source. Never assumed. */
export interface ExchangeRate {
  from: string;
  to: string;
  rate: number;
  /** ISO date the rate is from. */
  asOf: string;
  origin: 'user' | 'dated-source';
  sourceName?: string;
}

export interface Assumptions {
  scenario: Scenario;
  /** Study length in years; absent = only the first year is totalled. */
  years?: number;
  /** The currency totals are shown in; default = the student's budget currency. */
  baseCurrency?: string;
  rates: ExchangeRate[];
  /** The student states no tuition is charged (e.g. a confirmed tuition-free public university). */
  tuitionNone?: boolean;
  /** One scholarship the student is considering. Stacking is not applied: its rules are not verified. */
  scholarshipId?: string;
  /** Funding the student expects from elsewhere, per year; counts as the student's own number. */
  ownFundingPerYear?: { amount: number; currency: string };
}

export interface Range {
  low: number;
  typical: number;
  high: number;
}

export interface UnconvertedLine {
  id: string;
  currency: string;
  reason: string;
}

export interface Offset {
  source: 'scholarship' | 'own-funding';
  what: string;
  /** In the base currency, for the first year and for the whole study. */
  firstYear: number;
  study: number | null;
  note: string;
}

export interface NotApplied {
  what: string;
  reason: string;
}

export type Affordability = 'within-budget' | 'potentially-affordable-with-funding' | 'above-budget' | 'not-enough-information';

export interface ProofCheck {
  required: { amount: number; currency: string; period: Period; source: FigureSource } | null;
  statedFunds: { amount: number; currency: string } | null;
  status: 'covers' | 'short' | 'currency-differs' | 'no-requirement' | 'no-funds-stated';
}

export interface PlanInput {
  assumptions: Assumptions;
  /** Total money available to the student, if told. */
  budgetTotal?: { amount: number; currency: string };
  /** Typed yearly tuition ceiling / monthly living the student told us, shown beside the figures (not totalled). */
  budgetTuitionPerYear?: { amount: number; currency: string };
  budgetLivingPerMonth?: { amount: number; currency: string };
}

export interface CostPlanResult {
  proofOfFunds: { figures: Figure[]; check: ProofCheck };
  mandatory: { figures: Figure[]; pending: SourceRef[] };
  living: { estimates: Estimate[]; currencyMismatch: boolean };
  baseCurrency: string | null;
  years: number | null;
  /** Totals in the base currency; only lines that could be converted are included. */
  need: { firstYear: Range | null; study: Range | null };
  unconverted: UnconvertedLine[];
  /** Cost groups with no figure at all: a verdict of "within budget" is impossible while any is missing. */
  missing: ('tuition' | 'living')[];
  /** Figures shown but never totalled (period unspecified). */
  notTotalled: string[];
  offsets: Offset[];
  notApplied: NotApplied[];
  /** Per-scenario result for the same inputs. */
  byScenario: Record<Scenario, { need: number | null; net: number | null; status: Affordability }>;
  status: Affordability;
  /** What the status rests on, in plain words (never hidden). */
  reasons: string[];
}
