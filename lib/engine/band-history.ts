import { IELTS_SKILLS, type IELTSSkill } from '@/lib/constants';
import type { DiagnosticResult } from '@/lib/models';
import type { TestSession } from '@/lib/ielts';
import { isValidBand, overallOf, type Scores } from './band-planner';

/**
 * Where a score came from. Only 'mock-test' is a scored result from the app's
 * Listening/Reading engine; everything else is an estimate and is labelled so.
 */
export type BandSource = 'mock-test' | 'mino-feedback' | 'diagnostic' | 'calculator' | 'raw-estimate';

/** A calculator result the student chose to save (users/{uid}/bandReports/{id}). */
export interface BandReport {
  id: string;
  createdAt: string;
  source: Extract<BandSource, 'calculator' | 'raw-estimate'>;
  bands: Scores;
  overall: number;
  target?: number;
}

export interface HistoryEntry {
  id: string;
  date: string;
  source: BandSource;
  bands: Partial<Scores>;
  /** Only when all four skills are known. */
  overall?: number;
  /** True only for scored mock-test results, never for estimates or self-reports. */
  verified: boolean;
}

/** Stable id so saving the same result twice on one day overwrites instead of duplicating. */
export function reportId(source: BandReport['source'], bands: Scores, target: number | undefined, isoDate: string): string {
  return `${isoDate.slice(0, 10)}-${source}-${IELTS_SKILLS.map((k) => bands[k]).join('_')}-${target ?? 'x'}`.replace(/\./g, 'p');
}

export function isValidReport(value: unknown): value is BandReport {
  const r = value as BandReport;
  return !!r && typeof r.id === 'string' && typeof r.createdAt === 'string' && (r.source === 'calculator' || r.source === 'raw-estimate')
    && IELTS_SKILLS.every((k) => isValidBand(r.bands?.[k])) && isValidBand(r.overall) && (r.target === undefined || isValidBand(r.target));
}

/** Newest first. Mock-test and AI-feedback rows keep the single skill they measured. */
export function buildHistory(input: { sessions: TestSession[]; diagnostic?: DiagnosticResult; reports: BandReport[] }): HistoryEntry[] {
  const entries: HistoryEntry[] = [];
  for (const s of input.sessions) {
    if (s.status !== 'submitted') continue;
    const date = s.submittedAt ?? s.updatedAt;
    if ((s.skill === 'listening' || s.skill === 'reading') && s.result?.estimatedBand !== undefined && isValidBand(s.result.estimatedBand)) {
      entries.push({ id: `session-${s.id}`, date, source: 'mock-test', bands: { [s.skill]: s.result.estimatedBand }, verified: true });
    } else if ((s.skill === 'writing' || s.skill === 'speaking') && s.feedback?.overall != null && isValidBand(s.feedback.overall)) {
      entries.push({ id: `session-${s.id}`, date, source: 'mino-feedback', bands: { [s.skill]: s.feedback.overall }, verified: false });
    }
  }
  if (input.diagnostic) {
    entries.push({ id: 'diagnostic', date: input.diagnostic.completedAt, source: 'diagnostic', bands: input.diagnostic.bands, overall: overallOf(input.diagnostic.bands), verified: false });
  }
  for (const r of input.reports) entries.push({ id: `report-${r.id}`, date: r.createdAt, source: r.source, bands: r.bands, overall: r.overall, verified: false });
  return entries.sort((a, b) => b.date.localeCompare(a.date));
}

/** Latest known band per skill from real attempts, newest wins, with its source. */
export function latestFromAttempts(sessions: TestSession[]): Partial<Record<IELTSSkill, { band: number; source: BandSource }>> {
  const out: Partial<Record<IELTSSkill, { band: number; source: BandSource }>> = {};
  for (const e of buildHistory({ sessions, reports: [] })) {
    for (const k of IELTS_SKILLS) {
      const band = e.bands[k];
      if (band !== undefined && !out[k]) out[k] = { band, source: e.source };
    }
  }
  return out;
}
