'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLocale } from '@/components/providers/LocaleProvider';
import { MINO_POSTER_SRC } from '@/components/mino/MinoCoachMascot';
import { AUTOPLAY_MS, advance, goTo, initialCarousel, next, prev, resize, shouldAutoplay, swipeDirection } from '@/lib/home/carousel';
import { localized } from '@/lib/home/select';
import { useInstall } from '@/lib/pwa/useInstall';
import type { HomeSlide, SlideCategory } from '@/lib/home/types';
import { cn } from '@/lib/utils';

const CATEGORY_LABEL: Record<SlideCategory, { en: string; bn: string }> = {
  feature: { en: 'New feature', bn: 'নতুন ফিচার' },
  learning: { en: 'Learning', bn: 'শেখা' },
  abroad: { en: 'Study Abroad', bn: 'বিদেশে পড়াশোনা' },
  video: { en: 'Video', bn: 'ভিডিও' },
  campaign: { en: 'MINO', bn: 'MINO' },
};

const UI = {
  en: { region: 'Spotlight', prev: 'Previous slide', next: 'Next slide', dot: (i: number, n: number) => `Go to slide ${i} of ${n}`, count: (i: number, n: number) => `Slide ${i} of ${n}` },
  bn: { region: 'স্পটলাইট', prev: 'আগের স্লাইড', next: 'পরের স্লাইড', dot: (i: number, n: number) => `${n}টির মধ্যে ${i} নম্বর স্লাইডে যান`, count: (i: number, n: number) => `${n}টির মধ্যে ${i} নম্বর স্লাইড` },
} as const;

/** Up to this many slides get one dot each; more than that (the poster set is large) get a counter, which stays readable on a phone. */
const MAX_DOTS = 8;

/**
 * Home's one hero: a calm poster carousel. One slide at a time, moves on every 5.5 seconds unless the reader hovers, focuses or
 * swipes, the tab is hidden or reduced motion is on; arrows, dots or a counter, swipe and the arrow keys all move it by hand.
 * Finished poster art (`artOnly`) is shown whole, never cropped: a fixed 16:5 frame on desktop and a taller one on a phone, the
 * picture fitted inside and a blurred copy of it filling any spare space. Only the current slide and its two neighbours load
 * their picture. A slide without art is drawn from the brand with real text, and art that fails to load falls back to that.
 */
