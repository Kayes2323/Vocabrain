import { documentApplies, type DocumentContext } from '@/lib/abroad/documents';
import { officialCosts } from '@/lib/abroad/costs';
import { factStatus } from '@/lib/abroad/sections';
import { usableValue } from '@/lib/abroad/catalog/fact';
import type { CatalogProgramme } from '@/lib/abroad/catalog/types';
import type { FundingRecord } from '@/lib/abroad/funding/types';
import { COUNTRY_GUIDES } from '@/lib/content/country-guides';
import type { GuideCost, GuideDegree } from '@/lib/abroad/guides';
import type { Country, CostCategory, SourceRef } from '@/lib/models';
import { convert } from './fx';
import type { Affordability, CostPlanResult, Estimate, Figure, NotApplied, Offset, Period, PlanInput, ProofCheck, Range, Scenario, UnconvertedLine } from './types';
import { SCENARIOS } from './types';

const TUITION_CATEGORIES: CostCategory[] = ['tuition'];
const LIVING_CATEGORIES: CostCategory[] = ['living', 'accommodation'];

/** Yearly and one-off parts of an amount. A period of "unspecified" has neither: it is never added. */
const parts = (amount: number, period: Period | Estimate['period']) => ({
  recurring: period === 'month' ? amount * 12 : period === 'semester' ? amount * 2 : period === 'year' ? amount : 0,
  once: period === 'once' ? amount : 0,
});
const PROGRAMME_PERIOD: Record<string, Period> = { semester: 'semester', year: 'year', programme: 'once', 'one-time': 'once', unclear: 'unspecified' };

export interface PlanArgs {
  country: Country;
  ctx?: DocumentContext;
  programme?: CatalogProgramme;
  /** Degree whose guide costs are read (bachelors | masters | phd). */
  level?: GuideDegree;
  scholarship?: FundingRecord;
  input: PlanInput;
  now?: Date;
}

interface Gathered {
  proof: Figure[];
  mandatory: Figure[];
  pending: SourceRef[];
  estimates: Estimate[];
}


const guideCategory = (c: GuideCost): CostCategory => {
  const t = `${c.id} ${c.label.en} ${c.value.en}`.toLowerCase();
  if (/visa/.test(t)) return 'visa';
  if (/tuition|national-fee|registration fee|droits/.test(t)) return 'tuition';
  if (/application|admission/.test(t)) return 'application';
  if (/insurance/.test(t)) return 'insurance';
  if (/accommodation|rent|housing/.test(t)) return 'accommodation';
  if (/living/.test(t)) return 'living';
  return 'other';
};
const isProofOfFunds = (c: GuideCost) => /blocked|funds|proof|financial/i.test(`${c.id} ${c.label.en}`);
const GUIDE_PERIOD: Record<string, Period> = { semester: 'semester', month: 'month', year: 'year', 'one-time': 'once' };
const guideStatus = (c: GuideCost): Figure['source']['status'] | null => (c.status === 'not-verified' || c.status === 'needs-review' ? null : c.status ?? 'partly-verified');

/**
 * Structured amounts from the country guide for one degree. Only items with a structured amount are used.
 * Several tuition or application lines are examples from different universities, not parts of one bill,
 * so they are shown but never added (period "unspecified").
 */
