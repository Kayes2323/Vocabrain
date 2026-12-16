import assert from 'node:assert/strict';
import { SCHOLARSHIPS } from '../lib/content/scholarships';
import { getCountry } from '../lib/content/countries';
import { COVERAGE_BY_ID, COVERAGE_COMPONENTS, NATIONALITY_BY_ID, assessFunding, coverageClass, fundingRecords, searchFunding, timingOf, deadlineInfo } from '../lib/abroad/funding';
import { buildCostPlan } from '../lib/abroad/cost-planner';
import { convert } from '../lib/abroad/cost-planner/fx';
import { scholarshipStatus } from '../lib/abroad/status';
import type { Assumptions, PlanInput } from '../lib/abroad/cost-planner/types';

/** Funding taxonomy + three-money cost planner: unknown never becomes positive, nothing is converted without a rate. */
let passed = 0;
function test(name: string, fn: () => void) {
  fn();
  passed++;
  console.log(`PASS ${name}`);
}
const NOW = new Date('2026-12-16T00:00:00Z');
const records = fundingRecords(NOW);
const rec = (id: string) => {
  const r = records.find((x) => x.id === id);
  assert.ok(r, `record ${id}`);
  return r;
};

test('every scholarship has a coverage and a nationality record', () => {
  assert.equal(records.length, SCHOLARSHIPS.length);
  for (const s of SCHOLARSHIPS) {
    assert.ok(COVERAGE_BY_ID[s.id], `coverage for ${s.id}`);
    assert.ok(NATIONALITY_BY_ID[s.id], `nationality for ${s.id}`);
  }
});

test('"covered" components have a supporting word in the record text', () => {
  const kw: Record<string, RegExp> = {
    tuition: /tuition|fee|waiver|university|education/i,
    stipend: /stipend|sum of money|allowance|monthly|a month|per month|living|salary|grant|[A-Z]{3} ?[\d,]{3,}|€|¥|\$|£|zł|₺/i,
    accommodation: /accommodation|housing|dorm|residence|lodging|rent|living/i,
    travel: /travel|airfare|flight|ticket|journey|relocation|arrival/i,
    insurance: /insurance|health|medical/i,
  };
  for (const s of SCHOLARSHIPS) {
    const text = s.coverage?.value ?? '';
    for (const c of COVERAGE_COMPONENTS) {
      if (COVERAGE_BY_ID[s.id].components[c] === 'covered') assert.match(text, kw[c], `${s.id}: ${c} claimed covered without any supporting word`);
    }
  }
});

test('only a record naming all five components is "fully funded confirmed"', () => {
  const full = records.filter((r) => r.coverageClass === 'fully-funded-confirmed').map((r) => r.id);
  assert.equal(full.length, 1, `got ${full.join(', ')}`);
  const r = rec(full[0]);
  for (const c of COVERAGE_COMPONENTS) assert.equal(r.coverage.components[c], 'covered');
  for (const x of records) if (x.coverageClass !== 'fully-funded-confirmed') assert.ok(COVERAGE_COMPONENTS.some((c) => x.coverage.components[c] !== 'covered'), `${x.id} cannot be fully funded`);
});

test('a tuition-only record is never classed as funded', () => {
  for (const r of records.filter((x) => x.coverageClass === 'tuition-only')) assert.ok(r.coverage.components.stipend !== 'covered');
  assert.equal(coverageClass({ components: { tuition: 'not-covered', stipend: 'not-covered', accommodation: 'not-covered', travel: 'not-covered', insurance: 'not-covered' } }), 'not-stated');
});

test('unknown nationality is never "meets"; excluded is "does-not-meet"', () => {
  const bd = { degreeLevel: 'masters' as const, student: { nationality: 'bangladesh' } } as never;
  for (const r of records) {
    const a = assessFunding(r, bd, NOW);
    const nat = a.rows.find((x) => x.id === 'nationality')!;
    if (r.nationality.verdict === 'not-verified') assert.notEqual(nat.status, 'meets', r.id);
    if (r.nationality.verdict === 'verified-not-eligible') {
      assert.equal(nat.status, 'does-not-meet', r.id);
      assert.equal(a.outcome, 'not-eligible');
    }
    assert.ok(!['eligible', 'admitted', 'guaranteed'].includes(a.outcome as string));
    assert.equal(a.rows.find((x) => x.id === 'other')!.status, 'needs-verification');
  }
});

test('prose deadlines never make a scholarship "open"', () => {
  const sv = (value: string) => ({ value, source: { name: 'x', sourceType: 'official-government' as const }, lastVerified: '2026-12-01' });
  assert.equal(deadlineInfo({ deadline: sv('closed as of 2025') }).kind, 'text');
  assert.notEqual(timingOf(deadlineInfo({ deadline: sv('Rolling, see site') }), NOW), 'open');
  for (const s of SCHOLARSHIPS) {
    if (!/^\d{4}-\d{2}-\d{2}/.test(s.deadline?.value ?? '')) assert.notEqual(scholarshipStatus(s, NOW), 'open', s.id);
  }
});

