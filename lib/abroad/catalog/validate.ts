import { DEGREE_LEVELS } from '@/lib/constants';
import { programmeFacts } from './fact';
import { buildCatalog } from './catalog';
import { SUBJECTS, TAXONOMY_REVIEW_STATUS } from './taxonomy';
import type { Catalog, CatalogSource, Fact } from './types';

export interface CatalogIssue {
  level: 'error' | 'warning';
  id: string;
  path: string;
  message: string;
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}/;
const DAY = 86_400_000;

function checkSource(id: string, path: string, s: CatalogSource, out: CatalogIssue[]) {
  if (!s.organization) out.push({ level: 'error', id, path, message: 'source has no organization' });
  if (!ISO_DATE.test(s.checkedAt)) out.push({ level: 'error', id, path, message: `source checkedAt is not a date: "${s.checkedAt}"` });
  if (!s.status) out.push({ level: 'error', id, path, message: 'source has no status' });
}

function checkFact(id: string, path: string, f: Fact<unknown>, out: CatalogIssue[]) {
  const err = (message: string) => out.push({ level: 'error', id, path, message });
  if (f.value === null && !f.reason && !f.conflict) err('null value without a reason');
  if (f.value !== null && !f.source) err('value without a source');
  if (f.value !== null && f.status === 'verified' && !f.source?.url) err('verified value without a source URL');
  if (f.status === 'verified' && f.conflict) err('conflicted fact marked verified');
  if (f.conflict && f.value !== null) err('conflicted fact must not expose a value (keep it in alternatives)');
  if (f.source) checkSource(id, path, f.source, out);
}

/** Structural and honesty rules every catalog record must satisfy. Errors fail the test; warnings are reported. */
export function validateCatalog(catalog: Catalog = buildCatalog(), now = new Date(), staleAfterDays = 180): CatalogIssue[] {
  const out: CatalogIssue[] = [];
  const levels: string[] = DEGREE_LEVELS.map((l) => l.id);
  const seen = new Set<string>();
  const institutionIds = new Set(catalog.institutions.map((i) => i.id));

  for (const i of catalog.institutions) {
    if (seen.has(`inst:${i.id}`)) out.push({ level: 'error', id: i.id, path: 'id', message: 'duplicate institution id' });
    seen.add(`inst:${i.id}`);
    if (!/^[A-Z]{2}$/.test(i.countryCode)) out.push({ level: 'error', id: i.id, path: 'countryCode', message: `bad country code "${i.countryCode}"` });
    if (!i.officialUrl) out.push({ level: 'error', id: i.id, path: 'officialUrl', message: 'institution without an official URL' });
    checkFact(i.id, 'ownership', i.ownership, out);
    checkFact(i.id, 'applicationRoute', i.applicationRoute, out);
  }

  for (const p of catalog.programmes) {
    const err = (path: string, message: string) => out.push({ level: 'error', id: p.id, path, message });
    const warn = (path: string, message: string) => out.push({ level: 'warning', id: p.id, path, message });
    if (seen.has(`prog:${p.id}`)) err('id', 'duplicate programme id');
    seen.add(`prog:${p.id}`);
    if (!p.title) err('title', 'programme without an exact title');
    if (!levels.includes(p.level)) err('level', `unknown degree level "${p.level}"`);
    if (!/^[A-Z]{2}$/.test(p.countryCode)) err('countryCode', `bad country code "${p.countryCode}"`);
    if (!p.institutionId && !p.institutionName) err('institution', 'no institution id or name');
    if (p.institutionId && !institutionIds.has(p.institutionId)) err('institutionId', `institution "${p.institutionId}" is not in the catalog`);
    if (!p.institutionId) warn('institutionId', `institution "${p.institutionName}" is not in MINO's registry`);
    if (!ISO_DATE.test(p.checkedAt)) err('checkedAt', `programme checkedAt is not a date: "${p.checkedAt}"`);
    if (!p.status) err('status', 'programme without a status');
    if (p.status === 'verified' && !p.officialSource?.url) err('status', 'verified programme without an official source URL');
    if (!p.officialSource && p.sources.length === 0) err('sources', 'programme without any source');
    for (const s of p.sources) checkSource(p.id, 'sources', s, out);
    if (p.subjectId && !SUBJECTS.some((s) => s.id === p.subjectId)) err('subjectId', `subject "${p.subjectId}" is not in the taxonomy`);
    for (const { path, fact } of programmeFacts(p)) checkFact(p.id, path, fact, out);
    if (p.intakes.length === 0) warn('intakes', 'no intake or deadline data');
    const age = (now.getTime() - new Date(p.checkedAt).getTime()) / DAY;
    if (age > staleAfterDays) warn('checkedAt', `stale: checked ${Math.floor(age)} days ago`);
  }

  // The same programme read from two places is a data-quality problem, reported but not merged.
  const byKey = new Map<string, string[]>();
  for (const p of catalog.programmes) {
    if (!p.institutionId) continue;
    const key = `${p.institutionId}|${p.level}|${p.title.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()}`;
    byKey.set(key, [...(byKey.get(key) ?? []), p.id]);
  }
  for (const ids of byKey.values()) if (ids.length > 1) out.push({ level: 'warning', id: ids.join(' + '), path: 'duplicate', message: 'same institution, level and title appear more than once' });

  for (const r of catalog.scholarshipRoutes) {
    if (!r.officialSource?.url) out.push({ level: 'error', id: r.id, path: 'officialSource', message: 'scholarship route without an official source URL' });
    checkFact(r.id, 'applicationDeadline', r.applicationDeadline, out);
    checkFact(r.id, 'sendingPartnerStep', r.sendingPartnerStep, out);
    checkFact(r.id, 'coverage', r.coverage, out);
    if (r.coverage.value !== null && r.coverage.status !== 'verified') out.push({ level: 'error', id: r.id, path: 'coverage', message: 'coverage stated without being verified' });
  }
  return out;
}

/** Taxonomy rules: it stays a draft until reviewed; aliases never overlap the related subjects. */
export function validateTaxonomy(): CatalogIssue[] {
  const out: CatalogIssue[] = [];
  const ids = new Set(SUBJECTS.map((s) => s.id));
  for (const s of SUBJECTS) {
    if (TAXONOMY_REVIEW_STATUS === 'draft' && s.reviewStatus !== 'draft') out.push({ level: 'error', id: s.id, path: 'reviewStatus', message: 'subject marked reviewed inside a draft taxonomy' });
    for (const r of s.relatedButNotEquivalent) {
      const target = SUBJECTS.find((x) => x.id === r);
      if (!target) continue;
      if (target.reviewedAliases.some((a) => s.reviewedAliases.includes(a))) out.push({ level: 'error', id: s.id, path: 'aliases', message: `alias shared with related subject "${r}"` });
    }
    if (!s.label.en || !s.label.bn) out.push({ level: 'error', id: s.id, path: 'label', message: 'subject label missing a language' });
  }
  void ids;
  return out;
}
