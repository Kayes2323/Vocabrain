import type { FactStatus } from '@/lib/models';
import type { CatalogProgramme, CatalogSource, Fact } from './types';

const RANK: Record<FactStatus, number> = { verified: 3, 'partly-verified': 2, 'needs-review': 1, 'not-verified': 0 };

/** The weakest of several statuses; nothing is "verified" unless every part is. */
export function weakest(statuses: FactStatus[]): FactStatus {
  if (!statuses.length) return 'not-verified';
  return statuses.reduce((a, b) => (RANK[a] <= RANK[b] ? a : b));
}

export const known = <T>(value: T, source: CatalogSource | null, status: FactStatus, extra: { note?: string; conflict?: string } = {}): Fact<T> => ({
  value,
  status,
  source,
  ...(extra.note ? { note: extra.note } : {}),
  ...(extra.conflict ? { conflict: extra.conflict } : {}),
});

export const unknown = <T>(reason: string, source: CatalogSource | null = null): Fact<T> => ({ value: null, reason, status: 'not-verified', source });

/** Researched evidence disagrees: the original text is kept, the value stays empty. */
export const conflicting = <T>(text: string, source: CatalogSource | null): Fact<T> => ({
  value: null,
  reason: 'The researched sources or pages disagree; not resolved.',
  status: 'not-verified',
  source,
  conflict: text,
});

/**
 * The value, only when it may be shown as something the student can rely on:
 * present, not conflicted, and verified or partly verified. Everything else is unknown.
 */
export function usableValue<T>(fact: Fact<T>): T | undefined {
  if (fact.value === null || fact.conflict) return undefined;
  return fact.status === 'verified' || fact.status === 'partly-verified' ? fact.value : undefined;
}

/** Legacy records: an absent status means "copied from its source". Outdated counts as needing review. */
export function fromLegacyStatus(status: string | undefined): FactStatus {
  if (!status) return 'verified';
  if (status === 'outdated') return 'needs-review';
  if (status === 'verified' || status === 'partly-verified' || status === 'not-verified' || status === 'needs-review') return status;
  return 'not-verified';
}

/** Every fact on a programme with a path, for validation and coverage. */
export function programmeFacts(p: CatalogProgramme): { path: string; fact: Fact<unknown> }[] {
  const out: { path: string; fact: Fact<unknown> }[] = [
    { path: 'campus', fact: p.campus },
    { path: 'languages', fact: p.languages },
    { path: 'duration', fact: p.duration },
    { path: 'tuition', fact: p.tuition },
    { path: 'applicationFee', fact: p.applicationFee },
    { path: 'otherFees', fact: p.otherFees },
    { path: 'applicationRoute', fact: p.applicationRoute },
  ];
  for (const i of p.intakes) {
    out.push({ path: `intake:${i.id}.application`, fact: i.applicationDeadline });
    out.push({ path: `intake:${i.id}.scholarship`, fact: i.scholarshipDeadline });
    out.push({ path: `intake:${i.id}.documents`, fact: i.documentsDeadline });
  }
  for (const r of p.requirements) out.push({ path: `requirement:${r.id}`, fact: r.fact });
  return out;
}

/** Newest ISO date among sources, or the fallback. */
export const latestDate = (sources: CatalogSource[], fallback: string): string => sources.map((s) => s.checkedAt).sort().at(-1) ?? fallback;
