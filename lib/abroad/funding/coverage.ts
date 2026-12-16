import type { Scholarship } from '@/lib/models';
import { COVERAGE_COMPONENTS, type ComponentState, type CoverageClass, type CoverageComponent, type CoverageRecord, type MoneyPer } from './types';

type Partial5 = Partial<Record<CoverageComponent, ComponentState>>;
const rec = (c: Partial5, extra: Omit<CoverageRecord, 'components'> = {}): CoverageRecord => ({
  components: { tuition: 'not-stated', stipend: 'not-stated', accommodation: 'not-stated', travel: 'not-stated', insurance: 'not-stated', ...c },
  ...extra,
});
const per = (amount: number, currency: string, period: MoneyPer['period']): MoneyPer => ({ amount, currency, period });

/**
 * What each registry record's own coverage text says, transcribed component by
 * component. A component is "covered" only when the text names it; silence is
 * "not-stated". `scripts/test-funding.ts` checks every id has an entry and that
 * every "covered" component has a supporting word in the record's text, so a new
 * or reworded record cannot silently drift. Add an entry when you add a record.
 */
export const COVERAGE_BY_ID: Record<string, CoverageRecord> = {
  'kr-gks-u-2027': rec({ tuition: 'covered', stipend: 'covered', travel: 'covered' }, { extras: ['Korean language training fees'] }),
  'kr-gks-g': rec({ tuition: 'covered', stipend: 'covered', travel: 'covered' }, { extras: ['Korean language training fees'] }),
  'de-daad-epos': rec({ stipend: 'covered' }, { caveat: 'EUR 992 a month (master’s); EUR 1,300–1,400 (doctoral). Other costs are not stated.' }),
  'de-deutschlandstipendium': rec({ stipend: 'fixed-amount' }, { stipend: per(300, 'EUR', 'month') }),
  'jp-mext-undergraduate': rec({ tuition: 'covered', stipend: 'covered', travel: 'covered' }, { extras: ['Entrance examination and matriculation fees'], caveat: 'Monthly allowance JPY 117,000 (subject to change).' }),
  'jp-mext-research': rec({ tuition: 'covered', stipend: 'covered', travel: 'covered' }, { extras: ['Entrance examination and matriculation fees'], caveat: 'Monthly allowance JPY 143,000–145,000 (subject to change).' }),
  'jp-jasso-honors': rec({ stipend: 'covered' }, { caveat: 'JPY 48,000 a month (graduate/undergraduate) or JPY 30,000 (language institute), for 6–12 months.' }),
  'it-maeci': rec({ stipend: 'covered' }, { stipend: per(1200, 'EUR', 'month') }),
  'it-dsu-regional': rec({ tuition: 'covered', stipend: 'covered' }, { extras: ['Regional tax refunded', 'Part can be taken as meal credit'], caveat: 'The sum depends on family income band and housing; each region runs its own call.' }),
  'tr-turkiye-burslari': rec({ tuition: 'covered', stipend: 'covered', accommodation: 'covered', insurance: 'covered', travel: 'covered' }, { extras: ['One-year Turkish language course'], caveat: 'Stipend TRY 6,500 / 9,500 / 13,000 a month (bachelor’s / master’s / PhD).' }),
  'gb-chevening': rec({ tuition: 'covered', stipend: 'covered', travel: 'covered' }, { extras: ['Visa application cost', 'Arrival and departure allowances', 'TB testing contribution if required'] }),
  'gb-commonwealth-masters': rec({ tuition: 'covered', stipend: 'covered', travel: 'covered' }, { extras: ['Study travel grant'], caveat: 'Stipend GBP 1,712 a month (GBP 2,000 in London).' }),
  'gb-great-bangladesh': rec({ tuition: 'fixed-amount' }, { award: per(10000, 'GBP', 'once'), caveat: 'GBP 10,000 towards tuition for a one-year taught master’s; participating universities only.' }),
  'gb-commonwealth-phd': rec({ tuition: 'covered', stipend: 'covered', travel: 'covered' }),
  'au-australia-awards': rec({ tuition: 'covered', stipend: 'covered', travel: 'covered', insurance: 'covered' }, { extras: ['Establishment allowance', 'Other listed support'] }),
  'au-rtp': rec({ tuition: 'varies', stipend: 'varies', insurance: 'varies' }, { extras: ['Relocation and thesis-cost allowances'], caveat: 'A university may give one or more of fees offset, stipend and allowances.' }),
  'us-fulbright-bd': rec({}, { caveat: 'The record does not state what the award covers.' }),
  'cn-csc-type-a': rec({ tuition: 'covered', accommodation: 'covered', insurance: 'covered', stipend: 'covered', travel: 'disputed' }, { caveat: 'Stipend CNY 2,500 / 3,000 / 3,500 a month by level. Airfare: sources disagree, so budget the flight as your own cost.' }),
  'cn-csc-type-b-zju': rec({ tuition: 'covered', accommodation: 'covered', insurance: 'covered', stipend: 'covered' }, { caveat: 'Stipend CNY 2,500 / 3,000 / 3,500 a month by level.' }),
  'ca-cgrs-d': rec({}, { award: per(40000, 'CAD', 'year') }),
  'se-si-sisgp': rec({ tuition: 'covered', stipend: 'covered', travel: 'fixed-amount', insurance: 'not-covered' }, { stipend: per(12000, 'SEK', 'month'), caveat: 'One-time travel grant SEK 15,000. Insurance and the application fee are not included.' }),
  'se-si-women-stem': rec({ tuition: 'covered', stipend: 'covered', travel: 'fixed-amount', insurance: 'not-covered' }, { stipend: per(12000, 'SEK', 'month'), caveat: 'One-time travel grant SEK 15,000. Insurance and the application fee are not included.' }),
  'ie-goi-ies': rec({ tuition: 'covered', stipend: 'fixed-amount' }, { stipend: per(10000, 'EUR', 'year'), coveredYears: 1, caveat: 'EUR 10,000 for one year, plus a full fee waiver for that year.' }),
  'nl-scholarship': rec({ tuition: 'not-covered' }, { award: per(5000, 'EUR', 'once'), caveat: 'The official page says explicitly this is not a full-tuition scholarship.' }),
  'ch-sgs': rec({ tuition: 'not-covered', stipend: 'covered', insurance: 'covered', travel: 'covered' }, { stipend: per(2450, 'CHF', 'month'), extras: ['CHF 600 rental-deposit grant', 'Half-Fare Travelcard'], caveat: 'Tuition and semester fees must be paid by the holder.' }),
  'hu-stipendium-hungaricum': rec({ tuition: 'covered', stipend: 'fixed-amount', accommodation: 'covered', insurance: 'covered' }, { stipend: per(43700, 'HUF', 'month'), caveat: 'The call says these are only a contribution to living costs; bring extra funds. Travel is not stated.' }),
  'at-ernst-mach-grant-worldwide': rec({}, { caveat: 'The monthly rate is not stated on OeAD’s own pages; own funds are required.' }),
  'at-ernst-mach-grant-fh': rec({}, { caveat: 'A one- or two-semester study-period grant, not funding for a whole degree. The monthly rate is not stated; own funds are required.' }),
  'dk-government-scholarship': rec({ tuition: 'varies', stipend: 'varies' }, { caveat: 'A full or partial fee waiver and/or a living grant, not automatically both and not for every applicant (e.g. DKK 11,225 a month at some universities in 2026).' }),
  'es-aecid-latam-africa-asia': rec({ stipend: 'covered', insurance: 'covered' }, { caveat: 'EUR 1,500–2,000 a month by programme; for public officials of the listed countries.' }),
  'my-mis': rec({ tuition: 'covered', stipend: 'covered' }, { stipend: per(1500, 'MYR', 'month') }),
  'pl-banach': rec({ tuition: 'covered', stipend: 'covered', travel: 'fixed-amount' }, { stipend: per(2500, 'PLN', 'month'), caveat: 'Tuition exemption at public universities; one-off travel lump sum PLN 2,500.' }),
};