function guideFigures(country: Country, level: GuideDegree | undefined): { proof: Figure[]; mandatory: Figure[]; estimates: Estimate[] } {
  const out = { proof: [] as Figure[], mandatory: [] as Figure[], estimates: [] as Estimate[] };
  const guide = COUNTRY_GUIDES[country.code];
  const costs = guide && level ? guide.degrees[level]?.costs : undefined;
  if (!costs) return out;
  const mk = (c: GuideCost, kind: Figure['kind']): Figure | null => {
    const st = guideStatus(c);
    if (!c.amount || !st || !(c.amount.value > 0)) return null;
    return {
      id: `guide-${c.id}`,
      kind,
      category: guideCategory(c),
      label: c.label,
      amount: c.amount.value,
      ...(c.amount.max !== undefined && c.amount.max > c.amount.value ? { max: c.amount.max } : {}),
      currency: c.amount.currency,
      period: GUIDE_PERIOD[c.amount.period] ?? 'unspecified',
      source: { name: c.source.name, url: c.source.url, lastVerified: '', status: st },
      origin: 'country-guide',
      ...(c.appliesTo ? { notes: c.appliesTo.en } : {}),
    };
  };
  for (const c of costs.official) {
    const f = mk(c, isProofOfFunds(c) ? 'proof-of-funds' : 'mandatory');
    if (f) (f.kind === 'proof-of-funds' ? out.proof : out.mandatory).push(f);
  }
  for (const cat of ['tuition', 'application'] as CostCategory[]) {
    const same = out.mandatory.filter((m) => m.category === cat);
    if (same.length > 1) for (const m of same) { m.period = 'unspecified'; m.notes = `${m.notes ? `${m.notes}. ` : ''}One of several university examples; not added together.`; }
  }
  // Only the single all-in living estimate is used; rent, insurance etc. are parts of it and are not added again.
  const living = costs.estimates.find((c) => c.id === 'living' && c.amount && guideStatus(c));
  if (living?.amount && (living.amount.period === 'month' || living.amount.period === 'year')) {
    const lo = living.amount.value;
    const hi = living.amount.max ?? lo;
    out.estimates.push({ id: `guide-${living.id}`, category: 'living', low: lo, typical: (lo + hi) / 2, high: hi, currency: living.amount.currency, period: living.amount.period, basis: { en: `${living.label.en} — range from the source; "typical" is the midpoint of that range.`, bn: `${living.label.bn} — উৎসের পরিসর; "typical" হলো ওই পরিসরের মধ্যবিন্দু।` }, sources: [living.source] });
  }
  return out;
}

function gather({ country, ctx = {}, programme, level, now = new Date() }: PlanArgs): Gathered {
  const gf = guideFigures(country, level);
  const proof: Figure[] = [...gf.proof];
  let mandatory: Figure[] = [...gf.mandatory];
  const pending: SourceRef[] = [];
  for (const c of officialCosts(country, ctx)) {
    const status = factStatus(c.amount, undefined, now);
    if (status === 'not-verified') {
      if (c.amount.source.url && !pending.some((p) => p.url === c.amount.source.url)) pending.push(c.amount.source);
      continue;
    }
    const f: Figure = {
      id: c.id,
      kind: c.kind === 'minimum-funds' ? 'proof-of-funds' : 'mandatory',
      category: c.category,
      label: c.label,
      amount: c.amount.value.amount,
      currency: c.amount.value.currency,
      period: c.amount.value.period,
      source: { name: c.amount.source.name, url: c.amount.source.url, lastVerified: c.amount.lastVerified, status },
      origin: 'country-guide',
      ...(c.amount.notes ? { notes: c.amount.notes } : {}),
    };
    (f.kind === 'proof-of-funds' ? proof : mandatory).push(f);
  }
  if (programme) {
    const src = programme.officialSource;
    const fig = (id: string, category: CostCategory, label: string, cost: NonNullable<ReturnType<typeof usableValue<import('@/lib/abroad/catalog/types').Cost>>>, status: Figure['source']['status']): Figure => ({
      id,
      kind: 'mandatory',
      category,
      label: { en: label, bn: label },
      amount: cost.amount,
      ...(cost.max !== undefined ? { max: cost.max } : {}),
      currency: cost.currency,
      period: PROGRAMME_PERIOD[cost.period] ?? 'unspecified',
      source: { name: src?.organization ?? programme.institutionName, url: src?.url ?? programme.officialUrl ?? undefined, lastVerified: src?.checkedAt ?? programme.checkedAt, status },
      origin: 'programme',
    });
    const tuition = usableValue(programme.tuition);
    if (tuition) {
      // The programme's own tuition replaces the country-level tuition lines so nothing is counted twice.
      mandatory = mandatory.filter((m) => !TUITION_CATEGORIES.includes(m.category));
      mandatory.push(fig(`programme-tuition-${programme.id}`, 'tuition', `Tuition — ${programme.title}`, tuition, programme.tuition.status));
    }
    const app = usableValue(programme.applicationFee);
    if (app) mandatory.push(fig(`programme-application-${programme.id}`, 'application', `Application fee — ${programme.institutionName}`, app, programme.applicationFee.status));
  }
  let estimates: Estimate[] = [...gf.estimates, ...(country.costs?.estimates ?? [])
    .filter((e) => documentApplies(e.appliesTo, ctx) && e.low <= e.typical && e.typical <= e.high)
    .map((e): Estimate => ({ id: e.id, category: e.category, low: e.low, typical: e.typical, high: e.high, currency: e.currency, period: e.period, basis: e.basis, sources: e.sources ?? [] }))];
  // A guide living estimate and a country living estimate are the same cost: keep the first only.
  if (gf.estimates.length) estimates = estimates.filter((e) => e.category !== 'living' || gf.estimates.includes(e));
  // An all-in "living" estimate replaces its parts so nothing is counted twice.
  if (estimates.some((e) => e.category === 'living')) estimates = estimates.filter((e) => !['food', 'transport', 'utilities'].includes(e.category));
  // A tuition estimate is dropped when an official / programme tuition figure exists.
  if (mandatory.some((m) => m.category === 'tuition' && m.period !== 'unspecified')) estimates = estimates.filter((e) => e.category !== 'tuition');
  return { proof, mandatory, pending, estimates };
}