export function SpotlightCarousel({ slides }: { slides: HomeSlide[] }) {
  const { locale } = useLocale();
  const lang = locale === 'bn' ? 'bn' : 'en';
  const ui = UI[lang];
  const [state, setState] = useState(() => initialCarousel(slides.length));
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reduced, setReduced] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const live = useRef(state);
  live.current = state;
  const { install } = useInstall();

  // The install poster: the browser's own prompt where there is one, otherwise open the steps that the install card on Home shows.
  const runInstall = useCallback(async () => {
    const r = await install();
    if (r !== 'unavailable') return;
    const cta = document.querySelector<HTMLButtonElement>('[data-testid="install-card-cta"]');
    cta?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (cta && cta.getAttribute('aria-expanded') !== 'true') cta.click();
  }, [install]);

  useEffect(() => setState((s) => resize(s, slides.length)), [slides.length]);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    setReduced(Boolean(mq?.matches));
    const onMq = () => setReduced(Boolean(mq?.matches));
    mq?.addEventListener?.('change', onMq);
    const onVis = () => setHidden(document.visibilityState === 'hidden');
    onVis();
    document.addEventListener('visibilitychange', onVis);
    return () => {
      mq?.removeEventListener?.('change', onMq);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  // One timer; it checks the rules on every tick and is removed with the component.
  const auto = useCallback(() => {
    if (shouldAutoplay({ count: live.current.count, hovered, focused, hidden, reducedMotion: reduced, now: Date.now(), pausedUntil: live.current.pausedUntil })) setState((s) => advance(s));
  }, [hovered, focused, hidden, reduced]);
  useEffect(() => {
    const id = window.setInterval(auto, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [auto]);

  if (slides.length === 0) return null;
  const now = () => Date.now();

  return (
    <section
      aria-roledescription="carousel"
      aria-label={ui.region}
      className="group relative"
      data-testid="spotlight"
      data-index={state.index}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      // Only keyboard focus pauses it: a mouse or touch tap leaves a button focused, which must not stop the carousel for good.
      onFocusCapture={(e) => setFocused((e.target as HTMLElement).matches(':focus-visible'))}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') setState((s) => next(s, now()));
        if (e.key === 'ArrowLeft') setState((s) => prev(s, now()));
      }}
    >
      <div
        className="relative overflow-hidden rounded-3xl border border-brand/15 shadow-[0_1px_2px_rgb(15_23_42/0.06)]"
        style={{ touchAction: 'pan-y' }}
        onTouchStart={(e) => {
          touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }}
        onTouchEnd={(e) => {
          const t0 = touch.current;
          touch.current = null;
          if (!t0) return;
          const d = swipeDirection(e.changedTouches[0].clientX - t0.x, e.changedTouches[0].clientY - t0.y);
          if (d === -1) setState((s) => next(s, now()));
          if (d === 1) setState((s) => prev(s, now()));
        }}
      >
        <ul className="flex transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `translateX(-${state.index * 100}%)` }} aria-live={focused || hovered ? 'polite' : 'off'}>
          {slides.map((slide, i) => (
            <li key={slide.id} className="w-full shrink-0" role="group" aria-roledescription="slide" aria-label={`${i + 1} / ${slides.length}`} aria-hidden={i !== state.index} data-testid="spotlight-slide" data-slide={slide.id} inert={i !== state.index}>
              <Poster slide={slide} lang={lang} near={near(i, state.index, slides.length)} current={i === state.index} onInstall={runInstall} />
            </li>
          ))}
        </ul>

        {slides.length > 1 && (
          <>
            <button type="button" aria-label={ui.prev} data-testid="spotlight-prev" onClick={() => setState((s) => prev(s, now()))} className="absolute top-1/2 left-2 hidden size-9 -translate-y-1/2 items-center justify-center rounded-full bg-card/90 text-foreground shadow-sm backdrop-blur-sm transition-opacity hover:bg-card focus-visible:ring-2 focus-visible:ring-ring md:flex md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100">
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button type="button" aria-label={ui.next} data-testid="spotlight-next" onClick={() => setState((s) => next(s, now()))} className="absolute top-1/2 right-2 hidden size-9 -translate-y-1/2 items-center justify-center rounded-full bg-card/90 text-foreground shadow-sm backdrop-blur-sm transition-opacity hover:bg-card focus-visible:ring-2 focus-visible:ring-ring md:flex md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100">
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </>
        )}
      </div>

      {slides.length > 1 && slides.length <= MAX_DOTS && (
        <div className="mt-3 flex items-center justify-center gap-1" role="group" aria-label={ui.region}>
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              aria-label={ui.dot(i + 1, slides.length)}
              aria-current={i === state.index ? 'true' : undefined}
              data-testid="spotlight-dot"
              onClick={() => setState((s) => goTo(s, i, now()))}
              // A 24px tap target around a small visible dot.
              className="flex size-6 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className={cn('block h-1.5 rounded-full transition-all', i === state.index ? 'w-5 bg-brand' : 'w-1.5 bg-foreground/25')} />
            </button>
          ))}
        </div>
      )}

      {slides.length > MAX_DOTS && (
        <div className="mt-2 flex items-center justify-center gap-2" role="group" aria-label={ui.region}>
          <button type="button" aria-label={ui.prev} data-testid="spotlight-prev-compact" onClick={() => setState((s) => prev(s, now()))} className="flex size-9 items-center justify-center rounded-full text-muted-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring md:hidden">
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <div className="flex min-w-0 flex-1 flex-col items-center gap-1.5 md:max-w-xs">
            <span className="text-xs font-medium text-muted-foreground tabular-nums" data-testid="spotlight-counter" aria-label={ui.count(state.index + 1, slides.length)}>
              {state.index + 1} / {slides.length}
            </span>
            <span className="block h-1 w-full overflow-hidden rounded-full bg-foreground/10" aria-hidden>
              <span className="block h-full rounded-full bg-brand transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${((state.index + 1) / slides.length) * 100}%` }} />
            </span>
          </div>
          <button type="button" aria-label={ui.next} data-testid="spotlight-next-compact" onClick={() => setState((s) => next(s, now()))} className="flex size-9 items-center justify-center rounded-full text-muted-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring md:hidden">
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      )}
    </section>
  );
}