const has = (c: CoverageRecord, key: CoverageComponent, ...states: ComponentState[]) => states.includes(c.components[key]);

/**
 * The cost-coverage class. "fully-funded-confirmed" needs all five
 * components named as covered by the source; nothing is inferred.
 */
export function coverageClass(c: CoverageRecord): CoverageClass {
  const covered = (k: CoverageComponent) => has(c, k, 'covered');
  if (COVERAGE_COMPONENTS.every(covered)) return 'fully-funded-confirmed';
  const extra = covered('accommodation') || covered('travel') || covered('insurance');
  if (covered('tuition') && covered('stipend') && extra) return 'tuition-stipend-plus';
  if (covered('tuition') && covered('stipend')) return 'tuition-and-stipend';
  if (covered('tuition')) return 'tuition-only';
  if (COVERAGE_COMPONENTS.some((k) => has(c, k, 'varies'))) return 'varies-by-university';
  if (COVERAGE_COMPONENTS.some((k) => has(c, k, 'covered', 'fixed-amount')) || c.award || c.stipend) return 'stipend-or-award-only';
  return 'not-stated';
}

export const coverageOf = (s: Pick<Scholarship, 'id'>): CoverageRecord => COVERAGE_BY_ID[s.id] ?? rec({}, { caveat: 'Coverage not classified yet.' });
