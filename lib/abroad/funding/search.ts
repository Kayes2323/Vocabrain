import { COVERAGE_COMPONENTS, type FundingFilters, type FundingRecord } from './types';
import { timingOf } from './records';

const norm = (s: string) => s.trim().toLowerCase();

/** Filters the reviewed records. A record with no recorded subject limit passes every subject filter. */
export function searchFunding(records: FundingRecord[], f: FundingFilters = {}, now = new Date()): FundingRecord[] {
  const subject = f.subject ? norm(f.subject) : '';
  return records
    .filter((r) => !f.countryCode || f.countryCode === 'all' || !r.countryCode || r.countryCode === f.countryCode.toUpperCase())
    .filter((r) => !f.level || f.level === 'any' || r.degreeLevels.includes(f.level))
    .filter((r) => !subject || !r.subjects || r.subjects.some((s) => norm(s).includes(subject) || subject.includes(norm(s))))
    .filter((r) => !f.coverage || f.coverage === 'any' || r.coverageClass === f.coverage)
    .filter((r) => !f.bangladeshVerified || (r.nationality.verdict === 'verified-eligible' && r.eligibilityStatus === 'verified'))
    .filter((r) => !f.mustCover?.length || f.mustCover.every((c) => r.coverage.components[c] === 'covered'))
    .filter((r) => {
      if (!f.timing || f.timing === 'any') return true;
      const t = timingOf(r.deadline, now);
      return f.timing === 'closed' ? t === 'closed' || t === 'deadline-passed' : t === f.timing;
    });
}

export { COVERAGE_COMPONENTS };
