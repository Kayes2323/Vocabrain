import { usableValue } from '@/lib/abroad/catalog/fact';
import type { CatalogIntake, CatalogProgramme, Cost, Fact } from '@/lib/abroad/catalog/types';
import type { FactStatus } from '@/lib/models';

/**
 * How a catalog fact is shown. The component turns `state` into words; this file only decides what may be
 * shown as a number. A value that is not verified, partly verified at best, is never shown as a figure.
 */
export type FactState = 'usable' | 'unverified' | 'conflict' | 'unknown';

export interface Shown<T> {
  state: FactState;
  /** The value, only when `state` is "usable". */
  value?: T;
  /** The researched value for the detail page, labelled there as not verified. Never used on a card. */
  reported?: T;
  status: FactStatus;
  reason?: string;
  conflict?: string;
  checkedAt?: string;
  sourceUrl?: string | null;
}

export function show<T>(fact: Fact<T>): Shown<T> {
  const base = { status: fact.status, reason: fact.reason, conflict: fact.conflict, checkedAt: fact.source?.checkedAt, sourceUrl: fact.source?.url ?? null };
  if (fact.conflict) return { ...base, state: 'conflict' };
  const value = usableValue(fact);
  if (value !== undefined) return { ...base, state: 'usable', value };
  if (fact.value !== null) return { ...base, state: 'unverified', reported: fact.value };
  return { ...base, state: 'unknown' };
}

export const money = (c: Cost): string => `${c.currency} ${c.amount.toLocaleString('en-US')}${c.max ? `–${c.max.toLocaleString('en-US')}` : ''}`;

export interface IntakeView {
  id: string;
  label: string | null;
  application: Shown<{ text: string; closes?: string }>;
  scholarship: Shown<{ text: string; closes?: string }>;
  documents: Shown<{ text: string; closes?: string }>;
}

export const intakeView = (i: CatalogIntake): IntakeView => ({
  id: i.id,
  label: i.label,
  application: show(i.applicationDeadline),
  scholarship: show(i.scholarshipDeadline),
  documents: show(i.documentsDeadline),
});

/** The first intake whose application deadline has not passed; else the first intake listed. No guessing between them. */
export function nextIntake(p: CatalogProgramme, now: Date): IntakeView | null {
  const views = p.intakes.map(intakeView);
  const open = views.find((v) => v.application.state === 'usable' && v.application.value?.closes && new Date(v.application.value.closes).getTime() >= now.getTime());
  return open ?? views[0] ?? null;
}

const DAY = 86_400_000;
export const STALE_AFTER_DAYS = 180;
export function evidenceAge(checkedAt: string | undefined, now: Date): { date: string | null; stale: boolean } {
  if (!checkedAt) return { date: null, stale: true };
  const t = new Date(checkedAt).getTime();
  if (Number.isNaN(t)) return { date: null, stale: true };
  return { date: checkedAt.slice(0, 10), stale: (now.getTime() - t) / DAY > STALE_AFTER_DAYS };
}

/** Link to the official page only when it is a plain web address. */
export const safeUrl = (url: string | null | undefined): string | null => (url && /^https?:\/\/\S+\.\S+/.test(url) ? url : null);

/** True when the record has a verified, active application route; only then may the app say "Apply". */
export const hasVerifiedRoute = (p: CatalogProgramme): boolean => p.applicationRoute.status === 'verified' && !!usableValue(p.applicationRoute);
