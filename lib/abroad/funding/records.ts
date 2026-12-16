import { daysUntil, OPENING_SOON_DAYS } from '@/lib/abroad/status';
import { factStatus } from '@/lib/abroad/sections';
import { SCHOLARSHIPS } from '@/lib/content/scholarships';
import type { Scholarship } from '@/lib/models';
import { coverageClass, coverageOf } from './coverage';
import { nationalityOf } from './nationality';
import type { DeadlineInfo, FundingRecord, FundingTiming } from './types';

const ISO = /^\d{4}-\d{2}-\d{2}$/;

/** An exact date only when the source gives one; any other wording is kept as the source's own text. */
export function deadlineInfo(s: Pick<Scholarship, 'deadline' | 'opensAt'>): DeadlineInfo {
  const d = s.deadline?.value;
  const info: DeadlineInfo = !d ? { kind: 'none' } : ISO.test(d) ? { kind: 'exact', iso: d } : { kind: 'text', text: d };
  if (s.opensAt && ISO.test(s.opensAt.value)) info.opensIso = s.opensAt.value;
  return info;
}

/**
 * Open / closed from exact dates only. A deadline written as prose (a period, a
 * condition, "closed as of...") never makes a scholarship "open": it is "unknown".
 */
export function timingOf(d: DeadlineInfo, now = new Date()): FundingTiming {
  const opens = d.opensIso ? daysUntil(d.opensIso, now) : undefined;
  const closes = d.iso ? daysUntil(d.iso, now) : undefined;
  if (closes !== undefined && closes < 0) return 'deadline-passed';
  if (opens !== undefined && opens > 0) return opens <= OPENING_SOON_DAYS ? 'opening-soon' : 'closed';
  if (closes !== undefined) return 'open';
  return 'unknown';
}

export function toFundingRecord(s: Scholarship, now = new Date()): FundingRecord {
  const coverage = coverageOf(s);
  return {
    id: s.id,
    name: s.name,
    provider: s.provider,
    countryCode: s.countryCode ?? null,
    degreeLevels: s.degreeLevels,
    subjects: s.subjects?.length ? s.subjects : null,
    coverage,
    coverageClass: coverageClass(coverage),
    coverageText: s.coverage?.value ?? null,
    coverageStatus: s.coverage ? factStatus(s.coverage, 'scholarships', now) : 'not-verified',
    nationality: nationalityOf(s),
    eligibilityStatus: factStatus(s.eligibility, 'scholarships', now),
    eligibilityText: s.eligibility.value,
    applicationText: s.applicationMethod?.value ?? null,
    deadline: deadlineInfo(s),
    officialUrl: s.officialUrl,
    applyUrl: s.applyUrl ?? null,
    lastVerified: s.eligibility.lastVerified ?? null,
  };
}

export const fundingRecords = (now = new Date()): FundingRecord[] => SCHOLARSHIPS.map((s) => toFundingRecord(s, now));
