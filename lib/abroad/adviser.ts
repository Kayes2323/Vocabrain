import type { Country, Money, StudyAbroadProfile, SourceRef, Bilingual } from '@/lib/models';
import { COUNTRY_GUIDES } from '@/lib/content/country-guides';
import { COUNTRIES } from '@/lib/content/countries';
import { SCHOLARSHIPS } from '@/lib/content/scholarships';
import { explainMatch, programRows, usable } from './programs';
import { isGuideDegree, type GuideCost } from './guides';

export type AdviserGoal = 'affordability' | 'scholarship' | 'academicFit' | 'postStudyWork';
export type AdviserOptions = { goal: AdviserGoal; regions: Country['region'][]; countries: string[]; funding: 'self' | 'scholarship' | 'either' };
export const DEFAULT_ADVISER: AdviserOptions = { goal: 'affordability', regions: [], countries: [], funding: 'either' };

// Dated, approximate reference rates (units per USD), not quotes or a live FX feed.
// Source: https://currsy.com/currencies, 2027-01-01 00:02 UTC.
// A stale snapshot is never used to screen a student's budget.
export const ADVISER_FX = { asOf: '2027-01-01', source: 'https://currsy.com/currencies', rates: {
  USD: 1, BDT: 125.252, EUR: .945885, GBP: .787727, JPY: 162.738, CHF: .872463,
  AUD: 1.54334, CAD: 1.44416, CNY: 6.6763, NZD: 1.87649, SEK: 10.6223,
  NOK: 10.0197, DKK: 7.06029, KRW: 1329.67, TRY: 51.8533, PLN: 4.19777,
  MYR: 4.17968, CZK: 23.1504, HUF: 344.158,
} as Record<string, number> };
const DAY = 86400000;
const code = (c: string) => c === 'RM' ? 'MYR' : c;
export function convertPlanningMoney(value: Money, to: string, now = new Date()): number | undefined {
  if (!Number.isFinite(value.amount) || value.amount < 0) return undefined;
  const from = code(value.currency), target = code(to);
  if (from === target) return value.amount;
  const age = (now.getTime() - Date.parse(ADVISER_FX.asOf)) / DAY;
  if (age < 0 || age > 30) return undefined;
  const a = ADVISER_FX.rates[from], b = ADVISER_FX.rates[target];
  return a && b ? value.amount / a * b : undefined;
}
type Component = 'tuition' | 'living';
export type CostEvidence = { component: Component; min: number; max: number; currency: string; label: Bilingual; source?: SourceRef; date: string };
export type BudgetVerdict = 'within-estimate' | 'partial' | 'stretch' | 'above' | 'unknown' | 'no-budget';
const annual = { month: 12, semester: 2, year: 1 } as const;

function validGuideCost(c: GuideCost): boolean {
  const a = c.amount;
  return !!a && !!c.source.url && (c.status === undefined || c.status === 'verified' || c.status === 'partly-verified') &&
    a.period !== 'one-time' && Number.isFinite(a.value) && a.value >= 0 && (a.max === undefined || Number.isFinite(a.max) && a.max >= a.value);
}

/** Use a degree's own cost rows, not a national maximum across unrelated degrees.
 * Minimum visa funds, accommodation subsets, application fees and scholarships
 * never become living-cost estimates; alternatives are not added together.
 */
export function adviserCosts(country: Country, profile: StudyAbroadProfile, now = new Date()): CostEvidence[] {
  if (!isGuideDegree(profile.degreeLevel)) return [];
  const out: CostEvidence[] = [];
  for (const kind of ['tuition', 'living'] as const) {
    const estimates = (country.costs?.estimates ?? []).filter(e =>
      e.category === kind && (!e.appliesTo?.degreeLevels?.length || e.appliesTo.degreeLevels.includes(profile.degreeLevel!)) &&
      (!e.appliesTo?.pathways?.length || e.appliesTo.pathways.includes('degree')) &&
      !!e.sources?.[0]?.url && Date.parse(e.estimatedAt) <= now.getTime() && now.getTime() <= Date.parse(e.reviewAt ?? e.estimatedAt) &&
      e.period !== 'once' && e.low >= 0 && e.high >= e.low);
    if (estimates.length === 1) {
      const e = estimates[0]; const multiplier = annual[e.period as keyof typeof annual];
      if (multiplier) out.push({ component: kind, min: e.low * multiplier, max: e.high * multiplier, currency: e.currency, label: e.basis, source: e.sources?.[0], date: e.estimatedAt });
      continue;
    }
    const g = COUNTRY_GUIDES[country.code];
    if (!g || now.getTime() - Date.parse(g.checkedAt) > 180 * DAY || Date.parse(g.checkedAt) > now.getTime()) continue;
    const costs = g.degrees[profile.degreeLevel].costs;
    // Reviewed aliases are intentionally explicit; some guides list only institution examples.
    const ids = kind === 'living' ? ['living', 'cost-of-living-estimate'] : [
      ...(country.code === 'CZ' && profile.student?.preferences?.studyLanguage === 'local' ? ['tuition-czech'] : ['tuition']),
      'national-tuition', 'public-university-tuition', 'full-degree-tuition-range',
      ...(country.code === 'MY' && profile.degreeLevel === 'bachelors' ? ['public-tuition-range'] : []),
      ...(country.code === 'MT' ? ['um-tuition-example'] : []),
    ];
    if (kind === 'tuition' && country.code === 'DE' && profile.degreeLevel !== 'phd') {
      const f = g.factors?.find(f => f.id === 'public-tuition' && f.status === 'verified' && f.source?.url && f.value?.unit === 'EUR/semester');
      if (f?.value?.min !== undefined && f.value.max !== undefined) {
        out.push({ component: kind, min: f.value.min * 2, max: f.value.max * 2, currency: 'EUR', label: f.value.text, source: f.source, date: g.checkedAt });
        continue;
      }
    }
    const rows = [...costs.official, ...costs.estimates].filter(c => ids.includes(c.id) && validGuideCost(c));
    // Multiple examples may describe different institutions or alternatives — no made-up national total.
    if (rows.length !== 1) continue;
    const row = rows[0], a = row.amount!;
    const multiplier = annual[a.period as keyof typeof annual];
    if (!multiplier) continue;
    out.push({ component: kind, min: a.value * multiplier, max: (a.max ?? a.value) * multiplier, currency: a.currency, label: row.label, source: row.source, date: g.checkedAt });
  }
  return out;
}

