import type { DegreeLevel } from '@/lib/constants';
import type { Bilingual } from '@/lib/models';
import raw from '@/lib/content/catalog/subject-taxonomy.json';

/**
 * Subject taxonomy (DRAFT, not reviewed). Reviewed aliases are spelling or
 * translation variants of one programme family. `relatedButNotEquivalent`
 * subjects may be shown as "related", never matched as the same subject.
 */
export interface CatalogSubject {
  id: string;
  label: Bilingual;
  officialTitleExamples: string[];
  reviewedAliases: string[];
  relatedButNotEquivalent: string[];
  levels: DegreeLevel[];
  reviewStatus: 'draft' | 'reviewed';
  notes: string;
}

export const TAXONOMY_REVIEW_STATUS = raw.reviewStatus as 'draft' | 'reviewed';
export const SUBJECTS = raw.subjects as unknown as CatalogSubject[];

export const subjectById = (id: string | null | undefined): CatalogSubject | undefined => SUBJECTS.find((s) => s.id === id);

const norm = (s: string) => s.normalize('NFKC').trim().toLowerCase().replace(/\s+/g, ' ');

/** Exact match on the subject's label or a reviewed alias. Related subjects and title examples never match. */
export function exactSubject(text: string): CatalogSubject | undefined {
  const q = norm(text);
  if (!q) return undefined;
  return SUBJECTS.find((s) => norm(s.label.en) === q || s.reviewedAliases.some((a) => norm(a) === q));
}

export const relatedSubjects = (id: string): CatalogSubject[] =>
  (subjectById(id)?.relatedButNotEquivalent ?? []).map((r) => subjectById(r)).filter((s): s is CatalogSubject => !!s);
