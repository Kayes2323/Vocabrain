'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLocale } from '@/components/providers/LocaleProvider';
import { useBilingual } from '@/components/abroad/useBilingual';
import { CountryImage } from '@/components/abroad/CountryCard';
import { Flag } from '@/components/abroad/Flag';
import {
  degreeAnswers,
  documentsFor,
  guideSources,
  isAnswer,
  type CountryGuide,
  type GuideDegree,
  type GuideFactor,
  type GuideSection,
} from '@/lib/abroad/guides';
import { scholarshipsFor } from '@/lib/content/scholarships';
import { PROGRAMS, universitiesIn } from '@/lib/content/universities';
import type { Country, SourceRef } from '@/lib/models';
import { cn } from '@/lib/utils';
import { CostBreakdown, GuideDocuments, GuideQA, GuideScholarships, GuideSources, GuideUniversities } from './GuideParts';

/**
 * A chapter-based reading layout: the same guide content as `DegreeGuideView`,
 * regrouped into the ten chapters of the Study Abroad OS brief (section 5)
 * instead of the guide's own raw section list. One-country prototype (Germany);
 * no fact is added, removed or reworded — only the structure and presentation
 * change. See `docs/study-abroad-execution/PHASE_1_UX_REPORT.md`.
 */

const CHAPTER_IDS = ['fit', 'degree', 'universities', 'funding', 'apply', 'visa', 'work', 'living', 'checklist', 'sources'] as const;
type ChapterId = (typeof CHAPTER_IDS)[number];

/** Which chapter each of the guide's own section ids belongs under. Section ids not listed here (a country-specific one) fall back to a quiet "more" bucket on the apply chapter rather than being dropped silently. */
const SECTION_TO_CHAPTER: Record<string, ChapterId> = {
  eligibility: 'degree',
  language: 'degree',
  costs: 'funding',
  funding: 'funding',
  scholarships: 'funding',
  documents: 'apply',
  apply: 'apply',
  universities: 'universities',
  work: 'work',
  after: 'work',
  visa: 'visa',
};

function factorLine(factors: GuideFactor[] | undefined, id: GuideFactor['id']) {
  return factors?.find((f) => f.id === id && f.status !== 'not-verified' && f.value);
}

