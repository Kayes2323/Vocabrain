import { usableValue } from '@/lib/abroad/catalog/fact';
import { relatedSubjects } from '@/lib/abroad/catalog/taxonomy';
import type { Catalog, CatalogInstitution, CatalogProgramme } from '@/lib/abroad/catalog/types';
import { BUCKET_ORDER, evaluateProgramme, type Bucket, type Evaluation } from '@/lib/abroad/eligibility';
import type { DegreeLevel } from '@/lib/constants';
import type { StudyAbroadProfile } from '@/lib/models';

/**
 * Programme finder filters over the canonical catalog. Each filter answers
 * yes / no / unknown for one programme. A programme that fails a filter on
 * usable data is left out; one whose data cannot answer is listed apart
 * ("can't check yet"), never silently included as a match and never dropped.
 */
export interface FinderFilters {
  countries: string[];
  universityId?: string;
  subjectId?: string;
  levels: DegreeLevel[];
  /** Language of instruction, ISO 639-1. */
  languages: string[];
  /** Tuition shown as 0 in a usable source (not "free for everyone": the scope is on the record). */
  tuitionFree?: boolean;
  /** Has a linked scholarship route. Coverage is never implied. */
  scholarship?: boolean;
  /** An application deadline with an exact date that has not passed. */
  openDeadline?: boolean;
  /** Hide programmes where the student's IELTS is below the published minimum. */
  ieltsFits?: boolean;
  /** Programme title or university name contains this text (only when the words could not be mapped to a subject). */
  text?: string;
}

export const emptyFilters = (): FinderFilters => ({ countries: [], levels: [], languages: [] });

export type Tri = 'yes' | 'no' | 'unknown' | 'related';
export type FilterKey = 'countries' | 'universityId' | 'subjectId' | 'levels' | 'languages' | 'tuitionFree' | 'scholarship' | 'openDeadline' | 'ieltsFits' | 'text';

export const activeFilterKeys = (f: FinderFilters): FilterKey[] => {
  const keys: FilterKey[] = [];
  if (f.countries.length) keys.push('countries');
  if (f.universityId) keys.push('universityId');
  if (f.subjectId) keys.push('subjectId');
  if (f.levels.length) keys.push('levels');
  if (f.languages.length) keys.push('languages');
  if (f.tuitionFree) keys.push('tuitionFree');
  if (f.scholarship) keys.push('scholarship');
  if (f.openDeadline) keys.push('openDeadline');
  if (f.ieltsFits) keys.push('ieltsFits');
  if (f.text?.trim()) keys.push('text');
  return keys;
};

const norm = (s: string) => s.normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim();

export function checkFilter(p: CatalogProgramme, key: FilterKey, f: FinderFilters, evaluation: Evaluation, now: Date): Tri {
  switch (key) {
    case 'countries':
      return f.countries.includes(p.countryCode) ? 'yes' : 'no';
    case 'universityId':
      return p.institutionId === f.universityId ? 'yes' : 'no';
    case 'subjectId': {
      if (!p.subjectId) return 'unknown'; // the title is not an exact reviewed match for any subject
      if (p.subjectId === f.subjectId) return 'yes';
      return relatedSubjects(f.subjectId!).some((s) => s.id === p.subjectId) ? 'related' : 'no';
    }
    case 'levels':
      if (p.level === 'other') return 'unknown';
      return f.levels.includes(p.level) ? 'yes' : 'no';
    case 'languages': {
      const langs = usableValue(p.languages);
      if (!langs) return 'unknown';
      if (f.languages.some((l) => langs.includes(l))) return 'yes';
      // A partly verified list names some teaching languages, not necessarily all.
      return p.languages.status === 'partly-verified' ? 'unknown' : 'no';
    }
    case 'tuitionFree': {
      const fee = usableValue(p.tuition);
      if (!fee) return 'unknown';
      return fee.amount === 0 ? 'yes' : 'no';
    }
    case 'scholarship':
      return p.scholarships.some((s) => s.status === 'verified' || s.status === 'partly-verified') ? 'yes' : 'unknown';
    case 'openDeadline': {
      const dates = p.intakes.flatMap((i) => {
        const v = usableValue(i.applicationDeadline);
        return v?.closes && /^\d{4}-\d{2}-\d{2}/.test(v.closes) ? [new Date(v.closes)] : [];
      });
      if (!dates.length) return 'unknown';
      return dates.some((d) => d.getTime() >= now.getTime()) ? 'yes' : 'no';
    }
    case 'ieltsFits': {
      const e = evaluation.requirements.find((r) => r.id === 'english');
      return e?.status === 'does-not-meet' ? 'no' : e?.status === 'meets' ? 'yes' : 'unknown';
    }
    case 'text': {
      const q = norm(f.text ?? '');
      return norm(`${p.title} ${p.institutionName} ${p.statedAliases.join(' ')}`).includes(q) ? 'yes' : 'no';
    }
  }
}

export interface FinderRow {
  programme: CatalogProgramme;
  institution?: CatalogInstitution;
  evaluation: Evaluation;
  /** Filters this programme could not be checked against. */
  unknownFilters: FilterKey[];
}

export interface FinderResult {
  /** Passed every filter on usable data, grouped by what the student's profile says (not ranked). */
  matches: Record<Bucket, FinderRow[]>;
  /** Same subject family but not the same subject: shown as related, never as a match. */
  related: FinderRow[];
  /** Broke no filter, but at least one could not be checked on usable data. */
  unchecked: FinderRow[];
  /** How many matches the student's IELTS filter hid. */
  hiddenByIelts: number;
  total: number;
}

/** Runs the filters. Order inside a group is catalog order: there is no ranking. */
export function searchCatalog(catalog: Catalog, f: FinderFilters, abroad: StudyAbroadProfile, opts: { now?: Date; strictBudget?: boolean } = {}): FinderResult {
  const now = opts.now ?? new Date();
  const keys = activeFilterKeys(f);
  const institutions = new Map(catalog.institutions.map((i) => [i.id, i]));
  const result: FinderResult = { matches: { fit: [], possible: [], 'not-yet': [] }, related: [], unchecked: [], hiddenByIelts: 0, total: catalog.programmes.length };

  for (const programme of catalog.programmes) {
    const evaluation = evaluateProgramme(programme, abroad, { now, strictBudget: opts.strictBudget });
    const checks = keys.map((k) => [k, checkFilter(programme, k, f, evaluation, now)] as const);
    if (checks.some(([, r]) => r === 'no')) {
      if (checks.find(([k]) => k === 'ieltsFits')?.[1] === 'no' && checks.every(([k, r]) => k === 'ieltsFits' || r !== 'no')) result.hiddenByIelts++;
      continue;
    }
    const row: FinderRow = {
      programme,
      institution: programme.institutionId ? institutions.get(programme.institutionId) : undefined,
      evaluation,
      unknownFilters: checks.filter(([, r]) => r === 'unknown').map(([k]) => k),
    };
    if (checks.some(([, r]) => r === 'related')) result.related.push(row);
    else if (row.unknownFilters.length) result.unchecked.push(row);
    else result.matches[evaluation.bucket].push(row);
  }
  return result;
}

export const matchCount = (r: FinderResult) => r.matches.fit.length + r.matches.possible.length + r.matches['not-yet'].length;
export { BUCKET_ORDER };