test('search: coverage and Bangladesh-verified filters never admit unknowns', () => {
  const bd = searchFunding(records, { bangladeshVerified: true }, NOW);
  for (const r of bd) assert.equal(r.nationality.verdict, 'verified-eligible');
  const cov = searchFunding(records, { mustCover: ['tuition', 'stipend'] }, NOW);
  for (const r of cov) assert.equal(r.coverage.components.stipend, 'covered');
});

// ─── cost planner ───
const de = getCountry('DE')!;
const base = (over: Partial<Assumptions> = {}, extra: Partial<PlanInput> = {}): PlanInput => ({ assumptions: { scenario: 'typical', rates: [], ...over }, ...extra });

test('no conversion without an explicit rate; inverse and cross rates are not guessed', () => {
  assert.equal(convert(100, 'EUR', 'BDT', []), undefined);
  const r = [{ from: 'EUR', to: 'BDT', rate: 130, asOf: '2026-12-01', origin: 'user' as const }];
  assert.equal(convert(100, 'EUR', 'BDT', r)?.value, 13000);
  assert.equal(convert(13000, 'BDT', 'EUR', r), undefined);
  assert.equal(convert(1, 'USD', 'BDT', r), undefined);
  assert.equal(convert(100, 'EUR', 'EUR', [])?.value, 100);
});

test('planner: guide figures are read, kinds stay separate', () => {
  const p = buildCostPlan({ country: de, level: 'masters', input: base({ baseCurrency: 'EUR', years: 2 }), now: NOW });
  assert.ok(p.proofOfFunds.figures.some((f) => f.kind === 'proof-of-funds'), 'blocked account is proof of funds');
  assert.ok(!p.mandatory.figures.some((f) => f.kind === 'proof-of-funds'));
  assert.ok(p.living.estimates.length >= 1, 'living estimate present');
  assert.ok(p.mandatory.figures.filter((f) => f.category === 'tuition').every((f) => f.period === 'unspecified'), 'several university tuition examples are not added');
});

test('planner: missing tuition blocks "within budget"', () => {
  const p = buildCostPlan({ country: de, level: 'masters', input: base({ baseCurrency: 'EUR', years: 2 }, { budgetTotal: { amount: 1_000_000, currency: 'EUR' } }), now: NOW });
  assert.ok(p.missing.includes('tuition'));
  assert.notEqual(p.status, 'within-budget');
  const q = buildCostPlan({ country: de, level: 'masters', input: base({ baseCurrency: 'EUR', years: 2, tuitionNone: true }, { budgetTotal: { amount: 1_000_000, currency: 'EUR' } }), now: NOW });
  assert.ok(!q.missing.includes('tuition'));
});

test('planner: unconverted lines are listed, never silently added; no budget → not enough information', () => {
  const p = buildCostPlan({ country: de, level: 'masters', input: base({ baseCurrency: 'BDT', tuitionNone: true }, { budgetTotal: { amount: 5_000_000, currency: 'BDT' } }), now: NOW });
  assert.ok(p.unconverted.length > 0);
  assert.equal(p.status, 'not-enough-information');
  const none = buildCostPlan({ country: de, level: 'masters', input: base({ baseCurrency: 'EUR', tuitionNone: true }), now: NOW });
  assert.equal(none.status, 'not-enough-information');
});

test('planner: a budget below a fully converted need is "above-budget"; far above is "within-budget" only when complete', () => {
  const low = buildCostPlan({ country: de, level: 'masters', input: base({ baseCurrency: 'EUR', years: 1, tuitionNone: true }, { budgetTotal: { amount: 100, currency: 'EUR' } }), now: NOW });
  assert.equal(low.status, 'above-budget');
  const high = buildCostPlan({ country: de, level: 'masters', input: base({ baseCurrency: 'EUR', years: 1, tuitionNone: true }, { budgetTotal: { amount: 1_000_000, currency: 'EUR' } }), now: NOW });
  assert.equal(high.status, 'within-budget');
});

test('planner: scholarship offsets only from confirmed components; stacking is never applied', () => {
  const tr = rec(records.find((r) => r.coverageClass === 'fully-funded-confirmed')!.id);
  const p = buildCostPlan({ country: de, level: 'masters', scholarship: tr, input: base({ baseCurrency: 'EUR', years: 1, tuitionNone: true, scholarshipId: tr.id }, { budgetTotal: { amount: 100, currency: 'EUR' } }), now: NOW });
  for (const o of p.offsets) assert.equal(o.source === 'scholarship' || o.source === 'own-funding', true);
  assert.ok(p.notApplied.length > 0, 'something is explicitly not applied (unconfirmed amount / stacking)');
  assert.notEqual(p.status, 'within-budget');
});

test('planner: estimates for other degree levels are not added to this student\'s plan', () => {
  const kr = getCountry('KR')!;
  const p = buildCostPlan({ country: kr, level: 'masters', ctx: { degreeLevel: 'masters' }, input: base({ baseCurrency: 'KRW' }), now: NOW });
  const ids = p.living.estimates.map((e) => e.id);
  assert.ok(!ids.includes('kr-tuition-bachelors') && !ids.includes('kr-tuition-phd'), ids.join(','));
});

console.log(`${passed} tests passed`);
