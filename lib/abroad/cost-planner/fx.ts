import type { ExchangeRate } from './types';

/**
 * Converts only with a rate that was entered or sourced with a date, exactly
 * from -> to. There is no built-in rate, no inverse guessing, no cross rate.
 */
export function convert(amount: number, from: string, to: string, rates: readonly ExchangeRate[]): { value: number; rate?: ExchangeRate } | undefined {
  if (from === to) return { value: amount };
  const r = rates.find((x) => x.from === from && x.to === to && Number.isFinite(x.rate) && x.rate > 0 && /^\d{4}-\d{2}-\d{2}$/.test(x.asOf));
  return r ? { value: amount * r.rate, rate: r } : undefined;
}

export const isValidRate = (r: Partial<ExchangeRate>): r is ExchangeRate =>
  Boolean(r.from && r.to && r.from !== r.to && typeof r.rate === 'number' && Number.isFinite(r.rate) && r.rate > 0 && r.asOf && /^\d{4}-\d{2}-\d{2}$/.test(r.asOf) && (r.origin === 'user' || r.origin === 'dated-source'));