export function ChapterGuideView({ country, guide, level }: { country: Country; guide: CountryGuide; level: GuideDegree }) {
  const { t } = useLocale();
  const text = useBilingual();
  const lower = country.code.toLowerCase();
  const degree = guide.degrees[level];
  const degreeName = t(`degree.${level}`);

  // Same registry lookups `DegreeGuideView` uses, for the embeds these chapters still render.
  const unis = universitiesIn(country.code);
  const registrySources: SourceRef[] = [
    ...scholarshipsFor(country.code)
      .filter((s) => s.countryCode === country.code && s.degreeLevels.includes(level))
      .flatMap((s) => [s.coverage?.source, s.requirements?.source].filter((x): x is SourceRef => Boolean(x))),
    ...unis.flatMap((u) => [u.ownership?.source, u.officialSource].filter((x): x is SourceRef => Boolean(x))),
    ...PROGRAMS.filter((p) => p.degreeLevel === level && unis.some((u) => u.id === p.universityId)).flatMap((p) => (p.officialSource ? [p.officialSource] : [])),
  ];
  const docs = documentsFor(guide, level);
  const costs = [...degree.costs.official, ...degree.costs.estimates];

  const renderSectionItems = (s: GuideSection) =>
    s.items.map((it, i) => {
      if (isAnswer(it)) return <GuideQA key={it.id} answer={it} />;
      if (it.embed === 'costs') return <CostBreakdown key={`costs-${i}`} costs={degree.costs} />;
      if (it.embed === 'universities') return <GuideUniversities key={`unis-${i}`} code={country.code} level={level} />;
      if (it.embed === 'documents') return <GuideDocuments key={`docs-${i}`} documents={docs} />;
      return <GuideScholarships key={`sch-${i}`} code={country.code} level={level} />;
    });

  // Group the degree's own sections by chapter, preserving the guide's reading order within each chapter.
  const degreeSectionsByChapter = useMemo(() => {
    const map = new Map<ChapterId, GuideSection[]>();
    for (const s of degree.sections) {
      const chapter = SECTION_TO_CHAPTER[s.id] ?? 'apply';
      map.set(chapter, [...(map.get(chapter) ?? []), s]);
    }
    return map;
  }, [degree.sections]);

  const biggestCaveat = useMemo(() => {
    const tuition = factorLine(guide.factors, 'public-tuition');
    if (tuition?.value?.text) return tuition.value.text;
    return undefined;
  }, [guide.factors]);

  const keyFacts = useMemo(() => {
    const items: { label: string; value: string }[] = [];
    const tuition = factorLine(guide.factors, 'public-tuition');
    if (tuition?.value) items.push({ label: t('sa.book.chapter.fact.tuition'), value: text(tuition.value.text) });
    const living = factorLine(guide.factors, 'living-cost');
    if (living?.value) items.push({ label: t('sa.book.chapter.fact.living'), value: text(living.value.text) });
    const work = factorLine(guide.factors, 'work-during-study');
    if (work?.value) items.push({ label: t('sa.book.chapter.fact.work'), value: text(work.value.text) });
    const after = factorLine(guide.factors, 'post-study-stay');
    if (after?.value) items.push({ label: t('sa.book.chapter.fact.postStudy'), value: text(after.value.text) });
    return items.slice(0, 5);
  }, [guide.factors, t, text]);

  const chapterTitle = (id: ChapterId) => t(`sa.book.chapter.chapters.${id}`);

  // Scroll-spy for the chapter rail/pill nav: plain #hash anchors keep the URL, scroll position and
  // back navigation native and predictable; this only decides which pill looks "active".
  const [active, setActive] = useState<ChapterId>('fit');
  const refs = useRef<Partial<Record<ChapterId, HTMLElement | null>>>({});
  useEffect(() => {
    const els = CHAPTER_IDS.map((id) => refs.current[id]).filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id as ChapterId);
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const activeIndex = CHAPTER_IDS.indexOf(active);

  return (
    <article className="mx-auto max-w-6xl pb-8" data-testid="degree-guide" data-degree-guide={level} data-chapter-layout="true">
      {/* Mobile: sticky compact chapter selector + progress. */}
      <nav
        aria-label={t('sa.book.chapter.nav')}
        className="sticky top-0 z-20 -mx-4 space-y-2 border-b bg-background/95 px-4 pt-2 pb-3 backdrop-blur sm:mx-0 sm:px-0 lg:hidden"
      >
        <div className="-mx-4 flex w-max max-w-[calc(100%+2rem)] gap-2 overflow-x-auto px-4 sm:mx-0 sm:max-w-full sm:px-0">
          {CHAPTER_IDS.map((id, i) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'true' : undefined}
              className={cn(
                'inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium whitespace-nowrap transition-colors',
                active === id ? 'bg-foreground text-background' : 'bg-muted text-foreground/80',
              )}
            >
              <span className="tabular-nums opacity-60">{i + 1}.</span> {chapterTitle(id)}
            </a>
          ))}
        </div>
        <div className="h-1 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuemin={1} aria-valuemax={CHAPTER_IDS.length} aria-valuenow={activeIndex + 1}>
          <div className="h-full rounded-full bg-brand transition-[width]" style={{ width: `${((activeIndex + 1) / CHAPTER_IDS.length) * 100}%` }} />
        </div>
      </nav>

      <div className="grid gap-10 pt-6 lg:grid-cols-[200px_1fr_240px] lg:items-start lg:gap-8">
        {/* Desktop: left chapter rail. */}
        <nav aria-label={t('sa.book.chapter.nav')} className="sticky top-20 hidden space-y-1 lg:block">
          {CHAPTER_IDS.map((id, i) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'true' : undefined}
              className={cn(
                'flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-colors',
                active === id ? 'bg-brand/10 text-brand' : 'text-foreground/70 hover:bg-muted/60 hover:text-foreground',
              )}
            >
              <span className="w-4 shrink-0 tabular-nums text-xs opacity-60">{i + 1}</span>
              <span className="text-balance">{chapterTitle(id)}</span>
            </a>
          ))}
        </nav>

        <div className="min-w-0 space-y-12">
          <header className="space-y-6">
            <Link href={`/abroad/countries/${lower}`} className="inline-flex h-10 items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
              <ArrowLeft className="size-4" aria-hidden /> {t('sa.book.backCountry', { country: country.name })}
            </Link>
            <CountryImage country={country} priority sizes="(min-width: 1024px) 768px, 100vw" className="aspect-[16/9] rounded-3xl" />
            <div className="space-y-3">
              <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
                <Flag country={country} /> {t('sa.book.degreeIn', { degree: degreeName, country: country.name })}
              </h1>
              <p className="text-lg leading-8 text-foreground/80">{text(degree.intro)}</p>
            </div>
            {biggestCaveat && (
              <p className="rounded-2xl border-l-[3px] border-warning bg-warning-soft/60 px-4 py-3 text-[15px] leading-6 font-medium text-foreground/85" data-chapter-caveat="">
                {text(biggestCaveat)}
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              <Link href={`/abroad/countries/${lower}/degree/${level}#universities`} className="inline-flex h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground">
                {t('sa.book.chapter.findProgrammes', { country: country.name })}
              </Link>
              <Link href={`/abroad/compare?c=${lower}`} className="inline-flex h-11 items-center rounded-full border px-5 text-sm font-medium hover:bg-muted/50">
                {t('sa.book.chapter.compare')}
              </Link>
              <Link href="/mino" className="inline-flex h-11 items-center rounded-full border px-5 text-sm font-medium hover:bg-muted/50">
                {t('sa.book.chapter.askMino')}
              </Link>
            </div>
          </header>

          {/* 1. Is this country right for me? */}
          <section id="fit" ref={(el) => void (refs.current.fit = el)} className="scroll-mt-20 space-y-6" aria-labelledby="fit-title" data-chapter="fit">
            <h2 id="fit-title" className="text-2xl font-bold tracking-tight sm:text-3xl">
              {chapterTitle('fit')}
            </h2>
            {keyFacts.length > 0 && (
              <dl className="grid gap-3 rounded-2xl bg-muted/40 p-4 sm:grid-cols-2 sm:p-5" data-testid="chapter-key-facts">
                {keyFacts.map((f) => (
                  <div key={f.label} className="space-y-0.5">
                    <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{f.label}</dt>
                    <dd className="text-[15px] font-medium text-foreground/90">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="rounded-2xl border bg-card p-4 text-sm sm:p-5" data-testid="chapter-fit-status">
              <p className="font-semibold">{t('sa.book.chapter.fitIncomplete')}</p>
              <Link href="/abroad/profile" className="mt-2 inline-flex items-center gap-1 font-semibold text-brand">
                {t('sa.book.chapter.fitIncompleteCta')} <ArrowRight className="size-3.5" aria-hidden />
              </Link>
            </div>
            {guide.overview.map((a) => (
              <GuideQA key={a.id} answer={a} />
            ))}
          </section>

          {CHAPTER_IDS.filter((id) => !['fit', 'living', 'checklist', 'sources'].includes(id)).map((id) => {
            const sections = degreeSectionsByChapter.get(id) ?? [];
            if (!sections.length) return null;
            return (
              <section key={id} id={id} ref={(el) => void (refs.current[id] = el)} className="scroll-mt-20 space-y-8 border-t pt-10" aria-labelledby={`${id}-title`} data-chapter={id}>
                <h2 id={`${id}-title`} className="text-2xl font-bold tracking-tight sm:text-3xl">
                  {chapterTitle(id)}
                </h2>
                {sections.map((s) => (
                  <div key={s.id} className="space-y-6" data-guide-section={s.id}>
                    {sections.length > 1 && <h3 className="text-base font-semibold text-muted-foreground">{text(s.title)}</h3>}
                    {renderSectionItems(s)}
                  </div>
                ))}
              </section>
            );
          })}

          {/* 8. Living & arrival */}
          {guide.life && guide.life.length > 0 && (
            <section id="living" ref={(el) => void (refs.current.living = el)} className="scroll-mt-20 space-y-8 border-t pt-10" aria-labelledby="living-title" data-chapter="living">
              <h2 id="living-title" className="text-2xl font-bold tracking-tight sm:text-3xl">
                {chapterTitle('living')}
              </h2>
              {guide.life.map((a) => (
                <GuideQA key={a.id} answer={a} />
              ))}
            </section>
          )}

          {/* 9. My checklist — the same documents GuideDocuments explains, framed as "before you apply". */}
          {docs.length > 0 && (
            <section id="checklist" ref={(el) => void (refs.current.checklist = el)} className="scroll-mt-20 space-y-6 border-t pt-10" aria-labelledby="checklist-title" data-chapter="checklist">
              <h2 id="checklist-title" className="text-2xl font-bold tracking-tight sm:text-3xl">
                {chapterTitle('checklist')}
              </h2>
              <p className="text-sm text-muted-foreground">{t('sa.book.docs.aboutEach')}</p>
              <ul className="space-y-3" data-testid="chapter-checklist">
                {docs.map((d) => (
                  <li key={d.id} className="flex items-start gap-3 rounded-2xl border bg-card p-4">
                    <span className="mt-0.5 size-5 shrink-0 rounded-full border-2 border-muted-foreground/40" aria-hidden />
                    <div className="space-y-0.5">
                      <a href={`#doc-${d.id}`} className="text-[15px] font-semibold underline-offset-4 hover:underline">
                        {text(d.name)}
                      </a>
                      <p className="text-sm text-muted-foreground">{text(d.when)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 10. Sources & changes */}
          <section id="sources" ref={(el) => void (refs.current.sources = el)} className="scroll-mt-20 border-t pt-10" data-chapter="sources">
            <GuideSources sources={guideSources(degreeAnswers(degree), costs, [...registrySources, ...docs.flatMap((d) => d.sources)])} checkedAt={guide.checkedAt} />
          </section>
        </div>

        {/* Desktop: right contextual panel. */}
        <aside className="sticky top-20 hidden space-y-4 lg:block" aria-label={t('sa.book.chapter.panel')}>
          <div className="space-y-2 rounded-2xl border bg-card p-4">
            <p className="text-sm font-semibold">{t('sa.book.chapter.fitIncomplete')}</p>
            <Link href="/abroad/profile" className="inline-flex items-center gap-1 text-sm font-semibold text-brand">
              {t('sa.book.chapter.fitIncompleteCta')} <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>
          <div className="space-y-2 rounded-2xl border bg-card p-4">
            <p className="text-sm font-semibold">{t('sa.book.chapter.nextAction')}</p>
            <Link href={`/abroad/countries/${lower}/degree/${level}#universities`} className="inline-flex items-center gap-1 text-sm font-semibold text-brand">
              {t('sa.book.chapter.findProgrammes', { country: country.name })} <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>
        </aside>
      </div>
    </article>
  );
}
