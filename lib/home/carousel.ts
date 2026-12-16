/**
 * The spotlight carousel's rules, as pure functions so every one is tested without a browser.
 * One slide at a time; moves on every 5.5 seconds unless the reader is interacting, the tab is hidden, or the reader prefers
 * reduced motion; a manual move pauses it for a while; it wraps around (a finite list, never an endless feed).
 */
export const AUTOPLAY_MS = 5500;
/** After a manual move, wait this long before moving on by itself. */
export const MANUAL_PAUSE_MS = 10_000;

export interface CarouselState {
  index: number;
  count: number;
  /** Autoplay does not move before this time (ms). */
  pausedUntil: number;
}

export const initialCarousel = (count: number): CarouselState => ({ index: 0, count, pausedUntil: 0 });

const wrap = (i: number, count: number) => (count <= 0 ? 0 : ((i % count) + count) % count);

export const goTo = (s: CarouselState, index: number, now: number): CarouselState => ({ ...s, index: wrap(index, s.count), pausedUntil: now + MANUAL_PAUSE_MS });
export const next = (s: CarouselState, now: number) => goTo(s, s.index + 1, now);
export const prev = (s: CarouselState, now: number) => goTo(s, s.index - 1, now);
/** Autoplay's own move: does not start a manual pause. */
export const advance = (s: CarouselState): CarouselState => ({ ...s, index: wrap(s.index + 1, s.count) });

/** A list that shrinks (a slide expires) keeps the position valid. */
export const resize = (s: CarouselState, count: number): CarouselState => ({ ...s, count, index: wrap(s.index, count) });

export function shouldAutoplay(input: { count: number; hovered: boolean; focused: boolean; hidden: boolean; reducedMotion: boolean; now: number; pausedUntil: number }): boolean {
  if (input.count < 2) return false;
  if (input.reducedMotion || input.hidden || input.hovered || input.focused) return false;
  return input.now >= input.pausedUntil;
}

/** Swipe: a mostly-horizontal move of at least `min` px. Returns -1 (next), 1 (previous) or 0 (ignore, e.g. a vertical scroll). */
export function swipeDirection(dx: number, dy: number, min = 40): -1 | 0 | 1 {
  if (Math.abs(dx) < min || Math.abs(dx) < Math.abs(dy) * 1.5) return 0;
  return dx < 0 ? -1 : 1;
}