/** A slide is "near" the current one (it and its two neighbours, wrapping around) and so loads its picture. */
function near(i: number, current: number, count: number): boolean {
  if (count <= 3) return true;
  const d = Math.abs(i - current);
  return d <= 1 || d === count - 1;
}

function Poster({ slide, lang, near, current, onInstall }: { slide: HomeSlide; lang: 'en' | 'bn'; near: boolean; current: boolean; onInstall: () => void }) {
  const [imageFailed, setImageFailed] = useState(false);
  const title = localized(slide.title, lang).text;
  const subtitle = localized(slide.subtitle, lang).text;
  const cta = localized(slide.ctaLabel, lang).text;
  const alt = localized(slide.imageAlt, lang).text;
  const showImage = Boolean(slide.imageUrl) && !imageFailed;
  const label = useMemo(() => `${alt || title}. ${cta}`, [alt, title, cta]);

  if (slide.artOnly && showImage) {
    const art = (
      <>
        {near && (
          <>
            {/* The same picture, enlarged and blurred, fills whatever the fitted picture leaves, so no banner is ever cropped. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={slide.imageUrl} alt="" aria-hidden draggable={false} className="pointer-events-none absolute inset-0 size-full scale-125 object-cover opacity-70 blur-2xl" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={slide.imageUrl} alt="" draggable={false} loading={current ? 'eager' : 'lazy'} decoding="async" onError={() => setImageFailed(true)} data-testid="spotlight-art" className="relative size-full object-contain" />
          </>
        )}
      </>
    );
    const frame = 'relative block aspect-[27/10] w-full overflow-hidden bg-tint-lavender focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset md:aspect-[16/5]';
    return slide.action === 'install' ? (
      <button type="button" onClick={onInstall} aria-label={label} data-testid="spotlight-cta" className={cn(frame, 'cursor-pointer')}>
        {art}
      </button>
    ) : (
      <Link href={slide.ctaHref} aria-label={label} data-testid="spotlight-cta" className={frame}>
        {art}
      </Link>
    );
  }

  return (
    <div className="relative isolate flex h-60 w-full items-stretch overflow-hidden bg-gradient-to-br from-brand to-tint-lavender-fg text-brand-foreground lg:h-72">
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={slide.imageUrl} alt={alt} onError={() => setImageFailed(true)} className="absolute inset-0 -z-10 size-full object-cover" style={{ objectPosition: slide.imagePosition ?? 'center' }} />
      ) : (
        <>
          <span className="pointer-events-none absolute -top-16 -right-10 -z-10 size-56 rounded-full bg-brand-foreground/10" aria-hidden />
          <span className="pointer-events-none absolute -bottom-20 left-1/3 -z-10 size-48 rounded-full bg-brand-foreground/5" aria-hidden />
          {/* The approved Mino artwork (static rest pose): light to load, no layout shift. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={MINO_POSTER_SRC} alt="" aria-hidden className="pointer-events-none absolute right-1 bottom-0 -z-10 h-[78%] w-auto max-w-[44%] object-contain object-bottom lg:right-8 lg:h-[94%]" draggable={false} />
        </>
      )}
      {showImage && <span className="absolute inset-0 -z-10 bg-gradient-to-r from-brand/85 via-brand/45 to-transparent" aria-hidden />}
      <div className="flex w-full min-w-0 flex-col justify-between gap-2 p-4 sm:p-5 lg:p-9">
        <div className="max-w-[64%] space-y-2 lg:max-w-[58%]">
          <span className="inline-block rounded-full bg-brand-foreground/15 px-2.5 py-0.5 text-xs font-semibold" data-testid="spotlight-category">
            {CATEGORY_LABEL[slide.category][lang]}
          </span>
          <h2 className="text-lg leading-snug font-semibold text-balance sm:text-xl lg:text-3xl" lang={lang}>
            {title}
          </h2>
          {subtitle && <p className="line-clamp-2 text-[13px] leading-snug text-brand-foreground/85 sm:text-sm lg:line-clamp-3 lg:text-base" lang={lang}>{subtitle}</p>}
        </div>
        <Link href={slide.ctaHref} data-testid="spotlight-cta" className="inline-flex h-10 w-fit max-w-full items-center gap-1.5 rounded-full whitespace-nowrap bg-card px-4 text-sm font-semibold text-foreground shadow-sm transition-colors hover:bg-card/90 focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98]">
          {cta} <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
