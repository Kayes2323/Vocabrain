'use client';

import { useMemo, useState } from 'react';
import { ExternalLink, Plus, X } from 'lucide-react';
import { Panel, StatusChip } from '@/components/ds';
import { Button } from '@/components/ui/button';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useBilingual } from '@/components/abroad/useBilingual';
import { buildCostPlan, SCENARIOS, type Affordability, type ExchangeRate, type Figure, type Period, type Range, type Scenario } from '@/lib/abroad/cost-planner';
import { fundingRecords } from '@/lib/abroad/funding';
import { isGuideDegree } from '@/lib/abroad/guides';
import { studentRouteContext } from '@/lib/engine';
import type { Country, StudyAbroadProfile } from '@/lib/models';

const fmt = (amount: number, currency: string) => `${currency} ${Math.round(amount).toLocaleString('en-US')}`;
const PERIOD_KEY: Record<Period, string> = { once: 'once', month: 'month', semester: 'semester', year: 'year', unspecified: 'unspecified' };
const STATUS_TONE: Record<Affordability, 'success' | 'brand' | 'danger' | 'warning'> = {
  'within-budget': 'success',
  'potentially-affordable-with-funding': 'brand',
  'above-budget': 'danger',
  'not-enough-information': 'warning',
};
const num = (v: string) => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : undefined;
};
const today = () => new Date().toISOString().slice(0, 10);