export function screenBudget(costs: CostEvidence[], budget: Money | undefined, now = new Date()) {
  const complete = costs.some(c => c.component === 'tuition') && costs.some(c => c.component === 'living');
  const target = budget?.currency ?? 'BDT';
  const converted = costs.map(c => ({ min: convertPlanningMoney({ amount: c.min, currency: c.currency }, target, now), max: convertPlanningMoney({ amount: c.max, currency: c.currency }, target, now) }));
  const all = costs.length > 0 && converted.every(c => c.min !== undefined && c.max !== undefined);
  const range = all ? { min: converted.reduce((a, c) => a + c.min!, 0), max: converted.reduce((a, c) => a + c.max!, 0), currency: target } : undefined;
  let verdict: BudgetVerdict = !budget || !Number.isFinite(budget.amount) || budget.amount <= 0 ? 'no-budget' : 'unknown';
  if (range && budget && verdict !== 'no-budget') {
    if (range.min > budget.amount) verdict = 'above';
    else if (range.max > budget.amount) verdict = 'stretch';
    else verdict = complete ? 'within-estimate' : 'partial';
  }
  return { range, complete, verdict };
}

export function adviseDestinations(profile: StudyAbroadProfile, options: AdviserOptions, now = new Date(), countries = COUNTRIES) {
  const budget = profile.annualBudget;
  const scoped = countries.filter(c => (!options.regions.length || options.regions.includes(c.region)) && (!options.countries.length || options.countries.includes(c.code)));
  const results = scoped.flatMap(country => {
    const guide = COUNTRY_GUIDES[country.code];
    if (!guide || !isGuideDegree(profile.degreeLevel)) return [];
    const costs = adviserCosts(country, profile, now);
    const funds = Date.parse(guide.checkedAt) <= now.getTime() && now.getTime() - Date.parse(guide.checkedAt) <= 90 * DAY
      ? guide.degrees[profile.degreeLevel].costs.official.filter(c => (c.id.startsWith('funds-') || c.id === 'blocked-account' || c.id === 'funds-min') &&
        !!c.source.url && (c.status === undefined || c.status === 'verified' || c.status === 'partly-verified'))
      : [];
    const budgetCheck = screenBudget(costs, budget, now);
    const scholarships = SCHOLARSHIPS.filter(s => s.countryCode === country.code && s.degreeLevels.includes(profile.degreeLevel!) && s.officialUrl &&
      usable(s.eligibility, now) !== undefined && (!s.subjects?.length || !profile.subject || s.subjects.some(su => su.toLowerCase().includes(profile.subject!.toLowerCase()))) &&
      (!s.deadline || Date.parse(s.deadline.value) >= now.getTime()));
    const programs = programRows(country.code).filter(row => row.program.degreeLevel === profile.degreeLevel &&
      (!profile.subject || (row.program.title + ' ' + row.program.subject).toLowerCase().includes(profile.subject.toLowerCase())))
      .map(row => ({ ...row, checks: explainMatch(row, profile, now) }))
      .sort((a, b) => b.checks.filter(c => c.verdict === 'fits').length - a.checks.filter(c => c.verdict === 'fits').length);
    const matchingPrograms = programs.filter(row => !row.checks.some(c => ['studyLanguage', 'english', 'otherLanguage'].includes(c.dimension) && c.verdict === 'check'));
    const postStudy = guide.factors?.find(f => f.id === 'post-study-stay' && f.source?.url && f.value && (f.status === 'verified' || f.status === 'partly-verified') &&
      (!f.degrees?.length || f.degrees.includes(profile.degreeLevel as 'bachelors' | 'masters' | 'phd')) && Date.parse(guide.checkedAt) <= now.getTime() && now.getTime() - Date.parse(guide.checkedAt) <= 180 * DAY);
    const budgetPoints: Record<BudgetVerdict, number> = { 'within-estimate': 5, partial: 2, stretch: 0, above: -5, unknown: 0, 'no-budget': 0 };
    // This is a research ordering, not an admissions probability or country quality score.
    const score = budgetPoints[budgetCheck.verdict] * (options.goal === 'affordability' ? 3 : 1)
      + (scholarships.length ? (options.funding === 'scholarship' || options.goal === 'scholarship' ? 8 : 1) : 0)
      + (matchingPrograms.length ? (options.goal === 'academicFit' ? 8 : 2) : 0)
      + (postStudy && options.goal === 'postStudyWork' ? 6 : 0);
    return [{ country, guide, costs, funds, budgetCheck, scholarships, matchingPrograms, programs, postStudy, score }];
  }).sort((a, b) => b.score - a.score || b.costs.length - a.costs.length || a.country.name.localeCompare(b.country.name));
  return { results, missingGuides: scoped.filter(c => !COUNTRY_GUIDES[c.code]), considered: scoped.length };
}
