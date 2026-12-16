'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { GitCompareArrows, Info, Search, SlidersHorizontal, UserRound, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Callout, Panel, Section, StatusChip } from '@/components/ds';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useProfile } from '@/components/providers/ProfileProvider';
import { useBilingual } from '@/components/abroad/useBilingual';
import { ProgrammeCard } from '@/components/abroad/finder/ProgrammeCard';
import { useProgrammeCompare } from '@/components/abroad/finder/useCompare';
import { buildCatalog, coverageByCountry } from '@/lib/abroad/catalog/catalog';
import { SUBJECTS, subjectById } from '@/lib/abroad/catalog/taxonomy';
import type { Bucket } from '@/lib/abroad/eligibility';
import { activeFilterKeys, matchCount, searchCatalog, type FinderRow } from '@/lib/abroad/finder/filters';
import { filtersFromChips, parseQuery, type Chip, type ParsedQuery } from '@/lib/abroad/finder/parse';
import { getCountry } from '@/lib/content/countries';
import { addUniversity } from '@/lib/engine';
import type { DegreeLevel } from '@/lib/constants';
import { cn } from '@/lib/utils';

const LEVELS: DegreeLevel[] = ['bachelors', 'masters', 'phd', 'foundation'];
const LANGS = ['en', 'de', 'hu', 'fr'] as const;
const BUCKETS: Bucket[] = ['fit', 'possible', 'not-yet'];
const EXAMPLES = ['one', 'two', 'three'] as const;

interface Extra {
  universityId?: string;
  openDeadline: boolean;
  ieltsFits: boolean;
  strictBudget: boolean;
}

const toggleBtn = (on: boolean) => cn('inline-flex min-h-11 items-center rounded-full border px-3.5 text-sm sm:min-h-9', on ? 'border-foreground bg-foreground text-background' : 'bg-card');