function FigureRow({ f, listed }: { f: Figure; listed: boolean }) {
  const { t } = useLocale();
  const text = useBilingual();
  return (
    <li className="space-y-0.5 text-sm" data-figure={f.id} data-period={f.period} data-counted={listed ? 'no' : 'yes'}>
      <p className="text-xs text-muted-foreground">{text(f.label)}</p>
      <p className="font-medium">
        {f.max !== undefined ? `${fmt(f.amount, f.currency)} – ${fmt(f.max, f.currency)}` : fmt(f.amount, f.currency)} <span className="text-muted-foreground">· {t(`sa.cost.per.${PERIOD_KEY[f.period]}`)}</span>
      </p>
      {f.notes && <p className="text-xs text-muted-foreground">{f.notes}</p>}
      {listed && <p className="text-xs text-warning">{t('sa.fund.plan.notTotalled')}</p>}
      <p className="text-xs text-muted-foreground">
        {t('sa.fund.plan.source')}:{' '}
        {f.source.url ? (
          <a href={f.source.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline">
            {f.source.name} <ExternalLink className="size-3" aria-hidden />
          </a>
        ) : (
          f.source.name
        )}
        {' · '}
        {f.source.lastVerified || t('sa.fund.plan.dateNotRecorded')} · {t(`sa.fund.plan.srcStatus.${f.source.status}`)}
      </p>
    </li>
  );
}

function RangeLine({ label, r, currency, testId }: { label: string; r: Range | null; currency: string | null; testId: string }) {
  return (
    <div className="flex flex-wrap justify-between gap-2 text-sm">
      <dt>{label}</dt>
      <dd data-testid={testId}>{r && currency ? `${fmt(r.low, currency)} – ${fmt(r.high, currency)} (~${fmt(r.typical, currency)})` : '—'}</dd>
    </div>
  );
}

/**
 * The student's money plan in three kinds that never mix: money to show (A), fees (B) and living estimate (C),
 * compared with the student's own budget. Nothing is converted without a rate the student typed.
 */
export function ThreeMoneyPlanner({ country, abroad }: { country: Country; abroad: StudyAbroadProfile }) {
  const { t } = useLocale();
  const level = isGuideDegree(abroad.degreeLevel) ? abroad.degreeLevel : undefined;
  const budget = abroad.student?.budget?.total ?? abroad.annualBudget;
  const [scenario, setScenario] = useState<Scenario>('typical');
  const [years, setYears] = useState('');
  const [baseCurrency, setBaseCurrency] = useState('');
  const [tuitionNone, setTuitionNone] = useState(false);
  const [scholarshipId, setScholarshipId] = useState('');
  const [ownAmount, setOwnAmount] = useState('');
  const [ownCurrency, setOwnCurrency] = useState('');
  const [rates, setRates] = useState<ExchangeRate[]>([]);
  const [draft, setDraft] = useState({ from: '', rate: '', asOf: today() });

  const scholarships = useMemo(() => fundingRecords().filter((r) => r.countryCode === country.code && (!level || r.degreeLevels.includes(level))), [country.code, level]);
  const scholarship = scholarships.find((s) => s.id === scholarshipId);
  const ctx = studentRouteContext(abroad, country.code);
  const input = {
    assumptions: {
      scenario,
      rates,
      ...(num(years) ? { years: num(years) } : {}),
      ...(baseCurrency ? { baseCurrency } : {}),
      ...(tuitionNone ? { tuitionNone: true } : {}),
      ...(scholarship ? { scholarshipId: scholarship.id } : {}),
      ...(num(ownAmount) ? { ownFundingPerYear: { amount: num(ownAmount)!, currency: ownCurrency || baseCurrency || budget?.currency || 'EUR' } } : {}),
    },
    ...(budget ? { budgetTotal: budget } : {}),
  };
  const plan = useMemo(() => buildCostPlan({ country, ctx, level, scholarship, input }), [country, ctx, level, scholarship, input]);

  const currencies = useMemo(() => {
    const set = new Set<string>();
    for (const f of [...plan.proofOfFunds.figures, ...plan.mandatory.figures]) set.add(f.currency);
    for (const e of plan.living.estimates) set.add(e.currency);
    if (budget) set.add(budget.currency);
    for (const o of scholarship ? [scholarship.coverage.stipend, scholarship.coverage.award] : []) if (o) set.add(o.currency);
    return [...set];
  }, [plan, budget, scholarship]);
  const base = plan.baseCurrency;
  const need = years && num(years) ? plan.need.study : plan.need.firstYear;
  const typicalNeed = plan.byScenario[scenario].need;
  const net = plan.byScenario[scenario].net;

  const reasons = [
    !budget && t('sa.fund.plan.reasonBudget'),
    plan.missing.includes('tuition') && t('sa.fund.plan.reasonTuition'),
    plan.missing.includes('living') && t('sa.fund.plan.reasonLiving'),
    plan.unconverted.length > 0 && t('sa.fund.plan.reasonFx'),
    !plan.years && t('sa.fund.plan.reasonYears'),
  ].filter(Boolean) as string[];

  const addRate = () => {
    const rate = num(draft.rate);
    const to = base ?? baseCurrency;
    if (!rate || !draft.from || !to || draft.from === to) return;
    setRates((r) => [...r.filter((x) => !(x.from === draft.from && x.to === to)), { from: draft.from, to, rate, asOf: draft.asOf || today(), origin: 'user' }]);
    setDraft({ from: '', rate: '', asOf: today() });
  };
  const field = 'h-10 rounded-lg border bg-background px-2 text-sm';

  return (
    <section className="space-y-4" data-testid="three-money" aria-labelledby="three-money-h">
      <div className="space-y-1">
        <h2 id="three-money-h" className="text-lg font-semibold">
          {t('sa.fund.plan.title')}
        </h2>
        <p className="text-sm text-muted-foreground">{t('sa.fund.plan.intro')}</p>
      </div>

      <Panel className="space-y-2" data-money="proof-of-funds">
        <h3 className="font-semibold">{t('sa.fund.plan.a')}</h3>
        <p className="text-xs text-muted-foreground">{t('sa.fund.plan.aHelp')}</p>
        {plan.proofOfFunds.figures.length ? <ul className="space-y-3">{plan.proofOfFunds.figures.map((f) => <FigureRow key={f.id} f={f} listed={f.period === 'unspecified'} />)}</ul> : <p className="text-sm text-muted-foreground">{t('sa.fund.plan.none')}</p>}
        <p className="text-sm" data-testid="proof-check" data-status={plan.proofOfFunds.check.status}>
          <span className="font-medium">{t('sa.fund.plan.proof')}:</span> {t(`sa.fund.plan.proofStatus.${plan.proofOfFunds.check.status}`)}
        </p>
      </Panel>

      <Panel className="space-y-2" data-money="mandatory">
        <h3 className="font-semibold">{t('sa.fund.plan.b')}</h3>
        <p className="text-xs text-muted-foreground">{t('sa.fund.plan.bHelp')}</p>
        {plan.mandatory.figures.length ? <ul className="space-y-3">{plan.mandatory.figures.map((f) => <FigureRow key={f.id} f={f} listed={f.period === 'unspecified'} />)}</ul> : <p className="text-sm text-muted-foreground">{t('sa.fund.plan.none')}</p>}
      </Panel>

      <Panel className="space-y-2" data-money="living">
        <h3 className="font-semibold">{t('sa.fund.plan.c')}</h3>
        <p className="text-xs text-muted-foreground">{t('sa.fund.plan.cHelp')}</p>
        {plan.living.estimates.length ? (
          plan.living.estimates.map((e) => (
            <div key={e.id} className="space-y-1 text-sm" data-estimate={e.id}>
              <div className="grid grid-cols-3 gap-2">
                {SCENARIOS.map((k) => (
                  <div key={k}>
                    <p className="text-xs text-muted-foreground">{t(`sa.cost.${k}`)}</p>
                    <p className="font-medium">{fmt(e[k], e.currency)}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">{t(`sa.cost.per.${e.period}`)}</p>
            </div>
          ))
        ) : (
          <p className="text-sm text-muted-foreground">{t('sa.fund.plan.none')}</p>
        )}
      </Panel>

      <Panel className="space-y-3" data-testid="three-money-assumptions">
        <h3 className="font-semibold">{t('sa.fund.plan.assumptions')}</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="space-y-1 text-sm">
            <span>{t('sa.fund.plan.scenario')}</span>
            <select className={`${field} w-full`} value={scenario} onChange={(e) => setScenario(e.target.value as Scenario)} data-testid="plan-scenario">
              {SCENARIOS.map((k) => (
                <option key={k} value={k}>
                  {t(`sa.cost.${k}`)}
                </option>
              ))}
            </select>
          </label>
          <label className="space-y-1 text-sm">
            <span>{t('sa.fund.plan.years')}</span>
            <input className={`${field} w-full`} inputMode="decimal" value={years} placeholder={t('sa.fund.plan.yearsUnset')} onChange={(e) => setYears(e.target.value)} data-testid="plan-years" />
          </label>
          <label className="space-y-1 text-sm">
            <span>{t('sa.fund.plan.baseCurrency')}</span>
            <select className={`${field} w-full`} value={baseCurrency} onChange={(e) => setBaseCurrency(e.target.value)} data-testid="plan-base">
              <option value="">{base ?? '—'}</option>
              {currencies.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label className="space-y-1 text-sm">
            <span>{t('sa.fund.plan.scholarship')}</span>
            <select className={`${field} w-full`} value={scholarshipId} onChange={(e) => setScholarshipId(e.target.value)} data-testid="plan-scholarship">
              <option value="">{t('sa.fund.plan.scholarshipNone')}</option>
              {scholarships.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="flex min-h-10 items-start gap-2 text-sm">
          <input type="checkbox" className="mt-0.5 size-4" checked={tuitionNone} onChange={(e) => setTuitionNone(e.target.checked)} data-testid="plan-tuition-none" />
          {t('sa.fund.plan.tuitionNone')}
        </label>
        <div className="space-y-1 text-sm">
          <span>{t('sa.fund.plan.ownFunding')}</span>
          <div className="flex gap-2">
            <input className={`${field} min-w-0 flex-1`} inputMode="decimal" aria-label={t('sa.fund.plan.amount')} placeholder={t('sa.fund.plan.amount')} value={ownAmount} onChange={(e) => setOwnAmount(e.target.value)} data-testid="plan-own" />
            <input className={`${field} w-24`} aria-label={t('sa.fund.plan.currency')} placeholder="EUR" maxLength={3} value={ownCurrency} onChange={(e) => setOwnCurrency(e.target.value.toUpperCase())} />
          </div>
          <p className="text-xs text-muted-foreground">{t('sa.fund.plan.ownFundingHelp')}</p>
        </div>
        <div className="space-y-2 text-sm">
          <span className="font-medium">{t('sa.fund.plan.rates')}</span>
          <p className="text-xs text-muted-foreground">{t('sa.fund.plan.ratesHelp')}</p>
          {rates.map((r) => (
            <div key={`${r.from}-${r.to}`} className="flex items-center justify-between gap-2 rounded-lg bg-muted/50 px-3 py-1.5" data-rate={`${r.from}-${r.to}`}>
              <span>
                1 {r.from} = {r.rate} {r.to} · {r.asOf}
              </span>
              <button type="button" aria-label={t('sa.fund.plan.removeRate')} className="p-1" onClick={() => setRates((x) => x.filter((y) => y !== r))}>
                <X className="size-4" aria-hidden />
              </button>
            </div>
          ))}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <select className={field} aria-label={t('sa.fund.plan.rateFrom')} value={draft.from} onChange={(e) => setDraft({ ...draft, from: e.target.value })} data-testid="rate-from">
              <option value="">{t('sa.fund.plan.rateFrom')}</option>
              {currencies.filter((c) => c !== base).map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <input className={field} inputMode="decimal" aria-label={t('sa.fund.plan.rateValue')} placeholder={`→ ${base ?? ''}`} value={draft.rate} onChange={(e) => setDraft({ ...draft, rate: e.target.value })} data-testid="rate-value" />
            <input className={field} type="date" aria-label={t('sa.fund.plan.rateDate')} value={draft.asOf} onChange={(e) => setDraft({ ...draft, asOf: e.target.value })} />
            <Button type="button" variant="outline" size="sm" className="h-10" onClick={addRate} data-testid="rate-add">
              <Plus /> {t('sa.fund.plan.addRate')}
            </Button>
          </div>
        </div>
      </Panel>

      <Panel className="space-y-3" data-testid="three-money-result" data-status={plan.status}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-semibold">{t('sa.fund.plan.result')}</h3>
          <StatusChip tone={STATUS_TONE[plan.status]}>{t(`sa.fund.plan.status.${plan.status}`)}</StatusChip>
        </div>
        <dl className="space-y-2">
          <RangeLine label={t('sa.fund.plan.firstYear')} r={plan.need.firstYear} currency={base} testId="plan-first-year" />
          <RangeLine label={t('sa.fund.plan.study')} r={plan.need.study} currency={base} testId="plan-study" />
          <div className="flex flex-wrap justify-between gap-2 text-sm">
            <dt>{t('sa.fund.plan.budget')}</dt>
            <dd>{budget ? fmt(budget.amount, budget.currency) : t('sa.fund.plan.budgetUnset')}</dd>
          </div>
          {scholarship && (
            <div className="flex flex-wrap justify-between gap-2 text-sm">
              <dt>{t('sa.fund.plan.afterFunding')}</dt>
              <dd data-testid="plan-net">{net !== null && base && typicalNeed !== null ? fmt(net, base) : '—'}</dd>
            </div>
          )}
        </dl>
        {need === null && plan.need.firstYear === null && <p className="text-xs text-muted-foreground">{t('sa.cost.noTotal')}</p>}
        {reasons.length > 0 && (
          <div className="space-y-1 text-sm" data-testid="plan-reasons">
            <p className="font-medium">{t('sa.fund.plan.why')}</p>
            <ul className="list-disc space-y-0.5 pl-5 text-muted-foreground">
              {reasons.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        )}
        {plan.unconverted.length > 0 && (
          <p className="text-xs text-warning" data-testid="plan-unconverted">
            {t('sa.fund.plan.unconverted')}: {plan.unconverted.map((u) => u.currency).filter((c, i, a) => a.indexOf(c) === i).join(', ')}
          </p>
        )}
        {plan.offsets.length > 0 && (
          <div className="space-y-1 text-xs text-muted-foreground" data-testid="plan-offsets">
            <p className="font-medium">{t('sa.fund.plan.offsets')}</p>
            {plan.offsets.map((o) => (
              <p key={o.what}>
                {o.what}: {base ? fmt(o.firstYear, base) : ''} — {o.note}
              </p>
            ))}
          </div>
        )}
        {plan.notApplied.length > 0 && (
          <div className="space-y-1 text-xs text-muted-foreground" data-testid="plan-not-applied">
            <p className="font-medium">{t('sa.fund.plan.notApplied')}</p>
            {plan.notApplied.map((n) => (
              <p key={n.what + n.reason}>
                {n.what}: {n.reason}
              </p>
            ))}
          </div>
        )}
        <p className="text-xs text-muted-foreground">{t('sa.fund.plan.noPartTime')}</p>
        <p className="text-xs text-muted-foreground">{t('sa.cost.based')}</p>
      </Panel>
    </section>
  );
}