const value = (f: Figure, s: Scenario) => (s === 'high' && f.max !== undefined ? f.max : f.amount);

interface Line {
  id: string;
  category: CostCategory;
  currency: string;
  recurring: number;
  once: number;
}

function linesFor(g: Gathered, s: Scenario): Line[] {
  const out: Line[] = [];
  for (const f of g.mandatory) if (f.period !== 'unspecified') out.push({ id: f.id, category: f.category, currency: f.currency, ...parts(value(f, s), f.period) });
  for (const e of g.estimates) out.push({ id: e.id, category: e.category, currency: e.currency, ...parts(e[s], e.period) });
  return out;
}

export function buildCostPlan(args: PlanArgs): CostPlanResult {
  const { input, scholarship } = args;
  const a = input.assumptions;
  const g = gather(args);
  const years = a.years && a.years > 0 ? a.years : args.programme?.duration ? (usableValue(args.programme.duration)?.months ?? 0) / 12 || null : null;
  const yearsUsed = years && years > 0 ? years : null;

  // Base currency: the one totals are shown in. Chosen, else the student's budget currency, else the most common figure currency.
  const counted = linesFor(g, a.scenario);
  const freq = new Map<string, number>();
  for (const l of counted) freq.set(l.currency, (freq.get(l.currency) ?? 0) + 1);
  const base = a.baseCurrency ?? input.budgetTotal?.currency ?? [...freq.entries()].sort((x, y) => y[1] - x[1])[0]?.[0] ?? null;

  const unconverted: UnconvertedLine[] = [];
  const toBase = (amount: number, currency: string): number | undefined => (base ? convert(amount, currency, base, a.rates)?.value : undefined);
  const noteUnconverted = (id: string, currency: string) => {
    if (!unconverted.some((u) => u.id === id)) unconverted.push({ id, currency, reason: `No exchange rate ${currency} → ${base ?? '?'} entered, so this line is not added.` });
  };

  const notApplied: NotApplied[] = [];
  const notTotalled = g.mandatory.filter((f) => f.period === 'unspecified').map((f) => f.id);

  // tuition known = a counted tuition line, or the student's own statement that none is charged
  const hasTuition = a.tuitionNone || counted.some((l) => TUITION_CATEGORIES.includes(l.category));
  const hasLiving = counted.some((l) => LIVING_CATEGORIES.includes(l.category));
  const missing: CostPlanResult['missing'] = [...(hasTuition ? [] : (['tuition'] as const)), ...(hasLiving ? [] : (['living'] as const))];

  const sc = scholarship;
  const compute = (s: Scenario) => {
    const lines = linesFor(g, s);
    let firstYear = 0;
    let study = 0;
    const tuitionParts = { recurring: 0, once: 0 };
    const catParts: Record<string, { recurring: number; once: number }> = {};
    for (const l of lines) {
      if (a.tuitionNone && TUITION_CATEGORIES.includes(l.category)) continue;
      const rec = toBase(l.recurring, l.currency);
      const once = toBase(l.once, l.currency);
      if (rec === undefined || once === undefined) {
        noteUnconverted(l.id, l.currency);
        continue;
      }
      firstYear += rec + once;
      study += rec * (yearsUsed ?? 1) + once;
      const p = (catParts[l.category] ??= { recurring: 0, once: 0 });
      p.recurring += rec;
      p.once += once;
      if (TUITION_CATEGORIES.includes(l.category)) {
        tuitionParts.recurring += rec;
        tuitionParts.once += once;
      }
    }
    const offsets: Offset[] = [];
    if (sc) {
      const cov = sc.coverage;
      const cy = cov.coveredYears;
      const yearsCovered = (y: number | null) => (cy !== undefined ? Math.min(cy, y ?? 1) : y);
      const add = (what: string, perYearOrOnce: { recurring: number; once: number }, note: string) => {
        const first = perYearOrOnce.recurring + perYearOrOnce.once;
        const yc = yearsCovered(yearsUsed);
        offsets.push({ source: 'scholarship', what, firstYear: first, study: yc === null && perYearOrOnce.recurring > 0 ? null : perYearOrOnce.recurring * (yc ?? 1) + perYearOrOnce.once, note });
      };
      const tuitionState = cov.components.tuition;
      if (tuitionState === 'covered' && (tuitionParts.recurring || tuitionParts.once)) add('Tuition', tuitionParts, 'The source says tuition is covered. Applied only if you are awarded it.');
      else if (tuitionState === 'covered') notApplied.push({ what: 'Tuition', reason: 'The scholarship covers tuition, but the plan has no tuition figure to subtract it from.' });
      else if (tuitionState === 'varies' || tuitionState === 'disputed') notApplied.push({ what: 'Tuition', reason: tuitionState === 'varies' ? 'It varies by university, so no amount is assumed.' : 'Official sources disagree.' });
      else if (tuitionState === 'fixed-amount' && cov.award) {
        const v = toBase(cov.award.amount, cov.award.currency);
        if (v === undefined) notApplied.push({ what: `Tuition award ${cov.award.currency} ${cov.award.amount}`, reason: `No ${cov.award.currency} → ${base} rate entered.` });
        else add('Tuition award', { recurring: 0, once: v }, 'A set amount towards tuition; the rest of tuition stays yours to pay.');
      } else if ((tuitionState === 'not-stated' || tuitionState === 'not-covered') && (tuitionParts.recurring || tuitionParts.once)) notApplied.push({ what: 'Tuition', reason: tuitionState === 'not-covered' ? 'The source says tuition is not covered.' : 'The record does not say whether tuition is covered, so none is subtracted.' });
      if (cov.stipend && (cov.components.stipend === 'covered' || cov.components.stipend === 'fixed-amount')) {
        const m = cov.stipend;
        const v = toBase(m.amount, m.currency);
        if (v === undefined) notApplied.push({ what: `Stipend ${m.currency} ${m.amount.toLocaleString('en-US')} a ${m.period}`, reason: `No ${m.currency} → ${base} rate entered.` });
        else add('Stipend', { recurring: m.period === 'month' ? v * 12 : m.period === 'year' ? v : 0, once: m.period === 'once' ? v : 0 }, 'The stipend amount the source states. Applied only if you are awarded it.');
      } else if (cov.components.stipend === 'covered') notApplied.push({ what: 'Stipend', reason: 'The source confirms a stipend but this record holds no single amount, so none is subtracted.' });
      else if (cov.components.stipend === 'varies') notApplied.push({ what: 'Stipend', reason: 'It varies by university, so no amount is assumed.' });
      if (cov.award && cov.components.tuition !== 'fixed-amount') {
        const v = toBase(cov.award.amount, cov.award.currency);
        if (v === undefined) notApplied.push({ what: `Award ${cov.award.currency} ${cov.award.amount.toLocaleString('en-US')}`, reason: `No ${cov.award.currency} → ${base} rate entered.` });
        else offsets.push({ source: 'scholarship', what: 'Fixed award', firstYear: v, study: v, note: 'A one-off sum; not a full-cost scholarship.' });
      }
      for (const [comp, cat] of [['accommodation', 'accommodation'], ['insurance', 'insurance']] as const) {
        const st = cov.components[comp];
        const p = catParts[cat];
        if (st === 'covered' && p) add(comp === 'accommodation' ? 'Accommodation' : 'Insurance', p, `The source says ${comp} is covered.`);
        else if (st === 'covered') notApplied.push({ what: comp === 'accommodation' ? 'Accommodation' : 'Insurance', reason: 'Covered, but the plan has no separate figure for it to subtract from.' });
      }
      if (cov.components.travel === 'covered' || cov.components.travel === 'fixed-amount') notApplied.push({ what: 'Travel', reason: 'The plan has no international-travel line, so nothing is subtracted.' });
    }
    if (a.ownFundingPerYear) {
      const v = toBase(a.ownFundingPerYear.amount, a.ownFundingPerYear.currency);
      if (v === undefined) notApplied.push({ what: 'Your own funding', reason: `No ${a.ownFundingPerYear.currency} → ${base} rate entered.` });
      else offsets.push({ source: 'own-funding', what: 'Funding you told us about', firstYear: v, study: yearsUsed ? v * yearsUsed : null, note: 'Your own number; not checked.' });
    }
    return { firstYear, study: yearsUsed ? study : null, offsets };
  };

  const per = {} as CostPlanResult['byScenario'];
  const results = {} as Record<Scenario, ReturnType<typeof compute>>;
  const budget = input.budgetTotal && base ? toBase(input.budgetTotal.amount, input.budgetTotal.currency) : undefined;
  if (input.budgetTotal && base && budget === undefined) unconverted.push({ id: 'budget-total', currency: input.budgetTotal.currency, reason: `No exchange rate ${input.budgetTotal.currency} → ${base} entered, so your budget is not compared.` });

  const verdict = (need: number, offsetTotal: number): Affordability => {
    if (budget === undefined) return 'not-enough-information';
    const net = Math.max(0, need - offsetTotal);
    if (net > budget) return 'above-budget'; // a lower bound already exceeds it
    const complete = missing.length === 0 && unconverted.filter((u) => u.id !== 'budget-total').length === 0;
    if (!complete) return 'not-enough-information';
    return need > budget ? 'potentially-affordable-with-funding' : 'within-budget';
  };

  for (const s of SCENARIOS) {
    // exchange-rate gaps are noted once; keep the notApplied list from growing per scenario
    const before = notApplied.length;
    const r = compute(s);
    if (s !== a.scenario) notApplied.length = before;
    results[s] = r;
    const need = r.study ?? r.firstYear;
    const off = r.offsets.reduce((t, o) => t + (r.study !== null ? (o.study ?? o.firstYear * (yearsUsed ?? 1)) : o.firstYear), 0);
    per[s] = { need, net: Math.max(0, need - off), status: verdict(need, off) };
  }
  const cur = results[a.scenario];
  const range = (pick: (r: ReturnType<typeof compute>) => number | null): Range | null => {
    const vals = SCENARIOS.map((s) => pick(results[s]));
    if (vals.some((v) => v === null)) return null;
    return { low: vals[0]!, typical: vals[1]!, high: vals[2]! };
  };

  const reasons: string[] = [];
  if (budget === undefined && !input.budgetTotal) reasons.push('Your total available money is not in your profile.');
  if (missing.includes('tuition')) reasons.push('No tuition figure is verified for this plan (or say that none is charged).');
  if (missing.includes('living')) reasons.push('No living-cost estimate is available for this country.');
  if (unconverted.length) reasons.push('Some figures are in another currency and no exchange rate was entered.');
  if (!yearsUsed) reasons.push('The study length is not set, so only the first year is compared.');

  return {
    proofOfFunds: { figures: g.proof, check: proofCheck(g.proof, input, a.rates) },
    mandatory: { figures: g.mandatory, pending: g.pending },
    living: { estimates: g.estimates, currencyMismatch: new Set(g.estimates.map((e) => e.currency)).size > 1 },
    baseCurrency: base,
    years: yearsUsed,
    need: { firstYear: range((r) => r.firstYear), study: range((r) => r.study) },
    unconverted,
    missing,
    notTotalled,
    offsets: cur.offsets,
    notApplied: dedupe(notApplied),
    byScenario: per,
    status: per[a.scenario].status,
    reasons,
  };
}

function dedupe(list: NotApplied[]): NotApplied[] {
  const seen = new Set<string>();
  return list.filter((n) => (seen.has(n.what + n.reason) ? false : (seen.add(n.what + n.reason), true)));
}

/** Official proof-of-funds is a requirement to show, never spent: it is compared with what the student says they have, separately. */
function proofCheck(figures: Figure[], input: PlanInput, rates: PlanInput['assumptions']['rates']): ProofCheck {
  const usable = figures.filter((f) => f.period !== 'unspecified' || f.amount > 0);
  if (!usable.length) return { required: null, statedFunds: input.budgetTotal ?? null, status: 'no-requirement' };
  const pick = usable.find((f) => f.currency === input.budgetTotal?.currency) ?? usable[0];
  const required = { amount: pick.amount, currency: pick.currency, period: pick.period, source: pick.source };
  if (!input.budgetTotal) return { required, statedFunds: null, status: 'no-funds-stated' };
  const have = convert(input.budgetTotal.amount, input.budgetTotal.currency, pick.currency, rates)?.value;
  if (have === undefined) return { required, statedFunds: input.budgetTotal, status: 'currency-differs' };
  return { required, statedFunds: input.budgetTotal, status: have >= pick.amount ? 'covers' : 'short' };
}