export function ProgrammeFinder() {
  const { t } = useLocale();
  const text = useBilingual();
  const { profile, updateProfile } = useProfile();
  const compare = useProgrammeCompare();
  const catalog = useMemo(() => buildCatalog(), []);
  const now = useMemo(() => new Date(), []);
  const coverage = useMemo(() => coverageByCountry(catalog, now), [catalog, now]);

  const [query, setQuery] = useState('');
  const [chips, setChips] = useState<Chip[]>([]);
  const [parsed, setParsed] = useState<ParsedQuery | null>(null);
  const [answered, setAnswered] = useState<string[]>([]);
  const [extra, setExtra] = useState<Extra>({ openDeadline: false, ieltsFits: false, strictBudget: false });
  const [panel, setPanel] = useState(false);
  const [browse, setBrowse] = useState(false);
  const [savedNow, setSavedNow] = useState<string | null>(null);

  const abroad = profile?.abroad ?? {};
  const searchable = coverage.filter((c) => c.programmes > 0);
  const totals = {
    programmes: searchable.reduce((n, c) => n + c.programmes, 0),
    institutions: coverage.reduce((n, c) => n + c.institutions, 0),
    countries: searchable.length,
  };
  const newest = catalog.programmes.map((p) => p.checkedAt).filter(Boolean).sort().at(-1);

  const filters = useMemo(() => ({ ...filtersFromChips(chips), universityId: extra.universityId, openDeadline: extra.openDeadline || undefined, ieltsFits: extra.ieltsFits || undefined }), [chips, extra]);
  const active = activeFilterKeys(filters).length > 0;
  const result = useMemo(() => (active || browse ? searchCatalog(catalog, filters, abroad, { now, strictBudget: extra.strictBudget }) : null), [catalog, filters, abroad, now, extra.strictBudget, active, browse]);

  const hasChip = (id: string) => chips.some((c) => c.id === id);
  const setChip = (c: Omit<Chip, 'id'>, on?: boolean, single = false) =>
    setChips((cur) => {
      const id = `${c.kind}:${c.value}`;
      const rest = single ? cur.filter((x) => x.kind !== c.kind) : cur.filter((x) => x.id !== id);
      const present = cur.some((x) => x.id === id);
      return (on ?? !present) ? [...rest, { id, ...c }] : rest;
    });

  const chipName = (c: Chip): string => {
    switch (c.kind) {
      case 'country':
        return t('sa.finder.chip.country', { name: getCountry(c.value)?.name ?? c.value });
      case 'region':
        return t('sa.finder.chip.region', { name: c.value });
      case 'level':
        return t('sa.finder.chip.level', { name: t(`sa.finder.level.${c.value}`) });
      case 'subject': {
        const s = subjectById(c.value);
        return t('sa.finder.chip.subject', { name: s ? text(s.label) : c.value });
      }
      case 'language':
        return t('sa.finder.chip.language', { name: t(`sa.finder.lang.${c.value}`) });
      case 'tuitionFree':
        return t('sa.finder.chip.tuitionFree');
      case 'scholarship':
        return t('sa.finder.chip.scholarship');
      default:
        return t('sa.finder.chip.text', { name: c.value });
    }
  };

  const submit = (q: string) => {
    const p = parseQuery(q);
    setParsed(p);
    setAnswered([]);
    setChips(p.chips);
    setBrowse(false);
  };
  const clearAll = () => {
    setQuery('');
    setChips([]);
    setParsed(null);
    setAnswered([]);
    setExtra({ openDeadline: false, ieltsFits: false, strictBudget: false });
    setBrowse(false);
  };

  const save = (row: FinderRow) => {
    const p = row.programme;
    updateProfile((cur) => ({
      ...cur,
      abroad: addUniversity(cur.abroad, {
        name: row.institution?.name ?? p.institutionName,
        countryCode: p.countryCode,
        fit: 'match',
        program: p.title,
        programId: p.id,
        officialUrl: p.officialUrl ?? row.institution?.officialUrl ?? undefined,
        ...(row.institution?.inRegistry ? { universityId: row.institution.id } : {}),
      }),
    }));
    setSavedNow(p.id);
  };
  const isSaved = (id: string) => (abroad.universities ?? []).some((u) => u.programId === id);

  const cards = (rows: FinderRow[]) => (
    <div className="grid gap-3 md:grid-cols-2">
      {rows.map((row) => (
        <ProgrammeCard
          key={row.programme.id}
          row={row}
          now={now}
          saved={isSaved(row.programme.id)}
          comparing={compare.ids.includes(row.programme.id)}
          compareFull={compare.full}
          onSave={() => save(row)}
          onToggleCompare={() => compare.toggle(row.programme.id)}
        />
      ))}
    </div>
  );

  const groupCopy: Record<Bucket, { title: string; note: string }> = {
    fit: { title: t('sa.finder.results.groupFit'), note: t('sa.finder.results.groupFitNote') },
    possible: { title: t('sa.finder.results.groupPossible'), note: t('sa.finder.results.groupPossibleNote') },
    'not-yet': { title: t('sa.finder.results.groupNotYet'), note: t('sa.finder.results.groupNotYetNote') },
  };

  const missing = result ? [...new Set([...result.matches.fit, ...result.matches.possible, ...result.matches['not-yet']].flatMap((r) => r.evaluation.missingProfile))] : [];
  const countryChoices = searchable.map((c) => c.countryCode);
  const universities = catalog.institutions.filter((i) => catalog.programmes.some((p) => p.institutionId === i.id && (!filters.countries.length || filters.countries.includes(p.countryCode))));

  return (
    <div className="space-y-5">
      <Panel className="space-y-3 p-4">
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            submit(query);
          }}
          className="space-y-2"
        >
          <label htmlFor="finder-q" className="text-sm font-medium">
            {t('sa.finder.search.label')}
          </label>
          <div className="flex gap-2">
            <Input id="finder-q" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('sa.finder.search.placeholder')} className="h-11 flex-1" autoComplete="off" enterKeyHint="search" />
            <Button type="submit" className="h-11 min-w-11">
              <Search /> <span className="hidden sm:inline">{t('sa.finder.search.go')}</span>
              <span className="sr-only sm:hidden">{t('sa.finder.search.go')}</span>
            </Button>
          </div>
        </form>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-muted-foreground">{t('sa.finder.search.examples')}</span>
          {EXAMPLES.map((k) => (
            <button
              key={k}
              type="button"
              className="min-h-11 rounded-full border bg-card px-3 text-xs sm:min-h-8"
              onClick={() => {
                const q = t(`sa.finder.ex.${k}`);
                setQuery(q);
                submit(q);
              }}
            >
              {t(`sa.finder.ex.${k}`)}
            </button>
          ))}
        </div>

        {chips.length > 0 && (
          <ul className="flex flex-wrap gap-1.5" aria-label={t('sa.finder.filters.title')} data-testid="filter-chips">
            {chips.map((c) => (
              <li key={c.id}>
                <button type="button" className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-brand-soft px-3 text-sm text-brand sm:min-h-9" aria-label={t('sa.finder.search.removeChip', { name: chipName(c) })} onClick={() => setChips((cur) => cur.filter((x) => x.id !== c.id))}>
                  {chipName(c)} <X className="size-3.5" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        )}

        {parsed?.clarifications
          .filter((c) => !answered.includes(c.term))
          .map((c) => (
            <div key={c.term} className="space-y-2 rounded-xl bg-muted/60 p-3" data-testid="clarify">
              <p className="text-sm font-medium">{t('sa.finder.ask.title', { term: c.term })}</p>
              <p className="text-xs text-muted-foreground">{t('sa.finder.ask.hint')}</p>
              <div className="flex flex-wrap gap-1.5">
                {c.options.map((o) => {
                  const s = subjectById(o.subjectId);
                  return (
                    <button
                      key={o.subjectId}
                      type="button"
                      className={toggleBtn(false)}
                      onClick={() => {
                        setChip({ kind: 'subject', value: o.subjectId }, true, true);
                        setAnswered((a) => [...a, c.term]);
                      }}
                    >
                      {s ? text(s.label) : o.subjectId}
                    </button>
                  );
                })}
                <button
                  type="button"
                  className={toggleBtn(false)}
                  onClick={() => {
                    setChip({ kind: 'text', value: c.term }, true, true);
                    setAnswered((a) => [...a, c.term]);
                  }}
                >
                  {t('sa.finder.ask.asText', { term: c.term })}
                </button>
              </div>
            </div>
          ))}

        {parsed && parsed.unsupported.length > 0 && (
          <Callout tone="warning" title={t('sa.finder.unsupported.title')}>
            <ul className="space-y-1">
              {parsed.unsupported.map((u) => (
                <li key={u.term + u.why}>{t(`sa.finder.unsupported.${u.why}`, { term: u.term })}</li>
              ))}
            </ul>
          </Callout>
        )}
        {parsed && parsed.notUnderstood.length > 0 && <p className="text-sm text-muted-foreground">{t('sa.finder.notUnderstood', { words: parsed.notUnderstood.join(', ') })}</p>}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <Button type="button" variant="outline" size="sm" className="min-h-11 sm:min-h-9" aria-expanded={panel} aria-controls="finder-filters" onClick={() => setPanel((v) => !v)}>
            <SlidersHorizontal /> {panel ? t('sa.finder.filters.hide') : t('sa.finder.filters.show')}
          </Button>
          {(chips.length > 0 || active || parsed) && (
            <Button type="button" variant="ghost" size="sm" className="min-h-11 sm:min-h-9" onClick={clearAll}>
              {t('sa.finder.search.clear')}
            </Button>
          )}
        </div>

        {panel && (
          <div id="finder-filters" className="space-y-4 border-t pt-4" data-testid="filter-panel">
            <fieldset className="space-y-1.5">
              <legend className="text-sm font-medium">{t('sa.finder.filters.country')}</legend>
              <div className="flex flex-wrap gap-1.5">
                {countryChoices.map((code) => (
                  <button key={code} type="button" aria-pressed={hasChip(`country:${code}`)} className={toggleBtn(hasChip(`country:${code}`))} onClick={() => setChip({ kind: 'country', value: code })}>
                    {getCountry(code)?.name ?? code}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset className="space-y-1.5">
              <legend className="text-sm font-medium">{t('sa.finder.filters.level')}</legend>
              <div className="flex flex-wrap gap-1.5">
                {LEVELS.map((l) => (
                  <button key={l} type="button" aria-pressed={hasChip(`level:${l}`)} className={toggleBtn(hasChip(`level:${l}`))} onClick={() => setChip({ kind: 'level', value: l })}>
                    {t(`sa.finder.level.${l}`)}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset className="space-y-1.5">
              <legend className="text-sm font-medium">{t('sa.finder.filters.language')}</legend>
              <div className="flex flex-wrap gap-1.5">
                {LANGS.map((l) => (
                  <button key={l} type="button" aria-pressed={hasChip(`language:${l}`)} className={toggleBtn(hasChip(`language:${l}`))} onClick={() => setChip({ kind: 'language', value: l })}>
                    {t(`sa.finder.lang.${l}`)}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="space-y-1.5 text-sm font-medium">
                {t('sa.finder.filters.subject')}
                <select
                  className="mt-1.5 block h-11 w-full rounded-md border bg-card px-3 text-sm font-normal"
                  value={chips.find((c) => c.kind === 'subject')?.value ?? ''}
                  onChange={(e) => (e.target.value ? setChip({ kind: 'subject', value: e.target.value }, true, true) : setChips((cur) => cur.filter((c) => c.kind !== 'subject')))}
                >
                  <option value="">{t('sa.finder.filters.anySubject')}</option>
                  {SUBJECTS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {text(s.label)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-1.5 text-sm font-medium">
                {t('sa.finder.filters.university')}
                <select className="mt-1.5 block h-11 w-full rounded-md border bg-card px-3 text-sm font-normal" value={extra.universityId ?? ''} onChange={(e) => setExtra((x) => ({ ...x, universityId: e.target.value || undefined }))}>
                  <option value="">{t('sa.finder.filters.anyUniversity')}</option>
                  {universities.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <p className="text-xs text-muted-foreground">{t('sa.finder.filters.subjectDraft')}</p>
            <div className="space-y-1">
              {(
                [
                  ['tuitionFree', hasChip('tuitionFree:true'), () => setChip({ kind: 'tuitionFree', value: 'true' })],
                  ['scholarship', hasChip('scholarship:true'), () => setChip({ kind: 'scholarship', value: 'true' })],
                  ['openDeadline', extra.openDeadline, () => setExtra((x) => ({ ...x, openDeadline: !x.openDeadline }))],
                  ['ieltsFits', extra.ieltsFits, () => setExtra((x) => ({ ...x, ieltsFits: !x.ieltsFits }))],
                  ['strictBudget', extra.strictBudget, () => setExtra((x) => ({ ...x, strictBudget: !x.strictBudget }))],
                ] as const
              ).map(([id, on, flip]) => (
                <label key={id} className="flex min-h-11 items-center gap-3 text-sm">
                  <input type="checkbox" className="size-5 accent-[var(--brand)]" checked={on} onChange={flip} />
                  <span>
                    {t(`sa.finder.filters.${id}`)}
                    {id === 'strictBudget' && <span className="block text-xs text-muted-foreground">{t('sa.finder.filters.strictBudgetHint')}</span>}
                  </span>
                </label>
              ))}
            </div>
          </div>
        )}
      </Panel>

      <Panel variant="muted" className="space-y-2 p-4 text-sm" data-testid="coverage">
        <p className="flex items-center gap-2 font-medium">
          <Info className="size-4 text-brand" aria-hidden /> {t('sa.finder.coverage.title')}
        </p>
        <p>{t('sa.finder.coverage.body', totals)}</p>
        <p data-testid="coverage-countries">{t('sa.finder.coverage.searchable', { list: searchable.map((c) => `${getCountry(c.countryCode)?.name ?? c.countryCode} (${c.programmes})`).join(', ') })}</p>
        <p className="text-muted-foreground">{t('sa.finder.coverage.notYet')}</p>
        <p className="text-muted-foreground">{t('sa.finder.coverage.dataNote')}</p>
        {newest && <p className="text-xs text-muted-foreground">{t('sa.finder.coverage.lastChecked', { date: newest })}</p>}
      </Panel>

      {!result ? (
        <div className="space-y-3">
          <Callout tone="brand" icon={Search}>
            {t('sa.finder.results.noneHint')}
          </Callout>
          <Button variant="outline" className="min-h-11" onClick={() => setBrowse(true)}>
            {t('sa.finder.results.count', { n: catalog.programmes.length })}
          </Button>
        </div>
      ) : (
        <div className="space-y-6" data-testid="results">
          <div className="space-y-1">
            <p className="font-medium" role="status" data-testid="result-count">
              {t('sa.finder.results.count', { n: matchCount(result) })}
            </p>
            <p className="text-xs text-muted-foreground">{t('sa.finder.results.unranked')}</p>
            {savedNow && <p className="text-xs text-success">{t('sa.finder.saved.done')}. {t('sa.finder.saved.fitNote')}</p>}
          </div>

          <Callout tone="neutral" icon={Info}>
            {result.matches.fit.length ? t('sa.finder.results.groupFitNote') : t('sa.finder.coverage.noFit')}
          </Callout>

          {result.hiddenByIelts > 0 && <p className="text-sm text-muted-foreground">{t('sa.finder.results.hiddenIelts', { n: result.hiddenByIelts })}</p>}

          {missing.length > 0 && (
            <Panel className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm" data-testid="missing-profile">
              <div>
                <p className="font-medium">{t('sa.finder.missing.title')}</p>
                <p className="text-muted-foreground">{missing.map((m) => t(`sa.profileQ.short.${m}`)).join(', ')}</p>
              </div>
              <Button asChild variant="outline" size="sm" className="min-h-11 sm:min-h-9">
                <Link href="/abroad/profile">
                  <UserRound /> {t('sa.finder.missing.cta')}
                </Link>
              </Button>
            </Panel>
          )}

          {BUCKETS.map((b) =>
            result.matches[b].length ? (
              <Section key={b} title={`${groupCopy[b].title} (${result.matches[b].length})`} description={groupCopy[b].note}>
                {cards(result.matches[b])}
              </Section>
            ) : null,
          )}

          {result.related.length > 0 && (
            <Section title={`${t('sa.finder.results.related')} (${result.related.length})`} description={t('sa.finder.results.relatedNote')}>
              {cards(result.related)}
            </Section>
          )}

          {result.unchecked.length > 0 && (
            <Section title={`${t('sa.finder.results.unchecked')} (${result.unchecked.length})`} description={t('sa.finder.results.uncheckedNote')}>
              <div data-testid="unchecked">
                {cards(result.unchecked)}
                <ul className="mt-2 space-y-0.5 text-xs text-muted-foreground">
                  {result.unchecked.slice(0, 1).map((r) => (
                    <li key={r.programme.id}>{t('sa.finder.results.uncheckedFor', { filters: r.unknownFilters.map((k) => t(`sa.finder.key.${k}`)).join(', ') })}</li>
                  ))}
                </ul>
              </div>
            </Section>
          )}

          {matchCount(result) + result.related.length + result.unchecked.length === 0 && (
            <Panel className="space-y-1 border-dashed p-5 text-center" data-testid="empty">
              <p className="font-medium">{t('sa.finder.results.none')}</p>
              <p className="text-sm text-muted-foreground">{t('sa.finder.results.noneHint')}</p>
            </Panel>
          )}
        </div>
      )}

      {compare.ids.length > 0 && (
        <div className="sticky bottom-20 z-10 flex items-center justify-between gap-3 rounded-2xl border bg-card p-3 shadow-lg md:bottom-4" data-testid="compare-tray">
          <StatusChip tone="brand">{t('sa.finder.compare.tray', { n: compare.ids.length, max: compare.max })}</StatusChip>
          <Button asChild size="sm" className="min-h-11 sm:min-h-9" disabled={compare.ids.length < 2}>
            <Link href={`/abroad/programmes/compare?ids=${compare.ids.map(encodeURIComponent).join(',')}`}>
              <GitCompareArrows /> {t('sa.finder.compare.open')}
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
