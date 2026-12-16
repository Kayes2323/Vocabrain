import type { FactStatus } from '@/lib/models';
import type { CatalogSource } from '@/lib/abroad/catalog/types';
import type { PassportFieldId } from '@/lib/abroad/profile-passport';

/**
 * Eligibility result vocabulary. Four statuses per requirement, three buckets
 * overall. There is no score, percentage or probability anywhere: the engine
 * only compares what a source published with what the student told us.
 */
export type RequirementStatus = 'meets' | 'does-not-meet' | 'needs-verification' | 'information-missing';

export type RequirementId = 'level' | 'qualification' | 'nationality' | 'grade' | 'english' | 'subscores' | 'deadline' | 'budget';

/** "fit" = requirements appear to fit; "possible" = check needed; "not-yet" = a known mismatch. */
export type Bucket = 'fit' | 'possible' | 'not-yet';

/** A machine-readable reason. The UI turns the code into a sentence (EN/BN); the numbers are `params`. */
export interface Reason {
  code: string;
  params?: Record<string, string | number>;
}

export interface RequirementResult {
  id: RequirementId;
  status: RequirementStatus;
  /** Counted by the bucket decision. Non-critical rows are shown but never change the bucket. */
  critical: boolean;
  /** The published rule, as the source states it. Null when none is usable (unknown, conflicted or not verified). */
  published: string | null;
  /** What the student told us, or null when they did not. */
  studentValue: string | null;
  reason: Reason;
  /** The source of the rule, when one was used. */
  source: CatalogSource | null;
  /** Status of the fact the rule came from. */
  factStatus: FactStatus | null;
  /** Profile answers that would let this row be decided. */
  needs?: PassportFieldId[];
}

export type PreferenceVerdict = 'fits' | 'differs' | 'unknown' | 'not-set';

/** Soft preferences: shown on the result, never decide the bucket. */
export interface PreferenceNote {
  id: 'subject' | 'language' | 'funding';
  verdict: PreferenceVerdict;
  reason: Reason;
}

export interface ActionItem {
  code: string;
  params?: Record<string, string | number>;
}

export interface Evaluation {
  programmeId: string;
  bucket: Bucket;
  requirements: RequirementResult[];
  preferences: PreferenceNote[];
  /** What the student can do about each known mismatch (Plan B). Empty unless the bucket is "not-yet". */
  planB: ActionItem[];
  /** What to confirm on the official page for the rows still open. */
  verify: ActionItem[];
  /** Profile answers that would settle at least one row. */
  missingProfile: PassportFieldId[];
}

export interface EvaluateOptions {
  now?: Date;
  /** Treat the student's tuition budget as a hard limit. Off unless the student chose it. */
  strictBudget?: boolean;
}
